import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Activity,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Gauge,
  Globe2,
  Clock3,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Layers3,
  Calculator,
  Scale,
  BookOpen,
  Building2,
  ExternalLink,
  CalendarDays,
  Landmark,
  Flame,
  Snowflake,
  Sun,
  Factory,
  Ship,
  Database,
  Zap,
  Thermometer,
  Fuel,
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
   ARTICLE CONFIGURATION
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "factors-affecting-natural-gas-prices";

const CATEGORY = "Markets & Economy";

const CATEGORY_HREF =
  "/en/articles/category/financial-markets-economy";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "What Factors Affect Natural Gas Prices?",

  seoTitle:
    "What Drives Natural Gas Prices? Key Market Factors",

  shortTitle:
    "Natural Gas Price Drivers",

  description:
    "Discover what drives natural gas prices, including supply and demand, weather, EIA storage reports, LNG exports, geopolitical risks and the differences between US, European and Asian gas markets.",

  subcategory: CATEGORY,

  articleType: "Energy Market Research",

  author: "Broker Alarab Research Team",

  published: "2026-12-30",
  modified: "2026-12-30",

  heroAlt:
    "Factors affecting natural gas prices including global energy supply and demand, natural gas storage, LNG exports and energy market infrastructure",

  heroCaption:
    "Natural gas prices reflect regional supply and demand, weather conditions, storage inventories, infrastructure constraints and international energy trade.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  oilTrading:
    "/en/articles/how-to-trade-oil-online",

  oilForecast:
    "/en/articles/oil-price-forecast-2027",

  opec:
    "/en/articles/how-opec-decisions-affect-oil-prices",

  dxy:
    "/en/articles/us-dollar-index-dxy",

  dollarForecast:
    "/en/articles/us-dollar-forecast-2027",

  inflation:
    "/en/articles/us-inflation-impact-on-gold",

  technicalAnalysis:
    "/en/articles/what-is-technical-analysis",

  fundamentalAnalysis:
    "/en/articles/what-is-fundamental-analysis",

  riskManagement:
    "/en/articles/forex-risk-money-management",

  vix:
    "/en/articles/vix-volatility-index",

  atr:
    "/en/articles/atr-indicator",

  slippage:
    "/en/articles/forex-slippage",

  leverage:
    "/en/articles/high-leverage-trading-risks",

  gaps:
    "/en/articles/price-gaps-trading",

  spread:
    "/en/articles/fixed-vs-variable-spread",

  calendar:
    "/en/tools/economic-calendar",

  interestRates:
    "/en/interest-rates",

  riskCalculator:
    "/en/tools/risk-calculator",

  xm:
    "/en/brokers/xm",
};

const SOURCES = {
  eiaFactors:
    "https://www.eia.gov/energyexplained/natural-gas/factors-affecting-natural-gas-prices.php",

  eiaStorage:
    "https://ir.eia.gov/ngs/ngs.html",

  eiaStorageSchedule:
    "https://ir.eia.gov/ngs/schedule.html",

  eiaHistorical:
    "https://www.eia.gov/dnav/ng/hist/rngwhhdA.htm",

  iea:
    "https://www.iea.org/reports/gas-market-lessons-from-the-2022-2023-energy-crisis",

  ieaCrisis:
    "https://www.iea.org/reports/gas-market-lessons-from-the-2022-2023-energy-crisis/anatomy-of-a-natural-gas-crisis",
};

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
    "Natural Gas",
    "Natural Gas Prices",
    "Energy Markets",
    "Henry Hub",
    "LNG",
    "Natural Gas Storage",
    "EIA",
    "TTF",
    "Energy Commodities",
    "Supply and Demand",
  ],

  keywords: [
    "factors affecting natural gas prices",
    "what drives natural gas prices",
    "why natural gas prices rise",
    "why natural gas prices fall",
    "natural gas price drivers",
    "natural gas supply and demand",
    "natural gas storage report",
    "EIA natural gas inventories",
    "natural gas inventory report time",
    "natural gas seasonality",
    "weather and natural gas prices",
    "natural gas prices in winter",
    "natural gas prices in summer",
    "Henry Hub natural gas prices",
    "European natural gas prices",
    "TTF natural gas",
    "JKM LNG prices",
    "LNG exports and natural gas prices",
    "natural gas and oil correlation",
    "natural gas and US dollar",
    "natural gas futures",
    "NGAS price drivers",
    "NATGAS analysis",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Natural Gas",
    },
    {
      "@type": "Thing",
      name: "Natural Gas Prices",
    },
    {
      "@type": "Thing",
      name: "Energy Markets",
    },
    {
      "@type": "Thing",
      name: "Henry Hub",
    },
    {
      "@type": "Thing",
      name: "Liquefied Natural Gas",
    },
    {
      "@type": "Thing",
      name: "Natural Gas Storage",
    },
    {
      "@type": "Thing",
      name: "Supply and Demand",
    },
  ],

  sources: [],
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "natural-gas-pricing",
    label: "How Are Natural Gas Prices Determined?",
  },
  {
    id: "global-gas-markets",
    label: "Henry Hub, TTF and JKM Gas Markets",
  },
  {
    id: "supply-demand",
    label: "Supply, Demand and Gas Production",
  },
  {
    id: "weather-seasonality",
    label: "Weather and Natural Gas Seasonality",
  },
  {
    id: "gas-inventories",
    label: "EIA Natural Gas Storage Report",
  },
  {
    id: "lng-exports",
    label: "LNG Exports and International Trade",
  },
  {
    id: "geopolitical-risks",
    label: "Geopolitical Risks and Supply Disruptions",
  },
  {
    id: "infrastructure",
    label: "Pipelines, Storage and Infrastructure",
  },
  {
    id: "gas-oil-correlation",
    label: "Natural Gas and Oil Price Correlation",
  },
  {
    id: "gas-dollar-correlation",
    label: "Natural Gas and the US Dollar",
  },
  {
    id: "economic-growth",
    label: "Economic Growth and Electricity Demand",
  },
  {
    id: "futures-markets",
    label: "Natural Gas Futures and Speculation",
  },
  {
    id: "historical-gas-prices",
    label: "Historical Gas Prices and Energy Crises",
  },
  {
    id: "gas-price-scenarios",
    label: "What Makes Natural Gas Prices Rise or Fall?",
  },
  {
    id: "monitoring-natural-gas",
    label: "How to Analyse Natural Gas Prices",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
];

/* =========================================================
   FAQ DATA
========================================================= */

const FAQS = [
  {
    question:
      "What are the main factors affecting natural gas prices?",

    answer:
      "Natural gas prices are primarily influenced by production, consumption, weather forecasts, storage inventories, LNG exports, pipeline capacity, geopolitical developments and demand from power generation and industrial users.",
  },
  {
    question:
      "What causes natural gas prices to rise?",

    answer:
      "Prices may rise when demand increases faster than available supply, particularly during cold winters, summer heatwaves, production disruptions, rising LNG exports or periods of unusually low storage inventories.",
  },
  {
    question:
      "Why do natural gas prices fall?",

    answer:
      "Natural gas prices can decline when production exceeds demand, storage inventories are plentiful, weather conditions are mild, export demand weakens or industrial consumption decreases.",
  },
  {
    question:
      "Are natural gas prices higher in winter?",

    answer:
      "Winter typically increases heating demand in colder regions. However, prices do not always rise during winter because seasonal demand may already be priced in, and sufficient production or storage can offset higher consumption.",
  },
  {
    question:
      "Why do natural gas prices sometimes increase in summer?",

    answer:
      "Hot weather can increase electricity demand for air conditioning. In markets that rely on gas-fired power plants, this may increase natural gas consumption despite lower heating demand.",
  },
  {
    question:
      "What is the EIA natural gas storage report?",

    answer:
      "The Weekly Natural Gas Storage Report is published by the US Energy Information Administration. It estimates working natural gas held in underground storage and provides weekly changes and comparisons with historical inventory levels.",
  },
  {
    question:
      "When is the EIA natural gas storage report released?",

    answer:
      "The report is normally released on Thursdays at 10:30 a.m. US Eastern Time. The schedule may change during public holidays or other exceptional circumstances.",
  },
  {
    question:
      "Are falling natural gas inventories bullish for prices?",

    answer:
      "A larger-than-expected inventory withdrawal may indicate a tighter market balance. However, the price response also depends on production, weather forecasts, export demand, existing market expectations and other developments.",
  },
  {
    question:
      "What is Henry Hub natural gas?",

    answer:
      "Henry Hub is a major natural gas trading and distribution hub in Louisiana. Its prices serve as a key benchmark for the US natural gas market and related futures contracts.",
  },
  {
    question:
      "Why are US and European natural gas prices different?",

    answer:
      "The markets have different domestic production levels, import requirements, storage conditions, transportation infrastructure and LNG capacity. Their benchmark prices also use different currencies and energy measurement units.",
  },
  {
    question:
      "How does LNG affect natural gas prices?",

    answer:
      "Liquefied natural gas connects regional energy markets through international shipping. Rising export demand can tighten the balance in exporting markets, while increased imports can improve supply availability in importing markets.",
  },
  {
    question:
      "Do natural gas and crude oil prices move together?",

    answer:
      "Not consistently. Both can respond to economic growth and geopolitical developments, but natural gas and crude oil have different supply chains, consumption patterns and market structures.",
  },
  {
    question:
      "Does the US dollar affect natural gas prices?",

    answer:
      "Exchange rate movements can influence import costs and purchasing power for natural gas buyers. However, regional production, storage, weather and consumption often play a more direct role in determining gas prices.",
  },
  {
    question:
      "Is natural gas more volatile than crude oil?",

    answer:
      "Natural gas can experience severe volatility because of weather-sensitive demand and limited short-term supply flexibility. Relative volatility depends on the market, measurement period, benchmark and financial instrument.",
  },
  {
    question:
      "What is the difference between natural gas spot prices and futures?",

    answer:
      "Spot prices relate to current or near-term delivery conditions, while futures prices relate to delivery or settlement at a specified future date. Seasonal demand, storage costs and market expectations may cause futures prices to differ.",
  },
  {
    question:
      "Where can I follow natural gas market data?",

    answer:
      "Natural gas market information is available through the US EIA, the International Energy Agency, economic calendars, weather forecasts and market data services covering regional benchmarks and natural gas futures.",
  },
];

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",

  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.question,

    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

/* =========================================================
   FEATURED BROKER DATA
========================================================= */

type FeaturedBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  real_account_url: string | null;
};

async function getFeaturedBroker(): Promise<
  FeaturedBroker | null
> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select("slug,name,name_en,logo,real_account_url")
      .eq("slug", "xm")
      .eq("publication_status", "published")
      .eq("is_full_review", true)
      .maybeSingle();

    if (error) {
      console.error(
        "[English Natural Gas XM Broker]",
        error.message
      );

      return null;
    }

    return data as FeaturedBroker | null;
  } catch (error) {
    console.error(
      "[English Natural Gas XM Broker]",
      error
    );

    return null;
  }
}

