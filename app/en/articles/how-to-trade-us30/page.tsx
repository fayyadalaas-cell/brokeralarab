import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  Activity,
  TrendingUp,
  TrendingDown,
  ChartCandlestick,
  Calculator,
  ShieldCheck,
  Target,
  Scale,
  Layers3,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  BookOpen,
  Star,
  Globe2,
  Building2,
  Coins,
  BarChart3,
  Clock3,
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

const SLUG = "how-to-trade-us30";
const CATEGORY = "Trading Guides";
const CATEGORY_HREF = "/en/articles";
const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "How to Trade US30 (Dow Jones): A Complete Guide",

  seoTitle: "How to Trade US30 (Dow Jones)",

  shortTitle: "US30 Trading Guide",

  description:
    "Learn how to trade US30 (Dow Jones), calculate point values, lot sizes and margin, understand trading hours, costs, strategies and compare index trading brokers.",

  subcategory: CATEGORY,

  articleType: "Index Trading Guide",

  author: "Broker Alarab Editorial Team",

  published: "2026-12-25",

  modified: "2026-12-25",

  heroAlt:
    "US30 Dow Jones Industrial Average trading chart displayed on a professional financial trading workstation",

  heroCaption:
    "Traders and investors can gain exposure to the Dow Jones Industrial Average through several financial instruments, each with different costs and risks.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  learnTrading: "/en/learn-trading",
  brokers: "/en/brokers",
  compareAccounts: "/en/compare-accounts",
  bestIndexBrokers: "/en/best-brokers/indices",

  economicCalendar: "/en/tools/economic-calendar",
  technicalAnalysis: "/en/technical-analysis",

  riskCalculator: "/en/tools/risk-calculator",
  lotCalculator: "/en/tools/lot-size-calculator",
  pipCalculator: "/en/tools/pip-calculator",
  profitCalculator: "/en/tools/profit-calculator",
  marginCalculator: "/en/tools/margin-calculator",

  nasdaq: "/en/articles/nasdaq-100-trading-guide",
  sp500: "/en/articles/sp500-trading-guide",
  dowForecast: "/en/articles/dow-jones-forecast-2027",

  marketHours: "/en/articles/us-stock-market-hours",

  macd: "/en/articles/macd-indicator",
  atr: "/en/articles/atr-indicator",
  fibonacci: "/en/articles/fibonacci-trading-levels",
  gaps: "/en/articles/price-gaps-trading",
  headAndShoulders: "/en/articles/head-and-shoulders-pattern",

  slippage: "/en/articles/forex-slippage",
  leverage: "/en/articles/high-leverage-trading-risks",
  spread: "/en/articles/fixed-vs-variable-spread",
  swap: "/en/articles/forex-swap-fees-calculation",

  stocksVsCfds: "/en/articles/stocks-vs-cfds",
  platforms: "/en/articles/mt5-vs-ctrader",
};

/* =========================================================
   OFFICIAL REFERENCES
========================================================= */

const SOURCES = [
  {
    title: "S&P Dow Jones Indices – Dow Jones Industrial Average",
    url: "https://www.spglobal.com/spdji/en/indices/equity/dow-jones-industrial-average/",
  },
  {
    title: "CME Group – Micro E-mini Dow Futures Contract Specifications",
    url: "https://www.cmegroup.com/markets/equities/dow-jones/micro-e-mini-dow/specs",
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
    "US30",
    "Dow Jones",
    "Dow Jones Industrial Average",
    "DJIA",
    "Index Trading",
    "US Indices",
    "CFD Trading",
    "US30 Trading Hours",
    "US30 Point Value",
    "Risk Management",
  ],

  keywords: [
    "how to trade US30",
    "how to trade Dow Jones",
    "US30 trading guide",
    "US30 trading for beginners",
    "Dow Jones trading",
    "US30 point value",
    "US30 lot size calculation",
    "US30 pip value",
    "US30 margin calculation",
    "US30 trading hours",
    "best time to trade US30",
    "US30 trading strategies",
    "US30 spread",
    "US30 brokers",
    "Dow Jones MT4 symbol",
    "US30 MT5 trading",
    "US30 vs NAS100",
    "Dow Jones vs S&P 500",
    "US30 CFD trading",
    "Dow Jones futures",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Dow Jones Industrial Average",
    },
    {
      "@type": "Thing",
      name: "US30",
    },
    {
      "@type": "Thing",
      name: "Stock Market Indices",
    },
    {
      "@type": "Thing",
      name: "Contracts for Difference",
    },
    {
      "@type": "Thing",
      name: "Margin Trading",
    },
    {
      "@type": "Thing",
      name: "Risk Management",
    },
  ],

  sources: SOURCES,
};

export const metadata = createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  { id: "what-is-us30", label: "What Is US30?" },
  { id: "dow-components", label: "Dow Jones Index Components" },
  { id: "trading-products", label: "Ways to Trade the Dow Jones" },
  { id: "how-to-trade", label: "How to Trade US30 Step by Step" },
  { id: "trading-symbols", label: "US30 Trading Symbols" },
  { id: "trading-brokers", label: "Brokers Offering US30 Trading" },
  { id: "point-value", label: "US30 Point Value and Lot Size" },
  { id: "margin-leverage", label: "US30 Margin and Leverage" },
  { id: "trading-hours", label: "US30 Trading Hours" },
  { id: "market-drivers", label: "What Moves the Dow Jones?" },
  { id: "strategies", label: "US30 Trading Strategies" },
  { id: "trading-costs", label: "US30 Spreads and Trading Costs" },
  { id: "indices-comparison", label: "US30 vs NAS100 vs US500" },
  { id: "risk-management", label: "Risk Management and Common Mistakes" },
  { id: "faq", label: "Frequently Asked Questions" },
];

/* =========================================================
   DOW JONES COMPONENTS
   Reference snapshot: December 2026
========================================================= */

const DOW_COMPONENTS = [
  { name: "3M", symbol: "MMM", sector: "Industrials" },
  { name: "Alphabet", symbol: "GOOGL", sector: "Communication Services" },
  { name: "Amazon", symbol: "AMZN", sector: "Consumer Discretionary" },
  { name: "American Express", symbol: "AXP", sector: "Financials" },
  { name: "Amgen", symbol: "AMGN", sector: "Health Care" },
  { name: "Apple", symbol: "AAPL", sector: "Information Technology" },
  { name: "Boeing", symbol: "BA", sector: "Industrials" },
  { name: "Caterpillar", symbol: "CAT", sector: "Industrials" },
  { name: "Chevron", symbol: "CVX", sector: "Energy" },
  { name: "Cisco", symbol: "CSCO", sector: "Information Technology" },
  { name: "Coca-Cola", symbol: "KO", sector: "Consumer Staples" },
  { name: "Disney", symbol: "DIS", sector: "Communication Services" },
  { name: "Goldman Sachs", symbol: "GS", sector: "Financials" },
  { name: "Home Depot", symbol: "HD", sector: "Consumer Discretionary" },
  { name: "Honeywell", symbol: "HON", sector: "Industrials" },
  { name: "IBM", symbol: "IBM", sector: "Information Technology" },
  { name: "Johnson & Johnson", symbol: "JNJ", sector: "Health Care" },
  { name: "JPMorgan Chase", symbol: "JPM", sector: "Financials" },
  { name: "McDonald's", symbol: "MCD", sector: "Consumer Discretionary" },
  { name: "Merck", symbol: "MRK", sector: "Health Care" },
  { name: "Microsoft", symbol: "MSFT", sector: "Information Technology" },
  { name: "Nike", symbol: "NKE", sector: "Consumer Discretionary" },
  { name: "NVIDIA", symbol: "NVDA", sector: "Information Technology" },
  { name: "Procter & Gamble", symbol: "PG", sector: "Consumer Staples" },
  { name: "Salesforce", symbol: "CRM", sector: "Information Technology" },
  { name: "Sherwin-Williams", symbol: "SHW", sector: "Materials" },
  { name: "Travelers", symbol: "TRV", sector: "Financials" },
  { name: "UnitedHealth", symbol: "UNH", sector: "Health Care" },
  { name: "Visa", symbol: "V", sector: "Financials" },
  { name: "Walmart", symbol: "WMT", sector: "Consumer Staples" },
];

/* =========================================================
   FAQ DATA
========================================================= */

