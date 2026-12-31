import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Activity,
  TrendingUp,
  TrendingDown,
  BarChart3,
  CalendarDays,
  Clock3,
  Database,
  Droplets,
  Factory,
  Globe2,
  Scale,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  BookOpen,
  ArrowRight,
  ExternalLink,
  Star,
  Target,
  Layers3,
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

const SLUG = "us-oil-inventories-impact-on-prices";

const CATEGORY = "Markets & Economy";

const CATEGORY_HREF = "/en/articles";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "How Do US Crude Oil Inventories Affect Oil Prices?",

  seoTitle: "How US Crude Oil Inventories Affect Oil Prices",

  shortTitle: "US Oil Inventories and Oil Prices",

  description:
    "Understand how US crude oil inventories affect WTI and Brent prices, the differences between EIA and API reports, release times, market expectations and historical oil market reactions.",

  subcategory: CATEGORY,

  articleType: "Energy Markets Analysis",

  author: "Broker Alarab Editorial Team",

  published: "2026-12-30",

  modified: "2026-12-30",

  heroAlt:
    "US crude oil storage facilities and inventory data illustrating the relationship between petroleum supply, demand and WTI and Brent crude oil prices",

  heroCaption:
    "Weekly US crude oil inventory data provides an important indication of petroleum supply and demand conditions and their potential impact on global energy prices.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  articles: "/en/articles",

  calendar: "/en/tools/economic-calendar",

  fundamentalAnalysis:
    "/en/articles/what-is-fundamental-analysis",

  technicalAnalysis:
    "/en/articles/what-is-technical-analysis",

  naturalGas:
    "/en/articles/factors-affecting-natural-gas-prices",

  vix:
    "/en/articles/vix-volatility-index",

  riskManagement:
    "/en/articles/forex-risk-money-management",

  leverage:
    "/en/articles/high-leverage-trading-risks",

  slippage:
    "/en/articles/forex-slippage",

  spread:
    "/en/articles/fixed-vs-variable-spread",

  marketHours:
    "/en/articles/forex-market-hours",

  lotCalculator:
    "/en/tools/lot-size-calculator",

  riskCalculator:
    "/en/tools/risk-calculator",

  profitCalculator:
    "/en/tools/profit-calculator",

  learnTrading:
    "/en/learn-trading",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const SOURCES = {
  eia:
    "https://www.eia.gov/petroleum/supply/weekly/",

  eiaSchedule:
    "https://www.eia.gov/petroleum/supply/weekly/schedule.php",

  eiaBalance:
    "https://www.eia.gov/finance/markets/crudeoil/balance.php",

  api:
    "https://www.api.org/energy-insights/statistics/wsb",

  historicalStocks:
    "https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?f=W&n=PET&s=WCESTUS1",

  historicalPrices:
    "https://www.eia.gov/dnav/pet/hist/rwtcd.htm",

  negativeOil:
    "https://www.eia.gov/todayinenergy/detail.php?id=43495",

  harvey:
    "https://www.eia.gov/outlooks/steo/archives/sep17.pdf",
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
    "US Crude Oil Inventories",
    "Crude Oil Prices",
    "EIA Oil Inventory Report",
    "API Oil Inventory Report",
    "Energy Markets",
    "WTI Crude Oil",
    "Brent Crude Oil",
    "Oil Supply and Demand",
    "Cushing Inventories",
    "Oil Futures",
  ],

  keywords: [
    "US crude oil inventories",
    "how crude oil inventories affect oil prices",
    "US oil inventories impact on crude oil",
    "EIA crude oil inventories",
    "crude oil inventory report",
    "EIA oil inventory release time",
    "API oil inventory report",
    "EIA vs API oil inventories",
    "how to read crude oil inventory data",
    "crude oil inventory build",
    "crude oil inventory draw",
    "why oil falls after inventory draw",
    "why oil rises after inventory build",
    "WTI crude oil inventories",
    "Cushing crude oil inventories",
    "strategic petroleum reserve",
    "oil inventory report trading",
    "US oil inventories and Brent prices",
    "oil inventories contango backwardation",
    "crude oil supply and demand",
  ],

  about: [
    {
      "@type": "Thing",
      name: "US Crude Oil Inventories",
    },
    {
      "@type": "Thing",
      name: "Energy Information Administration",
    },
    {
      "@type": "Thing",
      name: "American Petroleum Institute",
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
      name: "Strategic Petroleum Reserve",
    },
    {
      "@type": "Thing",
      name: "Oil Futures",
    },
    {
      "@type": "Thing",
      name: "Petroleum Supply and Demand",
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
    id: "what-are-oil-inventories",
    label: "What Are US Crude Oil Inventories?",
  },
  {
    id: "why-inventories-matter",
    label: "Why Oil Inventories Affect Prices",
  },
  {
    id: "eia-vs-api",
    label: "EIA vs API Oil Inventory Reports",
  },
  {
    id: "release-time",
    label: "Oil Inventory Report Release Times",
  },
  {
    id: "commercial-vs-strategic",
    label: "Commercial Inventories vs SPR",
  },
  {
    id: "how-to-read",
    label: "How to Read the Inventory Report",
  },
  {
    id: "price-impact",
    label: "Inventory Builds and Draws",
  },
  {
    id: "unexpected-reactions",
    label: "Why Oil Prices Sometimes React Differently",
  },
  {
    id: "cushing-inventories",
    label: "Why Cushing Inventories Matter",
  },
  {
    id: "petroleum-products",
    label: "Gasoline and Distillate Inventories",
  },
  {
    id: "production-and-refineries",
    label: "Production, Refining and Trade",
  },
  {
    id: "oil-trading-brokers",
    label: "Brokers Offering Oil Trading",
  },
  {
    id: "wti-vs-brent",
    label: "Impact on WTI and Brent Crude",
  },
  {
    id: "futures-curve",
    label: "Contango and Backwardation",
  },
  {
    id: "other-markets",
    label: "Impact on Currencies, Stocks and Inflation",
  },
  {
    id: "historical-examples",
    label: "Historical Oil Inventory Examples",
  },
  {
    id: "trading-risks",
    label: "Risks Around Inventory Releases",
  },
  {
    id: "economic-calendar",
    label: "How to Follow Oil Inventory Data",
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
    question: "What are US crude oil inventories?",
    answer:
      "US crude oil inventories are the quantities of crude oil held in storage within the United States. The economic calendar indicator generally measures the weekly change in commercial crude oil stocks, excluding the Strategic Petroleum Reserve.",
  },
  {
    question: "When is the EIA crude oil inventory report released?",
    answer:
      "The EIA Weekly Petroleum Status Report is normally released on Wednesday at 10:30 a.m. US Eastern Time. The release schedule may change during federal holiday weeks or other announced exceptions.",
  },
  {
    question: "What time is the EIA oil inventory report released in Malaysia and Singapore?",
    answer:
      "The normal Wednesday EIA release occurs at 10:30 p.m. in Malaysia and Singapore during US daylight saving time and at 11:30 p.m. during US standard time, subject to holiday schedule changes.",
  },
  {
    question: "What happens to oil prices when crude oil inventories rise?",
    answer:
      "A larger-than-expected inventory build may create downward pressure on crude oil prices because it can indicate a looser supply and demand balance. However, the market response depends on expectations, refinery activity, trade flows and other developments.",
  },
  {
    question: "Why can oil prices fall when inventories decline?",
    answer:
      "Oil prices may fall if the inventory draw is smaller than expected, if gasoline and distillate inventories indicate weaker market conditions, or if other economic and geopolitical developments outweigh the crude inventory data.",
  },
  {
    question: "What is the difference between EIA and API oil inventory reports?",
    answer:
      "The EIA report is published by a US government agency, while the API report is published by an oil and natural gas industry organisation. API normally releases its weekly bulletin before EIA, and the two reports may show different inventory estimates.",
  },
  {
    question: "Do US crude oil inventories include the Strategic Petroleum Reserve?",
    answer:
      "The EIA publishes information on both commercial inventories and the Strategic Petroleum Reserve. The headline commercial crude oil inventory change displayed in economic calendars generally excludes the SPR.",
  },
  {
    question: "Do US oil inventories affect Brent crude prices?",
    answer:
      "Yes. US inventory data can influence Brent through interconnected global oil markets and changes in supply and demand expectations. WTI is generally more directly linked to domestic US storage conditions.",
  },
  {
    question: "What are Cushing oil inventories?",
    answer:
      "Cushing inventories measure crude oil stocks at the storage and distribution hub in Cushing, Oklahoma. The hub serves as the physical delivery location for NYMEX WTI crude oil futures.",
  },
  {
    question: "Can oil inventory data predict the direction of oil prices?",
    answer:
      "Inventory data provides important information about petroleum market balances, but it cannot reliably predict price direction on its own. Market expectations, positioning, production, demand and other economic developments also influence prices.",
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
   BROKER DATABASE
========================================================= */

const BROKER_SLUGS = [
  "exness",
  "xm",
  "equiti",
];

const BROKER_DETAILS: Record<string, string> = {
  exness:
    "Offers trading instruments linked to WTI and Brent crude oil prices, subject to the applicable account conditions and regulatory entity.",

  xm:
    "Provides energy CFDs, including instruments linked to US crude oil and Brent crude oil benchmarks.",

  equiti:
    "Offers instruments linked to global energy markets, including WTI and Brent crude oil, depending on account and regional availability.",
};

type BrokerRow = {
  id: number | string;
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

type PreparedBroker = BrokerRow & {
  displayName: string;
};

async function getBrokers(): Promise<PreparedBroker[]> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(
        "id,slug,name,name_en,logo,rating,real_account_url"
      )
      .in("slug", BROKER_SLUGS)
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {
      console.error(
        "[US Oil Inventories English]",
        error.message
      );

      return [];
    }

    const brokers = (data ?? []) as BrokerRow[];

    return BROKER_SLUGS.flatMap((slug) => {
      const broker = brokers.find(
        (item) => item.slug === slug
      );

      if (!broker) {
        return [];
      }

      return [
        {
          ...broker,

          displayName:
            broker.name_en ||
            broker.name ||
            broker.slug,
        },
      ];
    });
  } catch (error) {
    console.error(
      "[US Oil Inventories English]",
      error
    );

    return [];
  }
}

function getSafeExternalUrl(
  value: string | null | undefined
): string | null {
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

function getBrokerRating(
  value: number | string | null
): number | null {
  if (
    value === null ||
    String(value).trim() === ""
  ) {
    return null;
  }

  const rating = Number(value);

  return (
    Number.isFinite(rating) &&
    rating > 0 &&
    rating <= 5
  )
    ? rating
    : null;
}

/* =========================================================
   SHARED COMPONENTS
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
      className="font-bold text-[#176ac8] underline-offset-4 hover:underline"
    >
      {children}
    </a>
  );
}

function Num({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      dir="ltr"
      className={`inline-block whitespace-nowrap tabular-nums ${className}`}
    >
      {children}
    </span>
  );
}

function Panel({
  title,
  icon,
  children,
  footnote,
}: {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  footnote?: ReactNode;
}) {
  return (
    <div className="my-6 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#f4f7fa] sm:my-7 sm:rounded-2xl">
      <div className="flex items-center gap-2.5 bg-[#102747] px-4 py-3.5 sm:px-5 sm:py-4">
        <span className="shrink-0 text-[#e1b95c]">
          {icon}
        </span>

        <h3 className="!m-0 !text-[14px] font-black leading-6 !text-white sm:!text-[17px]">
          {title}
        </h3>
      </div>

      <div className="p-3 sm:p-5">
        {children}
      </div>

      {footnote && (
        <div className="border-t border-[#dce5ed] px-4 py-3 text-[11px] leading-6 text-slate-500 sm:px-5 sm:text-xs">
          {footnote}
        </div>
      )}
    </div>
  );
}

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
      className="overflow-x-auto rounded-xl border border-slate-200 bg-white"
    >
      <table className="!m-0 w-full border-collapse">
        <thead>
          <tr className="bg-[#eaf0f7]">
            {headers.map((header, index) => (
              <th
                key={header}
                scope="col"
                className={`break-words px-2.5 py-3.5 !text-[12px] font-black leading-6 !text-[#102747] sm:px-5 sm:py-4 sm:!text-[15px] ${
                  index === 0
                    ? "!text-left"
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
              className="border-t border-slate-200 even:bg-slate-50/80"
            >
              {row.map((cell, columnIndex) => (
                <td
                  key={columnIndex}
                  className={`break-words px-2.5 py-3.5 align-middle !text-[12px] leading-6 text-slate-700 sm:px-5 sm:py-4 sm:!text-[15px] ${
                    columnIndex === 0
                      ? "!text-left font-bold"
                      : "!text-center"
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
  );
}

function InfoCard({
  label,
  value,
  color = "text-[#102747]",
}: {
  label: string;
  value: string;
  color?: string;
}) {
  return (
    <div className="flex min-h-[105px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-3 py-4 text-center">
      <div
        dir="ltr"
        className={`text-xl font-black tabular-nums sm:text-[27px] ${color}`}
      >
        {value}
      </div>

      <div className="mt-2 text-[11px] leading-5 text-slate-500 sm:text-[13px]">
        {label}
      </div>
    </div>
  );
}

/* =========================================================
   INVENTORY AND PRICE RELATIONSHIP
========================================================= */

function SupplyDemandVisual() {
  return (
    <Panel
      title="How Inventory Changes Can Influence Oil Prices"
      icon={<Activity size={22} />}
      footnote="Illustrative economic relationships assuming other factors remain unchanged. Actual market reactions may differ."
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 p-4">
            <div className="text-sm font-black text-[#102747] sm:text-base">
              Inventory Build
            </div>

            <TrendingUp
              size={24}
              className="text-[#176ac8]"
            />
          </div>

          <div className="p-4 sm:p-5">
            <div
              dir="ltr"
              aria-hidden="true"
              className="flex h-28 items-end justify-center gap-4 rounded-xl bg-slate-50 px-5 pt-4 sm:h-36"
            >
              {[32, 49, 70, 92].map(
                (height, index) => (
                  <div
                    key={index}
                    className="w-10 rounded-t-md bg-[#176ac8] sm:w-14"
                    style={{
                      height: `${height}%`,
                    }}
                  />
                )
              )}
            </div>

            <div className="mt-4 text-center text-xs leading-6 text-slate-500 sm:text-sm">
              Incoming crude oil supplies
              exceed withdrawals from storage.
            </div>

            <div className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-red-50 p-3 font-black text-red-600">
              <TrendingDown size={21} />

              Potential Bearish Pressure
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 p-4">
            <div className="text-sm font-black text-[#102747] sm:text-base">
              Inventory Draw
            </div>

            <TrendingDown
              size={24}
              className="text-[#176ac8]"
            />
          </div>

          <div className="p-4 sm:p-5">
            <div
              dir="ltr"
              aria-hidden="true"
              className="flex h-28 items-end justify-center gap-4 rounded-xl bg-slate-50 px-5 pt-4 sm:h-36"
            >
              {[92, 70, 49, 32].map(
                (height, index) => (
                  <div
                    key={index}
                    className="w-10 rounded-t-md bg-[#176ac8] sm:w-14"
                    style={{
                      height: `${height}%`,
                    }}
                  />
                )
              )}
            </div>

            <div className="mt-4 text-center text-xs leading-6 text-slate-500 sm:text-sm">
              Withdrawals exceed incoming
              crude oil supplies.
            </div>

            <div className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-emerald-50 p-3 font-black text-emerald-700">
              <TrendingUp size={21} />

              Potential Bullish Support
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   EIA VS API COMPARISON
========================================================= */

function ReportComparison() {
  return (
    <Panel
      title="EIA vs API Oil Inventory Reports"
      icon={<Scale size={22} />}
    >
      <DataTable
        headers={[
          "Comparison",
          "EIA Report",
          "API Report",
        ]}
        rows={[
          [
            "Publisher",
            "Energy Information Administration",
            "American Petroleum Institute",
          ],
          [
            "Organisation",
            "US government agency",
            "Industry organisation",
          ],
          [
            "Normal Release Day",
            "Wednesday",
            "Tuesday",
          ],
          [
            "US Eastern Time",
            <Num key="time">10:30 AM</Num>,
            <Num key="time">4:30 PM</Num>,
          ],
          [
            "Main Coverage",
            "Crude oil, products, refining and supply",
            "Petroleum inventories and industry operations",
          ],
          [
            "Report Availability",
            "Publicly available",
            "Detailed bulletin by subscription",
          ],
          [
            "Market Role",
            "Official weekly benchmark",
            "Earlier independent industry estimate",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   INTERNATIONAL RELEASE TIMES
========================================================= */

type ReportTime = {
  time: string;
  day: string;
};

type CountryTime = {
  country: string;
  flag: string;
  summer: ReportTime;
  winter: ReportTime;
};

function TimeCell({
  time,
  day,
}: ReportTime) {
  return (
    <div className="flex flex-col items-center justify-center gap-1">
      <Num className="font-black text-[#102747]">
        {time}
      </Num>

      <span className="text-[10px] leading-4 text-slate-500 sm:text-xs">
        {day}
      </span>
    </div>
  );
}

function CountryLabel({
  country,
  flag,
}: {
  country: string;
  flag: string;
}) {
  return (
    <div className="flex flex-col items-start gap-1.5">
      <span>{country}</span>

      <img
        src={`/flags/${flag}.svg`}
        alt=""
        width={27}
        height={18}
        className="!m-0 !h-[18px] !w-[27px] rounded-sm object-cover shadow-sm"
      />
    </div>
  );
}

const EIA_TIMES: CountryTime[] = [
  {
    country: "United States – New York",
    flag: "us",

    summer: {
      time: "10:30",
      day: "Wednesday",
    },

    winter: {
      time: "10:30",
      day: "Wednesday",
    },
  },
  {
    country: "Saudi Arabia",
    flag: "sa",

    summer: {
      time: "17:30",
      day: "Wednesday",
    },

    winter: {
      time: "18:30",
      day: "Wednesday",
    },
  },
  {
    country: "United Arab Emirates",
    flag: "ae",

    summer: {
      time: "18:30",
      day: "Wednesday",
    },

    winter: {
      time: "19:30",
      day: "Wednesday",
    },
  },
  {
    country: "India",
    flag: "in",

    summer: {
      time: "20:00",
      day: "Wednesday",
    },

    winter: {
      time: "21:00",
      day: "Wednesday",
    },
  },
  {
    country: "Thailand",
    flag: "th",

    summer: {
      time: "21:30",
      day: "Wednesday",
    },

    winter: {
      time: "22:30",
      day: "Wednesday",
    },
  },
  {
    country: "Indonesia – Jakarta",
    flag: "id",

    summer: {
      time: "21:30",
      day: "Wednesday",
    },

    winter: {
      time: "22:30",
      day: "Wednesday",
    },
  },
  {
    country: "Malaysia",
    flag: "my",

    summer: {
      time: "22:30",
      day: "Wednesday",
    },

    winter: {
      time: "23:30",
      day: "Wednesday",
    },
  },
  {
    country: "Singapore",
    flag: "sg",

    summer: {
      time: "22:30",
      day: "Wednesday",
    },

    winter: {
      time: "23:30",
      day: "Wednesday",
    },
  },
  {
    country: "Philippines",
    flag: "ph",

    summer: {
      time: "22:30",
      day: "Wednesday",
    },

    winter: {
      time: "23:30",
      day: "Wednesday",
    },
  },
  {
    country: "Japan",
    flag: "jp",

    summer: {
      time: "23:30",
      day: "Wednesday",
    },

    winter: {
      time: "00:30",
      day: "Thursday",
    },
  },
];

const API_TIMES: CountryTime[] = [
  {
    country: "United States – New York",
    flag: "us",

    summer: {
      time: "16:30",
      day: "Tuesday",
    },

    winter: {
      time: "16:30",
      day: "Tuesday",
    },
  },
  {
    country: "Saudi Arabia",
    flag: "sa",

    summer: {
      time: "23:30",
      day: "Tuesday",
    },

    winter: {
      time: "00:30",
      day: "Wednesday",
    },
  },
  {
    country: "United Arab Emirates",
    flag: "ae",

    summer: {
      time: "00:30",
      day: "Wednesday",
    },

    winter: {
      time: "01:30",
      day: "Wednesday",
    },
  },
  {
    country: "India",
    flag: "in",

    summer: {
      time: "02:00",
      day: "Wednesday",
    },

    winter: {
      time: "03:00",
      day: "Wednesday",
    },
  },
  {
    country: "Thailand",
    flag: "th",

    summer: {
      time: "03:30",
      day: "Wednesday",
    },

    winter: {
      time: "04:30",
      day: "Wednesday",
    },
  },
  {
    country: "Indonesia – Jakarta",
    flag: "id",

    summer: {
      time: "03:30",
      day: "Wednesday",
    },

    winter: {
      time: "04:30",
      day: "Wednesday",
    },
  },
  {
    country: "Malaysia",
    flag: "my",

    summer: {
      time: "04:30",
      day: "Wednesday",
    },

    winter: {
      time: "05:30",
      day: "Wednesday",
    },
  },
  {
    country: "Singapore",
    flag: "sg",

    summer: {
      time: "04:30",
      day: "Wednesday",
    },

    winter: {
      time: "05:30",
      day: "Wednesday",
    },
  },
  {
    country: "Philippines",
    flag: "ph",

    summer: {
      time: "04:30",
      day: "Wednesday",
    },

    winter: {
      time: "05:30",
      day: "Wednesday",
    },
  },
  {
    country: "Japan",
    flag: "jp",

    summer: {
      time: "05:30",
      day: "Wednesday",
    },

    winter: {
      time: "06:30",
      day: "Wednesday",
    },
  },
];

function ReportTimes({
  title,
  countries,
}: {
  title: string;
  countries: CountryTime[];
}) {
  return (
    <Panel
      title={title}
      icon={<Clock3 size={22} />}
      footnote="All times use the 24-hour format. Daylight saving and standard time refer to US Eastern Time. Release schedules may change during US public holidays."
    >
      <DataTable
        headers={[
          "Country / City",
          "US Daylight Saving",
          "US Standard Time",
        ]}
        rows={countries.map((item) => [
          <CountryLabel
            key="country"
            country={item.country}
            flag={item.flag}
          />,

          <TimeCell
            key="summer"
            {...item.summer}
          />,

          <TimeCell
            key="winter"
            {...item.winter}
          />,
        ])}
      />
    </Panel>
  );
}

/* =========================================================
   COMMERCIAL INVENTORIES VS SPR
========================================================= */

function InventoryTypes() {
  return (
    <Panel
      title="Commercial Crude Oil Stocks vs the Strategic Petroleum Reserve"
      icon={<Database size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf2fb] text-[#176ac8]">
            <Factory size={26} />
          </div>

          <h4 className="!mb-0 !mt-4 text-base font-black text-[#102747]">
            Commercial Crude Oil Stocks
          </h4>

          <div className="mt-4 space-y-2 text-sm leading-7 text-slate-600">
            <div>
              • Held within the commercial petroleum sector.
            </div>

            <div>
              • Used in normal supply and refining operations.
            </div>

            <div>
              • Reflect changes in market supply and demand.
            </div>

            <div>
              • Form the basis of the headline weekly inventory indicator.
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
            <ShieldCheck size={26} />
          </div>

          <h4 className="!mb-0 !mt-4 text-base font-black text-[#102747]">
            Strategic Petroleum Reserve (SPR)
          </h4>

          <div className="mt-4 space-y-2 text-sm leading-7 text-slate-600">
            <div>
              • Emergency oil reserve managed by the US government.
            </div>

            <div>
              • Intended to support energy supply security.
            </div>

            <div>
              • Affected by government release and replenishment decisions.
            </div>

            <div>
              • Excluded from commercial crude oil inventories.
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   INVENTORY REPORT READING EXAMPLE
========================================================= */

function InventoryReadingExample() {
  return (
    <Panel
      title="How to Interpret a Crude Oil Inventory Release"
      icon={<BarChart3 size={22} />}
      footnote="Hypothetical figures expressed in millions of barrels. The example is for educational purposes."
    >
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <InfoCard
          label="Actual"
          value="-3.5M"
          color="text-emerald-700"
        />

        <InfoCard
          label="Forecast"
          value="-1.0M"
        />

        <InfoCard
          label="Previous"
          value="+0.8M"
        />
      </div>

      <div className="mt-4 rounded-xl border border-[#dce5ed] bg-white p-4 text-center sm:p-6">
        <div className="text-sm font-bold text-slate-600">
          Inventory Surprise Relative to Expectations
        </div>

        <div
          dir="ltr"
          className="mt-3 text-xl font-black text-[#102747] sm:text-3xl"
        >
          -3.5M - (-1.0M) = -2.5M
        </div>

        <div className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm font-bold leading-7 text-emerald-700">
          Inventories declined by 2.5 million
          barrels more than expected,
          potentially supporting oil prices.
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   MARKET REACTION SCENARIOS
========================================================= */

function InventoryScenarios() {
  const scenarios = [
    {
      name: "Larger-than-expected build",
      forecast: "+1.0M",
      actual: "+4.0M",
      reaction: "Bearish pressure",
      positive: false,
    },
    {
      name: "Smaller-than-expected build",
      forecast: "+3.0M",
      actual: "+0.5M",
      reaction: "Bullish support",
      positive: true,
    },
    {
      name: "Larger-than-expected draw",
      forecast: "-1.0M",
      actual: "-4.0M",
      reaction: "Bullish support",
      positive: true,
    },
    {
      name: "Smaller-than-expected draw",
      forecast: "-4.0M",
      actual: "-1.0M",
      reaction: "Bearish pressure",
      positive: false,
    },
    {
      name: "Build instead of an expected draw",
      forecast: "-2.0M",
      actual: "+3.0M",
      reaction: "Bearish pressure",
      positive: false,
    },
    {
      name: "Draw instead of an expected build",
      forecast: "+2.0M",
      actual: "-3.0M",
      reaction: "Bullish support",
      positive: true,
    },
  ];

  return (
    <Panel
      title="Potential Oil Price Reactions to Inventory Data"
      icon={<Activity size={22} />}
      footnote="These illustrative scenarios describe potential reactions to inventory surprises, assuming other market factors remain unchanged."
    >
      <DataTable
        headers={[
          "Inventory Scenario",
          "Forecast",
          "Actual",
          "Potential Reaction",
        ]}
        rows={scenarios.map((item) => [
          item.name,

          <Num key="forecast">
            {item.forecast}
          </Num>,

          <Num key="actual">
            {item.actual}
          </Num>,

          <span
            key="reaction"
            className={`font-black ${
              item.positive
                ? "text-emerald-700"
                : "text-red-600"
            }`}
          >
            {item.reaction}
          </span>,
        ])}
      />
    </Panel>
  );
}

/* =========================================================
   PETROLEUM REPORT COMPONENTS
========================================================= */

function ReportComponents() {
  const items = [
    {
      title: "Commercial Crude Oil Stocks",

      description:
        "Measure the quantity of crude oil held in commercial storage and its weekly change.",

      icon: <Droplets size={24} />,
    },
    {
      title: "Gasoline Inventories",

      description:
        "Provide insight into supply and consumption conditions in the motor fuel market.",

      icon: <Activity size={24} />,
    },
    {
      title: "Distillate Inventories",

      description:
        "Cover products including diesel and heating oil, which are influenced by industrial activity, transportation and weather.",

      icon: <Layers3 size={24} />,
    },
    {
      title: "Cushing Crude Oil Stocks",

      description:
        "Provide information about storage conditions at the physical delivery hub for WTI crude oil futures.",

      icon: <Database size={24} />,
    },
    {
      title: "Production, Imports and Exports",

      description:
        "Help explain the physical flows of crude oil entering and leaving the US petroleum market.",

      icon: <Globe2 size={24} />,
    },
    {
      title: "Refinery Operations",

      description:
        "Measure refinery activity and provide insight into demand for crude oil used to produce petroleum products.",

      icon: <Factory size={24} />,
    },
  ];

  return (
    <Panel
      title="Key Data Within the Weekly Petroleum Report"
      icon={<BookOpen size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8]">
                {item.icon}
              </div>

              <div className="text-sm font-black leading-6 text-[#102747] sm:text-base">
                {item.title}
              </div>
            </div>

            <div className="mt-4 text-xs leading-7 text-slate-600 sm:text-sm">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   OIL SUPPLY BALANCE
========================================================= */

function OilBalanceVisual() {
  return (
    <Panel
      title="Understanding the US Crude Oil Inventory Balance"
      icon={<Database size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-3">
        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-center sm:p-5">
          <div className="flex items-center justify-center gap-2 font-black text-emerald-700">
            <TrendingUp size={23} />

            Incoming Flows
          </div>

          <div className="mt-4 space-y-2 text-sm leading-7 text-emerald-800">
            <div>Domestic production</div>

            <div>Crude oil imports</div>

            <div>Transfers into commercial stocks</div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#eaf2fb] text-[#176ac8]">
            <Database size={30} />
          </div>

          <div className="mt-3 text-center font-black text-[#102747]">
            Commercial Crude Inventories
          </div>

          <div className="mt-2 text-center text-xs leading-6 text-slate-500">
            Change according to incoming flows,
            withdrawals and statistical adjustments.
          </div>
        </div>

        <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-center sm:p-5">
          <div className="flex items-center justify-center gap-2 font-black text-red-600">
            <TrendingDown size={23} />

            Outgoing Flows
          </div>

          <div className="mt-4 space-y-2 text-sm leading-7 text-red-700">
            <div>Crude oil refinery inputs</div>

            <div>Crude oil exports</div>

            <div>Transfers out of inventories</div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   BROKER CARDS
========================================================= */

function BrokerCards({
  brokers,
}: {
  brokers: PreparedBroker[];
}) {
  if (!brokers.length) {
    return null;
  }

  const hasAccountLinks = brokers.some(
    (broker) =>
      Boolean(
        getSafeExternalUrl(
          broker.real_account_url
        )
      )
  );

  return (
    <Panel
      title="Brokers Offering Oil and Energy Trading"
      icon={<ShieldCheck size={22} />}
    >
      <div className="space-y-2.5 sm:space-y-3">
        {brokers.map((broker) => {
          const rating =
            getBrokerRating(broker.rating);

          const accountUrl =
            getSafeExternalUrl(
              broker.real_account_url
            );

          const reviewUrl =
            `/en/brokers/${broker.slug}`;

          return (
            <div
              key={broker.id}
              className="grid min-w-0 grid-cols-2 items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm md:grid-cols-[150px_minmax(0,1fr)_155px] md:gap-4 md:p-4 xl:grid-cols-[180px_minmax(0,1fr)_190px]"
            >
              {/* BROKER LOGO */}

              <div className="min-w-0">
                <Link
                  href={reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-[58px] items-center justify-center overflow-hidden !no-underline md:h-[80px] xl:h-[88px]"
                >
                  {broker.logo ? (
                    <img
                      src={broker.logo}
                      alt={`${broker.displayName} logo`}
                      loading="lazy"
                      className="!m-0 !block !h-[58px] !w-[125px] !max-w-full !rounded-none object-contain md:!h-[75px] md:!w-[150px] md:scale-[1.2] xl:!w-[175px]"
                    />
                  ) : (
                    <span className="text-center text-sm font-black text-[#102747]">
                      {broker.displayName}
                    </span>
                  )}
                </Link>

                {rating !== null && (
                  <div className="mt-1 flex items-center justify-center gap-1 text-xs font-black text-[#102747] md:hidden">
                    <Star
                      size={14}
                      fill="#e1b95c"
                      className="text-[#e1b95c]"
                    />

                    <Num>
                      {rating.toFixed(2)} / 5
                    </Num>
                  </div>
                )}
              </div>

              {/* DESKTOP AND TABLET INFORMATION */}

              <div className="hidden min-w-0 md:block">
                <Link
                  href={reviewUrl}
                  className="text-base font-black !text-[#102747] !no-underline lg:text-lg"
                >
                  {broker.displayName}
                </Link>

                <div className="mt-2 text-xs leading-6 text-slate-500 lg:text-[13px]">
                  {BROKER_DETAILS[broker.slug]}
                </div>

                {rating !== null && (
                  <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs">
                    <Star
                      size={15}
                      fill="#e1b95c"
                      className="text-[#e1b95c]"
                    />

                    <Num className="font-black text-[#102747]">
                      {rating.toFixed(2)} / 5
                    </Num>

                    <span className="text-[11px] text-slate-500">
                      Broker Alarab Rating
                    </span>
                  </div>
                )}
              </div>

              {/* BROKER ACTIONS */}

              <div className="flex min-w-0 flex-col gap-1.5 border-l border-slate-100 pl-3 md:gap-2 md:pl-4">
                <Link
                  href={reviewUrl}
                  className="flex min-h-[36px] items-center justify-center rounded-lg border border-[#176ac8] px-2 py-2 text-center text-[11px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 md:min-h-[40px] md:text-xs"
                >
                  Broker Review
                </Link>

                {accountUrl && (
                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 py-2 text-center text-[11px] font-black !text-white !no-underline transition hover:bg-[#102747] md:min-h-[40px] md:text-xs"
                  >
                    Open Account

                    <ExternalLink
                      size={12}
                      className="shrink-0"
                    />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 space-y-1 text-[10px] leading-6 text-slate-500 sm:text-xs">
        {hasAccountLinks && (
          <div>
            Broker Alarab may receive compensation
            through certain referral links.
          </div>
        )}

        <div>
          Product availability and trading conditions
          vary by account type, jurisdiction
          and regulatory entity. CFD trading
          involves significant capital risk.
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   WTI VS BRENT
========================================================= */

function BenchmarkComparison() {
  return (
    <Panel
      title="How US Inventories Affect WTI and Brent Crude"
      icon={<Scale size={22} />}
    >
      <DataTable
        headers={[
          "Market Factor",
          "WTI Crude Oil",
          "Brent Crude Oil",
        ]}
        rows={[
          [
            "Primary Benchmark",
            "US crude oil market",
            "International crude oil market",
          ],
          [
            "EIA Inventory Data",
            "Relatively direct exposure",
            "Influence through global markets",
          ],
          [
            "Cushing Storage",
            "Directly relevant",
            "Less directly relevant",
          ],
          [
            "OPEC+ Decisions",
            "Significant influence",
            "Significant influence",
          ],
          [
            "Global Shipping Disruptions",
            "Can influence pricing",
            "Potentially more direct influence",
          ],
          [
            "Common CFD Symbols",
            <Num key="symbol">USOIL</Num>,
            <Num key="symbol">UKOIL</Num>,
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   FUTURES CURVE VISUAL
========================================================= */

function FuturesCurveCard({
  type,
  title,
  description,
}: {
  type: "contango" | "backwardation";
  title: string;
  description: string;
}) {
  const rising = type === "contango";

  const values = rising
    ? [72, 74, 76, 78]
    : [78, 76, 74, 72];

  const points = values.map(
    (value, index) => ({
      x: 48 + index * 76,
      y: 138 - (value - 70) * 13,
    })
  );

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="text-center">
        <div className="text-lg font-black text-[#102747]">
          {title}
        </div>

        <div className="mt-2 text-xs leading-6 text-slate-500">
          {description}
        </div>
      </div>

      <svg
        viewBox="0 0 320 180"
        role="img"
        aria-label={
          rising
            ? "Illustrative upward-sloping oil futures curve"
            : "Illustrative downward-sloping oil futures curve"
        }
        className="mt-4 h-auto w-full"
      >
        <rect
          x="10"
          y="8"
          width="300"
          height="150"
          rx="10"
          fill="#f4f7fa"
        />

        {[72, 74, 76, 78].map((value) => {
          const y =
            138 - (value - 70) * 13;

          return (
            <g key={value}>
              <line
                x1="40"
                y1={y}
                x2="294"
                y2={y}
                stroke="#dce5ed"
                strokeDasharray="4 4"
              />

              <text
                x="33"
                y={y + 4}
                textAnchor="end"
                fontSize="10"
                fill="#64748b"
              >
                {value}
              </text>
            </g>
          );
        })}

        <polyline
          points={points
            .map(
              (point) =>
                `${point.x},${point.y}`
            )
            .join(" ")}
          fill="none"
          stroke={
            rising ? "#176ac8" : "#059669"
          }
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {points.map((point, index) => (
          <g key={index}>
            <circle
              cx={point.x}
              cy={point.y}
              r="4"
              fill="#ffffff"
              stroke={
                rising
                  ? "#176ac8"
                  : "#059669"
              }
              strokeWidth="2.5"
            />

            <text
              x={point.x}
              y="172"
              textAnchor="middle"
              fontSize="10"
              fill="#64748b"
            >
              M{index + 1}
            </text>
          </g>
        ))}
      </svg>

      <div className="mt-2 text-center text-[11px] text-slate-500">
        Futures delivery months 1–4
      </div>
    </div>
  );
}

function FuturesCurveVisual() {
  return (
    <Panel
      title="Oil Futures Curve: Contango vs Backwardation"
      icon={<BarChart3 size={22} />}
      footnote="Hypothetical futures prices in USD per barrel, used to illustrate the two market structures."
    >
      <div className="grid gap-3 md:grid-cols-2">
        <FuturesCurveCard
          type="contango"
          title="Contango"
          description="Later-dated contracts trade above near-term futures."
        />

        <FuturesCurveCard
          type="backwardation"
          title="Backwardation"
          description="Near-term futures trade above later-dated contracts."
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   HISTORICAL INVENTORY CHART
========================================================= */

function HistoricalInventoryChart() {
  const data = [
    {
      date: "03 Apr",
      value: 484.37,
    },
    {
      date: "10 Apr",
      value: 503.618,
    },
    {
      date: "17 Apr",
      value: 518.64,
    },
    {
      date: "24 Apr",
      value: 527.631,
    },
  ];

  return (
    <Panel
      title="US Commercial Crude Oil Inventories in April 2020"
      icon={<BarChart3 size={22} />}
      footnote={
        <>
          Commercial crude oil stocks excluding
          the Strategic Petroleum Reserve,
          expressed in millions of barrels.
          {" "}Source:{" "}
          <ExternalSource href={SOURCES.historicalStocks}>
            EIA Historical Data
          </ExternalSource>
          .
        </>
      }
    >
      <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
        <div
          dir="ltr"
          className="flex h-[190px] items-end gap-2 sm:h-[250px] sm:gap-5"
        >
          {data.map((item) => (
            <div
              key={item.date}
              className="flex h-full min-w-0 flex-1 flex-col justify-end"
            >
              <div className="mb-2 text-center text-[11px] font-black text-[#102747] sm:text-[15px]">
                {item.value.toFixed(1)}
              </div>

              <div
                className="mx-auto w-full max-w-[110px] rounded-t-lg bg-gradient-to-t from-[#102747] to-[#176ac8]"
                style={{
                  height: `${item.value / 600 * 75}%`,
                }}
              />

              <div className="mt-3 text-center text-[10px] font-bold text-slate-600 sm:text-xs">
                {item.date}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 border-t border-slate-100 pt-4 text-center">
          <div className="text-xs text-slate-500">
            Inventory Increase Between April 3 and April 24
          </div>

          <div
            dir="ltr"
            className="mt-2 text-2xl font-black text-[#176ac8] sm:text-3xl"
          >
            +43.26M
          </div>

          <div className="mt-1 text-xs text-slate-500">
            Million Barrels
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   HISTORICAL CASE STUDIES
========================================================= */

function HistoricalCases() {
  return (
    <div className="my-6 grid gap-4 lg:grid-cols-2">
      <div className="overflow-hidden rounded-xl border border-[#dce5ed] bg-white">
        <div className="bg-[#102747] p-4">
          <div className="text-xs font-bold text-[#e1b95c]">
            2017
          </div>

          <div className="mt-1 font-black text-white">
            Hurricane Harvey and US Refinery Disruptions
          </div>
        </div>

        <div className="p-4 sm:p-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-[#edf4fb] p-3 text-center">
              <Num className="text-xl font-black text-[#176ac8]">
                +0.8M
              </Num>

              <div className="mt-2 text-[11px] leading-5 text-slate-500">
                Cushing Crude Inventories
              </div>
            </div>

            <div className="rounded-lg bg-[#edf4fb] p-3 text-center">
              <Num className="text-xl font-black text-[#176ac8]">
                +1.7M
              </Num>

              <div className="mt-2 text-[11px] leading-5 text-slate-500">
                US Gulf Coast Inventories
              </div>
            </div>
          </div>

          <div className="mt-4 text-sm leading-7 text-slate-600">
            Hurricane-related refinery disruptions
            reduced demand for crude oil and
            contributed to inventory builds
            during the week ending September 1,
            while refined fuel markets faced
            different supply conditions.
          </div>

          <div className="mt-4 text-xs">
            <ExternalSource href={SOURCES.harvey}>
              EIA Short-Term Energy Outlook, September 2017
            </ExternalSource>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#dce5ed] bg-white">
        <div className="bg-[#102747] p-4">
          <div className="text-xs font-bold text-[#e1b95c]">
            2020
          </div>

          <div className="mt-1 font-black text-white">
            Storage Constraints and Negative WTI Prices
          </div>
        </div>

        <div className="p-4 sm:p-5">
          <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-center">
            <div className="text-xs text-red-600">
              Front-Month WTI Intraday Low
            </div>

            <div
              dir="ltr"
              className="mt-2 text-3xl font-black text-red-600"
            >
              -$40.32
            </div>

            <div className="mt-2 text-xs text-red-600">
              April 20, 2020
            </div>
          </div>

          <div className="mt-4 text-sm leading-7 text-slate-600">
            A collapse in petroleum demand,
            rising inventories, limited
            available storage and the
            approaching expiration of the
            May futures contract created
            exceptional market conditions.
          </div>

          <div className="mt-4 text-xs">
            <ExternalSource href={SOURCES.negativeOil}>
              EIA Analysis of Negative Oil Prices
            </ExternalSource>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   ECONOMIC CALENDAR CARD
========================================================= */

function EconomicCalendarCard() {
  return (
    <div className="my-6 overflow-hidden rounded-xl border border-[#dce5ed] bg-gradient-to-r from-[#102747] to-[#194775] shadow-sm sm:rounded-2xl">
      <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#e1b95c] sm:h-[60px] sm:w-[60px]">
            <CalendarDays size={28} />
          </div>

          <div>
            <div className="text-base font-black text-white sm:text-xl">
              Broker Alarab Economic Calendar
            </div>

            <div className="mt-2 text-xs leading-6 text-white/75 sm:text-sm">
              Follow upcoming oil inventory
              releases, market forecasts,
              actual readings and other
              market-moving economic events.
            </div>
          </div>
        </div>

        <Link
          href={LINKS.calendar}
          className="flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#e1b95c] px-5 py-3 text-sm font-black !text-[#102747] !no-underline transition hover:bg-[#f0cb78]"
        >
          Economic Calendar

          <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}

/* =========================================================
   TRADING RISK CARDS
========================================================= */

function TradingRiskCards() {
  const risks = [
    {
      title: "Wider Spreads",

      description:
        "The difference between bid and ask prices may increase around major oil inventory announcements.",
    },
    {
      title: "Price Slippage",

      description:
        "Orders may be executed at prices different from their requested levels during rapid market movements.",
    },
    {
      title: "Rapid Price Reversals",

      description:
        "The initial market direction may change as participants assess the wider details of the report.",
    },
    {
      title: "Leveraged Exposure",

      description:
        "Larger positions increase the financial impact of oil price fluctuations and potential losses.",
    },
  ];

  return (
    <Panel
      title="Key Risks Around Oil Inventory Announcements"
      icon={<AlertTriangle size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {risks.map((item) => (
          <div
            key={item.title}
            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-500">
              <AlertTriangle size={19} />
            </div>

            <div>
              <div className="font-black text-[#102747]">
                {item.title}
              </div>

              <div className="mt-1.5 text-xs leading-6 text-slate-600 sm:text-sm">
                {item.description}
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
      title: "What Factors Affect Natural Gas Prices?",

      description:
        "Understand the role of supply, demand, weather and storage in natural gas markets.",

      href: LINKS.naturalGas,
    },
    {
      title: "What Is Fundamental Analysis?",

      description:
        "Learn how economic data and market fundamentals influence financial asset prices.",

      href: LINKS.fundamentalAnalysis,
    },
    {
      title: "The VIX Fear Index Explained",

      description:
        "Understand market volatility, investor sentiment and uncertainty.",

      href: LINKS.vix,
    },
    {
      title: "Forex Risk and Money Management",

      description:
        "Explore position sizing, capital exposure and trading risk calculations.",

      href: LINKS.riskManagement,
    },
  ];

  return (
    <Panel
      title="Related Energy Market and Trading Guides"
      icon={<BookOpen size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {articles.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-[#176ac8]"
          >
            <div className="min-w-0 flex-1">
              <div className="text-sm font-black leading-6 text-[#102747] group-hover:text-[#176ac8]">
                {item.title}
              </div>

              <div className="mt-1 text-xs leading-6 text-slate-500">
                {item.description}
              </div>
            </div>

            <ArrowRight
              size={18}
              className="shrink-0 text-[#176ac8]"
            />
          </Link>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   OFFICIAL REFERENCES
========================================================= */

function OfficialReferences() {
  return (
    <Panel
      title="Official Crude Oil Inventory Data Sources"
      icon={<BookOpen size={22} />}
    >
      <div className="space-y-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="font-black text-[#102747]">
            US Energy Information Administration (EIA)
          </div>

          <div className="mt-2 text-sm leading-7 text-slate-600">
            Official weekly petroleum statistics,
            inventory data, refinery operations
            and historical energy price information.
          </div>

          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <ExternalSource href={SOURCES.eia}>
              Weekly Petroleum Status Report
            </ExternalSource>

            <ExternalSource href={SOURCES.eiaSchedule}>
              Release Schedule
            </ExternalSource>

            <ExternalSource href={SOURCES.eiaBalance}>
              Oil Market Balance
            </ExternalSource>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="font-black text-[#102747]">
            American Petroleum Institute (API)
          </div>

          <div className="mt-2 text-sm leading-7 text-slate-600">
            Weekly industry statistics covering
            US crude oil inventories and
            petroleum products.
          </div>

          <div className="mt-3 text-sm">
            <ExternalSource href={SOURCES.api}>
              Weekly Statistical Bulletin
            </ExternalSource>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function USOilInventoriesEnglishPage() {
  const brokers = await getBrokers();

  const articleContents = contents.filter(
    (item) =>
      item.id !== "oil-trading-brokers" ||
      brokers.length > 0
  );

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
      contents={articleContents}
      structuredData={
        <>
          <ArticleStructuredData
            config={ARTICLE_SEO}
          />

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(
                FAQ_SCHEMA
              ).replace(/</g, "\\u003c"),
            }}
          />
        </>
      }
      introduction={
        <>
          <Paragraph>
            <Strong>
              US crude oil inventories
            </Strong>{" "}
            are among the most closely
            watched indicators in global
            energy markets. Weekly inventory
            changes provide insight into the
            balance between petroleum supply
            and demand, influencing expectations
            for West Texas Intermediate (WTI)
            and Brent crude oil prices.
          </Paragraph>

          <Paragraph>
            A larger-than-expected increase
            in crude oil inventories can
            create downward pressure on
            oil prices, while a larger-than-expected
            inventory draw may provide bullish
            support.
          </Paragraph>

          <Paragraph>
            However, the relationship between
            oil stocks and prices is not
            always straightforward. Crude
            oil can rise despite an inventory
            build or decline following a
            substantial draw. Market expectations,
            refinery activity, production,
            international trade and wider
            economic developments all influence
            the final market reaction.
          </Paragraph>

          <Paragraph>
            This guide explains how US crude
            oil inventory reports work, the
            differences between EIA and API
            data, when the reports are released,
            and how traders and market analysts
            interpret their potential impact
            on oil prices.
          </Paragraph>
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-are-oil-inventories"
        eyebrow="Petroleum Market Fundamentals"
        title="What Are US Crude Oil Inventories?"
      >
        <Paragraph>
          US crude oil inventories refer
          to the volume of crude oil
          held within the United States
          at storage facilities, refineries,
          pipelines and other petroleum
          infrastructure.
        </Paragraph>

        <Paragraph>
          Inventories provide a physical
          buffer between current supply
          and demand. When incoming oil
          supplies exceed withdrawals,
          crude can accumulate in storage.
          When withdrawals exceed incoming
          supplies, inventories can fall.
        </Paragraph>

        <Paragraph>
          The headline crude oil inventory
          indicator displayed in economic
          calendars generally measures
          the weekly change in commercial
          crude oil stocks, excluding
          the Strategic Petroleum Reserve.
        </Paragraph>

        <Paragraph>
          For example, a reported increase
          of three million barrels represents
          the change relative to the
          previous week. It does not
          mean that total US crude oil
          inventories are only three
          million barrels.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="why-inventories-matter"
        eyebrow="Oil Supply and Demand"
        title="Why Do US Crude Oil Inventories Affect Oil Prices?"
      >
        <Paragraph>
          The United States is a major
          producer, consumer, refiner
          and exporter of petroleum.
          Its inventory statistics provide
          timely information about the
          physical conditions of an
          important part of the global
          oil market.
        </Paragraph>

        <Paragraph>
          Rising inventories may suggest
          that crude supplies are
          accumulating relative to current
          refinery consumption and other
          withdrawals. Falling inventories
          may indicate that available
          supplies are being depleted.
        </Paragraph>

        <SupplyDemandVisual />

        <Paragraph>
          However, inventory changes do
          not directly measure final
          consumer demand. A crude oil
          build can result from refinery
          maintenance or rising imports
          rather than a decline in
          gasoline consumption.
        </Paragraph>

        <Paragraph>
          This distinction makes inventory
          data an important element of{" "}
          <ArticleLink href={LINKS.fundamentalAnalysis}>
            fundamental analysis
          </ArticleLink>
          , rather than an independent
          indicator that reliably determines
          the direction of oil prices.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="eia-vs-api"
        eyebrow="Weekly Oil Market Reports"
        title="What Is the Difference Between EIA and API Oil Inventory Reports?"
      >
        <SubHeading>
          The EIA Weekly Petroleum Status Report
        </SubHeading>

        <Paragraph>
          The US Energy Information
          Administration publishes the
          Weekly Petroleum Status Report,
          commonly referred to as the
          EIA oil inventory report.
        </Paragraph>

        <Paragraph>
          It includes information on
          crude oil inventories, gasoline
          and distillate stocks, domestic
          oil production, refinery operations,
          imports and exports.
        </Paragraph>

        <Paragraph>
          The report uses weekly surveys
          and statistical estimation
          methods to provide an official
          assessment of US petroleum
          market conditions.
        </Paragraph>

        <SubHeading>
          The API Weekly Statistical Bulletin
        </SubHeading>

        <Paragraph>
          The American Petroleum Institute
          publishes its Weekly Statistical
          Bulletin, which covers crude
          oil and refined petroleum
          products, along with aspects
          of refinery operations.
        </Paragraph>

        <Paragraph>
          API data normally becomes
          available before the official
          EIA report. Market participants
          often use the earlier release
          to reassess their expectations
          for the following day's
          government statistics.
        </Paragraph>

        <ReportComparison />

        <Note
          title="API Data Is Not an Official EIA Forecast"
          tone="blue"
        >
          API and EIA publish independent
          estimates. Differences in reporting
          coverage, estimation methods
          and data collection can produce
          different results for the same
          reporting period.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="release-time"
        eyebrow="Economic Release Schedule"
        title="When Are US Crude Oil Inventory Reports Released?"
      >
        <Paragraph>
          The EIA Weekly Petroleum Status
          Report is normally released
          every Wednesday at 10:30 a.m.
          US Eastern Time. Its data
          generally covers the reporting
          week ending on the previous
          Friday.
        </Paragraph>

        <Paragraph>
          This corresponds to 14:30 UTC
          during US daylight saving time
          and 15:30 UTC during US
          standard time.
        </Paragraph>

        <ReportTimes
          title="EIA Crude Oil Inventories – International Release Times"
          countries={EIA_TIMES}
        />

        <SubHeading>
          API Crude Oil Inventory Release Time
        </SubHeading>

        <Paragraph>
          The API weekly bulletin is
          normally released at approximately
          4:30 p.m. US Eastern Time
          on Tuesday. For traders based
          in Asia and parts of the
          Middle East, the release
          occurs after midnight on
          Wednesday.
        </Paragraph>

        <ReportTimes
          title="API Crude Oil Inventories – International Release Times"
          countries={API_TIMES}
        />

        <Note
          title="Public Holiday Schedule Changes"
          tone="amber"
        >
          US federal holidays may change
          the usual report release day
          or time. Check the{" "}
          <ArticleLink href={LINKS.calendar}>
            economic calendar
          </ArticleLink>{" "}
          and the{" "}
          <ExternalSource href={SOURCES.eiaSchedule}>
            official EIA release schedule
          </ExternalSource>{" "}
          for the actual publication time.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="commercial-vs-strategic"
        eyebrow="Crude Oil Inventory Categories"
        title="Commercial Oil Inventories vs the Strategic Petroleum Reserve"
      >
        <Paragraph>
          Commercial crude oil stocks
          and the Strategic Petroleum
          Reserve serve different purposes.
          Commercial inventories support
          normal petroleum market activities,
          while the SPR is a government-managed
          emergency oil reserve.
        </Paragraph>

        <InventoryTypes />

        <Paragraph>
          A government decision to
          release oil from the SPR
          can make additional barrels
          available to the commercial
          market. Conversely, replenishing
          the reserve can create additional
          demand for crude oil.
        </Paragraph>

        <Paragraph>
          Understanding these movements
          helps distinguish normal
          commercial inventory changes
          from developments associated
          with government energy policies.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="how-to-read"
        eyebrow="Understanding Economic Data"
        title="How to Read the US Crude Oil Inventory Report"
      >
        <Paragraph>
          Economic calendars typically
          display three figures for
          the headline oil inventory
          indicator: the actual reading,
          the consensus forecast and
          the previous reading.
        </Paragraph>

        <Panel
          title="Three Key Oil Inventory Data Points"
          icon={<BarChart3 size={22} />}
        >
          <DataTable
            headers={[
              "Reading",
              "What It Represents",
            ]}
            rows={[
              [
                "Actual",
                "The announced weekly inventory change",
              ],
              [
                "Forecast",
                "The market's expected inventory change",
              ],
              [
                "Previous",
                "The inventory change reported for the previous week",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          A positive reading represents
          an inventory build, while
          a negative reading represents
          an inventory draw. However,
          the difference between the
          actual result and market
          expectations often provides
          more useful information about
          the immediate price reaction.
        </Paragraph>

        <InventoryReadingExample />

        <Paragraph>
          In this hypothetical example,
          analysts expected inventories
          to decline by one million
          barrels, but the reported
          draw was 3.5 million barrels.
          The result suggests a tighter
          inventory balance than the
          consensus had anticipated.
        </Paragraph>

        <Paragraph>
          A larger draw does not
          necessarily mean that final
          consumer demand increased.
          It could also reflect reduced
          imports, increased exports
          or changes in domestic production.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="price-impact"
        eyebrow="Oil Inventory Builds and Draws"
        title="How Do Rising and Falling Crude Oil Inventories Affect Prices?"
      >
        <SubHeading>
          What Happens When Oil Inventories Rise?
        </SubHeading>

        <Paragraph>
          An inventory build may indicate
          that crude oil is accumulating
          faster than it is being used
          or exported. A larger-than-expected
          build can therefore increase
          concerns about excess supply
          and place downward pressure
          on crude oil prices.
        </Paragraph>

        <SubHeading>
          What Happens When Oil Inventories Fall?
        </SubHeading>

        <Paragraph>
          An inventory draw reduces the
          quantity of crude available
          in storage. A larger-than-expected
          decline may support prices
          if it indicates tighter
          supply conditions and is
          consistent with the rest
          of the petroleum report.
        </Paragraph>

        <InventoryScenarios />

        <Paragraph>
          The scenarios illustrate why
          a positive inventory reading
          is not automatically bearish
          and a negative reading is
          not automatically bullish.
          An inventory increase can
          support oil prices if it
          is substantially smaller than
          expected.
        </Paragraph>

        <Note
          title="The Inventory Surprise Matters More Than the Sign"
          tone="blue"
        >
          Compare the actual inventory
          change with the market forecast
          before interpreting its potential
          impact. The underlying causes
          of that change and other
          market developments remain
          essential to the analysis.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="unexpected-reactions"
        eyebrow="Oil Market Reactions"
        title="Why Can Oil Prices Rise After an Inventory Build?"
      >
        <Paragraph>
          Oil prices reflect expectations
          about future supply and
          demand, not just the current
          quantity of oil held in
          storage. Market participants
          may have already anticipated
          an inventory increase before
          the official announcement.
        </Paragraph>

        <Paragraph>
          A price move that appears
          inconsistent with the headline
          data may therefore reflect
          other information contained
          in the report or developments
          elsewhere in the energy market.
        </Paragraph>

        <Panel
          title="Factors That Can Offset the Headline Inventory Result"
          icon={<Activity size={22} />}
        >
          <div className="grid gap-3 md:grid-cols-2">
            {[
              {
                title: "Market Expectations",

                description:
                  "The actual inventory increase may be smaller than the market had priced in.",
              },
              {
                title: "OPEC+ Production Decisions",

                description:
                  "Expected restrictions on global production can support crude prices despite rising US stocks.",
              },
              {
                title: "Refined Product Inventories",

                description:
                  "Falling gasoline and distillate stocks may indicate tighter conditions in refined fuel markets.",
              },
              {
                title: "Geopolitical Developments",

                description:
                  "Potential disruptions to production, transport and global oil supply may outweigh weekly US data.",
              },
              {
                title: "Economic Growth Expectations",

                description:
                  "Improving economic forecasts can raise expectations for future energy consumption.",
              },
              {
                title: "Pre-Release Market Pricing",

                description:
                  "Earlier API data and analyst estimates may already be reflected in crude oil prices.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <div className="font-black text-[#102747]">
                  {item.title}
                </div>

                <div className="mt-2 text-xs leading-7 text-slate-600 sm:text-sm">
                  {item.description}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          Changes in broader market
          sentiment can also influence
          energy prices, particularly
          during periods of economic
          uncertainty. Our guide to{" "}
          <ArticleLink href={LINKS.vix}>
            the VIX volatility index
          </ArticleLink>{" "}
          explains another aspect of
          how changing expectations
          affect financial markets.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="cushing-inventories"
        eyebrow="Crude Oil Storage Infrastructure"
        title="Why Are Cushing Crude Oil Inventories Important?"
      >
        <Paragraph>
          Cushing, Oklahoma, is a major
          US crude oil storage and
          distribution hub. It also
          serves as the physical
          delivery location for NYMEX
          West Texas Intermediate
          crude oil futures.
        </Paragraph>

        <Paragraph>
          Storage availability at Cushing
          is especially important as
          near-term futures contracts
          approach expiration. Participants
          involved in physical delivery
          depend on available infrastructure
          to receive, store and transport
          crude oil.
        </Paragraph>

        <Paragraph>
          Rising Cushing inventories
          can place particular pressure
          on near-term WTI contracts
          if available storage becomes
          constrained. This can occur
          even when storage conditions
          elsewhere are less restrictive.
        </Paragraph>

        <Note
          title="Regional Inventory Conditions Can Differ"
          tone="blue"
        >
          Increasing inventories at
          Cushing do not necessarily
          indicate a global oil supply
          surplus. Local pipeline
          constraints, transportation
          capacity and storage availability
          can influence regional crude
          oil balances.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="petroleum-products"
        eyebrow="Refined Petroleum Products"
        title="Why Gasoline and Distillate Inventories Also Matter"
      >
        <Paragraph>
          The headline crude oil
          inventory figure is only
          one part of the EIA
          petroleum report. Refined
          product inventories provide
          additional information about
          fuel consumption, refinery
          production and market supply.
        </Paragraph>

        <ReportComponents />

        <SubHeading>
          Gasoline Inventories
        </SubHeading>

        <Paragraph>
          Gasoline stocks are influenced
          by motor fuel consumption,
          refinery output, imports and
          exports. Seasonal driving
          patterns can affect demand,
          particularly during the US
          summer driving season.
        </Paragraph>

        <SubHeading>
          Distillate Fuel Inventories
        </SubHeading>

        <Paragraph>
          Distillates include diesel
          fuel and heating oil.
          Demand is affected by
          transportation, industrial
          activity and weather conditions,
          while refinery operations
          influence available supplies.
        </Paragraph>

        <Paragraph>
          A report showing falling
          crude inventories alongside
          substantial increases in
          gasoline and distillate stocks
          may present a less supportive
          picture than the crude oil
          headline initially suggests.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="production-and-refineries"
        eyebrow="Understanding Petroleum Flows"
        title="How Production, Refineries, Imports and Exports Affect Inventories"
      >
        <Paragraph>
          Crude oil inventories change
          according to the balance
          between physical supplies
          entering the commercial market
          and the quantities leaving it.
        </Paragraph>

        <OilBalanceVisual />

        <Paragraph>
          Rising domestic oil production
          or increased imports can
          contribute to inventory builds.
          Higher exports may reduce
          domestic crude inventories
          without requiring an increase
          in US consumer demand.
        </Paragraph>

        <Paragraph>
          Refinery maintenance and
          unexpected operational disruptions
          can reduce refinery demand
          for crude oil. This may
          cause crude stocks to rise
          while temporarily reducing
          supplies of gasoline and
          diesel.
        </Paragraph>

        <Paragraph>
          Weekly shipping schedules,
          reporting adjustments and the
          timing of large crude oil
          deliveries can also introduce
          variability into individual
          inventory readings.
        </Paragraph>

        <Paragraph>
          For this reason, analysts
          often assess several consecutive
          reports, four-week averages
          and comparisons with seasonal
          inventory norms rather than
          drawing conclusions from one
          weekly release.
        </Paragraph>

        <Note
          title="Inventory Levels vs Seasonal Averages"
          tone="blue"
        >
          A large inventory draw may
          have a different meaning when
          overall inventories remain
          well above their seasonal
          averages. Absolute inventory
          levels and recent trends
          provide useful context for
          interpreting weekly changes.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      {brokers.length > 0 && (
        <ArticleSection
          id="oil-trading-brokers"
          eyebrow="Oil and Energy Brokers"
          title="Brokers Offering WTI and Brent Crude Oil Trading"
        >
          <Paragraph>
            Several online brokers
            provide financial instruments
            linked to the performance
            of crude oil and other
            energy commodities, commonly
            through contracts for difference
            (CFDs).
          </Paragraph>

          <Paragraph>
            Exness, XM and Equiti are
            examples of brokers offering
            oil-related trading instruments.
            Available products, contract
            specifications, financing costs
            and trading hours vary by
            account and regulatory entity.
          </Paragraph>

          <BrokerCards brokers={brokers} />

          <Paragraph>
            Trading oil CFDs differs from
            holding physical crude oil
            or trading exchange-listed
            futures directly. Product
            specifications determine the
            monetary impact of price
            changes, margin requirements
            and applicable trading costs.
          </Paragraph>
        </ArticleSection>
      )}

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="wti-vs-brent"
        eyebrow="Global Oil Benchmarks"
        title="How US Oil Inventories Affect WTI and Brent Crude Prices"
      >
        <Paragraph>
          West Texas Intermediate and
          Brent crude are two widely
          followed oil price benchmarks.
          WTI is closely connected to
          US crude oil markets, while
          Brent serves as a major
          reference for internationally
          traded petroleum.
        </Paragraph>

        <Paragraph>
          Domestic US production,
          commercial inventories and
          storage conditions at Cushing
          are therefore particularly
          relevant to WTI prices.
          Brent is also influenced
          by global seaborne trade,
          international supply disruptions
          and worldwide demand.
        </Paragraph>

        <BenchmarkComparison />

        <Paragraph>
          Nevertheless, US petroleum
          statistics can influence both
          benchmarks because crude oil
          markets are connected through
          international trade, pricing
          relationships and competition
          for available supplies.
        </Paragraph>

        <SubHeading>
          The Brent-WTI Price Spread
        </SubHeading>

        <Paragraph>
          The Brent-WTI spread represents
          the price difference between
          the two crude oil benchmarks.
          It can change as domestic
          US supply conditions diverge
          from international market
          conditions.
        </Paragraph>

        <Paragraph>
          Export capacity, transportation
          costs, crude oil characteristics
          and regional storage constraints
          can all influence the price
          relationship between the two
          benchmarks.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 14
      ===================================================== */}

      <ArticleSection
        id="futures-curve"
        eyebrow="Crude Oil Futures Market Structure"
        title="Oil Inventories, Contango and Backwardation"
      >
        <Paragraph>
          Oil futures contracts with
          different delivery dates often
          trade at different prices.
          The pattern formed by these
          prices is known as the
          futures curve.
        </Paragraph>

        <SubHeading>
          Contango
        </SubHeading>

        <Paragraph>
          Contango describes a market
          structure in which later-dated
          futures trade above near-term
          futures contracts. It may
          reflect relatively abundant
          current supplies, carrying
          costs or expectations of
          tighter future conditions.
        </Paragraph>

        <Paragraph>
          When the futures price difference
          is sufficient to cover financing,
          storage and transportation
          costs, storing oil for
          later sale may become economically
          attractive to some physical
          market participants.
        </Paragraph>

        <SubHeading>
          Backwardation
        </SubHeading>

        <Paragraph>
          Backwardation describes the
          opposite structure, where
          near-term futures trade above
          later-dated contracts.
          It may indicate strong
          immediate demand for available
          crude oil or relatively tight
          current supply conditions.
        </Paragraph>

        <FuturesCurveVisual />

        <Paragraph>
          The futures curve provides
          additional context when analysing
          inventory changes. However,
          storage costs, interest rates
          and expectations about future
          supply and demand also influence
          its structure.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 15
      ===================================================== */}

      <ArticleSection
        id="other-markets"
        eyebrow="Cross-Market Relationships"
        title="How Oil Inventories Can Affect Currencies, Stocks and Inflation"
      >
        <SubHeading>
          Oil Prices and the Canadian Dollar
        </SubHeading>

        <Paragraph>
          Canada is a significant
          oil-exporting economy.
          Changes in crude prices
          can influence export income,
          economic expectations and
          demand for the Canadian
          dollar.
        </Paragraph>

        <Paragraph>
          Higher oil prices may
          support the Canadian dollar
          under certain conditions.
          However, interest rate
          expectations, global risk
          sentiment and US dollar
          strength also influence
          currency markets.
        </Paragraph>

        <SubHeading>
          Energy Sector Stocks
        </SubHeading>

        <Paragraph>
          Rising oil prices can
          improve revenue expectations
          for some upstream oil producers.
          The effects on refiners
          and transportation companies
          depend on crude input costs,
          product prices, operating
          expenses and business models.
        </Paragraph>

        <SubHeading>
          Oil Prices, Inflation and Interest Rates
        </SubHeading>

        <Paragraph>
          Sustained changes in energy
          prices can influence fuel,
          transportation and production
          costs throughout the economy.
          This may affect inflation
          expectations and the outlook
          for central bank monetary
          policy.
        </Paragraph>

        <Paragraph>
          A single weekly inventory
          release, however, is unlikely
          to determine the longer-term
          inflation outlook. Related
          energy market dynamics are
          discussed in our guide to{" "}
          <ArticleLink href={LINKS.naturalGas}>
            factors affecting natural gas prices
          </ArticleLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 16
      ===================================================== */}

      <ArticleSection
        id="historical-examples"
        eyebrow="Historical Energy Market Analysis"
        title="Historical Examples of Oil Inventory Changes and Price Reactions"
      >
        <Paragraph>
          Historical oil market disruptions
          demonstrate that inventory
          movements can reflect very
          different underlying economic
          conditions.
        </Paragraph>

        <HistoricalCases />

        <SubHeading>
          The April 2020 Crude Oil Storage Crisis
        </SubHeading>

        <Paragraph>
          During the early stages
          of the COVID-19 pandemic,
          global petroleum demand
          declined sharply. Supply
          did not immediately adjust
          at the same pace, contributing
          to a rapid accumulation of
          commercial crude oil inventories.
        </Paragraph>

        <HistoricalInventoryChart />

        <Paragraph>
          On April 20, 2020, the
          front-month WTI futures contract
          traded at negative prices.
          Limited available storage,
          exceptionally weak demand,
          reduced liquidity and the
          approaching contract expiration
          contributed to the historic
          market disruption.
        </Paragraph>

        <Paragraph>
          This episode highlights the
          importance of physical
          storage capacity, but it
          should not be interpreted
          as a normal consequence
          of rising inventories.
          Negative pricing occurred
          under exceptional market
          conditions.
        </Paragraph>

        <SubHeading>
          When Oil Prices Recover Despite an Inventory Build
        </SubHeading>

        <Paragraph>
          EIA historical data shows
          that commercial crude oil
          inventories increased from
          approximately 503.6 million
          barrels in the week ending
          April 10, 2020, to 518.6
          million barrels in the
          week ending April 17.
        </Paragraph>

        <Panel
          title="April 2020 Inventory Build and WTI Spot Prices"
          icon={<BarChart3 size={22} />}
          footnote="WTI values are EIA daily spot prices, not immediate post-announcement futures prices. The comparison does not establish that the inventory release caused the price movement."
        >
          <div className="grid grid-cols-2 gap-3">
            <InfoCard
              label="Weekly Inventory Build"
              value="+15.02M"
              color="text-[#176ac8]"
            />

            <InfoCard
              label="Inventory Release Date"
              value="22 Apr"
            />

            <InfoCard
              label="WTI Spot Price – April 21"
              value="$8.91"
            />

            <InfoCard
              label="WTI Spot Price – April 22"
              value="$13.64"
              color="text-emerald-700"
            />
          </div>

          <div className="mt-4 text-center text-xs leading-6 text-slate-500">
            Sources:{" "}
            <ExternalSource href={SOURCES.historicalStocks}>
              EIA Inventory Statistics
            </ExternalSource>{" "}
            and{" "}
            <ExternalSource href={SOURCES.historicalPrices}>
              Historical WTI Spot Prices
            </ExternalSource>
            .
          </div>
        </Panel>

        <Paragraph>
          Despite the substantial inventory
          increase reported during this
          period, daily WTI spot prices
          recovered on April 22.
          The example illustrates why
          oil market movements cannot
          be explained by the inventory
          headline alone.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 17
      ===================================================== */}

      <ArticleSection
        id="trading-risks"
        eyebrow="Energy Market Volatility"
        title="Risks of Trading Oil Around Inventory Reports"
      >
        <Paragraph>
          Oil inventory announcements
          can generate rapid price
          movements, particularly when
          the published data differs
          sharply from market expectations.
        </Paragraph>

        <Paragraph>
          The initial market response
          may change as traders evaluate
          refinery activity, crude oil
          production, trade flows and
          refined petroleum product
          inventories.
        </Paragraph>

        <TradingRiskCards />

        <Paragraph>
          During volatile market
          conditions, wider{" "}
          <ArticleLink href={LINKS.spread}>
            trading spreads
          </ArticleLink>{" "}
          and{" "}
          <ArticleLink href={LINKS.slippage}>
            price slippage
          </ArticleLink>{" "}
          can affect actual execution
          prices and trading outcomes.
        </Paragraph>

        <Paragraph>
          The use of{" "}
          <ArticleLink href={LINKS.leverage}>
            leverage
          </ArticleLink>{" "}
          may magnify the financial
          impact of market movements
          by enabling larger positions.
          Contract specifications and
          position size therefore remain
          important factors in understanding
          potential losses and overall
          exposure.
        </Paragraph>

        <Paragraph>
          Our guide to{" "}
          <ArticleLink href={LINKS.riskManagement}>
            trading risk and money management
          </ArticleLink>{" "}
          provides further explanation
          of the relationship between
          position sizing, market volatility
          and financial risk.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 18
      ===================================================== */}

      <ArticleSection
        id="economic-calendar"
        eyebrow="Following Oil Market Data"
        title="How to Follow and Analyse Weekly Crude Oil Inventories"
      >
        <Paragraph>
          Economic calendars provide
          access to upcoming release
          times, analyst forecasts,
          actual inventory changes
          and previous readings.
        </Paragraph>

        <EconomicCalendarCard />

        <Panel
          title="Oil Inventory Report Analysis Checklist"
          icon={<CheckCircle2 size={22} />}
        >
          <div className="space-y-2.5">
            {[
              "Identify the actual publication date, time and any holiday schedule changes.",
              "Review the consensus forecast and the previous inventory reading.",
              "Compare the actual inventory change with market expectations.",
              "Examine gasoline, distillate and Cushing inventory data.",
              "Assess crude production, imports, exports and refinery utilisation.",
              "Compare current stock levels with recent trends and seasonal averages.",
              "Consider other economic, geopolitical and global energy market developments.",
            ].map((item, index) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 sm:p-4"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-sm font-black text-[#176ac8]">
                  {index + 1}
                </span>

                <span className="text-sm leading-7 text-slate-700">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          Combining fundamental information
          with{" "}
          <ArticleLink href={LINKS.technicalAnalysis}>
            technical analysis
          </ArticleLink>{" "}
          can provide additional context
          for understanding price structure,
          historical support and resistance
          levels, and changing market
          conditions.
        </Paragraph>

        <OfficialReferences />
      </ArticleSection>

      {/* =====================================================
          SECTION 19
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Frequently Asked Questions About US Oil Inventories"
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
          title="US Oil Inventories and Crude Prices: Key Takeaways"
          icon={<Target size={22} />}
        >
          <div className="space-y-4 text-[13px] leading-8 text-slate-700 sm:text-[15px]">
            <p className="!m-0">
              US commercial crude oil
              inventories provide timely
              information about the balance
              of physical petroleum supplies
              and withdrawals. Unexpected
              builds may pressure oil prices,
              while unexpected draws may
              provide support.
            </p>

            <p className="!m-0">
              The actual market reaction
              depends on inventory surprises
              relative to expectations,
              alongside production, refining,
              international trade and refined
              product inventory conditions.
            </p>

            <p className="!m-0">
              API provides an earlier
              independent industry estimate,
              while the EIA report serves
              as an official weekly
              petroleum market reference.
            </p>

            <p className="!m-0">
              US inventory releases are
              particularly relevant to
              WTI crude, but can also
              influence Brent and other
              energy markets through
              global supply, demand
              and pricing relationships.
            </p>

            <p className="!m-0">
              Understanding the entire
              petroleum report provides
              a more complete view of
              market conditions than
              relying on the headline
              inventory figure alone.
            </p>
          </div>
        </Panel>

        <Note
          title="Trading Risk Disclosure"
          tone="amber"
        >
          Broker Alarab provides educational
          and informational content about
          financial markets. The examples
          and scenarios in this article
          are not personalised investment
          recommendations or guarantees
          of future oil price movements.

          CFDs and other leveraged
          financial instruments involve
          significant risk and may result
          in the loss of part or all
          of the capital invested.

          In certain circumstances,
          losses may exceed the initial
          deposit, depending on the
          regulatory entity and applicable
          account protections.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}