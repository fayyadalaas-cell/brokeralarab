import type { ReactNode } from "react";
import Link from "next/link";

import {
  Droplets,
  Globe2,
  TrendingUp,
  TrendingDown,
  ArrowLeft,
  ArrowDownUp,
  BarChart3,
  ChartNoAxesCombined,
  Landmark,
  Calculator,
  Clock3,
  CircleDollarSign,
  Wallet,
  Layers3,
  Monitor,
  ShieldCheck,
  AlertTriangle,
  BookOpen,
  ExternalLink,
  Star,
  Info,
  CalendarDays,
  Fuel,
  CheckCircle2,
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
   ARTICLE CONFIGURATION
========================================================= */

const SLUG = "how-to-trade-oil-online";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF =
  "/articles/category/trading-guides";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "كيفية تداول النفط عبر الإنترنت",

  seoTitle: "كيفية تداول النفط – الطرق والرسوم والرموز",

  shortTitle: "كيفية تداول النفط",

  description:
    "تعرف على كيفية تداول النفط عبر الإنترنت، ورموز خام برنت وغرب تكساس، وحساب اللوت والأرباح والخسائر، وتكاليف التداول وأهم شركات تداول النفط.",

  subcategory: "أدلة التداول",

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-21",

  modified: "2026-12-21",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  commodityBrokers:
    "/best-brokers/commodities",

  oilForecast:
    "/articles/oil-price-forecast-2027",

  opec:
    "/articles/how-opec-decisions-affect-oil-prices",

  dollarIndex:
    "/articles/us-dollar-index-dxy",

  swap:
    "/articles/forex-swap-fees-calculation",

  leverage:
    "/articles/high-leverage-trading-risks",

  balance:
    "/articles/forex-balance-vs-free-margin",

  islamic:
    "/articles/islamic-trading-accounts",

  commissions:
    "/articles/trading-commissions",

  spread:
    "/learn-trading/spread",

  lot:
    "/learn-trading/lot",

  margin:
    "/tools/margin-calculator",

  profit:
    "/tools/profit-calculator",

  lotCalculator:
    "/tools/lot-size-calculator",

  calendar:
    "/tools/economic-calendar",

  marketHours:
    "/tools/market-hours",

  verifyLicense:
    "/articles/how-to-verify-forex-broker-license",

  chooseBroker:
    "/articles/how-to-choose-forex-broker",
};

/* =========================================================
   SOURCES
========================================================= */

const SOURCES = [
  {
    title: "Exness – مواصفات عقود السلع والطاقة",
    url: "https://get.exness.help/hc/en-us/articles/17854173039388-Commodities",
  },
  {
    title: "Equiti – مواصفات عقود السلع",
    url: "https://www.equiti.com/sc-en/products/commodities/",
  },
  {
    title: "Ultima Markets – دليل مواصفات العقود",
    url: "https://www.ultimamarkets.com/pdf/Product_Guide_STP_SP.pdf?v=17",
  },
  {
    title: "CME Group – عقود النفط الأمريكي WTI",
    url: "https://www.cmegroup.com/education/courses/introduction-to-crude-oil/product-overview/wti-overview",
  },
  {
    title: "ICE – عقود خام برنت",
    url: "https://www.ice.com/products/219/Brent-Crude-Oil-Futures",
  },
];

/* =========================================================
   SEO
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
    "تداول النفط عبر الإنترنت وخام برنت وغرب تكساس وعقود الفروقات على النفط في منصات التداول",

  imageWidth: 1774,

  imageHeight: 887,

  hasTranslation: true,

  tags: [
    "تداول النفط",
    "النفط الخام",
    "خام برنت",
    "خام غرب تكساس",
    "تداول السلع",
    "عقود الفروقات",
    "USOIL",
    "UKOIL",
  ],

  keywords: [
    "كيفية تداول النفط عبر الإنترنت",
    "تداول النفط",
    "تداول النفط للمبتدئين",
    "رمز النفط في التداول",
    "رمز النفط في ميتاتريدر",
    "رمز النفط الأمريكي",
    "رمز خام برنت",
    "كيفية حساب أرباح تداول النفط",
    "حجم اللوت في النفط",
    "كم يساوي اللوت في النفط",
    "سبريد النفط",
    "رسوم تداول النفط",
    "تداول النفط عبر الفوركس",
    "شركات تداول النفط",
    "تداول النفط بعقود الفروقات",
    "تداول النفط WTI",
    "تداول خام برنت",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Crude Oil Trading",
    },
    {
      "@type": "Thing",
      name: "West Texas Intermediate",
    },
    {
      "@type": "Thing",
      name: "Brent Crude Oil",
    },
    {
      "@type": "Thing",
      name: "Contracts for Difference",
    },
    {
      "@type": "Thing",
      name: "Commodity Trading",
    },
  ],

  sources: SOURCES,
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "what-is-oil-trading",
    label: "كيف يعمل تداول النفط؟",
  },
  {
    id: "oil-types",
    label: "أنواع النفط المتاحة للتداول",
  },
  {
    id: "oil-trading-symbols",
    label: "رموز النفط في منصات التداول",
  },
  {
    id: "spot-vs-futures",
    label: "النفط الفوري والعقود الآجلة",
  },
  {
    id: "how-to-trade-oil",
    label: "كيفية تداول النفط عبر المنصات",
  },
  {
    id: "oil-lot-profit-calculation",
    label: "حساب اللوت والأرباح والخسائر",
  },
  {
    id: "oil-trading-costs",
    label: "تكاليف ورسوم تداول النفط",
  },
  {
    id: "oil-market-hours-drivers",
    label: "مواعيد التداول والعوامل المؤثرة",
  },
  {
    id: "oil-trading-brokers",
    label: "شركات تداول النفط والسلع",
  },
  {
    id: "faq",
    label: "المخاطر والأسئلة الشائعة",
  },
];

/* =========================================================
   DYNAMIC COMMODITY BROKER RANKING

   Uses the same eligibility and ranking logic as:
   /best-brokers/commodities

   Displays the first three published commodity brokers.
========================================================= */

type BrokerRow = Record<string, any>;

type CommodityBroker = {
  id: number | string;
  name: string;
  slug: string | null;
  logo: string | null;
  rating: number | string | null;
  accountUrl: string | null;
  websiteUrl: string | null;
  commodityScore: number;
};

function getBrokerName(broker: BrokerRow) {
  return (
    broker?.name ||
    broker?.title ||
    broker?.broker_name ||
    broker?.name_ar ||
    broker?.slug ||
    `شركة ${broker?.id}`
  );
}

