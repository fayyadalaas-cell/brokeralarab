import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Activity,
  ArrowRight,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  ChartCandlestick,
  CircleAlert,
  DollarSign,
  ExternalLink,
  Globe2,
  Landmark,
  TrendingUp,
  Layers,
  Search,
  CheckCircle2,
  ShieldCheck,
  Info,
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
   ENGLISH ARTICLE — US DOLLAR INDEX (DXY)
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "us-dollar-index-dxy";

const HERO_IMAGE =
  "/articles/us-dollar-index-dxy.webp";

const CATEGORY = "Markets & Economy";

const CATEGORY_HREF = "/en/articles";

/* =========================================================
   ARTICLE INFORMATION
========================================================= */

const ARTICLE = {
  title: "US Dollar Index (DXY) and Its Impact on Forex",

  seoTitle: "US Dollar Index (DXY) and Forex Trading",

  titleMain: "US Dollar Index (DXY)",

  titleHighlight: "and Its Impact on Forex",

  description:
    "Learn how the US Dollar Index (DXY) works, its currency weights, calculation formula, impact on forex pairs, and how traders use it to analyze financial markets.",

  subcategory: "Markets & Economy",

  articleType: "Economic Analysis & Guide",

  breadcrumb: "US Dollar Index (DXY)",

  author: "Broker Alarab Editorial Team",

  published: "2026-12-20",

  modified: "2026-12-20",

  heroAlt:
    "US Dollar Index DXY and the impact of US dollar strength on forex currency pairs and global financial markets",

  heroCaption:
    "The US Dollar Index measures the performance of the US dollar against a weighted basket of six major currencies.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers: "/en/brokers",

  compare: "/en/compare",

  economicCalendar: "/en/tools/economic-calendar",

  marketHours: "/en/tools/market-hours",

  interestRates: "/en/interest-rates",

  fed: "/en/interest-rates/fed",

  usdForecast:
    "/en/articles/us-dollar-forecast-2027",

  eurUsdForecast:
    "/en/articles/eur-usd-forecast-2027",

  goldDollar:
    "/en/articles/gold-us-dollar-relationship",

  usYields:
    "/en/articles/us-treasury-yields-impact-on-gold",

  interestForecast:
    "/en/articles/us-interest-rate-forecast-2027",

  
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const sources = [
  {
    title: "ICE — US Dollar Index Calculation Methodology",

    url: "https://www.ice.com/publicdocs/futures_us/ICE_Dollar_Index_FAQ.pdf",
  },
  {
    title: "Federal Reserve — US Dollar Exchange Rate Indexes",

    url: "https://www.federalreserve.gov/releases/h10/summary/default.htm",
  },
];

/* =========================================================
   BROKER SELECTION — TWO BROKERS ONLY
========================================================= */

const BROKER_SELECTION = [
  {
    slug: "exness",

    name: "Exness",

    symbol: "DXY",

    instrument: "US Dollar Index CFD",

    description:
      "Exness offers DXY trading alongside a dedicated page featuring the US Dollar Index chart and instrument specifications.",

    officialUrl:
      "https://www.exness.com/forex/dxy/",

    officialLabel: "DXY chart and trading specifications",
  },
  {
    slug: "icmarkets",

    name: "IC Markets",

    symbol: "DXY",

    instrument: "Futures-based CFD",

    description:
      "IC Markets offers CFDs based on ICE US Dollar Index futures, providing exposure to movements in the underlying futures market.",

    officialUrl:
      "https://cdn.icmarkets.com/uploads/FSA/Futures-Product-Specification-Sheet.pdf",

    officialLabel: "View futures specifications",
  },
];

type Broker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

/* =========================================================
   BROKER HELPERS
========================================================= */

function validReferral(value: string | null | undefined) {
  if (!value) return false;

  try {
    const url = new URL(value);

    return (
      url.protocol === "https:" ||
      url.protocol === "http:"
    );
  } catch {
    return false;
  }
}

function formatRating(value: number | string | null) {
  if (
    value === null ||
    String(value).trim() === "" ||
    !Number.isFinite(Number(value))
  ) {
    return null;
  }

  return Number(value).toFixed(2);
}

/* =========================================================
   FETCH BROKERS FROM SUPABASE
========================================================= */

async function getBrokers(): Promise<Broker[]> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(`
        slug,
        name,
        name_en,
        logo,
        rating,
        real_account_url
      `)
      .in("slug", ["exness", "icmarkets"])
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {
      console.error("[DXY EN]", error.message);
      return [];
    }

    return (data ?? []) as Broker[];
  } catch (error) {
    console.error("[DXY EN]", error);
    return [];
  }
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question: "What is the US Dollar Index (DXY)?",

    answer:
      "The US Dollar Index is a measure of the US dollar's performance against a weighted basket of six major currencies: the euro, Japanese yen, British pound, Canadian dollar, Swedish krona, and Swiss franc.",
  },
  {
    question: "What does a rising US Dollar Index mean?",

    answer:
      "A rising DXY indicates that the US dollar has strengthened against its weighted currency basket overall. However, it does not necessarily mean that the dollar is appreciating against every individual currency.",
  },
  {
    question: "Why does the euro have such a large impact on DXY?",

    answer:
      "The euro represents 57.6% of the US Dollar Index. As a result, movements in EUR/USD have a considerably greater mathematical influence on DXY than movements in the other individual component currencies.",
  },
  {
    question: "Does a rising dollar index cause gold prices to fall?",

    answer:
      "A stronger US dollar can put downward pressure on gold prices, but the relationship is not constant. Gold also responds to real interest rates, bond yields, geopolitical risks, and safe-haven demand.",
  },
  {
    question: "Can you trade the US Dollar Index directly?",

    answer:
      "Traders can gain exposure to the US Dollar Index through futures, options, and CFDs offered by certain brokers. Contract specifications, availability, and trading risks vary by financial instrument and jurisdiction.",
  },
  {
  question: "How can I find DXY on my trading platform?",

  answer:
    "Search for DXY, USDX, USDINDEX, or another broker-specific symbol in your trading platform's instrument list. Availability may vary depending on the broker, account type and trading platform.",
},
  {
    question: "Are the Australian dollar and Chinese yuan included in DXY?",

    answer:
      "No. Neither the Australian dollar nor the Chinese yuan is included in the traditional six-currency US Dollar Index, despite their importance in international financial markets.",
  },
  {
    question: "Can DXY be used as a standalone forex trading signal?",

    answer:
      "DXY is generally more useful as a complementary analytical tool than as a standalone trading signal. Currency-specific fundamentals, technical analysis, economic events, and risk management remain important.",
  },
];

/* =========================================================
   SEO CONFIGURATION
========================================================= */

