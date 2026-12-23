import type { ReactNode } from "react";
import Link from "next/link";

import {
  TrendingUp,
  TrendingDown,
  ArrowLeft,
  ArrowLeftRight,
  BarChart3,
  ChartNoAxesCombined,
  Landmark,
  Globe2,
  CircleDollarSign,
  ShieldCheck,
  AlertTriangle,
  CalendarDays,
  ExternalLink,
  Star,
  Info,
  Activity,
  Layers3,
  Building2,
  Target,
  FileText,
  CheckCircle2,
  Scale,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";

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
   DOW JONES FORECAST 2027 — ARABIC
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "dow-jones-forecast-2027";

const CATEGORY = "الأسواق والاقتصاد";

const CATEGORY_HREF =
  "/articles/category/financial-markets-economy";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title:
    "توقعات مؤشر داو جونز لعام 2027",

  seoTitle:
    "توقعات داو جونز 2027: هل يواصل الصعود؟",

  shortTitle:
    "توقعات داو جونز 2027",

  description:
    "تقرير شامل حول توقعات مؤشر داو جونز لعام 2027، وأبرز توقعات المحللين، وتأثير الفائدة الأمريكية وأرباح الشركات والتحليل الفني والسيناريوهات المحتملة لمؤشر US30.",

  subcategory: CATEGORY,

  articleType:
    "تقرير اقتصادي وتحليل الأسواق",

  author:
    "فريق أبحاث بروكر العرب",

  published:
    "2026-12-23",

  modified:
    "2026-12-23",

  heroAlt:
    "توقعات مؤشر داو جونز لعام 2027 وتحليل أداء سوق الأسهم الأمريكية والمؤشرات المالية",

  heroCaption:
    "تعتمد توقعات مؤشر داو جونز لعام 2027 على أداء الاقتصاد الأمريكي والسياسة النقدية وأرباح الشركات ومستويات تقييم الأسهم.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  indexBrokers:
    "/best-brokers/indices",

  brokers:
    "/brokers",

  compare:
    "/compare",

  compareAccounts:
    "/compare-accounts",

  licenses:
    "/licenses",

  calendar:
    "/tools/economic-calendar",

  marketHours:
    "/tools/market-hours",

  goldForecast:
    "/articles/gold-price-forecast-2027",

  oilForecast:
    "/articles/oil-price-forecast-2027",

  leverage:
    "/articles/high-leverage-trading-risks",

  swap:
    "/articles/forex-swap-fees-calculation",

  margin:
    "/articles/forex-balance-vs-free-margin",

  chooseBroker:
    "/articles/how-to-choose-forex-broker",
};

/* =========================================================
   RESEARCH SOURCES
========================================================= */

const SOURCES = [
  {
    title:
      "Reuters — استطلاع توقعات الأسواق الأمريكية لعام 2027",

    date:
      "24 نوفمبر 2026",

    url:
      "https://www.reuters.com/world/bruised-sp-500-seen-gaining-more-than-12-by-end-2027-2026-11-24/",
  },

  {
    title:
      "Federal Reserve — التوقعات الاقتصادية للفيدرالي الأمريكي",

    date:
      "9 ديسمبر 2026",

    url:
      "https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20261209.htm",
  },

  {
    title:
      "FRED — البيانات التاريخية لمؤشر داو جونز الصناعي",

    date:
      "البيانات حتى 22 ديسمبر 2026",

    url:
      "https://fred.stlouisfed.org/data/DJIA",
  },
];

/* =========================================================
   MARKET RESEARCH DATA
========================================================= */

const MARKET = {
  referenceDate: "22 ديسمبر 2026",

  close2024: 42544.22,

  close2025: 48063.29,

  latestClose: 49781.23,

  augustClose: 54349.12,

  decemberHighReference: 51257.32,

  decemberLowReference: 47713.51,

  reutersTarget2027: 53800,

  reutersSurveyUpside: 8.5,

  surveyParticipants: 42,
};

function percentageChange(
  current: number,
  previous: number
) {
  return ((current - previous) / previous) * 100;
}

const YTD_CHANGE = percentageChange(
  MARKET.latestClose,
  MARKET.close2025
);

const TARGET_UPSIDE = percentageChange(
  MARKET.reutersTarget2027,
  MARKET.latestClose
);

const AUGUST_DRAWDOWN = percentageChange(
  MARKET.latestClose,
  MARKET.augustClose
);

function formatNumber(
  value: number,
  decimals = 0
) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

function formatPercent(value: number) {
  return `${value > 0 ? "+" : ""}${value.toFixed(1)}%`;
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
    "داو جونز",
    "Dow Jones",
    "DJIA",
    "US30",
    "توقعات الأسواق المالية 2027",
    "الأسهم الأمريكية",
    "المؤشرات الأمريكية",
  ],

  keywords: [
    "توقعات مؤشر داو جونز 2027",
    "توقعات داو جونز لعام 2027",
    "توقعات الداو جونز 2027",
    "تحليل مؤشر داو جونز",
    "مستقبل مؤشر داو جونز",
    "هل يرتفع مؤشر داو جونز",
    "هل ينخفض مؤشر داو جونز",
    "توقعات مؤشر US30",
    "تحليل US30",
    "توقعات البورصة الأمريكية 2027",
    "توقعات الأسهم الأمريكية 2027",
    "تأثير الفائدة الأمريكية على داو جونز",
    "مستويات دعم ومقاومة داو جونز",
    "شركات تداول مؤشر داو جونز",
    "Dow Jones Forecast 2027",
    "DJIA Forecast 2027",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Dow Jones Industrial Average",
    },
    {
      "@type": "Thing",
      name: "US Stock Market",
    },
    {
      "@type": "Thing",
      name: "US30 Index",
    },
    {
      "@type": "Organization",
      name: "Federal Reserve",
      url: "https://www.federalreserve.gov/",
    },
    {
      "@type": "Thing",
      name: "Stock Market Forecasts",
    },
    {
      "@type": "Thing",
      name: "US Monetary Policy",
    },
  ],

  sources: SOURCES.map((source) => ({
    title: source.title,
    url: source.url,
  })),
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "dow-jones-outlook",
    label:
      "توقعات داو جونز لعام 2027",
  },

  {
    id: "performance-2026",
    label:
      "أداء مؤشر داو جونز خلال 2026",
  },

  {
    id: "analyst-forecasts",
    label:
      "توقعات المحللين والمؤسسات المالية",
  },

  {
    id: "federal-reserve",
    label:
      "تأثير الفائدة الأمريكية",
  },

  {
    id: "us-economy",
    label:
      "توقعات الاقتصاد الأمريكي",
  },

  {
    id: "corporate-earnings",
    label:
      "أرباح الشركات والقطاعات المؤثرة",
  },

  {
    id: "technical-analysis",
    label:
      "التحليل الفني لمؤشر داو جونز",
  },

  {
    id: "price-scenarios",
    label:
      "السيناريوهات المحتملة لعام 2027",
  },

  {
    id: "market-risks",
    label:
      "المخاطر التي تواجه المؤشر",
  },

  {
    id: "trading-us30",
    label:
      "تداول مؤشر داو جونز US30",
  },

  {
    id: "faq",
    label:
      "الأسئلة الشائعة",
  },
];

/* =========================================================
   DYNAMIC INDEX BROKER RANKING

   Same eligibility and ranking logic as:
   /best-brokers/indices

   Displays the first three published index brokers.
========================================================= */

type BrokerRow = Record<string, any>;

type IndexBroker = {
  id: number | string;

  name: string;

  slug: string | null;

  logo: string | null;

  rating: number | string | null;

  accountUrl: string | null;

  websiteUrl: string | null;

  indexScore: number;
};

function getBrokerName(broker: BrokerRow) {
  return (
    broker?.name_ar ||
    broker?.name ||
    broker?.title ||
    broker?.broker_name ||
    broker?.slug ||
    `شركة ${broker?.id}`
  );
}

function getBrokerSlug(broker: BrokerRow) {
  return (
    broker?.slug ||
    broker?.broker_slug ||
    null
  );
}

function getBrokerLogo(broker: BrokerRow) {
  return (
    broker?.logo ||
    broker?.logo_url ||
    broker?.image ||
    null
  );
}

function getBrokerRating(broker: BrokerRow) {
  return (
    broker?.rating ??
    broker?.score ??
    broker?.overall_rating ??
    null
  );
}

function getBrokerAccountUrl(broker: BrokerRow) {
  return (
    broker?.real_account_url ||
    broker?.account_url ||
    broker?.website_url ||
    null
  );
}

function getBrokerWebsiteUrl(broker: BrokerRow) {
  return (
    broker?.website_url ||
    broker?.account_url ||
    null
  );
}

function getMinimumDeposit(broker: BrokerRow) {
  return (
    broker?.min_deposit ??
    broker?.minimum_deposit ??
    broker?.deposit_min ??
    null
  );
}

function getPlatforms(broker: BrokerRow) {
  return (
    broker?.platforms ??
    broker?.trading_platforms ??
    broker?.platform ??
    null
  );
}

function getTradingAssets(broker: BrokerRow) {
  return (
    broker?.trading_assets ??
    broker?.assets ??
    broker?.instruments ??
    null
  );
}

function getIslamicAccount(broker: BrokerRow) {
  return (
    broker?.islamic_ar ??
    broker?.islamic_account ??
    broker?.islamic ??
    broker?.islamic_en ??
    null
  );
}

function getArabicSupport(broker: BrokerRow) {
  return (
    broker?.arabic_support ??
    broker?.arabic_sup ??
    null
  );
}

function getRegulation(broker: BrokerRow) {
  return (
    broker?.regulation ??
    broker?.regulations ??
    broker?.licenses ??
    null
  );
}

/* =========================================================
   NORMALISATION
========================================================= */