function getBrokerSlug(broker: BrokerRow) {
  return broker?.slug || broker?.broker_slug || null;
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
  return broker?.website_url || broker?.account_url || null;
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

function getRegulation(broker: BrokerRow) {
  return (
    broker?.regulation ??
    broker?.regulations ??
    broker?.licenses ??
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

function supportsCommodities(broker: BrokerRow) {
  const assets = normalizeText(
    getTradingAssets(broker)
  );

  return (
    assets.includes("commodities") ||
    assets.includes("commodity") ||
    assets.includes("metals") ||
    assets.includes("precious metals") ||
    assets.includes("energies") ||
    assets.includes("energy") ||
    assets.includes("gold") ||
    assets.includes("silver") ||
    assets.includes("oil") ||
    assets.includes("natural gas") ||
    assets.includes("xau") ||
    assets.includes("xag") ||
    assets.includes("brent") ||
    assets.includes("wti") ||
    assets.includes("سلع") ||
    assets.includes("السلع") ||
    assets.includes("معادن") ||
    assets.includes("المعادن") ||
    assets.includes("ذهب") ||
    assets.includes("الذهب") ||
    assets.includes("فضة") ||
    assets.includes("الفضة") ||
    assets.includes("نفط") ||
    assets.includes("النفط") ||
    assets.includes("غاز طبيعي")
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
    normalized.includes("swap-free") ||
    normalized.includes("swap free") ||
    normalized.includes("islamic") ||
    normalized.includes("متاح") ||
    normalized.includes("نعم") ||
    normalized.includes("إسلامي") ||
    normalized.includes("اسلامي")
  );
}

function calculateCommodityScore(broker: BrokerRow) {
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

  return score;
}

async function getFeaturedCommodityBrokers(): Promise<
  CommodityBroker[]
> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("brokers")
    .select("*")
    .eq("publication_status", "published");

  if (error || !data) {
    return [];
  }

  const commodityBrokers = (
    data as BrokerRow[]
  )
    .filter((broker) =>
      supportsCommodities(broker)
    )
    .map((broker) => ({
      id: broker.id,

      name: getBrokerName(broker),

      slug: getBrokerSlug(broker),

      logo: getBrokerLogo(broker),

      rating: getBrokerRating(broker),

      accountUrl: getBrokerAccountUrl(broker),

      websiteUrl: getBrokerWebsiteUrl(broker),

      commodityScore:
        calculateCommodityScore(broker),
    }))
    .sort((a, b) => {
      if (
        b.commodityScore !==
        a.commodityScore
      ) {
        return (
          b.commodityScore -
          a.commodityScore
        );
      }

      const ratingA = Number(a.rating) || 0;

      const ratingB = Number(b.rating) || 0;

      return ratingB - ratingA;
    });

  return commodityBrokers.slice(0, 3);
}

/* =========================================================
   SHARED UI COMPONENTS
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
      className="font-bold text-[#176ac8] underline decoration-[#176ac8]/25 underline-offset-4 transition hover:text-[#102747]"
    >
      {children}
    </Link>
  );
}

function NumberValue({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <bdi
      dir="ltr"
      className={`inline-block tabular-nums ${className}`}
    >
      {children}
    </bdi>
  );
}

function Panel({
  title,
  icon,
  children,
  footnote,
}: {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  footnote?: ReactNode;
}) {
  return (
    <div className="my-5 overflow-hidden rounded-xl border border-slate-200 bg-[#f4f7fa] sm:my-7 sm:rounded-2xl">
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        {icon && (
          <span className="flex shrink-0 items-center justify-center text-[#e1b95c]">
            {icon}
          </span>
        )}

        <h3 className="!m-0 text-[13px] font-black leading-6 !text-white sm:text-base lg:text-[17px]">
          {title}
        </h3>
      </div>

      <div className="p-2.5 sm:p-4">
        {children}
      </div>

      {footnote && (
        <div className="border-t border-slate-200 bg-white/60 px-3.5 py-2.5 text-[10px] leading-5 text-slate-500 sm:px-5 sm:text-[11px]">
          {footnote}
        </div>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  description,
  color = "blue",
}: {
  label: string;
  value: string;
  description?: string;
  color?: "blue" | "green" | "gold" | "red";
}) {
  const colors = {
    blue:
      "border-blue-100 bg-[#edf4fc] text-[#176ac8]",

    green:
      "border-emerald-100 bg-emerald-50 text-emerald-700",

    gold:
      "border-amber-100 bg-[#fffbec] text-amber-700",

    red:
      "border-red-100 bg-red-50 text-red-700",
  };

  return (
    <div
      className={`min-w-0 rounded-xl border px-2 py-3 text-center sm:px-4 sm:py-5 ${colors[color]}`}
    >
      <div className="text-[10px] font-bold leading-5 sm:text-xs">
        {label}
      </div>

      <div className="my-1 text-[22px] font-black leading-tight sm:my-2 sm:text-3xl">
        <NumberValue>
          {value}
        </NumberValue>
      </div>

      {description && (
        <div className="text-[10px] leading-5 text-slate-600 sm:text-xs">
          {description}
        </div>
      )}
    </div>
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
      width={40}
      height={27}
      alt={`علم ${name}`}
      loading="lazy"
      className="!m-0 !h-[22px] !w-[32px] shrink-0 rounded-[3px] object-cover shadow-sm ring-1 ring-black/5 sm:!h-[27px] sm:!w-[40px]"
    />
  );
}

/* =========================================================
   OIL TRADING TYPES
========================================================= */

function OilTypesPanel() {
  const products = [
    {
      flag: "us",
      country: "الولايات المتحدة",
      title: "خام غرب تكساس",
      name: "West Texas Intermediate",
      symbol: "WTI",
      examples: "USOIL / USOUSD",
      reference: "السوق الأمريكي",
      description:
        "خام مرجعي أمريكي يرتبط بسوق النفط في الولايات المتحدة، ويتأثر بالإنتاج والمخزونات والطلب المحلي والعالمي.",
      tone:
        "border-blue-100 bg-[#edf4fc]",
    },
    {
      flag: "gb",
      country: "المملكة المتحدة",
      title: "خام برنت",
      name: "Brent Crude Oil",
      symbol: "Brent",
      examples: "UKOIL / UKOUSD",
      reference: "الأسواق الدولية",
      description:
        "خام مرجعي مرتبط بنفط بحر الشمال، ويستخدم على نطاق واسع مرجعاً لتسعير النفط في الأسواق الدولية.",
      tone:
        "border-amber-100 bg-[#fffbec]",
    },
  ];

  return (
    <Panel
      title="أنواع النفط الرئيسية في منصات التداول"
      icon={<Droplets size={22} />}
      footnote="رموز التداول المعروضة أمثلة شائعة، وقد تختلف بين الشركات والحسابات والمنصات."
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {products.map((product) => (
          <div
            key={product.symbol}
            className={`overflow-hidden rounded-xl border ${product.tone}`}
          >
            <div className="p-3 sm:p-5">
              <div className="flex items-center gap-2 sm:gap-3">
                <CountryFlag
                  code={product.flag}
                  name={product.country}
                />

                <div className="min-w-0">
                  <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-base">
                    {product.title}
                  </div>

                  <div className="hidden text-[10px] text-slate-500 sm:block">
                    {product.name}
                  </div>
                </div>
              </div>

              <div className="mt-3 rounded-lg bg-white/80 px-1.5 py-3 text-center sm:mt-4 sm:py-4">
                <NumberValue className="text-xl font-black text-[#102747] sm:text-3xl">
                  {product.symbol}
                </NumberValue>

                <div className="mt-1 text-[10px] font-bold text-[#176ac8] sm:text-[13px]">
                  <NumberValue>
                    {product.examples}
                  </NumberValue>
                </div>
              </div>

              <div className="mt-2 text-[10px] font-bold leading-5 text-[#102747] sm:mt-3 sm:text-xs">
                {product.reference}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
                {product.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   OIL TRADING SYMBOLS

   Verified examples, independent of the dynamic
   broker ranking displayed later in the article.
========================================================= */

const OIL_SYMBOLS = [
  {
    company: "Exness",
    wti: "USOIL",
    brent: "UKOIL",
    type: "عقود فروقات",
  },
  {
    company: "Equiti",
    wti: "USOILxx",
    brent: "UKOILxx",
    type: "مرتبطة بالآجلة",
  },
  {
    company: "Ultima Markets",
    wti: "USOUSD",
    brent: "UKOUSD",
    type: "عقود نقدية",
  },
];

function OilSymbolTable() {
  return (
    <Panel
      title="أمثلة على رموز النفط لدى شركات التداول"
      icon={<Monitor size={22} />}
      footnote="الأمثلة مستندة إلى مواصفات منشورة لدى الشركات. xx يشير إلى اللاحقة المرتبطة بالعقد لدى Equiti، وليس رمزاً حرفياً ثابتاً لجميع العقود. قد تختلف الأدوات حسب الكيان القانوني والمنصة."
    >
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="w-full table-fixed border-collapse text-right">
          <thead className="bg-[#e8f0f9] text-[#102747]">
            <tr>
              <th className="w-[28%] px-2 py-3 text-[10px] font-black sm:px-4 sm:text-[13px]">
                الشركة
              </th>

              <th className="w-[25%] px-1 py-3 text-center text-[10px] font-black sm:text-[13px]">
                النفط الأمريكي
              </th>

              <th className="w-[25%] px-1 py-3 text-center text-[10px] font-black sm:text-[13px]">
                خام برنت
              </th>

              <th className="hidden px-2 py-3 text-center text-[13px] font-black sm:table-cell">
                نوع العقد
              </th>
            </tr>
          </thead>

          <tbody>
            {OIL_SYMBOLS.map((item, index) => (
              <tr
                key={item.company}
                className={`border-t border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f6f8fb]"
                }`}
              >
                <td className="px-2 py-3 sm:px-4 sm:py-4">
                  <div className="text-[11px] font-black text-[#102747] sm:text-[13px]">
                    {item.company}
                  </div>

                  <div className="mt-1 text-[9px] leading-4 text-slate-500 sm:hidden">
                    {item.type}
                  </div>
                </td>

                <td className="px-1 py-3 text-center">
                  <NumberValue className="rounded-md bg-blue-50 px-1.5 py-1.5 text-[10px] font-black text-[#176ac8] sm:px-3 sm:text-sm">
                    {item.wti}
                  </NumberValue>
                </td>

                <td className="px-1 py-3 text-center">
                  <NumberValue className="rounded-md bg-amber-50 px-1.5 py-1.5 text-[10px] font-black text-amber-700 sm:px-3 sm:text-sm">
                    {item.brent}
                  </NumberValue>
                </td>

                <td className="hidden px-2 py-3 text-center text-xs text-slate-600 sm:table-cell">
                  {item.type}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

/* =========================================================
   SPOT VS FUTURES CFD COMPARISON
========================================================= */

function OilContractComparison() {
  const rows = [
    {
      label: "مدة العقد",
      cash: "غالباً دون انتهاء ثابت",
      futures: "يرتبط بعقد محدد الاستحقاق",
    },
    {
      label: "التسعير",
      cash: "سعر نقدي أو مستمر لدى الوسيط",
      futures: "يتبع سعر عقد آجل محدد",
    },
    {
      label: "رسوم التبييت",
      cash: "قد تطبق رسوم تمويل يومية",
      futures: "تختلف حسب هيكل العقد",
    },
    {
      label: "ترحيل العقد",
      cash: "قد تطبق تعديلات سعرية",
      futures: "استحقاق أو ترحيل وفق الشروط",
    },
    {
      label: "ملكية النفط",
      cash: "لا",
      futures: "لا عند التداول عبر CFD",
    },
  ];

  return (
    <Panel
      title="الفرق بين عقود النفط النقدية والمرتبطة بالعقود الآجلة"
      icon={<Layers3 size={22} />}
      footnote="تصف المقارنة الهياكل الشائعة لعقود الفروقات. لا توجد سياسة موحدة للتبييت أو الترحيل لدى جميع الوسطاء."
    >
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="w-full table-fixed border-collapse">
          <thead className="bg-[#e8f0f9] text-[#102747]">
            <tr>
              <th className="w-[27%] px-2 py-3 text-right text-[10px] font-black sm:px-4 sm:text-[13px]">
                المقارنة
              </th>

              <th className="w-[36.5%] px-2 py-3 text-center text-[10px] font-black sm:text-[13px]">
                النفط النقدي

                <div className="mt-1 text-[9px] font-normal text-slate-500 sm:text-[11px]">
                  Cash / Spot CFD
                </div>
              </th>

              <th className="w-[36.5%] px-2 py-3 text-center text-[10px] font-black sm:text-[13px]">
                النفط الآجل

                <div className="mt-1 text-[9px] font-normal text-slate-500 sm:text-[11px]">
                  Futures CFD
                </div>
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr
                key={row.label}
                className={`border-t border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f6f8fb]"
                }`}
              >
                <td className="px-2 py-3 text-right text-[10px] font-black leading-5 text-[#102747] sm:px-4 sm:py-4 sm:text-[13px]">
                  {row.label}
                </td>

                <td className="px-2 py-3 text-center text-[10px] leading-5 text-slate-600 sm:px-4 sm:text-[12px]">
                  {row.cash}
                </td>

                <td className="px-2 py-3 text-center text-[10px] leading-5 text-slate-600 sm:px-4 sm:text-[12px]">
                  {row.futures}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

/* =========================================================
   BUY AND SELL OIL
========================================================= */

function BuySellPanel() {
  return (
    <Panel
      title="كيف تعمل صفقات شراء وبيع النفط؟"
      icon={<ArrowDownUp size={22} />}
      footnote="مثال افتراضي بسعر دخول 70 دولاراً للبرميل، قبل احتساب تكاليف التداول."
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-2.5 sm:p-5">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-emerald-700 sm:h-11 sm:w-11">
              <TrendingUp size={22} />
            </span>

            <div>
              <div className="text-[13px] font-black text-emerald-800 sm:text-base">
                شراء النفط
              </div>

              <div className="text-[10px] font-bold text-emerald-700 sm:text-xs">
                Buy / Long
              </div>
            </div>
          </div>

          <div className="mt-3 rounded-lg bg-white p-2 text-center sm:p-4">
            <div className="text-[10px] text-slate-500">
              سعر الدخول
            </div>

            <NumberValue className="text-xl font-black text-[#102747] sm:text-2xl">
              $70
            </NumberValue>
          </div>

          <div className="mt-2 grid grid-cols-2 gap-1.5 sm:gap-2">
            <div className="rounded-md bg-white/90 p-2 text-center">
              <NumberValue className="text-sm font-black text-emerald-700 sm:text-lg">
                $72
              </NumberValue>

              <div className="text-[10px] font-bold text-emerald-700">
                ربح
              </div>
            </div>

            <div className="rounded-md bg-white/90 p-2 text-center">
              <NumberValue className="text-sm font-black text-red-700 sm:text-lg">
                $68
              </NumberValue>

              <div className="text-[10px] font-bold text-red-700">
                خسارة
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-red-100 bg-red-50 p-2.5 sm:p-5">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-red-700 sm:h-11 sm:w-11">
              <TrendingDown size={22} />
            </span>

            <div>
              <div className="text-[13px] font-black text-red-800 sm:text-base">
                بيع النفط
              </div>

              <div className="text-[10px] font-bold text-red-700 sm:text-xs">
                Sell / Short
              </div>
            </div>
          </div>

          <div className="mt-3 rounded-lg bg-white p-2 text-center sm:p-4">
            <div className="text-[10px] text-slate-500">
              سعر الدخول
            </div>

            <NumberValue className="text-xl font-black text-[#102747] sm:text-2xl">
              $70
            </NumberValue>
          </div>

          <div className="mt-2 grid grid-cols-2 gap-1.5 sm:gap-2">
            <div className="rounded-md bg-white/90 p-2 text-center">
              <NumberValue className="text-sm font-black text-emerald-700 sm:text-lg">
                $68
              </NumberValue>

              <div className="text-[10px] font-bold text-emerald-700">
                ربح
              </div>
            </div>

            <div className="rounded-md bg-white/90 p-2 text-center">
              <NumberValue className="text-sm font-black text-red-700 sm:text-lg">
                $72
              </NumberValue>

              <div className="text-[10px] font-bold text-red-700">
                خسارة
              </div>
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   OIL CONTRACT SPECIFICATIONS
========================================================= */

function ContractSpecificationsPanel() {
  const specifications = [
    {
      label: "رمز الأصل",
      value: "USOIL",
    },
    {
      label: "حجم اللوت القياسي",
      value: "1,000 BBL",
    },
    {
      label: "حجم الصفقة",
      value: "0.10 Lot",
    },
    {
      label: "عدد البراميل الافتراضي",
      value: "100 BBL",
    },
    {
      label: "قيمة حركة 0.01 دولار",
      value: "$1",
    },
    {
      label: "قيمة حركة دولار كامل",
      value: "$100",
    },
  ];

  return (
    <Panel
      title="مثال على مواصفات عقد النفط"
      icon={<Fuel size={22} />}
      footnote="مثال يفترض أن حجم اللوت الواحد يساوي 1,000 برميل. يجب التحقق من حجم العقد الفعلي لدى الوسيط قبل استخدام هذه الحسابات."
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
        {specifications.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-white p-2.5 text-center sm:p-4"
          >
            <div className="text-[10px] font-bold leading-5 text-slate-500 sm:text-xs">
              {item.label}
            </div>

            <NumberValue className="mt-1.5 text-[15px] font-black text-[#176ac8] sm:mt-2 sm:text-xl">
              {item.value}
            </NumberValue>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   OIL LOT SIZE TABLE
========================================================= */

function OilLotTable() {
  const rows = [
    {
      lot: "0.01",
      barrels: "10",
      tick: "$0.10",
      dollar: "$10",
    },
    {
      lot: "0.05",
      barrels: "50",
      tick: "$0.50",
      dollar: "$50",
    },
    {
      lot: "0.10",
      barrels: "100",
      tick: "$1",
      dollar: "$100",
    },
    {
      lot: "0.50",
      barrels: "500",
      tick: "$5",
      dollar: "$500",
    },
    {
      lot: "1.00",
      barrels: "1,000",
      tick: "$10",
      dollar: "$1,000",
    },
  ];

  return (
    <Panel
      title="كم يساوي اللوت في تداول النفط؟"
      icon={<Calculator size={22} />}
      footnote="الحسابات افتراضية على أساس 1,000 برميل لكل لوت قياسي. القيم تمثل مقدار تغير نتيجة الصفقة في اتجاه الربح أو الخسارة قبل الرسوم."
    >
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="w-full table-fixed border-collapse">
          <thead className="bg-[#e8f0f9] text-[#102747]">
            <tr>
              {[
                "حجم اللوت",
                "عدد البراميل",
                "حركة $0.01",
                "حركة $1",
              ].map((label) => (
                <th
                  key={label}
                  className="w-1/4 px-1 py-3 text-center text-[10px] font-black leading-5 sm:px-3 sm:text-[13px]"
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((item, index) => (
              <tr
                key={item.lot}
                className={`border-t border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f6f8fb]"
                }`}
              >
                <td className="px-1 py-3 text-center text-[11px] font-black text-[#102747] sm:py-4 sm:text-sm">
                  <NumberValue>
                    {item.lot}
                  </NumberValue>
                </td>

                <td className="px-1 py-3 text-center text-[11px] font-bold text-slate-600 sm:text-sm">
                  <NumberValue>
                    {item.barrels}
                  </NumberValue>
                </td>

                <td className="px-1 py-3 text-center text-[11px] font-black text-[#176ac8] sm:text-sm">
                  <NumberValue>
                    {item.tick}
                  </NumberValue>
                </td>

                <td className="px-1 py-3 text-center text-[11px] font-black text-[#176ac8] sm:text-sm">
                  <NumberValue>
                    {item.dollar}
                  </NumberValue>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

/* =========================================================
   OIL PROFIT AND LOSS EXAMPLE
========================================================= */

function OilProfitExample() {
  return (
    <Panel
      title="مثال عملي على حساب أرباح تداول النفط"
      icon={<Calculator size={22} />}
      footnote="مثال تعليمي يفترض عقداً حجمه 1,000 برميل لكل لوت، دون احتساب السبريد والعمولة والتمويل وتحويل العملة."
    >
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3">
        <StatCard
          label="سعر الدخول"
          value="$70"
        />

        <StatCard
          label="حجم الصفقة"
          value="0.10"
          description="لوت"
        />

        <StatCard
          label="عدد البراميل"
          value="100"
          description="برميل افتراضي"
        />

        <div className="col-span-3 sm:col-span-1">
          <StatCard
            label="القيمة الاسمية"
            value="$7,000"
            color="gold"
          />
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:gap-3">
        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-center sm:p-5">
          <div className="flex items-center justify-center gap-2 text-[12px] font-black text-emerald-800 sm:text-sm">
            <TrendingUp size={20} />

            ارتفاع السعر
          </div>

          <NumberValue className="mt-2 text-xl font-black text-[#102747] sm:text-2xl">
            $70 → $72
          </NumberValue>

          <div className="mt-2 rounded-lg bg-white py-3">
            <div className="text-[10px] text-slate-500 sm:text-xs">
              الربح الإجمالي لصفقة الشراء
            </div>

            <NumberValue className="mt-1 text-2xl font-black text-emerald-700 sm:text-3xl">
              +$200
            </NumberValue>
          </div>

          <NumberValue className="mt-2 text-[11px] font-bold text-emerald-800 sm:text-sm">
            (72 - 70) × 100 = 200
          </NumberValue>
        </div>

        <div className="rounded-xl border border-red-100 bg-red-50 p-3 text-center sm:p-5">
          <div className="flex items-center justify-center gap-2 text-[12px] font-black text-red-800 sm:text-sm">
            <TrendingDown size={20} />

            انخفاض السعر
          </div>

          <NumberValue className="mt-2 text-xl font-black text-[#102747] sm:text-2xl">
            $70 → $68
          </NumberValue>

          <div className="mt-2 rounded-lg bg-white py-3">
            <div className="text-[10px] text-slate-500 sm:text-xs">
              الخسارة الإجمالية لصفقة الشراء
            </div>

            <NumberValue className="mt-1 text-2xl font-black text-red-700 sm:text-3xl">
              -$200
            </NumberValue>
          </div>

          <NumberValue className="mt-2 text-[11px] font-bold text-red-800 sm:text-sm">
            (68 - 70) × 100 = -200
          </NumberValue>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   OIL MARGIN EXAMPLE
========================================================= */

function OilMarginExample() {
  return (
    <Panel
      title="كيفية حساب الهامش المطلوب لصفقة النفط"
      icon={<Wallet size={22} />}
      footnote="نسب الرافعة والهامش افتراضية وليست شروطاً معروضة لشركة محددة. قد تتغير متطلبات الهامش حسب الوسيط والأداة وظروف السوق."
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        <StatCard
          label="سعر البرميل"
          value="$70"
        />

        <StatCard
          label="عدد البراميل"
          value="100"
        />

        <StatCard
          label="القيمة الاسمية"
          value="$7,000"
          color="gold"
        />

        <StatCard
          label="هامش بنسبة 10%"
          value="$700"
          color="green"
        />
      </div>

      <div className="mt-3 rounded-xl border border-blue-100 bg-white p-3 text-center sm:p-4">
        <div className="text-[11px] font-black text-slate-600 sm:text-[13px]">
          القيمة الاسمية × نسبة الهامش
        </div>

        <NumberValue className="mt-1 text-[17px] font-black text-[#176ac8] sm:text-2xl">
          $7,000 × 10% = $700
        </NumberValue>
      </div>
    </Panel>
  );
}

/* =========================================================
   OIL TRADING COSTS
========================================================= */

const TRADING_COSTS = [
  {
    icon: ArrowDownUp,
    title: "السبريد",
    description:
      "الفرق بين سعر شراء النفط وسعر بيعه عند لحظة التسعير.",
    term: "Spread",
  },
  {
    icon: CircleDollarSign,
    title: "عمولات التداول",
    description:
      "رسوم قد تفرض على تنفيذ الصفقة عند فتحها أو إغلاقها.",
    term: "Commission",
  },
  {
    icon: Clock3,
    title: "رسوم التبييت",
    description:
      "رسوم أو تعديلات تمويلية قد ترتبط ببقاء الصفقة مفتوحة.",
    term: "Swap",
  },
  {
    icon: CalendarDays,
    title: "ترحيل العقود",
    description:
      "تعديلات أو إغلاق وإعادة فتح مرتبطة بانتقال العقد بين آجال الاستحقاق.",
    term: "Rollover",
  },
  {
    icon: Globe2,
    title: "تحويل العملة",
    description:
      "قد تنشأ تكلفة تحويل إذا اختلفت عملة الحساب عن عملة تسوية النتيجة.",
    term: "Conversion",
  },
  {
    icon: TrendingDown,
    title: "الانزلاق السعري",
    description:
      "فرق بين السعر المتوقع وسعر التنفيذ الفعلي خلال تغيرات السوق.",
    term: "Slippage",
  },
];

function TradingCostsPanel() {
  return (
    <Panel
      title="أهم التكاليف المرتبطة بتداول النفط"
      icon={<Wallet size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
        {TRADING_COSTS.map(
          ({
            icon: Icon,
            title,
            description,
            term,
          }) => (
            <div
              key={title}
              className="rounded-xl border border-slate-200 bg-white p-2.5 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#176ac8] sm:h-10 sm:w-10">
                  <Icon size={19} />
                </span>

                <div>
                  <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                    {title}
                  </div>

                  <div className="hidden text-[10px] text-slate-500 sm:block">
                    {term}
                  </div>
                </div>
              </div>

              <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
                {description}
              </div>
            </div>
          )
        )}
      </div>
    </Panel>
  );
}

/* =========================================================
   SPREAD CALCULATION
========================================================= */

function OilSpreadExample() {
  return (
    <Panel
      title="مثال على حساب تكلفة سبريد النفط"
      icon={<ArrowDownUp size={22} />}
      footnote="أسعار افتراضية للتوضيح فقط. لا تمثل تسعيراً حقيقياً لدى شركة تداول محددة."
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        <StatCard
          label="سعر البيع Bid"
          value="69.95"
          color="red"
        />

        <StatCard
          label="سعر الشراء Ask"
          value="70.00"
          color="green"
        />

        <StatCard
          label="فرق السعر"
          value="$0.05"
        />

        <StatCard
          label="حجم الصفقة"
          value="100"
          description="برميل"
        />
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
        <StatCard
          label="تكلفة السبريد"
          value="$5"
        />

        <StatCard
          label="عمولة افتراضية كاملة"
          value="$4"
          color="gold"
        />

        <div className="col-span-2 sm:col-span-1">
          <StatCard
            label="إجمالي التكلفة"
            value="$9"
            description="قبل التمويل وأي تكاليف أخرى"
            color="red"
          />
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   OIL MARKET DRIVERS
========================================================= */

const MARKET_DRIVERS = [
  {
    icon: Globe2,
    title: "قرارات أوبك+",
    description:
      "التغيرات في الإنتاج المستهدف والإمدادات الفعلية.",
  },
  {
    icon: BarChart3,
    title: "مخزونات النفط",
    description:
      "بيانات المخزون والإنتاج والاستهلاك الأمريكي.",
  },
  {
    icon: Landmark,
    title: "النمو الاقتصادي",
    description:
      "تغير الطلب العالمي على الطاقة والوقود.",
  },
  {
    icon: CircleDollarSign,
    title: "الدولار الأمريكي",
    description:
      "تأثير تغير أسعار الصرف والظروف المالية.",
  },
  {
    icon: ShieldCheck,
    title: "المخاطر الجيوسياسية",
    description:
      "احتمالات اضطراب الإمدادات والنقل.",
  },
  {
    icon: Fuel,
    title: "الإنتاج العالمي",
    description:
      "تطور مستويات المعروض والطاقة الإنتاجية.",
  },
];

function MarketDriversPanel() {
  return (
    <Panel
      title="أبرز العوامل المؤثرة على أسعار النفط"
      icon={<ChartNoAxesCombined size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
        {MARKET_DRIVERS.map(
          ({
            icon: Icon,
            title,
            description,
          }) => (
            <div
              key={title}
              className="rounded-xl border border-slate-200 bg-white p-2.5 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#176ac8] sm:h-10 sm:w-10">
                  <Icon size={19} />
                </span>

                <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                  {title}
                </div>
              </div>

              <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
                {description}
              </div>
            </div>
          )
        )}
      </div>
    </Panel>
  );
}

/* =========================================================
   DYNAMIC BROKER CARDS
========================================================= */

function getLogoScale(slug: string | null) {
  const normalized = (slug ?? "")
    .toLowerCase()
    .replace(/-/g, "");

  if (normalized === "exness") {
    return "scale(0.95)";
  }

  if (normalized === "ultimamarkets") {
    return "scale(0.8)";
  }

  return "scale(1.4)";
}

function getSafeExternalUrl(
  url: string | null
) {
  if (!url) {
    return null;
  }

  try {
    const parsed = new URL(url);

    return parsed.protocol === "https:"
      ? parsed.toString()
      : null;
  } catch {
    return null;
  }
}

function CommodityBrokerCards({
  brokers,
}: {
  brokers: CommodityBroker[];
}) {
  if (!brokers.length) {
    return null;
  }

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-slate-200 bg-[#f4f7fa]">
      <div className="bg-gradient-to-l from-[#102747] to-[#24445f] px-4 py-4 sm:px-6 sm:py-6">
        <div className="flex items-center gap-2.5">
          <Droplets
            size={24}
            className="shrink-0 text-[#e1b95c]"
          />

          <h3 className="!m-0 text-[15px] font-black !text-white sm:text-xl">
            أبرز شركات تداول السلع
          </h3>
        </div>

        <div className="mt-2 text-[10px] leading-5 text-white/80 sm:text-[12px] sm:leading-6">
          الشركات الأعلى ترتيباً في قائمة
          بروكر العرب لتداول السلع.
        </div>
      </div>

      <div
        className={`grid gap-1.5 p-2 sm:gap-3 sm:p-4 ${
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
              className="flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm sm:p-4"
            >
              <div className="flex h-[68px] items-center justify-center overflow-hidden sm:h-[110px]">
                {broker.logo ? (
                  <img
                    src={broker.logo}
                    alt={`شعار ${broker.name}`}
                    loading="lazy"
                    className="!m-0 !h-[70%] !w-[72%] object-contain sm:!h-[76%] sm:!w-[76%]"
                    style={{
                      transform:
                        getLogoScale(
                          broker.slug
                        ),
                      transformOrigin: "center",
                    }}
                  />
                ) : (
                  <span className="break-words px-1 text-center text-[11px] font-black text-[#102747] sm:text-base">
                    {broker.name}
                  </span>
                )}
              </div>

              {rating !== null &&
                Number.isFinite(rating) && (
                  <div
                    dir="ltr"
                    className="flex items-center justify-center gap-1 rounded-md border border-blue-100 bg-[#edf4fc] px-1 py-2 sm:rounded-lg sm:py-3"
                  >
                    <Star
                      size={13}
                      className="shrink-0 fill-amber-400 text-amber-400"
                    />

                    <span className="text-[13px] font-black text-[#176ac8] sm:text-xl">
                      {rating.toFixed(2)}
                    </span>

                    <span className="text-[9px] text-slate-500 sm:text-xs">
                      / 5
                    </span>
                  </div>
                )}

              <div className="mt-3 hidden text-center text-sm font-black text-[#102747] sm:block">
                {broker.name}
              </div>

              <div className="mt-2 hidden rounded-lg bg-[#f5f8fb] px-3 py-3 text-center text-[11px] leading-6 text-slate-600 sm:block">
                اطلع على الحسابات والتراخيص
                ومواصفات أدوات تداول السلع
                والتكاليف لدى الشركة.
              </div>

              <div className="mt-auto space-y-1.5 pt-2 sm:space-y-2 sm:pt-4">
                {accountUrl && (
                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="sponsored nofollow noopener noreferrer"
                    className="flex min-h-[34px] items-center justify-center rounded-md bg-[#176ac8] px-1 text-center text-[10px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:min-h-[43px] sm:rounded-lg sm:px-3 sm:text-[12px]"
                  >
                    فتح حساب
                  </a>
                )}

                {broker.slug && (
                  <Link
                    href={`/brokers/${broker.slug}`}
                    className="flex min-h-[34px] items-center justify-center rounded-md border border-[#176ac8] bg-white px-1 text-center text-[10px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:min-h-[43px] sm:rounded-lg sm:px-3 sm:text-[12px]"
                  >
                    تقييم الشركة
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-slate-200 px-3 py-2.5 text-[9px] leading-5 text-slate-500 sm:px-5 sm:py-3 sm:text-[11px]">
        تسحب الشركات وترتب من قائمة تداول السلع
        لدى بروكر العرب. لا يعني ترتيب السلع
        أن جميع عقود النفط متاحة لدى كل شركة
        أو كيان قانوني. قد يحصل الموقع على عمولة
        من روابط الإحالة. ينطوي تداول عقود
        الفروقات على مخاطر مرتفعة.
      </div>
    </div>
  );
}

/* =========================================================
   COMMODITIES CTA
========================================================= */

function CommoditiesCTA() {
  return (
    <div className="my-5 flex flex-col gap-3 rounded-xl border border-blue-100 bg-[#edf4fc] p-3 sm:flex-row sm:items-center sm:justify-between sm:p-5">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#176ac8] sm:h-12 sm:w-12">
          <Droplets size={25} />
        </span>

        <div>
          <div className="text-[13px] font-black text-[#102747] sm:text-base">
            قارن شركات تداول السلع
          </div>

          <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-xs">
            التقييمات والتراخيص والمنصات
            والحسابات وتكاليف التداول.
          </div>
        </div>
      </div>

      <Link
        href={LINKS.commodityBrokers}
        className="flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-4 text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
      >
        أفضل شركات تداول السلع
        <ArrowLeft size={17} />
      </Link>
    </div>
  );
}

/* =========================================================
   RELATED ARTICLES AND TOOLS
========================================================= */

const RELATED_ITEMS = [
  {
    href: LINKS.oilForecast,
    title: "توقعات أسعار النفط 2027",
    icon: TrendingUp,
  },
  {
    href: LINKS.opec,
    title: "تأثير قرارات أوبك على أسعار النفط",
    icon: Globe2,
  },
  {
    href: LINKS.swap,
    title: "رسوم تبييت صفقات الفوركس",
    icon: Clock3,
  },
  {
    href: LINKS.leverage,
    title: "مخاطر الرافعة المالية العالية",
    icon: ShieldCheck,
  },
  {
    href: LINKS.margin,
    title: "حاسبة الهامش",
    icon: Calculator,
  },
  {
    href: LINKS.profit,
    title: "حاسبة الأرباح والخسائر",
    icon: Calculator,
  },
];

function RelatedArticles() {
  return (
    <Panel
      title="مقالات وأدوات مرتبطة بتداول النفط"
      icon={<BookOpen size={21} />}
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {RELATED_ITEMS.map(
          ({
            href,
            title,
            icon: Icon,
          }) => (
            <Link
              key={href}
              href={href}
              className="group flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300 hover:bg-blue-50/50 sm:rounded-xl sm:p-4"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-10 sm:w-10">
                <Icon size={19} />
              </span>

              <span className="flex-1 text-[11px] font-black leading-5 text-[#102747] sm:text-[12px]">
                {title}
              </span>

              <ArrowLeft
                size={15}
                className="shrink-0 text-[#176ac8] transition group-hover:-translate-x-1"
              />
            </Link>
          )
        )}
      </div>
    </Panel>
  );
}

function SourcesPanel() {
  return (
    <Panel
      title="مراجع مواصفات عقود النفط"
      icon={<BookOpen size={21} />}
      footnote="تستخدم هذه المراجع للتحقق من الرموز وأحجام العقود وأنواعها. تظل مواصفات الأداة داخل حساب التداول هي المرجع المباشر للشروط المطبقة عليه."
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {SOURCES.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300 sm:p-4"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#176ac8]">
              <BookOpen size={17} />
            </span>

            <span className="flex-1 text-[11px] font-black leading-5 text-[#102747] sm:text-[12px]">
              {source.title}
            </span>

            <ExternalLink
              size={14}
              className="shrink-0 text-[#176ac8]"
            />
          </a>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   ARTICLE PAGE
========================================================= */

export default async function HowToTradeOilOnlinePage() {
  const brokers =
    await getFeaturedCommodityBrokers();

  return (
    <ArticleLayout
      language="ar"
      slug={SLUG}
      title={ARTICLE.title}
      description={ARTICLE.description}
      category={CATEGORY}
      categoryHref={CATEGORY_HREF}
      subcategory={ARTICLE.subcategory}
      articleType="دليل تداول السلع"
      breadcrumbTitle={ARTICLE.shortTitle}
      author={ARTICLE.author}
      published={ARTICLE.published}
      modified={ARTICLE.modified}
      heroImage={HERO_IMAGE}
      heroImageAlt={
        ARTICLE_SEO.imageAlt ||
        ARTICLE.title
      }
      heroImageCaption="يتيح تداول النفط عبر عقود الفروقات التعرض لتغيرات أسعار خام برنت وغرب تكساس دون امتلاك النفط فعلياً."
      contents={contents}
      structuredData={
        <ArticleStructuredData
          config={ARTICLE_SEO}
        />
      }
      introduction={
        <>
          <Paragraph>
            يتيح تداول النفط عبر الإنترنت
            للمتداولين التعرض لتحركات أسعار
            النفط الخام من خلال منصات التداول
            الإلكترونية، دون الحاجة إلى شراء
            البراميل أو تخزينها أو استلامها فعلياً.
          </Paragraph>

          <Paragraph>
            ومن أكثر الطرق انتشاراً لدى شركات
            الفوركس تداول النفط باستخدام{" "}
            <Strong>
              عقود الفروقات CFD
            </Strong>
            ، التي تسمح بفتح صفقات شراء أو بيع
            مرتبطة بسعر النفط الأمريكي WTI
            أو خام برنت.
          </Paragraph>

          <Paragraph>
            لكن تداول النفط يختلف عن تداول
            العملات في عدد من التفاصيل المهمة،
            أبرزها حجم العقد وعدد البراميل التي
            يمثلها اللوت وقيمة حركة السعر ورسوم
            التبييت وآلية ترحيل العقود.
          </Paragraph>

          <Paragraph>
            في هذا الدليل من بروكر العرب،
            نشرح كيفية تداول النفط عبر الإنترنت،
            ورموز النفط في منصات التداول، وطريقة
            حساب الأرباح والخسائر والتكاليف،
            مع استعراض شركات تداول السلع المدرجة
            في دليل الموقع.
          </Paragraph>

          <div className="my-5 rounded-2xl border border-slate-200 bg-[#f4f7fa] p-2.5 sm:p-4">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
              <StatCard
                label="النفط الأمريكي"
                value="WTI"
                description="خام غرب تكساس"
              />

              <StatCard
                label="النفط العالمي"
                value="Brent"
                description="خام برنت"
                color="gold"
              />

              <StatCard
                label="طريقة التداول"
                value="CFD"
                description="دون امتلاك الأصل"
              />

              <StatCard
                label="حجم عقد شائع"
                value="1,000"
                description="برميل لكل لوت"
                color="green"
              />
            </div>

            <div className="mt-2 text-center text-[9px] leading-5 text-slate-500 sm:mt-3 sm:text-[11px]">
              تختلف أحجام العقود والرموز
              والشروط حسب شركة التداول والأداة المالية.
            </div>
          </div>
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-is-oil-trading"
        eyebrow="أساسيات تداول النفط"
        title="ما هو تداول النفط عبر الإنترنت وكيف يعمل؟"
      >
        <Paragraph>
          تداول النفط عبر الإنترنت هو التعامل
          مع أدوات مالية مرتبطة بأسعار النفط الخام
          بهدف الاستفادة المحتملة من تغير سعره
          أو إدارة التعرض لمخاطر السوق.
        </Paragraph>

        <Paragraph>
          وتوجد عدة طرق للحصول على تعرض مالي
          لسوق النفط، منها العقود الآجلة المتداولة
          في البورصات، وبعض الصناديق الاستثمارية،
          وعقود الفروقات التي توفرها شركات التداول.
        </Paragraph>

        <Paragraph>
          ويركز هذا المقال على تداول النفط عبر
          عقود الفروقات، وهي اتفاقية مالية تتغير
          قيمتها بحسب الفرق بين سعر فتح المركز
          وسعر إغلاقه، مع مراعاة حجم الصفقة والرسوم
          المطبقة.
        </Paragraph>

        <BuySellPanel />

        <SubHeading>
          هل أمتلك النفط عندما أتداوله عبر الفوركس؟
        </SubHeading>

        <Paragraph>
          لا. عند تداول النفط من خلال عقود
          الفروقات، فإنك لا تشتري براميل نفط
          للاستلام الفعلي، وإنما تتعامل مع عقد
          مالي مرتبط بسعر الأصل الأساسي.
        </Paragraph>

        <Paragraph>
          ويمكن أن يحقق العقد ربحاً أو خسارة
          تبعاً لاتجاه الصفقة وحركة السوق وحجم
          التعرض الفعلي والتكاليف.
        </Paragraph>

        <Note title="تداول النفط ليس استثماراً مضمون الأرباح">
          قد تتحرك أسعار النفط بصورة حادة،
          خصوصاً خلال الأخبار واضطرابات الإمدادات.
          ويزيد استخدام الرافعة المالية من حساسية
          الحساب لهذه التحركات، وقد يؤدي إلى خسائر
          كبيرة وإغلاق الصفقات إجبارياً.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="oil-types"
        eyebrow="الأسواق المرجعية"
        title="ما هي أنواع النفط التي يمكن تداولها عبر الإنترنت؟"
      >
        <Paragraph>
          يتوفر لدى العديد من شركات التداول
          نوعان رئيسيان من عقود النفط الخام:
          خام غرب تكساس الوسيط المعروف باسم WTI،
          وخام برنت المعروف باسم Brent.
        </Paragraph>

        <OilTypesPanel />

        <SubHeading>
          لماذا يختلف سعر خام برنت عن النفط الأمريكي؟
        </SubHeading>

        <Paragraph>
          رغم ارتباط الخامين بسوق الطاقة العالمي،
          فإنهما يمثلان مرجعين مختلفين لتسعير النفط.
          ويتأثر الفرق بين أسعارهما بعوامل تشمل
          موقع الإنتاج وتكاليف النقل وجودة الخام
          والمخزون والطلب في الأسواق المختلفة.
        </Paragraph>

        <Paragraph>
          ولذلك قد يرتفع الخامان خلال الفترة نفسها
          بمعدلات مختلفة، كما قد يتسع أو يضيق
          الفرق السعري بينهما بحسب الظروف السوقية.
        </Paragraph>

        <SubHeading>
          هل تختلف طريقة تداول برنت عن WTI؟
        </SubHeading>

        <Paragraph>
          تتشابه الآلية العامة لتداول الخامين عبر
          عقود الفروقات، لكن مواصفات العقد والسبريد
          وساعات التداول ورسوم التمويل ومتطلبات
          الهامش قد تختلف بين الأداتين.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="oil-trading-symbols"
        eyebrow="رموز النفط في المنصات"
        title="ما هو رمز النفط في التداول على MT4 وMT5؟"
      >
        <Paragraph>
          لا يوجد رمز موحد للنفط في جميع منصات
          التداول. فالرمز الذي يظهر للمستخدم يعتمد
          على شركة الوساطة ومزود الأسعار ونوع العقد
          والحساب المستخدم.
        </Paragraph>

        <Paragraph>
          قد يظهر النفط الأمريكي برموز مثل{" "}
          <NumberValue className="font-black text-[#176ac8]">
            USOIL
          </NumberValue>{" "}
          أو{" "}
          <NumberValue className="font-black text-[#176ac8]">
            USOUSD
          </NumberValue>
          ، بينما قد يظهر خام برنت بالرمز{" "}
          <NumberValue className="font-black text-[#176ac8]">
            UKOIL
          </NumberValue>{" "}
          أو{" "}
          <NumberValue className="font-black text-[#176ac8]">
            UKOUSD
          </NumberValue>
          .
        </Paragraph>

        <OilSymbolTable />

        <SubHeading>
          الفرق بين رموز النفط في البورصات ومنصات الفوركس
        </SubHeading>

        <Paragraph>
          يستخدم سوق العقود الآجلة الأمريكي
          NYMEX التابع لمجموعة CME الرمز CL
          لعقد خام غرب تكساس القياسي، بينما
          تستخدم بورصة ICE الرمز B لعقد خام
          برنت المرجعي.
        </Paragraph>

        <Paragraph>
          ولا يعني العثور على رمز مشابه في منصة
          ميتاتريدر أن المتداول يتعامل مباشرة مع
          العقد المتداول في البورصة، فقد يكون
          المنتج المتاح عقد فروقات مرتبطاً به.
        </Paragraph>

        <SubHeading>
          كيفية العثور على النفط في منصة التداول
        </SubHeading>

        <Panel
          title="عرض النفط ومواصفات العقد في ميتاتريدر"
          icon={<Monitor size={22} />}
        >
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                number: "01",
                title: "قائمة الأسعار",
                text: "افتح نافذة Market Watch.",
              },
              {
                number: "02",
                title: "رموز التداول",
                text: "اعرض Symbols وابحث عن النفط أو الطاقة.",
              },
              {
                number: "03",
                title: "اختيار الأداة",
                text: "تحقق من نوع العقد والرمز المرتبط بالخام.",
              },
              {
                number: "04",
                title: "مواصفات العقد",
                text: "افتح Specification لمعرفة الحجم والرسوم والهامش.",
              },
            ].map((item) => (
              <div
                key={item.number}
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-sm font-black text-[#176ac8] sm:h-11 sm:w-11">
                  {item.number}
                </span>

                <div>
                  <div className="text-[12px] font-black text-[#102747] sm:text-sm">
                    {item.title}
                  </div>

                  <div className="mt-1 text-[10px] leading-5 text-slate-600 sm:text-xs">
                    {item.text}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          قد تختلف أسماء القوائم ومكانها حسب
          إصدار المنصة والجهاز. وإذا لم تظهر
          أداة النفط، فقد يكون الرمز مخفياً أو
          غير متاح ضمن الحساب أو الكيان القانوني.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="spot-vs-futures"
        eyebrow="أنواع العقود"
        title="ما الفرق بين تداول النفط الفوري والعقود الآجلة؟"
      >
        <Paragraph>
          توفر بعض شركات التداول عقود فروقات
          على النفط النقدي أو المستمر، بينما توفر
          شركات أخرى عقوداً مرتبطة بأسعار العقود
          الآجلة ذات آجال الاستحقاق المختلفة.
        </Paragraph>

        <Paragraph>
          ويعتبر هذا الفرق مهماً عند الاحتفاظ
          بالصفقات لفترات طويلة، لأن انتهاء العقد
          وترحيله ورسوم تمويله قد يؤثر في نتيجة
          الصفقة النهائية.
        </Paragraph>

        <OilContractComparison />

        <SubHeading>
          ما هو ترحيل عقود النفط Rollover؟
        </SubHeading>

        <Paragraph>
          يشير ترحيل عقد النفط إلى الانتقال من
          عقد آجل يقترب من الاستحقاق إلى عقد
          لاحق، أو تعديل السعر المرجعي للعقد
          المستمر وفق آلية الوسيط.
        </Paragraph>

        <Paragraph>
          وقد يختلف سعر العقد الجديد عن سعر
          العقد السابق نتيجة اختلاف آجال التسليم
          وظروف العرض والطلب والتخزين والتمويل.
        </Paragraph>

        <Paragraph>
          على سبيل المثال، إذا كان سعر العقد
          الحالي 70 دولاراً وسعر العقد التالي
          71 دولاراً، فإن فرق الدولار بين العقدين
          لا يمثل بالضرورة تغيراً فعلياً مماثلاً
          في سعر النفط خلال لحظة الترحيل.
        </Paragraph>

        <Note title="هل يعتبر فرق الترحيل ربحاً أو خسارة تلقائية؟">
          ليست هذه قاعدة عامة. يعتمد الأثر على
          آلية الوسيط ونوع العقد وإجراءات التسوية
          والتعديلات المطبقة. يجب مراجعة سياسة
          الترحيل وتاريخ انتهاء العقد قبل الاحتفاظ
          بصفقة تمتد إلى موعد الاستحقاق.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="how-to-trade-oil"
        eyebrow="آلية التداول"
        title="كيفية تداول النفط عبر منصات التداول خطوة بخطوة"
      >
        <Paragraph>
          تتشابه طريقة تنفيذ صفقة على النفط مع
          آلية تنفيذ الصفقات على العملات والذهب
          والمؤشرات، لكن من المهم فهم مواصفات
          الأداة والتعرض الاسمي للصفقة قبل التنفيذ.
        </Paragraph>

        <Panel
          title="خطوات التعامل مع عقود النفط"
          icon={<Monitor size={22} />}
        >
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {[
              {
                icon: ShieldCheck,
                title: "مراجعة شركة التداول",
                text: "التحقق من الترخيص والكيان القانوني وتوفر عقود النفط.",
              },
              {
                icon: Droplets,
                title: "اختيار نوع النفط",
                text: "تحديد خام برنت أو غرب تكساس ونوع العقد المتاح.",
              },
              {
                icon: BookOpen,
                title: "قراءة مواصفات العقد",
                text: "مراجعة حجم العقد والسبريد والهامش والاستحقاق.",
              },
              {
                icon: Calculator,
                title: "حساب التعرض والمخاطر",
                text: "فهم عدد البراميل الافتراضية وأثر حركة السعر على الحساب.",
              },
              {
                icon: ArrowDownUp,
                title: "نافذة تنفيذ الأمر",
                text: "تحديد حجم الصفقة ونوع الأمر واتجاه الشراء أو البيع.",
              },
              {
                icon: Monitor,
                title: "متابعة المركز المفتوح",
                text: "متابعة نتيجة الصفقة والهامش والتكاليف المطبقة.",
              },
            ].map(
              ({
                icon: Icon,
                title,
                text,
              }) => (
                <div
                  key={title}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-11 sm:w-11">
                    <Icon size={21} />
                  </span>

                  <div>
                    <div className="text-[12px] font-black text-[#102747] sm:text-sm">
                      {title}
                    </div>

                    <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                      {text}
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </Panel>

        <SubHeading>
          ما هي المعلومات التي تظهر في مواصفات عقود النفط؟
        </SubHeading>

        <ContractSpecificationsPanel />

        <Paragraph>
          يعد حجم العقد من أهم المعلومات التي
          يجب فهمها، لأن صفقتين تحملان حجم اللوت
          نفسه لدى شركتين مختلفتين قد لا تمثلان
          التعرض نفسه للسوق.
        </Paragraph>

        <Paragraph>
          كما يمكن استخدام الحساب التجريبي لفهم
          واجهة تنفيذ أوامر النفط وطريقة عرض
          الأسعار والهامش، مع الانتباه إلى أن
          ظروف التنفيذ التجريبي لا تطابق بالضرورة
          ظروف الحساب الحقيقي.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="oil-lot-profit-calculation"
        eyebrow="حسابات تداول النفط"
        title="كيفية حساب اللوت والأرباح والخسائر في تداول النفط"
      >
        <Paragraph>
          يحسب حجم التعرض في عقد النفط بناءً
          على عدد اللوتات وحجم العقد الذي تحدده
          شركة التداول. وفي بعض العقود الشائعة،
          يعادل اللوت القياسي الواحد 1,000 برميل.
        </Paragraph>

        <div className="my-5 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center sm:p-6">
          <div className="text-[12px] font-black text-[#102747] sm:text-sm">
            معادلة حساب عدد البراميل
          </div>

          <div className="mt-2 text-[13px] font-black leading-7 text-[#176ac8] sm:text-lg">
            عدد البراميل = حجم اللوت × حجم العقد
          </div>

          <NumberValue className="mt-2 rounded-lg bg-white px-4 py-2 text-lg font-black text-[#102747] sm:text-2xl">
            0.10 × 1,000 = 100
          </NumberValue>
        </div>

        <OilLotTable />

        <SubHeading>
          كم تساوي النقطة في النفط؟
        </SubHeading>

        <Paragraph>
          تختلف طريقة استخدام مصطلح النقطة Pip
          أو Tick بين منصات التداول، لذلك يجب
          التحقق من قيمة أصغر تغير سعري لكل
          أداة بدلاً من افتراض قيمة ثابتة للنقطة.
        </Paragraph>

        <Paragraph>
          ففي عقد افتراضي يعادل فيه اللوت
          الواحد 1,000 برميل، تؤدي حركة سعرية
          مقدارها 0.01 دولار للبرميل إلى تغير
          نتيجة صفقة اللوت الواحد بمقدار 10 دولارات
          قبل التكاليف.
        </Paragraph>

        <SubHeading>
          كيفية حساب أرباح صفقة النفط
        </SubHeading>

        <Paragraph>
          تحسب النتيجة الإجمالية لصفقة الشراء
          بطرح سعر الدخول من سعر الخروج،
          ثم ضرب الفرق في عدد البراميل التي
          يمثلها العقد.
        </Paragraph>

        <Paragraph>
          أما في صفقة البيع فيعكس اتجاه
          المعادلة، بحيث يطرح سعر الخروج
          من سعر الدخول.
        </Paragraph>

        <OilProfitExample />

        <SubHeading>
          كم تحتاج من المال لفتح صفقة نفط؟
        </SubHeading>

        <Paragraph>
          لا يوجد مبلغ موحد لبدء تداول النفط.
          تختلف متطلبات فتح الصفقات حسب حجم
          العقد والحد الأدنى لحجم الصفقة وسعر
          النفط ونسبة الهامش المطلوبة.
        </Paragraph>

        <OilMarginExample />

        <Paragraph>
          ولا يمثل الهامش المطلوب الحد الأقصى
          للخسارة الممكنة، وإنما المبلغ الذي
          يحجز لدعم المركز المفتوح. وقد تتغير
          قيمة الحساب بصورة كبيرة حتى عندما
          يكون الهامش المطلوب منخفضاً.
        </Paragraph>

        <Paragraph>
          ويمكن الاطلاع على شرح إضافي عبر{" "}
          <InternalLink href={LINKS.lot}>
            دليل حجم اللوت في التداول
          </InternalLink>
          ، ومراجعة{" "}
          <InternalLink href={LINKS.margin}>
            حاسبة الهامش
          </InternalLink>{" "}
          لفهم مبدأ الحساب مع مراعاة مواصفات
          الأداة الفعلية والأصول المدعومة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="oil-trading-costs"
        eyebrow="تكاليف التداول"
        title="ما هي رسوم وتكاليف تداول النفط عبر الإنترنت؟"
      >
        <Paragraph>
          لا تقتصر تكلفة تداول النفط على
          فرق سعر الشراء والبيع، فقد تشمل
          عمولات تنفيذ الصفقات ورسوم التمويل
          الليلي وتكاليف مرتبطة بترحيل العقد
          أو تحويل العملات.
        </Paragraph>

        <TradingCostsPanel />

        <SubHeading>
          كيفية حساب سبريد النفط
        </SubHeading>

        <Paragraph>
          يمثل سبريد النفط الفرق بين سعر
          الشراء Ask وسعر البيع Bid المعروضين
          لدى الوسيط في اللحظة نفسها.
        </Paragraph>

        <Paragraph>
          ولحساب التكلفة التقريبية لهذا الفرق،
          يمكن ضرب السبريد السعري في عدد
          البراميل التي تمثلها الصفقة.
        </Paragraph>

        <OilSpreadExample />

        <Paragraph>
          عند حساب النتيجة باستخدام أسعار
          التنفيذ الفعلية للشراء والبيع، يكون
          أثر السبريد منعكساً بالفعل في فرق
          الأسعار. لذلك لا ينبغي خصمه مرة
          أخرى بصورة تؤدي إلى احتسابه مرتين.
        </Paragraph>

        <Paragraph>
          ويمكن معرفة المزيد حول هذا النوع
          من التكاليف من خلال{" "}
          <InternalLink href={LINKS.spread}>
            شرح السبريد في التداول
          </InternalLink>{" "}
          و{" "}
          <InternalLink href={LINKS.commissions}>
            عمولات التداول وكيفية احتسابها
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          هل توجد رسوم تبييت على صفقات النفط؟
        </SubHeading>

        <Paragraph>
          قد تترتب رسوم تمويل على عقود النفط
          النقدية عند الاحتفاظ بمركز مفتوح بعد
          موعد التسوية اليومية لدى الوسيط.
          وتختلف هذه الرسوم بين صفقات الشراء
          والبيع وأنواع العقود والحسابات.
        </Paragraph>

        <Paragraph>
          أما العقود المرتبطة بالعقود الآجلة
          فقد تتبع آلية مختلفة للتمويل والتسعير
          والاستحقاق. ولا يعني غياب رسوم
          التبييت اليومية غياب جميع تكاليف
          الاحتفاظ أو الترحيل.
        </Paragraph>

        <Paragraph>
          للمزيد من التفاصيل اقرأ{" "}
          <InternalLink href={LINKS.swap}>
            رسوم تبييت صفقات الفوركس وكيفية حسابها
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          هل يمكن تداول النفط بحساب إسلامي؟
        </SubHeading>

        <Paragraph>
          توفر بعض شركات التداول حسابات خالية
          من السواب للمتداولين المؤهلين في
          الدول العربية والإسلامية، وقد تشمل
          هذه الترتيبات بعض عقود السلع والطاقة.
        </Paragraph>

        <Paragraph>
          إلا أن توفر الحساب الإسلامي لا يعني
          تلقائياً إعفاء كل عقود النفط من رسوم
          التمويل أو التكاليف الإدارية، ولذلك
          يجب مراجعة الأدوات المؤهلة وشروط
          الإعفاء لدى الشركة.
        </Paragraph>

        <Paragraph>
          يمكنك الاطلاع على{" "}
          <InternalLink href={LINKS.islamic}>
            حساب التداول الإسلامي – الشروط والرسوم
          </InternalLink>{" "}
          لمعرفة المزيد عن سياسات هذه الحسابات.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="oil-market-hours-drivers"
        eyebrow="تحليل سوق النفط"
        title="مواعيد تداول النفط وأهم العوامل المؤثرة على أسعاره"
      >
        <Paragraph>
          تتوفر العديد من عقود النفط لدى
          شركات التداول خلال معظم ساعات أيام
          العمل العالمية، مع توقفات يومية أو
          فترات إغلاق مرتبطة بالسوق المرجعي
          وسياسة الوسيط.
        </Paragraph>

        <Paragraph>
          وتختلف ساعات النفط عن ساعات
          الفوركس بصورة قد تؤثر في إمكانية
          تنفيذ الصفقات وتعديل الأوامر خلال
          بعض الفترات.
        </Paragraph>

        <SubHeading>
          متى يكون نشاط تداول النفط مرتفعاً؟
        </SubHeading>

        <Panel
          title="فترات وأحداث قد تؤثر على نشاط النفط"
          icon={<Clock3 size={22} />}
          footnote="هذه فترات نشاط اقتصادية مرجعية وليست مواعيد افتتاح وإغلاق موحدة لعقود النفط."
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
            {[
              {
                icon: Globe2,
                title: "الجلسة الأوروبية",
                text: "نشاط أسواق الطاقة الأوروبية والدولية.",
              },
              {
                icon: Landmark,
                title: "الجلسة الأمريكية",
                text: "نشاط السوق الأمريكي وتداول WTI.",
              },
              {
                icon: BarChart3,
                title: "بيانات المخزونات",
                text: "قد ترتفع التقلبات عند صدور البيانات.",
              },
              {
                icon: CalendarDays,
                title: "اجتماعات أوبك+",
                text: "قرارات مرتبطة بتوقعات الإمدادات.",
              },
            ].map(
              ({
                icon: Icon,
                title,
                text,
              }) => (
                <div
                  key={title}
                  className="rounded-xl border border-slate-200 bg-white p-2.5 sm:p-4"
                >
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#176ac8] sm:h-10 sm:w-10">
                      <Icon size={19} />
                    </span>

                    <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                      {title}
                    </div>
                  </div>

                  <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-xs">
                    {text}
                  </div>
                </div>
              )
            )}
          </div>
        </Panel>

        <Paragraph>
          لا تعني زيادة النشاط والسيولة
          بالضرورة انخفاض المخاطر، فقد تتسع
          فروق الأسعار وتزداد احتمالات الانزلاق
          السعري خلال الإعلانات الاقتصادية
          والتحركات المفاجئة.
        </Paragraph>

        <SubHeading>
          ما الذي يحرك أسعار النفط الخام؟
        </SubHeading>

        <Paragraph>
          تتأثر أسعار النفط بتوازن العرض
          والطلب العالميين، إلى جانب الظروف
          الاقتصادية وأسعار العملات والتوقعات
          المرتبطة بالإنتاج والاستهلاك.
        </Paragraph>

        <MarketDriversPanel />

        <Paragraph>
          وقد شرحنا تأثير التغيرات في الإنتاج
          والإمدادات بصورة أكثر تفصيلاً في
          مقال{" "}
          <InternalLink href={LINKS.opec}>
            كيف تؤثر قرارات أوبك على أسعار النفط؟
          </InternalLink>
          .
        </Paragraph>

        <Paragraph>
          كما يمكن متابعة مواعيد البيانات
          الاقتصادية من خلال{" "}
          <InternalLink href={LINKS.calendar}>
            التقويم الاقتصادي
          </InternalLink>
          ، والاطلاع على{" "}
          <InternalLink href={LINKS.marketHours}>
            ساعات تداول الأسواق العالمية
          </InternalLink>
          .
        </Paragraph>

        <div className="my-5 overflow-hidden rounded-2xl bg-gradient-to-l from-[#102747] to-[#24445f] p-4 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#e1b95c] sm:h-14 sm:w-14">
                <TrendingUp size={26} />
              </span>

              <div>
                <div className="text-[15px] font-black text-white sm:text-xl">
                  توقعات أسعار النفط 2027
                </div>

                <div className="mt-1 text-[11px] leading-6 text-white/80 sm:text-[13px]">
                  توقعات البنوك العالمية لأسعار
                  خام برنت وغرب تكساس.
                </div>
              </div>
            </div>

            <Link
              href={LINKS.oilForecast}
              className="flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#e1b95c] px-4 text-[12px] font-black !text-[#102747] !no-underline transition hover:bg-[#f0cf80]"
            >
              اقرأ التقرير
              <ArrowLeft size={17} />
            </Link>
          </div>
        </div>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="oil-trading-brokers"
        eyebrow="مقارنة شركات التداول"
        title="كيف تختار شركة تداول النفط عبر الإنترنت؟"
      >
        <Paragraph>
          تختلف خدمات تداول النفط لدى شركات
          الفوركس والسلع بحسب المنصات المتاحة
          وأنواع العقود ومواصفاتها والتراخيص
          المنظمة للكيان الذي يقدم الخدمة.
        </Paragraph>

        <Paragraph>
          ولا يكفي مقارنة الحد الأدنى للإيداع
          أو الرافعة المالية وحدهما، إذ يجب
          مراعاة تكلفة التداول الإجمالية وحجم
          العقد وسياسات التمويل والترحيل
          والحماية التنظيمية المطبقة.
        </Paragraph>

        <CommodityBrokerCards brokers={brokers} />

        <SubHeading>
          أهم معايير المقارنة بين شركات تداول النفط
        </SubHeading>

        <div className="my-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "توفر خام برنت وغرب تكساس",
            "الحجم القياسي والأدنى للعقد",
            "السبريد وعمولات التنفيذ",
            "رسوم التبييت وسياسة الترحيل",
            "متطلبات الهامش والرافعة",
            "الترخيص والكيان القانوني",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-[#f6f8fb] px-3 py-3 sm:p-4"
            >
              <CheckCircle2
                size={19}
                className="shrink-0 text-emerald-600"
              />

              <span className="text-[11px] font-bold leading-5 text-[#102747] sm:text-[13px]">
                {item}
              </span>
            </div>
          ))}
        </div>

        <Paragraph>
          ويوفر دليل بروكر العرب إمكانية
          مقارنة شركات تداول السلع والاطلاع
          على التقييمات والتراخيص والحسابات
          والمنصات التي توفرها كل شركة.
        </Paragraph>

        <CommoditiesCTA />

        <Paragraph>
          وللمزيد من المعلومات حول الأمان
          والتنظيم، يمكن مراجعة مقال{" "}
          <InternalLink href={LINKS.verifyLicense}>
            كيفية التحقق من ترخيص شركة التداول
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="المخاطر والأسئلة الشائعة"
        title="مخاطر تداول النفط والأسئلة الشائعة"
      >
        <Paragraph>
          قد يتسم سوق النفط بتقلبات مرتفعة
          نتيجة التغيرات المفاجئة في العرض
          والطلب والبيانات الاقتصادية والقرارات
          السياسية المتعلقة بالطاقة.
        </Paragraph>

        <Panel
          title="أبرز مخاطر تداول النفط عبر الإنترنت"
          icon={<AlertTriangle size={22} />}
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
            {[
              {
                title: "تقلبات الأسعار",
                text: "تحركات حادة قد تغير قيمة المركز بسرعة.",
              },
              {
                title: "الرافعة المالية",
                text: "زيادة التعرض مقارنة برأس المال المستخدم.",
              },
              {
                title: "إغلاق الصفقات",
                text: "الإغلاق الإجباري عند تراجع مستوى الهامش.",
              },
              {
                title: "فجوات الأسعار",
                text: "اختلاف السعر بعد توقف التداول أو الأخبار.",
              },
              {
                title: "تكاليف الاحتفاظ",
                text: "تراكم رسوم التمويل عند انطباقها.",
              },
              {
                title: "انتهاء العقود",
                text: "تسوية العقد أو ترحيله وفق شروط الأداة.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-red-100 bg-white p-2.5 sm:p-4"
              >
                <div className="flex items-center gap-2">
                  <AlertTriangle
                    size={17}
                    className="shrink-0 text-red-600"
                  />

                  <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                    {item.title}
                  </div>
                </div>

                <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-xs">
                  {item.text}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          شرحنا بصورة أوسع تأثير الرافعة
          على حجم التعرض والخسارة المحتملة
          في مقال{" "}
          <InternalLink href={LINKS.leverage}>
            مخاطر التداول بالرافعة المالية العالية
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          الأسئلة الشائعة حول تداول النفط
        </SubHeading>

        <FAQItem question="كيف أستطيع تداول النفط عبر الإنترنت؟">
          يمكن الوصول إلى سوق النفط عبر أدوات
          مالية متعددة، منها عقود الفروقات
          التي توفرها بعض شركات التداول.
          ويتطلب التعامل معها فهم نوع العقد
          وحجمه وتكاليفه والمخاطر المرتبطة به.
        </FAQItem>

        <FAQItem question="ما هو رمز النفط في منصة MT5؟">
          يختلف رمز النفط حسب شركة التداول.
          ومن الرموز المستخدمة للنفط الأمريكي
          USOIL وUSOUSD، بينما يستخدم بعض
          الوسطاء UKOIL أو UKOUSD لخام برنت.
        </FAQItem>

        <FAQItem question="كم يساوي اللوت الواحد في تداول النفط؟">
          يعادل اللوت القياسي 1,000 برميل
          في عدد من عقود النفط، لكن هذا الحجم
          ليس موحداً لجميع الشركات والأدوات.
          يجب الرجوع إلى مواصفات العقد لدى
          الوسيط لمعرفة الحجم الفعلي.
        </FAQItem>

        <FAQItem question="كم تساوي حركة دولار واحد في النفط؟">
          تعتمد قيمة الحركة على عدد البراميل
          التي يمثلها المركز. فإذا كان حجم
          التعرض يعادل 100 برميل، فإن تغير
          السعر بمقدار دولار واحد للبرميل
          يغير النتيجة الإجمالية بمقدار
          100 دولار قبل التكاليف.
        </FAQItem>

        <FAQItem question="هل يمكن الربح عند انخفاض أسعار النفط؟">
          تسمح بعض عقود الفروقات بفتح مراكز
          بيع قد تحقق أرباحاً إذا انخفض سعر
          النفط، لكنها تتعرض للخسارة عند
          ارتفاع السعر، مع مراعاة التكاليف
          وسعر التنفيذ الفعلي.
        </FAQItem>

        <FAQItem question="ما الفرق بين USOIL وUKOIL؟">
          يشير USOIL عادة إلى أداة مرتبطة
          بخام غرب تكساس الأمريكي، بينما
          يشير UKOIL عادة إلى أداة مرتبطة
          بخام برنت. تختلف الرموز ومواصفات
          العقود بين الوسطاء.
        </FAQItem>

        <FAQItem question="هل يمكن تداول النفط على مدار 24 ساعة؟">
          تتوفر العديد من عقود النفط خلال
          معظم ساعات أيام العمل العالمية،
          لكن توجد فترات توقف وإغلاق يومية
          وعطلات تختلف حسب السوق والأداة
          وشركة التداول.
        </FAQItem>

        <FAQItem question="هل يمكن تداول النفط بمبلغ 100 دولار؟">
          يعتمد ذلك على الحد الأدنى للإيداع
          وحجم الصفقة الأدنى وسعر النفط
          ومتطلبات الهامش. وقد يكون المبلغ
          كافياً لتلبية هامش بعض العقود،
          دون أن يعني ذلك أنه كاف لتحمل
          مخاطر الصفقة أو الخسائر المحتملة.
        </FAQItem>

        <FAQItem question="هل تداول النفط عبر عقود الفروقات يعني شراء النفط فعلياً؟">
          لا. لا تمنح عقود الفروقات على النفط
          ملكية البراميل الفعلية، بل ترتبط
          نتيجتها المالية بتحركات سعر الأصل
          وحجم التعرض وتكاليف التداول.
        </FAQItem>

        <FAQItem question="هل توجد رسوم تبييت على تداول النفط؟">
          قد توجد رسوم تمويل يومية لبعض عقود
          النفط النقدية، بينما قد تستخدم
          العقود المرتبطة بالآجلة هياكل مختلفة.
          يعتمد ذلك على نوع العقد وشروط
          الحساب والوسيط.
        </FAQItem>

        <FAQItem question="هل يمكن أن تصبح أسعار النفط سالبة؟">
          حدثت أسعار سالبة بالفعل في عقود
          آجلة محددة للنفط الأمريكي خلال
          ظروف استثنائية عام 2020. ويعتمد
          تعامل عقود الفروقات مع هذه الحالات
          على الأصل المرجعي وآلية التسعير
          وشروط الوسيط.
        </FAQItem>

        <SubHeading>
          الخلاصة
        </SubHeading>

        <Paragraph>
          يتيح تداول النفط عبر الإنترنت
          التعامل مع تحركات أسعار خام برنت
          وغرب تكساس من خلال أدوات مالية
          متعددة، من بينها عقود الفروقات.
        </Paragraph>

        <Paragraph>
          ويعتمد فهم تكلفة الصفقة ونتيجتها
          المحتملة على معرفة حجم العقد وعدد
          البراميل التي يمثلها اللوت وقيمة
          حركة السعر ومتطلبات الهامش والرسوم.
        </Paragraph>

        <Paragraph>
          كما أن متابعة أخبار الإمدادات
          والمخزونات والطلب العالمي وقرارات
          أوبك تساعد على فهم طبيعة تحركات
          سوق النفط، دون أن تضمن التنبؤ باتجاه
          الأسعار أو تحقيق الأرباح.
        </Paragraph>

        <RelatedArticles />

        <SourcesPanel />

        <div className="my-5 rounded-xl border border-slate-200 bg-[#f6f8fb] p-3 sm:p-5">
          <div className="flex items-start gap-3">
            <Info
              size={20}
              className="mt-0.5 shrink-0 text-[#176ac8]"
            />

            <div>
              <div className="text-[12px] font-black text-[#102747] sm:text-sm">
                تنويه بالمخاطر ومواصفات العقود
              </div>

              <div className="mt-1 text-[10px] leading-6 text-slate-600 sm:text-[12px]">
                يقدم بروكر العرب محتوى
                تعليمياً ومقارنات لشركات
                التداول، ولا يقدم توصيات
                بشراء النفط أو بيعه. جميع
                الأمثلة السعرية والحسابية
                الواردة لأغراض التوضيح،
                وتختلف مواصفات العقود والرسوم
                والرافعة المالية بين الشركات
                والحسابات والكيانات القانونية.
                ينطوي تداول عقود الفروقات على
                مخاطر مرتفعة.
              </div>
            </div>
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}