import type { ReactNode } from "react";
import Link from "next/link";

import {
  Droplets,
  Globe2,
  TrendingUp,
  TrendingDown,
  ArrowRight,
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

const CATEGORY = "Trading Guides";

const CATEGORY_HREF =
  "/en/articles/category/trading-guides";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "How to Trade Oil Online",

  seoTitle: "Oil Trading: Symbols, Costs & Lot Sizes",

  shortTitle: "How to Trade Oil",

  description:
    "Learn how to trade crude oil online, understand WTI and Brent trading symbols, calculate oil lot sizes and profits, compare trading costs and explore commodity brokers.",

  subcategory: "Trading Guides",

  author: "Broker Alarab Editorial Team",

  published: "2026-12-21",

  modified: "2026-12-21",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  commodityBrokers:
    "/en/best-brokers/commodities",

  oilForecast:
    "/en/articles/oil-price-forecast-2027",

  opec:
    "/en/articles/how-opec-decisions-affect-oil-prices",

  swap:
    "/en/articles/forex-swap-fees-calculation",

  leverage:
    "/en/articles/high-leverage-trading-risks",

  balance:
    "/en/articles/forex-balance-vs-free-margin",

  commissions:
    "/en/articles/trading-commissions",

  spread:
    "/en/learn-trading/spread",

  lot:
    "/en/learn-trading/lot",

  margin:
    "/en/tools/margin-calculator",

  profit:
    "/en/tools/profit-calculator",

  lotCalculator:
    "/en/tools/lot-size-calculator",

  calendar:
    "/en/tools/economic-calendar",

  marketHours:
    "/en/tools/market-hours",

  verifyLicense:
    "/en/articles/how-to-verify-forex-broker-license",

  chooseBroker:
    "/en/articles/how-to-choose-forex-broker",
};

/* =========================================================
   SOURCES
========================================================= */

const SOURCES = [
  {
    title: "Exness – Commodity and Energy Specifications",
    url: "https://get.exness.help/hc/en-us/articles/17854173039388-Commodities",
  },
  {
    title: "Equiti – Commodity Contract Specifications",
    url: "https://www.equiti.com/sc-en/products/commodities/",
  },
  {
    title: "Ultima Markets – Product Specification Guide",
    url: "https://www.ultimamarkets.com/pdf/Product_Guide_STP_SP.pdf?v=17",
  },
  {
    title: "CME Group – WTI Crude Oil Futures",
    url: "https://www.cmegroup.com/education/courses/introduction-to-crude-oil/product-overview/wti-overview",
  },
  {
    title: "ICE – Brent Crude Oil Futures",
    url: "https://www.ice.com/products/219/Brent-Crude-Oil-Futures",
  },
];

/* =========================================================
   SEO
========================================================= */

const ARTICLE_SEO: ArticleSEOConfig = {
  language: "en",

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
    "Online crude oil trading featuring WTI and Brent crude oil, energy markets and oil CFD trading platforms",

  imageWidth: 1774,

  imageHeight: 887,

  hasTranslation: true,

  tags: [
    "Oil Trading",
    "Crude Oil",
    "WTI",
    "Brent Crude",
    "Commodity Trading",
    "Oil CFDs",
    "USOIL",
    "UKOIL",
  ],

  keywords: [
    "how to trade oil online",
    "oil trading for beginners",
    "how to trade crude oil",
    "crude oil trading",
    "oil CFD trading",
    "WTI oil trading",
    "Brent oil trading",
    "oil trading symbols",
    "oil symbol in MT5",
    "USOIL symbol",
    "UKOIL symbol",
    "oil trading lot size",
    "how to calculate oil trading profit",
    "oil trading spread",
    "oil trading costs",
    "oil trading margin",
    "oil trading brokers",
    "crude oil trading platforms",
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
    label: "How Does Oil Trading Work?",
  },
  {
    id: "oil-types",
    label: "Types of Crude Oil",
  },
  {
    id: "oil-trading-symbols",
    label: "Oil Trading Symbols",
  },
  {
    id: "spot-vs-futures",
    label: "Spot Oil vs Oil Futures",
  },
  {
    id: "how-to-trade-oil",
    label: "How to Trade Oil Online",
  },
  {
    id: "oil-lot-profit-calculation",
    label: "Oil Lot Size and Profit Calculation",
  },
  {
    id: "oil-trading-costs",
    label: "Oil Trading Costs and Fees",
  },
  {
    id: "oil-market-hours-drivers",
    label: "Trading Hours and Market Drivers",
  },
  {
    id: "oil-trading-brokers",
    label: "Oil and Commodity Trading Brokers",
  },
  {
    id: "faq",
    label: "Trading Risks and FAQs",
  },
];

/* =========================================================
   DYNAMIC COMMODITY BROKER RANKING

   Same commodity eligibility and ranking methodology
   used by the Arabic commodity broker directory.
   No hardcoded featured broker list.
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
    broker?.name_en ||
    broker?.name ||
    broker?.title ||
    broker?.broker_name ||
    broker?.slug ||
    `Broker ${broker?.id}`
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
    <div
      dir="ltr"
      className="my-5 overflow-hidden rounded-xl border border-slate-200 bg-[#f4f7fa] sm:my-7 sm:rounded-2xl"
    >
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

      <div className="my-1 text-[21px] font-black leading-tight sm:my-2 sm:text-3xl">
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
      alt={`${name} flag`}
      loading="lazy"
      className="!m-0 !h-[22px] !w-[32px] shrink-0 rounded-[3px] object-cover shadow-sm ring-1 ring-black/5 sm:!h-[27px] sm:!w-[40px]"
    />
  );
}

/* =========================================================
   TYPES OF CRUDE OIL
========================================================= */