function normalizeText(value: unknown) {
  if (value === null || value === undefined) {
    return "";
  }

  if (Array.isArray(value)) {
    return value.join(" ").toLowerCase();
  }

  if (typeof value === "object") {
    return JSON.stringify(value).toLowerCase();
  }

  return String(value).toLowerCase();
}

/* =========================================================
   INDEX SUPPORT DETECTION
========================================================= */

function supportsIndices(broker: BrokerRow) {
  const assets = normalizeText(
    getTradingAssets(broker)
  );

  return (
    assets.includes("index") ||
    assets.includes("indices") ||
    assets.includes("index cfd") ||
    assets.includes("index cfds") ||
    assets.includes("مؤشر") ||
    assets.includes("مؤشرات") ||
    assets.includes("المؤشرات")
  );
}

function hasIslamicAccount(value: unknown) {
  if (typeof value === "boolean") {
    return value;
  }

  const normalized = normalizeText(value);

  if (!normalized) {
    return false;
  }

  return (
    normalized.includes("yes") ||
    normalized.includes("available") ||
    normalized.includes("متاح") ||
    normalized.includes("نعم") ||
    normalized.includes("islamic") ||
    normalized.includes("إسلامي") ||
    normalized.includes("اسلامي")
  );
}

/* =========================================================
   INDEX BROKER RANKING SCORE

   Preserves ranking logic of the indices category.
========================================================= */

function calculateIndexScore(broker: BrokerRow) {
  let score = 0;

  const rating = Number(
    getBrokerRating(broker)
  );

  if (Number.isFinite(rating)) {
    score += rating * 10;
  }

  if (getPlatforms(broker)) {
    score += 4;
  }

  if (getRegulation(broker)) {
    score += 4;
  }

  if (getMinimumDeposit(broker) !== null) {
    score += 2;
  }

  if (
    hasIslamicAccount(
      getIslamicAccount(broker)
    )
  ) {
    score += 2;
  }

  if (getArabicSupport(broker)) {
    score += 1;
  }

  return score;
}

/* =========================================================
   FETCH TOP THREE INDEX BROKERS
========================================================= */

async function getFeaturedIndexBrokers(): Promise<
  IndexBroker[]
> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select("*")
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error || !data) {
      if (error) {
        console.error(
          "[Dow Jones Forecast 2027 AR]",
          error.message
        );
      }

      return [];
    }

    const indexBrokers = (
      data as BrokerRow[]
    )
      .filter((broker) =>
        supportsIndices(broker)
      )
      .map((broker) => ({
        id: broker.id,

        name: getBrokerName(broker),

        slug: getBrokerSlug(broker),

        logo: getBrokerLogo(broker),

        rating: getBrokerRating(broker),

        accountUrl:
          getBrokerAccountUrl(broker),

        websiteUrl:
          getBrokerWebsiteUrl(broker),

        indexScore:
          calculateIndexScore(broker),
      }))
      .sort((a, b) => {
        if (b.indexScore !== a.indexScore) {
          return b.indexScore - a.indexScore;
        }

        const ratingA = Number(a.rating) || 0;

        const ratingB = Number(b.rating) || 0;

        return ratingB - ratingA;
      });

    return indexBrokers.slice(0, 3);
  } catch (error) {
    console.error(
      "[Dow Jones Forecast 2027 AR]",
      error
    );

    return [];
  }
}

/* =========================================================
   BROKER DISPLAY HELPERS
========================================================= */

