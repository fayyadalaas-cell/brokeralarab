import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowLeft,
  ArrowUpRight,
  ArrowDownRight,
  ArrowLeftRight,
  BarChart3,
  Calculator,
  Clock3,
  CalendarDays,
  Globe2,
  Landmark,
  Layers,
  TrendingUp,
  TrendingDown,
  Wallet,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  DollarSign,
  ChartCandlestick,
  Info,
  Sun,
  Snowflake,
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
   ARABIC ARTICLE
   S&P 500 TRADING GUIDE
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "sp500-trading-guide";
const HERO_IMAGE = "/articles/sp500-trading-guide.webp";

const CATEGORY = "أدلة التداول";
const CATEGORY_HREF = "/articles/category/trading-guides";

/* =========================================================
   ARTICLE INFORMATION
========================================================= */

const ARTICLE = {
  title: "كيفية تداول مؤشر S&P 500",

  seoTitle: "تداول مؤشر S&P 500 – الرموز والرسوم",

  titleMain: "كيفية تداول مؤشر",

  titleHighlight: "S&P 500",

  shortTitle: "تداول مؤشر S&P 500",

  description:
    "تعرف على كيفية تداول مؤشر S&P 500 عبر الإنترنت، ورموزه US500 وSPX500، وحساب قيمة النقطة واللوت، وساعات التداول والسبريد والرسوم وأفضل شركات تداول المؤشرات الأمريكية.",

  author: "فريق تحرير بروكر العرب",

  subcategory: CATEGORY,

  articleType: "دليل تداول المؤشرات",

  breadcrumb: "تداول مؤشر S&P 500",

  published: "2026-12-22",

  modified: "2026-12-22",

  heroAlt:
    "كيفية تداول مؤشر ستاندرد آند بورز 500 عبر منصات التداول الإلكترونية والأسواق المالية الأمريكية",

  heroCaption:
    "يمثل مؤشر S&P 500 أداء مجموعة واسعة من الشركات الأمريكية الكبرى، وتوفر شركات التداول أدوات مالية مرتبطة بحركته السعرية.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  indices: "/best-brokers/indices",

  brokers: "/brokers",

  compare: "/compare",

  nasdaq: "/articles/nasdaq-100-trading-guide",

  oil: "/articles/how-to-trade-oil-online",

  newYork: "/articles/new-york-forex-session",

  marketHours: "/tools/market-hours",

  economicCalendar: "/tools/economic-calendar",

  marginCalculator: "/tools/margin-calculator",

  profitCalculator: "/tools/profit-calculator",

  highLeverage: "/articles/high-leverage-trading-risks",

  swapFees: "/articles/forex-swap-fees-calculation",

  spread: "/learn-trading/spread",

  verifyLicense: "/articles/how-to-verify-forex-broker-license",

  balanceMargin: "/articles/forex-balance-vs-free-margin",

  ecnStp: "/articles/ecn-vs-stp-forex-brokers",

  fixedVariableSpread: "/articles/fixed-vs-variable-spread",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const sources = [
  {
    title: "S&P Dow Jones Indices – مؤشر S&P 500",
    url: "https://www.spglobal.com/spdji/en/indices/equity/sp-500/",
  },
  {
    title: "NYSE – ساعات التداول الرسمية",
    url: "https://www.nyse.com/trade/hours-calendars",
  },
  {
    title: "CME Group – مواصفات العقود الآجلة لمؤشر S&P 500",
    url: "https://www.cmegroup.com/markets/equities/sp/sandp-futures.html",
  },
];

const brokerSymbols = [
  {
    name: "Exness",
    symbols: ["US500", "US500_x100"],
    href: "https://get.exness.help/hc/ar/articles/17854383867548",
  },
  {
    name: "Equiti",
    symbols: ["US500 Roll"],
    href: "https://www.equiti.com/jo-en/products/indices/",
  },
  {
    name: "XS",
    symbols: ["US500"],
    href: "https://www.xs.com/en/markets/indices/",
  },
  {
    name: "Tickmill",
    symbols: ["US500"],
    href: "https://www.tickmill.com/instruments/us500",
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
    "مؤشر S&P 500",
    "تداول المؤشرات",
    "المؤشرات الأمريكية",
    "عقود الفروقات",
    "الأسواق الأمريكية",
  ],

  keywords: [
    "كيفية تداول مؤشر S&P 500",
    "تداول مؤشر S&P 500",
    "مؤشر ستاندرد آند بورز 500",
    "تداول مؤشر US500",
    "تداول SPX500",
    "رمز مؤشر S&P 500 في MT4",
    "رمز مؤشر S&P 500 في MT5",
    "رمز ستاندرد آند بورز في التداول",
    "قيمة النقطة في مؤشر S&P 500",
    "حساب اللوت في US500",
    "ساعات تداول مؤشر S&P 500",
    "مواعيد تداول US500",
    "سبريد مؤشر S&P 500",
    "أفضل شركات تداول S&P 500",
    "تداول المؤشرات الأمريكية",
  ],

  about: [
    {
      "@type": "Thing",
      name: "S&P 500 Index",
    },
    {
      "@type": "Thing",
      name: "Index Trading",
    },
    {
      "@type": "Thing",
      name: "Contracts for Difference",
    },
    {
      "@type": "Thing",
      name: "United States Stock Market",
    },
    {
      "@type": "Thing",
      name: "Trading Costs",
    },
  ],

  sources,
};

export const metadata = createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "what-is-sp500",
    label: "ما هو مؤشر S&P 500؟",
  },
  {
    id: "trading-methods",
    label: "طرق تداول مؤشر S&P 500",
  },
  {
    id: "trading-symbol",
    label: "رمز المؤشر في منصات التداول",
  },
  {
    id: "best-brokers",
    label: "شركات تداول مؤشر S&P 500",
  },
  {
    id: "how-to-trade",
    label: "كيفية تداول المؤشر خطوة بخطوة",
  },
  {
    id: "lot-size",
    label: "حساب اللوت وقيمة النقطة",
  },
  {
    id: "trading-costs",
    label: "رسوم وتكاليف تداول المؤشر",
  },
  {
    id: "trading-hours",
    label: "ساعات تداول S&P 500",
  },
  {
    id: "market-factors",
    label: "العوامل المؤثرة على المؤشر",
  },
  {
    id: "index-comparison",
    label: "الفرق بين S&P 500 وناسداك وداو جونز",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
];

/* =========================================================
   BROKER TYPES
========================================================= */

type BrokerRow = Record<string, any>;

type IndexBroker = {
  id: number | string;
  name: string;
  slug: string | null;
  logo: string | null;
  rating: number | string | null;
  platforms: unknown;
  accountUrl: string | null;
  indexScore: number;
};

/* =========================================================
   BROKER DATA HELPERS
   MATCH BEST INDICES BROKERS PAGE
========================================================= */

function getBrokerName(broker: BrokerRow) {
  return (
    broker.name_ar ||
    broker.name ||
    broker.title ||
    broker.broker_name ||
    broker.slug ||
    `شركة ${broker.id}`
  );
}

function getBrokerSlug(broker: BrokerRow) {
  return broker.slug || broker.broker_slug || null;
}

function getBrokerLogo(broker: BrokerRow) {
  return broker.logo || broker.logo_url || broker.image || null;
}

function getBrokerRating(broker: BrokerRow) {
  return (
    broker.rating ??
    broker.score ??
    broker.overall_rating ??
    null
  );
}

function getBrokerAccountUrl(broker: BrokerRow) {
  return (
    broker.real_account_url ||
    broker.account_url ||
    broker.website_url ||
    null
  );
}

function getMinimumDeposit(broker: BrokerRow) {
  return (
    broker.min_deposit ??
    broker.minimum_deposit ??
    broker.deposit_min ??
    null
  );
}

function getPlatforms(broker: BrokerRow) {
  return (
    broker.platforms ??
    broker.trading_platforms ??
    broker.platform ??
    null
  );
}

function getTradingAssets(broker: BrokerRow) {
  return (
    broker.trading_assets ??
    broker.assets ??
    broker.instruments ??
    null
  );
}

function getIslamicAccount(broker: BrokerRow) {
  return (
    broker.islamic_ar ??
    broker.islamic_account ??
    broker.islamic ??
    broker.islamic_en ??
    null
  );
}

function getArabicSupport(broker: BrokerRow) {
  return (
    broker.arabic_support ??
    broker.arabic_sup ??
    null
  );
}

function getRegulation(broker: BrokerRow) {
  return (
    broker.regulation ??
    broker.regulations ??
    broker.licenses ??
    null
  );
}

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
   INDEX BROKER RANKING
========================================================= */

function calculateIndexScore(broker: BrokerRow) {
  let score = 0;

  const rating = Number(getBrokerRating(broker));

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

  if (hasIslamicAccount(getIslamicAccount(broker))) {
    score += 2;
  }

  if (getArabicSupport(broker)) {
    score += 1;
  }

  return score;
}

/* =========================================================
   LOAD TOP THREE INDEX BROKERS
========================================================= */

async function getIndexBrokers(): Promise<IndexBroker[]> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select("*")
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {
      console.error(
        "[S&P 500 Article AR] Brokers:",
        error.message
      );

      return [];
    }

    return ((data ?? []) as BrokerRow[])
      .filter((broker) => supportsIndices(broker))
      .map((broker) => ({
        id: broker.id,

        name: getBrokerName(broker),

        slug: getBrokerSlug(broker),

        logo: getBrokerLogo(broker),

        rating: getBrokerRating(broker),

        platforms: getPlatforms(broker),

        accountUrl: getBrokerAccountUrl(broker),

        indexScore: calculateIndexScore(broker),
      }))
      .sort((a, b) => {
        if (b.indexScore !== a.indexScore) {
          return b.indexScore - a.indexScore;
        }

        return (
          (Number(b.rating) || 0) -
          (Number(a.rating) || 0)
        );
      })
      .slice(0, 3);
  } catch (error) {
    console.error(
      "[S&P 500 Article AR] Broker loading:",
      error
    );

    return [];
  }
}

function formatRating(value: number | string | null) {
  if (
    value === null ||
    value === undefined ||
    value === ""
  ) {
    return "—";
  }

  const rating = Number(value);

  return Number.isFinite(rating)
    ? rating.toFixed(2)
    : "—";
}

function getPlatformNames(value: unknown) {
  const normalized = normalizeText(value);

  const platforms: string[] = [];

  if (
    normalized.includes("mt4") ||
    normalized.includes("metatrader 4")
  ) {
    platforms.push("MT4");
  }

  if (
    normalized.includes("mt5") ||
    normalized.includes("metatrader 5")
  ) {
    platforms.push("MT5");
  }

  if (normalized.includes("ctrader")) {
    platforms.push("cTrader");
  }

  if (
    normalized.includes("tradingview") ||
    normalized.includes("trading view")
  ) {
    platforms.push("TradingView");
  }

  return platforms;
}

/* =========================================================
   INTERNAL LINKS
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
      className="inline-flex items-center gap-1.5 font-bold !text-[#176ac8] !no-underline hover:!underline"
    >
      {children}

      <ExternalLink size={12} className="shrink-0" />
    </a>
  );
}

/* =========================================================
   COMMON VISUAL COMPONENTS
========================================================= */