const FAQS = [
  {
    question: "What is US30 in trading?",
    answer:
      "US30 is a commonly used broker symbol for financial instruments linked to the Dow Jones Industrial Average. The index tracks 30 prominent US companies and is frequently offered as an index CFD outside the United States, where permitted.",
  },
  {
    question: "How can I trade US30?",
    answer:
      "Exposure to the Dow Jones can be obtained through index CFDs, exchange-traded futures and ETFs. The available instruments depend on your jurisdiction, broker, account and trading platform.",
  },
  {
    question: "How much is one point worth on US30?",
    answer:
      "One index point has no universal monetary value across US30 CFDs. Its value depends on the contract multiplier and position size. If one full index point is worth $1 per lot, a 0.50-lot position changes by $0.50 for each full index point.",
  },
  {
    question: "How much is 100 points on US30?",
    answer:
      "Assuming a point value of $1 per lot, a 100-point move produces a gross profit or loss of $100 on one lot or $10 on 0.10 lots. Actual results depend on the broker's contract specifications and trading costs.",
  },
  {
    question: "What is the minimum lot size for US30?",
    answer:
      "Minimum trading volumes vary between brokers and instruments. Check the minimum volume, volume step and contract multiplier in the instrument specifications before calculating exposure.",
  },
  {
    question: "How much money do I need to trade US30?",
    answer:
      "There is no universal starting capital requirement. The required capital depends on the minimum position size, margin requirements, point value, trading costs and potential losses.",
  },
  {
    question: "What time does US30 open in New York?",
    answer:
      "The regular US stock market session begins at 9:30 a.m. and ends at 4:00 p.m. New York time on normal trading days. US30 CFDs and Dow futures may trade outside the regular stock market session.",
  },
  {
    question: "When is the best time to trade US30?",
    answer:
      "The US market open and major economic announcements often attract significant activity. However, there is no universally best trading period, and greater volatility may increase spreads, slippage and potential losses.",
  },
  {
    question: "What is the US30 symbol on MT4 and MT5?",
    answer:
      "Common symbols include US30, DJ30, WS30 and US30Cash. Brokers may use different symbols and suffixes, so the instrument specifications should always be checked.",
  },
  {
    question: "What is the difference between US30 and NAS100?",
    answer:
      "US30 generally tracks the price-weighted Dow Jones Industrial Average, which contains 30 companies. NAS100 generally tracks the Nasdaq-100, which contains 100 major non-financial companies listed on Nasdaq and uses a modified market-capitalization weighting methodology.",
  },
  {
    question: "Can I invest in the Dow Jones without leverage?",
    answer:
      "Unleveraged exposure may be obtained through fully paid shares of a non-leveraged ETF designed to track the Dow Jones, where available. This differs from leveraged CFD or futures trading.",
  },
  {
    question: "Why is the US30 price different between brokers?",
    answer:
      "Differences can arise from pricing sources, contract types, spreads, trading hours, futures pricing, financing and dividend adjustments. Instruments with similar names may therefore have different prices and contract specifications.",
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

const BROKER_SLUGS = ["exness", "xm", "equiti"];

const BROKER_DETAILS: Record<
  string,
  {
    symbol: string;
    description: string;
    source: string;
  }
> = {
  exness: {
    symbol: "US30",
    description:
      "Offers US30 index CFDs through its supported trading platforms.",
    source: "https://www.exness.com/indices/us30/",
  },

  xm: {
    symbol: "US30Cash",
    description:
      "Offers instruments linked to major global indices, including the Dow Jones cash index.",
    source: "https://www.xm.com/equity-indices",
  },

  equiti: {
    symbol: "US30",
    description:
      "Provides access to a range of international and US index CFDs, including US30.",
    source: "https://www.equiti.com/jo-en/frequently-asked-questions/",
  },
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
      .select("id,slug,name,name_en,logo,rating,real_account_url")
      .in("slug", BROKER_SLUGS)
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {
      console.error("[US30 English]", error.message);
      return [];
    }

    const brokers = (data ?? []) as BrokerRow[];

    return BROKER_SLUGS.flatMap((slug) => {
      const broker = brokers.find((item) => item.slug === slug);

      if (!broker) {
        return [];
      }

      return [
        {
          ...broker,
          displayName: broker.name_en || broker.name || broker.slug,
        },
      ];
    });
  } catch (error) {
    console.error("[US30 English]", error);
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

    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

function getBrokerRating(
  value: string | number | null
): number | null {
  if (value === null || String(value).trim() === "") {
    return null;
  }

  const rating = Number(value);

  return Number.isFinite(rating) && rating > 0 && rating <= 5
    ? rating
    : null;
}

/* =========================================================
   SHARED DESIGN COMPONENTS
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
    <div className="my-5 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#f4f7fa] sm:my-7 sm:rounded-2xl">
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3 sm:px-5 sm:py-4">
        <span className="shrink-0 text-[#e1b95c]">
          {icon}
        </span>

        <h3 className="!m-0 text-xs font-black leading-6 !text-white sm:text-base">
          {title}
        </h3>
      </div>

      <div className="p-3 sm:p-5">
        {children}
      </div>

      {footnote && (
        <div className="border-t border-[#dce5ed] px-4 py-3 text-[10px] leading-6 text-slate-500 sm:px-5 sm:text-xs">
          {footnote}
        </div>
      )}
    </div>
  );
}

type StatColor =
  | "navy"
  | "blue"
  | "green"
  | "red"
  | "gold";

function StatCard({
  label,
  value,
  description,
  color = "navy",
}: {
  label: string;
  value: string;
  description?: string;
  color?: StatColor;
}) {
  const colors: Record<StatColor, string> = {
    navy: "text-[#102747]",
    blue: "text-[#176ac8]",
    green: "text-emerald-700",
    red: "text-red-600",
    gold: "text-[#99721e]",
  };

  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4">
      <div className="text-[10px] font-bold leading-5 text-slate-500 sm:text-xs">
        {label}
      </div>

      <div
        className={`mt-2 break-words text-lg font-black tabular-nums sm:text-2xl ${colors[color]}`}
      >
        {value}
      </div>

      {description && (
        <div className="mt-2 text-[10px] leading-5 text-slate-500 sm:text-xs">
          {description}
        </div>
      )}
    </div>
  );
}

function FormulaBox({
  title,
  formula,
  result,
}: {
  title: string;
  formula: string;
  result?: string;
}) {
  return (
    <div className="my-4 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center sm:p-5">
      <div className="text-xs font-bold text-[#176ac8] sm:text-sm">
        {title}
      </div>

      <div className="mt-3 break-words text-sm font-black leading-8 text-[#102747] sm:text-lg">
        {formula}
      </div>

      {result && (
        <div className="mt-3 rounded-lg bg-white p-3 text-base font-black tabular-nums text-[#176ac8] sm:text-xl">
          {result}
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
      <table className="!m-0 w-full border-collapse text-left">
        <thead>
          <tr className="bg-[#eaf0f7]">
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="break-words px-3 py-3.5 !text-[13px] font-black leading-6 !text-[#102747] sm:px-5 sm:py-4 sm:!text-[15px] lg:!text-[16px]"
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
              className="border-t border-slate-200 even:bg-slate-50/70"
            >
              {row.map((cell, columnIndex) => (
                <td
                  key={columnIndex}
                  className="break-words px-3 py-3.5 align-middle !text-[13px] leading-6 text-slate-700 sm:px-5 sm:py-4 sm:!text-[15px] lg:!text-[16px] [&_a]:!text-[13px] sm:[&_a]:!text-[15px]"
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

function Checklist({ items }: { items: string[] }) {
  return (
    <div className="my-4 grid gap-2 sm:grid-cols-2">
      {items.map((item) => (
        <div
          key={item}
          className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-[#f4f7fa] p-3 text-xs leading-6 text-[#102747] sm:text-sm"
        >
          <CheckCircle2
            size={17}
            className="mt-1 shrink-0 text-emerald-600"
          />

          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   INDEX OVERVIEW
========================================================= */

function IndexOverview() {
  return (
    <Panel
      title="The Dow Jones at a Glance"
      icon={<BarChart3 size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        <StatCard
          label="Constituents"
          value="30"
          description="Leading US companies"
        />

        <StatCard
          label="Trading Symbol"
          value="US30"
          color="blue"
        />

        <StatCard
          label="Reference Index"
          value="DJIA"
        />

        <StatCard
          label="Methodology"
          value="Price"
          description="Price Weighted"
          color="gold"
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   PRICE WEIGHTED INDEX VISUAL
========================================================= */

function PriceWeightedExample() {
  const companies = [
    {
      name: "Stock A",
      price: 100,
      weight: 16.67,
      color: "#176ac8",
    },
    {
      name: "Stock B",
      price: 200,
      weight: 33.33,
      color: "#102747",
    },
    {
      name: "Stock C",
      price: 300,
      weight: 50,
      color: "#c59b42",
    },
  ];

  return (
    <Panel
      title="How Share Prices Influence Index Weights"
      icon={<Scale size={22} />}
      footnote="A simplified hypothetical index containing three stocks. These are not actual Dow Jones constituent weights."
    >
      <div className="space-y-3">
        {companies.map((company) => (
          <div
            key={company.name}
            className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
          >
            <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
              <strong className="text-[#102747]">
                {company.name}
              </strong>

              <span className="font-black tabular-nums text-[#102747]">
                ${company.price}
              </span>
            </div>

            <div className="mt-3 h-4 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${company.weight}%`,
                  backgroundColor: company.color,
                }}
              />
            </div>

            <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500 sm:text-xs">
              <span>Relative weight</span>

              <span className="font-black text-[#102747]">
                {company.weight.toFixed(2)}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   DOW JONES COMPONENTS
========================================================= */

function DowComponentsTable() {
  const logoDomains: Record<string, string> = {
    BA: "boeing.com",
    DIS: "disney.com",
    IBM: "ibm.com",
    NKE: "nike.com",
    UNH: "unitedhealthgroup.com",
    V: "visa.com",
  };

  const renderCompany = (
    company: (typeof DOW_COMPONENTS)[number]
  ) => (
    <div
      key={company.symbol}
      className="flex min-w-0 flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white p-3 transition hover:border-blue-300 sm:flex-row sm:gap-3 sm:p-4"
    >
      {/* Company logo */}

      <div className="flex h-[42px] w-[54px] shrink-0 items-center justify-center overflow-hidden sm:h-[48px] sm:w-[58px]">
        <img
          src={
            logoDomains[company.symbol]
              ? `https://www.google.com/s2/favicons?domain=${logoDomains[company.symbol]}&sz=128`
              : `https://images.financialmodelingprep.com/symbol/${company.symbol}.png`
          }
          alt={`${company.name} logo`}
          loading="lazy"
          decoding="async"
          className="!m-0 !block !h-[38px] !w-[48px] !max-w-full !rounded-none object-contain sm:!h-[44px] sm:!w-[54px]"
        />
      </div>

      {/* Company information */}

      <div className="min-w-0 flex-1 text-center sm:text-left">
        <div className="break-words text-[12px] font-black leading-5 text-[#102747] sm:text-[14px] lg:text-[15px]">
          {company.name}
        </div>

        <div className="mt-0.5 text-[10px] leading-4 text-slate-500 sm:text-xs">
          {company.sector}
        </div>
      </div>

      {/* Stock symbol */}

      <span
        dir="ltr"
        className="shrink-0 rounded-md border border-blue-100 bg-[#edf4fc] px-2 py-1 text-[10px] font-black text-[#176ac8] sm:text-[11px]"
      >
        {company.symbol}
      </span>
    </div>
  );

  return (
    <Panel
      title="The 30 Companies in the Dow Jones"
      icon={<Building2 size={22} />}
      footnote="Index membership and sector classifications may change over time."
    >
      {/* MOBILE LAYOUT */}

      <div dir="ltr" className="sm:hidden">
        <div className="grid grid-cols-2 gap-2">
          {DOW_COMPONENTS.slice(0, 8).map(
            renderCompany
          )}
        </div>

        <details className="group mt-3">
          <summary className="flex cursor-pointer list-none items-center justify-center gap-2 rounded-xl border border-blue-200 bg-[#edf4fc] px-3 py-3 text-[13px] font-bold text-[#176ac8] [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">
              View All {DOW_COMPONENTS.length} Companies
            </span>

            <span className="hidden group-open:inline">
              Show Less
            </span>

            <span
              aria-hidden="true"
              className="transition-transform group-open:rotate-180"
            >
              ▼
            </span>
          </summary>

          <div className="mt-3 grid grid-cols-2 gap-2">
            {DOW_COMPONENTS.slice(8).map(
              renderCompany
            )}
          </div>
        </details>
      </div>

      {/* TABLET AND DESKTOP LAYOUT */}

      <div
        dir="ltr"
        className="hidden gap-3 sm:grid sm:grid-cols-2 lg:grid-cols-3"
      >
        {DOW_COMPONENTS.map(renderCompany)}
      </div>
    </Panel>
  );
}

/* =========================================================
   TRADING INSTRUMENTS
========================================================= */

function TradingProducts() {
  const products = [
    {
      title: "Index CFDs",
      english: "Contracts for Difference",
      icon: ChartCandlestick,
      description:
        "Gain exposure to rising or falling index prices without owning the underlying shares.",
      feature: "Broker-specific margin requirements",
    },
    {
      title: "Index Futures",
      english: "Futures Contracts",
      icon: Activity,
      description:
        "Standardized exchange-traded derivatives with defined contract specifications and expiry dates.",
      feature: "YM / MYM",
    },
    {
      title: "Index ETFs",
      english: "Exchange-Traded Funds",
      icon: Layers3,
      description:
        "Buy shares of a fund designed to track the performance of the underlying index.",
      feature: "Example: DIA",
    },
    {
      title: "Individual Stocks",
      english: "Direct Share Ownership",
      icon: Building2,
      description:
        "Purchase shares of individual Dow constituents without automatically replicating index performance.",
      feature: "Underlying share ownership",
    },
  ];

  return (
    <Panel
      title="Four Ways to Gain Dow Jones Exposure"
      icon={<Layers3 size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {products.map((product) => {
          const Icon = product.icon;

          return (
            <div
              key={product.title}
              className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                  <Icon size={19} />
                </span>

                <div className="min-w-0">
                  <div className="text-[11px] font-black text-[#102747] sm:text-sm">
                    {product.title}
                  </div>

                  <div className="mt-1 text-[10px] leading-4 text-slate-500">
                    {product.english}
                  </div>
                </div>
              </div>

              <div className="mt-3 text-[11px] leading-6 text-slate-600 sm:text-xs">
                {product.description}
              </div>

              <div className="mt-3 rounded-lg bg-[#f4f7fa] p-2 text-[10px] font-bold leading-5 text-[#176ac8] sm:text-xs">
                {product.feature}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   FUTURES COMPARISON
========================================================= */

function FuturesComparison() {
  return (
    <Panel
      title="YM vs MYM vs US30 CFDs"
      icon={<Scale size={22} />}
      footnote="The standardized futures values apply to the specified CME contracts. CFD specifications vary between providers."
    >
      <DataTable
        headers={["Instrument", "Value per Index Point", "Expiry"]}
        rows={[
          ["E-mini Dow (YM)", "$5", "Fixed expiries"],
          ["Micro E-mini Dow (MYM)", "$0.50", "Fixed expiries"],
          ["US30 CFD", "Broker-specific", "Contract-specific"],
        ]}
      />

      <div className="mt-3 grid grid-cols-2 gap-2">
        <StatCard
          label="100-Point Move — YM"
          value="$500"
          description="Gross profit or loss per contract"
          color="blue"
        />

        <StatCard
          label="100-Point Move — MYM"
          value="$50"
          description="Gross profit or loss per contract"
          color="gold"
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   TRADING STEPS
========================================================= */

function TradingSteps() {
  const steps = [
    {
      title: "Check Broker and Account Availability",
      description:
        "Confirm that the instrument is legally available for your jurisdiction and account.",
      icon: ShieldCheck,
    },
    {
      title: "Locate the Trading Symbol",
      description:
        "Open Market Watch and search for US30 or the alternative symbol used by your broker.",
      icon: Globe2,
    },
    {
      title: "Read the Contract Specifications",
      description:
        "Check the contract multiplier, tick size, tick value, minimum volume and margin.",
      icon: BookOpen,
    },
    {
      title: "Analyze the Market",
      description:
        "Study price structure, volatility, key levels and upcoming economic announcements.",
      icon: ChartCandlestick,
    },
    {
      title: "Calculate Position Exposure",
      description:
        "Establish how much each price movement would affect the account at the selected volume.",
      icon: Calculator,
    },
    {
      title: "Enter the Trading Order",
      description:
        "Specify the order type, volume and any applicable exit conditions.",
      icon: Target,
    },
    {
      title: "Monitor and Close the Position",
      description:
        "Review execution, available margin, financing costs and overall trade performance.",
      icon: Activity,
    },
  ];

  return (
    <Panel
      title="The US30 Trading Process"
      icon={<ChartCandlestick size={22} />}
    >
      <div className="space-y-2">
        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <div
              key={step.title}
              className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:items-center sm:p-4"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#102747] font-black text-white">
                {index + 1}
              </span>

              <div className="min-w-0 flex-1">
                <div className="text-xs font-black text-[#102747] sm:text-sm">
                  {step.title}
                </div>

                <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-xs">
                  {step.description}
                </div>
              </div>

              <Icon
                size={21}
                className="hidden shrink-0 text-[#176ac8] sm:block"
              />
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   CONTRACT SPECIFICATIONS
========================================================= */

function ContractSpecifications() {
  return (
    <Panel
      title="Example US30 Contract Specifications"
      icon={<BookOpen size={22} />}
      footnote="Hypothetical specifications for educational purposes, not the specifications of a particular broker."
    >
      <DataTable
        headers={["Specification", "Illustrative Value"]}
        rows={[
          ["Symbol", "US30"],
          ["Contract Size", "1"],
          ["Digits", "2"],
          ["Tick Size", "0.01"],
          ["Tick Value per Lot", "$0.01"],
          ["Full Index Point Value per Lot", "$1.00"],
          ["Minimum Volume", "0.10 Lot"],
          ["Volume Step", "0.10 Lot"],
          ["Profit Currency", "USD"],
          ["Margin Rate", "5%"],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   BROKER SYMBOL TABLE
========================================================= */

function BrokerSymbols() {
  const names: Record<string, string> = {
    exness: "Exness",
    xm: "XM",
    equiti: "Equiti",
  };

  return (
    <Panel
      title="Dow Jones Trading Symbols by Broker"
      icon={<Building2 size={22} />}
      footnote="Symbols are based on provider documentation. Suffixes, availability and specifications may differ by platform, account and legal entity."
    >
      <DataTable
        headers={["Broker", "Symbol", "Specifications"]}
        rows={BROKER_SLUGS.map((slug) => {
          const details = BROKER_DETAILS[slug];

          return [
            names[slug],

            <span
              key={`${slug}-symbol`}
              className="font-black text-[#176ac8]"
            >
              {details.symbol}
            </span>,

            <a
              key={`${slug}-source`}
              href={details.source}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[10px] font-bold text-[#176ac8] sm:text-xs"
            >
              Source
              <ExternalLink size={11} />
            </a>,
          ];
        })}
      />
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

  return (
    <div
      dir="ltr"
      className="my-6 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#f4f7fa] sm:my-8 sm:rounded-2xl"
    >
      <div className="flex items-center gap-2.5 bg-[#102747] px-4 py-3.5 sm:px-6 sm:py-4">
        <ShieldCheck
          size={23}
          className="shrink-0 text-[#e1b95c]"
        />

        <h3 className="!m-0 !text-[14px] font-black leading-7 !text-white sm:!text-[17px] lg:!text-[18px]">
          Brokers Offering US30 Index Trading
        </h3>
      </div>

      <div className="space-y-2.5 p-2.5 sm:space-y-3 sm:p-4">
        {brokers.map((broker) => {
          const rating = getBrokerRating(
            broker.rating
          );

          const accountUrl = getSafeExternalUrl(
            broker.real_account_url
          );

          const details = BROKER_DETAILS[broker.slug];

          const logoScale =
            broker.slug === "exness"
              ? "scale-110"
              : "scale-150";

          return (
            <div
              key={broker.id}
              className="grid min-w-0 grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] items-center gap-x-3 gap-y-1.5 rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:grid-cols-[140px_minmax(0,1fr)_auto] sm:gap-x-4 sm:gap-y-3 sm:p-4 lg:grid-cols-[160px_minmax(0,1fr)_auto_245px] lg:gap-x-5 lg:p-5"
            >
              {/* BROKER LOGO */}

              <Link
                href={`/en/brokers/${broker.slug}`}
                className="col-start-1 row-start-1 flex h-[76px] min-w-0 items-center justify-center overflow-hidden !no-underline sm:col-start-auto sm:row-start-auto sm:h-[86px] lg:h-[92px]"
              >
                {broker.logo ? (
                  <img
                    src={broker.logo}
                    alt={`${broker.displayName} logo`}
                    loading="lazy"
                    className={`!m-0 !block !h-[66px] !w-[135px] !max-w-full !rounded-none object-contain sm:!h-[70px] sm:!w-[130px] lg:!h-[76px] lg:!w-[150px] ${logoScale}`}
                  />
                ) : (
                  <span className="break-words text-center text-sm font-black text-[#102747]">
                    {broker.displayName}
                  </span>
                )}
              </Link>

              {/* BROKER INFORMATION */}

              <div className="hidden min-w-0 sm:block">
                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className="block break-words !text-[16px] font-black leading-7 !text-[#102747] !no-underline transition hover:!text-[#176ac8] lg:!text-[18px]"
                >
                  {broker.displayName}
                </Link>

                <div className="mt-1 flex items-center gap-1.5 text-[13px] font-bold leading-6 text-[#176ac8]">
                  <ChartCandlestick
                    size={17}
                    className="shrink-0 text-[#b78c37]"
                  />

                  US Index Trading
                </div>

                {details && (
                  <div className="mt-1 hidden text-[13px] leading-6 text-slate-500 lg:block">
                    {details.description}
                  </div>
                )}
              </div>

              {/* BROKER RATING */}

              <div className="col-start-1 row-start-2 flex shrink-0 justify-center sm:col-start-auto sm:row-start-auto">
                {rating !== null ? (
                  <div
                    dir="ltr"
                    className="flex items-center justify-center gap-1.5 rounded-lg border border-emerald-100 bg-emerald-50 px-3 py-1.5 sm:px-3.5 sm:py-3"
                  >
                    <Star
                      size={15}
                      className="shrink-0 fill-amber-400 text-amber-400"
                    />

                    <span className="text-[14px] font-black tabular-nums text-emerald-700 sm:text-[17px]">
                      {rating.toFixed(2)}
                    </span>

                    <span className="text-[10px] font-bold text-slate-500 sm:text-xs">
                      / 5
                    </span>
                  </div>
                ) : (
                  <span className="text-xs text-slate-400">
                    —
                  </span>
                )}
              </div>

              {/* ACTION BUTTONS */}

              <div
                className={`col-start-2 row-span-2 row-start-1 grid grid-cols-1 gap-2 self-center border-s border-slate-100 ps-3 sm:col-span-3 sm:col-start-auto sm:row-span-1 sm:row-start-auto sm:border-s-0 sm:border-t sm:ps-0 sm:pt-3 lg:col-span-1 lg:border-t-0 lg:pt-0 ${
                  accountUrl
                    ? "sm:grid-cols-2"
                    : "sm:grid-cols-1"
                }`}
              >
                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className="flex min-h-[40px] min-w-0 items-center justify-center gap-1.5 rounded-lg border border-[#176ac8]/30 bg-[#edf4fc] px-2.5 text-center !text-[12px] font-black leading-5 !text-[#176ac8] !no-underline transition hover:bg-blue-100 sm:min-h-[45px] sm:!text-[13px]"
                >
                  Read Review

                  <ArrowRight
                    size={14}
                    className="shrink-0"
                  />
                </Link>

                {accountUrl && (
                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="sponsored nofollow noopener noreferrer"
                    className="flex min-h-[40px] min-w-0 items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2.5 text-center !text-[12px] font-black leading-5 !text-white !no-underline transition hover:bg-[#1058a9] sm:min-h-[45px] sm:!text-[13px]"
                  >
                    Open Account

                    <ExternalLink
                      size={14}
                      className="shrink-0"
                    />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-slate-200 bg-white/80 px-4 py-3 text-[11px] leading-6 text-slate-500 sm:px-5 sm:text-[13px]">
        Index trading conditions, contract specifications
        and account availability vary by broker, legal
        entity and country of residence. Broker Alarab may
        receive compensation through affiliate links.
        The featured brokers are not ranked according to
        US30 trading performance, and their services may
        not be suitable for every trader. These CFD
        offerings are not intended for US residents.
      </div>
    </div>
  );
}

/* =========================================================
   POINT VS TICK
========================================================= */

function PointVsTick() {
  return (
    <Panel
      title="Index Points vs Ticks"
      icon={<Calculator size={22} />}
      footnote="This example assumes a tick size of 0.01 and a tick value of $0.01 per lot."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex items-center justify-center gap-3 text-sm font-black tabular-nums text-[#102747] sm:gap-6 sm:text-xl">
          <span>50,000.00</span>

          <TrendingUp
            size={24}
            className="shrink-0 text-emerald-600"
          />

          <span>50,001.00</span>
        </div>

        <div className="mt-3 text-center text-xs font-bold text-slate-500">
          A movement of one full index point
        </div>

        <div className="mt-4 flex h-5 overflow-hidden rounded-lg bg-slate-100">
          {Array.from({ length: 20 }, (_, index) => (
            <div
              key={index}
              className="flex-1 border-r border-white bg-[#176ac8]"
            />
          ))}
        </div>

        <div className="mt-2 text-center text-[10px] text-slate-500">
          Each segment represents five price increments of 0.01
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
        <StatCard
          label="Index Movement"
          value="1.00"
          color="blue"
        />

        <StatCard
          label="Number of Ticks"
          value="100"
        />

        <StatCard
          label="Value per Lot"
          value="$1"
          color="green"
        />
      </div>

      <FormulaBox
        title="Value of One Full Index Point per Lot"
        formula="Tick Value ÷ Tick Size"
        result="$0.01 ÷ 0.01 = $1"
      />
    </Panel>
  );
}

/* =========================================================
   POINT VALUE AND LOT SIZE
========================================================= */

function PointValueExamples() {
  const lots = [0.1, 0.2, 0.5, 1, 2, 5];

  return (
    <Panel
      title="US30 Lot Size and Point Value Examples"
      icon={<Calculator size={22} />}
      footnote="All results assume a full index point value of $1 per lot, before trading costs."
    >
      <DataTable
        headers={[
          "Lot Size",
          "Point Value",
          "100 Points",
          "200 Points",
        ]}
        rows={lots.map((lot) => [
          <span
            key={`${lot}-lot`}
            className="font-black text-[#102747]"
          >
            {lot.toFixed(2)}
          </span>,

          <span key={`${lot}-point`}>
            ${(lot * 1).toFixed(2)}
          </span>,

          <span
            key={`${lot}-100`}
            className="font-bold"
          >
            ${(lot * 100).toFixed(0)}
          </span>,

          <span
            key={`${lot}-200`}
            className="font-black text-[#176ac8]"
          >
            ${(lot * 200).toFixed(0)}
          </span>,
        ])}
      />
    </Panel>
  );
}

/* =========================================================
   CANDLESTICK CHART ENGINE
========================================================= */

type Candle = {
  open: number;
  high: number;
  low: number;
  close: number;
};

type ChartLevel = {
  value: number;
  label: string;
  color: string;
};

function makeCandles(values: number[]): Candle[] {
  return values.map((close, index) => {
    const open =
      index === 0
        ? close - 12
        : values[index - 1];

    return {
      open,
      close,

      high:
        Math.max(open, close) +
        10 +
        ((index * 7) % 12),

      low:
        Math.min(open, close) -
        10 -
        ((index * 5) % 12),
    };
  });
}

function CandleChart({
  candles,
  levels = [],
  ariaLabel,
}: {
  candles: Candle[];
  levels?: ChartLevel[];
  ariaLabel: string;
}) {
  const width = 560;
  const height = 250;

  const left = 12;
  const right = 105;
  const top = 18;
  const bottom = 18;

  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;

  const values = [
    ...candles.flatMap((candle) => [
      candle.high,
      candle.low,
    ]),

    ...levels.map((level) => level.value),
  ];

  const minValue = Math.min(...values) - 20;
  const maxValue = Math.max(...values) + 20;

  const range = Math.max(maxValue - minValue, 1);

  const y = (value: number) =>
    top +
    ((maxValue - value) / range) * plotHeight;

  const step =
    plotWidth / Math.max(candles.length, 1);

  const bodyWidth = Math.max(
    3,
    Math.min(13, step * 0.57)
  );

  const formatPrice = (value: number) =>
    Math.round(value).toLocaleString("en-US");

  return (
    <div
      dir="ltr"
      className="overflow-hidden rounded-lg border border-slate-200 bg-white"
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={ariaLabel}
        className="block h-auto w-full"
      >
        <rect
          x={0}
          y={0}
          width={width}
          height={height}
          fill="#ffffff"
        />

        {Array.from({ length: 5 }, (_, index) => {
          const value =
            minValue + (range * index) / 4;

          const lineY = y(value);

          return (
            <g key={`grid-${index}`}>
              <line
                x1={left}
                x2={width - right}
                y1={lineY}
                y2={lineY}
                stroke="#edf1f5"
              />

              {levels.length === 0 && (
                <text
                  x={width - 9}
                  y={lineY + 4}
                  textAnchor="end"
                  fontSize={10}
                  fill="#64748b"
                >
                  {formatPrice(value)}
                </text>
              )}
            </g>
          );
        })}

        {candles.map((candle, index) => {
          const x =
            left + step * index + step / 2;

          const bullish =
            candle.close >= candle.open;

          const color = bullish
            ? "#159b70"
            : "#dc4c55";

          return (
            <g key={`candle-${index}`}>
              <line
                x1={x}
                x2={x}
                y1={y(candle.high)}
                y2={y(candle.low)}
                stroke={color}
                strokeWidth={1.4}
              />

              <rect
                x={x - bodyWidth / 2}
                y={Math.min(
                  y(candle.open),
                  y(candle.close)
                )}
                width={bodyWidth}
                height={Math.max(
                  2,
                  Math.abs(
                    y(candle.open) -
                    y(candle.close)
                  )
                )}
                rx={1}
                fill={color}
              />
            </g>
          );
        })}

        {levels.map((level, index) => (
          <g key={`${level.label}-${index}`}>
            <line
              x1={left}
              x2={width - right + 3}
              y1={y(level.value)}
              y2={y(level.value)}
              stroke={level.color}
              strokeWidth={1.5}
              strokeDasharray="5 4"
            />

            <rect
              x={width - right + 5}
              y={y(level.value) - 9}
              width={96}
              height={18}
              rx={3}
              fill={level.color}
            />

            <text
              x={width - right + 53}
              y={y(level.value) + 3.5}
              textAnchor="middle"
              fontSize={9}
              fontWeight={700}
              fill="#ffffff"
            >
              {level.label}{" "}
              {formatPrice(level.value)}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/* =========================================================
   BUY AND SELL EXAMPLES
========================================================= */

function BuySellExamples() {
  const buyCandles = makeCandles([
    49920, 49955, 49930, 49980, 49970,
    50000, 50055, 50035, 50085, 50065,
    50120, 50105, 50160, 50135, 50200,
  ]);

  const sellCandles = makeCandles([
    50280, 50235, 50260, 50210, 50230,
    50200, 50150, 50170, 50110, 50130,
    50080, 50100, 50050, 50065, 50000,
  ]);

  return (
    <Panel
      title="US30 Buy and Sell Trade Examples"
      icon={<ChartCandlestick size={22} />}
      footnote="Hypothetical prices and charts. Calculations assume execution at the displayed levels without additional trading costs."
    >
      <div className="grid gap-3">
        <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
          <div className="mb-3 flex items-center gap-2">
            <TrendingUp
              size={21}
              className="text-emerald-600"
            />

            <h4 className="!m-0 text-sm font-black text-[#102747]">
              Buy Position Example
            </h4>
          </div>

          <CandleChart
            candles={buyCandles}
            ariaLabel="Illustrative US30 long position rising from 50000 to 50200"
            levels={[
              {
                value: 50000,
                label: "Entry",
                color: "#176ac8",
              },
              {
                value: 50200,
                label: "Exit",
                color: "#159b70",
              },
            ]}
          />

          <div className="mt-3 grid grid-cols-3 gap-2">
            <StatCard
              label="Entry"
              value="50,000"
            />

            <StatCard
              label="Exit"
              value="50,200"
            />

            <StatCard
              label="Gross P/L"
              value="+$100"
              color="green"
            />
          </div>

          <FormulaBox
            title="Position Size: 0.50 Lots"
            formula="(50,200 − 50,000) × 0.50 × 1"
            result="+$100"
          />
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
          <div className="mb-3 flex items-center gap-2">
            <TrendingDown
              size={21}
              className="text-red-600"
            />

            <h4 className="!m-0 text-sm font-black text-[#102747]">
              Sell Position Example
            </h4>
          </div>

          <CandleChart
            candles={sellCandles}
            ariaLabel="Illustrative US30 short position falling from 50200 to 50000"
            levels={[
              {
                value: 50200,
                label: "Entry",
                color: "#176ac8",
              },
              {
                value: 50000,
                label: "Exit",
                color: "#159b70",
              },
            ]}
          />

          <div className="mt-3 grid grid-cols-3 gap-2">
            <StatCard
              label="Entry"
              value="50,200"
            />

            <StatCard
              label="Exit"
              value="50,000"
            />

            <StatCard
              label="Gross P/L"
              value="+$100"
              color="green"
            />
          </div>

          <FormulaBox
            title="Position Size: 0.50 Lots"
            formula="(50,200 − 50,000) × 0.50 × 1"
            result="+$100"
          />
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-red-100 bg-red-50 p-4 text-xs leading-6 text-red-800 sm:text-sm">
        A 200-point movement against either position would
        instead produce a gross loss of $100, before
        trading costs.
      </div>
    </Panel>
  );
}

/* =========================================================
   LEVERAGE AND MARGIN
========================================================= */

function MarginExample() {
  const leverageValues = [20, 50, 100, 200, 500];

  const notional = 50000;

  return (
    <Panel
      title="US30 Margin Requirements at Different Leverage Levels"
      icon={<Scale size={22} />}
      footnote="The displayed leverage ratios are hypothetical and are not advertised conditions of the featured brokers. Actual leverage limits depend on the instrument and jurisdiction."
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        <StatCard
          label="Index Level"
          value="50,000"
        />

        <StatCard
          label="Position Size"
          value="1 Lot"
        />

        <StatCard
          label="Notional Exposure"
          value="$50,000"
          color="blue"
        />
      </div>

      <div className="mt-4 space-y-3">
        {leverageValues.map((leverage) => (
          <div
            key={leverage}
            className="rounded-xl border border-slate-200 bg-white p-3"
          >
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="font-black text-[#102747]">
                1:{leverage}
              </span>

              <span className="font-black text-[#176ac8]">
                $
                {(notional / leverage).toLocaleString(
                  "en-US"
                )}
              </span>
            </div>

            <div className="mt-2.5 h-3 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-[#176ac8]"
                style={{
                  width: `${(20 / leverage) * 100}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <FormulaBox
        title="Required Margin at 1:100 Leverage"
        formula="50,000 × 1 × 1 ÷ 100"
        result="$500"
      />
    </Panel>
  );
}

function ExposureExample() {
  return (
    <Panel
      title="Margin Is Not the Maximum Potential Loss"
      icon={<AlertTriangle size={22} />}
      footnote="Assumes a value of $1 per full index point for one lot."
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <StatCard
          label="Account Balance"
          value="$2,000"
        />

        <StatCard
          label="Notional Exposure"
          value="$50,000"
        />

        <StatCard
          label="Used Margin"
          value="$500"
          color="gold"
        />

        <StatCard
          label="300-Point Loss"
          value="−$300"
          color="red"
        />
      </div>

      <div className="mt-3 rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex items-center justify-between text-xs font-bold text-[#102747]">
          <span>Loss as a percentage of starting balance</span>

          <span className="text-red-600">15%</span>
        </div>

        <div className="mt-3 flex h-5 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full w-[15%] bg-red-500" />
          <div className="h-full w-[85%] bg-slate-200" />
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   INTERNATIONAL TRADING HOURS
========================================================= */

function MarketHoursTable() {
  const rows = [
    {
      name: "New York",
      zone: "ET",
      flag: "us",
      summer: ["09:30", "16:00"],
      winter: ["09:30", "16:00"],
    },
    {
      name: "UTC",
      zone: "",
      flag: "",
      summer: ["13:30", "20:00"],
      winter: ["14:30", "21:00"],
    },
    {
      name: "Jakarta",
      zone: "WIB",
      flag: "id",
      summer: ["20:30", "03:00"],
      winter: ["21:30", "04:00"],
    },
    {
      name: "Bali",
      zone: "WITA",
      flag: "id",
      summer: ["21:30", "04:00"],
      winter: ["22:30", "05:00"],
    },
    {
      name: "Malaysia",
      zone: "MYT",
      flag: "my",
      summer: ["21:30", "04:00"],
      winter: ["22:30", "05:00"],
    },
    {
      name: "Thailand",
      zone: "ICT",
      flag: "th",
      summer: ["20:30", "03:00"],
      winter: ["21:30", "04:00"],
    },
    {
      name: "Singapore",
      zone: "SGT",
      flag: "sg",
      summer: ["21:30", "04:00"],
      winter: ["22:30", "05:00"],
    },
    {
      name: "India",
      zone: "IST",
      flag: "in",
      summer: ["19:00", "01:30"],
      winter: ["20:00", "02:30"],
    },
    {
      name: "Philippines",
      zone: "PHT",
      flag: "ph",
      summer: ["21:30", "04:00"],
      winter: ["22:30", "05:00"],
    },
  ];

  const renderSession = (times: string[]) => {
    const [open, close] = times;
    const nextDay = close < open;

    return (
      <div
        dir="ltr"
        className="mx-auto flex w-full max-w-[145px] flex-col gap-1.5 sm:max-w-[165px] sm:gap-2"
      >
        <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 sm:gap-x-2">
          <span className="text-[10px] font-bold text-emerald-700 sm:text-[13px]">
            Open:
          </span>

          <span className="text-[11px] font-black tabular-nums text-[#102747] sm:text-[14px] lg:text-[15px]">
            {open}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 sm:gap-x-2">
          <span className="text-[10px] font-bold text-red-600 sm:text-[13px]">
            Close:
          </span>

          <span className="whitespace-nowrap text-[11px] font-black tabular-nums text-[#102747] sm:text-[14px] lg:text-[15px]">
            {close}

            {nextDay && (
              <sup className="ml-0.5 text-[9px] font-bold text-slate-500">
                +1
              </sup>
            )}
          </span>
        </div>
      </div>
    );
  };

  return (
    <Panel
      title="US Stock Market Hours in International Time Zones"
      icon={<Clock3 size={22} />}
      footnote="These times represent the regular US stock market session. CFD trading hours may differ depending on the broker. (+1) indicates the following calendar day."
    >
      <div
        dir="ltr"
        className="overflow-hidden rounded-xl border border-slate-200 bg-white"
      >
        <table className="!m-0 w-full table-fixed border-collapse">
          <colgroup>
            <col className="w-[30%] sm:w-[26%]" />
            <col className="w-[35%] sm:w-[37%]" />
            <col className="w-[35%] sm:w-[37%]" />
          </colgroup>

          <thead>
            <tr className="bg-[#eaf0f7]">
              <th
                scope="col"
                className="px-1.5 py-3 text-center !text-[11px] font-black leading-5 !text-[#102747] sm:px-4 sm:py-4 sm:!text-[14px] lg:!text-[16px]"
              >
                Location
              </th>

              <th
                scope="col"
                className="px-1.5 py-3 text-center !text-[11px] font-black leading-5 !text-[#102747] sm:px-4 sm:py-4 sm:!text-[14px] lg:!text-[16px]"
              >
                US Daylight Time
              </th>

              <th
                scope="col"
                className="px-1.5 py-3 text-center !text-[11px] font-black leading-5 !text-[#102747] sm:px-4 sm:py-4 sm:!text-[14px] lg:!text-[16px]"
              >
                US Standard Time
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => (
              <tr
                key={row.name}
                className="border-t border-slate-200 even:bg-slate-50/70"
              >
                <td className="px-1.5 py-3 align-middle sm:px-4 sm:py-3.5">
                  <div className="flex flex-col items-center justify-center gap-1">
                    <span className="break-words text-center text-[11px] font-black leading-4 text-[#102747] sm:text-[14px] lg:text-[15px]">
                      {row.name}
                    </span>

                    {row.zone && (
                      <span className="text-[9px] font-medium text-slate-500 sm:text-[11px]">
                        {row.zone}
                      </span>
                    )}

                    {row.flag ? (
                      <img
                        src={`https://flagcdn.com/w80/${row.flag}.png`}
                        alt={`${row.name} flag`}
                        loading="lazy"
                        decoding="async"
                        className="!m-0 !mt-0.5 !h-[16px] !w-[24px] !rounded-sm object-cover shadow-sm sm:!h-[20px] sm:!w-[30px]"
                      />
                    ) : (
                      <Globe2
                        size={20}
                        className="mt-0.5 text-[#176ac8]"
                      />
                    )}
                  </div>
                </td>

                <td className="px-1.5 py-3 align-middle sm:px-4 sm:py-3.5">
                  {renderSession(row.summer)}
                </td>

                <td className="px-1.5 py-3 align-middle sm:px-4 sm:py-3.5">
                  {renderSession(row.winter)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 rounded-lg border border-blue-100 bg-[#edf4fc] p-3 text-[11px] leading-6 text-[#102747] sm:text-xs lg:text-sm">
        Traders in the United Kingdom and Australia should
        account for local daylight-saving adjustments, which
        do not always coincide with US clock changes.
      </div>
    </Panel>
  );
}

function MarketSessionVisual() {
  const periods = [
    {
      title: "Pre-Market",
      time: "Before 09:30",
      description:
        "Overnight developments, earnings releases and pre-opening price activity.",
      color: "#64748b",
    },
    {
      title: "Market Open",
      time: "09:30 – 10:30",
      description:
        "Price adjustments and opening orders can produce significant volatility.",
      color: "#176ac8",
    },
    {
      title: "Mid-Session",
      time: "10:30 – 15:00",
      description:
        "Activity varies with economic releases, company news and trading flows.",
      color: "#159b70",
    },
    {
      title: "Market Close",
      time: "15:00 – 16:00",
      description:
        "Closing orders and portfolio adjustments may influence price movements.",
      color: "#c29a40",
    },
  ];

  return (
    <Panel
      title="Activity During the US Trading Session"
      icon={<Activity size={22} />}
      footnote="A qualitative illustration of trading periods in New York time, not measured volatility or volume statistics."
    >
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {periods.map((period) => (
          <div
            key={period.title}
            className="overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div
              className="h-1.5"
              style={{
                backgroundColor: period.color,
              }}
            />

            <div className="p-3">
              <div className="text-xs font-black text-[#102747]">
                {period.title}
              </div>

              <div className="mt-2 text-[10px] font-bold text-[#176ac8] sm:text-xs">
                {period.time}
              </div>

              <div className="mt-3 text-[11px] leading-6 text-slate-600">
                {period.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   MARKET DRIVERS
========================================================= */

function MarketDrivers() {
  const drivers = [
    {
      title: "Federal Reserve Policy",
      english: "Interest Rates",
      icon: Building2,
      description:
        "Changes in policy expectations can affect financing costs and equity valuations.",
    },
    {
      title: "Inflation",
      english: "CPI / PCE",
      icon: Activity,
      description:
        "Inflation surprises may alter expectations for interest rates and economic growth.",
    },
    {
      title: "Employment",
      english: "NFP",
      icon: BarChart3,
      description:
        "Employment, unemployment and wage data affect expectations for the economy.",
    },
    {
      title: "Corporate Earnings",
      english: "Earnings Reports",
      icon: Coins,
      description:
        "Earnings surprises and company guidance may affect influential Dow constituents.",
    },
    {
      title: "Treasury Yields",
      english: "Bond Markets",
      icon: TrendingUp,
      description:
        "Changing yields affect funding costs, valuation assumptions and asset allocation.",
    },
    {
      title: "Risk Sentiment",
      english: "Global Markets",
      icon: Globe2,
      description:
        "Political events, economic uncertainty and investor expectations influence capital flows.",
    },
  ];

  return (
    <Panel
      title="Key Factors That Influence US30"
      icon={<Globe2 size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-3">
        {drivers.map((driver) => {
          const Icon = driver.icon;

          return (
            <div
              key={driver.title}
              className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                  <Icon size={19} />
                </span>

                <div className="min-w-0">
                  <div className="text-[11px] font-black text-[#102747] sm:text-xs">
                    {driver.title}
                  </div>

                  <div className="mt-1 text-[10px] text-slate-500">
                    {driver.english}
                  </div>
                </div>
              </div>

              <div className="mt-3 text-[11px] leading-6 text-slate-600 sm:text-xs">
                {driver.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   US30 TRADING STRATEGIES
========================================================= */

type StrategyExample = {
  title: string;
  description: string;
  risk: string;
  prices: number[];
  levels: ChartLevel[];
};

const STRATEGIES: StrategyExample[] = [
  {
    title: "Opening Range Breakout",

    description:
      "This approach studies the price range established during a predefined period after the stock market opens, then observes whether price moves beyond the completed range.",

    risk:
      "False breakouts can occur when prices briefly move beyond the opening range and then reverse.",

    prices: [
      50010, 50050, 50025, 49990,
      50030, 49985, 50060, 50035,
      50045, 50105, 50090, 50145,
      50130, 50185,
    ],

    levels: [
      {
        value: 50080,
        label: "Range High",
        color: "#176ac8",
      },
      {
        value: 49960,
        label: "Range Low",
        color: "#98731c",
      },
    ],
  },

  {
    title: "Trend Following",

    description:
      "Trend-following analysis examines successive swing highs and lows and whether the direction continues after temporary pullbacks.",

    risk:
      "A temporary pullback may develop into a complete trend reversal.",

    prices: [
      49900, 49945, 49925, 49990,
      49960, 50030, 49995, 50075,
      50045, 50120, 50085, 50165,
      50120, 50200,
    ],

    levels: [],
  },

  {
    title: "Support and Resistance",

    description:
      "This approach identifies price areas where the market has previously responded. These areas are potential reaction zones rather than guaranteed barriers.",

    risk:
      "Price may continue through a support or resistance zone without producing the expected reaction.",

    prices: [
      50010, 50060, 50095, 50050,
      49995, 49965, 50010, 50075,
      50100, 50045, 49970, 50015,
      50080,
    ],

    levels: [
      {
        value: 50115,
        label: "Resistance",
        color: "#dc4c55",
      },
      {
        value: 49950,
        label: "Support",
        color: "#159b70",
      },
    ],
  },

  {
    title: "Breakout and Retest",

    description:
      "After price breaks beyond a previous range, some analytical methods examine its response when it revisits the breakout area.",

    risk:
      "Retests do not occur after every breakout, and the previously broken level may fail to hold.",

    prices: [
      49940, 49985, 49960, 50020,
      49995, 50035, 50015, 50095,
      50150, 50095, 50060, 50090,
      50135, 50180, 50200,
    ],

    levels: [
      {
        value: 50050,
        label: "Breakout",
        color: "#176ac8",
      },
    ],
  },

  {
    title: "Mean Reversion",

    description:
      "Mean-reversion analysis examines deviations from a reference level or average under defined market conditions and the possibility of price returning toward that reference.",

    risk:
      "Strong trends can sustain deviations for extended periods and cause substantial losses.",

    prices: [
      50005, 50030, 49995, 50050,
      50075, 50130, 50190, 50150,
      50095, 50050, 50010, 49995,
    ],

    levels: [
      {
        value: 50030,
        label: "Reference",
        color: "#176ac8",
      },
    ],
  },
];

function StrategyCharts() {
  return (
    <Panel
      title="Five Common Approaches to US30 Trading"
      icon={<ChartCandlestick size={22} />}
      footnote="All charts use hypothetical prices and illustrate analytical concepts. They are not historical trading data, backtest results or trading signals."
    >
      <div className="space-y-3">
        {STRATEGIES.map((strategy) => (
          <div
            key={strategy.title}
            className="overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div className="p-3 sm:p-4">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                  <ChartCandlestick size={20} />
                </span>

                <h4 className="!m-0 text-sm font-black text-[#102747]">
                  {strategy.title}
                </h4>
              </div>

              <div className="mt-3 text-xs leading-7 text-slate-600">
                {strategy.description}
              </div>

              <div className="mt-3">
                <CandleChart
                  candles={makeCandles(strategy.prices)}
                  levels={strategy.levels}
                  ariaLabel={`Illustrative ${strategy.title} chart`}
                />
              </div>

              <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-100 bg-amber-50 p-3">
                <AlertTriangle
                  size={16}
                  className="mt-1 shrink-0 text-amber-600"
                />

                <div className="text-[11px] leading-6 text-amber-800 sm:text-xs">
                  {strategy.risk}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   TRADING COSTS
========================================================= */

function SpreadExample() {
  return (
    <Panel
      title="How to Calculate the US30 Spread"
      icon={<Calculator size={22} />}
      footnote="Hypothetical prices for educational purposes, not live broker quotes."
    >
      <div className="grid grid-cols-2 gap-2">
        <StatCard
          label="Bid Price"
          value="50,000"
          color="red"
        />

        <StatCard
          label="Ask Price"
          value="50,003"
          color="green"
        />
      </div>

      <FormulaBox
        title="Price Difference"
        formula="50,003 − 50,000"
        result="3 Index Points"
      />

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        <StatCard
          label="Cost at 0.10 Lots"
          value="$0.30"
        />

        <StatCard
          label="Cost at 0.50 Lots"
          value="$1.50"
        />

        <StatCard
          label="Cost at 1 Lot"
          value="$3.00"
          color="blue"
        />
      </div>
    </Panel>
  );
}

function TotalCostExample() {
  return (
    <Panel
      title="Illustrative Total Trading Costs"
      icon={<Coins size={22} />}
      footnote="Assumes a reference price movement of 200 points, a one-lot position, a point value of $1 per lot and hypothetical costs not already included in the reference movement."
    >
      <DataTable
        headers={["Cost or Result", "Amount"]}
        rows={[
          ["Gross Profit Before Costs", "$200"],
          ["Spread Cost", "−$3"],
          ["Total Commission", "−$2"],
          ["Overnight Financing", "−$4"],
          ["Slippage Impact", "−$2"],

          [
            <strong
              key="net-title"
              className="text-[#102747]"
            >
              Net Result
            </strong>,

            <span
              key="net-value"
              className="font-black text-emerald-700"
            >
              +$189
            </span>,
          ],
        ]}
      />

      <FormulaBox
        title="Net Profit After Trading Costs"
        formula="200 − 3 − 2 − 4 − 2"
        result="$189"
      />
    </Panel>
  );
}

/* =========================================================
   US INDICES COMPARISON
========================================================= */

function IndexComparison() {
  return (
    <Panel
      title="US30 vs NAS100 vs US500"
      icon={<Scale size={22} />}
    >
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-xl border border-blue-100 bg-[#edf4fc] p-3 text-center">
          <div className="text-[10px] font-bold text-[#176ac8] sm:text-xs">
            Dow Jones
          </div>

          <div className="mt-2 text-xl font-black text-[#102747] sm:text-3xl">
            30
          </div>

          <div className="mt-1 text-[10px] text-slate-500">
            US30
          </div>
        </div>

        <Link
          href={LINKS.nasdaq}
          className="rounded-xl border border-slate-200 bg-white p-3 text-center !no-underline transition hover:border-blue-400"
        >
          <div className="text-[10px] font-bold text-[#176ac8] sm:text-xs">
            Nasdaq-100
          </div>

          <div className="mt-2 text-xl font-black text-[#102747] sm:text-3xl">
            100
          </div>

          <div className="mt-1 text-[10px] text-slate-500">
            NAS100
          </div>
        </Link>

        <Link
          href={LINKS.sp500}
          className="rounded-xl border border-slate-200 bg-white p-3 text-center !no-underline transition hover:border-blue-400"
        >
          <div className="text-[10px] font-bold text-[#176ac8] sm:text-xs">
            S&P 500
          </div>

          <div className="mt-2 text-xl font-black text-[#102747] sm:text-3xl">
            500
          </div>

          <div className="mt-1 text-[10px] text-slate-500">
            US500
          </div>
        </Link>
      </div>

      <div className="mt-3">
        <DataTable
          headers={[
            "Feature",
            "US30",
            "NAS100",
            "US500",
          ]}
          rows={[
            [
              "Companies",
              "30",
              "100",
              "About 500",
            ],
            [
              "Weighting",
              "Share price",
              "Modified market cap",
              "Float-adjusted market cap",
            ],
            [
              "Exposure",
              "Leading companies",
              "Technology-heavy",
              "Broad large-cap market",
            ],
            [
              "Trading Terms",
              "Contract-specific",
              "Contract-specific",
              "Contract-specific",
            ],
          ]}
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   POSITION SIZING
========================================================= */

function PositionSizingExample() {
  const examples = [
    { stop: 100, lots: 1 },
    { stop: 200, lots: 0.5 },
    { stop: 500, lots: 0.2 },
  ];

  return (
    <Panel
      title="Stop Distance and Position Size"
      icon={<ShieldCheck size={22} />}
      footnote="Theoretical risk calculations before fees and slippage. Stop-loss execution prices and maximum losses are not guaranteed."
    >
      <div className="grid grid-cols-2 gap-2">
        <StatCard
          label="Illustrative Balance"
          value="$10,000"
        />

        <StatCard
          label="Example Risk Amount"
          value="$100"
          description="1% of the example balance"
          color="blue"
        />
      </div>

      <FormulaBox
        title="Position Sizing Formula"
        formula="Risk Amount ÷ (Stop Distance × Point Value per Lot)"
        result="100 ÷ (200 × 1) = 0.50 Lots"
      />

      <div className="space-y-2">
        {examples.map((item) => (
          <div
            key={item.stop}
            className="rounded-xl border border-slate-200 bg-white p-3"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[10px] text-slate-500 sm:text-xs">
                  Stop Distance
                </div>

                <div className="text-sm font-black text-[#102747]">
                  {item.stop} Points
                </div>
              </div>

              <div className="text-right">
                <div className="text-[10px] text-slate-500 sm:text-xs">
                  Theoretical Size
                </div>

                <div className="font-black text-[#176ac8]">
                  {item.lots.toFixed(2)} Lots
                </div>
              </div>
            </div>

            <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-[#176ac8]"
                style={{
                  width: `${item.lots * 100}%`,
                }}
              />
            </div>

            <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500">
              <span>Theoretical Risk</span>

              <span className="font-black text-[#102747]">
                $100
              </span>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function RiskRewardExample() {
  const candles = makeCandles([
    49890, 49925, 49970, 49945,
    50000, 50030, 49960, 50015,
    50080, 50045, 50130, 50095,
    50180, 50140, 50230, 50300,
  ]);

  return (
    <Panel
      title="Reward-to-Risk Ratio Example"
      icon={<Target size={22} />}
      footnote="Hypothetical price levels illustrating a ratio calculation, not a recommended trade or expected outcome."
    >
      <CandleChart
        candles={candles}
        ariaLabel="Illustrative US30 long position with a 150-point stop and 300-point target"
        levels={[
          {
            value: 50300,
            label: "TP",
            color: "#159b70",
          },
          {
            value: 50000,
            label: "Entry",
            color: "#176ac8",
          },
          {
            value: 49850,
            label: "SL",
            color: "#dc4c55",
          },
        ]}
      />

      <div className="mt-3 grid grid-cols-3 gap-2">
        <StatCard
          label="Stop Distance"
          value="150"
          description="Points"
          color="red"
        />

        <StatCard
          label="Target Distance"
          value="300"
          description="Points"
          color="green"
        />

        <StatCard
          label="Reward / Risk"
          value="2 : 1"
          color="blue"
        />
      </div>

      <div className="mt-3 space-y-3 rounded-xl border border-slate-200 bg-white p-4">
        <div>
          <div className="mb-2 flex items-center justify-between text-xs">
            <span>Theoretical Loss at 1 Lot</span>

            <span className="font-black text-red-600">
              $150
            </span>
          </div>

          <div className="h-3 rounded-full bg-slate-100">
            <div className="h-full w-1/2 rounded-full bg-red-500" />
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between text-xs">
            <span>Theoretical Reward at 1 Lot</span>

            <span className="font-black text-emerald-600">
              $300
            </span>
          </div>

          <div className="h-3 rounded-full bg-slate-100">
            <div className="h-full w-full rounded-full bg-emerald-500" />
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   CALCULATOR LINKS
========================================================= */

function CalculatorLinks() {
  const tools = [
    {
      title: "Risk Calculator",
      description: "Understand monetary trade risk.",
      href: LINKS.riskCalculator,
      icon: ShieldCheck,
    },
    {
      title: "Lot Size Calculator",
      description: "Explore position sizing calculations.",
      href: LINKS.lotCalculator,
      icon: Calculator,
    },
    {
      title: "Margin Calculator",
      description: "Understand margin and exposure.",
      href: LINKS.marginCalculator,
      icon: Scale,
    },
    {
      title: "Profit and Loss Calculator",
      description: "Explore trading result calculations.",
      href: LINKS.profitCalculator,
      icon: Activity,
    },
  ];

  return (
    <Panel
      title="Broker Alarab Trading Calculators"
      icon={<Calculator size={22} />}
      footnote="Calculators support specific assets and contract assumptions. Verify US30 compatibility, point definitions and contract specifications before relying on the results."
    >
      <div className="grid gap-2 sm:grid-cols-2">
        {tools.map((tool) => {
          const Icon = tool.icon;

          return (
            <Link
              key={tool.href}
              href={tool.href}
              className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                <Icon size={20} />
              </span>

              <div className="min-w-0 flex-1">
                <div className="text-xs font-black text-[#102747]">
                  {tool.title}
                </div>

                <div className="mt-1 text-[10px] leading-5 text-slate-500">
                  {tool.description}
                </div>
              </div>

              <ArrowRight
                size={15}
                className="shrink-0 text-[#176ac8] transition group-hover:translate-x-1"
              />
            </Link>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

function RelatedArticles() {
  const items = [
    {
      title: "How to Trade the Nasdaq-100 Index",
      href: LINKS.nasdaq,
    },
    {
      title: "How to Trade the S&P 500 Index",
      href: LINKS.sp500,
    },
    {
      title: "Dow Jones Forecast for 2027",
      href: LINKS.dowForecast,
    },
    {
      title: "US Stock Market Trading Hours",
      href: LINKS.marketHours,
    },
    {
      title: "ATR Indicator and Market Volatility",
      href: LINKS.atr,
    },
    {
      title: "The Risks of High-Leverage Trading",
      href: LINKS.leverage,
    },
  ];

  return (
    <Panel
      title="Related Index Trading Guides"
      icon={<BookOpen size={22} />}
    >
      <div className="grid gap-2 sm:grid-cols-2">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white p-3 text-xs font-bold leading-6 !text-[#102747] !no-underline transition hover:border-blue-300"
          >
            <span>{item.title}</span>

            <ArrowRight
              size={15}
              className="shrink-0 text-[#176ac8] transition group-hover:translate-x-1"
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

function SourcesPanel() {
  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-[#f4f7fa] p-4 sm:p-5">
      <div className="flex items-center gap-2">
        <BookOpen
          size={20}
          className="text-[#176ac8]"
        />

        <h3 className="!m-0 text-sm font-black text-[#102747] sm:text-base">
          Official Sources and References
        </h3>
      </div>

      <div className="mt-3 space-y-2">
        {SOURCES.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white p-3 text-xs font-bold leading-6 !text-[#176ac8] !no-underline"
          >
            <span>{source.title}</span>

            <ExternalLink
              size={15}
              className="shrink-0"
            />
          </a>
        ))}
      </div>

      <div className="mt-3 text-[10px] leading-6 text-slate-500 sm:text-xs">
        Reference information reviewed on December 25, 2026.
        Index composition, trading hours and contract
        specifications may change.
      </div>
    </div>
  );
}

/* =========================================================
   MAIN ARTICLE
========================================================= */

export default async function US30EnglishPage() {
  const brokers = await getBrokers();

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
            The{" "}
            <Strong>
              Dow Jones Industrial Average (DJIA)
            </Strong>{" "}
            is one of the most widely followed US stock
            market indices. It measures the performance of
            30 prominent American companies across several
            sectors of the economy.
          </Paragraph>

          <Paragraph>
            Many international brokers offer financial
            instruments linked to the Dow Jones under the
            trading symbol{" "}
            <Strong>US30</Strong>. These instruments allow
            traders to gain exposure to index price movements
            without purchasing every constituent stock
            individually.
          </Paragraph>

          <Paragraph>
            Trading US30 differs from trading currency pairs
            in several important respects. Contract multipliers,
            index point values, margin requirements, corporate
            earnings and US stock market hours all influence
            the financial exposure and behavior of a position.
          </Paragraph>

          <Paragraph>
            This Broker Alarab guide explains how US30 trading
            works, how to calculate point values and position
            sizes, how to understand margin and trading costs,
            and what factors influence Dow Jones price
            movements.
          </Paragraph>

          <IndexOverview />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-is-us30"
        eyebrow="US Stock Market Indices"
        title="What Is US30 in Trading?"
      >
        <Paragraph>
          US30 is a commonly used trading symbol for instruments
          linked to the Dow Jones Industrial Average, an index
          that tracks 30 established US companies.
        </Paragraph>

        <Paragraph>
          The Dow includes businesses operating in sectors such
          as technology, financial services, health care,
          industrials, energy and consumer goods. It is widely
          followed as a reference for US equity market
          performance, although it does not represent every
          company listed in the United States.
        </Paragraph>

        <SubHeading>
          Dow Jones vs DJIA vs US30
        </SubHeading>

        <Panel
          title="Dow Jones Names and Trading Symbols"
          icon={<BookOpen size={21} />}
        >
          <DataTable
            headers={["Name or Symbol", "Meaning"]}
            rows={[
              [
                "Dow Jones",
                "Common abbreviated name of the index.",
              ],
              [
                "DJIA",
                "Dow Jones Industrial Average.",
              ],
              [
                "US30",
                "Common broker symbol for Dow-linked instruments.",
              ],
              [
                "Wall Street 30",
                "Alternative trading name used by some providers.",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          How Is the Dow Jones Calculated?
        </SubHeading>

        <Paragraph>
          Unlike market-capitalization-weighted indices, the
          Dow Jones uses a{" "}
          <Strong>price-weighted methodology</Strong>.
          A company's influence is primarily determined by
          its share price rather than its total market value.
        </Paragraph>

        <FormulaBox
          title="General Dow Jones Calculation"
          formula="DJIA = Sum of Component Share Prices ÷ Dow Divisor"
        />

        <Paragraph>
          The Dow Divisor is adjusted to maintain continuity
          when stock splits, constituent changes or certain
          other corporate actions would otherwise distort the
          index level.
        </Paragraph>

        <PriceWeightedExample />

        <Note
          title="A Higher Share Price Does Not Mean a Larger Company"
          tone="blue"
        >
          A company with a higher individual share price may
          have a greater influence on the Dow than another
          company with a larger total market capitalization.
          This is a distinctive feature of price-weighted
          indices.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="dow-components"
        eyebrow="Index Composition"
        title="Which Companies Are Included in the Dow Jones?"
      >
        <Paragraph>
          The Dow Jones contains 30 companies representing
          multiple areas of the US economy. Its constituents
          include internationally recognized businesses such
          as Microsoft, Apple, Goldman Sachs, Caterpillar,
          JPMorgan Chase and NVIDIA.
        </Paragraph>

        <Paragraph>
          Each constituent contributes to the index according
          to the price-weighted methodology. The companies
          included in the Dow are not necessarily the 30
          largest American companies by market capitalization.
        </Paragraph>

        <DowComponentsTable />

        <SubHeading>
          Why Do Corporate Earnings Matter to US30 Traders?
        </SubHeading>

        <Paragraph>
          Quarterly earnings releases, guidance revisions and
          unexpected company announcements may produce
          significant changes in the share prices of individual
          Dow constituents.
        </Paragraph>

        <Paragraph>
          A strong or weak earnings report from an influential
          constituent can affect the wider index, although the
          overall impact also depends on simultaneous
          movements in the other companies.
        </Paragraph>

        <Paragraph>
          The index committee can revise membership over time.
          Historical constituent lists should therefore not be
          assumed to represent the current composition or
          weightings.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="trading-products"
        eyebrow="Financial Instruments"
        title="What Are the Different Ways to Trade the Dow Jones?"
      >
        <Paragraph>
          The Dow Jones is a calculated benchmark rather than
          a single company share that can be bought directly.
          Investors and traders can access its performance
          through different financial products, each with
          distinct ownership structures, costs and risks.
        </Paragraph>

        <TradingProducts />

        <SubHeading>
          Trading US30 Through CFDs
        </SubHeading>

        <Paragraph>
          Contracts for Difference allow market participants
          to gain exposure to price changes without owning
          the underlying shares. A long position benefits
          from favorable upward movements, while a short
          position benefits from favorable downward movements.
          Unfavorable movements generate losses.
        </Paragraph>

        <Paragraph>
          Index CFDs are typically traded over the counter
          and are subject to provider-specific margin, financing
          and execution arrangements.
        </Paragraph>

        <Paragraph>
          Availability differs internationally. In the United
          States, retail traders generally cannot access
          conventional OTC CFDs through US-regulated retail
          trading accounts. Exchange-traded futures and ETFs
          are alternative Dow-linked products.
        </Paragraph>

        <SubHeading>
          Trading Dow Jones Futures
        </SubHeading>

        <Paragraph>
          CME Group offers standardized Dow-linked futures,
          including the E-mini Dow contract, commonly
          identified as YM, and the Micro E-mini Dow
          contract, identified as MYM.
        </Paragraph>

        <FuturesComparison />

        <Paragraph>
          Unlike CFD lot sizes, these futures contracts have
          standardized multipliers. Futures margin requirements,
          expiry dates and settlement arrangements should be
          considered separately from CFD trading conditions.
        </Paragraph>

        <SubHeading>
          Investing in the Dow Jones Through ETFs
        </SubHeading>

        <Paragraph>
          An exchange-traded fund can provide exposure to
          the Dow Jones through fund shares. DIA is a widely
          recognized example of an ETF designed to track the
          index.
        </Paragraph>

        <Paragraph>
          Buying fully paid shares of a non-leveraged ETF
          differs from trading a leveraged derivative. Fund
          expenses, tracking differences, distributions and
          brokerage arrangements may influence the
          investment's overall performance.
        </Paragraph>

        <Paragraph>
          Learn more about these ownership and cost differences
          in our{" "}
          <InternalLink href={LINKS.stocksVsCfds}>
            stocks vs CFDs comparison
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="how-to-trade"
        eyebrow="Practical Trading Process"
        title="How to Trade US30 Step by Step"
      >
        <Paragraph>
          The process of trading a US30 CFD is similar to
          trading other instruments on platforms such as
          MetaTrader 4 and MetaTrader 5. However, the
          financial value of a position depends on the
          specific US30 contract rather than standard forex
          lot assumptions.
        </Paragraph>

        <TradingSteps />

        <SubHeading>
          How to Find US30 on MetaTrader 5
        </SubHeading>

        <Paragraph>
          US30 can typically be located through the Market
          Watch window in MetaTrader 5. The Symbols menu
          provides access to available instruments, which
          may be grouped into categories such as US Indices,
          Global Indices or Cash Indices.
        </Paragraph>

        <Paragraph>
          After locating the relevant symbol, the
          Specification window can be opened from the
          instrument's context menu. This provides important
          information about the contract, including volume
          limits and pricing increments.
        </Paragraph>

        <ContractSpecifications />

        <SubHeading>
          Which US30 Contract Specifications Matter Most?
        </SubHeading>

        <Checklist
          items={[
            "Contract size or contract multiplier.",
            "Minimum price increment or tick size.",
            "Monetary tick value.",
            "Minimum and maximum trading volume.",
            "Volume step and permitted lot increments.",
            "Margin requirements and calculation method.",
            "Profit and margin currencies.",
            "Trading sessions and financing conditions.",
          ]}
        />

        <Note
          title="One Lot Is Not the Same Across All Instruments"
          tone="amber"
        >
          A one-lot US30 position does not automatically have
          the same exposure as one standard forex lot or one
          lot of gold. The contract size and point value must
          be established separately for each instrument.
        </Note>

        <Paragraph>
          For a broader comparison of trading platform
          features and execution tools, see our{" "}
          <InternalLink href={LINKS.platforms}>
            MT5 vs cTrader guide
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="trading-symbols"
        eyebrow="Instrument Identification"
        title="What Is the US30 Symbol on MT4 and MT5?"
      >
        <Paragraph>
          US30 is a widely recognized symbol for Dow Jones
          CFDs, but brokers are not required to use identical
          instrument names.
        </Paragraph>

        <Paragraph>
          Alternative symbols, account-specific suffixes and
          different contract types may appear within the same
          trading platform.
        </Paragraph>

        <Panel
          title="Common Dow Jones Trading Symbols"
          icon={<ChartCandlestick size={22} />}
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              "US30",
              "DJ30",
              "WS30",
              "US30Cash",
            ].map((symbol) => (
              <div
                key={symbol}
                className="rounded-xl border border-slate-200 bg-white p-4 text-center"
              >
                <span className="text-base font-black text-[#176ac8] sm:text-lg">
                  {symbol}
                </span>
              </div>
            ))}
          </div>
        </Panel>

        <BrokerSymbols />

        <SubHeading>
          US30 Cash vs US30 Futures
        </SubHeading>

        <Paragraph>
          Brokers may distinguish between rolling cash index
          CFDs and instruments linked to futures contracts
          with specific expiry dates.
        </Paragraph>

        <Paragraph>
          Cash-based products may incorporate daily financing
          and dividend adjustments, while futures-linked
          products may have different pricing and rollover
          arrangements.
        </Paragraph>

        <Paragraph>
          The difference between cash and futures prices can
          also reflect financing rates, expected dividends and
          the time remaining until expiry. Similar instrument
          names do not guarantee identical pricing.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="trading-brokers"
        eyebrow="Compare Index Trading Providers"
        title="Brokers Offering US30 Trading"
      >
        <Paragraph>
          Several international CFD brokers provide trading
          instruments linked to the Dow Jones alongside
          other major US, European and Asian indices.
        </Paragraph>

        <Paragraph>
          Examples include Exness, XM and Equiti. The
          available accounts, contractual specifications and
          regulatory protections vary depending on the
          provider and the client's jurisdiction.
        </Paragraph>

        <BrokerCards brokers={brokers} />

        <SubHeading>
          How to Compare US30 Brokers
        </SubHeading>

        <Checklist
          items={[
            "Regulatory authorization and legal entity.",
            "US30 contract multiplier and point value.",
            "Minimum position size and volume increments.",
            "Typical spreads during different market conditions.",
            "Instrument-specific margin requirements.",
            "Overnight financing and other trading charges.",
            "Trading hours and maintenance breaks.",
            "Execution policies and slippage arrangements.",
          ]}
        />

        <Paragraph>
          A broker offering a lower quoted spread may use a
          different contract multiplier from another provider.
          Comparing the monetary cost at equivalent market
          exposure is therefore more informative than
          comparing spread figures in isolation.
        </Paragraph>

        <div className="my-4 grid gap-2 sm:grid-cols-2">
          <Link
            href={LINKS.bestIndexBrokers}
            className="flex items-center justify-between gap-2 rounded-xl bg-[#176ac8] p-4 text-xs font-black !text-white !no-underline transition hover:bg-[#102747] sm:text-sm"
          >
            Index Trading Brokers

            <ArrowRight
              size={18}
              className="shrink-0"
            />
          </Link>

          <Link
            href={LINKS.compareAccounts}
            className="flex items-center justify-between gap-2 rounded-xl border border-[#176ac8] bg-white p-4 text-xs font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:text-sm"
          >
            Compare Trading Accounts

            <ArrowRight
              size={18}
              className="shrink-0"
            />
          </Link>
        </div>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="point-value"
        eyebrow="Position Size and Profit Calculations"
        title="How to Calculate US30 Point Value and Lot Size"
      >
        <Paragraph>
          Understanding the monetary value of an index point
          is essential for evaluating the financial exposure of
          a US30 position.
        </Paragraph>

        <Paragraph>
          Unlike major forex pairs, index prices are commonly
          discussed in full index points rather than the
          standard pip conventions used for currencies.
        </Paragraph>

        <SubHeading>
          What Is One Point on US30?
        </SubHeading>

        <Paragraph>
          A movement from 50,000 to 50,001 represents one
          full index point. A movement from 50,000 to 50,200
          represents 200 index points.
        </Paragraph>

        <Paragraph>
          Some platforms display one or two decimal places.
          Their smallest quoted price increment can therefore
          represent only a fraction of one full index point.
        </Paragraph>

        <PointVsTick />

        <SubHeading>
          How Much Is a US30 Point Worth?
        </SubHeading>

        <Paragraph>
          The monetary value of a full index point depends on
          the contract multiplier and position volume.
          For a linear USD-denominated contract with a point
          value of $1 per lot, the position's point value
          increases proportionally with its lot size.
        </Paragraph>

        <FormulaBox
          title="US30 Position Point Value"
          formula="Point Value per Lot × Lot Size"
          result="$1 × 0.50 = $0.50"
        />

        <PointValueExamples />

        <Note
          title="US30 Point Values Are Broker-Specific"
          tone="amber"
        >
          One full index point is not universally worth
          $1 per lot. Other brokers may apply different contract
          multipliers. Account-currency conversion may also
          affect the final monetary result.
        </Note>

        <SubHeading>
          How to Calculate US30 Trading Profit and Loss
        </SubHeading>

        <Paragraph>
          The gross result of a linear US30 CFD position can
          be determined using the difference between entry
          and exit prices, the point value per lot and the
          position volume.
        </Paragraph>

        <FormulaBox
          title="Gross Profit or Loss on a Buy Position"
          formula="(Exit Price − Entry Price) × Point Value per Lot × Lots"
        />

        <FormulaBox
          title="Gross Profit or Loss on a Sell Position"
          formula="(Entry Price − Exit Price) × Point Value per Lot × Lots"
        />

        <BuySellExamples />

        <Paragraph>
          These examples calculate the gross monetary result
          using hypothetical execution prices. Any financing,
          commissions or other costs not already reflected in
          those prices must also be taken into account.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="margin-leverage"
        eyebrow="Margin and Financial Exposure"
        title="How to Calculate US30 Margin and Leverage"
      >
        <Paragraph>
          Leverage allows a trader to control a position whose
          notional value may exceed the funds allocated to
          the trade. Margin is the amount required to support
          that position under the broker's trading conditions.
        </Paragraph>

        <SubHeading>
          Calculating US30 Notional Exposure
        </SubHeading>

        <Paragraph>
          For a linear contract with a fixed multiplier,
          notional exposure can be estimated by multiplying
          the index level by the contract multiplier and the
          position size.
        </Paragraph>

        <FormulaBox
          title="Notional Exposure Calculation"
          formula="Index Price × Contract Multiplier × Lots"
          result="50,000 × 1 × 1 = $50,000"
        />

        <SubHeading>
          Calculating Required Margin
        </SubHeading>

        <Paragraph>
          Under a simple proportional margin model, the
          required margin equals the notional exposure
          multiplied by the applicable margin rate, or
          divided by the corresponding leverage ratio.
        </Paragraph>

        <FormulaBox
          title="Margin Rate Calculation"
          formula="Notional Value × Margin Rate"
          result="50,000 × 5% = $2,500"
        />

        <MarginExample />

        <SubHeading>
          Does Leverage Change the Value of Each Point?
        </SubHeading>

        <Paragraph>
          Increasing available leverage does not change the
          monetary point value of a position if its volume
          and contract specifications remain unchanged.
          Instead, it changes the margin required to support
          that exposure.
        </Paragraph>

        <Paragraph>
          Financial risk increases when lower margin
          requirements are used to establish larger positions
          relative to the account's available capital.
        </Paragraph>

        <ExposureExample />

        <Paragraph>
          Brokers may apply tiered margins, fixed instrument
          margins or higher margin requirements around major
          news announcements and market closures.
        </Paragraph>

        <Paragraph>
          Our guide to the{" "}
          <InternalLink href={LINKS.leverage}>
            risks of high-leverage trading
          </InternalLink>{" "}
          provides additional examples of the relationship
          between leverage, exposure and account losses.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="trading-hours"
        eyebrow="US Market Sessions"
        title="US30 Trading Hours: When Does the Dow Jones Open?"
      >
        <Paragraph>
          The regular US stock market session runs from
          9:30 a.m. to 4:00 p.m. Eastern Time on normal
          trading days.
        </Paragraph>

        <Paragraph>
          US30 CFD trading may be available for longer
          periods depending on the provider's reference
          markets, pricing methodology and daily trading
          schedule.
        </Paragraph>

        <MarketHoursTable />

        <SubHeading>
          US30 Trading Hours in Indonesia, Malaysia and Thailand
        </SubHeading>

        <Paragraph>
          For traders in Southeast Asia, the main US equity
          session generally begins during the evening and
          continues into the early hours of the following
          local day.
        </Paragraph>

        <Paragraph>
          During US daylight-saving time, the regular stock
          market session opens at 8:30 p.m. in Jakarta and
          Thailand, and at 9:30 p.m. in Malaysia and Singapore.
          During US standard time, these opening times occur
          one hour later.
        </Paragraph>

        <SubHeading>
          Can US30 Be Traded Outside US Stock Market Hours?
        </SubHeading>

        <Paragraph>
          Many Dow-linked derivative products trade beyond
          the regular stock market session. CME Dow futures,
          for example, operate on an extended electronic
          trading schedule with specified maintenance breaks.
        </Paragraph>

        <Paragraph>
          CFD providers may follow different schedules and
          may suspend trading during market holidays,
          maintenance periods or other circumstances.
        </Paragraph>

        <SubHeading>
          When Is US30 Most Active?
        </SubHeading>

        <Paragraph>
          The US market open often attracts attention because
          constituent shares begin regular-session trading.
          Scheduled economic announcements and corporate
          earnings releases can also create substantial
          movements.
        </Paragraph>

        <MarketSessionVisual />

        <Paragraph>
          Greater market activity does not necessarily improve
          trading outcomes. It can also increase price
          volatility, execution uncertainty and spread costs.
        </Paragraph>

        <Paragraph>
          For additional information about regular US stock
          market sessions, see our{" "}
          <InternalLink href={LINKS.marketHours}>
            US stock market trading hours guide
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="market-drivers"
        eyebrow="Fundamental Analysis"
        title="What Moves the Dow Jones and US30?"
      >
        <Paragraph>
          Dow Jones price movements reflect changes in the
          share prices of its constituents. These share prices
          are influenced by company fundamentals,
          macroeconomic expectations and wider financial
          market conditions.
        </Paragraph>

        <MarketDrivers />

        <SubHeading>
          Federal Reserve Interest Rate Decisions
        </SubHeading>

        <Paragraph>
          Changes in interest rates and monetary policy
          expectations can influence corporate borrowing
          costs, future earnings expectations and equity
          valuation assumptions.
        </Paragraph>

        <Paragraph>
          However, a rate increase does not automatically
          cause US30 to fall, nor does a rate cut guarantee
          a rally. Market responses depend on prior
          expectations, economic conditions and the Federal
          Reserve's explanation of its policy decisions.
        </Paragraph>

        <SubHeading>
          Inflation and Employment Reports
        </SubHeading>

        <Paragraph>
          Inflation releases such as CPI and PCE, together
          with employment indicators such as Non-Farm Payrolls
          (NFP), can change expectations for economic growth
          and interest rates.
        </Paragraph>

        <Paragraph>
          Strong employment data may support expectations
          for business activity while simultaneously raising
          expectations of restrictive monetary policy.
          The balance between these effects influences the
          equity market response.
        </Paragraph>

        <SubHeading>
          Treasury Yields and Corporate Valuations
        </SubHeading>

        <Paragraph>
          Changes in US Treasury yields may affect the
          attractiveness of equities relative to fixed-income
          investments, as well as the discount rates used to
          assess expected future company cash flows.
        </Paragraph>

        <Paragraph>
          The relationship between yields and the Dow varies
          depending on whether yield movements reflect growth
          expectations, inflation, policy uncertainty or
          changes in investor risk preferences.
        </Paragraph>

        <div className="my-5 rounded-xl border border-[#dce5ed] bg-[#f4f7fa] p-4 sm:p-5">
          <div className="flex items-start gap-3 sm:items-center">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#102747] text-[#e1b95c]">
              <Clock3 size={24} />
            </span>

            <div className="min-w-0 flex-1">
              <div className="text-sm font-black text-[#102747]">
                Broker Alarab Economic Calendar
              </div>

              <div className="mt-1 text-xs leading-6 text-slate-600">
                Follow scheduled US economic releases,
                interest rate decisions, market forecasts
                and reported results in your local time zone.
              </div>
            </div>
          </div>

          <Link
            href={LINKS.economicCalendar}
            className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-[#176ac8] p-3 text-xs font-black !text-white !no-underline transition hover:bg-[#102747]"
          >
            View Economic Calendar

            <ArrowRight size={16} />
          </Link>
        </div>

        <Paragraph>
          For a broader perspective on potential long-term
          market scenarios, read our{" "}
          <InternalLink href={LINKS.dowForecast}>
            Dow Jones forecast for 2027
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="strategies"
        eyebrow="Technical Analysis"
        title="Common US30 Trading Strategies"
      >
        <Paragraph>
          US30 traders use a range of analytical approaches
          to study price direction, volatility, market
          structure and possible changes in trend.
        </Paragraph>

        <Paragraph>
          The following strategies illustrate five commonly
          discussed approaches to index market analysis.
          Their effectiveness depends on market conditions,
          entry and exit rules, transaction costs and risk
          controls.
        </Paragraph>

        <StrategyCharts />

        <SubHeading>
          Technical Indicators Used to Analyze US30
        </SubHeading>

        <Paragraph>
          Technical indicators can help distinguish between
          different aspects of price behavior, including
          trend direction, momentum, volatility and potential
          reversal conditions.
        </Paragraph>

        <Panel
          title="Technical Analysis Tools for US30"
          icon={<Activity size={22} />}
        >
          <div className="grid gap-2 sm:grid-cols-2">
            {[
              {
                name: "ATR Indicator",
                description:
                  "Understand price ranges and market volatility.",
                href: LINKS.atr,
              },
              {
                name: "MACD Indicator",
                description:
                  "Study trend direction and momentum changes.",
                href: LINKS.macd,
              },
              {
                name: "Fibonacci Levels",
                description:
                  "Explore potential retracement and extension areas.",
                href: LINKS.fibonacci,
              },
              {
                name: "Head and Shoulders Pattern",
                description:
                  "Study possible changes in trend structure.",
                href: LINKS.headAndShoulders,
              },
            ].map((indicator) => (
              <Link
                key={indicator.href}
                href={indicator.href}
                className="group rounded-xl border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-black text-[#102747] sm:text-sm">
                    {indicator.name}
                  </span>

                  <ArrowRight
                    size={15}
                    className="shrink-0 text-[#176ac8]"
                  />
                </div>

                <div className="mt-2 text-[11px] leading-6 text-slate-500">
                  {indicator.description}
                </div>
              </Link>
            ))}
          </div>
        </Panel>

        <SubHeading>
          Which Timeframes Are Used for US30 Trading?
        </SubHeading>

        <DataTable
          headers={["Timeframe", "Common Analytical Use"]}
          rows={[
            [
              "M1 – M5",
              "Very short-term price movement and execution analysis.",
            ],
            [
              "M15 – M30",
              "Intraday market structure and opening ranges.",
            ],
            [
              "H1 – H4",
              "Broader trends and intermediate pullbacks.",
            ],
            [
              "D1 – W1",
              "Longer-term trends and major reference levels.",
            ],
          ]}
        />

        <Paragraph>
          Shorter timeframes display more frequent price
          fluctuations and may increase the relative
          significance of spreads and transaction costs for
          trading methods involving frequent orders.
        </Paragraph>

        <Note
          title="No Trading Strategy Guarantees Profits"
          tone="amber"
        >
          Technical analysis can support structured market
          observation, but it cannot eliminate uncertainty.
          Evaluating a strategy requires appropriately
          designed testing, realistic execution assumptions
          and consideration of changing market conditions.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="trading-costs"
        eyebrow="Spreads and Fees"
        title="How Much Does It Cost to Trade US30?"
      >
        <Paragraph>
          US30 trading costs depend on more than the
          advertised spread. Depending on the product and
          provider, total costs may include commissions,
          financing charges, rollover expenses and unfavorable
          execution differences.
        </Paragraph>

        <SubHeading>
          What Is the US30 Spread?
        </SubHeading>

        <Paragraph>
          The spread is the difference between the bid price
          and the ask price. Its monetary impact depends on
          the position's point value.
        </Paragraph>

        <SpreadExample />

        <Paragraph>
          Spreads can vary during market openings, major news
          releases and periods of reduced liquidity. Read
          our{" "}
          <InternalLink href={LINKS.spread}>
            fixed vs variable spreads comparison
          </InternalLink>{" "}
          for additional information about these pricing
          arrangements.
        </Paragraph>

        <SubHeading>
          Other Dow Jones Trading Costs
        </SubHeading>

        <DataTable
          headers={["Cost or Adjustment", "Explanation"]}
          rows={[
            [
              "Commission",
              "A separate transaction fee that may apply to opening or closing positions.",
            ],
            [
              "Overnight Financing",
              "Charges or credits applied to positions held beyond specified times.",
            ],
            [
              "Slippage",
              "The difference between anticipated and actual execution prices.",
            ],
            [
              "Currency Conversion",
              "Potential charges when converting between the instrument and account currencies.",
            ],
            [
              "Contract Rollover",
              "Potential costs or adjustments when moving between expiring contracts.",
            ],
            [
              "Dividend Adjustments",
              "Contract-specific credits or debits associated with constituent dividend events.",
            ],
          ]}
        />

        <SubHeading>
          How Do Dividend Adjustments Work on US30 CFDs?
        </SubHeading>

        <Paragraph>
          When a Dow constituent trades ex-dividend, its
          share price may reflect the dividend distribution,
          which can influence the index level.
        </Paragraph>

        <Paragraph>
          Some cash index CFD providers make corresponding
          adjustments to open positions. Depending on the
          position direction and provider methodology, an
          adjustment may result in either a credit or a debit.
        </Paragraph>

        <Paragraph>
          These adjustments differ from receiving dividends
          as a direct shareholder. Their amount, timing and
          eligibility are governed by the contract terms.
        </Paragraph>

        <TotalCostExample />

        <Note
          title="Avoid Counting the Spread Twice"
          tone="blue"
        >
          When profit and loss are calculated using actual
          executed bid and ask prices, spread and slippage
          effects may already be included in the price
          difference. Do not deduct these effects a second
          time when calculating net results.
        </Note>

        <Paragraph>
          For more information about overnight positions,
          see our{" "}
          <InternalLink href={LINKS.swap}>
            swap and overnight financing guide
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="indices-comparison"
        eyebrow="Comparing US Equity Indices"
        title="US30 vs NAS100 vs US500: What Is the Difference?"
      >
        <Paragraph>
          The Dow Jones, Nasdaq-100 and S&P 500 are widely
          followed US equity indices, but their constituent
          selection and weighting methodologies create
          different market exposures.
        </Paragraph>

        <IndexComparison />

        <SubHeading>
          Dow Jones vs Nasdaq-100
        </SubHeading>

        <Paragraph>
          The Dow Jones contains 30 companies and uses share
          prices to determine their relative weights. The
          Nasdaq-100 contains 100 major non-financial
          companies listed on Nasdaq and uses a modified
          market-capitalization methodology.
        </Paragraph>

        <Paragraph>
          The Nasdaq-100 has considerable exposure to
          technology and growth-oriented businesses. The Dow
          also includes influential financial, industrial and
          consumer-focused companies.
        </Paragraph>

        <SubHeading>
          Dow Jones vs S&P 500
        </SubHeading>

        <Paragraph>
          The S&P 500 provides broader exposure to large-cap
          US equities through approximately 500 companies.
          It uses float-adjusted market capitalization rather
          than the Dow's price-weighted structure.
        </Paragraph>

        <SubHeading>
          Is US30 More Volatile Than NAS100?
        </SubHeading>

        <Paragraph>
          Absolute point movements do not provide a reliable
          direct comparison between indices trading at
          different price levels.
        </Paragraph>

        <Paragraph>
          A 300-point move on an index priced at 50,000
          represents a 0.6% movement, whereas the same
          300-point movement on an index priced at 20,000
          represents a 1.5% change.
        </Paragraph>

        <Panel
          title="Comparing a 300-Point Movement"
          icon={<Scale size={22} />}
          footnote="Hypothetical index levels, not current market prices."
        >
          <div className="grid grid-cols-2 gap-2">
            <StatCard
              label="Index at 50,000"
              value="0.60%"
              description="300-point movement"
              color="blue"
            />

            <StatCard
              label="Index at 20,000"
              value="1.50%"
              description="300-point movement"
              color="gold"
            />
          </div>
        </Panel>

        <Paragraph>
          Percentage changes, historical volatility measures,
          monetary point values and equivalent position
          exposure provide a more meaningful comparison than
          raw point movements alone.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 14
      ===================================================== */}

      <ArticleSection
        id="risk-management"
        eyebrow="Managing Trading Exposure"
        title="US30 Risk Management and Common Trading Mistakes"
      >
        <Paragraph>
          US30 positions can experience rapid changes in
          value, particularly during major economic
          announcements, corporate earnings releases and
          periods of market uncertainty.
        </Paragraph>

        <Paragraph>
          Leveraged trading introduces additional financial
          risks because even relatively modest index
          movements can represent significant gains or losses
          compared with the funds held in an account.
        </Paragraph>

        <SubHeading>
          Calculating Position Size Using a Defined Risk Amount
        </SubHeading>

        <Paragraph>
          A commonly used position sizing calculation relates
          a defined monetary risk amount to the assumed
          stop-loss distance and the monetary value of each
          full index point per lot.
        </Paragraph>

        <PositionSizingExample />

        <Paragraph>
          The calculated position size may not be available
          if it falls below the instrument's minimum volume
          or does not match its permitted volume increments.
        </Paragraph>

        <Paragraph>
          The calculation also does not establish a guaranteed
          maximum loss, since financing, commissions, gaps
          and slippage may affect the actual outcome.
        </Paragraph>

        <SubHeading>
          Understanding Reward-to-Risk Ratios
        </SubHeading>

        <Paragraph>
          A reward-to-risk ratio compares the potential
          monetary reward at a hypothetical target with
          the theoretical monetary loss at a defined stop
          level.
        </Paragraph>

        <RiskRewardExample />

        <Paragraph>
          A 2:1 reward-to-risk ratio does not mean the
          position is more likely to succeed. The ratio
          describes the relative size of the specified
          outcomes, not their probability.
        </Paragraph>

        <SubHeading>
          Common Mistakes When Trading US30
        </SubHeading>

        <div className="my-5 grid gap-2 sm:grid-cols-2">
          {[
            {
              title: "Ignoring Contract Specifications",
              description:
                "Assuming all brokers use identical point values and contract multipliers.",
            },
            {
              title: "Confusing Margin with Risk",
              description:
                "Treating the required margin as the maximum possible loss.",
            },
            {
              title: "Ignoring Economic Announcements",
              description:
                "Overlooking periods of elevated volatility and execution uncertainty.",
            },
            {
              title: "Focusing Only on Points",
              description:
                "Ignoring monetary point values and total financial exposure.",
            },
            {
              title: "Underestimating Market Gaps",
              description:
                "Assuming stop orders will always execute at the specified price.",
            },
            {
              title: "Overlapping Index Exposure",
              description:
                "Opening multiple correlated index positions without assessing aggregate exposure.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-red-100 bg-[#fffafa] p-3 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <AlertTriangle
                  size={17}
                  className="shrink-0 text-red-500"
                />

                <span className="text-xs font-black text-[#102747] sm:text-sm">
                  {item.title}
                </span>
              </div>

              <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-xs">
                {item.description}
              </div>
            </div>
          ))}
        </div>

        <Paragraph>
          Understanding{" "}
          <InternalLink href={LINKS.gaps}>
            price gaps
          </InternalLink>{" "}
          and{" "}
          <InternalLink href={LINKS.slippage}>
            trading slippage
          </InternalLink>{" "}
          is particularly important when assessing possible
          execution differences during volatile market
          conditions and market reopenings.
        </Paragraph>

        <CalculatorLinks />

        <Note
          title="A Stop-Loss Order Does Not Guarantee Its Execution Price"
          tone="amber"
        >
          A stop-loss order may be executed at a different
          price from the specified level because of gaps,
          market volatility or changes in available liquidity.
          Execution arrangements and any additional protections
          depend on the contract, order type and provider.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 15
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="US30 Trading FAQs"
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

        <SourcesPanel />

        <div className="my-6 rounded-xl border border-[#dce5ed] bg-[#f4f7fa] p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <CheckCircle2
              size={22}
              className="text-[#176ac8]"
            />

            <h3 className="!m-0 text-base font-black text-[#102747]">
              Final Thoughts
            </h3>
          </div>

          <div className="mt-3 text-sm leading-8 text-slate-700">
            The Dow Jones Industrial Average provides a
            widely followed benchmark for the performance of
            prominent US companies. Trading US30 requires
            an understanding of the underlying instrument,
            contract specifications, point values, trading
            costs and financial exposure.

            Economic announcements, corporate earnings
            and US market sessions can influence index
            movements, while technical analysis offers
            different frameworks for studying price behavior.
            Neither technical nor fundamental analysis can
            guarantee trading outcomes.
          </div>
        </div>

        <Note
          title="Risk Warning"
          tone="amber"
        >
          Broker Alarab provides educational information
          and broker comparisons, not personalized investment
          recommendations. All prices, calculations and
          trading charts in this article are hypothetical and
          do not represent actual trading results or live
          broker quotations.

          Contract specifications, trading costs, leverage
          and margin requirements vary by broker, account,
          legal entity and jurisdiction. Leveraged trading,
          including CFDs and futures, involves substantial
          risk and may result in the loss of your capital.
          Losses may exceed the initial deposit where applicable
          protections are not available.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}