function OilTypesPanel() {
  const products = [
    {
      flag: "us",
      country: "United States",
      title: "WTI Crude Oil",
      name: "West Texas Intermediate",
      symbol: "WTI",
      examples: "USOIL / USOUSD",
      reference: "US Oil Benchmark",
      description:
        "A major American crude oil benchmark influenced by US production, inventories and domestic and global energy demand.",
      tone:
        "border-blue-100 bg-[#edf4fc]",
    },
    {
      flag: "gb",
      country: "United Kingdom",
      title: "Brent Crude Oil",
      name: "Brent Crude",
      symbol: "Brent",
      examples: "UKOIL / UKOUSD",
      reference: "International Benchmark",
      description:
        "A North Sea-linked crude oil benchmark widely used as a pricing reference across international petroleum markets.",
      tone:
        "border-amber-100 bg-[#fffbec]",
    },
  ];

  return (
    <Panel
      title="Main Types of Crude Oil Available for Trading"
      icon={<Droplets size={22} />}
      footnote="The symbols shown are common examples and may differ between brokers, trading platforms and contract types."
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
   VERIFIED OIL TRADING SYMBOLS
========================================================= */

const OIL_SYMBOLS = [
  {
    company: "Exness",
    wti: "USOIL",
    brent: "UKOIL",
    type: "Oil CFDs",
  },
  {
    company: "Equiti",
    wti: "USOILxx",
    brent: "UKOILxx",
    type: "Futures-linked CFDs",
  },
  {
    company: "Ultima Markets",
    wti: "USOUSD",
    brent: "UKOUSD",
    type: "Cash CFDs",
  },
];

function OilSymbolTable() {
  return (
    <Panel
      title="Examples of Crude Oil Symbols Used by Brokers"
      icon={<Monitor size={22} />}
      footnote="Examples are based on published broker specifications. The xx suffix used by Equiti represents the relevant contract designation rather than a universal, literal trading symbol. Availability varies by account and legal entity."
    >
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="w-full table-fixed border-collapse text-left">
          <thead className="bg-[#e8f0f9] text-[#102747]">
            <tr>
              <th className="w-[34%] px-2 py-3 text-[10px] font-black sm:w-[28%] sm:px-4 sm:text-[13px]">
                Broker
              </th>

              <th className="w-[33%] px-1 py-3 text-center text-[10px] font-black sm:w-[25%] sm:text-[13px]">
                WTI Oil
              </th>

              <th className="w-[33%] px-1 py-3 text-center text-[10px] font-black sm:w-[25%] sm:text-[13px]">
                Brent Oil
              </th>

              <th className="hidden px-2 py-3 text-center text-[13px] font-black sm:table-cell">
                Contract Type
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
      label: "Contract duration",
      cash: "Generally no fixed expiry",
      futures: "Linked to a dated futures contract",
    },
    {
      label: "Pricing",
      cash: "Broker cash or continuous price",
      futures: "Specific underlying futures price",
    },
    {
      label: "Overnight fees",
      cash: "Daily financing may apply",
      futures: "Depends on contract structure",
    },
    {
      label: "Rollover",
      cash: "Price adjustments may apply",
      futures: "Expiry or rollover under broker terms",
    },
    {
      label: "Physical ownership",
      cash: "No",
      futures: "No when traded as a CFD",
    },
  ];

  return (
    <Panel
      title="Cash Oil CFDs vs Futures-Linked Oil CFDs"
      icon={<Layers3 size={22} />}
      footnote="This comparison describes common CFD structures. Financing, settlement and rollover arrangements vary between brokers."
    >
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="w-full table-fixed border-collapse">
          <thead className="bg-[#e8f0f9] text-[#102747]">
            <tr>
              <th className="w-[27%] px-2 py-3 text-left text-[10px] font-black sm:px-4 sm:text-[13px]">
                Feature
              </th>

              <th className="w-[36.5%] px-2 py-3 text-center text-[10px] font-black sm:text-[13px]">
                Cash Oil

                <div className="mt-1 text-[9px] font-normal text-slate-500 sm:text-[11px]">
                  Cash / Spot CFD
                </div>
              </th>

              <th className="w-[36.5%] px-2 py-3 text-center text-[10px] font-black sm:text-[13px]">
                Futures Oil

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
                <td className="px-2 py-3 text-left text-[10px] font-black leading-5 text-[#102747] sm:px-4 sm:py-4 sm:text-[13px]">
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
      title="How Buying and Selling Oil Works"
      icon={<ArrowDownUp size={22} />}
      footnote="Hypothetical example using an entry price of $70 per barrel before trading costs."
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-2.5 sm:p-5">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-emerald-700 sm:h-11 sm:w-11">
              <TrendingUp size={22} />
            </span>

            <div>
              <div className="text-[13px] font-black text-emerald-800 sm:text-base">
                Buying Oil
              </div>

              <div className="text-[10px] font-bold text-emerald-700 sm:text-xs">
                Buy / Long
              </div>
            </div>
          </div>

          <div className="mt-3 rounded-lg bg-white p-2 text-center sm:p-4">
            <div className="text-[10px] text-slate-500">
              Entry Price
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
                Profit
              </div>
            </div>

            <div className="rounded-md bg-white/90 p-2 text-center">
              <NumberValue className="text-sm font-black text-red-700 sm:text-lg">
                $68
              </NumberValue>

              <div className="text-[10px] font-bold text-red-700">
                Loss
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
                Selling Oil
              </div>

              <div className="text-[10px] font-bold text-red-700 sm:text-xs">
                Sell / Short
              </div>
            </div>
          </div>

          <div className="mt-3 rounded-lg bg-white p-2 text-center sm:p-4">
            <div className="text-[10px] text-slate-500">
              Entry Price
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
                Profit
              </div>
            </div>

            <div className="rounded-md bg-white/90 p-2 text-center">
              <NumberValue className="text-sm font-black text-red-700 sm:text-lg">
                $72
              </NumberValue>

              <div className="text-[10px] font-bold text-red-700">
                Loss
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
      label: "Trading Symbol",
      value: "USOIL",
    },
    {
      label: "Standard Contract Size",
      value: "1,000 BBL",
    },
    {
      label: "Position Size",
      value: "0.10 Lot",
    },
    {
      label: "Equivalent Exposure",
      value: "100 BBL",
    },
    {
      label: "Value of a $0.01 Move",
      value: "$1",
    },
    {
      label: "Value of a $1 Move",
      value: "$100",
    },
  ];

  return (
    <Panel
      title="Example of Oil CFD Contract Specifications"
      icon={<Fuel size={22} />}
      footnote="Illustrative example assuming 1,000 barrels per standard lot. Actual contract specifications vary by broker and financial instrument."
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
      title="Oil Lot Size and Price Movement Value"
      icon={<Calculator size={22} />}
      footnote="Illustrative calculations assuming 1,000 barrels per standard lot. Values represent potential gross gains or losses from the stated price movement before trading costs."
    >
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="w-full table-fixed border-collapse">
          <thead className="bg-[#e8f0f9] text-[#102747]">
            <tr>
              {[
                "Lot Size",
                "Barrels",
                "$0.01 Move",
                "$1 Move",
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
      title="Oil Trading Profit and Loss Calculation Example"
      icon={<Calculator size={22} />}
      footnote="Hypothetical example based on a contract size of 1,000 barrels per standard lot. Spreads, commissions, financing and currency conversion costs are excluded."
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        <StatCard
          label="Entry Price"
          value="$70"
        />

        <StatCard
          label="Position Size"
          value="0.10"
          description="Lot"
        />

        <StatCard
          label="Equivalent Exposure"
          value="100"
          description="Barrels"
        />

        <StatCard
          label="Notional Value"
          value="$7,000"
          color="gold"
        />
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:gap-3">
        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-center sm:p-5">
          <div className="flex items-center justify-center gap-2 text-[12px] font-black text-emerald-800 sm:text-sm">
            <TrendingUp size={20} />

            Price Increase
          </div>

          <NumberValue className="mt-2 text-lg font-black text-[#102747] sm:text-2xl">
            $70 → $72
          </NumberValue>

          <div className="mt-2 rounded-lg bg-white py-3">
            <div className="text-[10px] text-slate-500 sm:text-xs">
              Gross Profit on Long Position
            </div>

            <NumberValue className="mt-1 text-2xl font-black text-emerald-700 sm:text-3xl">
              +$200
            </NumberValue>
          </div>

          <NumberValue className="mt-2 text-[10px] font-bold text-emerald-800 sm:text-sm">
            (72 - 70) × 100 = 200
          </NumberValue>
        </div>

        <div className="rounded-xl border border-red-100 bg-red-50 p-3 text-center sm:p-5">
          <div className="flex items-center justify-center gap-2 text-[12px] font-black text-red-800 sm:text-sm">
            <TrendingDown size={20} />

            Price Decrease
          </div>

          <NumberValue className="mt-2 text-lg font-black text-[#102747] sm:text-2xl">
            $70 → $68
          </NumberValue>

          <div className="mt-2 rounded-lg bg-white py-3">
            <div className="text-[10px] text-slate-500 sm:text-xs">
              Gross Loss on Long Position
            </div>

            <NumberValue className="mt-1 text-2xl font-black text-red-700 sm:text-3xl">
              -$200
            </NumberValue>
          </div>

          <NumberValue className="mt-2 text-[10px] font-bold text-red-800 sm:text-sm">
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
      title="How to Calculate Required Margin for Oil Trading"
      icon={<Wallet size={22} />}
      footnote="The margin percentage is hypothetical and does not represent an offer from a specific broker. Actual margin requirements may vary by instrument, legal entity and market conditions."
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        <StatCard
          label="Price per Barrel"
          value="$70"
        />

        <StatCard
          label="Equivalent Barrels"
          value="100"
        />

        <StatCard
          label="Notional Value"
          value="$7,000"
          color="gold"
        />

        <StatCard
          label="Required Margin at 10%"
          value="$700"
          color="green"
        />
      </div>

      <div className="mt-3 rounded-xl border border-blue-100 bg-white p-3 text-center sm:p-4">
        <div className="text-[11px] font-black text-slate-600 sm:text-[13px]">
          Notional Value × Margin Requirement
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
    title: "Spread",
    description:
      "The difference between the quoted bid and ask prices for an oil contract.",
  },
  {
    icon: CircleDollarSign,
    title: "Commission",
    description:
      "A separate charge that may apply when opening or closing a position.",
  },
  {
    icon: Clock3,
    title: "Overnight Financing",
    description:
      "Financing charges or adjustments that may apply to open positions.",
  },
  {
    icon: CalendarDays,
    title: "Contract Rollover",
    description:
      "Settlement or price adjustments associated with changing contract maturities.",
  },
  {
    icon: Globe2,
    title: "Currency Conversion",
    description:
      "Potential conversion costs when the settlement and account currencies differ.",
  },
  {
    icon: TrendingDown,
    title: "Slippage",
    description:
      "The difference between an expected execution price and the actual filled price.",
  },
];

function TradingCostsPanel() {
  return (
    <Panel
      title="Main Costs Associated With Crude Oil Trading"
      icon={<Wallet size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
        {TRADING_COSTS.map(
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
   OIL SPREAD CALCULATION
========================================================= */

function OilSpreadExample() {
  return (
    <Panel
      title="How to Calculate the Cost of an Oil Spread"
      icon={<ArrowDownUp size={22} />}
      footnote="Hypothetical prices and commissions for illustration. They do not represent current trading conditions at a particular broker."
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        <StatCard
          label="Bid Price"
          value="69.95"
          color="red"
        />

        <StatCard
          label="Ask Price"
          value="70.00"
          color="green"
        />

        <StatCard
          label="Price Spread"
          value="$0.05"
        />

        <StatCard
          label="Position Exposure"
          value="100"
          description="Barrels"
        />
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
        <StatCard
          label="Spread Cost"
          value="$5"
        />

        <StatCard
          label="Illustrative Round-Turn Commission"
          value="$4"
          color="gold"
        />

        <div className="col-span-2 sm:col-span-1">
          <StatCard
            label="Total Estimated Cost"
            value="$9"
            description="Before financing and other charges"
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
    title: "OPEC+ Decisions",
    description:
      "Production targets and changes in actual global oil supply.",
  },
  {
    icon: BarChart3,
    title: "Oil Inventories",
    description:
      "US crude oil stockpiles, production and consumption data.",
  },
  {
    icon: Landmark,
    title: "Economic Growth",
    description:
      "Changes in global industrial activity and energy demand.",
  },
  {
    icon: CircleDollarSign,
    title: "US Dollar",
    description:
      "Exchange rate movements and broader financial conditions.",
  },
  {
    icon: ShieldCheck,
    title: "Geopolitical Risk",
    description:
      "Potential disruptions to oil production and transportation.",
  },
  {
    icon: Fuel,
    title: "Global Production",
    description:
      "Developments in oil output and available production capacity.",
  },
];

function MarketDriversPanel() {
  return (
    <Panel
      title="Main Factors That Influence Crude Oil Prices"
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
    <div
      dir="ltr"
      className="my-6 overflow-hidden rounded-2xl border border-slate-200 bg-[#f4f7fa]"
    >
      <div className="bg-gradient-to-r from-[#102747] to-[#24445f] px-4 py-4 sm:px-6 sm:py-6">
        <div className="flex items-center gap-2.5">
          <Droplets
            size={24}
            className="shrink-0 text-[#e1b95c]"
          />

          <h3 className="!m-0 text-[15px] font-black !text-white sm:text-xl">
            Featured Commodity Trading Brokers
          </h3>
        </div>

        <div className="mt-2 text-[10px] leading-5 text-white/80 sm:text-[12px] sm:leading-6">
          Leading listings based on Broker Alarab's
          commodity broker ranking methodology.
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
                    alt={`${broker.name} logo`}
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
                Explore broker regulation, available
                accounts, commodity instruments and
                trading conditions.
              </div>

              <div className="mt-auto space-y-1.5 pt-2 sm:space-y-2 sm:pt-4">
                {accountUrl && (
                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="sponsored nofollow noopener noreferrer"
                    className="flex min-h-[34px] items-center justify-center rounded-md bg-[#176ac8] px-1 text-center text-[9px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:min-h-[43px] sm:rounded-lg sm:px-3 sm:text-[12px]"
                  >
                    Open Account
                  </a>
                )}

                {broker.slug && (
                  <Link
                    href={`/en/brokers/${broker.slug}`}
                    className="flex min-h-[34px] items-center justify-center rounded-md border border-[#176ac8] bg-white px-1 text-center text-[9px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:min-h-[43px] sm:rounded-lg sm:px-3 sm:text-[12px]"
                  >
                    Broker Review
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-slate-200 px-3 py-2.5 text-[9px] leading-5 text-slate-500 sm:px-5 sm:py-3 sm:text-[11px]">
        Broker listings are dynamically selected using
        Broker Alarab's commodity ranking methodology.
        A commodity ranking does not establish that
        every oil contract is available through every
        broker or legal entity. Broker Alarab may
        receive compensation through affiliate links.
        CFD trading involves a high risk of financial
        loss.
      </div>
    </div>
  );
}

/* =========================================================
   COMMODITY BROKERS CTA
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
            Compare Commodity Trading Brokers
          </div>

          <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-xs">
            Ratings, regulation, trading platforms,
            account types and costs.
          </div>
        </div>
      </div>

      <Link
        href={LINKS.commodityBrokers}
        className="flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-4 text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
      >
        Best Commodity Brokers
        <ArrowRight size={17} />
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
    title: "Oil Price Forecast 2027",
    icon: TrendingUp,
  },
  {
    href: LINKS.opec,
    title: "How OPEC Decisions Affect Oil Prices",
    icon: Globe2,
  },
  {
    href: LINKS.swap,
    title: "Forex Swap Fees Explained",
    icon: Clock3,
  },
  {
    href: LINKS.leverage,
    title: "Risks of High-Leverage Trading",
    icon: ShieldCheck,
  },
  {
    href: LINKS.margin,
    title: "Margin Calculator",
    icon: Calculator,
  },
  {
    href: LINKS.profit,
    title: "Profit and Loss Calculator",
    icon: Calculator,
  },
];

function RelatedArticles() {
  return (
    <Panel
      title="Related Oil Market Research and Trading Tools"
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

              <ArrowRight
                size={15}
                className="shrink-0 text-[#176ac8] transition group-hover:translate-x-1"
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
      title="Oil Contract Specification References"
      icon={<BookOpen size={21} />}
      footnote="These references support the contract symbols, sizes and structures discussed in this article. The actual instrument specifications within a trading account remain the direct reference for applicable trading conditions."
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
      language="en"
      slug={SLUG}
      title={ARTICLE.title}
      description={ARTICLE.description}
      category={CATEGORY}
      categoryHref={CATEGORY_HREF}
      subcategory={ARTICLE.subcategory}
      articleType="Commodity Trading Guide"
      breadcrumbTitle={ARTICLE.shortTitle}
      author={ARTICLE.author}
      published={ARTICLE.published}
      modified={ARTICLE.modified}
      heroImage={HERO_IMAGE}
      heroImageAlt={
        ARTICLE_SEO.imageAlt ||
        ARTICLE.title
      }
      heroImageCaption="Oil CFDs provide exposure to changes in WTI and Brent crude oil prices without physical ownership of petroleum."
      contents={contents}
      structuredData={
        <ArticleStructuredData
          config={ARTICLE_SEO}
        />
      }
      introduction={
        <>
          <Paragraph>
            Online oil trading gives market
            participants access to crude oil
            price movements through electronic
            trading platforms without requiring
            them to purchase, transport or
            store physical barrels.
          </Paragraph>

          <Paragraph>
            One of the common methods offered
            by forex and commodity brokers is
            trading oil through{" "}
            <Strong>
              Contracts for Difference (CFDs)
            </Strong>
            , which can provide long or short
            exposure to West Texas Intermediate
            (WTI) and Brent crude oil prices.
          </Paragraph>

          <Paragraph>
            However, trading oil differs from
            trading currency pairs in several
            important ways, including contract
            size, the value of price movements,
            overnight financing and contract
            rollover arrangements.
          </Paragraph>

          <Paragraph>
            This Broker Alarab guide explains
            how to trade crude oil online,
            identify oil trading symbols,
            calculate position values, estimate
            profits and losses, understand
            trading fees and compare commodity
            brokerage services.
          </Paragraph>

          <div className="my-5 rounded-2xl border border-slate-200 bg-[#f4f7fa] p-2.5 sm:p-4">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
              <StatCard
                label="US Crude Oil"
                value="WTI"
                description="West Texas Intermediate"
              />

              <StatCard
                label="International Benchmark"
                value="Brent"
                description="Brent Crude Oil"
                color="gold"
              />

              <StatCard
                label="Trading Instrument"
                value="CFD"
                description="No physical ownership"
              />

              <StatCard
                label="Common Contract Size"
                value="1,000"
                description="Barrels per standard lot"
                color="green"
              />
            </div>

            <div className="mt-2 text-center text-[9px] leading-5 text-slate-500 sm:mt-3 sm:text-[11px]">
              Trading symbols, contract sizes
              and specifications vary by broker
              and financial instrument.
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
        eyebrow="Crude Oil Trading Basics"
        title="What Is Oil Trading and How Does It Work?"
      >
        <Paragraph>
          Online oil trading involves financial
          instruments linked to the price of
          crude oil. These instruments allow
          market participants to gain exposure
          to price movements or manage energy
          market risks.
        </Paragraph>

        <Paragraph>
          There are several ways to obtain oil
          price exposure, including exchange-
          traded futures, certain investment
          funds and contracts for difference
          offered by online trading brokers.
        </Paragraph>

        <Paragraph>
          This article focuses primarily on
          oil CFDs. The value of a CFD position
          changes according to the difference
          between its opening and closing prices,
          the size of the position and applicable
          trading costs.
        </Paragraph>

        <BuySellPanel />

        <SubHeading>
          Do You Own Physical Oil When Trading Oil CFDs?
        </SubHeading>

        <Paragraph>
          No. A retail oil CFD generally provides
          financial exposure to changes in an
          underlying oil price rather than
          ownership of physical petroleum.
        </Paragraph>

        <Paragraph>
          An oil position may generate a profit
          or loss depending on its direction,
          the size of the price movement, actual
          execution prices and associated costs.
        </Paragraph>

        <Note title="Oil trading involves significant financial risk">
          Crude oil prices can move sharply during
          economic announcements, geopolitical events
          and supply disruptions. Leverage increases
          market exposure relative to deposited
          capital and can result in substantial losses
          or forced position closures.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="oil-types"
        eyebrow="Crude Oil Benchmarks"
        title="What Types of Crude Oil Can You Trade Online?"
      >
        <Paragraph>
          Most online oil trading guides focus
          on two major crude oil benchmarks:
          West Texas Intermediate, commonly
          known as WTI, and Brent crude oil.
        </Paragraph>

        <OilTypesPanel />

        <SubHeading>
          Why Do Brent and WTI Trade at Different Prices?
        </SubHeading>

        <Paragraph>
          Brent and WTI are different reference
          grades within the global petroleum
          market. Their price difference reflects
          factors such as production locations,
          crude quality, transportation costs,
          inventories and regional demand.
        </Paragraph>

        <Paragraph>
          The two benchmarks frequently respond
          to similar global developments, but
          their price movements are not always
          identical. The Brent-WTI spread can
          widen or narrow as market conditions
          change.
        </Paragraph>

        <SubHeading>
          Is Trading Brent Different From Trading WTI?
        </SubHeading>

        <Paragraph>
          The general mechanics of trading
          Brent and WTI through CFDs are similar.
          However, contract sizes, spreads,
          financing charges, margin requirements
          and market hours can differ between
          the instruments and between brokerage
          providers.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="oil-trading-symbols"
        eyebrow="Trading Platform Symbols"
        title="What Is the Oil Trading Symbol in MT4 and MT5?"
      >
        <Paragraph>
          There is no universal oil trading
          symbol across MetaTrader brokers.
          The instrument name depends on the
          brokerage provider, pricing source,
          account type and contract structure.
        </Paragraph>

        <Paragraph>
          WTI crude oil may appear as{" "}
          <NumberValue className="font-black text-[#176ac8]">
            USOIL
          </NumberValue>{" "}
          or{" "}
          <NumberValue className="font-black text-[#176ac8]">
            USOUSD
          </NumberValue>
          , while Brent crude oil may appear
          as{" "}
          <NumberValue className="font-black text-[#176ac8]">
            UKOIL
          </NumberValue>{" "}
          or{" "}
          <NumberValue className="font-black text-[#176ac8]">
            UKOUSD
          </NumberValue>
          .
        </Paragraph>

        <OilSymbolTable />

        <SubHeading>
          Oil Futures Symbols vs Retail Oil CFD Symbols
        </SubHeading>

        <Paragraph>
          The standard WTI crude oil futures
          contract traded through NYMEX, part
          of CME Group, uses the symbol CL.
          ICE uses the contract symbol B for
          its benchmark Brent crude oil futures.
        </Paragraph>

        <Paragraph>
          A similar instrument name in an MT4
          or MT5 trading account does not mean
          that the retail trader is directly
          trading the exchange-listed futures
          contract. The product may instead be
          an OTC CFD referencing that market.
        </Paragraph>

        <SubHeading>
          How to Find Crude Oil in MetaTrader
        </SubHeading>

        <Panel
          title="Finding Oil Symbols and Contract Specifications"
          icon={<Monitor size={22} />}
        >
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                number: "01",
                title: "Market Watch",
                text: "Open the Market Watch window.",
              },
              {
                number: "02",
                title: "Symbols",
                text: "Open Symbols and search for oil or energy instruments.",
              },
              {
                number: "03",
                title: "Select Instrument",
                text: "Identify the crude oil benchmark and contract type.",
              },
              {
                number: "04",
                title: "Specifications",
                text: "Review contract size, margin and trading conditions.",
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
          Menu names and navigation can differ
          between desktop, mobile and web
          platforms. If an oil instrument is
          not visible, it may be hidden or
          unavailable through the particular
          account or regulated brokerage entity.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="spot-vs-futures"
        eyebrow="Oil Contract Structures"
        title="What Is the Difference Between Spot Oil and Oil Futures?"
      >
        <Paragraph>
          Online brokers may offer cash or
          continuous oil CFDs, futures-linked
          oil CFDs, or more than one type of
          energy instrument within the same
          trading platform.
        </Paragraph>

        <Paragraph>
          Understanding the contract structure
          is especially important when positions
          remain open for longer periods because
          financing costs, expiry dates and
          rollover arrangements can affect the
          final trading result.
        </Paragraph>

        <OilContractComparison />

        <SubHeading>
          What Is an Oil Contract Rollover?
        </SubHeading>

        <Paragraph>
          A rollover generally involves moving
          from an underlying futures contract
          approaching expiry to a later contract,
          or updating the price reference used
          for a continuous oil CFD.
        </Paragraph>

        <Paragraph>
          The next futures contract may be priced
          higher or lower than the existing one
          due to differences in expected supply,
          demand, storage costs and financing
          conditions.
        </Paragraph>

        <Paragraph>
          For example, if the current contract
          trades at $70 and the next contract
          trades at $71, the one-dollar difference
          between them does not necessarily
          represent an equivalent instantaneous
          rise in the market price of crude oil.
        </Paragraph>

        <Note title="Does an oil rollover automatically create a profit or loss?">
          Not necessarily. The effect depends on
          the type of CFD, the broker's rollover
          policy and whether adjustments, settlement
          or position closures apply. Contract
          expiry dates and rollover arrangements
          should be checked independently.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="how-to-trade-oil"
        eyebrow="Trading Platform Mechanics"
        title="How to Trade Oil Online Step by Step"
      >
        <Paragraph>
          Opening an oil CFD position involves
          many of the same platform functions
          used for trading forex, precious metals
          and stock market indices.
        </Paragraph>

        <Paragraph>
          However, the notional exposure and
          margin requirements of an oil contract
          may differ considerably from those of
          a currency pair or another commodity.
        </Paragraph>

        <Panel
          title="The Main Steps Involved in Oil CFD Trading"
          icon={<Monitor size={22} />}
        >
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {[
              {
                icon: ShieldCheck,
                title: "Review the Broker",
                text: "Check regulation, the operating entity and oil instrument availability.",
              },
              {
                icon: Droplets,
                title: "Identify the Oil Contract",
                text: "Distinguish between WTI, Brent and the available contract structures.",
              },
              {
                icon: BookOpen,
                title: "Read the Specifications",
                text: "Understand contract size, spread, margin and expiry conditions.",
              },
              {
                icon: Calculator,
                title: "Calculate Market Exposure",
                text: "Determine equivalent barrel exposure and sensitivity to price changes.",
              },
              {
                icon: ArrowDownUp,
                title: "Order Entry",
                text: "The order window specifies position size, order type and direction.",
              },
              {
                icon: Monitor,
                title: "Position Monitoring",
                text: "Monitor the position value, available margin and applicable costs.",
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
          Understanding Oil Trading Contract Specifications
        </SubHeading>

        <ContractSpecificationsPanel />

        <Paragraph>
          Contract size is one of the most
          important factors when calculating
          exposure. Two positions with the
          same number of lots may represent
          significantly different market values
          if the underlying contract specifications
          differ.
        </Paragraph>

        <Paragraph>
          A demo trading account can provide
          an environment for learning how oil
          quotations, order entry and margin
          calculations appear in a platform.
          However, simulated trading conditions
          do not necessarily replicate live
          market execution.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="oil-lot-profit-calculation"
        eyebrow="Oil Trading Calculations"
        title="How to Calculate Oil Lot Size, Profit and Loss"
      >
        <Paragraph>
          Oil trading exposure is determined
          by the number of lots and the
          contract size specified by the
          brokerage provider.
        </Paragraph>

        <Paragraph>
          In a commonly used oil contract
          structure, one standard lot represents
          1,000 barrels. This is not a universal
          specification across all oil products.
        </Paragraph>

        <div className="my-5 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center sm:p-6">
          <div className="text-[12px] font-black text-[#102747] sm:text-sm">
            Equivalent Barrel Exposure Formula
          </div>

          <div className="mt-2 text-[13px] font-black leading-7 text-[#176ac8] sm:text-lg">
            Barrels = Lot Size × Contract Size
          </div>

          <NumberValue className="mt-2 rounded-lg bg-white px-4 py-2 text-lg font-black text-[#102747] sm:text-2xl">
            0.10 × 1,000 = 100
          </NumberValue>
        </div>

        <OilLotTable />

        <SubHeading>
          How Much Is One Pip or Tick Worth in Oil Trading?
        </SubHeading>

        <Paragraph>
          The meaning of a pip or tick can vary
          between oil instruments and trading
          platforms. The relevant information
          is the monetary value of the specified
          price increment for the contract.
        </Paragraph>

        <Paragraph>
          In a hypothetical contract representing
          1,000 barrels per standard lot, a
          $0.01-per-barrel price movement changes
          the gross value of a one-lot position
          by $10 before trading costs.
        </Paragraph>

        <SubHeading>
          Oil Trading Profit and Loss Formula
        </SubHeading>

        <Paragraph>
          The gross result of a long oil position
          can be calculated by subtracting the
          opening price from the closing price
          and multiplying the difference by
          the equivalent barrel exposure.
        </Paragraph>

        <Paragraph>
          For a short position, the calculation
          is reversed: the closing price is
          subtracted from the opening price.
        </Paragraph>

        <div className="my-5 grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
          <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-center sm:p-5">
            <div className="text-[12px] font-black text-emerald-800 sm:text-sm">
              Long Position
            </div>

            <div className="mt-2 text-[11px] font-bold leading-6 text-[#102747] sm:text-[13px]">
              (Exit Price - Entry Price) × Barrels
            </div>
          </div>

          <div className="rounded-xl border border-red-100 bg-red-50 p-3 text-center sm:p-5">
            <div className="text-[12px] font-black text-red-800 sm:text-sm">
              Short Position
            </div>

            <div className="mt-2 text-[11px] font-bold leading-6 text-[#102747] sm:text-[13px]">
              (Entry Price - Exit Price) × Barrels
            </div>
          </div>
        </div>

        <OilProfitExample />

        <SubHeading>
          How Much Money Is Required to Trade Oil?
        </SubHeading>

        <Paragraph>
          There is no fixed minimum amount of
          capital required for every oil CFD.
          The margin needed to open a position
          depends on the contract size, minimum
          trading volume, market price and
          applicable margin requirement.
        </Paragraph>

        <OilMarginExample />

        <Paragraph>
          Required margin is not a maximum
          possible loss. It represents the
          amount of account equity allocated
          to support the open position.
          The market exposure can be considerably
          larger than the required margin.
        </Paragraph>

        <Paragraph>
          For additional information, explore
          our guide to{" "}
          <InternalLink href={LINKS.lot}>
            understanding trading lot sizes
          </InternalLink>{" "}
          and the{" "}
          <InternalLink href={LINKS.margin}>
            margin calculator
          </InternalLink>
          . Confirm that any calculator supports
          the relevant instrument and its actual
          contract specifications.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="oil-trading-costs"
        eyebrow="Trading Fees and Expenses"
        title="What Are the Costs of Trading Oil Online?"
      >
        <Paragraph>
          The total cost of an oil CFD position
          can extend beyond the bid-ask spread.
          Other potential charges include
          commissions, overnight financing,
          rollover-related costs and currency
          conversion fees.
        </Paragraph>

        <TradingCostsPanel />

        <SubHeading>
          How Are Oil Trading Spreads Calculated?
        </SubHeading>

        <Paragraph>
          The spread is the difference between
          the bid price and ask price quoted
          for an oil contract at the same
          point in time.
        </Paragraph>

        <Paragraph>
          An approximate monetary spread cost
          can be calculated by multiplying
          the price difference per barrel
          by the equivalent number of barrels
          represented by the position.
        </Paragraph>

        <OilSpreadExample />

        <Paragraph>
          When profit or loss is calculated
          using actual opening and closing
          execution prices, the spread effect
          is already reflected in the price
          difference. It should not be deducted
          a second time.
        </Paragraph>

        <Paragraph>
          Our trading education resources on{" "}
          <InternalLink href={LINKS.spread}>
            trading spreads
          </InternalLink>{" "}
          and{" "}
          <InternalLink href={LINKS.commissions}>
            trading commission calculations
          </InternalLink>{" "}
          explain these pricing structures
          in greater detail.
        </Paragraph>

        <SubHeading>
          Do Oil CFDs Have Overnight Financing Fees?
        </SubHeading>

        <Paragraph>
          Some cash oil CFDs incur overnight
          financing adjustments when positions
          remain open beyond the broker's
          daily financing or rollover time.
        </Paragraph>

        <Paragraph>
          Financing rates may differ between
          long and short positions, while
          futures-linked products can use
          different pricing and settlement
          structures.
        </Paragraph>

        <Paragraph>
          The absence of a separate daily
          financing charge does not necessarily
          mean that a futures-linked oil
          instrument has no holding costs
          or rollover-related expenses.
        </Paragraph>

        <Paragraph>
          See our guide to{" "}
          <InternalLink href={LINKS.swap}>
            overnight financing and swap fees
          </InternalLink>{" "}
          for further information about
          holding costs and their potential
          impact on trading results.
        </Paragraph>

        <SubHeading>
          How Do Oil Trading Costs Differ Across Account Types?
        </SubHeading>

        <Paragraph>
          Some account structures primarily
          incorporate trading costs into the
          quoted spread, while others may
          combine narrower spreads with a
          separate commission.
        </Paragraph>

        <Paragraph>
          Commodity pricing can also differ
          from forex pricing within the same
          trading account. Advertised currency
          pair spreads do not establish the
          actual costs of trading WTI or Brent.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="oil-market-hours-drivers"
        eyebrow="Energy Market Analysis"
        title="Oil Trading Hours and the Factors That Move Crude Oil Prices"
      >
        <Paragraph>
          Many oil CFDs are available throughout
          a significant portion of the global
          trading week, with daily interruptions
          and scheduled closures determined by
          the underlying market and brokerage
          provider.
        </Paragraph>

        <Paragraph>
          Oil CFD trading hours are not
          necessarily identical to the opening
          hours of the forex market. Specific
          contract schedules should be checked
          when examining exposure around
          maintenance breaks, holidays and
          weekends.
        </Paragraph>

        <SubHeading>
          When Is the Oil Market Most Active?
        </SubHeading>

        <Panel
          title="Periods and Events Associated With Oil Market Activity"
          icon={<Clock3 size={22} />}
          footnote="These are broad reference periods, not universal opening and closing times for oil trading contracts."
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
            {[
              {
                icon: Globe2,
                title: "European Session",
                text: "Activity across European and international energy markets.",
              },
              {
                icon: Landmark,
                title: "US Session",
                text: "Activity in US crude oil and financial markets.",
              },
              {
                icon: BarChart3,
                title: "Inventory Reports",
                text: "Potential increases in volatility around data releases.",
              },
              {
                icon: CalendarDays,
                title: "OPEC+ Meetings",
                text: "Announcements affecting global supply expectations.",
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

        <SubHeading>
          Oil Trading Across International Time Zones
        </SubHeading>

        <Paragraph>
          Traders in Malaysia, Indonesia,
          Thailand, Vietnam, the Philippines
          and Singapore may experience European
          and US market activity during their
          local afternoon or evening hours.
        </Paragraph>

        <Paragraph>
          In South Africa, Kenya, Nigeria and
          Ghana, the timing of major Western
          market announcements varies by local
          time zone and seasonal clock changes.
        </Paragraph>

        <Paragraph>
          Traders in the United Kingdom and
          Australia should also account for
          daylight saving differences when
          converting broker trading schedules.
          Actual instrument hours can vary
          independently of these session
          references.
        </Paragraph>

        <Paragraph>
          The{" "}
          <InternalLink href={LINKS.marketHours}>
            global market hours tool
          </InternalLink>{" "}
          provides additional information about
          international financial market sessions.
        </Paragraph>

        <SubHeading>
          What Causes Crude Oil Prices to Rise or Fall?
        </SubHeading>

        <Paragraph>
          Oil prices reflect changes in global
          supply and demand expectations,
          production capacity, inventories,
          economic conditions and geopolitical
          developments.
        </Paragraph>

        <MarketDriversPanel />

        <Paragraph>
          Our analysis of{" "}
          <InternalLink href={LINKS.opec}>
            how OPEC decisions affect oil prices
          </InternalLink>{" "}
          examines the relationship between
          production policies, oil supply and
          global market prices in greater detail.
        </Paragraph>

        <Paragraph>
          Scheduled economic releases can also
          be monitored through the{" "}
          <InternalLink href={LINKS.calendar}>
            economic calendar
          </InternalLink>
          . Higher liquidity or trading activity
          does not eliminate volatility, spread
          widening or execution risks.
        </Paragraph>

        <div className="my-5 overflow-hidden rounded-2xl bg-gradient-to-r from-[#102747] to-[#24445f] p-4 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#e1b95c] sm:h-14 sm:w-14">
                <TrendingUp size={26} />
              </span>

              <div>
                <div className="text-[15px] font-black text-white sm:text-xl">
                  Oil Price Forecast 2027
                </div>

                <div className="mt-1 text-[11px] leading-6 text-white/80 sm:text-[13px]">
                  Explore institutional forecasts,
                  Brent and WTI price projections
                  and global oil market drivers.
                </div>
              </div>
            </div>

            <Link
              href={LINKS.oilForecast}
              className="flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#e1b95c] px-4 text-[12px] font-black !text-[#102747] !no-underline transition hover:bg-[#f0cf80]"
            >
              Read Full Forecast
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="oil-trading-brokers"
        eyebrow="Broker Comparison"
        title="How to Compare Online Oil Trading Brokers"
      >
        <Paragraph>
          Online commodity brokers differ in
          the oil instruments they provide,
          available trading platforms, contract
          sizes, pricing structures and
          regulatory arrangements.
        </Paragraph>

        <Paragraph>
          Minimum deposits and maximum leverage
          provide only a partial picture of
          a broker's trading conditions. Other
          important considerations include
          contract specifications, total
          trading costs, execution policies
          and applicable regulatory protections.
        </Paragraph>

        <CommodityBrokerCards brokers={brokers} />

        <SubHeading>
          Important Factors When Comparing Oil Trading Platforms
        </SubHeading>

        <div className="my-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Availability of WTI and Brent contracts",
            "Standard and minimum contract sizes",
            "Spreads and trading commissions",
            "Overnight financing and rollover policies",
            "Margin and leverage requirements",
            "Regulation and legal entity",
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

        <SubHeading>
          Are Oil CFDs Available in Every Country?
        </SubHeading>

        <Paragraph>
          The availability of oil CFDs varies
          internationally. Restrictions,
          leverage limits, financial promotions
          and customer protections can differ
          according to the jurisdiction and
          regulated entity through which the
          service is provided.
        </Paragraph>

        <Paragraph>
          Retail CFD trading is subject to
          significant restrictions in some
          markets, including the United States.
          International broker availability
          should not be assumed to apply to
          every country.
        </Paragraph>

        <Paragraph>
          Broker Alarab's commodity broker
          directory provides information about
          available brokers, regulation,
          trading platforms, accounts and
          published trading conditions.
        </Paragraph>

        <CommoditiesCTA />

        <Paragraph>
          For additional regulatory information,
          see our guide on{" "}
          <InternalLink href={LINKS.verifyLicense}>
            how to verify a forex broker's licence
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Trading Risks and Questions"
        title="Oil Trading Risks and Frequently Asked Questions"
      >
        <Paragraph>
          Crude oil markets can experience
          substantial price volatility in
          response to supply disruptions,
          changes in global demand, economic
          data and unexpected geopolitical
          events.
        </Paragraph>

        <Panel
          title="Main Risks of Trading Crude Oil Online"
          icon={<AlertTriangle size={22} />}
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
            {[
              {
                title: "Price Volatility",
                text: "Sharp market movements can rapidly change position values.",
              },
              {
                title: "Financial Leverage",
                text: "Market exposure can exceed the capital allocated as margin.",
              },
              {
                title: "Forced Liquidation",
                text: "Positions may be closed when account margin falls below required levels.",
              },
              {
                title: "Price Gaps",
                text: "Prices may change significantly when trading resumes.",
              },
              {
                title: "Holding Costs",
                text: "Financing charges may accumulate over time.",
              },
              {
                title: "Contract Expiry",
                text: "Position settlement or rollover may apply to dated instruments.",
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
          Our guide to the{" "}
          <InternalLink href={LINKS.leverage}>
            risks of high-leverage trading
          </InternalLink>{" "}
          provides additional information about
          exposure, margin requirements and
          potential financial losses.
        </Paragraph>

        <SubHeading>
          Frequently Asked Questions About Oil Trading
        </SubHeading>

        <FAQItem question="How can I trade crude oil online?">
          Crude oil price exposure is available
          through various financial instruments,
          including futures and oil CFDs offered
          by certain online brokers. Availability,
          contract specifications and risks differ
          according to the instrument, broker and
          jurisdiction.
        </FAQItem>

        <FAQItem question="What is the oil trading symbol in MT5?">
          The oil trading symbol varies by broker.
          USOIL and USOUSD are examples commonly
          associated with WTI crude oil, while UKOIL
          and UKOUSD may be used for Brent crude
          oil instruments.
        </FAQItem>

        <FAQItem question="How many barrels are in one lot of oil?">
          One standard lot represents 1,000 barrels
          in a number of commonly used oil contract
          structures. However, this is not universal.
          The actual contract size must be confirmed
          from the broker's instrument specifications.
        </FAQItem>

        <FAQItem question="How much is a $1 price movement worth in oil trading?">
          The monetary effect depends on the
          equivalent barrel exposure. A position
          representing 100 barrels changes in
          gross value by $100 when oil moves
          by $1 per barrel, before trading costs.
        </FAQItem>

        <FAQItem question="Can you make money when oil prices fall?">
          Certain oil CFDs allow short positions
          that may generate profits when the
          underlying price falls. Short positions
          can also generate substantial losses
          when prices increase.
        </FAQItem>

        <FAQItem question="What is the difference between USOIL and UKOIL?">
          USOIL commonly refers to an instrument
          linked to WTI crude oil, while UKOIL
          commonly refers to Brent crude oil.
          Actual symbols and contract structures
          differ between brokerage providers.
        </FAQItem>

        <FAQItem question="Can you trade crude oil 24 hours a day?">
          Many oil instruments are available
          throughout most of the global trading
          week. However, daily maintenance breaks,
          scheduled closures and holiday restrictions
          may apply. Trading hours vary by broker
          and contract.
        </FAQItem>

        <FAQItem question="Can I trade oil with $100?">
          Whether a $100 account can meet opening
          requirements depends on the broker's
          minimum deposit, minimum trade size,
          contract value and margin conditions.
          Satisfying the opening margin requirement
          does not establish that the account has
          sufficient capital to withstand potential
          losses or market volatility.
        </FAQItem>

        <FAQItem question="Do oil CFDs provide ownership of physical crude oil?">
          No. Oil CFDs provide financial exposure
          to the underlying oil price rather than
          ownership or delivery of physical barrels.
          Their financial outcome depends on market
          prices, position exposure and trading costs.
        </FAQItem>

        <FAQItem question="Does oil trading involve overnight financing fees?">
          Some cash oil CFDs incur overnight
          financing charges, while futures-linked
          products may use alternative pricing
          and settlement structures. Applicable
          costs depend on the contract and
          brokerage conditions.
        </FAQItem>

        <FAQItem question="Can crude oil prices become negative?">
          Certain WTI futures contracts traded
          at negative prices during exceptional
          market conditions in 2020. The impact
          of such conditions on oil CFDs depends
          on the underlying reference market,
          pricing methodology and broker policies.
        </FAQItem>

        <SubHeading>
          Conclusion
        </SubHeading>

        <Paragraph>
          Online oil trading provides access to
          movements in major crude oil benchmarks,
          including WTI and Brent, through several
          financial instruments.
        </Paragraph>

        <Paragraph>
          Understanding oil CFDs requires more
          than identifying the correct trading
          symbol. Contract size, equivalent
          barrel exposure, margin requirements,
          financing charges and rollover policies
          can all affect the financial outcome
          of a position.
        </Paragraph>

        <Paragraph>
          Monitoring global supply and demand,
          inventories, OPEC+ production decisions
          and wider economic developments can
          provide useful context for understanding
          crude oil prices. These factors do not
          guarantee predictable market movements
          or trading profits.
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
                Risk Disclosure and Contract Specifications
              </div>

              <div className="mt-1 text-[10px] leading-6 text-slate-600 sm:text-[12px]">
                Broker Alarab provides educational
                content, financial market research
                and broker comparisons. This article
                does not constitute a recommendation
                to buy or sell crude oil. All pricing
                and calculation examples are
                hypothetical. Contract specifications,
                financial charges, product availability
                and regulatory protections vary by
                broker, account and jurisdiction.
                CFDs and other leveraged financial
                products involve a high risk of
                financial loss.
              </div>
            </div>
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}