function VisualPanel({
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
      className="my-6 overflow-hidden rounded-[16px] border border-[#dce5ee] bg-[#f3f7fa] sm:my-8"
    >
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <div className="shrink-0 text-[#e4bd68]">
          {icon}
        </div>

        <div className="min-w-0 text-[13px] font-black !leading-6 !text-white sm:text-[16px]">
          {title}
        </div>
      </div>

      <div className="p-2.5 sm:p-4">
        {children}
      </div>

      {footer && (
        <div className="border-t border-[#e1e8ef] px-3 py-2.5 text-[10px] leading-5 text-slate-500 sm:px-4 sm:text-[11px]">
          {footer}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   INDEX OVERVIEW
========================================================= */

function IndexOverview() {
  const items = [
    {
      label: "عدد الشركات",
      value: "500",
      description: "شركة أمريكية كبرى",
      icon: <Landmark size={21} />,
      color: "bg-blue-50 text-[#176ac8]",
    },
    {
      label: "تغطية السوق",
      value: "≈80%",
      description: "من القيمة السوقية المتاحة",
      icon: <BarChart3 size={21} />,
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "عملة التسعير المرجعية",
      value: "USD",
      description: "الدولار الأمريكي",
      icon: <DollarSign size={21} />,
      color: "bg-amber-50 text-amber-700",
    },
    {
      label: "الرمز المرجعي",
      value: "SPX",
      description: "رمز شائع للمؤشر",
      icon: <ChartCandlestick size={21} />,
      color: "bg-indigo-50 text-indigo-700",
    },
  ];

  return (
    <VisualPanel
      title="مؤشر S&P 500 في لمحة"
      icon={<BarChart3 size={22} />}
      footer={<>المصدر: S&P Dow Jones Indices وبيانات المؤشر المرجعية.</>}
    >
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3">
        {items.map((item) => (
          <div
            key={item.label}
            className="min-w-0 rounded-xl border border-[#dce5ee] bg-white p-3 text-center sm:p-4"
          >
            <div
              className={`mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-lg ${item.color}`}
            >
              {item.icon}
            </div>

            <div
              dir="ltr"
              className="text-[21px] font-black text-[#102747] sm:text-[29px]"
            >
              {item.value}
            </div>

            <div className="mt-1 text-[11px] font-bold text-slate-800 sm:text-[13px]">
              {item.label}
            </div>

            <div className="mt-1 text-[10px] leading-5 text-slate-500 sm:text-[11px]">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   MARKET CAPITALIZATION WEIGHTING
========================================================= */

function WeightingExample() {
  return (
    <VisualPanel
      title="كيف يؤثر وزن الشركة على حركة المؤشر؟"
      icon={<Layers size={22} />}
      footer="مثال افتراضي للتوضيح وليس أوزاناً فعلية لشركات مدرجة في المؤشر."
    >
      <div className="grid grid-cols-2 gap-3">
        {[
          {
            name: "الشركة الأولى",
            weight: "6%",
            move: "+10%",
            impact: "+0.60%",
            width: "80%",
            color: "bg-[#176ac8]",
          },
          {
            name: "الشركة الثانية",
            weight: "1%",
            move: "+10%",
            impact: "+0.10%",
            width: "14%",
            color: "bg-emerald-500",
          },
        ].map((item) => (
          <div
            key={item.name}
            className="rounded-xl border border-[#dce5ee] bg-white p-3 sm:p-4"
          >
            <div className="text-[12px] font-black text-[#102747] sm:text-[15px]">
              {item.name}
            </div>

            <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full ${item.color}`}
                style={{ width: item.width }}
              />
            </div>

            <div className="mt-3 space-y-2 text-[11px] sm:text-[13px]">
              <div className="flex items-center justify-between">
                <span>الوزن الافتراضي</span>
                <b dir="ltr">{item.weight}</b>
              </div>

              <div className="flex items-center justify-between">
                <span>ارتفاع السهم</span>
                <b dir="ltr" className="text-emerald-700">
                  {item.move}
                </b>
              </div>
            </div>

            <div className="mt-3 rounded-lg bg-[#eef5fc] p-2 text-center">
              <div className="text-[10px] text-slate-500">
                المساهمة في تغير المؤشر
              </div>

              <div
                dir="ltr"
                className="text-[19px] font-black text-[#176ac8] sm:text-[24px]"
              >
                {item.impact}
              </div>
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   TRADING METHODS
========================================================= */

const tradingMethods = [
  {
    title: "عقود الفروقات",
    symbol: "CFDs",
    icon: <ArrowLeftRight size={23} />,
    description:
      "تداول الفرق بين سعر فتح المركز وإغلاقه دون امتلاك أسهم الشركات.",
    features: [
      "إمكانية الشراء والبيع",
      "استخدام الهامش والرافعة المالية",
      "شروط العقود تختلف حسب الوسيط",
    ],
    theme: "border-blue-100 bg-blue-50",
    color: "text-[#176ac8]",
  },
  {
    title: "صناديق المؤشرات",
    symbol: "ETFs",
    icon: <Layers size={23} />,
    description:
      "شراء وحدات في صندوق استثماري يتتبع أداء المؤشر وفق آلية الصندوق.",
    features: [
      "امتلاك وحدات في الصندوق",
      "وجود رسوم إدارة سنوية",
      "إمكانية الاستثمار طويل الأجل",
    ],
    theme: "border-emerald-100 bg-emerald-50",
    color: "text-emerald-700",
  },
  {
    title: "العقود الآجلة",
    symbol: "Futures",
    icon: <CalendarDays size={23} />,
    description:
      "عقود موحدة يتم تداولها في البورصة وفق مواصفات ومواعيد انتهاء محددة.",
    features: [
      "مواصفات عقد موحدة",
      "تواريخ انتهاء وتسوية",
      "متطلبات هامش خاصة بالعقود",
    ],
    theme: "border-amber-100 bg-amber-50",
    color: "text-amber-700",
  },
];

function TradingMethods() {
  return (
    <VisualPanel
      title="طرق الوصول إلى مؤشر S&P 500"
      icon={<Layers size={22} />}
    >
      <div className="grid gap-2.5 md:grid-cols-3">
        {tradingMethods.map((item) => (
          <div
            key={item.symbol}
            className={`rounded-xl border p-3 sm:p-4 ${item.theme}`}
          >
            <div className="flex items-center gap-2.5">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white ${item.color}`}
              >
                {item.icon}
              </div>

              <div className="min-w-0">
                <div className={`text-[14px] font-black ${item.color}`}>
                  {item.title}
                </div>

                <div
                  dir="ltr"
                  className="text-[11px] font-bold text-slate-600"
                >
                  {item.symbol}
                </div>
              </div>
            </div>

            <div className="mt-3 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              {item.description}
            </div>

            <div className="mt-3 space-y-1.5">
              {item.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-1.5 text-[11px] leading-5 text-slate-700"
                >
                  <CheckCircle2
                    size={14}
                    className={`shrink-0 ${item.color}`}
                  />

                  {feature}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   PLATFORM SYMBOLS
========================================================= */

function SymbolCards() {
  const symbols = [
    {
      symbol: "S&P 500",
      label: "الاسم الرسمي للمؤشر",
    },
    {
      symbol: "SPX",
      label: "رمز مرجعي شائع",
    },
    {
      symbol: "US500",
      label: "رمز متداول لدى الوسطاء",
    },
    {
      symbol: "SPX500",
      label: "رمز بديل لدى بعض الوسطاء",
    },
  ];

  return (
    <div className="my-5 grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3">
      {symbols.map((item) => (
        <div
          key={item.symbol}
          className="rounded-xl border border-[#dce5ee] bg-[#f3f7fc] p-3 text-center sm:p-4"
        >
          <div
            dir="ltr"
            className="text-[19px] font-black text-[#176ac8] sm:text-[23px]"
          >
            {item.symbol}
          </div>

          <div className="mt-1 text-[10px] font-medium leading-5 text-slate-600 sm:text-[12px]">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}

function BrokerSymbolTable() {
  return (
    <VisualPanel
      title="رمز S&P 500 لدى شركات التداول"
      icon={<ChartCandlestick size={21} />}
      footer="قد تختلف الرموز أو اللاحقات حسب نوع الحساب والمنصة والكيان القانوني. تمت مراجعة صفحات الأدوات الرسمية في 22 ديسمبر 2026."
    >
      <div className="overflow-hidden rounded-xl border border-[#dce5ee] bg-white">
        <table className="w-full table-fixed border-collapse text-[10px] sm:text-[13px]">
          <thead className="bg-[#e7eff8]">
            <tr>
              <th className="w-[29%] px-2 py-3 text-right font-black text-[#102747] sm:px-4">
                الشركة
              </th>

              <th className="w-[45%] px-1 py-3 text-center font-black text-[#102747]">
                رمز التداول
              </th>

              <th className="w-[26%] px-1 py-3 text-center font-black text-[#102747]">
                المواصفات
              </th>
            </tr>
          </thead>

          <tbody>
            {brokerSymbols.map((broker, index) => (
              <tr
                key={broker.name}
                className={`border-t border-[#e2e8f0] ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f6f9fc]"
                }`}
              >
                <td className="px-2 py-3 font-black text-[#102747] sm:px-4">
                  {broker.name}
                </td>

                <td className="px-1 py-2.5 text-center">
                  <div className="flex flex-wrap justify-center gap-1">
                    {broker.symbols.map((symbol) => (
                      <span
                        key={symbol}
                        dir="ltr"
                        className="rounded-md bg-blue-50 px-1.5 py-1 text-[10px] font-black text-[#176ac8] sm:px-2 sm:text-[12px]"
                      >
                        {symbol}
                      </span>
                    ))}
                  </div>
                </td>

                <td className="px-1 py-3 text-center">
                  <SourceLink href={broker.href}>
                    المصدر
                  </SourceLink>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   BROKER LOGO
   EXNESS & ULTIMA SIZE CONTROL
========================================================= */

function BrokerLogo({
  broker,
}: {
  broker: IndexBroker;
}) {
  const normalized = `${broker.slug || ""} ${broker.name}`
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

  const isExness = normalized.includes("exness");

  const isUltima = normalized.includes("ultima");

  const logoClass = isExness
    ? "!h-[52px] !w-[138px] sm:!h-[58px] sm:!w-[146px]"
    : isUltima
      ? "!h-[72px] !w-[85px] sm:!h-[78px] sm:!w-[100px]"
      : "!h-[76px] !w-[175px] sm:!h-[85px] sm:!w-[195px]";

  return (
    <div className="flex h-[83px] min-w-0 items-center justify-center overflow-hidden sm:h-[102px]">
      {broker.logo ? (
        <img
          src={broker.logo}
          alt={`شعار ${broker.name}`}
          loading="lazy"
          className={`!m-0 !block !max-h-full !max-w-full !rounded-none object-contain ${logoClass}`}
        />
      ) : (
        <span className="text-center text-[17px] font-black text-[#102747]">
          {broker.name}
        </span>
      )}
    </div>
  );
}

/* =========================================================
   DYNAMIC BROKER SHOWCASE
========================================================= */

function BrokerShowcase({
  brokers,
}: {
  brokers: IndexBroker[];
}) {
  if (!brokers.length) {
    return (
      <div className="my-5 rounded-xl border border-blue-100 bg-blue-50 p-4">
        <InternalLink href={LINKS.indices}>
          استعرض شركات تداول المؤشرات ومواصفات الحسابات
        </InternalLink>
      </div>
    );
  }

  const gridClass =
    brokers.length === 3
      ? "md:grid-cols-3"
      : brokers.length === 2
        ? "md:grid-cols-2"
        : "md:grid-cols-1";

  return (
    <div className="my-6 overflow-hidden rounded-[17px] border border-[#dce5ee] bg-[#f3f7fa] sm:my-8">
      <div className="bg-gradient-to-l from-[#102747] to-[#294762] p-4 sm:p-5">
        <div className="flex items-center gap-2.5">
          <BarChart3
            size={25}
            className="shrink-0 text-[#e5bd68]"
          />

          <div className="text-[15px] font-black !text-white sm:text-[21px]">
            شركات تداول المؤشرات الأمريكية
          </div>
        </div>

        <div className="mt-2 text-[11px] leading-6 text-slate-200 sm:text-[12px]">
          قارن تقييمات شركات التداول والمنصات وشروط
          تداول المؤشرات الأمريكية.
        </div>
      </div>

      <div
        className={`grid grid-cols-1 gap-2.5 p-3 sm:p-4 ${gridClass}`}
      >
        {brokers.map((broker) => {
          const platforms = getPlatformNames(
            broker.platforms
          );

          const rating = formatRating(broker.rating);

          return (
            <div
              key={broker.id}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce5ee] bg-white p-3 shadow-sm sm:p-4"
            >
              <div className="flex items-center gap-3 md:flex-col md:gap-2">
                <div className="min-w-0 flex-1 md:w-full">
                  <BrokerLogo broker={broker} />
                </div>

                <div className="flex min-h-[58px] w-[86px] shrink-0 flex-col items-center justify-center rounded-lg border border-blue-100 bg-[#eaf3fc] px-2 py-2 text-center md:w-full">
                  <div
                    dir="ltr"
                    className="flex items-center justify-center gap-1 text-[21px] font-black leading-none text-[#176ac8]"
                  >
                    {rating}

                    {rating !== "—" && (
                      <span className="text-[14px] text-amber-500">
                        ★
                      </span>
                    )}
                  </div>

                  <div className="mt-1 text-[9px] text-slate-500">
                    من 5
                  </div>
                </div>
              </div>

              <div className="mt-2 text-center text-[13px] font-black text-[#102747] sm:text-[15px]">
                {broker.name}
              </div>

              {platforms.length > 0 && (
                <div className="mt-2 flex flex-wrap justify-center gap-1">
                  {platforms.map((platform) => (
                    <span
                      key={platform}
                      dir="ltr"
                      className="rounded-md bg-[#f1f5f9] px-2 py-1 text-[10px] font-bold text-[#176ac8]"
                    >
                      {platform}
                    </span>
                  ))}
                </div>
              )}

              <div className="hidden flex-1 py-3 text-center text-[11px] leading-6 text-slate-500 md:block">
                راجع مواصفات عقود المؤشرات والسبريد
                والرافعة المالية وشروط الحساب.
              </div>

              <div className="mt-auto grid grid-cols-2 gap-2 pt-3 md:grid-cols-1">
                {broker.accountUrl && (
                  <a
                    href={broker.accountUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="flex min-h-[40px] items-center justify-center rounded-lg bg-[#176ac8] px-2 py-2 text-center text-[11px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:text-[12px]"
                  >
                    فتح حساب
                  </a>
                )}

                {broker.slug && (
                  <Link
                    href={`/brokers/${broker.slug}`}
                    className="flex min-h-[40px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-2 py-2 text-center text-[11px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:text-[12px]"
                  >
                    تقييم الشركة
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-[#dce5ee] bg-white p-3 text-center sm:p-4">
        <Link
          href={LINKS.indices}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#edf4fc] px-4 py-2.5 text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-100 sm:text-[13px]"
        >
          عرض جميع شركات تداول المؤشرات

          <ArrowLeft size={15} />
        </Link>

        <div className="mt-2.5 text-[9px] leading-5 text-slate-500 sm:text-[10px]">
          الشركات معروضة وفق ترتيب قسم تداول المؤشرات في
          بروكر العرب. قد يحصل الموقع على عمولة من روابط
          الإحالة. تحقق من توفر عقد S&P 500 لدى الكيان
          القانوني الذي تتعامل معه.
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   TRADING STEPS
========================================================= */

const tradingSteps = [
  {
    title: "التحقق من شركة التداول",
    description:
      "مراجعة الترخيص والكيان القانوني وتوفر تداول المؤشرات في البلد.",
    icon: <ShieldCheck size={22} />,
  },
  {
    title: "اختيار الحساب والمنصة",
    description:
      "التأكد من توفر المؤشر على المنصة ونوع الحساب المطلوب.",
    icon: <Layers size={22} />,
  },
  {
    title: "البحث عن رمز المؤشر",
    description:
      "البحث عن US500 أو SPX500 أو الرمز الذي تستخدمه الشركة.",
    icon: <ChartCandlestick size={22} />,
  },
  {
    title: "مراجعة مواصفات العقد",
    description:
      "معرفة حجم العقد وقيمة النقطة والسبريد والهامش ورسوم التبييت.",
    icon: <Calculator size={22} />,
  },
  {
    title: "تحديد حجم الصفقة",
    description:
      "حساب التعرض المالي والخسارة المحتملة قبل اختبار الصفقة.",
    icon: <Wallet size={22} />,
  },
  {
    title: "اختبار أوامر التداول",
    description:
      "فهم آلية الشراء والبيع وأوامر الوقف باستخدام الحساب التجريبي.",
    icon: <CheckCircle2 size={22} />,
  },
];

function TradingSteps() {
  return (
    <VisualPanel
      title="خطوات تداول مؤشر S&P 500"
      icon={<CheckCircle2 size={22} />}
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 lg:gap-3">
        {tradingSteps.map((step, index) => (
          <div
            key={step.title}
            className="rounded-xl border border-[#dce5ee] bg-white p-3 sm:p-4"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                {step.icon}
              </div>

              <div className="min-w-0 flex-1 text-[12px] font-black text-[#102747] sm:text-[14px]">
                {step.title}
              </div>

              <span
                dir="ltr"
                className="text-[12px] font-black text-[#176ac8] sm:text-[14px]"
              >
                {index + 1}
              </span>
            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              {step.description}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   BUY / SELL EXAMPLES
========================================================= */

function BuySellExample() {
  return (
    <VisualPanel
      title="أمثلة الشراء والبيع على مؤشر US500"
      icon={<ArrowLeftRight size={22} />}
      footer="أمثلة افتراضية قبل السبريد والعمولات والرسوم الأخرى، بافتراض أن قيمة النقطة الواحدة تساوي دولاراً واحداً للصفقة."
    >
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        {[
          {
            title: "صفقة شراء",
            direction: "BUY",
            entry: "6,000",
            exit: "6,050",
            result: "+$50",
            loss: "هبوط المؤشر 50 نقطة يعني خسارة 50 دولاراً.",
            icon: <TrendingUp size={24} />,
            theme: "border-emerald-100 bg-emerald-50",
            color: "text-emerald-700",
          },
          {
            title: "صفقة بيع",
            direction: "SELL",
            entry: "6,000",
            exit: "5,950",
            result: "+$50",
            loss: "صعود المؤشر 50 نقطة يعني خسارة 50 دولاراً.",
            icon: <TrendingDown size={24} />,
            theme: "border-red-100 bg-red-50",
            color: "text-red-700",
          },
        ].map((item) => (
          <div
            key={item.direction}
            className={`min-w-0 rounded-xl border p-3 sm:p-4 ${item.theme}`}
          >
            <div className={`flex items-center gap-2 ${item.color}`}>
              <div className="shrink-0">
                {item.icon}
              </div>

              <div>
                <div className="text-[12px] font-black sm:text-[15px]">
                  {item.title}
                </div>

                <div
                  dir="ltr"
                  className="text-[10px] font-bold"
                >
                  {item.direction}
                </div>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-1.5">
              <div className="rounded-md bg-white p-2 text-center">
                <div className="text-[10px] text-slate-500">
                  الدخول
                </div>

                <div
                  dir="ltr"
                  className="text-[14px] font-black text-[#102747] sm:text-[20px]"
                >
                  {item.entry}
                </div>
              </div>

              <div className="rounded-md bg-white p-2 text-center">
                <div className="text-[10px] text-slate-500">
                  الخروج
                </div>

                <div
                  dir="ltr"
                  className="text-[14px] font-black text-[#102747] sm:text-[20px]"
                >
                  {item.exit}
                </div>
              </div>
            </div>

            <div className="mt-3 text-center">
              <div className="text-[10px] text-slate-500">
                الربح الإجمالي
              </div>

              <div
                dir="ltr"
                className="text-[24px] font-black text-emerald-700 sm:text-[30px]"
              >
                {item.result}
              </div>
            </div>

            <div className="mt-2 text-center text-[10px] leading-5 text-slate-600 sm:text-[11px]">
              {item.loss}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   LOT SIZE & POINT VALUE
========================================================= */

const lotExamples = [
  {
    lot: "0.01",
    point: "$0.01",
    movement: "$0.50",
  },
  {
    lot: "0.10",
    point: "$0.10",
    movement: "$5",
  },
  {
    lot: "0.50",
    point: "$0.50",
    movement: "$25",
  },
  {
    lot: "1.00",
    point: "$1.00",
    movement: "$50",
  },
  {
    lot: "2.00",
    point: "$2.00",
    movement: "$100",
  },
];

function LotValueTable() {
  return (
    <VisualPanel
      title="حساب قيمة النقطة واللوت في مؤشر S&P 500"
      icon={<Calculator size={22} />}
      footer="مثال افتراضي بافتراض أن حركة نقطة مؤشر واحدة تساوي دولاراً واحداً لكل لوت كامل. الحد الأدنى للوت ومضاعف العقد يختلفان بين الوسطاء."
    >
      <div className="overflow-hidden rounded-xl border border-[#dce5ee] bg-white">
        <table className="w-full table-fixed border-collapse text-[11px] sm:text-[13px]">
          <thead className="bg-[#e7eff8]">
            <tr>
              <th className="px-1.5 py-3 text-center font-black text-[#102747]">
                حجم اللوت
              </th>

              <th className="px-1.5 py-3 text-center font-black text-[#102747]">
                قيمة النقطة
              </th>

              <th className="px-1.5 py-3 text-center font-black text-[#102747]">
                حركة 50 نقطة
              </th>
            </tr>
          </thead>

          <tbody>
            {lotExamples.map((row, index) => (
              <tr
                key={row.lot}
                className={`border-t border-[#e2e8f0] ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f6f9fc]"
                }`}
              >
                <td
                  dir="ltr"
                  className="px-1 py-3 text-center font-bold text-[#102747]"
                >
                  {row.lot}
                </td>

                <td
                  dir="ltr"
                  className="px-1 py-3 text-center font-black text-[#176ac8]"
                >
                  {row.point}
                </td>

                <td
                  dir="ltr"
                  className="px-1 py-3 text-center font-black text-[#176ac8]"
                >
                  {row.movement}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   CONTRACT SIZE EXAMPLE
========================================================= */

function ContractSizeExample() {
  return (
    <VisualPanel
      title="لماذا يختلف الربح بين عقدين للمؤشر نفسه؟"
      icon={<Calculator size={22} />}
      footer="مثال تعليمي لعقدين افتراضيين، حجم الصفقة 0.10 لوت وحركة المؤشر 20 نقطة."
    >
      <div className="grid grid-cols-2 gap-2.5">
        {[
          {
            title: "العقد الأول",
            multiplier: "1",
            pointValue: "$0.10",
            result: "$2",
          },
          {
            title: "العقد الثاني",
            multiplier: "100",
            pointValue: "$10",
            result: "$200",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-[#dce5ee] bg-white p-3 sm:p-4"
          >
            <div className="text-[12px] font-black text-[#102747] sm:text-[15px]">
              {item.title}
            </div>

            <div className="mt-3 space-y-2 text-[11px] text-slate-600 sm:text-[13px]">
              <div className="flex justify-between gap-1">
                <span>مضاعف العقد</span>
                <b dir="ltr">{item.multiplier}</b>
              </div>

              <div className="flex justify-between gap-1">
                <span>قيمة النقطة</span>
                <b dir="ltr">{item.pointValue}</b>
              </div>
            </div>

            <div className="mt-3 rounded-lg bg-[#edf4fc] p-2.5 text-center">
              <div className="text-[10px] text-slate-500">
                قيمة حركة 20 نقطة
              </div>

              <div
                dir="ltr"
                className="text-[23px] font-black text-[#176ac8] sm:text-[28px]"
              >
                {item.result}
              </div>
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   MARGIN EXAMPLE
========================================================= */

function MarginExample() {
  const metrics = [
    {
      title: "سعر المؤشر",
      value: "6,000",
    },
    {
      title: "حجم الصفقة",
      value: "0.50 Lot",
    },
    {
      title: "القيمة الاسمية للمركز",
      value: "$3,000",
    },
    {
      title: "الهامش المطلوب",
      value: "$150",
    },
  ];

  return (
    <VisualPanel
      title="مثال حساب الهامش المطلوب لتداول US500"
      icon={<Wallet size={22} />}
      footer="مثال افتراضي يفترض مضاعف عقد يساوي 1 وهامشاً بنسبة 5% من القيمة الاسمية للمركز."
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {metrics.map((metric, i) => (
          <div
            key={metric.title}
            className={`rounded-xl border p-3 text-center sm:p-4 ${
              i === 3
                ? "border-emerald-100 bg-emerald-50"
                : "border-[#dce5ee] bg-white"
            }`}
          >
            <div className="text-[10px] font-bold text-slate-600 sm:text-[12px]">
              {metric.title}
            </div>

            <div
              dir="ltr"
              className={`mt-2 text-[19px] font-black sm:text-[27px] ${
                i === 3
                  ? "text-emerald-700"
                  : "text-[#176ac8]"
              }`}
            >
              {metric.value}
            </div>
          </div>
        ))}
      </div>

      <div
        dir="ltr"
        className="mt-3 rounded-xl border border-blue-100 bg-white px-3 py-3 text-center text-[14px] font-black text-[#176ac8] sm:text-[18px]"
      >
        6,000 × 0.50 × 1 × 5% = $150
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   TRADING COSTS
========================================================= */

const tradingCosts = [
  {
    title: "السبريد",
    english: "Spread",
    description:
      "الفرق بين سعري العرض والطلب عند تنفيذ الصفقة.",
    icon: <ArrowLeftRight size={20} />,
  },
  {
    title: "العمولات",
    english: "Commission",
    description:
      "رسوم منفصلة قد تفرض على فتح الصفقة أو إغلاقها.",
    icon: <DollarSign size={20} />,
  },
  {
    title: "رسوم التبييت",
    english: "Overnight Financing",
    description:
      "تكاليف أو تسويات تمويلية مرتبطة بالمراكز المفتوحة بعد وقت التبييت.",
    icon: <Clock3 size={20} />,
  },
  {
    title: "تعديلات التوزيعات",
    english: "Dividend Adjustments",
    description:
      "تسويات نقدية محتملة مرتبطة بتوزيعات أرباح الشركات المدرجة في المؤشر.",
    icon: <Wallet size={20} />,
  },
  {
    title: "الانزلاق السعري",
    english: "Slippage",
    description:
      "اختلاف السعر المنفذ عن السعر المطلوب أثناء الحركة السريعة أو تغير السيولة.",
    icon: <ChartCandlestick size={20} />,
  },
  {
    title: "تحويل العملات",
    english: "Currency Conversion",
    description:
      "تكاليف محتملة عند تحويل النتائج بين عملة العقد وعملة حساب التداول.",
    icon: <Globe2 size={20} />,
  },
];

function TradingCosts() {
  return (
    <VisualPanel
      title="التكاليف التي تؤثر على صفقات S&P 500"
      icon={<Wallet size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-3 lg:gap-3">
        {tradingCosts.map((item) => (
          <div
            key={item.english}
            className="min-w-0 rounded-xl border border-[#dce5ee] bg-white p-3 sm:p-4"
          >
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="shrink-0 text-[#176ac8]">
                {item.icon}
              </div>

              <div className="text-[11px] font-black text-[#102747] sm:text-[14px]">
                {item.title}
              </div>
            </div>

            <div
              dir="ltr"
              className="mt-1 text-right text-[9px] font-bold text-[#176ac8] sm:text-[11px]"
            >
              {item.english}
            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

function SpreadExample() {
  return (
    <VisualPanel
      title="مثال حساب تكلفة سبريد US500"
      icon={<Calculator size={22} />}
      footer="أسعار افتراضية لأغراض الشرح، بافتراض قيمة نقطة تساوي دولاراً واحداً للوت."
    >
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-center sm:p-4">
          <div className="text-[11px] font-bold text-emerald-700">
            سعر الشراء – Ask
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[23px] font-black text-emerald-700 sm:text-[30px]"
          >
            6,000.80
          </div>
        </div>

        <div className="rounded-xl border border-red-100 bg-red-50 p-3 text-center sm:p-4">
          <div className="text-[11px] font-bold text-red-700">
            سعر البيع – Bid
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[23px] font-black text-red-700 sm:text-[30px]"
          >
            6,000.00
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-[#dce5ee] bg-white p-3 text-center">
          <div className="text-[10px] font-bold text-slate-500">
            فرق السعر
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[23px] font-black text-[#176ac8]"
          >
            0.80
          </div>

          <div className="text-[10px] text-slate-500">
            نقطة مؤشر
          </div>
        </div>

        <div className="rounded-xl border border-blue-100 bg-blue-50 p-3 text-center">
          <div className="text-[10px] font-bold text-slate-500">
            تكلفة السبريد للوت
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[23px] font-black text-[#176ac8]"
          >
            $0.80
          </div>

          <div className="text-[10px] text-slate-500">
            قبل الرسوم الأخرى
          </div>
        </div>
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   DIVIDEND ADJUSTMENTS
========================================================= */

function DividendExample() {
  return (
    <VisualPanel
      title="كيف تعمل تعديلات توزيعات الأرباح؟"
      icon={<Wallet size={21} />}
      footer="تختلف قيمة التسوية وتوقيتها والاقتطاعات المحتملة وفق مواصفات العقد وسياسة الوسيط."
    >
      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3 sm:p-4">
          <div className="flex items-center gap-2 text-emerald-700">
            <ArrowUpRight size={20} />

            <div className="text-[13px] font-black">
              مركز شراء
            </div>
          </div>

          <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
            قد تضاف تسوية نقدية إلى الحساب للتعويض عن
            الأثر السعري لتوزيعات الأرباح، وفق شروط العقد.
          </div>
        </div>

        <div className="rounded-xl border border-red-100 bg-red-50 p-3 sm:p-4">
          <div className="flex items-center gap-2 text-red-700">
            <ArrowDownRight size={20} />

            <div className="text-[13px] font-black">
              مركز بيع
            </div>
          </div>

          <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
            قد تخصم تسوية نقدية من الحساب مقابل الأثر
            المرتبط بتوزيعات الشركات المدرجة.
          </div>
        </div>
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   USA STOCK MARKET HOURS
========================================================= */

function USMarketHours() {
  return (
    <VisualPanel
      title="الجلسة العادية لسوق الأسهم الأمريكية"
      icon={<Clock3 size={22} />}
      footer="التوقيت المحلي لمدينة نيويورك، من الاثنين إلى الجمعة، باستثناء العطلات الرسمية وأيام الإغلاق المبكر."
    >
      <div className="mb-3 flex items-center justify-center gap-2">
        <img
          src="https://flagcdn.com/us.svg"
          alt="علم الولايات المتحدة الأمريكية"
          loading="lazy"
          className="!m-0 !h-auto !w-9 !rounded-sm object-contain shadow-sm"
        />

        <span className="text-[13px] font-black text-[#102747] sm:text-[15px]">
          الولايات المتحدة الأمريكية
        </span>
      </div>

      <div
        dir="rtl"
        className="grid grid-cols-2 gap-2.5"
      >
        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-center">
          <div className="text-[12px] font-bold text-emerald-700">
            الافتتاح
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[28px] font-black text-emerald-700 sm:text-[35px]"
          >
            09:30
          </div>
        </div>

        <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-center">
          <div className="text-[12px] font-bold text-[#176ac8]">
            الإغلاق
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[28px] font-black text-[#176ac8] sm:text-[35px]"
          >
            16:00
          </div>
        </div>
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   ARAB COUNTRIES
   LOCAL TIME ZONES
========================================================= */

const arabCountries = [
  {
    country: "السعودية",
    flag: "sa",
    zone: "Asia/Riyadh",
  },
  {
    country: "الإمارات",
    flag: "ae",
    zone: "Asia/Dubai",
  },
  {
    country: "الكويت",
    flag: "kw",
    zone: "Asia/Kuwait",
  },
  {
    country: "قطر",
    flag: "qa",
    zone: "Asia/Qatar",
  },
  {
    country: "مصر",
    flag: "eg",
    zone: "Africa/Cairo",
  },
  {
    country: "الأردن",
    flag: "jo",
    zone: "Asia/Amman",
  },
  {
    country: "البحرين",
    flag: "bh",
    zone: "Asia/Bahrain",
  },
  {
    country: "سلطنة عمان",
    flag: "om",
    zone: "Asia/Muscat",
  },
  {
    country: "العراق",
    flag: "iq",
    zone: "Asia/Baghdad",
  },
  {
    country: "فلسطين",
    flag: "ps",
    zone: "Asia/Gaza",
  },
  {
    country: "لبنان",
    flag: "lb",
    zone: "Asia/Beirut",
  },
  {
    country: "الجزائر",
    flag: "dz",
    zone: "Africa/Algiers",
  },
  {
    country: "ليبيا",
    flag: "ly",
    zone: "Africa/Tripoli",
  },
  {
    country: "سوريا",
    flag: "sy",
    zone: "Asia/Damascus",
  },
  {
    country: "اليمن",
    flag: "ye",
    zone: "Asia/Aden",
  },
];

/* =========================================================
   REFERENCE DATES

   Winter in New York:
   09:30 EST = 14:30 UTC
   16:00 EST = 21:00 UTC

   Summer in New York:
   09:30 EDT = 13:30 UTC
   16:00 EDT = 20:00 UTC
========================================================= */

const referenceHours = {
  winter: {
    open: new Date("2027-01-19T14:30:00Z"),
    close: new Date("2027-01-19T21:00:00Z"),
  },

  summer: {
    open: new Date("2027-07-20T13:30:00Z"),
    close: new Date("2027-07-20T20:00:00Z"),
  },
};

function formatLocalTime(
  date: Date,
  timeZone: string
) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);
}

function formatLocalDay(
  date: Date,
  timeZone: string
) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

function getLocalTradingHours(
  timeZone: string,
  season: "summer" | "winter"
) {
  const reference = referenceHours[season];

  const open = formatLocalTime(
    reference.open,
    timeZone
  );

  const close = formatLocalTime(
    reference.close,
    timeZone
  );

  const nextDay =
    formatLocalDay(reference.open, timeZone) !==
    formatLocalDay(reference.close, timeZone);

  return {
    open,
    close: nextDay ? `${close}*` : close,
  };
}

/* =========================================================
   CLEAR RTL OPENING / CLOSING TIMES
========================================================= */

function TimePair({
  open,
  close,
  season,
}: {
  open: string;
  close: string;
  season: "summer" | "winter";
}) {
  const isSummer = season === "summer";

  return (
    <div
      dir="rtl"
      className={`grid grid-cols-2 items-center rounded-md px-1 py-1.5 sm:px-2 sm:py-2 ${
        isSummer
          ? "bg-[#fff9e9] text-amber-800"
          : "bg-[#eaf2fd] text-[#176ac8]"
      }`}
    >
      <div className="min-w-0 text-center">
        <div className="text-[8px] font-medium leading-3 opacity-75 sm:text-[10px]">
          الافتتاح
        </div>

        <div
          dir="ltr"
          className="whitespace-nowrap text-[10px] font-black leading-5 min-[420px]:text-[11px] sm:text-[13px]"
        >
          {open}
        </div>
      </div>

      <div
        className={`min-w-0 border-r text-center ${
          isSummer
            ? "border-amber-200"
            : "border-blue-200"
        }`}
      >
        <div className="text-[8px] font-medium leading-3 opacity-75 sm:text-[10px]">
          الإغلاق
        </div>

        <div
          dir="ltr"
          className="whitespace-nowrap text-[10px] font-black leading-5 min-[420px]:text-[11px] sm:text-[13px]"
        >
          {close}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   ARAB COUNTRIES TRADING HOURS
========================================================= */

function ArabTradingHours() {
  return (
    <VisualPanel
      title="مواعيد سوق الأسهم الأمريكية بتوقيت الدول العربية"
      icon={<Globe2 size={22} />}
      footer="(*) يعني أن الإغلاق يحدث بعد منتصف الليل في اليوم التالي بالتوقيت المحلي. المواعيد توضيحية ليومي 19 يناير و20 يوليو 2027، وقد تختلف أثناء الفترات الانتقالية للتوقيت الصيفي أو عند تعديل القواعد المحلية."
    >
      <div className="mb-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 rounded-lg border border-[#dce5ee] bg-white px-2 py-2 text-[10px] font-bold text-slate-600 sm:justify-start sm:text-[12px]">
        <div className="flex items-center gap-1.5">
          <Sun
            size={15}
            className="text-amber-600"
          />

          الصيف الأمريكي
        </div>

        <div className="flex items-center gap-1.5">
          <Snowflake
            size={15}
            className="text-[#176ac8]"
          />

          الشتاء الأمريكي
        </div>
      </div>

      <div className="grid grid-cols-2 gap-1.5 min-[390px]:grid-cols-3 sm:gap-2.5 lg:grid-cols-5">
        {arabCountries.map((country) => {
          const summer = getLocalTradingHours(
            country.zone,
            "summer"
          );

          const winter = getLocalTradingHours(
            country.zone,
            "winter"
          );

          return (
            <div
              key={country.flag}
              className="min-w-0 rounded-xl border border-[#dce5ee] bg-white p-1.5 sm:p-2.5"
            >
              <div className="mb-2 flex min-h-[25px] items-center justify-center gap-1.5 sm:min-h-[32px] sm:gap-2">
                <img
                  src={`https://flagcdn.com/${country.flag}.svg`}
                  alt={`علم ${country.country}`}
                  loading="lazy"
                  className="!m-0 !h-auto !w-[22px] shrink-0 !rounded-[2px] object-contain shadow-sm sm:!w-[33px]"
                />

                <div className="min-w-0 text-center text-[10px] font-black leading-4 text-[#102747] sm:text-[12px]">
                  {country.country}
                </div>
              </div>

              <div className="space-y-1.5">
                <TimePair
                  open={summer.open}
                  close={summer.close}
                  season="summer"
                />

                <TimePair
                  open={winter.open}
                  close={winter.close}
                  season="winter"
                />
              </div>
            </div>
          );
        })}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   MARKET ACTIVITY
========================================================= */

function MarketActivity() {
  const stages = [
    {
      name: "قبل الافتتاح",
      description:
        "تأثير العقود الآجلة والأخبار ونتائج الشركات قبل بداية الجلسة.",
      icon: <Clock3 size={22} />,
      color: "text-amber-700",
      theme: "border-amber-100 bg-amber-50",
    },
    {
      name: "افتتاح السوق",
      description:
        "قد ترتفع السيولة والتقلبات مع دخول أوامر جلسة الأسهم الأمريكية.",
      icon: <ChartCandlestick size={22} />,
      color: "text-[#176ac8]",
      theme: "border-blue-100 bg-blue-50",
    },
    {
      name: "قبل الإغلاق",
      description:
        "قد يتغير النشاط مع إعادة توازن المحافظ وتنفيذ أوامر نهاية الجلسة.",
      icon: <TrendingUp size={22} />,
      color: "text-emerald-700",
      theme: "border-emerald-100 bg-emerald-50",
    },
  ];

  return (
    <VisualPanel
      title="فترات نشاط مؤشر S&P 500 خلال اليوم"
      icon={<Clock3 size={22} />}
      footer="ارتفاع السيولة أو النشاط لا يعني بالضرورة وجود فرص ربح أفضل أو انخفاض مخاطر الخسارة."
    >
      <div className="grid gap-2.5 md:grid-cols-3">
        {stages.map((stage) => (
          <div
            key={stage.name}
            className={`rounded-xl border p-3 sm:p-4 ${stage.theme}`}
          >
            <div className={`flex items-center gap-2 ${stage.color}`}>
              <div className="shrink-0">
                {stage.icon}
              </div>

              <div className="text-[13px] font-black sm:text-[15px]">
                {stage.name}
              </div>
            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              {stage.description}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   MARKET DRIVERS
========================================================= */

const marketFactors = [
  {
    title: "قرارات الفيدرالي",
    description:
      "تغير أسعار الفائدة وتوقعات السياسة النقدية يؤثر في تكلفة التمويل وتقييم الأسهم.",
    icon: <Landmark size={22} />,
  },
  {
    title: "أرباح الشركات",
    description:
      "تؤثر النتائج المالية وتوقعات الإيرادات، خاصة لدى الشركات ذات الأوزان الكبيرة.",
    icon: <BarChart3 size={22} />,
  },
  {
    title: "بيانات التضخم",
    description:
      "قد تغير بيانات التضخم توقعات الفائدة وأرباح الشركات والقوة الشرائية.",
    icon: <TrendingUp size={22} />,
  },
  {
    title: "سوق العمل الأمريكي",
    description:
      "تعطي بيانات الوظائف والبطالة مؤشرات عن النمو الاقتصادي والاستهلاك.",
    icon: <CalendarDays size={22} />,
  },
  {
    title: "عوائد السندات الأمريكية",
    description:
      "قد تؤثر العوائد في تقييم الأرباح المستقبلية وجاذبية الأسهم مقارنة بالسندات.",
    icon: <DollarSign size={22} />,
  },
  {
    title: "معنويات المستثمرين",
    description:
      "تؤثر توقعات النمو والمخاطر العالمية ومستويات الإقبال على المخاطرة.",
    icon: <Globe2 size={22} />,
  },
];

function MarketFactors() {
  return (
    <VisualPanel
      title="أبرز محركات مؤشر S&P 500"
      icon={<BarChart3 size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-3 lg:gap-3">
        {marketFactors.map((factor) => (
          <div
            key={factor.title}
            className="rounded-xl border border-[#dce5ee] bg-white p-3 sm:p-4"
          >
            <div className="flex items-center gap-2">
              <div className="shrink-0 text-[#176ac8]">
                {factor.icon}
              </div>

              <div className="text-[11px] font-black text-[#102747] sm:text-[14px]">
                {factor.title}
              </div>
            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
              {factor.description}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   ECONOMIC SCENARIOS
========================================================= */

const economicScenarios = [
  {
    event: "تضخم أقل من المتوقع",
    movement: "دعم محتمل",
    description:
      "قد ترتفع توقعات خفض الفائدة.",
    positive: true,
  },
  {
    event: "عوائد سندات أعلى",
    movement: "ضغط محتمل",
    description:
      "قد يرتفع معدل خصم الأرباح المستقبلية.",
    positive: false,
  },
  {
    event: "أرباح أقوى من المتوقع",
    movement: "دعم محتمل",
    description:
      "قد تتحسن توقعات ربحية الشركات.",
    positive: true,
  },
  {
    event: "تراجع حاد في النمو",
    movement: "ضغط محتمل",
    description:
      "قد تتراجع توقعات الإيرادات والطلب.",
    positive: false,
  },
];

function EconomicScenarios() {
  return (
    <VisualPanel
      title="كيف يمكن أن يتفاعل المؤشر مع البيانات الاقتصادية؟"
      icon={<TrendingUp size={22} />}
      footer="سيناريوهات افتراضية تفترض ثبات العوامل الأخرى. لا تمثل توقعات مؤكدة أو إشارات شراء وبيع."
    >
      <div className="overflow-hidden rounded-xl border border-[#dce5ee] bg-white">
        <table className="w-full table-fixed border-collapse text-[10px] sm:text-[13px]">
          <thead className="bg-[#e7eff8]">
            <tr>
              <th className="w-[34%] px-2 py-3 text-right font-black text-[#102747] sm:px-4">
                الحدث
              </th>

              <th className="w-[27%] px-1 py-3 text-center font-black text-[#102747]">
                التأثير المحتمل
              </th>

              <th className="w-[39%] px-2 py-3 text-right font-black text-[#102747] sm:px-4">
                التفسير
              </th>
            </tr>
          </thead>

          <tbody>
            {economicScenarios.map((row, index) => (
              <tr
                key={row.event}
                className={`border-t border-[#e2e8f0] ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f6f9fc]"
                }`}
              >
                <td className="px-2 py-3 font-bold leading-5 text-[#102747] sm:px-4">
                  {row.event}
                </td>

                <td className="px-1 py-3 text-center">
                  <span
                    className={`inline-flex items-center justify-center gap-1 rounded-md px-1.5 py-1.5 text-[9px] font-black sm:px-2.5 sm:text-[11px] ${
                      row.positive
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    {row.positive ? (
                      <TrendingUp size={12} />
                    ) : (
                      <TrendingDown size={12} />
                    )}

                    {row.movement}
                  </span>
                </td>

                <td className="px-2 py-3 leading-5 text-slate-600 sm:px-4">
                  {row.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   TOOL LINK
========================================================= */

function ToolLink({
  href,
  title,
  description,
  icon,
  button,
}: {
  href: string;
  title: string;
  description: string;
  icon: ReactNode;
  button: string;
}) {
  return (
    <div className="my-5 flex flex-col gap-3 rounded-xl border border-[#dce5ee] bg-[#edf4fc] p-3.5 sm:flex-row sm:items-center sm:p-4">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#176ac8] shadow-sm">
          {icon}
        </div>

        <div className="min-w-0">
          <div className="text-[13px] font-black text-[#102747] sm:text-[16px]">
            {title}
          </div>

          <div className="mt-1 text-[11px] leading-5 text-slate-600 sm:text-[12px]">
            {description}
          </div>
        </div>
      </div>

      <Link
        href={href}
        className="flex min-h-[39px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-4 py-2.5 text-[12px] font-black !text-white !no-underline hover:bg-[#1058a9]"
      >
        {button}

        <ArrowLeft size={15} />
      </Link>
    </div>
  );
}

/* =========================================================
   INDEX COMPARISON
========================================================= */

const indexComparison = [
  {
    name: "S&P 500",
    count: "500",
    focus: "الشركات الكبرى من قطاعات متعددة",
    method: "القيمة السوقية المعدلة للأسهم الحرة",
    feature: "مقياس واسع للأسهم الأمريكية الكبرى",
    theme: "border-blue-100 bg-blue-50",
    color: "text-[#176ac8]",
  },
  {
    name: "Nasdaq 100",
    count: "100",
    focus: "شركات غير مالية مدرجة في ناسداك",
    method: "القيمة السوقية وفق قواعد ترجيح معدلة",
    feature: "تعرض أكبر نسبياً لشركات التكنولوجيا",
    theme: "border-emerald-100 bg-emerald-50",
    color: "text-emerald-700",
  },
  {
    name: "Dow Jones",
    count: "30",
    focus: "مجموعة مختارة من الشركات الأمريكية",
    method: "الترجيح على أساس سعر السهم",
    feature: "تركيبة أكثر تركيزاً من S&P 500",
    theme: "border-amber-100 bg-amber-50",
    color: "text-amber-700",
  },
];

function IndexComparison() {
  return (
    <VisualPanel
      title="مقارنة أبرز مؤشرات الأسهم الأمريكية"
      icon={<ArrowLeftRight size={22} />}
    >
      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
        {indexComparison.map((index) => (
          <div
            key={index.name}
            className={`rounded-xl border p-3 sm:p-4 ${index.theme}`}
          >
            <div className="flex items-center justify-between gap-2 md:flex-col">
              <div
                dir="ltr"
                className={`text-[16px] font-black sm:text-[20px] ${index.color}`}
              >
                {index.name}
              </div>

              <div
                dir="ltr"
                className={`rounded-lg bg-white px-3 py-1.5 text-[19px] font-black sm:text-[25px] ${index.color}`}
              >
                {index.count}
              </div>
            </div>

            <div className="mt-3 space-y-2">
              <div className="rounded-lg bg-white/85 p-2.5">
                <div className="text-[10px] font-bold text-slate-500">
                  التركيبة
                </div>

                <div className="mt-1 text-[11px] font-bold leading-5 text-[#102747] sm:text-[12px]">
                  {index.focus}
                </div>
              </div>

              <div className="rounded-lg bg-white/85 p-2.5">
                <div className="text-[10px] font-bold text-slate-500">
                  طريقة الاحتساب
                </div>

                <div className="mt-1 text-[11px] font-bold leading-5 text-[#102747] sm:text-[12px]">
                  {index.method}
                </div>
              </div>
            </div>

            <div className={`mt-3 text-[11px] font-bold leading-6 ${index.color}`}>
              {index.feature}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

function RelatedGuides() {
  const related = [
    {
      title: "تداول مؤشر ناسداك 100",
      href: LINKS.nasdaq,
    },
    {
      title: "كيفية تداول النفط عبر الإنترنت",
      href: LINKS.oil,
    },
    {
      title: "مخاطر الرافعة المالية العالية",
      href: LINKS.highLeverage,
    },
    {
      title: "الفرق بين السبريد الثابت والمتغير",
      href: LINKS.fixedVariableSpread,
    },
  ];

  return (
    <div className="my-6 rounded-xl border border-[#dce5ee] bg-[#f6f9fc] p-3 sm:p-4">
      <div className="mb-3 flex items-center gap-2 text-[13px] font-black text-[#102747] sm:text-[15px]">
        <Layers
          size={19}
          className="text-[#176ac8]"
        />

        أدلة تداول ذات صلة
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {related.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex min-h-[45px] items-center justify-between gap-2 rounded-lg border border-[#dce5ee] bg-white px-3 py-2 text-[11px] font-bold !text-[#176ac8] !no-underline transition hover:border-blue-300 sm:text-[13px]"
          >
            {item.title}

            <ArrowLeft
              size={15}
              className="shrink-0"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question: "كيف يمكن تداول مؤشر S&P 500؟",
    answer:
      "يمكن الوصول إلى حركة مؤشر S&P 500 من خلال عقود الفروقات لدى شركات التداول، أو العقود الآجلة المتداولة في البورصة، أو الاستثمار في صناديق المؤشرات التي تتبع أداءه. تختلف طبيعة الملكية والتكاليف والمخاطر بين هذه الأدوات.",
  },
  {
    question: "ما هو رمز مؤشر S&P 500 في منصات التداول؟",
    answer:
      "تستخدم شركات التداول رموزاً مختلفة مثل US500 وSPX500 وUS500 Roll، بينما يستخدم SPX كرمز مرجعي شائع للمؤشر. يعتمد الرمز المتاح في MT4 أو MT5 على الوسيط ونوع الحساب.",
  },
  {
    question: "كم تساوي النقطة الواحدة في مؤشر S&P 500؟",
    answer:
      "تختلف قيمة النقطة حسب مضاعف العقد وحجم اللوت. إذا كان مضاعف العقد يساوي دولاراً واحداً لكل نقطة عند تداول لوت كامل، تصبح قيمة النقطة 0.10 دولار عند تداول 0.10 لوت. يجب مراجعة مواصفات العقد لأن هذه القيمة ليست ثابتة لدى جميع الشركات.",
  },
  {
    question: "متى يفتح مؤشر S&P 500 بتوقيت السعودية؟",
    answer:
      "تبدأ الجلسة العادية للأسهم الأمريكية عند الساعة 16:30 بتوقيت السعودية خلال التوقيت الصيفي الأمريكي، وعند الساعة 17:30 خلال التوقيت الشتوي. وتنتهي عند 23:00 صيفاً ومنتصف الليل شتاءً. قد توفر شركات التداول عقوداً مرتبطة بالمؤشر خارج هذه الساعات.",
  },
  {
    question: "هل يمكن تداول مؤشر S&P 500 على مدار 24 ساعة؟",
    answer:
      "توفر بعض شركات التداول عقوداً على المؤشر لساعات ممتدة خلال أيام الأسبوع، إلا أن التداول ليس متاحاً بالضرورة طوال اليوم دون توقف. توجد فترات صيانة وإغلاقات أسبوعية وعطلات رسمية تختلف حسب العقد والوسيط.",
  },
  {
    question: "كم أحتاج من المال لتداول مؤشر US500؟",
    answer:
      "لا يوجد مبلغ موحد لجميع المتداولين. يعتمد الهامش المطلوب على سعر المؤشر ومضاعف العقد وحجم الصفقة ونسبة الهامش. الحد الأدنى للإيداع لدى شركة التداول لا يعني أن المبلغ كافٍ لتحمل مخاطر الصفقة.",
  },
  {
    question: "ما الفرق بين شراء مؤشر S&P 500 وتداوله عبر CFD؟",
    answer:
      "المؤشر نفسه ليس سهماً يمكن امتلاكه مباشرة. يمكن شراء وحدات في صندوق يتتبع أداءه، بينما يتيح عقد الفروقات التعرض لحركة السعر دون امتلاك وحدات الصندوق أو أسهم الشركات، ويخضع لشروط الهامش والتمويل والتسوية.",
  },
  {
    question: "هل تداول S&P 500 أقل خطورة من تداول ناسداك؟",
    answer:
      "يتسم S&P 500 بتنوع قطاعي أوسع من ناسداك 100، لكن ذلك لا يعني أن تداوله أقل خطورة دائماً. تتأثر المخاطر بحركة السوق وحجم التعرض المالي والرافعة المالية ومواصفات العقد.",
  },
];

/* =========================================================
   FAQ STRUCTURED DATA
========================================================= */

function FAQStructuredData() {
  const structuredData = {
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
        __html: JSON.stringify(
          structuredData
        ).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

function ArticleSources() {
  return (
    <div className="my-5 rounded-xl border border-[#dce5ee] bg-[#f6f9fc] p-3 sm:p-4">
      <div className="space-y-2.5">
        {sources.map((source) => (
          <div
            key={source.url}
            className="flex items-start gap-2 rounded-lg border border-[#e2e8f0] bg-white p-3 text-[11px] leading-6 sm:text-[12px]"
          >
            <CheckCircle2
              size={16}
              className="mt-1 shrink-0 text-[#176ac8]"
            />

            <SourceLink href={source.url}>
              {source.title}
            </SourceLink>
          </div>
        ))}
      </div>

      <div className="mt-3 text-[10px] leading-5 text-slate-500">
        تمت مراجعة المعلومات المرجعية في 22 ديسمبر 2026.
        وتوجد روابط مواصفات عقود التداول الرسمية داخل
        جدول رموز الشركات.
      </div>
    </div>
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function SP500TradingGuidePage() {
  const brokers = await getIndexBrokers();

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
          <ArticleStructuredData config={ARTICLE_SEO} />

          <FAQStructuredData />
        </>
      }
      introduction={
        <>
          <Paragraph>
            يتيح{" "}
            <Strong>تداول مؤشر S&P 500</Strong>{" "}
            الوصول إلى حركة مجموعة واسعة من الشركات
            الأمريكية الكبرى دون الحاجة إلى شراء أسهم
            كل شركة بشكل منفصل، وذلك باستخدام أدوات
            مالية مثل عقود الفروقات والعقود الآجلة
            وصناديق المؤشرات.
          </Paragraph>

          <Paragraph>
            ويمكن تداول العقود المرتبطة بالمؤشر لدى
            العديد من شركات الفوركس من خلال منصات
            MetaTrader 4 وMetaTrader 5 وغيرها،
            حيث يظهر عادةً تحت رموز مثل{" "}
            <Strong>US500 وSPX500</Strong>،
            مع اختلاف حجم العقد وقيمة النقطة والسبريد
            والرافعة المالية من وسيط إلى آخر.
          </Paragraph>

          <Paragraph>
            يستعرض هذا الدليل كيفية تداول مؤشر ستاندرد
            آند بورز 500 عبر الإنترنت، ورموزه لدى
            شركات التداول، وطريقة حساب اللوت والأرباح
            والخسائر والهامش، بالإضافة إلى ساعات
            التداول بتوقيت الدول العربية والعوامل
            الاقتصادية التي تؤثر على تحركاته.
          </Paragraph>
        </>
      }
    >
      {/* =====================================================
          SECTION 1
          WHAT IS THE S&P 500?
      ===================================================== */}

      <ArticleSection
        id="what-is-sp500"
        title="ما هو مؤشر S&P 500؟"
      >
        <Paragraph>
          مؤشر{" "}
          <Strong>
            S&P 500 أو ستاندرد آند بورز 500
          </Strong>{" "}
          هو مؤشر للأسهم يتتبع أداء 500 شركة أمريكية
          كبرى، ويستخدم على نطاق واسع لقياس أداء
          قطاع الشركات ذات القيمة السوقية الكبيرة
          في الولايات المتحدة.
        </Paragraph>

        <Paragraph>
          وتدير المؤشر مؤسسة S&P Dow Jones Indices،
          التي تشير إلى أنه يغطي نحو 80% من القيمة
          السوقية المتاحة في سوق الأسهم الأمريكية.
          ويضم شركات تعمل في التكنولوجيا والخدمات
          المالية والرعاية الصحية والطاقة والصناعة
          والقطاعات الاستهلاكية وغيرها.
        </Paragraph>

        <IndexOverview />

        <SubHeading>
          كيف يتم احتساب مؤشر S&P 500؟
        </SubHeading>

        <Paragraph>
          يعتمد المؤشر على ترجيح الشركات وفق قيمتها
          السوقية المعدلة بالأسهم المتاحة للتداول
          العام، وهو ما يعرف باسم{" "}
          <Strong>
            Float-Adjusted Market Capitalization
          </Strong>
          .
        </Paragraph>

        <Paragraph>
          وبذلك لا تتمتع كل شركة من الشركات الخمسمائة
          بالوزن نفسه، إذ يمكن أن تؤثر تحركات أسهم
          الشركات ذات الأوزان الكبيرة على المؤشر بدرجة
          أكبر من تحركات شركات أصغر، حتى إذا كانت
          نسبة تغير سعر السهم متساوية.
        </Paragraph>

        <WeightingExample />

        <Paragraph>
          ولهذا السبب فإن متابعة نتائج الشركات الكبرى
          والقطاعات ذات الوزن المرتفع تساعد على تفسير
          بعض تحركات المؤشر، إلى جانب دراسة الظروف
          الاقتصادية العامة وأداء بقية مكوناته.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
          TRADING METHODS
      ===================================================== */}

      <ArticleSection
        id="trading-methods"
        title="ما هي طرق تداول مؤشر S&P 500؟"
      >
        <Paragraph>
          لا يمكن شراء مؤشر S&P 500 نفسه باعتباره
          سهماً مستقلاً، فهو مقياس رقمي لأداء مجموعة
          من الأسهم. لكن توجد أدوات مالية مختلفة
          تتيح التعرض لأدائه، لكل منها خصائصها
          وتكاليفها ومخاطرها.
        </Paragraph>

        <TradingMethods />

        <SubHeading>
          تداول S&P 500 عبر عقود الفروقات (CFD)
        </SubHeading>

        <Paragraph>
          توفر العديد من شركات التداول عقود فروقات
          مرتبطة بحركة مؤشر S&P 500، بحيث يتم
          احتساب نتيجة الصفقة وفق الفرق بين سعر
          الدخول والخروج ومواصفات العقد.
        </Paragraph>

        <Paragraph>
          وتسمح هذه العقود بفتح مراكز شراء أو بيع
          دون امتلاك أسهم الشركات المدرجة في المؤشر،
          وقد تستخدم فيها الرافعة المالية، مما يؤدي
          إلى تضخيم التعرض المالي وقد يزيد من حجم
          الخسائر مقارنة برأس المال المخصص للتداول.
        </Paragraph>

        <SubHeading>
          الفرق بين العقود النقدية وعقود المؤشر الآجلة
        </SubHeading>

        <Paragraph>
          تقدم بعض شركات التداول عقوداً نقدية مستمرة
          مرتبطة بالمؤشر، تعرف عادةً باسم Cash أو
          Rolling CFDs، في حين تقدم شركات أخرى
          عقوداً مرتبطة بأسعار العقود الآجلة ذات
          مواعيد انتهاء محددة.
        </Paragraph>

        <Paragraph>
          وقد تختلف أسعار هذه العقود في الوقت نفسه
          نتيجة عوامل التمويل وتوقعات توزيعات الأرباح
          والفترة المتبقية حتى انتهاء العقد الآجل.
          لذلك لا يعني ارتباط أداتين بالمؤشر نفسه
          أن سعرهما ومواصفاتهما متطابقان.
        </Paragraph>

        <Note title="العقود الآجلة ليست عقود فروقات">
          توفر بورصة CME عقود E-mini S&P 500
          تحت رمز ES بمضاعف يبلغ 50 دولاراً لكل
          نقطة مؤشر، وعقود Micro E-mini تحت رمز
          MES بمضاعف يبلغ 5 دولارات لكل نقطة.
          ولا تنطبق هذه المضاعفات تلقائياً على عقود
          US500 التي توفرها شركات الفوركس.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
          TRADING SYMBOLS
      ===================================================== */}

      <ArticleSection
        id="trading-symbol"
        title="ما هو رمز مؤشر S&P 500 في منصات التداول؟"
      >
        <Paragraph>
          يستخدم اسم S&P 500 للإشارة إلى مؤشر
          ستاندرد آند بورز 500، لكن الرمز الذي يظهر
          داخل منصة التداول قد يختلف تبعاً للشركة
          ونوع الأداة المالية.
        </Paragraph>

        <SymbolCards />

        <Paragraph>
          عند البحث عن رمز مؤشر S&P 500 في MT4
          أو MT5، قد يظهر تحت قسم المؤشرات
          (Indices) باسم US500 أو SPX500 أو
          برمز يتضمن لاحقة مرتبطة بنوع الحساب
          أو مضاعف العقد.
        </Paragraph>

        <BrokerSymbolTable />

        <SubHeading>
          كيفية العثور على المؤشر في MetaTrader
        </SubHeading>

        <Paragraph>
          يمكن البحث عن الأداة من خلال نافذة مراقبة
          السوق Market Watch، ثم عرض قائمة الرموز
          Symbols والبحث ضمن أدوات المؤشرات عن
          الرمز المستخدم لدى شركة التداول.
        </Paragraph>

        <Paragraph>
          وبعد العثور على الأداة، تتيح قائمة
          Specification الاطلاع على مواصفات
          العقد، ومنها حجم العقد وحجم حركة السعر
          الدنيا والحد الأدنى للوت ومتطلبات الهامش
          ووقت جلسات التداول.
        </Paragraph>

        <Note title="انتبه إلى اختلاف مضاعف العقد">
          قد توفر الشركة نفسها أكثر من رمز مرتبط
          بمؤشر S&P 500، كما في حالة US500
          وUS500_x100. وقد يؤدي استخدام حجم اللوت
          نفسه على عقدين مختلفين إلى تعرض مالي
          ونتائج مختلفة بصورة كبيرة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
          BEST INDEX BROKERS
      ===================================================== */}

      <ArticleSection
        id="best-brokers"
        title="شركات تداول مؤشر S&P 500"
      >
        <Paragraph>
          توفر العديد من شركات الفوركس تداول
          المؤشرات الأمريكية ضمن مجموعة أدواتها
          المالية، بما يشمل العقود المرتبطة بمؤشر
          S&P 500 وناسداك وداو جونز.
        </Paragraph>

        <Paragraph>
          ويختلف اختيار شركة التداول وفق مواصفات
          العقد والسبريد والعمولات والمنصة والتراخيص
          والكيان القانوني، بالإضافة إلى توفر المؤشر
          في حساب التداول الخاص بالعميل.
        </Paragraph>

        <BrokerShowcase brokers={brokers} />

        <Paragraph>
          يمكنك الاطلاع على صفحة{" "}
          <InternalLink href={LINKS.indices}>
            أفضل شركات تداول المؤشرات
          </InternalLink>{" "}
          في بروكر العرب لمراجعة قائمة أوسع من
          الوسطاء، ومقارنة التقييمات والمنصات
          وشروط الحساب والحد الأدنى للإيداع.
        </Paragraph>

        <Paragraph>
          ولا يكفي توفر المؤشرات ضمن الأدوات المالية
          للشركة للتأكد من توفر عقد S&P 500 في جميع
          الحسابات، إذ قد تختلف الأدوات المتاحة حسب
          البلد والمنصة والجهة التنظيمية.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
          HOW TO TRADE S&P 500
      ===================================================== */}

      <ArticleSection
        id="how-to-trade"
        title="كيفية تداول مؤشر S&P 500 عبر الإنترنت"
      >
        <Paragraph>
          يبدأ فهم تداول المؤشر بمعرفة نوع العقد
          الذي توفره الشركة، وطريقة تنفيذ أوامر البيع
          والشراء، وكيفية احتساب نتيجة الصفقة.
          ولا يقتصر الأمر على توقع اتجاه المؤشر،
          بل يشمل أيضاً معرفة التعرض المالي وتكاليف
          التداول والمخاطر.
        </Paragraph>

        <TradingSteps />

        <SubHeading>
          كيف تعمل صفقات الشراء والبيع على US500؟
        </SubHeading>

        <Paragraph>
          تتحقق نتيجة إيجابية لصفقة الشراء عندما
          يكون سعر الخروج أعلى من سعر الدخول
          بعد احتساب تكاليف التداول، بينما تعتمد
          النتيجة الإجمالية لصفقة البيع على انخفاض
          سعر الخروج مقارنة بسعر الدخول.
        </Paragraph>

        <BuySellExample />

        <Paragraph>
          ويمكن اختبار آلية تنفيذ الأوامر وحساب
          الأرباح والخسائر باستخدام حساب تجريبي،
          مع مراعاة أن نتائج الحساب التجريبي قد لا
          تعكس السيولة والانزلاق السعري وظروف
          التنفيذ الفعلي في الحساب الحقيقي.
        </Paragraph>

        <Paragraph>
          ومن المهم التعرف على طريقة{" "}
          <InternalLink href={LINKS.verifyLicense}>
            التحقق من ترخيص شركة التداول
          </InternalLink>{" "}
          قبل التعامل معها، والتأكد من أن الترخيص
          يخص الكيان القانوني الذي سيقدم الخدمة
          بالفعل.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
          LOT SIZE, POINT VALUE AND MARGIN
      ===================================================== */}

      <ArticleSection
        id="lot-size"
        title="كيفية حساب اللوت وقيمة النقطة في مؤشر S&P 500"
      >
        <Paragraph>
          تختلف طريقة حساب حجم الصفقة على
          مؤشر S&P 500 عن الحسابات المعتادة
          لأزواج العملات الأجنبية، نظراً إلى اختلاف
          مضاعفات العقود وطبيعة تسعير المؤشرات.
        </Paragraph>

        <Paragraph>
          فعندما يرتفع سعر المؤشر من 6,000 إلى
          6,001، يكون قد تحرك بمقدار نقطة مؤشر
          واحدة. أما أصغر حركة سعرية تسمح بها
          المنصة فقد تكون 0.1 أو 0.01 نقطة أو
          قيمة أخرى بحسب مواصفات الأداة.
        </Paragraph>

        <SubHeading>
          معادلة حساب قيمة نقطة المؤشر
        </SubHeading>

        <div className="my-5 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center">
          <div className="text-[12px] font-black text-[#102747] sm:text-[15px]">
            قيمة نقطة المؤشر
          </div>

          <div className="mt-2 text-[13px] font-black leading-7 text-[#176ac8] sm:text-[18px]">
            مضاعف العقد × حجم اللوت
          </div>

          <div className="mt-2 text-[10px] leading-5 text-slate-500 sm:text-[11px]">
            عند التعبير عن مضاعف العقد بوحدة عملة
            التسعير لكل نقطة مؤشر ولكل لوت.
          </div>
        </div>

        <Paragraph>
          إذا افترضنا أن مضاعف العقد يساوي 1 دولار
          لكل نقطة مؤشر عند تداول لوت كامل،
          يمكن حساب قيمة النقطة والمبالغ الناتجة
          عن حركة السعر كما في الجدول التالي.
        </Paragraph>

        <LotValueTable />

        <SubHeading>
          الفرق بين Point وTick في تداول المؤشرات
        </SubHeading>

        <Paragraph>
          تشير نقطة المؤشر هنا إلى حركة مقدارها
          وحدة سعرية كاملة، بينما يشير Tick Size
          إلى أصغر تغير سعري مسموح به على الأداة.
          وقد تعرض المنصة النقاط وفق عدد المنازل
          العشرية، وهي ليست دائماً مساوية لنقطة
          مؤشر كاملة.
        </Paragraph>

        <Paragraph>
          فعلى سبيل المثال، إذا كان حجم الحركة
          السعرية الدنيا 0.1 نقطة، فإن عشر حركات
          من هذا الحجم تساوي نقطة مؤشر كاملة.
          لذلك يجب الاعتماد على مواصفات الأداة
          عند استخدام عدد النقاط لحساب الخسارة
          أو الربح.
        </Paragraph>

        <ContractSizeExample />

        <SubHeading>
          كيف يتم حساب الأرباح والخسائر؟
        </SubHeading>

        <Paragraph>
          في نموذج عقد فروقات خطي مقوم بالدولار،
          يمكن حساب النتيجة الإجمالية لصفقة الشراء
          بضرب فرق السعر بين الخروج والدخول في
          مضاعف العقد وحجم اللوت. وفي صفقة البيع
          يتم عكس ترتيب فرق السعر.
        </Paragraph>

        <div className="my-5 space-y-2">
          <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-center sm:p-4">
            <div className="text-[12px] font-black text-emerald-700">
              نتيجة صفقة الشراء
            </div>

            <div className="mt-2 text-[12px] font-bold leading-7 text-emerald-800 sm:text-[16px]">
              (سعر الخروج − سعر الدخول) × مضاعف العقد × اللوت
            </div>
          </div>

          <div className="rounded-xl border border-red-100 bg-red-50 p-3 text-center sm:p-4">
            <div className="text-[12px] font-black text-red-700">
              نتيجة صفقة البيع
            </div>

            <div className="mt-2 text-[12px] font-bold leading-7 text-red-800 sm:text-[16px]">
              (سعر الدخول − سعر الخروج) × مضاعف العقد × اللوت
            </div>
          </div>
        </div>

        <Paragraph>
          وتمثل النتيجة المحسوبة الربح أو الخسارة
          الإجمالية وفق أسعار التنفيذ، قبل احتساب
          العمولات والتمويل والتسويات الأخرى غير
          المضمنة في الأسعار.
        </Paragraph>

        <SubHeading>
          كيفية حساب الهامش المطلوب لتداول US500
        </SubHeading>

        <Paragraph>
          يعتمد الهامش المطلوب على القيمة الاسمية
          للصفقة ونسبة الهامش التي تطبقها الشركة.
          وفي نموذج الهامش النسبي يتم احتساب
          القيمة الاسمية بضرب سعر المؤشر في
          مضاعف العقد واللوت، ثم ضرب الناتج
          في نسبة الهامش.
        </Paragraph>

        <MarginExample />

        <Note title="الهامش المطلوب ليس الحد الأقصى للخسارة">
          يمثل الهامش مبلغاً محجوزاً لفتح المركز،
          بينما تعتمد الخسارة على حركة سعر المؤشر
          وحجم التعرض المالي. وقد تتغير متطلبات
          الهامش خلال الأخبار أو قبل العطلات.
        </Note>

        <Paragraph>
          اقرأ أيضاً دليل{" "}
          <InternalLink href={LINKS.balanceMargin}>
            الفرق بين الرصيد والهامش المتاح في الفوركس
          </InternalLink>{" "}
          لفهم العلاقة بين الرصيد والسيولة والهامش
          المستخدم في حساب التداول.
        </Paragraph>

        <ToolLink
          href={LINKS.marginCalculator}
          title="حاسبة الهامش"
          description="تعرف على طريقة حساب الهامش والرافعة المالية باستخدام أدوات التداول."
          icon={<Calculator size={24} />}
          button="حاسبة الهامش"
        />

        <ToolLink
          href={LINKS.profitCalculator}
          title="حاسبة الأرباح والخسائر"
          description="راجع آلية حساب النتائج وتغيرات السعر للأدوات المالية المدعومة في الحاسبة."
          icon={<TrendingUp size={24} />}
          button="حاسبة الأرباح"
        />
      </ArticleSection>

      {/* =====================================================
          SECTION 7
          SPREADS AND TRADING COSTS
      ===================================================== */}

      <ArticleSection
        id="trading-costs"
        title="رسوم وتكاليف تداول مؤشر S&P 500"
      >
        <Paragraph>
          لا تعتمد تكلفة تداول مؤشر S&P 500
          على السبريد وحده، إذ قد تشمل العمولات
          ورسوم التمويل الليلي وتعديلات توزيعات
          الأرباح وتكاليف أخرى مرتبطة بنوع العقد
          والعملة وطريقة تنفيذ الصفقات.
        </Paragraph>

        <TradingCosts />

        <SubHeading>
          كيفية حساب سبريد مؤشر US500
        </SubHeading>

        <Paragraph>
          يمثل السبريد الفرق بين سعر الشراء Ask
          وسعر البيع Bid. وتتحدد تكلفة السبريد
          المالية بضرب الفرق بوحدات سعر المؤشر
          في قيمة النقطة الخاصة بحجم الصفقة.
        </Paragraph>

        <SpreadExample />

        <Paragraph>
          وفي المثال السابق يبلغ السبريد 0.80 نقطة
          مؤشر، وقد تعرضه منصة معينة على هيئة
          عدد مختلف من النقاط بسبب اختلاف المنازل
          العشرية.
        </Paragraph>

        <Paragraph>
          لذلك ينبغي عند مقارنة السبريد بين شركتين
          حساب تكلفته وفق مضاعف العقد وحجم اللوت
          بدلاً من مقارنة رقم السبريد المعلن فقط.
          يمكنك قراءة{" "}
          <InternalLink href={LINKS.spread}>
            شرح السبريد في التداول
          </InternalLink>{" "}
          لمعرفة المزيد حول طريقة احتسابه.
        </Paragraph>

        <SubHeading>
          رسوم تبييت صفقات S&P 500
        </SubHeading>

        <Paragraph>
          قد تخضع المراكز المفتوحة على عقود
          المؤشرات النقدية لتكاليف تمويل أو تسويات
          ليلية عند تجاوز وقت التبييت المحدد من
          الوسيط.
        </Paragraph>

        <Paragraph>
          وقد تختلف آلية احتساب التمويل بين مراكز
          الشراء والبيع، كما قد تختلف رسوم العقود
          المستمرة عن العقود المرتبطة بالعقود الآجلة،
          التي تتضمن أسعارها اعتبارات التمويل
          والتوزيعات المستقبلية.
        </Paragraph>

        <Paragraph>
          يمكن للمتداولين الاطلاع على دليل{" "}
          <InternalLink href={LINKS.swapFees}>
            رسوم تبييت صفقات الفوركس وكيفية حسابها
          </InternalLink>
          {" "}لفهم المبدأ العام لرسوم التبييت،
          مع ضرورة الرجوع إلى المواصفات الخاصة
          بعقد S&P 500.
        </Paragraph>

        <SubHeading>
          تعديلات توزيعات الأرباح على المؤشر
        </SubHeading>

        <Paragraph>
          من الأمور المهمة التي تميز تداول المؤشرات
          عن تداول كثير من أزواج العملات، وجود
          تعديلات نقدية محتملة عند توزيع الشركات
          المدرجة في المؤشر أرباحاً.
        </Paragraph>

        <Paragraph>
          فعند انتقال أحد الأسهم إلى التداول دون
          استحقاق التوزيعات، قد يتأثر سعره والمؤشر.
          ولذلك تطبق بعض شركات التداول تعديلات
          نقدية على مراكز عقود الفروقات المرتبطة
          بالمؤشر لتعكس هذا الأثر.
        </Paragraph>

        <DividendExample />

        <Paragraph>
          ولا تعني هذه التسويات امتلاك أسهم
          الشركات أو الحصول على حقوق المساهمين.
          ويمكن مراجعة{" "}
          <SourceLink href="https://get.exness.help/hc/en-us/articles/6546089955996-How-dividends-impact-indices">
            مثال لآلية تعديلات المؤشرات لدى Exness
          </SourceLink>{" "}
          لفهم اختلاف التسويات بين مراكز الشراء
          والبيع.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
          S&P 500 TRADING HOURS
      ===================================================== */}

      <ArticleSection
        id="trading-hours"
        title="ساعات تداول مؤشر S&P 500 بتوقيت الدول العربية"
      >
        <Paragraph>
          تبدأ الجلسة العادية لسوق الأسهم الأمريكية
          عند الساعة التاسعة والنصف صباحاً، وتنتهي
          عند الرابعة مساءً بتوقيت نيويورك المحلي،
          باستثناء العطلات الرسمية وأيام الإغلاق
          المبكر.
        </Paragraph>

        <USMarketHours />

        <Paragraph>
          لكن هذه المواعيد تخص الجلسة العادية لسوق
          الأسهم الأمريكية، وليست بالضرورة ساعات
          تداول عقود US500 لدى جميع شركات الفوركس.
        </Paragraph>

        <Paragraph>
          فقد توفر بعض الشركات تداول عقود مرتبطة
          بالمؤشر قبل افتتاح الجلسة العادية وبعد
          إغلاقها، بالاستناد إلى حركة العقود الآجلة
          والأسعار المرجعية، مع وجود فترات توقف
          وصيانة خاصة بكل عقد.
        </Paragraph>

        <ArabTradingHours />

        <SubHeading>
          متى يفتح مؤشر S&P 500 بتوقيت السعودية؟
        </SubHeading>

        <Paragraph>
          بالنسبة إلى توقيت السعودية، تبدأ الجلسة
          العادية للأسهم الأمريكية عند{" "}
          <Strong>الرابعة والنصف عصراً</Strong>{" "}
          خلال فترة التوقيت الصيفي الأمريكي،
          وتنتهي عند الحادية عشرة مساءً.
        </Paragraph>

        <Paragraph>
          وخلال التوقيت الشتوي الأمريكي تبدأ
          الجلسة عند{" "}
          <Strong>الخامسة والنصف عصراً</Strong>
          {" "}وتنتهي عند منتصف الليل، بينما قد
          تبدأ جلسات عقود الفروقات المرتبطة بالمؤشر
          في أوقات أخرى وفق مواصفات الشركة.
        </Paragraph>

        <SubHeading>
          ما هي فترات النشاط في تداول S&P 500؟
        </SubHeading>

        <Paragraph>
          تتغير مستويات السيولة والتقلبات خلال
          اليوم، خاصة حول افتتاح الجلسة الأمريكية
          وصدور البيانات الاقتصادية ونتائج
          الشركات ونهاية ساعات التداول العادية.
        </Paragraph>

        <MarketActivity />

        <Paragraph>
          وللتعرف على الفروق بين ساعات سوق العملات
          الأمريكية وساعات البورصات، يمكنك الاطلاع
          على مقالة{" "}
          <InternalLink href={LINKS.newYork}>
            جلسة نيويورك للفوركس
          </InternalLink>
          {" "}وصفحة{" "}
          <InternalLink href={LINKS.marketHours}>
            ساعات تداول الأسواق العالمية
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
          FUNDAMENTAL MARKET FACTORS
      ===================================================== */}

      <ArticleSection
        id="market-factors"
        title="ما هي العوامل المؤثرة على مؤشر S&P 500؟"
      >
        <Paragraph>
          يتأثر مؤشر S&P 500 بالظروف الاقتصادية
          وتوقعات المستثمرين بشأن أرباح الشركات
          وأسعار الفائدة والنمو الاقتصادي. كما أن
          تغير أوزان القطاعات المالية والصناعية
          والتكنولوجية قد يؤثر في استجابة المؤشر
          للأحداث المختلفة.
        </Paragraph>

        <MarketFactors />

        <SubHeading>
          تأثير أسعار الفائدة الأمريكية
        </SubHeading>

        <Paragraph>
          تؤثر السياسة النقدية للاحتياطي الفيدرالي
          في تكلفة الاقتراض والتمويل، وكذلك في
          معدلات الخصم المستخدمة لتقييم التدفقات
          النقدية المستقبلية للشركات.
        </Paragraph>

        <Paragraph>
          وقد تدعم توقعات انخفاض الفائدة تقييمات
          الأسهم في بعض الظروف، لكن إذا كان خفض
          الفائدة مرتبطاً بتراجع اقتصادي حاد، فقد
          تظل مؤشرات الأسهم تحت الضغط نتيجة
          المخاوف بشأن الأرباح والنمو.
        </Paragraph>

        <SubHeading>
          كيف تؤثر نتائج الشركات على المؤشر؟
        </SubHeading>

        <Paragraph>
          لا تعتمد حركة S&P 500 على ارتفاع أو
          انخفاض أرباح شركة واحدة فقط، بل على
          تأثير النتائج في توقعات المستثمرين
          والأوزان النسبية للشركات.
        </Paragraph>

        <Paragraph>
          ومن الممكن أن يرتفع المؤشر رغم تراجع
          أسعار أسهم عدد كبير من الشركات إذا كان
          ارتفاع الشركات ذات الأوزان الكبيرة كافياً
          لتعويض تلك التراجعات.
        </Paragraph>

        <EconomicScenarios />

        <ToolLink
          href={LINKS.economicCalendar}
          title="تابع البيانات الاقتصادية الأمريكية"
          description="مواعيد قرارات الفائدة والتضخم والوظائف والأحداث المؤثرة على الأسواق المالية."
          icon={<CalendarDays size={24} />}
          button="التقويم الاقتصادي"
        />

        <Note title="مخاطر التداول أثناء الأخبار">
          قد تؤدي المفاجآت الاقتصادية إلى تغيرات
          سريعة في الأسعار واتساع السبريد والانزلاق
          السعري. كما قد لا يتم تنفيذ أوامر وقف
          الخسارة بالسعر المطلوب خلال الفجوات
          السعرية.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
          COMPARISON WITH US INDICES
      ===================================================== */}

      <ArticleSection
        id="index-comparison"
        title="الفرق بين مؤشر S&P 500 وناسداك 100 وداو جونز"
      >
        <Paragraph>
          تعد مؤشرات S&P 500 وNasdaq 100 وDow Jones
          من أشهر مؤشرات الأسهم الأمريكية، لكنها
          تختلف في عدد الشركات والقطاعات التي
          تمثلها وطريقة ترجيح الأسهم داخلياً.
        </Paragraph>

        <IndexComparison />

        <Paragraph>
          يوفر مؤشر S&P 500 مقياساً أوسع لأداء
          الشركات الأمريكية الكبرى عبر قطاعات
          متعددة، بينما يضم ناسداك 100 مجموعة من
          الشركات غير المالية المدرجة في بورصة
          ناسداك، مع تعرض كبير نسبياً لشركات
          التكنولوجيا.
        </Paragraph>

        <Paragraph>
          أما داو جونز الصناعي فيتكون من 30 شركة،
          ويعتمد على ترجيح أسعار الأسهم، مما يجعل
          تأثير تغير سعر سهم معين مختلفاً عن
          تأثيره المحتمل في مؤشر مرجح بالقيمة
          السوقية.
        </Paragraph>

        <Paragraph>
          وقد تؤدي الأحداث الاقتصادية نفسها إلى
          تحركات مختلفة في المؤشرات الثلاثة نظراً
          لاختلاف الأوزان والقطاعات. ولذلك فإن
          امتلاك مراكز على أكثر من مؤشر أمريكي
          لا يعني بالضرورة تنويع المخاطر، لوجود
          شركات مشتركة وتأثر المؤشرات بعوامل
          اقتصادية متقاربة.
        </Paragraph>

        <Paragraph>
          وللتعرف على رموز ناسداك ومواصفات
          عقوده وتكاليفه، يمكنك قراءة دليل{" "}
          <InternalLink href={LINKS.nasdaq}>
            تداول مؤشر ناسداك 100
          </InternalLink>
          .
        </Paragraph>

        <RelatedGuides />
      </ArticleSection>

      {/* =====================================================
          SECTION 11
          FREQUENTLY ASKED QUESTIONS
      ===================================================== */}

      <ArticleSection
        id="faq"
        title="الأسئلة الشائعة حول تداول مؤشر S&P 500"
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

        <SubHeading>
          المصادر والمراجع الرسمية
        </SubHeading>

        <ArticleSources />

        <div className="my-7 rounded-xl border border-[#dce5ee] bg-[#f3f7fc] p-4 sm:p-5">
          <div className="flex items-center gap-2.5">
            <Info
              size={22}
              className="shrink-0 text-[#176ac8]"
            />

            <div className="text-[14px] font-black text-[#102747] sm:text-[16px]">
              الخلاصة
            </div>
          </div>

          <div className="mt-3 text-[12px] leading-7 text-slate-600 sm:text-[14px] sm:leading-8">
            يوفر تداول مؤشر S&P 500 التعرض لأداء
            مجموعة واسعة من الشركات الأمريكية الكبرى
            عبر أدوات مالية متعددة. ويعد فهم رمز
            التداول ومضاعف العقد وقيمة النقطة
            والهامش والتكاليف من أساسيات المقارنة
            بين شركات التداول، إلى جانب متابعة
            البيانات الاقتصادية وساعات السوق
            ومخاطر الرافعة المالية.
          </div>
        </div>

        <Note title="تنبيه بشأن مخاطر التداول">
          يقدم بروكر العرب محتوى تعليمياً ومقارنات
          لشركات التداول، ولا يقدم توصيات استثمارية
          شخصية. جميع الأسعار والأمثلة الحسابية
          الواردة في المقالة افتراضية، وقد تختلف
          مواصفات العقود والرسوم ومتطلبات الهامش
          حسب الوسيط والكيان القانوني ونوع الحساب.
          ينطوي تداول عقود الفروقات باستخدام الرافعة
          المالية على مخاطر مرتفعة وقد يؤدي إلى
          خسارة رأس المال.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}