function getSafeExternalUrl(
  value: string | null | undefined
): string | null {
  if (!value) return null;

  try {
    const url = new URL(value);

    return url.protocol === "https:"
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

/* =========================================================
   REUSABLE COMPONENTS
========================================================= */

function ArticleLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="font-bold text-[#176ac8] underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  );
}

function Panel({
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
      dir="ltr"
      className="my-6 min-w-0 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#f4f7fa] sm:my-8 sm:rounded-2xl"
    >
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <span className="shrink-0 text-[#e1b95c]">
          {icon}
        </span>

        <h3 className="!m-0 !text-[14px] font-black !leading-6 !text-white sm:!text-[17px]">
          {title}
        </h3>
      </div>

      <div className="min-w-0 p-3 sm:p-5">
        {children}
      </div>

      {footer && (
        <div className="border-t border-[#dce5ed] px-3.5 py-3 text-[11px] leading-6 text-slate-500 sm:px-5 sm:text-[13px]">
          {footer}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   RESPONSIVE DATA TABLE
========================================================= */

function DataTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: ReactNode[][];
}) {
  return (
    <div
      dir="ltr"
      className="w-full min-w-0 overflow-hidden rounded-xl border border-slate-200"
    >
      {/* Desktop and tablet */}

      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full border-collapse text-[14px] leading-7 lg:text-[15px]">
          <thead className="bg-[#e7eef7]">
            <tr>
              {headers.map((header, index) => (
                <th
                  key={header}
                  scope="col"
                  className={`px-4 py-3.5 font-black text-[#102747] ${
                    index === 0
                      ? "text-left"
                      : "text-center"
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
                className={
                  rowIndex % 2 === 0
                    ? "bg-white"
                    : "bg-[#f7f9fb]"
                }
              >
                {row.map((cell, columnIndex) => (
                  <td
                    key={columnIndex}
                    className={`border-t border-slate-200 px-4 py-3.5 align-middle ${
                      columnIndex === 0
                        ? "text-left font-bold text-[#102747]"
                        : "text-center text-slate-700"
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

      {/* Compact mobile cards */}

      <div className="divide-y divide-slate-200 bg-white sm:hidden">
        {rows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className={`p-3 ${
              rowIndex % 2 === 0
                ? "bg-white"
                : "bg-[#f7f9fb]"
            }`}
          >
            <div className="mb-2 border-b border-slate-200 pb-2 text-[13px] font-black text-[#102747]">
              {row[0]}
            </div>

            <dl className="space-y-2">
              {row.slice(1).map((cell, index) => (
                <div
                  key={index}
                  className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-start gap-2 text-[12px] leading-6"
                >
                  <dt className="font-medium text-slate-500">
                    {headers[index + 1]}
                  </dt>

                  <dd className="!m-0 min-w-0 break-words text-center font-medium text-slate-700">
                    {cell}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   QUICK SUMMARY
========================================================= */

function QuickSummary() {
  const items = [
    {
      icon: <Flame size={23} />,
      value: "Henry Hub",
      label: "US Benchmark",
      description:
        "Major US natural gas reference price",
    },
    {
      icon: <Globe2 size={23} />,
      value: "TTF",
      label: "European Benchmark",
      description:
        "Dutch gas trading hub",
    },
    {
      icon: <Database size={23} />,
      value: "EIA",
      label: "Storage Data",
      description:
        "Weekly US inventory report",
    },
    {
      icon: <Ship size={23} />,
      value: "LNG",
      label: "Global Gas Trade",
      description:
        "Liquefied natural gas",
    },
  ];

  return (
    <Panel
      title="Natural Gas Markets at a Glance"
      icon={<Flame size={22} />}
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4 sm:gap-3">
        {items.map((item) => (
          <div
            key={item.label}
            className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
          >
            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-12 sm:w-12">
              {item.icon}
            </div>

            <div className="text-[11px] font-medium text-slate-500 sm:text-[13px]">
              {item.label}
            </div>

            <div className="my-1 break-words text-[16px] font-black text-[#102747] sm:text-[22px]">
              {item.value}
            </div>

            <div className="text-[11px] leading-5 text-slate-500 sm:text-[12px]">
              {item.description}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-lg border border-blue-100 bg-[#eaf3fd] p-3 text-[13px] leading-7 text-[#174c80] sm:text-[15px]">
        <strong>Key takeaway:</strong>{" "}
        There is no single universal
        natural gas price. Regional
        benchmarks reflect different
        production levels, storage
        conditions, transportation
        constraints and import requirements.
      </div>
    </Panel>
  );
}

/* =========================================================
   GLOBAL GAS MARKETS
========================================================= */

function GlobalGasMarkets() {
  const markets = [
    {
      region: "United States",
      symbol: "Henry Hub",
      unit: "USD/MMBtu",
      location: "Louisiana, United States",

      description:
        "A major pricing reference for US natural gas and related futures contracts.",

      color: "#176ac8",
    },
    {
      region: "Europe",
      symbol: "TTF",
      unit: "EUR/MWh",
      location: "Netherlands, Europe",

      description:
        "A major European gas benchmark influenced by regional supply, storage and import demand.",

      color: "#059669",
    },
    {
      region: "Northeast Asia",
      symbol: "JKM",
      unit: "USD/MMBtu",
      location: "Asian LNG Markets",

      description:
        "An important benchmark for spot LNG cargo prices in Northeast Asia.",

      color: "#b58b14",
    },
  ];

  return (
    <Panel
      title="Major Natural Gas Pricing Benchmarks"
      icon={<Globe2 size={22} />}
      footer="These benchmarks differ in market location, delivery structure, pricing currency and energy measurement units."
    >
      <div className="grid gap-3 md:grid-cols-3">
        {markets.map((market) => (
          <div
            key={market.symbol}
            className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div
              className="h-[3px]"
              style={{
                backgroundColor: market.color,
              }}
            />

            <div className="p-4 text-center">
              <div className="mb-2 text-[12px] font-bold text-slate-500 sm:text-[13px]">
                {market.region}
              </div>

              <div
                className="text-[23px] font-black sm:text-[29px]"
                style={{ color: market.color }}
              >
                {market.symbol}
              </div>

              <div className="mx-auto mt-2 inline-block rounded-lg bg-slate-100 px-3 py-1 text-[11px] font-bold text-[#102747]">
                {market.unit}
              </div>

              <div className="mt-3 text-[12px] font-bold text-[#102747] sm:text-[13px]">
                {market.location}
              </div>

              <div className="mt-2 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {market.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   SUPPLY AND DEMAND DIAGRAM
========================================================= */

function SupplyDemandDiagram() {
  const groups = [
    {
      title: "Increasing Supply",
      icon: <TrendingDown size={24} />,
      color: "#059669",

      items: [
        "Higher natural gas production",
        "Increasing imports",
        "Expanded pipeline capacity",
        "Abundant storage inventories",
        "Lower export demand",
      ],

      result: "Potential downward price pressure",
    },
    {
      title: "Increasing Demand",
      icon: <TrendingUp size={24} />,
      color: "#dc2626",

      items: [
        "Higher heating demand",
        "Increasing electricity consumption",
        "Industrial expansion",
        "Growing LNG exports",
        "Additional demand for storage injections",
      ],

      result: "Potential upward price pressure",
    },
  ];

  return (
    <Panel
      title="Supply and Demand in Natural Gas Markets"
      icon={<Scale size={22} />}
      footer="Illustrative relationships assume other factors remain unchanged. Actual prices reflect the combined effect of multiple market developments."
    >
      <div className="grid gap-3 md:grid-cols-2">
        {groups.map((group) => (
          <div
            key={group.title}
            className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div className="p-4 sm:p-5">
              <div
                className="mb-4 flex items-center gap-2 text-[15px] font-black sm:text-[17px]"
                style={{ color: group.color }}
              >
                {group.icon}

                {group.title}
              </div>

              <ul className="!m-0 space-y-3 !p-0">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex list-none items-start gap-2 text-[13px] leading-6 text-slate-700 sm:text-[14px]"
                  >
                    <CheckCircle2
                      size={16}
                      className="mt-1 shrink-0 text-[#176ac8]"
                    />

                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="border-t border-slate-100 px-3 py-3 text-center text-[12px] font-black sm:text-[14px]"
              style={{
                color: group.color,
                backgroundColor:
                  group.color === "#059669"
                    ? "#ecfdf5"
                    : "#fef2f2",
              }}
            >
              {group.result}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   NATURAL GAS SEASONALITY
========================================================= */

function SeasonalityChart() {
  const seasons = [
    {
      icon: <Snowflake size={22} />,
      title: "Winter",
      months: "December – February",

      description:
        "Higher heating requirements and storage withdrawals.",

      color: "#176ac8",
      background: "#eff6ff",
    },
    {
      icon: <Flame size={22} />,
      title: "Spring",
      months: "March – May",

      description:
        "Lower heating demand and the transition toward storage injections.",

      color: "#059669",
      background: "#ecfdf5",
    },
    {
      icon: <Sun size={22} />,
      title: "Summer",
      months: "June – August",

      description:
        "Potential increases in gas demand from electricity generation.",

      color: "#d97706",
      background: "#fffbeb",
    },
    {
      icon: <Database size={22} />,
      title: "Autumn",
      months: "September – November",

      description:
        "Winter preparation and monitoring of storage adequacy.",

      color: "#b45309",
      background: "#fff7ed",
    },
  ];

  return (
    <Panel
      title="Typical Seasonal Patterns in Natural Gas Demand"
      icon={<CalendarDays size={22} />}
      footer="Hypothetical seasonal demand pattern for a temperate Northern Hemisphere market. This is not a historical price chart or a guaranteed seasonal trading pattern."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-2 sm:p-5">
        <svg
          viewBox="0 0 640 260"
          role="img"
          aria-label="Illustrative seasonal natural gas demand pattern showing winter heating demand and potential summer electricity demand"
          className="!m-0 block h-auto w-full"
          style={{
            direction: "ltr",
          }}
        >
          <rect
            x="20"
            y="20"
            width="150"
            height="200"
            fill="#eff6ff"
          />

          <rect
            x="170"
            y="20"
            width="150"
            height="200"
            fill="#ecfdf5"
          />

          <rect
            x="320"
            y="20"
            width="150"
            height="200"
            fill="#fffbeb"
          />

          <rect
            x="470"
            y="20"
            width="150"
            height="200"
            fill="#fff7ed"
          />

          {[50, 90, 130, 170, 210].map((y) => (
            <line
              key={y}
              x1="20"
              y1={y}
              x2="620"
              y2={y}
              stroke="#dce4ee"
            />
          ))}

          <path
            d="
              M45 65
              C95 22 130 42 170 105
              S250 215 320 145
              S410 65 470 150
              S550 175 595 75
            "
            fill="none"
            stroke="#176ac8"
            strokeWidth="4.5"
            strokeLinecap="round"
          />

          {[
            { x: 95, text: "Winter" },
            { x: 245, text: "Spring" },
            { x: 395, text: "Summer" },
            { x: 545, text: "Autumn" },
          ].map((item) => (
            <text
              key={item.text}
              x={item.x}
              y="245"
              textAnchor="middle"
              fill="#102747"
              fontSize="16"
              fontWeight="700"
            >
              {item.text}
            </text>
          ))}
        </svg>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5 lg:grid-cols-4 sm:gap-3">
        {seasons.map((season) => (
          <div
            key={season.title}
            className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
          >
            <div
              className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-lg"
              style={{
                color: season.color,
                backgroundColor:
                  season.background,
              }}
            >
              {season.icon}
            </div>

            <div className="font-black text-[#102747]">
              {season.title}
            </div>

            <div className="mt-1 text-[11px] font-medium text-slate-500">
              {season.months}
            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
              {season.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   WEATHER INDICATORS
========================================================= */

function WeatherFactors() {
  return (
    <Panel
      title="Weather Indicators Used in Natural Gas Analysis"
      icon={<Thermometer size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-blue-200 bg-white p-4">
          <div className="mb-3 flex items-center gap-2 text-[15px] font-black text-[#176ac8] sm:text-[17px]">
            <Snowflake size={24} />

            Heating Degree Days
          </div>

          <div className="mb-3 rounded-lg bg-blue-50 p-3 text-center text-[15px] font-black text-[#176ac8]">
            HDD
          </div>

          <div className="text-[13px] leading-7 text-slate-600 sm:text-[14px]">
            Heating Degree Days provide a
            temperature-based measure of
            heating requirements. Higher
            HDD readings may be associated
            with greater natural gas
            consumption for heating.
          </div>
        </div>

        <div className="rounded-xl border border-amber-200 bg-white p-4">
          <div className="mb-3 flex items-center gap-2 text-[15px] font-black text-amber-700 sm:text-[17px]">
            <Sun size={24} />

            Cooling Degree Days
          </div>

          <div className="mb-3 rounded-lg bg-amber-50 p-3 text-center text-[15px] font-black text-amber-700">
            CDD
          </div>

          <div className="text-[13px] leading-7 text-slate-600 sm:text-[14px]">
            Cooling Degree Days measure
            temperature-related cooling
            requirements. Higher CDD
            readings may increase electricity
            demand and gas consumption
            by power generators.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   GAS STORAGE EXAMPLE
========================================================= */

function StorageReportExample() {
  const previousStorage = 2800;

  const expectedChange = -70;

  const actualChange = -100;

  const currentStorage =
    previousStorage + actualChange;

  const difference =
    actualChange - expectedChange;

  const formatSigned = (value: number) =>
    `${value >= 0 ? "+" : ""}${value}`;

  return (
    <Panel
      title="EIA Natural Gas Storage Report: Worked Example"
      icon={<Database size={22} />}
      footer="All figures are hypothetical and are presented for educational purposes. They do not represent an actual economic release or a price forecast."
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {[
          {
            title: "Previous Storage",
            value:
              previousStorage.toLocaleString("en-US"),
            color: "#102747",
          },
          {
            title: "Forecast Change",
            value: formatSigned(expectedChange),
            color: "#176ac8",
          },
          {
            title: "Actual Change",
            value: formatSigned(actualChange),
            color: "#dc2626",
          },
          {
            title: "Current Storage",
            value:
              currentStorage.toLocaleString("en-US"),
            color: "#102747",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
          >
            <div className="text-[11px] font-medium text-slate-500 sm:text-[13px]">
              {item.title}
            </div>

            <div
              className="mt-2 text-[22px] font-black sm:text-[28px]"
              style={{ color: item.color }}
            >
              {item.value}
            </div>

            <div className="mt-1 text-[10px] text-slate-500 sm:text-[12px]">
              Bcf
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
        <div className="mb-3 text-center text-[13px] font-bold text-slate-600 sm:text-sm">
          Expected vs Actual Withdrawal
        </div>

        <div className="space-y-4">
          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2 text-[12px] font-bold text-[#102747] sm:text-[14px]">
              <span>Expected Withdrawal</span>

              <span className="shrink-0">
                70 Bcf
              </span>
            </div>

            <div className="h-7 overflow-hidden rounded-lg bg-slate-100">
              <div className="h-full w-[70%] rounded-lg bg-[#176ac8]" />
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2 text-[12px] font-bold text-[#102747] sm:text-[14px]">
              <span>Actual Withdrawal</span>

              <span className="shrink-0">
                100 Bcf
              </span>
            </div>

            <div className="h-7 overflow-hidden rounded-lg bg-slate-100">
              <div className="h-full w-full rounded-lg bg-red-600" />
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          <div className="rounded-lg bg-[#edf4fc] p-3 text-center">
            <div className="text-[12px] font-bold text-slate-600">
              Inventory Surprise
            </div>

            <div className="mt-1 text-[21px] font-black text-[#176ac8]">
              {formatSigned(difference)} Bcf
            </div>
          </div>

          <div className="rounded-lg bg-amber-50 p-3 text-center">
            <div className="text-[12px] font-bold text-amber-800">
              Potential Interpretation
            </div>

            <div className="mt-1 text-[14px] font-black leading-6 text-amber-800">
              Larger-than-Expected Withdrawal
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 rounded-lg border border-blue-100 bg-[#eaf3fd] p-3 text-[12px] leading-7 text-[#174c80] sm:text-[14px]">
        Storage decreased by 100 Bcf
        compared with an expected
        withdrawal of 70 Bcf. This
        may indicate a tighter market
        balance than previously
        anticipated.
      </div>
    </Panel>
  );
}

/* =========================================================
   STORAGE REACTION TABLE
========================================================= */

function StorageReactionTable() {
  return (
    <Panel
      title="How to Interpret Natural Gas Inventory Surprises"
      icon={<BarChart3 size={22} />}
      footer="Possible interpretations assume other market conditions remain unchanged. Inventory surprises do not guarantee a particular price response."
    >
      <DataTable
        headers={[
          "Forecast",
          "Actual",
          "Potential Interpretation",
        ]}
        rows={[
          [
            "-70 Bcf",
            "-100 Bcf",

            <span
              key="r1"
              className="font-bold text-emerald-700"
            >
              Larger-than-expected withdrawal
            </span>,
          ],
          [
            "-70 Bcf",
            "-40 Bcf",

            <span
              key="r2"
              className="font-bold text-red-600"
            >
              Smaller-than-expected withdrawal
            </span>,
          ],
          [
            "+50 Bcf",
            "+80 Bcf",

            <span
              key="r3"
              className="font-bold text-red-600"
            >
              Larger-than-expected injection
            </span>,
          ],
          [
            "+50 Bcf",
            "+25 Bcf",

            <span
              key="r4"
              className="font-bold text-emerald-700"
            >
              Smaller-than-expected injection
            </span>,
          ],
          [
            "+50 Bcf",
            "+50 Bcf",
            "Release matches expectations",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   INTERNATIONAL RELEASE TIMES
========================================================= */

function StorageReleaseTimes() {
  return (
    <Panel
      title="EIA Natural Gas Storage Report Release Times"
      icon={<Clock3 size={22} />}
      footer={
        <>
          Standard Thursday release times
          based on US Eastern daylight
          and standard time. Holiday
          schedules may differ. See the{" "}
          <a
            href={SOURCES.eiaStorageSchedule}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#176ac8] hover:underline"
          >
            official EIA release schedule
          </a>
          .
        </>
      }
    >
      <DataTable
        headers={[
          "Location",
          "US Daylight Time",
          "US Standard Time",
        ]}
        rows={[
          [
            "New York",
            "10:30",
            "10:30",
          ],
          [
            "UTC",
            "14:30",
            "15:30",
          ],
          [
            "Saudi Arabia",
            "17:30",
            "18:30",
          ],
          [
            "United Arab Emirates",
            "18:30",
            "19:30",
          ],
          [
            "Thailand",
            "21:30",
            "22:30",
          ],
          [
            "Indonesia (Jakarta)",
            "21:30",
            "22:30",
          ],
          [
            "Singapore",
            "22:30",
            "23:30",
          ],
          [
            "Malaysia",
            "22:30",
            "23:30",
          ],
          [
            "Hong Kong",
            "22:30",
            "23:30",
          ],
        ]}
      />

      <div className="mt-3 rounded-lg border border-blue-100 bg-[#eaf3fd] p-3 text-[12px] leading-6 text-[#174c80] sm:text-[13px]">
        All times use a 24-hour clock.
        Other countries may have
        additional time zones or
        daylight saving arrangements.
      </div>
    </Panel>
  );
}

/* =========================================================
   LNG SUPPLY CHAIN
========================================================= */

function LngSupplyChain() {
  const steps = [
    {
      icon: <Flame size={23} />,
      title: "Production",

      description:
        "Extraction and processing of natural gas.",
    },
    {
      icon: <Snowflake size={23} />,
      title: "Liquefaction",

      description:
        "Cooling natural gas into liquid form.",
    },
    {
      icon: <Ship size={23} />,
      title: "Shipping",

      description:
        "Transporting LNG in specialised vessels.",
    },
    {
      icon: <Factory size={23} />,
      title: "Regasification",

      description:
        "Converting LNG back into gaseous form.",
    },
    {
      icon: <Zap size={23} />,
      title: "Consumption",

      description:
        "Delivering gas to industrial and energy users.",
    },
  ];

  return (
    <Panel
      title="The LNG Supply Chain"
      icon={<Ship size={22} />}
    >
      <div className="grid grid-cols-2 gap-2.5 md:grid-cols-3 xl:grid-cols-5">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className={`relative min-w-0 rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4 ${
              index === steps.length - 1
                ? "col-span-2 md:col-span-1"
                : ""
            }`}
          >
            <div className="absolute left-2 top-2 flex h-5 w-5 items-center justify-center rounded bg-[#eaf2fb] text-[10px] font-bold text-[#176ac8]">
              {index + 1}
            </div>

            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">
              {step.icon}
            </div>

            <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
              {step.title}
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
              {step.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   FEATURED XM BROKER CARD
========================================================= */

function FeaturedBrokerCard({
  broker,
}: {
  broker: FeaturedBroker | null;
}) {
  if (!broker) return null;

  const accountUrl =
    getSafeExternalUrl(broker.real_account_url);

  const displayName =
    broker.name_en || broker.name || "XM";

  const reviewHref =
    `/en/brokers/${broker.slug}`;

  return (
    <aside
      dir="ltr"
      aria-label="Explore XM"
      className="relative my-6 min-w-0 overflow-hidden rounded-xl border border-[#29415e] bg-gradient-to-r from-[#174572] via-[#102747] to-[#0b1d31] shadow-sm sm:my-7 sm:rounded-2xl"
    >
      <div className="h-[2px] bg-gradient-to-r from-[#e1b95c] via-[#f6d979] to-[#b88d39]" />

      <div className="grid min-w-0 grid-cols-1 items-center gap-3 p-3 sm:p-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-5">
        {/* Company logo and information */}

        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <Link
            href={reviewHref}
            className="flex h-[58px] w-[88px] shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-2 !no-underline sm:h-[76px] sm:w-[126px] sm:rounded-xl"
          >
            {broker.logo ? (
              <img
                src={broker.logo}
                alt={`${displayName} logo`}
                loading="lazy"
                decoding="async"
                className="!m-0 !block !h-full !w-full !max-w-full !rounded-none object-contain md:origin-center md:scale-[1.45]"
              />
            ) : (
              <span className="text-[17px] font-black text-[#102747]">
                {displayName}
              </span>
            )}
          </Link>

          <div className="min-w-0 flex-1">
            <div className="mb-1 text-[10px] font-bold text-[#e1b95c] sm:text-[12px]">
              Explore the Broker
            </div>

            <div className="text-[19px] font-black leading-tight text-white sm:text-[24px]">
              {displayName}
            </div>

            <div className="mt-1 hidden text-[12px] leading-6 text-blue-100 sm:block lg:text-[13px]">
              Explore XM&apos;s trading accounts,
              platforms and natural gas or
              energy instruments available
              under the relevant account
              and legal entity.
            </div>
          </div>
        </div>

        {/* Compact review and account buttons */}

        <div
          className={`grid min-w-0 gap-2 ${
            accountUrl
              ? "grid-cols-2"
              : "grid-cols-1"
          } lg:w-[300px]`}
        >
          <Link
            href={reviewHref}
            className="flex min-h-[39px] min-w-0 items-center justify-center gap-1.5 rounded-lg border border-white/25 bg-white/5 px-2 !text-[12px] font-bold !text-white !no-underline transition hover:bg-white/10 sm:min-h-[43px] sm:!text-[13px]"
          >
            Read Review

            <ArrowUpRight
              size={14}
              className="shrink-0"
            />
          </Link>

          {accountUrl && (
            <a
              href={accountUrl}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="flex min-h-[39px] min-w-0 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#f8d76d] to-[#e5b947] px-2 !text-[12px] font-black !text-[#102747] !no-underline transition hover:brightness-105 sm:min-h-[43px] sm:!text-[13px]"
            >
              Open Account

              <ArrowRight
                size={14}
                className="shrink-0"
              />
            </a>
          )}
        </div>
      </div>

      <div className="border-t border-white/10 px-3 py-2 text-center text-[10px] leading-5 text-slate-300 sm:px-4 sm:text-[11px]">
        {accountUrl && (
          <>
            Broker Alarab may receive compensation
            through referral links.{" "}
          </>
        )}

        Instrument availability and trading
        conditions vary by account and legal
        entity. Trading involves the risk
        of capital loss.
      </div>
    </aside>
  );
}

/* =========================================================
   NATURAL GAS VS CRUDE OIL
========================================================= */

function GasOilComparison() {
  return (
    <Panel
      title="Natural Gas vs Crude Oil: Key Market Differences"
      icon={<Scale size={22} />}
    >
      <DataTable
        headers={[
          "Feature",
          "Natural Gas",
          "Crude Oil",
        ]}
        rows={[
          [
            "Major benchmarks",
            "Henry Hub, TTF and JKM",
            "Brent and WTI",
          ],
          [
            "Market structure",
            "Partially connected regional markets",
            "More globally integrated market",
          ],
          [
            "Major uses",
            "Heating, electricity and industry",
            "Transport, industry and petrochemicals",
          ],
          [
            "Weather impact",
            "Significant seasonal demand effects",
            "Varies by region and season",
          ],
          [
            "Transportation",
            "Pipelines and LNG shipping",
            "Tankers and pipelines",
          ],
          [
            "OPEC+ influence",
            "Often indirect",
            "Direct relevance to crude production policy",
          ],
          [
            "Pricing units",
            "Energy units such as MMBtu and MWh",
            "Typically US dollars per barrel",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   NATURAL GAS FUTURES CURVE
========================================================= */

function FuturesCurve() {
  const charts = [
    {
      title: "Contango",

      subtitle: "Upward-Sloping Futures Curve",

      color: "#176ac8",
      background: "#edf4fc",

      points: [
        [45, 180],
        [115, 145],
        [190, 105],
        [275, 70],
      ],

      description:
        "Longer-dated futures are priced above shorter-dated futures in this example.",
    },
    {
      title: "Backwardation",

      subtitle: "Downward-Sloping Futures Curve",

      color: "#dc2626",
      background: "#fef2f2",

      points: [
        [45, 60],
        [115, 105],
        [190, 145],
        [275, 175],
      ],

      description:
        "Shorter-dated futures are priced above longer-dated futures in this example.",
    },
  ];

  return (
    <Panel
      title="Understanding the Natural Gas Futures Curve"
      icon={<Layers3 size={22} />}
      footer="Hypothetical futures curve illustrations. The charts do not display actual natural gas contract prices."
    >
      <div className="grid gap-3 md:grid-cols-2">
        {charts.map((chart) => (
          <div
            key={chart.title}
            className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
          >
            <div
              style={{ color: chart.color }}
              className="text-center text-[18px] font-black sm:text-xl"
            >
              {chart.title}
            </div>

            <div className="mb-3 text-center text-[12px] font-bold text-[#102747] sm:text-sm">
              {chart.subtitle}
            </div>

            <svg
              viewBox="0 0 320 230"
              role="img"
              aria-label={chart.subtitle}
              className="!m-0 block h-auto w-full"
              style={{ direction: "ltr" }}
            >
              {[50, 95, 140, 185].map((y) => (
                <line
                  key={y}
                  x1="20"
                  x2="300"
                  y1={y}
                  y2={y}
                  stroke="#dce4ee"
                />
              ))}

              <polyline
                points={chart.points
                  .map(([x, y]) => `${x},${y}`)
                  .join(" ")}
                fill="none"
                stroke={chart.color}
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {chart.points.map(([x, y], index) => (
                <circle
                  key={index}
                  cx={x}
                  cy={y}
                  r="5"
                  fill="white"
                  stroke={chart.color}
                  strokeWidth="3"
                />
              ))}

              {[45, 115, 190, 275].map(
                (x, index) => (
                  <text
                    key={x}
                    x={x}
                    y="215"
                    textAnchor="middle"
                    fill="#64748b"
                    fontSize="12"
                  >
                    M{index + 1}
                  </text>
                )
              )}
            </svg>

            <div
              className="rounded-lg p-3 text-[12px] leading-6 text-slate-700 sm:text-[13px]"
              style={{
                backgroundColor:
                  chart.background,
              }}
            >
              {chart.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   HISTORICAL HENRY HUB PRICES
========================================================= */

const HISTORICAL_PRICES = [
  {
    year: "2020",
    price: 2.03,
  },
  {
    year: "2021",
    price: 3.89,
  },
  {
    year: "2022",
    price: 6.45,
  },
  {
    year: "2023",
    price: 2.53,
  },
  {
    year: "2024",
    price: 2.19,
  },
  {
    year: "2025",
    price: 3.52,
  },
];

function HistoricalGasPrices() {
  const maxScale = 7;

  const chartTop = 30;

  const chartBottom = 230;

  const chartHeight =
    chartBottom - chartTop;

  return (
    <Panel
      title="Historical Henry Hub Natural Gas Prices"
      icon={<BarChart3 size={22} />}
      footer={
        <>
          Annual average spot prices
          in US dollars per million
          British thermal units.
          Source:{" "}
          <a
            href={SOURCES.eiaHistorical}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#176ac8] hover:underline"
          >
            US Energy Information Administration
          </a>
          .
        </>
      }
    >
      <div className="rounded-xl border border-slate-200 bg-white p-2 sm:p-5">
        <div className="mb-3 text-center text-[12px] font-bold text-slate-500 sm:text-sm">
          Annual Average Spot Price (USD/MMBtu)
        </div>

        <svg
          viewBox="0 0 640 275"
          role="img"
          aria-label="Annual average Henry Hub natural gas spot prices from 2020 to 2025"
          className="!m-0 block h-auto w-full"
          style={{ direction: "ltr" }}
        >
          {[0, 2, 4, 6].map((value) => {
            const y =
              chartBottom -
              (value / maxScale) * chartHeight;

            return (
              <g key={value}>
                <line
                  x1="45"
                  x2="620"
                  y1={y}
                  y2={y}
                  stroke="#dce4ee"
                />

                <text
                  x="34"
                  y={y + 4}
                  textAnchor="end"
                  fill="#64748b"
                  fontSize="13"
                >
                  ${value}
                </text>
              </g>
            );
          })}

          {HISTORICAL_PRICES.map(
            (item, index) => {
              const width = 52;

              const x = 67 + index * 95;

              const height =
                (item.price / maxScale) *
                chartHeight;

              const y =
                chartBottom - height;

              return (
                <g key={item.year}>
                  <rect
                    x={x}
                    y={y}
                    width={width}
                    height={height}
                    rx="5"
                    fill={
                      item.year === "2022"
                        ? "#d97706"
                        : "#176ac8"
                    }
                  />

                  <text
                    x={x + width / 2}
                    y={y - 9}
                    textAnchor="middle"
                    fill="#102747"
                    fontSize="15"
                    fontWeight="700"
                  >
                    ${item.price.toFixed(2)}
                  </text>

                  <text
                    x={x + width / 2}
                    y="255"
                    textAnchor="middle"
                    fill="#64748b"
                    fontSize="14"
                    fontWeight="600"
                  >
                    {item.year}
                  </text>
                </g>
              );
            }
          )}
        </svg>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        {HISTORICAL_PRICES.map((item) => (
          <div
            key={item.year}
            className="rounded-lg border border-slate-200 bg-white p-3 text-center"
          >
            <div className="text-[12px] font-bold text-slate-500">
              {item.year}
            </div>

            <div
              className={`mt-1 text-[20px] font-black ${
                item.year === "2022"
                  ? "text-amber-600"
                  : "text-[#176ac8]"
              }`}
            >
              ${item.price.toFixed(2)}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   KEY MARKET DRIVERS
========================================================= */

function GasDriversOverview() {
  const drivers = [
    {
      icon: <Flame size={22} />,
      title: "Production",

      description:
        "Domestic output and associated gas production.",
    },
    {
      icon: <Thermometer size={22} />,
      title: "Weather",

      description:
        "Heating demand, cooling demand and temperature forecasts.",
    },
    {
      icon: <Database size={22} />,
      title: "Storage",

      description:
        "Inventory levels, weekly injections and withdrawals.",
    },
    {
      icon: <Ship size={22} />,
      title: "LNG Trade",

      description:
        "Exports, imports and liquefaction capacity.",
    },
    {
      icon: <Globe2 size={22} />,
      title: "Geopolitical Risks",

      description:
        "Conflicts, trade restrictions and supply disruptions.",
    },
    {
      icon: <Factory size={22} />,
      title: "Industrial Demand",

      description:
        "Manufacturing activity and power generation.",
    },
    {
      icon: <Fuel size={22} />,
      title: "Alternative Fuels",

      description:
        "Crude oil, coal and competing energy sources.",
    },
    {
      icon: <DollarSign size={22} />,
      title: "Exchange Rates",

      description:
        "US dollar movements and local currency energy costs.",
    },
    {
      icon: <BarChart3 size={22} />,
      title: "Futures Markets",

      description:
        "Expectations, positioning and the futures term structure.",
    },
  ];

  return (
    <Panel
      title="Nine Major Natural Gas Price Drivers"
      icon={<Activity size={22} />}
    >
      <div className="grid gap-2.5 md:grid-cols-2 xl:grid-cols-3 sm:gap-3">
        {drivers.map((driver) => (
          <div
            key={driver.title}
            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
              {driver.icon}
            </div>

            <div className="min-w-0">
              <div className="text-[14px] font-black text-[#102747] sm:text-[15px]">
                {driver.title}
              </div>

              <div className="mt-1 text-[12px] leading-6 text-slate-600 sm:text-[13px]">
                {driver.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   NATURAL GAS PRICE SCENARIOS
========================================================= */

function GasPriceScenarios() {
  const scenarios = [
    {
      title: "Cold Winter and Low Storage",

      icon: <Snowflake size={24} />,

      direction: "Potential upward price pressure",

      bullish: true,

      description:
        "Heating demand increases and withdrawals accelerate while short-term supply remains constrained.",
    },
    {
      title: "Rising Production and Mild Weather",

      icon: <Flame size={24} />,

      direction: "Potential downward price pressure",

      bullish: false,

      description:
        "Available supply increases while heating or cooling requirements remain relatively limited.",
    },
    {
      title: "Major Pipeline Disruption",

      icon: <AlertTriangle size={24} />,

      direction: "Potential regional price increase",

      bullish: true,

      description:
        "The affected market experiences reduced capacity to receive required natural gas volumes.",
    },
    {
      title: "LNG Export Terminal Outage",

      icon: <Ship size={24} />,

      direction: "Different regional price effects",

      bullish: null,

      description:
        "Domestic gas availability may increase in the exporting country while importing markets face tighter supply.",
    },
    {
      title: "Summer Heatwave",

      icon: <Sun size={24} />,

      direction: "Potential increase in demand",

      bullish: true,

      description:
        "Air conditioning increases electricity consumption and potentially demand from gas-fired power plants.",
    },
    {
      title: "Weak Industrial Activity",

      icon: <Factory size={24} />,

      direction: "Potential downward price pressure",

      bullish: false,

      description:
        "Industrial energy consumption and natural gas feedstock requirements may decline.",
    },
  ];

  return (
    <Panel
      title="What Can Make Natural Gas Prices Rise or Fall?"
      icon={<TrendingUp size={22} />}
      footer="Illustrative scenarios only. Actual price movements depend on the combined market balance and how developments compare with existing expectations."
    >
      <div className="grid gap-3 md:grid-cols-2">
        {scenarios.map((item) => (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                {item.icon}
              </div>

              <div className="min-w-0 flex-1">
                <div className="text-[14px] font-black text-[#102747] sm:text-[15px]">
                  {item.title}
                </div>

                <div
                  className={`mt-1 flex items-center gap-1.5 text-[11px] font-bold sm:text-[13px] ${
                    item.bullish === true
                      ? "text-emerald-700"
                      : item.bullish === false
                      ? "text-red-600"
                      : "text-amber-700"
                  }`}
                >
                  {item.bullish === true ? (
                    <TrendingUp
                      size={15}
                      className="shrink-0"
                    />
                  ) : item.bullish === false ? (
                    <TrendingDown
                      size={15}
                      className="shrink-0"
                    />
                  ) : (
                    <Activity
                      size={15}
                      className="shrink-0"
                    />
                  )}

                  {item.direction}
                </div>
              </div>
            </div>

            <div className="mt-3 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   MARKET MONITORING WORKFLOW
========================================================= */

function MarketMonitoringWorkflow() {
  const steps = [
    {
      title: "Identify the Relevant Benchmark",

      description:
        "Distinguish US Henry Hub prices from European TTF and Asian JKM prices.",
    },
    {
      title: "Review Production and Inventories",

      description:
        "Monitor natural gas output and compare storage levels with seasonal historical averages.",
    },
    {
      title: "Monitor Weather Forecasts",

      description:
        "Assess changing expectations for heating requirements and power generation demand.",
    },
    {
      title: "Track LNG and Pipeline Flows",

      description:
        "Consider changes in exports, imports, infrastructure availability and supply disruptions.",
    },
    {
      title: "Examine the Futures Market",

      description:
        "Understand differences between delivery months, contract expirations and rollover effects.",
    },
    {
      title: "Consider Macroeconomic Conditions",

      description:
        "Examine industrial activity, energy consumption, currencies and competing fuel prices.",
    },
  ];

  return (
    <Panel
      title="A Framework for Analysing Natural Gas Markets"
      icon={<Activity size={22} />}
    >
      <div className="grid gap-2.5 md:grid-cols-2 sm:gap-3">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fc] text-[13px] font-black text-[#176ac8] sm:h-10 sm:w-10">
              {index + 1}
            </div>

            <div className="min-w-0">
              <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                {step.title}
              </div>

              <div className="mt-1 text-[12px] leading-6 text-slate-600 sm:text-[13px]">
                {step.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   COMMON MISCONCEPTIONS
========================================================= */

function CommonMistakes() {
  const mistakes = [
    {
      mistake:
        "There is one global natural gas price.",

      correction:
        "Natural gas benchmarks reflect regional production, storage, consumption and transportation conditions.",
    },
    {
      mistake:
        "Natural gas prices always increase in winter.",

      correction:
        "Winter demand may already be reflected in prices. Mild weather or sufficient inventories can create downward pressure.",
    },
    {
      mistake:
        "Falling inventories always cause prices to rise.",

      correction:
        "The price response depends on market expectations, production, weather and the broader supply-demand balance.",
    },
    {
      mistake:
        "Natural gas and crude oil always move together.",

      correction:
        "The two commodities have different production structures, consumption patterns and market dynamics.",
    },
    {
      mistake:
        "An NGAS price represents all global gas markets.",

      correction:
        "A broker's natural gas instrument may reference a specific benchmark or futures contract.",
    },
    {
      mistake:
        "Every rollover price difference is a real market move.",

      correction:
        "Contract rollover may introduce a price difference between futures with different expiration dates.",
    },
  ];

  return (
    <Panel
      title="Common Misconceptions About Natural Gas Prices"
      icon={<AlertTriangle size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {mistakes.map((item) => (
          <div
            key={item.mistake}
            className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div className="flex items-start gap-2 border-b border-red-100 bg-red-50 p-3">
              <AlertTriangle
                size={17}
                className="mt-0.5 shrink-0 text-red-600"
              />

              <div className="text-[12px] font-bold leading-6 text-red-700 sm:text-[14px]">
                {item.mistake}
              </div>
            </div>

            <div className="flex items-start gap-2 p-3">
              <CheckCircle2
                size={17}
                className="mt-0.5 shrink-0 text-emerald-600"
              />

              <div className="text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {item.correction}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

function RelatedArticles() {
  const articles = [
    {
      title: "Oil Price Forecast 2027",

      description:
        "Explore the outlook for crude oil, global production and energy demand.",

      href: LINKS.oilForecast,
      icon: <Fuel size={21} />,
    },
    {
      title: "How to Trade Crude Oil",

      description:
        "Understand crude oil instruments, contract specifications and trading costs.",

      href: LINKS.oilTrading,
      icon: <BarChart3 size={21} />,
    },
    {
      title: "How OPEC Affects Oil Prices",

      description:
        "Understand how production policies influence global crude oil markets.",

      href: LINKS.opec,
      icon: <Globe2 size={21} />,
    },
    {
      title: "US Dollar Index (DXY)",

      description:
        "Explore the dollar's relationship with commodities and financial markets.",

      href: LINKS.dxy,
      icon: <DollarSign size={21} />,
    },
    {
      title: "Understanding the VIX Fear Index",

      description:
        "Learn how expected market volatility relates to financial risk sentiment.",

      href: LINKS.vix,
      icon: <Gauge size={21} />,
    },
    {
      title: "Fundamental Analysis",

      description:
        "Understand economic indicators, market fundamentals and asset valuations.",

      href: LINKS.fundamentalAnalysis,
      icon: <Landmark size={21} />,
    },
  ];

  return (
    <Panel
      title="Related Energy and Financial Market Research"
      icon={<BookOpen size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {articles.map((article) => (
          <Link
            key={article.href}
            href={article.href}
            className="group flex min-w-0 items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 !no-underline transition hover:border-blue-300 hover:shadow-sm sm:p-4"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
              {article.icon}
            </div>

            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-black text-[#102747] group-hover:text-[#176ac8] sm:text-[15px]">
                {article.title}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-500 sm:text-[13px]">
                {article.description}
              </div>
            </div>

            <ArrowRight
              size={15}
              className="mt-1 shrink-0 text-[#176ac8]"
            />
          </Link>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

function OfficialSources() {
  const sources = [
    {
      name: "U.S. Energy Information Administration",

      title: "Natural Gas Market Fundamentals",

      description:
        "Official information about natural gas supply, consumption, production, storage and historical prices.",

      href: SOURCES.eiaFactors,
    },
    {
      name: "International Energy Agency",

      title: "Global Gas Market Research",

      description:
        "Research on international energy trade, natural gas markets and the 2022–2023 energy crisis.",

      href: SOURCES.iea,
    },
  ];

  return (
    <Panel
      title="Official Sources and Energy Market Research"
      icon={<BookOpen size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {sources.map((source) => (
          <a
            key={source.name}
            href={source.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-xl border border-slate-200 bg-white p-3.5 !no-underline transition hover:border-blue-300 sm:p-4"
          >
            <div className="flex items-center gap-2">
              <div className="min-w-0 flex-1 text-[13px] font-black text-[#102747] sm:text-[15px]">
                {source.name}
              </div>

              <ExternalLink
                size={15}
                className="shrink-0 text-[#176ac8]"
              />
            </div>

            <div className="mt-2 text-[13px] font-bold text-[#176ac8]">
              {source.title}
            </div>

            <div className="mt-2 text-[12px] leading-6 text-slate-600 sm:text-[13px]">
              {source.description}
            </div>
          </a>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   MAIN ENGLISH ARTICLE PAGE
========================================================= */

export default async function NaturalGasEnglishPage() {
  const broker = await getFeaturedBroker();

  return (
    <ArticleLayout
      language="en"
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
        <>
          <ArticleStructuredData config={ARTICLE_SEO} />

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(FAQ_SCHEMA).replace(
                /</g,
                "\\u003c"
              ),
            }}
          />
        </>
      }
      introduction={
        <>
          <Paragraph>
            <Strong>
              Natural gas prices
            </Strong>{" "}
            are influenced by a combination
            of production, demand, weather,
            storage inventories, international
            LNG flows and energy market
            infrastructure.
          </Paragraph>

          <Paragraph>
            Natural gas is an essential
            energy source used in electricity
            generation, residential heating,
            industrial processes and the
            production of chemicals and
            fertilisers. Changes in its
            availability and consumption can
            therefore have important
            economic consequences.
          </Paragraph>

          <Paragraph>
            Unlike crude oil, natural gas
            is traded across regional markets
            that can experience substantially
            different prices. Transportation
            constraints, storage capacity
            and import infrastructure help
            explain why US, European and
            Asian gas benchmarks do not
            always move together.
          </Paragraph>

          <Paragraph>
            This guide examines the main
            factors that drive natural gas
            prices, explains how to interpret
            the EIA storage report, and
            explores the relationship between
            gas prices, weather, crude oil,
            currencies and global energy
            trade.
          </Paragraph>

          <QuickSummary />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="natural-gas-pricing"
        eyebrow="Global Energy Markets"
        title="How Are Natural Gas Prices Determined?"
      >
        <Paragraph>
          Natural gas prices reflect the
          balance between available
          supply and demand in a
          particular market. When
          consumption exceeds readily
          available supply, prices may
          increase. When production
          and inventories become
          abundant relative to demand,
          prices may decline.
        </Paragraph>

        <Paragraph>
          However, natural gas markets
          are also influenced by
          physical constraints.
          Gas must reach consumers
          through pipelines or,
          following liquefaction,
          through specialised shipping
          and import infrastructure.
        </Paragraph>

        <Paragraph>
          These limitations can
          create significant price
          differences between regions,
          even when the underlying
          commodity has similar
          physical characteristics.
        </Paragraph>

        <SubHeading>
          How Is Natural Gas Measured and Priced?
        </SubHeading>

        <Paragraph>
          Natural gas markets use
          several measurement units.
          Some represent the energy
          contained in the gas, while
          others represent physical
          volumes or daily flow rates.
        </Paragraph>

        <Panel
          title="Common Natural Gas Measurement Units"
          icon={<Calculator size={22} />}
        >
          <DataTable
            headers={[
              "Unit",
              "Meaning",
              "Common Application",
            ]}
            rows={[
              [
                "MMBtu",
                "Million British thermal units",
                "US gas and international LNG pricing",
              ],
              [
                "MWh",
                "Megawatt-hour",
                "European energy and gas prices",
              ],
              [
                "Bcf",
                "Billion cubic feet",
                "US gas volumes and storage inventories",
              ],
              [
                "Bcm",
                "Billion cubic metres",
                "International production and consumption",
              ],
              [
                "Bcf/d",
                "Billion cubic feet per day",
                "Daily production and flow rates",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          A US gas price of $3 per
          MMBtu cannot be directly
          compared with a European
          gas price of €30 per MWh
          without converting the
          energy units and currencies
          and identifying the relevant
          delivery periods.
        </Paragraph>

        <Note title="Natural Gas Does Not Have One Universal Price">
          Any meaningful natural gas
          price comparison must
          identify the benchmark,
          delivery location, currency,
          measurement unit and contract
          period.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="global-gas-markets"
        eyebrow="Regional Natural Gas Benchmarks"
        title="Henry Hub vs TTF vs JKM: Understanding Global Gas Prices"
      >
        <Paragraph>
          Three of the most important
          references in international
          natural gas analysis are
          Henry Hub in the United
          States, TTF in Europe and
          JKM for Northeast Asian
          LNG markets.
        </Paragraph>

        <GlobalGasMarkets />

        <SubHeading>
          Henry Hub: US Natural Gas Prices
        </SubHeading>

        <Paragraph>
          Henry Hub is an important
          natural gas distribution
          and trading hub located
          in Louisiana. Its prices
          are widely used as a
          benchmark for the US
          natural gas market and
          associated futures contracts.
        </Paragraph>

        <Paragraph>
          Henry Hub prices are
          particularly sensitive
          to domestic production,
          US weather conditions,
          storage inventories,
          electricity demand and
          feedgas requirements
          for LNG export facilities.
        </Paragraph>

        <SubHeading>
          TTF: European Natural Gas Prices
        </SubHeading>

        <Paragraph>
          The Title Transfer Facility,
          or TTF, is a Dutch virtual
          gas trading hub and a major
          benchmark for European
          natural gas prices.
        </Paragraph>

        <Paragraph>
          The European market is
          significantly influenced
          by pipeline imports, LNG
          availability, regional
          storage levels and the
          seasonal consumption
          requirements of European
          economies.
        </Paragraph>

        <SubHeading>
          JKM: Asian LNG Prices
        </SubHeading>

        <Paragraph>
          The Japan Korea Marker,
          commonly known as JKM,
          is an important assessment
          of spot LNG cargo prices
          for delivery into
          Northeast Asia.
        </Paragraph>

        <Paragraph>
          Asian LNG prices can be
          influenced by regional
          electricity demand, industrial
          consumption, shipping
          availability and competition
          with European buyers for
          internationally traded
          cargoes.
        </Paragraph>

        <SubHeading>
          Why Is Natural Gas Often More Expensive in Europe?
        </SubHeading>

        <Paragraph>
          Price differences may
          arise from the availability
          of domestic production,
          pipeline imports, liquefaction
          facilities, shipping capacity
          and regasification infrastructure.
        </Paragraph>

        <Paragraph>
          Transporting American gas
          to Europe or Asia through
          the LNG supply chain
          involves additional stages
          and associated costs.
          Capacity constraints may
          also prevent exporters
          from immediately responding
          to higher overseas prices.
        </Paragraph>

        <Paragraph>
          As a result, regional price
          gaps can persist rather
          than disappear through
          immediate international
          trade.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="supply-demand"
        eyebrow="Natural Gas Fundamentals"
        title="How Supply, Demand and Production Affect Natural Gas Prices"
      >
        <Paragraph>
          Supply and demand form the
          foundation of natural gas
          pricing, but both can be
          relatively inflexible over
          short periods.
        </Paragraph>

        <Paragraph>
          Building production facilities,
          pipelines and LNG terminals
          requires time and capital,
          whereas a cold-weather
          event can increase gas
          consumption within a
          relatively short period.
        </Paragraph>

        <SupplyDemandDiagram />

        <SubHeading>
          Natural Gas Production and Supply Growth
        </SubHeading>

        <Paragraph>
          Increasing production can
          place downward pressure
          on natural gas prices if
          growth in consumption,
          exports and storage demand
          fails to absorb the
          additional supply.
        </Paragraph>

        <Paragraph>
          Production may decline
          because of reduced drilling,
          maintenance requirements,
          infrastructure constraints
          or weather-related operational
          disruptions.
        </Paragraph>

        <SubHeading>
          Associated Gas Production
        </SubHeading>

        <Paragraph>
          A portion of natural gas
          production occurs alongside
          crude oil extraction.
          This is known as
          associated gas.
        </Paragraph>

        <Paragraph>
          When oil prices encourage
          additional oil production,
          natural gas output from
          oil-producing regions may
          also increase, even if
          natural gas prices themselves
          are relatively low.
        </Paragraph>

        <Paragraph>
          Associated gas is one
          explanation for why
          crude oil and natural
          gas prices may occasionally
          move in different directions.
        </Paragraph>

        <SubHeading>
          Why Natural Gas Prices Can Be Highly Volatile
        </SubHeading>

        <Paragraph>
          When additional supply
          cannot be delivered quickly,
          relatively small changes
          in demand may require
          substantial price adjustments
          to rebalance the market.
        </Paragraph>

        <Paragraph>
          This effect can become
          particularly pronounced
          during extreme weather,
          pipeline interruptions
          or periods of unusually
          low storage availability.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="weather-seasonality"
        eyebrow="Weather and Seasonal Demand"
        title="How Weather and Seasonality Affect Natural Gas Prices"
      >
        <Paragraph>
          Weather is one of the
          most important short-term
          influences on natural
          gas consumption, particularly
          in regions where gas is
          widely used for residential
          heating and electricity
          generation.
        </Paragraph>

        <SeasonalityChart />

        <SubHeading>
          Why Natural Gas Demand Increases in Winter
        </SubHeading>

        <Paragraph>
          Lower temperatures increase
          heating requirements for
          homes and commercial
          buildings. Cold-weather
          events covering large
          population centres can
          therefore increase overall
          natural gas consumption.
        </Paragraph>

        <Paragraph>
          At the same time, extreme
          cold can disrupt production
          equipment and processing
          facilities, potentially
          reducing available supply
          while consumption is
          increasing.
        </Paragraph>

        <SubHeading>
          Why Natural Gas Prices Can Rise During Summer
        </SubHeading>

        <Paragraph>
          Although summer reduces
          residential heating demand,
          extreme heat can significantly
          increase electricity
          consumption through
          air conditioning.
        </Paragraph>

        <Paragraph>
          In electricity markets
          where gas-fired generation
          plays an important role,
          higher power demand can
          create additional natural
          gas consumption.
        </Paragraph>

        <WeatherFactors />

        <SubHeading>
          Heating Degree Days and Cooling Degree Days
        </SubHeading>

        <Paragraph>
          Energy market analysts
          frequently use Heating
          Degree Days (HDD) and
          Cooling Degree Days (CDD)
          to assess temperature-related
          changes in energy
          requirements.
        </Paragraph>

        <Paragraph>
          These measures quantify
          deviations from a reference
          temperature and provide
          useful context for estimating
          heating and cooling demand.
          Their relationship with
          actual gas consumption
          depends on the regional
          energy mix and other
          factors.
        </Paragraph>

        <SubHeading>
          Why Weather Forecasts Matter Before an Event Occurs
        </SubHeading>

        <Paragraph>
          Futures prices can react
          to revisions in weather
          forecasts before changes
          in temperature are
          observed in practice.
        </Paragraph>

        <Paragraph>
          For example, a forecast
          revision indicating a
          milder winter than
          previously expected may
          reduce anticipated heating
          demand and place pressure
          on gas prices, even while
          current temperatures
          remain cold.
        </Paragraph>

        <Note title="Seasonal Demand Does Not Guarantee Seasonal Price Direction">
          Winter and summer demand
          patterns may already be
          incorporated into futures
          prices. Market reactions
          depend on how actual
          weather and updated forecasts
          differ from existing
          expectations.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="gas-inventories"
        eyebrow="US Natural Gas Inventory Data"
        title="EIA Natural Gas Storage Report and Its Impact on Prices"
      >
        <Paragraph>
          The Weekly Natural Gas
          Storage Report, published
          by the US Energy Information
          Administration (EIA), is
          one of the most important
          scheduled releases for
          participants in the US
          natural gas market.
        </Paragraph>

        <Paragraph>
          The report estimates
          working natural gas held
          in underground storage
          facilities and provides
          information about inventory
          changes and comparisons
          with historical levels.
        </Paragraph>

        <SubHeading>
          Natural Gas Storage Injections and Withdrawals
        </SubHeading>

        <Paragraph>
          An injection occurs when
          the net amount of working
          gas in storage increases.
          A withdrawal occurs when
          the net volume decreases
          as stored gas is used
          to help meet demand.
        </Paragraph>

        <Panel
          title="Understanding Positive and Negative Inventory Readings"
          icon={<Database size={22} />}
        >
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-blue-200 bg-white p-3 text-center sm:p-4">
              <TrendingUp
                size={25}
                className="mx-auto mb-2 text-[#176ac8]"
              />

              <div className="text-[21px] font-black text-[#176ac8] sm:text-[27px]">
                +50 Bcf
              </div>

              <div className="mt-1 text-[13px] font-black text-[#102747] sm:text-[15px]">
                Storage Injection
              </div>

              <div className="mt-2 text-[11px] leading-6 text-slate-500 sm:text-[13px]">
                Working gas inventories
                increased by a net 50
                billion cubic feet.
              </div>
            </div>

            <div className="rounded-xl border border-red-200 bg-white p-3 text-center sm:p-4">
              <TrendingDown
                size={25}
                className="mx-auto mb-2 text-red-600"
              />

              <div className="text-[21px] font-black text-red-600 sm:text-[27px]">
                -50 Bcf
              </div>

              <div className="mt-1 text-[13px] font-black text-[#102747] sm:text-[15px]">
                Storage Withdrawal
              </div>

              <div className="mt-2 text-[11px] leading-6 text-slate-500 sm:text-[13px]">
                Working gas inventories
                decreased by a net 50
                billion cubic feet.
              </div>
            </div>
          </div>
        </Panel>

        <SubHeading>
          How to Read the Natural Gas Inventory Report
        </SubHeading>

        <Paragraph>
          Market participants often
          compare the reported
          weekly inventory change
          with the consensus
          forecast rather than
          interpreting injections
          or withdrawals in isolation.
        </Paragraph>

        <StorageReportExample />

        <Paragraph>
          In this example, inventories
          decreased by 100 Bcf
          compared with an expected
          withdrawal of 70 Bcf.
          The larger withdrawal may
          reflect stronger demand,
          weaker supply or a
          combination of market
          developments.
        </Paragraph>

        <StorageReactionTable />

        <SubHeading>
          Why the Five-Year Storage Average Matters
        </SubHeading>

        <Paragraph>
          Seasonal storage comparisons
          help distinguish a normal
          winter withdrawal from
          an unusually tight market
          balance.
        </Paragraph>

        <Paragraph>
          For example, assume
          current inventories amount
          to 2,700 Bcf while the
          relevant five-year average
          is 2,900 Bcf.
        </Paragraph>

        <Paragraph>
          Inventories would be
          200 Bcf below that
          historical reference,
          or approximately 6.9%
          lower. This information
          provides additional context
          when assessing production,
          demand and expected storage
          requirements.
        </Paragraph>

        <SubHeading>
          When Is the Natural Gas Storage Report Released?
        </SubHeading>

        <Paragraph>
          The EIA normally publishes
          its weekly natural gas
          storage report on Thursday
          at 10:30 a.m. US Eastern
          Time. Public holidays may
          lead to changes in the
          publication date or time.
        </Paragraph>

        <StorageReleaseTimes />

        <Paragraph>
          Our{" "}
          <ArticleLink href={LINKS.calendar}>
            economic calendar
          </ArticleLink>{" "}
          provides additional context
          for scheduled releases
          affecting energy and
          financial markets.
        </Paragraph>

        <Note title="Inventory Surprises Are Not Guaranteed Price Signals">
          Natural gas prices may
          react differently from
          the initial interpretation
          of the report because
          production, LNG flows,
          weather forecasts and
          positioning can change
          simultaneously.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="lng-exports"
        eyebrow="International Gas Trade"
        title="How LNG Exports and Imports Affect Natural Gas Prices"
      >
        <Paragraph>
          Liquefied natural gas,
          commonly abbreviated as LNG,
          is natural gas cooled
          to approximately minus
          162 degrees Celsius
          under suitable conditions
          to convert it into
          liquid form for transportation.
        </Paragraph>

        <Paragraph>
          The expansion of global
          LNG infrastructure has
          created stronger connections
          between historically
          regional natural gas
          markets.
        </Paragraph>

        <LngSupplyChain />

        <SubHeading>
          How US LNG Exports Affect Henry Hub Prices
        </SubHeading>

        <Paragraph>
          LNG export facilities
          require significant volumes
          of natural gas as
          feedgas. Increasing
          liquefaction activity
          can therefore increase
          demand within the
          exporting country.
        </Paragraph>

        <Paragraph>
          If US production and
          available inventories do
          not expand sufficiently
          to meet increasing export
          demand, the domestic
          supply-demand balance may
          become tighter.
        </Paragraph>

        <SubHeading>
          What Happens When an LNG Export Terminal Shuts Down?
        </SubHeading>

        <Paragraph>
          An export terminal outage
          demonstrates why natural
          gas prices can respond
          differently across regions.
        </Paragraph>

        <Paragraph>
          If a US facility reduces
          LNG production, less
          domestic natural gas may
          be required for export
          processing. Additional
          gas could consequently
          remain available within
          the US market.
        </Paragraph>

        <Paragraph>
          Meanwhile, international
          buyers relying on the
          lost cargoes may have
          to seek alternative
          supplies, potentially
          increasing price pressure
          in European or Asian
          markets.
        </Paragraph>

        <Panel
          title="Potential Impact of a US LNG Export Terminal Outage"
          icon={<Ship size={22} />}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-emerald-100 bg-white p-4 text-center">
              <TrendingDown
                size={26}
                className="mx-auto mb-3 text-emerald-700"
              />

              <div className="text-[15px] font-black text-[#102747]">
                US Domestic Market
              </div>

              <div className="mt-2 text-[13px] font-bold text-emerald-700">
                Potential Increase in Local Gas Availability
              </div>

              <div className="mt-2 text-[12px] leading-6 text-slate-600">
                Reduced feedgas demand
                may ease domestic
                supply pressures.
              </div>
            </div>

            <div className="rounded-xl border border-red-100 bg-white p-4 text-center">
              <TrendingUp
                size={26}
                className="mx-auto mb-3 text-red-600"
              />

              <div className="text-[15px] font-black text-[#102747]">
                International Import Markets
              </div>

              <div className="mt-2 text-[13px] font-bold text-red-600">
                Potential Decline in LNG Cargo Availability
              </div>

              <div className="mt-2 text-[12px] leading-6 text-slate-600">
                Importers may face higher
                costs when replacing
                unavailable cargoes.
              </div>
            </div>
          </div>
        </Panel>

        <Paragraph>
          The outcome depends on
          outage duration, alternative
          supplies, existing storage
          levels and other market
          developments. Nevertheless,
          the scenario illustrates
          the importance of analysing
          regional benchmarks separately.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          XM BROKER CARD
      ===================================================== */}

      <FeaturedBrokerCard broker={broker} />

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="geopolitical-risks"
        eyebrow="Geopolitics and Energy Security"
        title="How Geopolitical Risks Affect Natural Gas Prices"
      >
        <Paragraph>
          Geopolitical developments
          can influence natural gas
          prices when they threaten
          production, pipeline flows,
          international shipping
          or the reliability of
          existing supply agreements.
        </Paragraph>

        <Paragraph>
          Prices may respond before
          physical supply changes
          occur because futures
          markets incorporate
          expectations about future
          availability.
        </Paragraph>

        <SubHeading>
          Energy Security and Import Dependence
        </SubHeading>

        <Paragraph>
          Economies that depend
          heavily on imported
          natural gas may be more
          exposed to disruptions
          affecting their major
          suppliers.
        </Paragraph>

        <Paragraph>
          The availability of
          alternative pipelines,
          LNG terminals and stored
          gas can influence how
          effectively these markets
          respond to an unexpected
          reduction in supply.
        </Paragraph>

        <SubHeading>
          Sanctions and Trade Restrictions
        </SubHeading>

        <Paragraph>
          Trade restrictions can
          change transportation
          routes, alter the
          availability of suppliers
          and increase shipping
          or insurance costs.
        </Paragraph>

        <Paragraph>
          Their effect on prices
          depends on whether they
          reduce total gas supply
          or primarily redistribute
          existing volumes between
          international buyers.
        </Paragraph>

        <SubHeading>
          Financial Market Risk Sentiment
        </SubHeading>

        <Paragraph>
          Geopolitical uncertainty
          can also influence
          expectations for inflation,
          industrial growth and
          global financial conditions.
        </Paragraph>

        <Paragraph>
          Broader measures such as
          the{" "}
          <ArticleLink href={LINKS.vix}>
            VIX fear index
          </ArticleLink>{" "}
          may provide context
          about financial market
          risk sentiment, but
          they are not direct
          measures of natural
          gas volatility.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="infrastructure"
        eyebrow="Natural Gas Infrastructure"
        title="How Pipelines and Storage Capacity Influence Gas Prices"
      >
        <Paragraph>
          Natural gas pricing
          depends not only on the
          amount of gas produced
          but also on whether
          available supplies can
          reach consumers at
          the required location
          and time.
        </Paragraph>

        <SubHeading>
          Pipeline Capacity and Regional Bottlenecks
        </SubHeading>

        <Paragraph>
          Insufficient pipeline
          capacity can prevent gas
          from flowing freely
          between producing regions
          and major consumption
          centres.
        </Paragraph>

        <Paragraph>
          A producing region may
          experience excess supply
          and low local prices
          while another region
          experiences shortages
          and elevated prices.
        </Paragraph>

        <Paragraph>
          These regional price
          differences illustrate
          why infrastructure
          constraints are essential
          to understanding natural
          gas pricing.
        </Paragraph>

        <SubHeading>
          Why Gas Storage Capacity Matters
        </SubHeading>

        <Paragraph>
          Storage facilities help
          balance seasonal differences
          between natural gas
          production and consumption.
          Gas can be injected
          during periods of lower
          demand and withdrawn
          when consumption increases.
        </Paragraph>

        <Paragraph>
          However, storage capacity
          does not mean every
          volume can be delivered
          immediately. Withdrawal
          rates, pipeline connections
          and operational conditions
          influence the amount of
          gas available to the
          market at any given time.
        </Paragraph>

        <SubHeading>
          What Happens When Storage Facilities Approach Capacity?
        </SubHeading>

        <Paragraph>
          When regional storage
          facilities approach their
          effective capacity,
          the ability to absorb
          additional production
          may decline.
        </Paragraph>

        <Paragraph>
          If alternative consumption
          or export opportunities
          are limited, the resulting
          local supply surplus
          may increase downward
          pressure on natural
          gas prices.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="gas-oil-correlation"
        eyebrow="Energy Market Correlations"
        title="The Relationship Between Natural Gas and Crude Oil Prices"
      >
        <Paragraph>
          Natural gas and crude
          oil are both major
          energy commodities,
          but their prices are
          influenced by different
          consumption patterns,
          production structures
          and transportation
          systems.
        </Paragraph>

        <GasOilComparison />

        <SubHeading>
          When Do Oil and Natural Gas Prices Move Together?
        </SubHeading>

        <Paragraph>
          Strong global economic
          growth can increase
          demand for several forms
          of energy simultaneously.
          Geopolitical disturbances
          may also affect expectations
          for oil and gas availability.
        </Paragraph>

        <Paragraph>
          The ability of certain
          industrial users or
          electricity producers to
          switch between energy
          sources can create
          additional relationships
          between fuel prices.
        </Paragraph>

        <SubHeading>
          Why Can Oil Prices Rise While Natural Gas Prices Fall?
        </SubHeading>

        <Paragraph>
          Higher oil prices may
          encourage additional
          crude production, potentially
          increasing associated
          natural gas output.
        </Paragraph>

        <Paragraph>
          If the additional gas
          is not matched by higher
          consumption, exports
          or storage demand,
          natural gas prices
          may face downward
          pressure despite rising
          crude oil prices.
        </Paragraph>

        <SubHeading>
          Does OPEC+ Control Natural Gas Prices?
        </SubHeading>

        <Paragraph>
          OPEC+ production policies
          primarily concern crude
          oil rather than setting
          natural gas prices
          directly.
        </Paragraph>

        <Paragraph>
          Nevertheless, changes
          in oil markets may
          influence natural gas
          through associated gas
          output, fuel substitution
          and certain long-term
          gas contracts linked
          to crude prices.
        </Paragraph>

        <Paragraph>
          See our analysis of{" "}
          <ArticleLink href={LINKS.opec}>
            how OPEC decisions affect oil prices
          </ArticleLink>{" "}
          and our{" "}
          <ArticleLink href={LINKS.oilForecast}>
            2027 crude oil market outlook
          </ArticleLink>{" "}
          for further energy market
          context.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="gas-dollar-correlation"
        eyebrow="Currencies and Commodities"
        title="How the US Dollar Affects Natural Gas Prices"
      >
        <Paragraph>
          US natural gas benchmarks
          and many international
          LNG transactions are
          priced in US dollars.
          Exchange rate movements
          can therefore influence
          energy purchasing costs
          for buyers using other
          currencies.
        </Paragraph>

        <Paragraph>
          A stronger dollar may
          increase the local
          currency cost of
          imported natural gas,
          even if its dollar-
          denominated price remains
          unchanged.
        </Paragraph>

        <Panel
          title="Exchange Rate Impact on Natural Gas Purchasing Costs"
          icon={<Calculator size={22} />}
          footer="Hypothetical example using a gas price of $10 per MMBtu for a buyer paying in euros, before shipping, taxes and additional costs."
        >
          <DataTable
            headers={[
              "Scenario",
              "Gas Price",
              "EUR/USD",
              "Cost in Euros",
            ]}
            rows={[
              [
                "Initial Scenario",
                "$10.00",
                "1.10",

                <span
                  key="eur1"
                  className="font-bold"
                >
                  €9.09
                </span>,
              ],
              [
                "Stronger US Dollar",
                "$10.00",
                "1.00",

                <span
                  key="eur2"
                  className="font-bold text-red-600"
                >
                  €10.00
                </span>,
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          In this illustration,
          the euro-denominated gas
          cost increases by approximately
          10% even though the
          dollar price is unchanged.
        </Paragraph>

        <Paragraph>
          However, natural gas
          does not have a fixed
          inverse correlation with
          the{" "}
          <ArticleLink href={LINKS.dxy}>
            US Dollar Index (DXY)
          </ArticleLink>
          .
          Regional production,
          consumption, storage
          and infrastructure
          constraints can have
          a much greater influence
          on natural gas prices
          during particular periods.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="economic-growth"
        eyebrow="Economic Growth and Energy Consumption"
        title="Economic Growth, Industrial Demand and Electricity Generation"
      >
        <Paragraph>
          Natural gas is used
          across several important
          economic sectors, meaning
          that changes in industrial
          activity and electricity
          demand can influence
          market conditions.
        </Paragraph>

        <SubHeading>
          Industrial Demand for Natural Gas
        </SubHeading>

        <Paragraph>
          Industries use natural
          gas as a source of
          energy and, in some
          applications, as a
          feedstock for producing
          fertilisers, chemicals
          and other industrial
          materials.
        </Paragraph>

        <Paragraph>
          Expanding industrial
          activity may increase
          natural gas consumption,
          while reduced manufacturing
          output or economic
          contraction may lead
          to weaker industrial
          demand.
        </Paragraph>

        <SubHeading>
          Gas-Fired Electricity Generation
        </SubHeading>

        <Paragraph>
          Natural gas consumption
          within the power sector
          depends on overall
          electricity demand,
          electricity generation
          capacity and the relative
          availability and cost
          of alternative energy
          sources.
        </Paragraph>

        <Paragraph>
          Reduced electricity
          generation from other
          sources, including
          hydropower, nuclear
          energy or renewables,
          may increase the need
          for gas-fired generation
          where sufficient capacity
          is available.
        </Paragraph>

        <SubHeading>
          Interest Rates, Inflation and Energy Demand
        </SubHeading>

        <Paragraph>
          Interest rates influence
          borrowing costs, investment
          activity and economic
          growth. These developments
          may indirectly affect
          industrial energy
          consumption and investment
          in new gas production.
        </Paragraph>

        <Paragraph>
          Conversely, increasing
          natural gas prices can
          raise electricity,
          heating and manufacturing
          costs, potentially
          contributing to inflationary
          pressures.
        </Paragraph>

        <Paragraph>
          Tracking{" "}
          <ArticleLink href={LINKS.interestRates}>
            global interest rates
          </ArticleLink>{" "}
          alongside economic
          activity and inflation
          helps place energy
          price changes within
          their wider macroeconomic
          context.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="futures-markets"
        eyebrow="Natural Gas Futures and Derivatives"
        title="How Futures Markets and Speculation Affect Natural Gas Prices"
      >
        <Paragraph>
          Natural gas futures provide
          a mechanism for pricing
          the commodity for
          future delivery periods.
          Producers, energy consumers,
          financial institutions
          and other market participants
          use these contracts for
          hedging and price exposure.
        </Paragraph>

        <SubHeading>
          Natural Gas Spot Prices vs Futures Prices
        </SubHeading>

        <Paragraph>
          Spot prices reflect
          conditions for immediate
          or near-term delivery,
          while futures prices
          relate to a specified
          future expiration or
          delivery period.
        </Paragraph>

        <Paragraph>
          Consequently, natural
          gas futures prices
          may vary substantially
          between delivery months
          because of anticipated
          seasonal demand, storage
          requirements and
          production expectations.
        </Paragraph>

        <FuturesCurve />

        <SubHeading>
          Contango and Backwardation in Natural Gas
        </SubHeading>

        <Paragraph>
          Contango describes an
          upward-sloping futures
          curve, where longer-dated
          contracts are priced
          above shorter-dated
          contracts.
        </Paragraph>

        <Paragraph>
          Backwardation represents
          the opposite relationship,
          where shorter-dated
          futures are priced
          above longer-dated
          futures.
        </Paragraph>

        <Paragraph>
          Natural gas term
          structures may also
          contain distinct seasonal
          peaks rather than
          maintaining a uniformly
          rising or falling
          curve across all
          delivery periods.
        </Paragraph>

        <SubHeading>
          Why Natural Gas Contract Rollovers Matter
        </SubHeading>

        <Paragraph>
          Some natural gas-linked
          instruments periodically
          change their underlying
          futures reference when
          a contract approaches
          expiration.
        </Paragraph>

        <Paragraph>
          If the next contract
          trades at a different
          price, the rollover
          may create differences
          in displayed prices or
          contract-specific
          adjustments.
        </Paragraph>

        <Paragraph>
          These changes should
          not automatically be
          interpreted as an
          equivalent movement in
          the underlying spot
          natural gas market.
        </Paragraph>

        <SubHeading>
          Natural Gas Trading Symbols: NG, NGAS and NATGAS
        </SubHeading>

        <Paragraph>
          Natural gas instruments
          may appear under
          different symbols on
          trading platforms,
          including NG, NGAS
          and NATGAS.
        </Paragraph>

        <Paragraph>
          The relevant benchmark,
          contract size, price
          increment, financing
          charges, expiration
          terms and trading
          hours may vary between
          instruments and providers.
        </Paragraph>

        <Paragraph>
          Similar symbols do
          not necessarily indicate
          identical financial
          products or pricing
          methodologies.
        </Paragraph>

        <Note
          title="Natural Gas Derivatives Risk"
          tone="amber"
        >
          Natural gas-linked financial
          instruments can experience
          substantial price fluctuations,
          changing liquidity and
          execution risk. Leverage,
          price gaps and contract
          specifications can materially
          increase financial exposure
          and potential losses.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="historical-gas-prices"
        eyebrow="Historical Natural Gas Prices"
        title="Historical Natural Gas Prices and Major Energy Market Crises"
      >
        <Paragraph>
          Historical gas prices
          demonstrate how changes
          in economic activity,
          production, storage and
          international trade
          can substantially alter
          the energy market
          balance.
        </Paragraph>

        <HistoricalGasPrices />

        <SubHeading>
          Natural Gas Prices During the 2020 Economic Slowdown
        </SubHeading>

        <Paragraph>
          The COVID-19 pandemic
          disrupted global economic
          activity and energy
          consumption during 2020.
          Changes in industrial
          demand, transport and
          commercial activity
          altered energy market
          conditions.
        </Paragraph>

        <Paragraph>
          The annual average
          Henry Hub spot price
          was $2.03 per MMBtu
          in 2020, according
          to the EIA historical
          series.
        </Paragraph>

        <SubHeading>
          The 2021 Energy Demand Recovery
        </SubHeading>

        <Paragraph>
          As economic activity
          recovered, demand for
          energy increased across
          several major markets,
          while supply was not
          always able to adjust
          at the same speed.
        </Paragraph>

        <Paragraph>
          The annual average
          Henry Hub price increased
          to $3.89 per MMBtu
          in 2021.
        </Paragraph>

        <SubHeading>
          The 2022 European Natural Gas Crisis
        </SubHeading>

        <Paragraph>
          The European energy
          crisis of 2022 highlighted
          the vulnerability of
          markets relying heavily
          on imported natural gas.
        </Paragraph>

        <Paragraph>
          Reduced Russian pipeline
          supplies, changing
          import patterns and
          competition for LNG
          cargoes contributed
          to exceptionally tight
          European market conditions.
        </Paragraph>

        <Paragraph>
          The consequences extended
          beyond Europe as international
          buyers competed for
          available LNG supplies,
          affecting trade flows
          and regional price
          relationships.
        </Paragraph>

        <Paragraph>
          In the United States,
          the average annual
          Henry Hub spot price
          reached $6.45 per
          MMBtu in 2022, compared
          with $3.89 in 2021.
        </Paragraph>

        <SubHeading>
          The Natural Gas Price Decline in 2023 and 2024
        </SubHeading>

        <Paragraph>
          Subsequent changes in
          production, gas consumption,
          storage and international
          energy market conditions
          contributed to substantial
          price adjustments.
        </Paragraph>

        <Paragraph>
          The annual average
          Henry Hub price declined
          to $2.53 in 2023 and
          $2.19 in 2024 before
          increasing to $3.52
          in 2025 in the EIA
          historical data series.
        </Paragraph>

        <SubHeading>
          What Historical Energy Crises Reveal
        </SubHeading>

        <Paragraph>
          Previous energy crises
          demonstrate that regional
          natural gas prices may
          respond very differently
          to the same global event.
        </Paragraph>

        <Paragraph>
          Domestic production,
          import dependence, storage
          adequacy and the ability
          to redirect international
          energy flows all influence
          the price impact.
        </Paragraph>

        <Note title="Historical Prices Are Not Future Forecasts">
          These annual averages
          represent historical Henry
          Hub spot prices. They do
          not represent current
          futures prices, broker CFD
          quotations or guaranteed
          future price levels.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 14
      ===================================================== */}

      <ArticleSection
        id="gas-price-scenarios"
        eyebrow="Natural Gas Market Scenarios"
        title="What Makes Natural Gas Prices Rise or Fall?"
      >
        <Paragraph>
          Natural gas prices are
          driven by the combined
          balance of available
          supply, actual consumption
          and expectations about
          future conditions.
        </Paragraph>

        <Paragraph>
          The same piece of market
          news may have different
          implications depending
          on whether it was
          anticipated and which
          regional market is
          affected.
        </Paragraph>

        <GasPriceScenarios />

        <SubHeading>
          Factors Associated With Rising Natural Gas Prices
        </SubHeading>

        <Paragraph>
          Natural gas prices may
          experience upward pressure
          when heating or electricity
          demand increases, production
          is disrupted, inventories
          fall below expected levels
          or LNG export demand
          increases.
        </Paragraph>

        <Paragraph>
          Infrastructure constraints
          and limited access to
          alternative supplies
          can amplify these
          effects when the market
          cannot respond quickly
          to changing conditions.
        </Paragraph>

        <SubHeading>
          Factors Associated With Falling Natural Gas Prices
        </SubHeading>

        <Paragraph>
          Increasing production,
          plentiful inventories,
          mild weather and weak
          industrial activity
          can contribute to a
          more comfortably supplied
          natural gas market.
        </Paragraph>

        <Paragraph>
          Lower export demand or
          improved access to
          alternative energy
          sources may also place
          downward pressure on
          prices, depending on
          the wider market
          balance.
        </Paragraph>

        <GasDriversOverview />
      </ArticleSection>

      {/* =====================================================
          SECTION 15
      ===================================================== */}

      <ArticleSection
        id="monitoring-natural-gas"
        eyebrow="Energy Market Analysis"
        title="How to Monitor and Analyse Natural Gas Prices"
      >
        <Paragraph>
          Understanding natural
          gas prices requires
          monitoring developments
          across production,
          consumption, storage,
          infrastructure and
          international energy
          trade.
        </Paragraph>

        <Paragraph>
          The relevance of each
          factor depends on the
          selected market and
          the time horizon of
          the analysis.
        </Paragraph>

        <MarketMonitoringWorkflow />

        <SubHeading>
          Key Natural Gas Reports and Market Data
        </SubHeading>

        <Panel
          title="Important Natural Gas Market Indicators"
          icon={<CalendarDays size={22} />}
        >
          <DataTable
            headers={[
              "Data",
              "Analytical Relevance",
              "Frequency",
            ]}
            rows={[
              [
                "EIA Storage Report",
                "Changes in working gas inventories",
                "Weekly",
              ],
              [
                "Production and Pipeline Flows",
                "Available supply and transportation",
                "Source-dependent",
              ],
              [
                "Weather Forecasts",
                "Expected heating and cooling requirements",
                "Daily",
              ],
              [
                "LNG Flows",
                "Changes in international gas trade",
                "Source-dependent",
              ],
              [
                "EIA Energy Outlooks",
                "Production, demand and market projections",
                "Periodic",
              ],
              [
                "IEA Gas Market Reports",
                "Global market and energy trade developments",
                "Periodic",
              ],
              [
                "Futures Market Data",
                "Contract prices and forward curves",
                "During market sessions",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          Fundamental Analysis of Natural Gas
        </SubHeading>

        <Paragraph>
          <ArticleLink href={LINKS.fundamentalAnalysis}>
            Fundamental analysis
          </ArticleLink>{" "}
          examines the economic and
          physical factors affecting
          the balance between gas
          supply and demand.
        </Paragraph>

        <Paragraph>
          Production trends, weather
          changes, storage levels,
          LNG flows and industrial
          activity are particularly
          relevant to this type of
          energy market research.
        </Paragraph>

        <SubHeading>
          Technical Analysis and Natural Gas Volatility
        </SubHeading>

        <Paragraph>
          <ArticleLink href={LINKS.technicalAnalysis}>
            Technical analysis
          </ArticleLink>{" "}
          provides a framework
          for examining historical
          price behaviour, market
          structure and support
          and resistance levels.
        </Paragraph>

        <Paragraph>
          Measures such as{" "}
          <ArticleLink href={LINKS.atr}>
            Average True Range (ATR)
          </ArticleLink>{" "}
          may also help describe
          the magnitude of recent
          price ranges in an
          individual natural gas
          instrument.
        </Paragraph>

        <Paragraph>
          Historical price analysis
          and fundamental research
          address different aspects
          of market behaviour.
          Neither can guarantee
          future price direction.
        </Paragraph>

        <SubHeading>
          Understanding Natural Gas Trading Risks
        </SubHeading>

        <Paragraph>
          Natural gas instruments
          may experience wider
          price ranges and changing
          execution conditions
          around inventory releases,
          weather forecast revisions
          and major supply-related
          announcements.
        </Paragraph>

        <Paragraph>
          Leverage, contract size,
          financing charges,
          liquidity conditions
          and price gaps can
          influence the financial
          risk associated with
          natural gas exposure.
        </Paragraph>

        <Paragraph>
          Our guides to{" "}
          <ArticleLink href={LINKS.riskManagement}>
            risk and money management
          </ArticleLink>{" "}
          and{" "}
          <ArticleLink href={LINKS.slippage}>
            trading slippage
          </ArticleLink>{" "}
          provide more detailed
          information about financial
          exposure and execution
          risk.
        </Paragraph>

        <CommonMistakes />

        <OfficialSources />
      </ArticleSection>

      {/* =====================================================
          SECTION 16
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Energy Market Questions"
        title="Frequently Asked Questions About Natural Gas Prices"
      >
        {FAQS.map((item) => (
          <FAQItem
            key={item.question}
            question={item.question}
          >
            {item.answer}
          </FAQItem>
        ))}

        <RelatedArticles />

        <Panel
          title="Conclusion: Understanding What Drives Natural Gas Prices"
          icon={<CheckCircle2 size={22} />}
        >
          <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 text-[13px] leading-8 text-slate-700 sm:p-5 sm:text-[15px]">
            <p className="!m-0">
              Natural gas prices
              respond to changes
              in production, consumer
              demand, weather conditions,
              storage inventories
              and the availability
              of transportation
              infrastructure.
            </p>

            <p className="!m-0">
              Weather and inventory
              developments can
              be particularly
              influential over
              short periods, while
              investments in production,
              pipelines and LNG
              infrastructure help
              shape the longer-term
              market balance.
            </p>

            <p className="!m-0">
              Regional benchmarks
              such as Henry Hub,
              TTF and JKM reflect
              different supply and
              demand conditions,
              even though international
              LNG trade increasingly
              connects these
              markets.
            </p>

            <p className="!m-0">
              A comprehensive
              assessment of natural
              gas prices therefore
              requires consideration
              of the relevant
              benchmark, economic
              environment, physical
              gas market conditions
              and existing market
              expectations.
            </p>
          </div>
        </Panel>

        <Note
          title="Financial Market Risk Disclaimer"
          tone="amber"
        >
          Broker Alarab provides
          independent energy market
          research and educational
          information, not personalized
          investment recommendations
          or guarantees of financial
          results.

          Numerical examples and
          illustrative charts in
          this article are hypothetical
          unless their historical
          data source is explicitly
          identified.

          Trading natural gas
          derivatives, CFDs and
          other leveraged financial
          instruments involves
          significant risk and may
          result in the loss of
          part or all of the
          capital invested.
          Depending on the product
          and applicable protections,
          losses may exceed the
          initial deposit.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}