function getSafeExternalUrl(
  value: string | null
) {
  if (!value) {
    return null;
  }

  try {
    const url = new URL(value);

    return url.protocol === "https:"
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

function getLogoScaleClass(
  slug: string | null
) {
  const normalized = (slug ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

  if (normalized === "exness") {
    return "scale-110 sm:scale-125 lg:scale-[1.35]";
  }

  if (normalized === "ultimamarkets") {
    return "scale-90 sm:scale-100";
  }

  return "scale-[1.65] sm:scale-[1.75] lg:scale-[1.8]";
}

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
   REUSABLE RESEARCH PANEL
========================================================= */

function ResearchPanel({
  title,
  icon,
  children,
  footer,
}: {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div
      dir="rtl"
      className="!my-6 overflow-hidden rounded-2xl border border-[#dce5ed] bg-[#f4f7fa]"
    >
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <div className="shrink-0 text-[#e8bd64]">
          {icon}
        </div>

        <div className="min-w-0 text-[14px] font-black !leading-6 !text-white sm:text-[18px]">
          {title}
        </div>
      </div>

      <div className="p-2.5 sm:p-4">
        {children}
      </div>

      {footer && (
        <div className="border-t border-[#dce5ed] bg-white px-3 py-2.5 text-[11px] leading-6 text-slate-500 sm:px-5 sm:text-[12px]">
          {footer}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   MARKET OUTLOOK SNAPSHOT
========================================================= */

function MarketOutlookSnapshot() {
  const items = [
    {
      title: "آخر إغلاق معتمد",

      value: formatNumber(
        MARKET.latestClose,
        2
      ),

      unit: "نقطة",

      description: MARKET.referenceDate,

      color: "text-[#176ac8]",

      background: "bg-[#eaf2fc]",

      icon: <Activity size={21} />,
    },

    {
      title: "توقع نهاية 2027",

      value: formatNumber(
        MARKET.reutersTarget2027
      ),

      unit: "نقطة",

      description: "استطلاع رويترز",

      color: "text-emerald-700",

      background: "bg-[#eaf8f3]",

      icon: <Target size={21} />,
    },

    {
      title: "الأداء خلال 2026",

      value: formatPercent(YTD_CHANGE),

      unit: "",

      description: "حتى 22 ديسمبر",

      color: "text-emerald-700",

      background: "bg-[#eaf8f3]",

      icon: <BarChart3 size={21} />,
    },

    {
      title: "الفارق عن التوقع",

      value: formatPercent(
        TARGET_UPSIDE
      ),

      unit: "",

      description: "مقارنة بالإغلاق المرجعي",

      color: "text-[#176ac8]",

      background: "bg-[#eaf2fc]",

      icon: <TrendingUp size={21} />,
    },
  ];

  return (
    <ResearchPanel
      title="توقعات مؤشر داو جونز 2027 بالأرقام"
      icon={<ChartNoAxesCombined size={23} />}
      footer="بيانات الإغلاق من FRED حتى 22 ديسمبر 2026، وتوقع نهاية 2027 هو القيمة الوسيطة لاستطلاع رويترز المنشور في 24 نوفمبر 2026. التوقع ليس ضماناً للأداء المستقبلي."
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3 xl:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-[#dce5ed] bg-white p-3 sm:p-4"
          >
            <div className="flex items-center gap-2">
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg sm:h-10 sm:w-10 ${item.background} ${item.color}`}
              >
                {item.icon}
              </div>

              <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                {item.title}
              </div>
            </div>

            <div
              dir="ltr"
              className={`mt-4 text-center text-[22px] font-black tracking-tight sm:text-[30px] ${item.color}`}
            >
              {item.value}
            </div>

            {item.unit && (
              <div className="text-center text-[10px] text-slate-500 sm:text-[12px]">
                {item.unit}
              </div>
            )}

            <div className="mt-2 text-center text-[10px] leading-5 text-slate-500 sm:text-[12px]">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </ResearchPanel>
  );
}

/* =========================================================
   HISTORICAL PERFORMANCE CHART
========================================================= */

function HistoricalPerformanceChart() {
  const chartMax = 60000;

  const items = [
    {
      period: "نهاية 2024",

      value: MARKET.close2024,

      forecast: false,
    },

    {
      period: "نهاية 2025",

      value: MARKET.close2025,

      forecast: false,
    },

    {
      period: "22 ديسمبر 2026",

      value: MARKET.latestClose,

      forecast: false,
    },

    {
      period: "نهاية 2027",

      value: MARKET.reutersTarget2027,

      forecast: true,
    },
  ];

  return (
    <ResearchPanel
      title="الأداء التاريخي وتوقع مؤشر داو جونز لعام 2027"
      icon={<BarChart3 size={23} />}
      footer="الأعمدة الزرقاء تمثل إغلاقات فعلية. العمود الذهبي يمثل نتيجة استطلاع رويترز لنهاية 2027، وليس قيمة فعلية. يبدأ مقياس الرسم من الصفر."
    >
      <div className="rounded-xl border border-[#dce5ed] bg-white p-3 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-600 sm:text-[12px]">
            <span className="h-3 w-3 rounded-sm bg-[#176ac8]" />
            الإغلاقات الفعلية
          </div>

          <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-600 sm:text-[12px]">
            <span className="h-3 w-3 rounded-sm bg-[#d9a940]" />
            توقع نهاية 2027
          </div>
        </div>

        <div className="space-y-5 sm:space-y-6">
          {items.map((item) => (
            <div key={item.period}>
              <div className="mb-2 flex items-center justify-between gap-2">
                <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
                  {item.period}
                </div>

                <div
                  dir="ltr"
                  className={`text-[14px] font-black sm:text-[18px] ${
                    item.forecast
                      ? "text-amber-700"
                      : "text-[#176ac8]"
                  }`}
                >
                  {formatNumber(item.value)}
                </div>
              </div>

              <div
                dir="ltr"
                className="h-5 overflow-hidden rounded-md bg-[#edf2f7] sm:h-7"
              >
                <div
                  className={`h-full rounded-md ${
                    item.forecast
                      ? "border border-dashed border-amber-700 bg-[#e8bd64]"
                      : "bg-gradient-to-r from-[#102747] to-[#2581dc]"
                  }`}
                  style={{
                    width: `${(item.value / chartMax) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div
          dir="ltr"
          className="mt-3 flex justify-between text-[9px] font-bold text-slate-400 sm:text-[11px]"
        >
          <span>0</span>
          <span>15,000</span>
          <span>30,000</span>
          <span>45,000</span>
          <span>60,000</span>
        </div>
      </div>
    </ResearchPanel>
  );
}

/* =========================================================
   PERFORMANCE REFERENCES
========================================================= */

function HistoricalLevels() {
  const rows = [
    {
      date: "31 ديسمبر 2024",

      value: 42544.22,

      description: "إغلاق نهاية العام",
    },

    {
      date: "31 ديسمبر 2025",

      value: 48063.29,

      description: "إغلاق نهاية العام",
    },

    {
      date: "5 أغسطس 2026",

      value: 54349.12,

      description: "إغلاق مرتفع خلال العام",
    },

    {
      date: "2 ديسمبر 2026",

      value: 51257.32,

      description: "إغلاق بداية ديسمبر",
    },

    {
      date: "15 ديسمبر 2026",

      value: 47713.51,

      description: "تراجع خلال ديسمبر",
    },

    {
      date: "22 ديسمبر 2026",

      value: 49781.23,

      description: "الإغلاق المرجعي للتقرير",
    },
  ];

  return (
    <ResearchPanel
      title="أبرز مستويات مؤشر داو جونز التاريخية"
      icon={<CalendarDays size={22} />}
      footer="المصدر: بيانات الإغلاق اليومي لمؤشر DJIA من FRED، نقلاً عن S&P Dow Jones Indices."
    >
      <div className="overflow-hidden rounded-xl border border-[#dce5ed] bg-white">
        <table className="!m-0 w-full table-fixed border-collapse">
          <thead className="bg-[#e7f0f9]">
            <tr>
              <th className="w-[37%] px-2 py-3 text-right text-[11px] font-black text-[#102747] sm:px-4 sm:text-[14px]">
                التاريخ
              </th>

              <th className="w-[30%] px-2 py-3 text-center text-[11px] font-black text-[#102747] sm:text-[14px]">
                الإغلاق
              </th>

              <th className="w-[33%] px-2 py-3 text-right text-[11px] font-black text-[#102747] sm:text-[14px]">
                الملاحظة
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr
                key={row.date}
                className={`border-t border-[#e2e8f0] ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f6f8fa]"
                }`}
              >
                <td className="px-2 py-3 text-[11px] font-bold leading-6 text-[#102747] sm:px-4 sm:text-[13px]">
                  {row.date}
                </td>

                <td
                  dir="ltr"
                  className="px-1 py-3 text-center text-[12px] font-black text-[#176ac8] sm:text-[16px]"
                >
                  {formatNumber(row.value, 2)}
                </td>

                <td className="px-2 py-3 text-[10px] leading-5 text-slate-600 sm:px-4 sm:text-[12px] sm:leading-6">
                  {row.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ResearchPanel>
  );
}

/* =========================================================
   REUTERS CONSENSUS FORECAST
========================================================= */

function ReutersForecastCard() {
  return (
    <ResearchPanel
      title="توقعات المحللين لمؤشر داو جونز في 2027"
      icon={<Globe2 size={23} />}
      footer="أُجري استطلاع رويترز بين 16 و24 نوفمبر 2026. نسبة 8.5% الواردة في الاستطلاع استندت إلى إغلاق 23 نوفمبر، بينما حسب بروكر العرب الفارق من إغلاق 22 ديسمبر بصورة منفصلة."
    >
      <div className="overflow-hidden rounded-xl border border-[#dce5ed] bg-white">
        <div className="border-b border-[#dce5ed] bg-[#edf4fc] px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2">
            <Globe2
              size={21}
              className="shrink-0 text-[#176ac8]"
            />

            <div
              dir="ltr"
              className="text-[17px] font-black text-[#102747] sm:text-[21px]"
            >
              Reuters
            </div>
          </div>

          <div className="mt-1 text-[11px] font-bold text-slate-500 sm:text-[13px]">
            استطلاع توقعات الأسواق الأمريكية
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 p-3 sm:gap-4 sm:p-5">
          <div className="rounded-xl border border-blue-100 bg-[#f1f6fd] p-3 text-center sm:p-5">
            <div className="text-[11px] font-bold text-slate-600 sm:text-[14px]">
              المشاركون في الاستطلاع
            </div>

            <div
              dir="ltr"
              className="mt-2 text-[28px] font-black text-[#176ac8] sm:text-[42px]"
            >
              {MARKET.surveyParticipants}
            </div>

            <div className="text-[10px] text-slate-500 sm:text-[12px]">
              مختصاً في الأسواق
            </div>
          </div>

          <div className="rounded-xl border border-emerald-100 bg-[#edf8f3] p-3 text-center sm:p-5">
            <div className="text-[11px] font-bold text-slate-600 sm:text-[14px]">
              توقع نهاية 2027
            </div>

            <div
              dir="ltr"
              className="mt-2 text-[28px] font-black text-emerald-700 sm:text-[42px]"
            >
              53,800
            </div>

            <div className="text-[10px] text-slate-500 sm:text-[12px]">
              نقطة
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 border-t border-[#dce5ed] bg-[#f7f9fc]">
          <div className="border-l border-[#dce5ed] p-3 text-center sm:p-4">
            <div className="text-[10px] font-bold text-slate-500 sm:text-[13px]">
              الارتفاع حسب الاستطلاع
            </div>

            <div
              dir="ltr"
              className="mt-1 text-[20px] font-black text-emerald-700 sm:text-[26px]"
            >
              +8.5%
            </div>
          </div>

          <div className="p-3 text-center sm:p-4">
            <div className="text-[10px] font-bold text-slate-500 sm:text-[13px]">
              الفارق من إغلاق 22 ديسمبر
            </div>

            <div
              dir="ltr"
              className="mt-1 text-[20px] font-black text-[#176ac8] sm:text-[26px]"
            >
              {formatPercent(TARGET_UPSIDE)}
            </div>
          </div>
        </div>
      </div>
    </ResearchPanel>
  );
}

/* =========================================================
   FEDERAL RESERVE PROJECTIONS
========================================================= */

function FedProjections() {
  const items = [
    {
      title: "النمو الاقتصادي",

      year2026: "2.9%",

      year2027: "2.5%",

      icon: <TrendingUp size={21} />,
    },

    {
      title: "معدل البطالة",

      year2026: "4.1%",

      year2027: "4.2%",

      icon: <Activity size={21} />,
    },

    {
      title: "تضخم PCE",

      year2026: "3.7%",

      year2027: "2.4%",

      icon: <BarChart3 size={21} />,
    },

    {
      title: "الفائدة الأمريكية",

      year2026: "4.1%",

      year2027: "4.6%",

      icon: <Landmark size={21} />,
    },
  ];

  return (
    <ResearchPanel
      title="توقعات الاحتياطي الفيدرالي للاقتصاد الأمريكي"
      icon={<Landmark size={23} />}
      footer="المصدر: ملخص التوقعات الاقتصادية الصادر في 9 ديسمبر 2026. الأرقام تمثل القيم الوسيطة لتوقعات المشاركين، والفائدة تمثل المستوى المتوقع لنهاية كل عام."
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3 xl:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-[#dce5ed] bg-white p-3 sm:p-4"
          >
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fc] text-[#176ac8] sm:h-10 sm:w-10">
                {item.icon}
              </div>

              <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                {item.title}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-1.5">
              <div className="rounded-lg bg-[#f1f5f9] p-2 text-center">
                <div className="text-[10px] font-bold text-slate-500">
                  2026
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[17px] font-black text-[#102747] sm:text-[21px]"
                >
                  {item.year2026}
                </div>
              </div>

              <div className="rounded-lg bg-[#eaf2fc] p-2 text-center">
                <div className="text-[10px] font-bold text-[#176ac8]">
                  2027
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[17px] font-black text-[#176ac8] sm:text-[21px]"
                >
                  {item.year2027}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </ResearchPanel>
  );
}

/* =========================================================
   INTEREST RATE IMPACT
========================================================= */

function InterestRateImpact() {
  const items = [
    {
      title: "ارتفاع أسعار الفائدة",

      icon: <TrendingUp size={24} />,

      background: "bg-[#fff1ef]",

      color: "text-red-700",

      points: [
        "ارتفاع تكاليف تمويل الشركات",
        "زيادة جاذبية السندات",
        "ضغط محتمل على تقييمات الأسهم",
      ],
    },

    {
      title: "انخفاض أسعار الفائدة",

      icon: <TrendingDown size={24} />,

      background: "bg-[#eaf8f3]",

      color: "text-emerald-700",

      points: [
        "انخفاض تكاليف الاقتراض",
        "دعم محتمل للإنفاق والاستثمار",
        "تحسن محتمل في تقييمات الأسهم",
      ],
    },
  ];

  return (
    <ResearchPanel
      title="كيف تؤثر الفائدة الأمريكية على داو جونز؟"
      icon={<Landmark size={23} />}
      footer="هذه علاقات اقتصادية عامة وليست قواعد ثابتة. قد تتزامن تخفيضات الفائدة مع تراجع الأسهم إذا كانت نتيجة ضعف اقتصادي حاد."
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="min-w-0 overflow-hidden rounded-xl border border-[#dce5ed] bg-white"
          >
            <div
              className={`flex items-center gap-2 p-3 sm:p-4 ${item.background} ${item.color}`}
            >
              <div className="shrink-0">
                {item.icon}
              </div>

              <div className="text-[12px] font-black leading-5 sm:text-[16px]">
                {item.title}
              </div>
            </div>

            <div className="space-y-3 p-3 sm:p-4">
              {item.points.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-1.5 sm:gap-2"
                >
                  <CheckCircle2
                    size={15}
                    className={`mt-1 shrink-0 ${item.color}`}
                  />

                  <div className="text-[11px] leading-6 text-slate-700 sm:text-[13px]">
                    {point}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </ResearchPanel>
  );
}

/* =========================================================
   SECTOR INFLUENCE
========================================================= */

function SectorInfluence() {
  const items = [
    {
      title: "قطاع التكنولوجيا",

      icon: <ChartNoAxesCombined size={22} />,

      description:
        "الإنفاق على الذكاء الاصطناعي والحوسبة السحابية ونمو الإيرادات وتقييمات الشركات.",
    },

    {
      title: "القطاع المالي",

      icon: <Landmark size={22} />,

      description:
        "الفائدة وهوامش أرباح البنوك وجودة القروض والنشاط الاقتصادي.",
    },

    {
      title: "الشركات الصناعية",

      icon: <Building2 size={22} />,

      description:
        "الإنفاق على البنية التحتية والتصنيع والطلب العالمي وتكاليف المواد.",
    },

    {
      title: "السلع الاستهلاكية",

      icon: <CircleDollarSign size={22} />,

      description:
        "قوة إنفاق المستهلك والتضخم والأجور والقدرة الشرائية للأسر.",
    },

    {
      title: "الرعاية الصحية",

      icon: <Activity size={22} />,

      description:
        "نمو الأرباح وتكاليف الخدمات الصحية والقرارات التنظيمية.",
    },

    {
      title: "قطاع الطاقة",

      icon: <Globe2 size={22} />,

      description:
        "أسعار النفط والطلب العالمي وتكاليف الإنتاج وتأثير الطاقة على التضخم.",
    },
  ];

  return (
    <ResearchPanel
      title="القطاعات المؤثرة في أداء مؤشر داو جونز"
      icon={<Layers3 size={23} />}
      footer="لا تمثل هذه البطاقات الأوزان الفعلية للقطاعات داخل المؤشر، بل توضح أهم قنوات التأثير الاقتصادي."
    >
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-[#dce5ed] bg-white p-3 sm:p-4"
          >
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fc] text-[#176ac8] sm:h-11 sm:w-11">
                {item.icon}
              </div>

              <div className="text-[12px] font-black leading-5 text-[#102747] sm:text-[14px]">
                {item.title}
              </div>
            </div>

            <div className="mt-3 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </ResearchPanel>
  );
}

/* =========================================================
   TECHNICAL REFERENCE LEVELS
========================================================= */

function TechnicalLevels() {
  const levels = [
    {
      level: "54,350",

      type: "مرجع علوي",

      description:
        "بالقرب من إغلاق 5 أغسطس 2026.",

      theme: "bg-[#fff4e5]",

      color: "text-amber-700",
    },

    {
      level: "53,800",

      type: "هدف الاستطلاع",

      description:
        "التوقع الوسيط لاستطلاع رويترز.",

      theme: "bg-[#f6edda]",

      color: "text-amber-700",
    },

    {
      level: "51,250",

      type: "مرجع سعري",

      description:
        "منطقة إغلاق 2 ديسمبر 2026.",

      theme: "bg-[#edf4fc]",

      color: "text-[#176ac8]",
    },

    {
      level: "50,000",

      type: "مستوى نفسي",

      description:
        "مستوى دائري مهم في متابعة الأسعار.",

      theme: "bg-[#edf4fc]",

      color: "text-[#176ac8]",
    },

    {
      level: "49,781",

      type: "الإغلاق المرجعي",

      description:
        "إغلاق 22 ديسمبر 2026.",

      theme: "bg-[#e7eff7]",

      color: "text-[#102747]",
    },

    {
      level: "47,700",

      type: "مرجع سفلي",

      description:
        "بالقرب من إغلاق 15 ديسمبر 2026.",

      theme: "bg-[#fceeed]",

      color: "text-red-700",
    },
  ];

  return (
    <ResearchPanel
      title="المستويات السعرية المهمة لمؤشر داو جونز"
      icon={<ChartNoAxesCombined size={23} />}
      footer="مستويات مرجعية مبنية على الإغلاقات التاريخية والأرقام الدائرية وتوقع الاستطلاع. لا تمثل جميعها دعماً أو مقاومة فنية مؤكدة، ولا تعد إشارات للبيع أو الشراء."
    >
      <div className="overflow-hidden rounded-xl border border-[#dce5ed] bg-white">
        {levels.map((item, index) => (
          <div
            key={item.level}
            className={`grid grid-cols-[30%_1fr] items-stretch ${
              index > 0
                ? "border-t border-[#e2e8f0]"
                : ""
            }`}
          >
            <div
              dir="ltr"
              className={`flex items-center justify-center p-2 text-[16px] font-black sm:p-4 sm:text-[23px] ${item.theme} ${item.color}`}
            >
              {item.level}
            </div>

            <div className="min-w-0 p-3 sm:p-4">
              <div className="text-[12px] font-black text-[#102747] sm:text-[15px]">
                {item.type}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
                {item.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </ResearchPanel>
  );
}

/* =========================================================
   BROKER ALARAB SCENARIO ANALYSIS

   Illustrative stress-test ranges.
   Not institutional forecasts or statistical probabilities.
========================================================= */

const SCENARIOS = [
  {
    name: "السيناريو الأساسي",

    low: 51800,

    high: 54800,

    change: "+4% إلى +10% تقريباً",

    color: "text-[#176ac8]",

    theme: "bg-[#eaf2fc]",

    border: "border-blue-100",

    icon: <Activity size={26} />,

    conditions: [
      "استمرار النمو الاقتصادي دون ركود",
      "نمو أرباح الشركات بوتيرة معتدلة",
      "تراجع التضخم بصورة تدريجية",
      "عدم ارتفاع الفائدة أكثر من المتوقع",
    ],

    summary:
      "يفترض استمرار التوسع الاقتصادي مع بقاء الضغوط النقدية، ويشمل نطاقه توقع رويترز البالغ 53,800 نقطة.",
  },

  {
    name: "السيناريو الصعودي",

    low: 55800,

    high: 58700,

    change: "+12% إلى +18% تقريباً",

    color: "text-emerald-700",

    theme: "bg-[#eaf8f3]",

    border: "border-emerald-100",

    icon: <TrendingUp size={26} />,

    conditions: [
      "أرباح شركات أقوى من المتوقع",
      "تباطؤ التضخم بصورة أسرع",
      "تحسن ثقة المستثمرين",
      "توسع ارتفاع الأسهم عبر عدة قطاعات",
    ],

    summary:
      "قد يتحقق في حال اجتماع نمو الأرباح مع تحسن البيئة النقدية وعودة الطلب القوي على الأسهم الأمريكية.",
  },

  {
    name: "السيناريو الهبوطي",

    low: 42300,

    high: 45800,

    change: "-15% إلى -8% تقريباً",

    color: "text-red-700",

    theme: "bg-[#fceeed]",

    border: "border-red-100",

    icon: <TrendingDown size={26} />,

    conditions: [
      "تراجع أرباح الشركات الأمريكية",
      "استمرار التضخم أو ارتفاع الفائدة",
      "تباطؤ حاد في النمو الاقتصادي",
      "انخفاض شهية المخاطرة",
    ],

    summary:
      "يعكس حالة ضغوط اقتصادية ومالية قد تؤدي إلى انخفاض تقييمات الأسهم وعودة المؤشر إلى مستويات أدنى.",
  },
];

/* =========================================================
   FORECAST SCENARIO CARDS
========================================================= */

function ForecastScenarios() {
  return (
    <ResearchPanel
      title="السيناريوهات التحليلية لمؤشر داو جونز لعام 2027"
      icon={<Scale size={23} />}
      footer="هذه نطاقات افتراضية لتحليل حساسية المؤشر، محسوبة انطلاقاً من إغلاق 49,781.23 نقطة باستخدام نسب تغير افتراضية وتقريب القيم إلى أقرب 100 نقطة. ليست توقعات صادرة عن رويترز أو بنوك استثمارية، ولا تمثل احتمالات إحصائية."
    >
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        {SCENARIOS.map((scenario) => (
          <div
            key={scenario.name}
            className={`flex min-w-0 flex-col overflow-hidden rounded-xl border bg-white ${scenario.border}`}
          >
            <div
              className={`p-4 ${scenario.theme}`}
            >
              <div
                className={`flex items-center justify-center gap-2 ${scenario.color}`}
              >
                {scenario.icon}

                <div className="text-[15px] font-black sm:text-[17px]">
                  {scenario.name}
                </div>
              </div>

              <div
                dir="ltr"
                className={`mt-3 text-center text-[26px] font-black tracking-tight sm:text-[31px] lg:text-[24px] xl:text-[29px] ${scenario.color}`}
              >
                {formatNumber(scenario.low)}
                {" – "}
                {formatNumber(scenario.high)}
              </div>

              <div className="mt-1 text-center text-[11px] font-bold text-slate-600">
                نقطة
              </div>

              <div
                className={`mt-2 text-center text-[12px] font-black sm:text-[14px] ${scenario.color}`}
              >
                <bdi>{scenario.change}</bdi>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-3.5 sm:p-4">
              <div className="mb-3 text-[13px] font-black text-[#102747]">
                افتراضات السيناريو
              </div>

              <div className="space-y-2.5">
                {scenario.conditions.map((condition) => (
                  <div
                    key={condition}
                    className="flex items-start gap-2"
                  >
                    <CheckCircle2
                      size={15}
                      className={`mt-1 shrink-0 ${scenario.color}`}
                    />

                    <div className="text-[12px] leading-6 text-slate-700 sm:text-[13px]">
                      {condition}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-auto pt-4">
                <div className="rounded-lg bg-[#f5f7fa] p-3 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                  {scenario.summary}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </ResearchPanel>
  );
}

/* =========================================================
   MARKET RISK FACTORS
========================================================= */

function MarketRiskFactors() {
  const items = [
    {
      title: "تضخم أعلى من المتوقع",

      description:
        "قد يؤدي إلى تشديد السياسة النقدية واستمرار الضغط على تقييمات الأسهم.",

      icon: <BarChart3 size={23} />,
    },

    {
      title: "تباطؤ النمو الاقتصادي",

      description:
        "يمكن أن ينعكس على الإيرادات والاستهلاك وأرباح الشركات.",

      icon: <TrendingDown size={23} />,
    },

    {
      title: "تقييمات الأسهم المرتفعة",

      description:
        "تزيد حساسية الأسعار لأي نتائج مالية لا تواكب توقعات المستثمرين.",

      icon: <Scale size={23} />,
    },

    {
      title: "التوترات الجيوسياسية",

      description:
        "قد تؤثر في أسعار الطاقة والتجارة العالمية والثقة في الأسواق.",

      icon: <Globe2 size={23} />,
    },

    {
      title: "ارتفاع عوائد السندات",

      description:
        "قد يزيد المنافسة بين الأسهم وأدوات الدخل الثابت على رؤوس الأموال.",

      icon: <Landmark size={23} />,
    },

    {
      title: "مخاطر الذكاء الاصطناعي",

      description:
        "قد تؤدي تكاليف الاستثمار المرتفعة أو ضعف العوائد إلى إعادة تقييم بعض الأسهم.",

      icon: <Activity size={23} />,
    },
  ];

  return (
    <ResearchPanel
      title="أبرز المخاطر التي قد تؤثر على داو جونز في 2027"
      icon={<AlertTriangle size={23} />}
    >
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-[#e6ddd0] bg-white p-3 sm:p-4"
          >
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#fff4e5] text-amber-700 sm:h-11 sm:w-11">
                {item.icon}
              </div>

              <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
                {item.title}
              </div>
            </div>

            <div className="mt-3 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </ResearchPanel>
  );
}

/* =========================================================
   DYNAMIC INDEX BROKER CARDS
========================================================= */

function IndexBrokerCards({
  brokers,
}: {
  brokers: IndexBroker[];
}) {
  if (!brokers.length) {
    return null;
  }

  return (
    <ResearchPanel
      title="أبرز شركات تداول المؤشرات"
      icon={<ShieldCheck size={23} />}
      footer="تُسحب الشركات ديناميكياً وفق آلية ترتيب قائمة بروكر العرب لتداول المؤشرات. قد يختلف توفر US30 ومواصفات عقوده حسب الحساب والكيان القانوني. قد يحصل الموقع على عمولة من روابط الإحالة."
    >
      <div
        className={`grid gap-2 sm:gap-3 ${
          brokers.length === 1
            ? "grid-cols-1"
            : brokers.length === 2
              ? "grid-cols-2"
              : "grid-cols-3"
        }`}
      >
        {brokers.map((broker) => {
          const accountUrl =
            getSafeExternalUrl(
              broker.accountUrl
            ) ||
            getSafeExternalUrl(
              broker.websiteUrl
            );

          const rating =
            broker.rating === null ||
            broker.rating === ""
              ? null
              : Number(broker.rating);

          return (
            <div
              key={broker.id}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce5ed] bg-white p-1.5 shadow-sm sm:p-4"
            >
              <div className="flex h-[78px] items-center justify-center overflow-hidden sm:h-[115px] lg:h-[125px]">
                {broker.logo ? (
                  <img
                    src={broker.logo}
                    alt={`شعار ${broker.name}`}
                    loading="lazy"
                    className={`!m-0 !block !h-[72%] !w-[76%] !max-w-full !rounded-none object-contain sm:!h-[78%] sm:!w-[80%] ${getLogoScaleClass(
                      broker.slug
                    )}`}
                  />
                ) : (
                  <span className="break-words px-1 text-center text-[13px] font-black text-[#102747] sm:text-[21px]">
                    {broker.name}
                  </span>
                )}
              </div>

              {rating !== null &&
                Number.isFinite(rating) && (
                  <div
                    dir="ltr"
                    className="flex items-center justify-center gap-1 rounded-lg border border-emerald-100 bg-[#edf7ec] px-1 py-2 sm:py-3"
                  >
                    <Star
                      size={14}
                      className="shrink-0 fill-amber-400 text-amber-400"
                    />

                    <span className="text-[13px] font-black text-emerald-700 sm:text-[20px]">
                      {rating.toFixed(2)}
                    </span>

                    <span className="text-[9px] text-slate-500 sm:text-[12px]">
                      / 5
                    </span>
                  </div>
                )}

              <div className="mt-3 hidden text-center text-[14px] font-black text-[#102747] sm:block">
                {broker.name}
              </div>

              <div className="mt-2 hidden flex-1 rounded-lg bg-[#f5f8fb] p-3 text-center text-[12px] leading-6 text-slate-600 sm:block">
                تعرف على الحسابات والمنصات
                والتراخيص وتكاليف تداول
                المؤشرات لدى الشركة.
              </div>

              <div className="mt-auto space-y-1.5 pt-2 sm:space-y-2 sm:pt-4">
                {broker.slug && (
                  <Link
                    href={`/brokers/${broker.slug}`}
                    className="flex min-h-[37px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-1 text-center text-[10px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:min-h-[43px] sm:px-3 sm:text-[13px]"
                  >
                    تقييم الشركة
                  </Link>
                )}

                {accountUrl && (
                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="sponsored nofollow noopener noreferrer"
                    className="flex min-h-[37px] items-center justify-center rounded-lg bg-[#176ac8] px-1 text-center text-[10px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:min-h-[43px] sm:px-3 sm:text-[13px]"
                  >
                    فتح حساب
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </ResearchPanel>
  );
}

/* =========================================================
   INDEX BROKERS CTA
========================================================= */

function IndexBrokersCTA() {
  return (
    <div
      dir="rtl"
      className="!my-6 flex flex-col gap-3 rounded-xl border border-blue-100 bg-[#edf4fc] p-3.5 sm:flex-row sm:items-center sm:justify-between sm:p-5"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#176ac8] sm:h-12 sm:w-12">
          <ChartNoAxesCombined size={25} />
        </div>

        <div>
          <div className="text-[14px] font-black text-[#102747] sm:text-[16px]">
            قارن شركات تداول المؤشرات
          </div>

          <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
            التقييمات والتراخيص والمنصات
            والحسابات وتكاليف التداول.
          </div>
        </div>
      </div>

      <Link
        href={LINKS.indexBrokers}
        className="flex min-h-[43px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-4 text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:text-[13px]"
      >
        أفضل شركات تداول المؤشرات

        <ArrowLeft
          size={16}
          className="shrink-0"
        />
      </Link>
    </div>
  );
}

/* =========================================================
   RELATED MARKET RESEARCH
========================================================= */

function RelatedResearch() {
  const items = [
    {
      title: "توقعات أسعار الذهب 2027",
      href: LINKS.goldForecast,
      icon: <TrendingUp size={22} />,
    },
    {
      title: "توقعات أسعار النفط 2027",
      href: LINKS.oilForecast,
      icon: <CircleDollarSign size={22} />,
    },
    {
      title: "التقويم الاقتصادي",
      href: LINKS.calendar,
      icon: <CalendarDays size={22} />,
    },
  ];

  return (
    <ResearchPanel
      title="تابع توقعات الأسواق والأحداث الاقتصادية"
      icon={<Globe2 size={22} />}
    >
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-[#dce5ed] bg-white p-3 !no-underline transition hover:border-[#176ac8] sm:flex-col sm:items-start sm:p-4 lg:min-h-[76px] lg:flex-row lg:items-center lg:gap-3"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fc] text-[#176ac8]">
              {item.icon}
            </div>

            <div className="min-w-0 flex-1 text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">
              {item.title}
            </div>

            <ArrowLeft
              size={16}
              className="shrink-0 text-[#176ac8] transition group-hover:-translate-x-1"
            />
          </Link>
        ))}
      </div>
    </ResearchPanel>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "ما توقعات مؤشر داو جونز لعام 2027؟",

    answer:
      "أظهر استطلاع رويترز المنشور في 24 نوفمبر 2026 أن القيمة الوسيطة لتوقعات المحللين لمؤشر داو جونز بنهاية 2027 بلغت 53,800 نقطة. وتعتمد إمكانية الوصول إلى هذا المستوى على أداء الاقتصاد الأمريكي وأرباح الشركات وسياسة الاحتياطي الفيدرالي وظروف الأسواق المالية.",
  },

  {
    question:
      "هل يمكن أن يصل داو جونز إلى 55 ألف نقطة في 2027؟",

    answer:
      "يمكن أن يصل المؤشر إلى مستويات أعلى من 55 ألف نقطة في حال تحسن أرباح الشركات وتراجع المخاطر الاقتصادية وعودة الطلب القوي على الأسهم الأمريكية. لكن هذا المستوى غير مضمون، وقد يختلف الأداء الفعلي بصورة كبيرة عن التوقعات.",
  },

  {
    question:
      "هل سيرتفع مؤشر داو جونز أم ينخفض في 2027؟",

    answer:
      "يميل التوقع الوسيط لاستطلاع رويترز إلى الارتفاع مقارنة بالإغلاق المرجعي للتقرير، لكن استمرار التضخم وارتفاع الفائدة وتراجع الأرباح قد يؤدي إلى تغير الاتجاه. لذلك من المهم التمييز بين التوقع الأساسي والسيناريوهات الصعودية والهبوطية.",
  },

  {
    question:
      "كيف تؤثر الفائدة الأمريكية على مؤشر داو جونز؟",

    answer:
      "قد يؤدي ارتفاع أسعار الفائدة إلى زيادة تكاليف تمويل الشركات وتراجع جاذبية الأسهم مقارنة بالسندات. وفي المقابل قد يدعم انخفاض الفائدة تقييمات الأسهم، لكن تأثيره يعتمد أيضاً على سبب التخفيض وحالة الاقتصاد.",
  },

  {
    question:
      "ما الفرق بين مؤشر داو جونز وUS30؟",

    answer:
      "داو جونز الصناعي هو المؤشر المرجعي الذي يتتبع 30 شركة أمريكية كبيرة. أما US30 فهو رمز شائع لدى بعض شركات التداول لعقود أو مشتقات مرتبطة بالمؤشر. قد تختلف الأسعار ومواصفات العقود وأوقات التداول بين الوسيط والمؤشر المرجعي.",
  },

  {
    question:
      "هل يمكن تداول داو جونز عبر شركات الفوركس؟",

    answer:
      "توفر بعض شركات الفوركس عقود فروقات مرتبطة بمؤشر داو جونز تحت رموز مثل US30 أو DJ30 أو Wall Street 30، وفقاً للوسيط. تختلف أحجام العقود وقيمة النقطة والسبريد والهامش المطلوب وشروط التبييت حسب الشركة والحساب.",
  },

  {
    question:
      "هل توقعات داو جونز لعام 2027 مضمونة؟",

    answer:
      "لا. توقعات الأسواق المالية تعتمد على مجموعة من الافتراضات الاقتصادية والمالية التي يمكن أن تتغير في أي وقت. لا يمثل السعر المستهدف ضماناً للوصول إليه، ولا ينبغي التعامل مع السيناريوهات التحليلية باعتبارها إشارات تداول مباشرة.",
  },
];

/* =========================================================
   RESEARCH SOURCES
========================================================= */

function ResearchSources() {
  return (
    <ResearchPanel
      title="المصادر والمراجع"
      icon={<FileText size={22} />}
    >
      <div className="space-y-2">
        {SOURCES.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-[#dce5ed] bg-white p-3 !no-underline transition hover:border-[#176ac8] sm:p-4"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fc] text-[#176ac8]">
              <Globe2 size={20} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-black leading-6 text-[#176ac8] sm:text-[14px]">
                {source.title}
              </div>

              <div className="mt-1 text-[10px] text-slate-500 sm:text-[12px]">
                {source.date}
              </div>
            </div>

            <ExternalLink
              size={16}
              className="shrink-0 text-slate-400"
            />
          </a>
        ))}
      </div>
    </ResearchPanel>
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function DowJonesForecast2027ArabicPage() {
  const brokers =
    await getFeaturedIndexBrokers();

  return (
    <ArticleLayout
      language="ar"
      slug={SLUG}
      title={ARTICLE.title}
      description={ARTICLE.description}
      category={CATEGORY}
      categoryHref={CATEGORY_HREF}
      subcategory={ARTICLE.subcategory}
      articleType={ARTICLE.articleType}
      breadcrumbTitle={ARTICLE.shortTitle}
      author={ARTICLE.author}
      published={ARTICLE.published}
      modified={ARTICLE.modified}
      heroImage={HERO_IMAGE}
      heroImageAlt={ARTICLE.heroAlt}
      heroImageCaption={ARTICLE.heroCaption}
      contents={contents}
      structuredData={
        <ArticleStructuredData
          config={ARTICLE_SEO}
        />
      }
      introduction={
        <>
          <Paragraph>
            يترقب المستثمرون والمتداولون
            في الأسواق المالية مستقبل{" "}
            <Strong>
              مؤشر داو جونز الصناعي
              (Dow Jones Industrial Average)
            </Strong>{" "}
            خلال عام 2027، في ظل التغيرات
            التي يشهدها الاقتصاد الأمريكي
            واستمرار حالة عدم اليقين بشأن
            أسعار الفائدة والتضخم وأرباح
            الشركات الكبرى.
          </Paragraph>

          <Paragraph>
            وبعد التحركات المتباينة التي
            سجلها المؤشر خلال عام 2026،
            تتجه الأنظار نحو قدرة الأسهم
            الأمريكية على استعادة مستوياتها
            المرتفعة، وما إذا كان داو جونز
            يستطيع تجاوز حاجز 55 ألف نقطة
            خلال العام المقبل.
          </Paragraph>

          <Paragraph>
            في هذا التقرير من بروكر العرب،
            نستعرض توقعات مؤشر داو جونز
            لعام 2027 استناداً إلى استطلاعات
            المحللين والبيانات الاقتصادية
            الرسمية والأداء التاريخي للمؤشر،
            مع تقديم ثلاثة سيناريوهات
            تحليلية محتملة والعوامل التي
            قد تؤثر على اتجاه السوق.
          </Paragraph>
        </>
      }
    >
      {/* =====================================================
          SECTION 1 — DOW JONES OUTLOOK
      ====================================================== */}

      <ArticleSection
        id="dow-jones-outlook"
        eyebrow="نظرة مستقبلية"
        title="توقعات مؤشر داو جونز لعام 2027"
      >
        <Paragraph>
          تشير نتائج استطلاع رويترز المنشور
          في 24 نوفمبر 2026 إلى أن القيمة
          الوسيطة لتوقعات المحللين لمؤشر
          داو جونز الصناعي بنهاية عام 2027
          بلغت{" "}
          <Strong>53,800 نقطة</Strong>
          ، وهو مستوى أعلى بنحو 8.1% من
          إغلاق المؤشر المرجعي المستخدم في
          هذا التقرير بتاريخ 22 ديسمبر 2026.
        </Paragraph>

        <MarketOutlookSnapshot />

        <Paragraph>
          يعكس هذا التوقع نظرة إيجابية
          نسبياً تجاه مستقبل الأسهم
          الأمريكية، على الرغم من استمرار
          المخاطر المرتبطة بالتضخم وأسعار
          الفائدة وتقييمات الشركات المالية
          والتكنولوجية.
        </Paragraph>

        <Paragraph>
          ويختلف مؤشر داو جونز عن بعض
          المؤشرات الأمريكية الأخرى في
          طريقة احتساب أوزانه. فهو يتكون
          من 30 شركة أمريكية كبيرة،
          ويعتمد على أسعار أسهم الشركات
          في تحديد تأثيرها النسبي داخل
          المؤشر، وليس على القيمة السوقية
          وحدها كما هو الحال في مؤشر
          S&P 500.
        </Paragraph>

        <Note
          title="هل يعني التوقع ارتفاعاً مستمراً طوال عام 2027؟"
          tone="blue"
        >
          لا. يمكن أن ينهي المؤشر العام
          عند مستوى أعلى رغم تعرضه
          لتراجعات كبيرة خلال بعض أشهر
          السنة. السعر المستهدف في نهاية
          العام يختلف عن المسار الذي قد
          يسلكه المؤشر خلال العام.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2 — HISTORICAL PERFORMANCE
      ====================================================== */}

      <ArticleSection
        id="performance-2026"
        eyebrow="الأداء التاريخي"
        title="كيف كان أداء مؤشر داو جونز خلال عام 2026؟"
      >
        <Paragraph>
          أنهى مؤشر داو جونز عام 2024
          بالقرب من 42,544 نقطة،
          قبل أن يرتفع إلى 48,063 نقطة
          بنهاية عام 2025، مسجلاً
          مكاسب سعرية بلغت نحو 13%
          خلال ذلك العام.
        </Paragraph>

        <Paragraph>
          وواصل المؤشر تسجيل مستويات
          مرتفعة خلال أجزاء من عام 2026،
          حيث أغلق عند 54,349.12 نقطة
          في الخامس من أغسطس، قبل أن
          يتراجع خلال الأشهر اللاحقة
          ويعود إلى نطاق أقل من 50 ألف
          نقطة في ديسمبر.
        </Paragraph>

        <HistoricalPerformanceChart />

        <Paragraph>
          ووفق بيانات الإغلاق المتاحة حتى
          22 ديسمبر 2026، بلغ المؤشر
          49,781.23 نقطة، مرتفعاً بنحو
          3.6% مقارنة بنهاية 2025،
          ولكنه بقي أقل بنحو 8.4% من
          مستوى إغلاق الخامس من أغسطس.
        </Paragraph>

        <HistoricalLevels />

        <SubHeading>
          ماذا يعني أداء عام 2026 بالنسبة إلى 2027؟
        </SubHeading>

        <Paragraph>
          تعكس تحركات المؤشر خلال عام 2026
          أهمية التمييز بين ارتفاع السوق
          على أساس سنوي وقدرته على الحفاظ
          على مستوياته المرتفعة. فقد يكون
          المؤشر مرتفعاً مقارنة بنهاية
          العام السابق، ولكنه في الوقت
          نفسه يتداول دون مستويات سجلها
          في منتصف العام.
        </Paragraph>

        <Paragraph>
          وسيكون مدى قدرة المؤشر على
          استعادة تلك المستويات من أبرز
          العناصر التي يراقبها المحللون
          في الأشهر الأولى من 2027،
          إلى جانب البيانات الاقتصادية
          ونتائج أعمال الشركات.
        </Paragraph>

        <Note
          title="تاريخ البيانات المستخدمة في التقرير"
          tone="blue"
        >
          لم ينتهِ عام 2026 بعد عند إعداد
          هذا التقرير. لذلك فإن الأداء
          المذكور لعام 2026 محسوب حتى
          إغلاق 22 ديسمبر، ولا يمثل
          بالضرورة الأداء النهائي للعام.
          كما أن هذه الأرقام لا تتضمن
          إعادة استثمار توزيعات الأرباح.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 3 — ANALYST FORECASTS
      ====================================================== */}

      <ArticleSection
        id="analyst-forecasts"
        eyebrow="توقعات الأسواق"
        title="ماذا يتوقع المحللون والمؤسسات المالية لمؤشر داو جونز في 2027؟"
      >
        <Paragraph>
          تعتمد المؤسسات المالية الكبرى
          عند إعداد توقعاتها للأسهم
          الأمريكية على مجموعة من
          المتغيرات، أبرزها الأرباح
          المتوقعة للشركات ومعدلات
          الفائدة والنمو الاقتصادي
          ومستويات تقييم الأسهم.
        </Paragraph>

        <Paragraph>
          ومن المهم الإشارة إلى أن كثيراً
          من بنوك الاستثمار تنشر أهدافها
          السنوية لمؤشر S&P 500، دون
          تقديم هدف سعري مستقل لمؤشر
          داو جونز الصناعي.
        </Paragraph>

        <ReutersForecastCard />

        <Paragraph>
          يمثل مستوى 53,800 نقطة القيمة
          الوسيطة للتوقعات التي أوردتها
          رويترز، وليس توقعاً صادراً عن
          جهة مالية واحدة أو ضماناً بأن
          المؤشر سينهي العام عند هذا
          المستوى تحديداً.
        </Paragraph>

        <SubHeading>
          لماذا تختلف توقعات داو جونز عن S&P 500؟
        </SubHeading>

        <Paragraph>
          على الرغم من أن المؤشرين يتأثران
          بالاقتصاد الأمريكي والسياسة
          النقدية نفسها، فإن اختلاف عدد
          الشركات وتركيبتها وأسلوب توزيع
          الأوزان يمكن أن يؤدي إلى تباين
          ملحوظ في الأداء.
        </Paragraph>

        <Paragraph>
          فقد ترتفع أسهم شركات تكنولوجية
          كبيرة وتدفع S&P 500 للصعود،
          بينما يسجل داو جونز ارتفاعاً
          أقل إذا كانت حركة الشركات ذات
          الأوزان السعرية المرتفعة داخله
          أضعف.
        </Paragraph>

        <Note
          title="منهجية بروكر العرب في عرض التوقعات"
          tone="blue"
        >
          لا ننسب أهدافاً سعرية خاصة بمؤشر
          S&P 500 إلى مؤشر داو جونز.
          كما نفصل بين التوقعات المنشورة
          للمحللين والسيناريوهات الافتراضية
          المعدة لأغراض التحليل في هذا التقرير.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 4 — FEDERAL RESERVE
      ====================================================== */}

      <ArticleSection
        id="federal-reserve"
        eyebrow="السياسة النقدية الأمريكية"
        title="تأثير أسعار الفائدة الأمريكية على داو جونز في 2027"
      >
        <Paragraph>
          تعد السياسة النقدية للاحتياطي
          الفيدرالي أحد أهم العوامل
          التي قد تحدد اتجاه مؤشرات
          الأسهم الأمريكية خلال عام
          2027، خصوصاً في ظل استمرار
          الاهتمام بمستويات التضخم
          وتكاليف الاقتراض.
        </Paragraph>

        <Paragraph>
          وأظهر ملخص التوقعات الاقتصادية
          الصادر عن الفيدرالي في 9 ديسمبر
          2026 أن القيمة الوسيطة للفائدة
          المناسبة في نهاية عام 2027
          بلغت نحو 4.6%، مقارنة بنحو
          4.1% لنهاية 2026 ضمن
          التوقعات نفسها.
        </Paragraph>

        <FedProjections />

        <SubHeading>
          هل ارتفاع الفائدة سلبي دائماً للأسهم؟
        </SubHeading>

        <Paragraph>
          قد يؤدي ارتفاع الفائدة إلى
          زيادة تكاليف الاقتراض، ورفع
          معدل الخصم المستخدم في تقييم
          الأرباح المستقبلية للشركات،
          مما يضغط على أسعار بعض الأسهم.
        </Paragraph>

        <InterestRateImpact />

        <Paragraph>
          إلا أن العلاقة ليست مباشرة
          في جميع الحالات، إذ قد تتمكن
          الشركات التي تحقق نمواً قوياً
          في الأرباح من مواجهة آثار
          ارتفاع تكاليف التمويل.
          كما يمكن لبعض المؤسسات المالية
          الاستفادة من بيئة الفائدة المرتفعة
          ضمن ظروف معينة.
        </Paragraph>

        <Paragraph>
          لذلك فإن كيفية تغير توقعات
          الأسواق لقرارات الفيدرالي
          قد تكون أكثر أهمية من مستوى
          الفائدة وحده، خاصة عندما
          تأتي البيانات الاقتصادية
          مخالفة لما كان المستثمرون
          يتوقعونه.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5 — US ECONOMY
      ====================================================== */}

      <ArticleSection
        id="us-economy"
        eyebrow="النمو والتضخم"
        title="كيف يؤثر الاقتصاد الأمريكي على توقعات داو جونز 2027؟"
      >
        <Paragraph>
          يتأثر أداء مؤشر داو جونز بقدرة
          الاقتصاد الأمريكي على مواصلة
          النمو دون الدخول في مرحلة
          ركود اقتصادي حاد، لأن نشاط
          الشركات وإيراداتها يرتبطان
          بمستويات الاستهلاك والاستثمار
          والطلب على السلع والخدمات.
        </Paragraph>

        <SubHeading>
          النمو الاقتصادي الأمريكي
        </SubHeading>

        <Paragraph>
          يتوقع مسؤولو الفيدرالي، وفق
          التقديرات الوسيطة المنشورة في
          ديسمبر 2026، نمو الناتج المحلي
          الإجمالي الحقيقي بنسبة 2.5%
          خلال عام 2027، مقارنة
          بتوقع نمو قدره 2.9% لعام 2026.
          ويشير ذلك إلى توقع تباطؤ
          نسبي في النمو مع استمرار
          التوسع الاقتصادي.
        </Paragraph>

        <SubHeading>
          التضخم والقدرة الشرائية
        </SubHeading>

        <Paragraph>
          يتضمن التقرير نفسه توقع تراجع
          تضخم نفقات الاستهلاك الشخصي
          PCE إلى 2.4% خلال 2027،
          مقابل 3.7% ضمن توقعات 2026.
          وقد يدعم انخفاض التضخم القدرة
          الشرائية للأسر ويخفف بعض
          الضغوط على هوامش أرباح الشركات.
        </Paragraph>

        <SubHeading>
          سوق العمل والإنفاق الاستهلاكي
        </SubHeading>

        <Paragraph>
          تشير التوقعات الوسيطة أيضاً
          إلى معدل بطالة بنحو 4.2%
          خلال 2027. وسيبقى سوق العمل
          من أهم المؤشرات التي يتابعها
          المستثمرون، لأن تراجع التوظيف
          بصورة حادة قد ينعكس على
          الاستهلاك وثقة الشركات
          والأسر.
        </Paragraph>

        <Paragraph>
          ويمكن متابعة مواعيد صدور
          بيانات التضخم والوظائف والناتج
          المحلي وقرارات البنوك المركزية
          من خلال{" "}
          <InternalLink href={LINKS.calendar}>
            التقويم الاقتصادي
          </InternalLink>{" "}
          لدى بروكر العرب.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6 — CORPORATE EARNINGS
      ====================================================== */}

      <ArticleSection
        id="corporate-earnings"
        eyebrow="أرباح الشركات الأمريكية"
        title="أرباح الشركات والقطاعات المؤثرة في مؤشر داو جونز"
      >
        <Paragraph>
          لا يعتمد ارتفاع داو جونز على
          أداء الاقتصاد الكلي وحده،
          بل يتأثر أيضاً بالنتائج المالية
          للشركات المكونة للمؤشر وتوقعات
          نمو أرباحها وإيراداتها خلال
          الفترات المقبلة.
        </Paragraph>

        <SectorInfluence />

        <SubHeading>
          دور شركات التكنولوجيا والذكاء الاصطناعي
        </SubHeading>

        <Paragraph>
          أصبحت الاستثمارات المرتبطة
          بالذكاء الاصطناعي أحد أبرز
          محاور اهتمام أسواق الأسهم
          الأمريكية، حيث يراقب المستثمرون
          قدرة الشركات على تحويل النفقات
          الكبيرة على البنية التحتية
          والتكنولوجيا إلى نمو حقيقي
          ومستدام في الإيرادات والأرباح.
        </Paragraph>

        <Paragraph>
          وقد تؤدي نتائج الشركات التي
          تتجاوز توقعات الأسواق إلى
          دعم شهية المخاطرة، بينما قد
          تؤدي الأرباح المخيبة للآمال
          أو ارتفاع تكاليف الاستثمار
          إلى موجات من إعادة تقييم الأسهم.
        </Paragraph>

        <SubHeading>
          أهمية طريقة احتساب مؤشر داو جونز
        </SubHeading>

        <Paragraph>
          نظراً لطريقة الترجيح السعري
          التي يعتمدها المؤشر، قد يكون
          تأثير تحرك سهم مرتفع السعر
          أكبر من تأثير تحرك سهم آخر
          منخفض السعر بالنسبة المئوية
          نفسها. ولذلك لا يشترط ارتفاع
          جميع قطاعات الاقتصاد لكي يسجل
          داو جونز مكاسب، كما قد يتراجع
          نتيجة ضعف عدد محدود من الأسهم
          المؤثرة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7 — TECHNICAL ANALYSIS
      ====================================================== */}

      <ArticleSection
        id="technical-analysis"
        eyebrow="التحليل الفني طويل الأجل"
        title="التحليل الفني لمؤشر داو جونز ومستويات الدعم والمقاومة"
      >
        <Paragraph>
          يدخل مؤشر داو جونز المرحلة
          الأخيرة من عام 2026 بالقرب
          من المستوى النفسي البالغ
          50 ألف نقطة، بعد تراجعه عن
          بعض المستويات المرتفعة
          التي سجلها خلال العام.
        </Paragraph>

        <Paragraph>
          وتوفر الإغلاقات التاريخية
          مجموعة من المناطق السعرية
          المرجعية التي يمكن مراقبتها
          عند تقييم اتجاه المؤشر خلال
          الأشهر الأولى من 2027.
        </Paragraph>

        <TechnicalLevels />

        <SubHeading>
          أهمية مستوى 50 ألف نقطة
        </SubHeading>

        <Paragraph>
          يمثل مستوى 50 ألف نقطة مستوى
          نفسياً دائرياً بارزاً،
          ومن الممكن أن يحظى باهتمام
          المتداولين والمحللين عند
          مراقبة تحركات الأسعار.
          لكن تجاوز هذا المستوى لفترة
          قصيرة لا يكفي وحده لتأكيد
          اتجاه صعودي مستدام.
        </Paragraph>

        <SubHeading>
          هل يستطيع داو جونز استعادة مستويات أغسطس؟
        </SubHeading>

        <Paragraph>
          يمثل مستوى 54,350 نقطة
          تقريباً مرجعاً سعرياً مهماً
          نظراً لقربه من إغلاق المؤشر
          في الخامس من أغسطس 2026.
          وقد يشير استعادة تلك المنطقة
          والثبات فوقها إلى تحسن في
          زخم الاتجاه الصعودي، إذا
          تزامن ذلك مع ظروف اقتصادية
          ومالية داعمة.
        </Paragraph>

        <SubHeading>
          ماذا لو تراجع المؤشر دون مستويات ديسمبر؟
        </SubHeading>

        <Paragraph>
          قد يشير كسر مناطق الإغلاق
          المنخفضة المسجلة خلال ديسمبر
          إلى استمرار الضغوط البيعية
          وإعادة تقييم توقعات الارتفاع.
          ومع ذلك، ينبغي متابعة الإغلاقات
          على الأطر الزمنية الأكبر
          وتطور الأخبار الاقتصادية
          لتقييم أهمية أي اختراق أو كسر.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8 — MARKET SCENARIOS
      ====================================================== */}

      <ArticleSection
        id="price-scenarios"
        eyebrow="سيناريوهات بروكر العرب"
        title="السيناريوهات المحتملة لمؤشر داو جونز لعام 2027"
      >
        <Paragraph>
          نظراً إلى صعوبة التنبؤ الدقيق
          بمستوى المؤشر بعد عام كامل،
          يمكن دراسة مستقبل داو جونز
          من خلال ثلاثة نطاقات افتراضية
          تعكس ظروفاً اقتصادية ومالية
          مختلفة.
        </Paragraph>

        <ForecastScenarios />

        <SubHeading>
          السيناريو الأساسي
        </SubHeading>

        <Paragraph>
          يقوم السيناريو الأساسي على
          استمرار نمو الاقتصاد الأمريكي
          وأرباح الشركات بصورة معتدلة،
          مع تراجع تدريجي للتضخم وعدم
          حدوث تغير جذري في البيئة
          المالية. ويشمل النطاق التحليلي
          في هذه الحالة مستوى التوقع
          الوسيط لاستطلاع رويترز.
        </Paragraph>

        <SubHeading>
          السيناريو الصعودي
        </SubHeading>

        <Paragraph>
          قد تتحسن آفاق المؤشر إذا تفوقت
          أرباح الشركات على التوقعات
          وتراجعت الضغوط التضخمية بصورة
          أسرع، خاصة إذا اتسع نطاق
          ارتفاع الأسهم ليشمل قطاعات
          متعددة بدلاً من الاعتماد
          على مجموعة محدودة من الشركات.
        </Paragraph>

        <SubHeading>
          السيناريو الهبوطي
        </SubHeading>

        <Paragraph>
          في المقابل، قد يتعرض المؤشر
          لضغوط إضافية إذا تباطأ
          الاقتصاد بصورة حادة أو
          تراجعت الأرباح أو اضطر
          الفيدرالي إلى تشديد السياسة
          النقدية أكثر مما تتوقعه
          الأسواق.
        </Paragraph>

        <Note
          title="كيف تم تحديد نطاقات السيناريوهات؟"
          tone="blue"
        >
          استندت السيناريوهات إلى اختبار
          نسب تغير افتراضية من مستوى
          الإغلاق المرجعي البالغ 49,781.23
          نقطة، وليست ناتجة عن نموذج
          إحصائي يتنبأ بالسعر المستقبلي.
          ولا تمثل النطاقات احتمالات
          مؤكدة أو جميع النتائج الممكنة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 9 — MARKET RISKS
      ====================================================== */}

      <ArticleSection
        id="market-risks"
        eyebrow="مخاطر التوقعات"
        title="ما المخاطر التي قد تغير توقعات داو جونز خلال 2027؟"
      >
        <Paragraph>
          حتى مع وجود توقعات إيجابية
          نسبياً للأسهم الأمريكية،
          تبقى المؤشرات عرضة لتغيرات
          مفاجئة نتيجة عوامل اقتصادية
          ومالية وسياسية قد لا تكون
          محسوبة بالكامل في التقديرات
          السنوية.
        </Paragraph>

        <MarketRiskFactors />

        <SubHeading>
          تأثير أسعار النفط والطاقة
        </SubHeading>

        <Paragraph>
          يمكن أن يؤدي ارتفاع أسعار
          الطاقة بصورة حادة إلى زيادة
          تكاليف النقل والإنتاج ورفع
          الضغوط التضخمية، مما قد يؤثر
          في أرباح الشركات والسياسة
          النقدية.
        </Paragraph>

        <Paragraph>
          وفي المقابل، قد يعكس انخفاض
          أسعار النفط ضعفاً في الطلب
          العالمي في بعض الحالات،
          وليس بالضرورة تحسناً في
          الظروف الاقتصادية.
        </Paragraph>

        <Paragraph>
          لهذا السبب، من المفيد متابعة
          أداء أسواق الأسهم إلى جانب
          أسواق الطاقة والمعادن والبيانات
          الاقتصادية، وعدم النظر إلى
          كل سوق بصورة منفصلة.
        </Paragraph>

        <RelatedResearch />
      </ArticleSection>

      {/* =====================================================
          SECTION 10 — TRADING US30
      ====================================================== */}

      <ArticleSection
        id="trading-us30"
        eyebrow="تداول المؤشرات الأمريكية"
        title="كيفية تداول مؤشر داو جونز US30 وشركات التداول"
      >
        <Paragraph>
          لا يمكن شراء مؤشر داو جونز
          الصناعي نفسه باعتباره سهماً
          مستقلاً، لأنه يمثل مقياساً
          لأداء مجموعة من الشركات
          الأمريكية.
        </Paragraph>

        <Paragraph>
          إلا أن هناك أدوات مالية مختلفة
          توفر تعرضاً لتحركات المؤشر،
          مثل صناديق المؤشرات والعقود
          المستقبلية وعقود الفروقات.
          وتوفر بعض شركات الفوركس
          والـCFD إمكانية تداول أدوات
          مرتبطة بمؤشر داو جونز تحت
          رموز مثل US30 أو DJ30 أو
          Wall Street 30.
        </Paragraph>

        <IndexBrokerCards brokers={brokers} />

        <Paragraph>
          تختلف مواصفات عقود تداول
          المؤشرات بين الشركات، وتشمل
          هذه الاختلافات حجم العقد وقيمة
          حركة النقطة والسبريد والعمولات
          والرافعة المالية ورسوم الاحتفاظ
          بالصفقات.
        </Paragraph>

        <Paragraph>
          وقد يكون السعر المعروض في
          منصة التداول مختلفاً بشكل
          محدود عن قيمة المؤشر النقدي
          المرجعي، تبعاً لأسلوب تسعير
          المنتج وساعات التداول وتكاليف
          التمويل.
        </Paragraph>

        <IndexBrokersCTA />

        <Note
          title="توقع المؤشر لا يساوي نتيجة صفقة التداول"
          tone="blue"
        >
          قد ترتفع قيمة المؤشر خلال
          العام، بينما يتعرض متداول
          يستخدم الرافعة المالية إلى
          خسائر كبيرة خلال التراجعات
          المؤقتة أو نتيجة تكاليف التداول
          والهامش المطلوب. تعرف على{" "}
          <InternalLink href={LINKS.leverage}>
            مخاطر التداول بالرافعة المالية العالية
          </InternalLink>
          {" "}قبل استخدام عقود الفروقات.
        </Note>

        <Paragraph>
          يمكن مراجعة{" "}
          <InternalLink href={LINKS.compareAccounts}>
            قسم مقارنة حسابات التداول
          </InternalLink>{" "}
          و
          <InternalLink href={LINKS.licenses}>
            تراخيص شركات التداول
          </InternalLink>{" "}
          للتعرف على الفروق بين الحسابات
          والجهات الرقابية وشروط التداول.
        </Paragraph>

        <Note
          title="خلاصة بروكر العرب حول توقعات داو جونز 2027"
          tone="blue"
        >
          تشير التوقعات المنشورة إلى
          إمكانية تحقيق مؤشر داو جونز
          مكاسب خلال عام 2027، لكن
          استمرار التضخم وتغير مسار
          الفائدة الأمريكية ونتائج
          أعمال الشركات قد تؤدي إلى
          تباين واضح في الأداء.
          ويبقى مستوى 53,800 نقطة
          أبرز مرجع لتوقع الاستطلاع
          الذي اعتمدناه، مع ضرورة
          متابعة البيانات الجديدة
          وتقييم التوقعات عند تغير
          الظروف الاقتصادية.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 11 — FAQ
      ====================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة وأجوبة"
        title="الأسئلة الشائعة حول توقعات مؤشر داو جونز 2027"
      >
        {FAQs.map((item) => (
          <FAQItem
            key={item.question}
            question={item.question}
          >
            {item.answer}
          </FAQItem>
        ))}
      </ArticleSection>

      {/* =====================================================
          RESEARCH SOURCES
      ====================================================== */}

      <ResearchSources />

    </ArticleLayout>
  );
}