const ARTICLE_SEO: ArticleSEOConfig = {
  language: "en",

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
    "US Dollar Index",
    "DXY",
    "Forex Trading",
    "US Dollar",
    "Currency Markets",
    "Interest Rates",
  ],

  keywords: [
    "US Dollar Index",
    "DXY",
    "DXY index",
    "what is DXY",
    "US Dollar Index chart",
    "DXY forex trading",
    "how to trade DXY",
    "DXY currency weights",
    "US Dollar Index formula",
    "DXY calculation",
    "DXY and EURUSD",
    "how DXY affects forex",
    "DXY and gold correlation",
    "US Dollar Index trading brokers",
    "how to use DXY in forex trading",
    "DXY vs broad dollar index",
    "US dollar strength",
  ],

  about: [
    {
      "@type": "Thing",
      name: "US Dollar Index",
    },
    {
      "@type": "Thing",
      name: "Foreign Exchange Market",
    },
    {
      "@type": "Thing",
      name: "Monetary Policy",
    },
    {
      "@type": "Thing",
      name: "Currency Pairs",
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
    id: "what-is-dxy",
    label: "What Is the US Dollar Index?",
  },
  {
    id: "index-composition",
    label: "DXY Currency Composition and Weights",
  },
  {
    id: "index-calculation",
    label: "How Is DXY Calculated?",
  },
  {
    id: "dxy-drivers",
    label: "What Moves the US Dollar Index?",
  },
  {
    id: "forex-pairs",
    label: "How DXY Affects Forex Pairs",
  },
  {
    id: "market-scenarios",
    label: "Practical US Dollar Index Scenarios",
  },
  {
    id: "gold-and-markets",
    label: "DXY, Gold and Financial Markets",
  },
  {
    id: "using-dxy",
    label: "How to Use DXY in Forex Analysis",
  },
  {
  id: "trading-dxy",
  label: "How to Trade DXY",
},
  {
    id: "broad-dollar-index",
    label: "DXY vs the Broad Dollar Index",
  },
  {
    id: "common-mistakes",
    label: "Common DXY Analysis Mistakes",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
  {
    id: "conclusion",
    label: "Conclusion and Sources",
  },
];

/* =========================================================
   LINK COMPONENTS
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
      className="font-bold !text-[#176ac8] !no-underline hover:!underline"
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
      className="font-bold !text-[#176ac8] !no-underline hover:!underline"
    >
      {children}

      <ExternalLink
        size={12}
        className="ml-1 inline-block"
      />
    </a>
  );
}

/* =========================================================
   DXY QUICK SUMMARY
========================================================= */

function DXYQuickSummary() {
  const items = [
    {
      label: "Index Symbol",
      value: "DXY",
      icon: ChartCandlestick,
    },
    {
      label: "Currencies",
      value: "6",
      icon: Globe2,
    },
    {
      label: "Euro Weight",
      value: "57.6%",
      icon: BarChart3,
    },
    {
      label: "Launch Year",
      value: "1973",
      icon: CalendarDays,
    },
    {
      label: "Base Value",
      value: "100",
      icon: Activity,
    },
    {
      label: "Administrator",
      value: "ICE",
      icon: Landmark,
    },
  ];

  return (
    <aside className="!my-7 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <div className="flex items-center gap-3 bg-gradient-to-r from-[#102747] to-[#25486b] px-4 py-4">
        <DollarSign
          size={28}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="text-[17px] font-black !text-white sm:text-xl">
          US Dollar Index at a Glance
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 bg-[#f5f8fc] p-3 lg:grid-cols-6">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="flex min-w-0 flex-col items-center rounded-xl border border-[#dce6ef] bg-white px-1.5 py-3 text-center sm:p-4"
            >
              <Icon
                size={23}
                className="mb-2 text-[#176ac8]"
              />

              <div className="text-lg font-black text-[#102747] sm:text-2xl">
                {item.value}
              </div>

              <div className="mt-1 text-[10px] font-bold !leading-5 text-slate-500 sm:text-xs">
                {item.label}
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}

/* =========================================================
   CURRENCY WEIGHTS
========================================================= */

const CURRENCIES = [
  {
    name: "Euro",
    code: "EUR",
    flag: "eu",
    weight: 57.6,
    color: "#176ac8",
    pair: "EUR/USD",
  },
  {
    name: "Japanese Yen",
    code: "JPY",
    flag: "jp",
    weight: 13.6,
    color: "#64748b",
    pair: "USD/JPY",
  },
  {
    name: "British Pound",
    code: "GBP",
    flag: "gb",
    weight: 11.9,
    color: "#0891b2",
    pair: "GBP/USD",
  },
  {
    name: "Canadian Dollar",
    code: "CAD",
    flag: "ca",
    weight: 9.1,
    color: "#dc6470",
    pair: "USD/CAD",
  },
  {
    name: "Swedish Krona",
    code: "SEK",
    flag: "se",
    weight: 4.2,
    color: "#d6a84e",
    pair: "USD/SEK",
  },
  {
    name: "Swiss Franc",
    code: "CHF",
    flag: "ch",
    weight: 3.6,
    color: "#31947d",
    pair: "USD/CHF",
  },
];

function CurrencyWeights() {
  return (
    <figure className="!my-7 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4">
        <Globe2
          size={25}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="font-black !text-white sm:text-lg">
          US Dollar Index Currency Weights
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <div
          className="mb-5 flex h-9 overflow-hidden rounded-lg"
          aria-label="Currency weight distribution of the US Dollar Index"
        >
          {CURRENCIES.map((currency) => (
            <div
              key={currency.code}
              title={`${currency.code}: ${currency.weight}%`}
              style={{
                width: `${currency.weight}%`,
                backgroundColor: currency.color,
              }}
            />
          ))}
        </div>

        <div className="space-y-4">
          {CURRENCIES.map((currency) => (
            <div key={currency.code}>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <img
  src={`https://flagcdn.com/${currency.flag}.svg`}
  alt={`${currency.name} flag`}
  width={30}
  height={22}
  loading="lazy"
  className="!m-0 !h-[22px] !w-[30px] shrink-0 !rounded-[3px] border border-slate-200 object-cover"
/>

                  <span className="text-[12px] font-bold text-[#102747] sm:text-sm">
                    {currency.name}
                  </span>

                  <span className="text-[10px] font-bold text-slate-500 sm:text-xs">
                    {currency.code}
                  </span>
                </div>

                <span className="shrink-0 text-sm font-black text-[#102747] sm:text-lg">
                  {currency.weight.toFixed(1)}%
                </span>
              </div>

              <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${currency.weight}%`,
                    backgroundColor: currency.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-xl border border-blue-100 bg-[#edf4fc] p-3 text-center">
          <div className="text-sm font-black text-[#176ac8]">
            European Currencies Account for 77.3%
          </div>

          <div className="mt-1 text-xs !leading-6 text-slate-600">
            Combined weighting of the euro, British
            pound, Swedish krona and Swiss franc.
          </div>
        </div>
      </div>

      <figcaption className="border-t border-[#dce6ef] bg-slate-50 px-3 py-2 text-center text-[11px] text-slate-500">
        Source: ICE US Dollar Index methodology.
      </figcaption>
    </figure>
  );
}

/* =========================================================
   SENSITIVITY ANALYSIS
========================================================= */

function SensitivityAnalysis() {
  const data = CURRENCIES.map((currency) => ({
    ...currency,

    effect:
      (Math.pow(1.01, -currency.weight / 100) - 1) *
      100,
  }));

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef]">
      <div className="bg-[#102747] px-4 py-4">
        <div className="text-base font-black !text-white">
          How Would a 1% Currency Appreciation Affect DXY?
        </div>

        <div className="mt-1 text-xs !leading-6 text-blue-100">
          Assuming all five other currencies remain unchanged
        </div>
      </div>

      <table className="!m-0 w-full table-fixed border-collapse text-center">
        <thead className="bg-[#edf4fc]">
          <tr>
            <th className="p-2 text-xs text-[#102747] sm:text-sm">
              Currency
            </th>

            <th className="p-2 text-xs text-[#102747] sm:text-sm">
              Weight
            </th>

            <th className="p-2 text-xs text-[#102747] sm:text-sm">
              DXY Change
            </th>
          </tr>
        </thead>

        <tbody>
          {data.map((item, index) => (
            <tr
              key={item.code}
              className={
                index % 2
                  ? "bg-[#f8fafc]"
                  : "bg-white"
              }
            >
              <td className="border-b border-slate-100 p-2.5">
                <img
  src={`https://flagcdn.com/${item.flag}.svg`}
  alt={`${item.name} flag`}
  width={26}
  height={19}
  loading="lazy"
  className="!my-0 !ml-0 !mr-2 !inline-block !h-[19px] !w-[26px] !rounded-[3px] border border-slate-200 object-cover align-middle"
/>

                <span className="text-xs font-bold sm:text-sm">
                  {item.code}
                </span>
              </td>

              <td className="border-b border-slate-100 p-2.5 text-xs font-bold sm:text-sm">
                {item.weight}%
              </td>

              <td className="border-b border-slate-100 p-2.5 text-xs font-black text-rose-600 sm:text-sm">
                {item.effect.toFixed(3)}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="bg-[#f5f8fc] p-3 text-center text-[11px] !leading-6 text-slate-500">
        Illustrative calculations by Broker Alarab using
        the official index weights and geometric formula.
        These are not historical correlation results or
        price forecasts.
      </div>
    </div>
  );
}

/* =========================================================
   ECONOMIC DRIVERS
========================================================= */

function EconomicDrivers() {
  const data = [
    {
      icon: Landmark,
      title: "Federal Reserve Policy",

      text: "Interest rate expectations affect the relative attractiveness of US dollar-denominated assets compared with other currencies.",
    },
    {
      icon: Activity,
      title: "US Inflation Data",

      text: "Unexpected inflation readings can change monetary policy expectations and trigger significant currency movements.",
    },
    {
      icon: TrendingUp,
      title: "US Treasury Yields",

      text: "Changes in US Treasury yields relative to other major economies can influence global capital flows and currency demand.",
    },
    {
      icon: BarChart3,
      title: "Employment and Economic Growth",

      text: "Employment reports and economic activity indicators provide insights into the US economy and future monetary policy.",
    },
    {
      icon: Globe2,
      title: "Global Monetary Policy",

      text: "DXY can rise because of euro or yen weakness, even without positive economic developments in the United States.",
    },
    {
      icon: ShieldCheck,
      title: "Global Risk and Liquidity",

      text: "Financial uncertainty and geopolitical developments can change demand for US dollars and influence international capital flows.",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {data.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="rounded-xl border border-[#dce6ef] bg-white p-4"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                <Icon size={22} />
              </div>

              <div className="text-sm font-black text-[#102747]">
                {item.title}
              </div>
            </div>

            <div className="mt-3 text-[13px] !leading-7 text-slate-600">
              {item.text}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   FOREX PAIRS
========================================================= */

const FOREX_PAIRS = [
  {
    pair: "EUR/USD",
    flags: "🇪🇺 🇺🇸",
    direction: "inverse",
    composition: true,
    driver: "Federal Reserve and ECB policy",
  },
  {
    pair: "GBP/USD",
    flags: "🇬🇧 🇺🇸",
    direction: "inverse",
    composition: true,
    driver: "UK interest rates and economic data",
  },
  {
    pair: "USD/JPY",
    flags: "🇺🇸 🇯🇵",
    direction: "direct",
    composition: true,
    driver: "Yield differentials and Bank of Japan policy",
  },
  {
    pair: "USD/CAD",
    flags: "🇺🇸 🇨🇦",
    direction: "direct",
    composition: true,
    driver: "Oil prices and Canadian interest rates",
  },
  {
    pair: "USD/CHF",
    flags: "🇺🇸 🇨🇭",
    direction: "direct",
    composition: true,
    driver: "Safe-haven demand and monetary policy",
  },
  {
    pair: "AUD/USD",
    flags: "🇦🇺 🇺🇸",
    direction: "inverse",
    composition: false,
    driver: "Chinese growth, commodities and risk sentiment",
  },
  {
    pair: "NZD/USD",
    flags: "🇳🇿 🇺🇸",
    direction: "inverse",
    composition: false,
    driver: "New Zealand interest rates and global growth",
  },
  {
    pair: "USD/SEK",
    flags: "🇺🇸 🇸🇪",
    direction: "direct",
    composition: true,
    driver: "Swedish interest rates and European growth",
  },
];

function ForexPairsTable() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef]">
      <div className="bg-[#102747] px-4 py-4">
        <div className="font-black !text-white sm:text-lg">
          Typical Currency Pair Reactions to a Rising DXY
        </div>
      </div>

      <table className="!m-0 w-full table-fixed border-collapse text-center">
        <thead className="bg-[#edf4fc]">
          <tr>
            <th className="w-[36%] px-1 py-3 text-[11px] text-[#102747] sm:text-sm">
              Currency Pair
            </th>

            <th className="px-1 py-3 text-[11px] text-[#102747] sm:text-sm">
              Potential Reaction
            </th>

            <th className="hidden px-2 py-3 text-sm text-[#102747] sm:table-cell">
              In DXY
            </th>

            <th className="hidden w-[30%] px-2 py-3 text-sm text-[#102747] lg:table-cell">
              Additional Drivers
            </th>
          </tr>
        </thead>

        <tbody>
          {FOREX_PAIRS.map((item, index) => (
            <tr
              key={item.pair}
              className={
                index % 2
                  ? "bg-[#f8fafc]"
                  : "bg-white"
              }
            >
              <td className="border-b border-[#e4ebf2] px-1 py-3">
                <div className="text-lg">
                  {item.flags}
                </div>

                <div className="text-[12px] font-black text-[#102747] sm:text-sm">
                  {item.pair}
                </div>
              </td>

              <td className="border-b border-[#e4ebf2] px-1 py-3">
                {item.direction === "inverse" ? (
                  <div className="flex items-center justify-center gap-1 text-xs font-black text-rose-600 sm:text-sm">
                    <ArrowDownRight
                      size={17}
                      className="shrink-0"
                    />

                    Downward Pressure
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-1 text-xs font-black text-emerald-600 sm:text-sm">
                    <ArrowUpRight
                      size={17}
                      className="shrink-0"
                    />

                    Upward Support
                  </div>
                )}
              </td>

              <td className="hidden border-b border-[#e4ebf2] p-2 text-sm sm:table-cell">
                {item.composition ? (
                  <span className="font-bold text-emerald-700">
                    Yes
                  </span>
                ) : (
                  <span className="text-slate-500">
                    No
                  </span>
                )}
              </td>

              <td className="hidden border-b border-[#e4ebf2] p-2 text-xs !leading-6 text-slate-600 lg:table-cell">
                {item.driver}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="bg-[#f5f8fc] p-3 text-center text-[11px] !leading-6 text-slate-500">
        These directional relationships are illustrative.
        They do not represent calculated historical
        correlations or buy and sell signals.
      </div>
    </div>
  );
}

/* =========================================================
   MARKET SCENARIOS
========================================================= */

function MarketScenarios() {
  const scenarios = [
    {
      title: "Broad US Dollar Strength",

      values: [
        ["DXY", "Rising"],
        ["EUR/USD", "Falling"],
        ["USD/JPY", "Rising"],
        ["GBP/USD", "Falling"],
      ],

      explanation:
        "Simultaneous movements across several currency pairs may indicate broad dollar strength, particularly when supported by rising US yields.",

      color: "bg-emerald-50 border-emerald-200",
    },
    {
      title: "DXY Rises Due to Euro Weakness",

      values: [
        ["DXY", "Rising"],
        ["EUR/USD", "Falling"],
        ["USD/JPY", "Stable"],
        ["GBP/USD", "Stable"],
      ],

      explanation:
        "The index may be rising primarily because of euro weakness rather than broad US dollar appreciation.",

      color: "bg-blue-50 border-blue-200",
    },
    {
      title: "Broad US Dollar Weakness",

      values: [
        ["DXY", "Falling"],
        ["EUR/USD", "Rising"],
        ["USD/JPY", "Falling"],
        ["GBP/USD", "Rising"],
      ],

      explanation:
        "This scenario may reflect lower US interest rate expectations or weaker global demand for the dollar.",

      color: "bg-rose-50 border-rose-200",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 lg:grid-cols-3">
      {scenarios.map((scenario) => (
        <div
          key={scenario.title}
          className={`flex flex-col rounded-xl border p-4 ${scenario.color}`}
        >
          <div className="mb-3 text-sm font-black text-[#102747] sm:text-base">
            {scenario.title}
          </div>

          <div className="overflow-hidden rounded-lg border border-white bg-white/90">
            {scenario.values.map(([pair, direction]) => (
              <div
                key={pair}
                className="flex items-center justify-between border-b border-slate-100 px-3 py-2 last:border-0"
              >
                <span className="text-xs font-bold text-[#102747]">
                  {pair}
                </span>

                <span
                  className={`text-xs font-black ${
                    direction === "Rising"
                      ? "text-emerald-600"
                      : direction === "Falling"
                        ? "text-rose-600"
                        : "text-slate-500"
                  }`}
                >
                  {direction}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-3 flex-1 text-xs !leading-7 text-slate-600">
            {scenario.explanation}
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   PRACTICAL ANALYSIS WORKFLOW
========================================================= */

function AnalysisWorkflow() {
  const steps = [
    {
      title: "Identify the DXY Trend",

      text: "Daily and four-hour charts can provide a broader context than isolated short-term price movements.",

      icon: ChartCandlestick,
    },
    {
      title: "Compare Major Currency Pairs",

      text: "Review EUR/USD, GBP/USD and USD/JPY to determine whether dollar strength or weakness is widespread.",

      icon: Globe2,
    },
    {
      title: "Review Economic Events",

      text: "Check interest rate decisions, US economic releases and news affecting the counterpart currency.",

      icon: CalendarDays,
    },
    {
      title: "Monitor Yields and Rate Expectations",

      text: "Assess whether dollar movements are consistent with changes in Treasury yields and monetary policy expectations.",

      icon: Landmark,
    },
    {
      title: "Analyze the Currency Pair Independently",

      text: "Consider the pair's technical structure, volatility and currency-specific fundamentals rather than treating DXY as a standalone trading signal.",

      icon: ShieldCheck,
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      {steps.map((step, index) => {
        const Icon = step.icon;

        return (
          <div
            key={step.title}
            className="flex items-start gap-3 border-b border-[#e4ebf2] p-4 last:border-0"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#102747] text-base font-black text-white">
              {index + 1}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <Icon
                  size={18}
                  className="shrink-0 text-[#176ac8]"
                />

                <div className="text-sm font-black text-[#102747] sm:text-base">
                  {step.title}
                </div>
              </div>

              <div className="mt-1.5 text-[13px] !leading-7 text-slate-600">
                {step.text}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   MARKET TOOLS
========================================================= */

function MarketTools() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      <Link
        href={LINKS.economicCalendar}
        className="group !flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-4 !no-underline hover:border-blue-400"
      >
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#176ac8]">
          <CalendarDays size={24} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-sm font-black text-[#102747]">
            Economic Calendar
          </div>

          <div className="mt-1 text-xs !leading-5 text-slate-500">
            Track key economic releases affecting the dollar.
          </div>
        </div>

        <ArrowRight
          size={19}
          className="shrink-0 text-[#176ac8]"
        />
      </Link>

      <Link
        href={LINKS.interestRates}
        className="group !flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-4 !no-underline hover:border-blue-400"
      >
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#176ac8]">
          <Landmark size={24} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-sm font-black text-[#102747]">
            Global Interest Rates
          </div>

          <div className="mt-1 text-xs !leading-5 text-slate-500">
            Compare major central bank policies.
          </div>
        </div>

        <ArrowRight
          size={19}
          className="shrink-0 text-[#176ac8]"
        />
      </Link>
    </div>
  );
}

/* =========================================================
   DXY CHART ACCESS
========================================================= */


/* =========================================================
   DXY BROKER SHOWCASE
   TWO BROKERS — HORIZONTAL PRODUCT DESIGN
========================================================= */

function DXYBrokerShowcase({
  brokers,
}: {
  brokers: Broker[];
}) {
  if (!brokers.length) return null;

  return (
    <aside
      dir="ltr"
      className="!my-7 overflow-hidden rounded-2xl border border-[#dce6ef] bg-[#f5f8fc]"
    >
      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10">
          <ChartCandlestick
            size={26}
            className="text-[#e8bd64]"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-base font-black !text-white sm:text-xl">
            Brokers Offering US Dollar Index Trading
          </div>

          <div className="mt-1 text-xs !leading-6 text-blue-100">
            Compare DXY symbols and instrument types
            offered by selected brokers.
          </div>
        </div>
      </div>

      <div
        className={`grid grid-cols-1 items-stretch gap-3 p-3 sm:p-4 ${
          brokers.length === 2
            ? "lg:grid-cols-2"
            : ""
        }`}
      >
        {BROKER_SELECTION.map((item) => {
          const broker = brokers.find(
            (b) => b.slug === item.slug
          );

          if (!broker) return null;

          const rating = formatRating(broker.rating);

          return (
            <div
              key={broker.slug}
              className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
            >
              {/* LOGO AND RATING */}

              <div className="flex min-w-0 items-center gap-3 border-b border-[#e4ebf2] px-3 py-3 sm:px-4">
                <Link
                  href={`/en/brokers/${broker.slug}`}
                  aria-label={`${item.name} broker review`}
                  className="!flex h-[90px] min-w-0 flex-1 items-center justify-center overflow-hidden !no-underline sm:h-[100px]"
                >
                  {broker.logo ? (
                    <img
                      src={broker.logo}
                      alt={`${item.name} logo`}
                      loading="lazy"
                      className={`!m-0 !block !max-w-full !max-h-none !rounded-none object-contain ${
                        broker.slug === "exness"
                          ? "!h-[72px] !w-[190px]"
                          : "!h-[92px] !w-[235px]"
                      }`}
                    />
                  ) : (
                    <span className="text-xl font-black text-[#102747]">
                      {item.name}
                    </span>
                  )}
                </Link>

                {rating && (
                  <div className="flex min-h-[66px] w-[80px] shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] px-2 py-2.5 sm:w-[105px]">
                    <div className="flex items-center gap-1 text-[23px] font-black !leading-none text-[#176ac8]">
                      {rating}

                      <span className="text-sm text-amber-500">
                        ★
                      </span>
                    </div>

                    <div className="mt-1.5 text-center text-[9px] font-bold !leading-4 text-slate-500 sm:text-[10px]">
                      Broker Alarab Rating
                    </div>
                  </div>
                )}
              </div>

              {/* INSTRUMENT DETAILS */}

              <div className="flex flex-1 flex-col p-3 sm:p-4">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-3">
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-bold text-slate-500">
                      Financial Instrument
                    </div>

                    <div className="mt-1 text-xs font-black !leading-6 text-[#102747] sm:text-sm">
                      {item.instrument}
                    </div>
                  </div>

                  <div className="rounded-lg bg-[#102747] px-4 py-2 text-base font-black tracking-wider text-white">
                    {item.symbol}
                  </div>
                </div>

                <div className="mt-3 flex flex-1 items-start gap-2 px-1 text-[13px] !leading-7 text-slate-600">
                  <CheckCircle2
                    size={17}
                    className="mt-1 shrink-0 text-emerald-600"
                  />

                  {item.description}
                </div>

                <div className="mt-3 px-1 text-xs">
                  <SourceLink href={item.officialUrl}>
                    {item.officialLabel}
                  </SourceLink>
                </div>

                {/* ACTION BUTTONS */}

                <div
                  className={`mt-4 grid gap-2 ${
                    validReferral(broker.real_account_url)
                      ? "grid-cols-2"
                      : "grid-cols-1"
                  }`}
                >
                  <Link
                    href={`/en/brokers/${broker.slug}`}
                    className="!flex min-h-[44px] items-center justify-center gap-1 rounded-lg border border-[#176ac8] px-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-sm"
                  >
                    Read Review

                    <ArrowRight size={15} />
                  </Link>

                  {validReferral(
                    broker.real_account_url
                  ) && (
                    <a
                      href={broker.real_account_url!}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="!flex min-h-[44px] items-center justify-center gap-1 rounded-lg bg-[#176ac8] px-2 text-center text-[12px] font-black !text-white !no-underline hover:bg-blue-700 sm:text-sm"
                    >
                      Open Account

                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-start gap-2 border-t border-[#dce6ef] bg-white px-4 py-3 text-[11px] !leading-6 text-slate-500">
        <Info
          size={15}
          className="mt-1 shrink-0 text-[#176ac8]"
        />

        <span>
          DXY availability and trading specifications
          may vary by legal entity, account type,
          jurisdiction and platform. Broker Alarab
          may receive compensation through certain
          registration links.
        </span>
      </div>
    </aside>
  );
}

/* =========================================================
   DXY VS FED BROAD DOLLAR INDEX
========================================================= */

function IndexComparison() {
  const items = [
    {
      title: "Traditional US Dollar Index",

      symbol: "DXY",

      organization: "ICE",

      features: [
        "Consists of six major currencies.",
        "Uses fixed currency weights.",
        "The euro represents 57.6% of the index.",
        "Widely followed in forex technical analysis.",
      ],
    },
    {
      title: "Broad US Dollar Index",

      symbol: "Broad Dollar Index",

      organization: "Federal Reserve",

      features: [
        "Covers a broader range of trading partners.",
        "Currency weights are updated using trade data.",
        "Includes economies not represented in DXY.",
        "Useful for macroeconomic and trade analysis.",
      ],
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <div
          key={item.symbol}
          className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
        >
          <div className="bg-[#102747] p-4 text-center">
            <div className="text-lg font-black !text-white">
              {item.symbol}
            </div>

            <div className="mt-1 text-xs text-blue-100">
              {item.title}
            </div>

            <div className="mt-2 text-xs font-bold text-[#e8bd64]">
              {item.organization}
            </div>
          </div>

          <div className="space-y-3 p-4">
            {item.features.map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-2 text-[13px] !leading-6 text-slate-600"
              >
                <CheckCircle2
                  size={17}
                  className="mt-0.5 shrink-0 text-[#176ac8]"
                />

                {feature}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   COMMON MISTAKES
========================================================= */

function CommonMistakes() {
  const items = [
    {
      mistake:
        "Assuming DXY Measures Universal Dollar Strength",

      correction:
        "Identify which currencies are driving the index, particularly the euro because of its dominant weighting.",
    },
    {
      mistake:
        "Treating DXY and EUR/USD as Independent Signals",

      correction:
        "EUR/USD is a major component of the DXY formula. Both movements may reflect the same underlying market development.",
    },
    {
      mistake:
        "Assuming Gold Always Moves Against DXY",

      correction:
        "Consider real yields, safe-haven demand and global economic uncertainty alongside the dollar.",
    },
    {
      mistake:
        "Comparing Different Chart Timeframes",

      correction:
        "Evaluate index and currency pair movements over comparable time periods.",
    },
    {
      mistake:
        "Ignoring Counterpart Currency Fundamentals",

      correction:
        "Decisions by the ECB, Bank of Japan and other central banks can cause individual pairs to diverge from DXY.",
    },
    {
      mistake:
        "Overlooking Repeated US Dollar Exposure",

      correction:
        "Multiple forex positions can create concentrated exposure to the same US dollar movement rather than true diversification.",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <div
          key={item.mistake}
          className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
        >
          <div className="flex items-start gap-2 border-b border-rose-100 bg-rose-50 p-3">
            <CircleAlert
              size={18}
              className="mt-0.5 shrink-0 text-rose-600"
            />

            <div className="text-[13px] font-black !leading-6 text-rose-800">
              {item.mistake}
            </div>
          </div>

          <div className="flex items-start gap-2 p-3">
            <CheckCircle2
              size={17}
              className="mt-1 shrink-0 text-emerald-600"
            />

            <div className="text-xs !leading-7 text-slate-600">
              {item.correction}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

function ArticleSources() {
  return (
    <div className="!my-5 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">
      {sources.map((source, index) => (
        <div
          key={source.url}
          className="flex items-center gap-3 border-b border-[#e4ebf2] p-3 last:border-0"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-xs font-black text-[#176ac8]">
            {index + 1}
          </div>

          <div className="min-w-0 flex-1 text-xs !leading-6 sm:text-sm">
            <SourceLink href={source.url}>
              {source.title}
            </SourceLink>
          </div>
        </div>
      ))}

      <div className="border-t border-[#dce6ef] bg-[#f5f8fc] px-3 py-3 text-center text-[11px] !leading-6 text-slate-500">
        Sources reviewed on December 20, 2026.
        Illustrative calculations and analytical
        examples prepared by the Broker Alarab
        Editorial Team.
      </div>
    </div>
  );
}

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
   MAIN ARTICLE PAGE
========================================================= */

export default async function USDollarIndexPage() {
  const brokers = await getBrokers();

  return (
    <ArticleLayout
      language="en"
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
            The{" "}
            <Strong>
              US Dollar Index (DXY)
            </Strong>{" "}
            is one of the most closely followed
            indicators in the forex market. It
            measures the performance of the US
            dollar against a weighted basket
            of major currencies and provides
            insight into broader currency
            market developments.
          </Paragraph>

          <Paragraph>
            However, a rising Dollar Index does
            not necessarily mean that the US
            dollar is strengthening against
            every currency. Similarly, a falling
            DXY does not automatically indicate
            higher gold prices or stronger
            non-dollar currencies.
          </Paragraph>

          <Paragraph>
            This Broker Alarab guide examines
            how DXY is calculated, its currency
            composition, its relationship with
            major forex pairs, and how it can
            be incorporated into a broader
            financial market analysis.
          </Paragraph>
        </>
      }
    >

      {/* =====================================================
          SECTION 1 — WHAT IS DXY?
      ===================================================== */}

      <ArticleSection
        id="what-is-dxy"
        title="What Is the US Dollar Index (DXY)?"
      >
        <Paragraph>
          The US Dollar Index, commonly
          referred to as DXY or USDX, measures
          changes in the value of the United
          States dollar against a weighted
          basket of six major foreign currencies.
        </Paragraph>

        <Paragraph>
          The index was introduced in March
          1973 following the transition toward
          floating exchange rates. It was
          established with a base value of
          100 and is administered by ICE Data
          Indices using a defined calculation
          methodology.
        </Paragraph>

        <DXYQuickSummary />

        <SubHeading>
          What Do US Dollar Index Levels Mean?
        </SubHeading>

        <Paragraph>
          A DXY reading of 105 indicates
          that the index is 5% above its
          original base value. A reading
          of 95 indicates that it is 5%
          below that base.
        </Paragraph>

        <Paragraph>
          These levels do not represent
          the exchange rate of the dollar
          against a single currency. Nor
          does a reading above 100
          automatically mean the dollar
          is overvalued, or a reading
          below 100 mean it is undervalued.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 2 — INDEX COMPOSITION
      ===================================================== */}

      <ArticleSection
        id="index-composition"
        title="US Dollar Index Currency Composition and Weights"
      >
        <Paragraph>
          DXY consists of six currencies
          with unequal weights. The euro
          accounts for the largest share,
          followed by the Japanese yen
          and British pound.
        </Paragraph>

        <CurrencyWeights />

        <SubHeading>
          Why Does the Euro Have the Largest Influence?
        </SubHeading>

        <Paragraph>
          With a weighting of 57.6%,
          the euro dominates the US
          Dollar Index. Significant euro
          weakness can therefore push
          DXY higher even when the dollar
          remains relatively stable against
          other component currencies.
        </Paragraph>

        <Paragraph>
          This is particularly important
          when analyzing EUR/USD because
          its relationship with DXY is
          not purely economic. It is also
          directly embedded in the index's
          mathematical construction.
        </Paragraph>

        <Note title="Important Currencies Not Included in DXY">
          The Australian dollar, Chinese
          yuan, New Zealand dollar and
          Mexican peso are not included
          in the traditional US Dollar
          Index. Consequently, DXY does
          not fully represent the dollar's
          performance against every major
          international trading partner.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 3 — INDEX CALCULATION
      ===================================================== */}

      <ArticleSection
        id="index-calculation"
        title="How Is the US Dollar Index Calculated?"
      >
        <Paragraph>
          The US Dollar Index is calculated
          using a weighted geometric average
          of six currency exchange rates.
          Each exchange rate is assigned
          an exponent corresponding to its
          weight, while a normalization
          constant connects the calculation
          to the original base value.
        </Paragraph>

        <div className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef]">
          <div className="bg-[#102747] px-4 py-3 font-black !text-white">
            Official US Dollar Index Formula
          </div>

          <div
            dir="ltr"
            className="space-y-2 bg-[#f5f8fc] px-3 py-5 text-center font-mono text-xs font-bold !leading-8 text-[#102747] sm:text-sm"
          >
            <div>
              DXY = 50.14348112
            </div>

            <div>
              × (EUR/USD)<sup>-0.576</sup>
              {" × "}
              (USD/JPY)<sup>0.136</sup>
            </div>

            <div>
              × (GBP/USD)<sup>-0.119</sup>
              {" × "}
              (USD/CAD)<sup>0.091</sup>
            </div>

            <div>
              × (USD/SEK)<sup>0.042</sup>
              {" × "}
              (USD/CHF)<sup>0.036</sup>
            </div>
          </div>
        </div>

        <SubHeading>
          Broker Alarab's Currency Sensitivity Analysis
        </SubHeading>

        <Paragraph>
          To demonstrate the practical
          implications of the index weights,
          we can calculate how DXY would
          theoretically respond if one
          component currency appreciated
          by 1% against the US dollar
          while the other five remained
          unchanged.
        </Paragraph>

        <SensitivityAnalysis />

        <Paragraph>
          The calculation shows that a
          1% appreciation in the euro,
          with all other components
          unchanged, would reduce DXY
          by approximately 0.572%.
        </Paragraph>

        <Paragraph>
          The same percentage appreciation
          in the Japanese yen or Swiss
          franc would have a considerably
          smaller mathematical impact.
          In real markets, however, several
          currencies often move simultaneously,
          and the index reflects their
          combined weighted performance.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4 — ECONOMIC DRIVERS
      ===================================================== */}

      <ArticleSection
        id="dxy-drivers"
        title="What Moves the US Dollar Index?"
      >
        <Paragraph>
          The US Dollar Index responds
          to a wide range of economic
          and financial developments.
          Its movements reflect not only
          conditions in the United States
          but also changing economic
          expectations across the other
          economies represented in the index.
        </Paragraph>

        <EconomicDrivers />

        <SubHeading>
          Why Interest Rate Expectations Matter
        </SubHeading>

        <Paragraph>
          The US dollar can sometimes
          strengthen after a Federal
          Reserve interest rate cut.
          This may occur if the cut is
          smaller than financial markets
          expected or if policymakers
          indicate that future monetary
          easing will be more limited.
        </Paragraph>

        <Paragraph>
          Consequently, actual economic
          releases should be considered
          alongside market expectations
          and the broader outlook for
          monetary policy.
        </Paragraph>

        <Paragraph>
          Our analysis of{" "}
          <InternalLink href={LINKS.interestForecast}>
            US interest rate forecasts
          </InternalLink>
          {" "}provides additional context
          for understanding how monetary
          policy expectations can influence
          dollar strength.
        </Paragraph>

        <MarketTools />
      </ArticleSection>

      {/* =====================================================
          SECTION 5 — FOREX PAIRS
      ===================================================== */}

      <ArticleSection
        id="forex-pairs"
        title="How Does the US Dollar Index Affect Forex Pairs?"
      >
        <Paragraph>
          The relationship between DXY
          and forex currency pairs depends
          partly on whether the US dollar
          is the base currency or the
          quote currency.
        </Paragraph>

        <Paragraph>
          Broad dollar appreciation can
          provide upward support for
          pairs where USD is the base
          currency, while placing downward
          pressure on pairs where USD
          is the quote currency.
        </Paragraph>

        <ForexPairsTable />

        <SubHeading>
          The Relationship Between DXY and EUR/USD
        </SubHeading>

        <Paragraph>
          Because the euro accounts for
          the largest share of the US
          Dollar Index, EUR/USD has a
          strong inverse mathematical
          relationship with DXY, assuming
          other components remain unchanged.
        </Paragraph>

        <Paragraph>
          However, a 1% decline in DXY
          does not necessarily imply a
          1% increase in EUR/USD. The
          index also reflects the movements
          of its five remaining currencies.
        </Paragraph>

        <SubHeading>
          The Relationship Between DXY and USD/JPY
        </SubHeading>

        <Paragraph>
          USD/JPY is particularly sensitive
          to interest rate and bond yield
          differentials between the United
          States and Japan.
        </Paragraph>

        <Paragraph>
          The pair may decline even when
          DXY rises if Bank of Japan
          policy or increasing demand
          for the Japanese yen offsets
          broader US dollar strength.
        </Paragraph>

        <SubHeading>
          Forex Pairs Outside the DXY Basket
        </SubHeading>

        <Paragraph>
          AUD/USD and NZD/USD are not
          direct components of DXY.
          Nevertheless, they may respond
          to broad US dollar movements
          alongside commodity prices,
          Chinese economic activity,
          global risk sentiment and
          domestic monetary policy.
        </Paragraph>

        <Paragraph>
          Asian currencies such as the
          Indonesian rupiah, Malaysian
          ringgit and Thai baht may also
          be influenced by global dollar
          strength and international
          capital flows, despite not being
          included in the index.
        </Paragraph>

        <Note title="Avoid Double-Counting Market Signals">
          A rising DXY and falling EUR/USD
          should not automatically be
          interpreted as two independent
          confirmations. EUR/USD is
          directly incorporated into
          the mathematical calculation
          of DXY.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6 — MARKET SCENARIOS
      ===================================================== */}

      <ArticleSection
        id="market-scenarios"
        title="Practical Scenarios for Understanding DXY Movements"
      >
        <Paragraph>
          The direction of the US Dollar
          Index alone does not reveal
          whether the dollar is gaining
          strength broadly or whether
          its movement is driven mainly
          by weakness in a single
          component currency.
        </Paragraph>

        <MarketScenarios />

        <SubHeading>
          Calculation Example: When Three
          Currency Pairs Move Differently
        </SubHeading>

        <Paragraph>
          Assume the US Dollar Index
          starts at 100. EUR/USD falls
          by 1%, USD/JPY declines by
          0.5%, and GBP/USD rises by
          0.3%, while the other component
          exchange rates remain unchanged.
        </Paragraph>

        <div className="!my-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            {
              pair: "EUR/USD",
              value: "-1.00%",
              color: "text-rose-600",
            },
            {
              pair: "USD/JPY",
              value: "-0.50%",
              color: "text-rose-600",
            },
            {
              pair: "GBP/USD",
              value: "+0.30%",
              color: "text-emerald-600",
            },
            {
              pair: "DXY",
              value: `+${(
                (
                  Math.pow(0.99, -0.576) *
                    Math.pow(0.995, 0.136) *
                    Math.pow(1.003, -0.119) -
                  1
                ) *
                100
              ).toFixed(3)}%`,

              color: "text-emerald-600",
            },
          ].map((item) => (
            <div
              key={item.pair}
              className="rounded-xl border border-[#dce6ef] bg-[#f5f8fc] px-2 py-4 text-center"
            >
              <div className="text-xs font-black text-[#102747] sm:text-sm">
                {item.pair}
              </div>

              <div
                className={`mt-2 text-xl font-black ${item.color}`}
              >
                {item.value}
              </div>
            </div>
          ))}
        </div>

        <Paragraph>
          In this hypothetical example,
          DXY rises despite the US dollar
          weakening against both the
          Japanese yen and British pound.
          This happens because the heavily
          weighted euro decline outweighs
          the effects of the other two
          currency movements.
        </Paragraph>

        <Paragraph>
          The example illustrates why a
          rising US Dollar Index should
          not be interpreted as universal
          dollar strength across every
          currency pair.
        </Paragraph>

        <Note title="Calculation Methodology">
          These scenarios are hypothetical
          examples calculated using the
          official weighted geometric
          formula. They are not historical
          market observations, statistical
          correlation results or forecasts.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 7 — GOLD AND GLOBAL MARKETS
      ===================================================== */}

      <ArticleSection
        id="gold-and-markets"
        title="How DXY Influences Gold and Global Financial Markets"
      >
        <Paragraph>
          The importance of the US Dollar
          Index extends beyond forex.
          Gold, oil, equities and other
          financial markets can also be
          affected by changes in the
          value of the US dollar.
        </Paragraph>

        <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              title: "Gold",
              symbol: "XAU/USD",
              explanation:
                "Dollar strength can place downward pressure on gold, although real yields and safe-haven demand may alter this relationship.",
              style: "border-amber-200 bg-amber-50",
              symbolColor: "text-amber-700",
            },
            {
              title: "Crude Oil",
              symbol: "WTI / Brent",
              explanation:
                "A stronger dollar can increase oil costs for non-dollar buyers, although supply, demand and geopolitical risks also influence prices.",
              style: "border-slate-200 bg-slate-50",
              symbolColor: "text-slate-700",
            },
            {
              title: "US Equities",
              symbol: "S&P 500",
              explanation:
                "Dollar strength can affect internationally generated corporate earnings, while equity prices also depend on economic growth, profits and yields.",
              style: "border-blue-200 bg-blue-50",
              symbolColor: "text-[#176ac8]",
            },
          ].map((item) => (
            <div
              key={item.title}
              className={`rounded-xl border p-4 ${item.style}`}
            >
              <div className="font-black text-[#102747]">
                {item.title}
              </div>

              <div
                className={`mt-1 text-xs font-black ${item.symbolColor}`}
              >
                {item.symbol}
              </div>

              <div className="mt-3 text-xs !leading-7 text-slate-600">
                {item.explanation}
              </div>
            </div>
          ))}
        </div>

        <Paragraph>
          For a more detailed discussion
          of historical market behavior
          and periods when both assets
          have strengthened simultaneously,
          see our analysis of{" "}
          <InternalLink href={LINKS.goldDollar}>
            the relationship between gold
            and the US dollar
          </InternalLink>
          .
        </Paragraph>

        <Paragraph>
          Understanding{" "}
          <InternalLink href={LINKS.usYields}>
            how US Treasury yields affect gold
          </InternalLink>
          {" "}can also help explain
          why gold prices do not always
          move in the opposite direction
          to DXY.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8 — PRACTICAL ANALYSIS
      ===================================================== */}

      <ArticleSection
        id="using-dxy"
        title="How to Use the US Dollar Index in Forex Analysis"
      >
        <Paragraph>
          DXY is useful as a complementary
          analytical tool that provides
          context for US dollar movements
          and helps distinguish broader
          market developments from
          currency-specific factors.
        </Paragraph>

        <AnalysisWorkflow />

        <SubHeading>
          When Is DXY Particularly Important?
        </SubHeading>

        <Paragraph>
          The US Dollar Index often
          attracts greater attention during
          major US economic releases,
          including inflation reports,
          employment data and Federal
          Reserve announcements.
        </Paragraph>

        <Paragraph>
          Market participants also closely
          monitor the index during the
          New York session and the overlap
          between London and New York,
          when activity across major
          currency markets can increase.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <InternalLink href={LINKS.marketHours}>
            forex market hours tool
          </InternalLink>
          {" "}provides session opening times
          and market overlaps based on
          your local time zone.
        </Paragraph>

        <SubHeading>
          What Does Divergence Between DXY
          and a Currency Pair Mean?
        </SubHeading>

        <Paragraph>
          If DXY rises while USD/JPY
          remains stable or declines,
          this may indicate yen-specific
          strength or weakness elsewhere
          in the index basket.
        </Paragraph>

        <Paragraph>
          Such divergences can help
          distinguish broad dollar
          movements from developments
          affecting individual currencies.
          They do not, on their own,
          establish a reliable trading
          opportunity.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9 — DXY CHART AND TRADING BROKERS
      ===================================================== */}

      <ArticleSection
        id="trading-dxy"
        title="US Dollar Index Chart and How DXY Is Traded"
      >
        <Paragraph>
          Financial market participants
          can monitor the US Dollar Index
          without taking a position in a
          related financial instrument.
          Reference charts are available
          through market data and technical
          analysis platforms.
        </Paragraph>

        

        <SubHeading>
          How to Find DXY on a Trading Platform
        </SubHeading>

        <Paragraph>
          Brokers may list the US Dollar
          Index under symbols such as
          DXY, USDX or USDINDEX. The
          exact symbol and instrument
          availability depend on the
          provider.
        </Paragraph>

        <div className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">
          {[
            {
              icon: Search,
              text: "Open the instrument list or Market Watch window.",
            },
            {
              icon: DollarSign,
              text: "Search for the broker's US Dollar Index symbol.",
            },
            {
              icon: ChartCandlestick,
              text: "Open the instrument chart and select a timeframe.",
            },
            {
              icon: Layers,
              text: "Review contract specifications, instrument type, costs and expiration dates where applicable.",
            },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.text}
                className="flex items-center gap-3 border-b border-[#e4ebf2] p-3 last:border-0"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                  <Icon size={20} />
                </div>

                <div className="text-[13px] !leading-7 text-slate-600">
                  <span className="font-black text-[#102747]">
                    {index + 1}.
                  </span>{" "}
                  {item.text}
                </div>
              </div>
            );
          })}
        </div>

        <SubHeading>
          Forex Brokers Offering DXY Trading
        </SubHeading>

        <Paragraph>
          Certain forex and CFD brokers
          provide direct exposure to
          US Dollar Index movements
          through derivatives, rather
          than requiring exposure through
          an individual currency pair.
        </Paragraph>

        <Paragraph>
          Broker Alarab has identified
          the following two brokers
          with published DXY instrument
          information. Availability and
          contract terms may differ
          between regulated entities,
          account types and countries.
        </Paragraph>

        <DXYBrokerShowcase brokers={brokers} />

        <SubHeading>
          The Difference Between DXY and
          Tradable Dollar Index Contracts
        </SubHeading>

        <Paragraph>
          The US Dollar Index itself
          is a mathematical measure
          of currency performance.
          Tradable instruments may
          include CFDs linked to the
          index or CFDs based on
          its underlying futures contracts.
        </Paragraph>

        <Paragraph>
          Instrument prices may differ
          from the reference index
          because of pricing methods,
          bid-ask spreads, contract
          specifications and expiration
          dates.
        </Paragraph>

        <Paragraph>
          A broker's DXY chart should
          therefore not be assumed to
          match the reference index
          chart exactly at all times.
        </Paragraph>

        <Note title="Understanding DXY Contract Specifications">
          Important contract details include
          contract size, point value,
          spreads, margin requirements,
          applicable financing costs
          and expiration or rollover
          arrangements for futures-based
          instruments.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 10 — BROAD DOLLAR INDEX
      ===================================================== */}

      <ArticleSection
  id="trading-dxy"
  title="How to Trade the US Dollar Index (DXY)"
>
  <Paragraph>
    Certain forex brokers offer financial
    instruments linked to the US Dollar
    Index, allowing traders to monitor
    and analyze DXY movements directly
    through their trading platforms.
  </Paragraph>

  <SubHeading>
    How to Find DXY on a Trading Platform
  </SubHeading>

  <Paragraph>
    Brokers may list the US Dollar
    Index under symbols such as
    DXY, USDX or USDINDEX. The
    exact symbol and instrument
    availability depend on the provider.
  </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11 — COMMON MISTAKES
      ===================================================== */}

      <ArticleSection
        id="common-mistakes"
        title="Common Mistakes When Analyzing the US Dollar Index"
      >
        <Paragraph>
          Although DXY provides useful
          information about the US dollar,
          misunderstandings about its
          composition and relationship
          with other financial instruments
          can lead to inaccurate market
          interpretations.
        </Paragraph>

        <CommonMistakes />
      </ArticleSection>

      {/* =====================================================
          SECTION 12 — FAQ
      ===================================================== */}

      <ArticleSection
        id="faq"
        title="Frequently Asked Questions About DXY"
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
          SECTION 13 — CONCLUSION AND SOURCES
      ===================================================== */}

      <ArticleSection
        id="conclusion"
        title="Conclusion: Broker Alarab's Perspective on DXY"
      >
        <Paragraph>
          The US Dollar Index is an
          important tool for understanding
          currency market developments,
          but its analytical value extends
          beyond simply identifying whether
          the dollar is strengthening
          or weakening.
        </Paragraph>

        <Paragraph>
          The Broker Alarab Editorial
          Team considers the index's
          currency composition, the
          movements of its individual
          components, monetary policy
          expectations and bond yields
          to be important elements of
          a broader analytical framework.
        </Paragraph>

        <Paragraph>
          DXY should not be viewed as
          an independent or guaranteed
          trading signal, especially
          when assessing EUR/USD because
          of the euro's dominant weighting
          in the index calculation.
        </Paragraph>

        <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Link
            href={LINKS.usdForecast}
            className="!flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-4 !no-underline hover:border-blue-400"
          >
            <DollarSign
              size={25}
              className="shrink-0 text-[#176ac8]"
            />

            <div className="min-w-0 flex-1 text-sm font-black text-[#102747]">
              US Dollar Forecast 2027
            </div>

            <ArrowRight
              size={18}
              className="shrink-0 text-[#176ac8]"
            />
          </Link>

          <Link
            href={LINKS.eurUsdForecast}
            className="!flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-4 !no-underline hover:border-blue-400"
          >
            <TrendingUp
              size={25}
              className="shrink-0 text-[#176ac8]"
            />

            <div className="min-w-0 flex-1 text-sm font-black text-[#102747]">
              EUR/USD Forecast 2027
            </div>

            <ArrowRight
              size={18}
              className="shrink-0 text-[#176ac8]"
            />
          </Link>
        </div>

        <SubHeading>
          Official Sources
        </SubHeading>

        <ArticleSources />

        <Note title="Risk Disclosure">
          This article is provided for
          educational and informational
          purposes only and does not
          constitute an investment
          recommendation. Forex and
          CFD trading involve significant
          risk, and leveraged trading
          may result in the loss of capital.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}