import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Layers3,
  PieChart,
  BarChart3,
  TrendingUp,
  TrendingDown,
  Wallet,
  Calculator,
  Scale,
  Clock3,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Globe2,
  BookOpen,
  Search,
  Target,
  Landmark,
  ArrowDown,
  Activity,
  ListChecks,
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

export const dynamic = "force-dynamic";

/* =========================================================
   ARTICLE CONFIGURATION
========================================================= */

const SLUG = "how-to-trade-etfs";

const CATEGORY = "Trading Guides";

const CATEGORY_HREF =
  "/en/articles/category/forex-trading-guides-by-country";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "How to Trade ETFs",

  shortTitle: "How to Trade ETFs",

  seoTitle: "How to Trade ETFs: A Complete Guide",

  description:
    "Learn how to trade ETFs, compare real ETFs with CFDs, understand trading fees, explore popular funds, and calculate potential returns and risks with practical examples.",

  subcategory: "Trading Guides",

  articleType: "ETF Trading Guide",

  author: "Broker Alarab Editorial Team",

  published: "2026-12-31",

  modified: "2026-12-31",

  heroAlt:
    "ETF trading and investment in global stock market indices, equities and exchange-traded funds",

  heroCaption:
    "Exchange-traded funds provide exposure to different assets, sectors and financial markets through a single exchange-listed investment product.",
};

const SOURCES = [
  {
    title:
      "U.S. Securities and Exchange Commission – Exchange-Traded Funds Investor Bulletin",

    url: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-24",
  },
  {
    title:
      "BlackRock – How ETFs Trade",

    url: "https://www.blackrock.com/ca/investors/en/learning-centre/etf-education/how-etfs-trade",
  },
];

const LINKS = {
  exness: "/en/brokers/exness",

  brokers: "/en/brokers",

  compare: "/en/compare",

  indicesBrokers: "/en/best-brokers/indices",

  risk: "/en/articles/forex-risk-money-management",

  technical: "/en/articles/what-is-technical-analysis",

  fundamental: "/en/articles/what-is-fundamental-analysis",

  stocksCFDs: "/en/articles/stocks-vs-cfds",

  sp500: "/en/articles/sp500-trading-guide",

  nasdaq: "/en/articles/nasdaq-100-trading-guide",

  us30: "/en/articles/how-to-trade-us30",

  leverage: "/en/articles/high-leverage-trading-risks",

  spread: "/en/articles/fixed-vs-variable-spread",

  swap: "/en/articles/forex-swap-fees-calculation",

  commission: "/en/articles/trading-commissions",

  slippage: "/en/articles/forex-slippage",

  islamic: "/en/articles/islamic-trading-accounts",

  licenses: "/en/articles/how-to-verify-forex-broker-license",

  marketHours: "/en/tools/market-hours",

  riskCalculator: "/en/tools/risk-calculator",

  education: "/en/learn-trading",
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
    "ETF Trading",
    "Exchange-Traded Funds",
    "ETF Investing",
    "Index Funds",
    "Stock Market",
    "ETF CFDs",
    "Investment Funds",
  ],

  keywords: [
    "how to trade ETFs",
    "ETF trading for beginners",
    "what are ETFs",
    "how to buy ETFs",
    "how do ETFs work",
    "ETF trading guide",
    "ETF investing",
    "ETF vs CFD",
    "ETF vs stocks",
    "ETF vs index funds",
    "ETF trading strategies",
    "ETF trading fees",
    "ETF trading hours",
    "ETF expense ratio",
    "ETF liquidity",
    "ETF tracking error",
    "leveraged ETFs",
    "inverse ETFs",
    "Islamic ETFs",
    "Shariah compliant ETFs",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Exchange-Traded Funds",
    },
    {
      "@type": "Thing",
      name: "Index Funds",
    },
    {
      "@type": "Thing",
      name: "Stock Market Trading",
    },
    {
      "@type": "Thing",
      name: "Portfolio Diversification",
    },
    {
      "@type": "Thing",
      name: "Contracts for Difference",
    },
    {
      "@type": "Thing",
      name: "Risk Management",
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
    id: "what-are-etfs",
    label: "What Are ETFs?",
  },
  {
    id: "how-etfs-work",
    label: "How Do ETFs Work?",
  },
  {
    id: "etf-types",
    label: "Types of ETFs",
  },
  {
    id: "popular-etfs",
    label: "Popular ETFs and Their Symbols",
  },
  {
    id: "etf-comparison",
    label: "ETFs vs Stocks and Index Funds",
  },
  {
    id: "etf-vs-cfd",
    label: "Real ETFs vs ETF CFDs",
  },
  {
    id: "how-to-trade",
    label: "How to Trade ETFs Step by Step",
  },
  {
    id: "choose-etf",
    label: "How to Evaluate an ETF",
  },
  {
    id: "trading-hours",
    label: "ETF Trading Hours",
  },
  {
    id: "etf-costs",
    label: "ETF Trading Fees and Costs",
  },
  {
    id: "profit-loss",
    label: "Calculating Profits and Losses",
  },
  {
    id: "dividends",
    label: "Do ETFs Pay Dividends?",
  },
  {
    id: "trading-strategies",
    label: "ETF Trading Strategies",
  },
  {
    id: "leveraged-etfs",
    label: "Leveraged and Inverse ETFs",
  },
  {
    id: "islamic-etfs",
    label: "Islamic and Shariah-Compliant ETFs",
  },
  {
    id: "advantages-risks",
    label: "Advantages and Risks",
  },
  {
    id: "common-mistakes",
    label: "Common ETF Trading Mistakes",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
];

/* =========================================================
   FEATURED BROKER
========================================================= */

type FeaturedBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  real_account_url: string | null;
};

async function getFeaturedBroker(): Promise<FeaturedBroker | null> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select("slug,name,name_en,logo,real_account_url")
      .eq("slug", "exness")
      .eq("publication_status", "published")
      .eq("is_full_review", true)
      .maybeSingle();

    if (error) {
      console.error(
        "[ETF Featured Broker EN]",
        error.message
      );

      return null;
    }

    return data as FeaturedBroker | null;
  } catch (error) {
    console.error(
      "[ETF Featured Broker EN]",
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
   REUSABLE ARTICLE COMPONENTS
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
      className="font-semibold !text-[#176ac8] underline-offset-4 hover:underline"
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
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <span className="shrink-0 text-[#e1b95c]">
          {icon}
        </span>

        <div className="text-[14px] font-bold leading-6 text-white sm:text-[17px]">
          {title}
        </div>
      </div>

      <div className="p-2.5 sm:p-5">
        {children}
      </div>

      {footnote && (
        <div className="border-t border-[#dce5ed] px-3.5 py-3 text-[11px] leading-6 text-slate-500 sm:px-5 sm:text-[12px]">
          {footnote}
        </div>
      )}
    </div>
  );
}

function DataTable({
  headers,
  rows,
  minWidth = 460,
}: {
  headers: string[];
  rows: ReactNode[][];
  minWidth?: number;
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table
        dir="ltr"
        style={{ minWidth }}
        className="!m-0 w-full border-collapse text-[12px] leading-6 sm:text-[14px]"
      >
        <thead>
          <tr className="bg-[#e8eef6]">
            {headers.map((header, index) => (
              <th
                key={`${header}-${index}`}
                scope="col"
                className={`border-b border-slate-200 px-3 py-3.5 font-bold text-[#102747] sm:px-5 sm:py-4 ${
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
                  : "bg-[#f8fafc]"
              }
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={`${rowIndex}-${cellIndex}`}
                  className={`border-b border-slate-200 px-3 py-3.5 align-middle text-slate-700 sm:px-5 sm:py-4 ${
                    cellIndex === 0
                      ? "text-left font-semibold text-[#102747]"
                      : "text-center"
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

function NumberValue({
  children,
  color = "navy",
}: {
  children: ReactNode;
  color?: "navy" | "green" | "red" | "blue";
}) {
  const colors = {
    navy: "text-[#102747]",
    green: "text-emerald-700",
    red: "text-red-600",
    blue: "text-[#176ac8]",
  };

  return (
    <span
      dir="ltr"
      className={`inline-block whitespace-nowrap font-bold tabular-nums ${colors[color]}`}
    >
      {children}
    </span>
  );
}

function BulletList({
  items,
}: {
  items: ReactNode[];
}) {
  return (
    <ul className="my-4 !list-none space-y-2.5 !p-0">
      {items.map((item, index) => (
        <li
          key={index}
          className="flex items-start gap-2.5 text-[14px] leading-7 text-slate-700 sm:text-[15px]"
        >
          <CheckCircle2
            size={16}
            className="mt-1.5 shrink-0 text-[#176ac8]"
          />

          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* =========================================================
   ETF QUICK OVERVIEW
========================================================= */

function ETFQuickOverview() {
  const items = [
    {
      icon: <Layers3 size={21} />,
      title: "One Security",
      description:
        "Access a portfolio of assets through a single exchange-listed product.",
    },
    {
      icon: <BarChart3 size={21} />,
      title: "Exchange Trading",
      description:
        "Buy and sell fund shares during available trading sessions.",
    },
    {
      icon: <PieChart size={21} />,
      title: "Market Exposure",
      description:
        "Gain exposure to indices, sectors, bonds or other asset classes.",
    },
    {
      icon: <Wallet size={21} />,
      title: "Trading Costs",
      description:
        "Account for management expenses, spreads and brokerage fees.",
    },
  ];

  return (
    <div className="my-5 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.title}
          className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
        >
          <div className="mx-auto mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf2fc] text-[#176ac8]">
            {item.icon}
          </div>

          <div className="text-[13px] font-bold text-[#102747] sm:text-[15px]">
            {item.title}
          </div>

          <div className="mt-1.5 text-[11px] leading-6 text-slate-500 sm:text-[13px]">
            {item.description}
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   ETF MECHANISM
========================================================= */

function ETFMechanism() {
  const assets = [
    {
      name: "Technology",
      weight: 35,
      color: "bg-[#176ac8]",
    },
    {
      name: "Financials",
      weight: 25,
      color: "bg-[#2d9eae]",
    },
    {
      name: "Healthcare",
      weight: 20,
      color: "bg-[#d4ae53]",
    },
    {
      name: "Other Sectors",
      weight: 20,
      color: "bg-[#8294ad]",
    },
  ];

  return (
    <Panel
      title="How an ETF Combines Multiple Assets"
      icon={<Layers3 size={22} />}
      footnote="Hypothetical portfolio allocation for educational purposes. This does not represent the holdings of an existing fund."
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {assets.map((asset) => (
          <div
            key={asset.name}
            className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
          >
            <div
              className={`mx-auto mb-2 h-2 w-10 rounded-full ${asset.color}`}
            />

            <div className="text-xs font-semibold text-slate-600 sm:text-sm">
              {asset.name}
            </div>

            <div className="mt-2 text-[21px] font-bold text-[#102747] sm:text-2xl">
              {asset.weight}%
            </div>
          </div>
        ))}
      </div>

      <div className="my-3 flex justify-center text-slate-400">
        <ArrowDown size={24} />
      </div>

      <div className="mx-auto max-w-[620px] rounded-xl border border-blue-100 bg-white p-4 sm:p-6">
        <div className="mb-3 text-center">
          <div className="text-xl font-bold text-[#102747]">
            Exchange-Traded Fund
          </div>

          <div className="mt-1 text-sm text-slate-500">
            A single investment portfolio
          </div>
        </div>

        <div className="flex h-9 overflow-hidden rounded-lg">
          {assets.map((asset) => (
            <div
              key={asset.name}
              style={{
                width: `${asset.weight}%`,
              }}
              className={`flex items-center justify-center text-[11px] font-bold text-white ${asset.color}`}
            >
              {asset.weight}%
            </div>
          ))}
        </div>
      </div>

      <div className="my-3 flex justify-center text-slate-400">
        <ArrowDown size={24} />
      </div>

      <div className="mx-auto max-w-[360px] rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
        <div className="font-bold text-emerald-800">
          ETF Shareholder
        </div>

        <div className="mt-1.5 text-xs leading-6 text-emerald-700">
          Owns shares in the fund and receives
          indirect exposure to its underlying assets.
        </div>
      </div>
    </Panel>
  );
}

function NAVExample() {
  return (
    <Panel
      title="ETF Net Asset Value: A Practical Example"
      icon={<Calculator size={22} />}
      footnote="All figures are hypothetical and intended to explain how NAV is calculated."
    >
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {[
          ["Total Assets", "$10,200,000"],
          ["Liabilities", "$200,000"],
          ["Shares Outstanding", "100,000"],
          ["NAV per Share", "$100"],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
          >
            <div className="text-[16px] font-bold text-[#102747] sm:text-xl">
              {value}
            </div>

            <div className="mt-2 text-[11px] leading-5 text-slate-500 sm:text-xs">
              {label}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-center">
          <div className="text-sm font-bold text-emerald-800">
            Trading at a Premium
          </div>

          <div className="mt-2 text-xl font-bold text-emerald-700">
            $102
          </div>

          <div className="mt-1 text-xs text-emerald-700">
            2% above NAV
          </div>
        </div>

        <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-center">
          <div className="text-sm font-bold text-[#176ac8]">
            Trading at a Discount
          </div>

          <div className="mt-2 text-xl font-bold text-[#176ac8]">
            $98
          </div>

          <div className="mt-1 text-xs text-blue-700">
            2% below NAV
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   ETF TYPES
========================================================= */

function ETFTypes() {
  const types = [
    {
      icon: <BarChart3 size={22} />,
      title: "Equity ETFs",
      description:
        "Provide exposure to stock indices, equity portfolios or individual market segments.",
    },
    {
      icon: <Landmark size={22} />,
      title: "Bond ETFs",
      description:
        "Invest in government, corporate or other fixed-income securities.",
    },
    {
      icon: <Layers3 size={22} />,
      title: "Commodity ETPs",
      description:
        "Provide commodity exposure through physical holdings, derivatives or other structures.",
    },
    {
      icon: <Globe2 size={22} />,
      title: "Regional ETFs",
      description:
        "Focus on specific countries, regions or emerging markets.",
    },
    {
      icon: <Target size={22} />,
      title: "Sector ETFs",
      description:
        "Target industries such as technology, healthcare, energy or financial services.",
    },
    {
      icon: <Activity size={22} />,
      title: "Active ETFs",
      description:
        "Use an active investment strategy rather than exclusively tracking an index.",
    },
    {
      icon: <TrendingUp size={22} />,
      title: "Leveraged ETFs",
      description:
        "Target a multiple of an asset or benchmark's daily performance.",
    },
    {
      icon: <TrendingDown size={22} />,
      title: "Inverse ETFs",
      description:
        "Generally target the opposite daily performance of a selected benchmark.",
    },
  ];

  return (
    <Panel
      title="Main Types of Exchange-Traded Funds"
      icon={<PieChart size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
        {types.map((type) => (
          <div
            key={type.title}
            className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#eaf2fc] text-[#176ac8]">
              {type.icon}
            </div>

            <div className="text-[13px] font-bold leading-6 text-[#102747] sm:text-sm">
              {type.title}
            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
              {type.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   POPULAR ETFs
========================================================= */

const POPULAR_ETFS = [
  {
    symbol: "SPY",
    name: "SPDR S&P 500 ETF Trust",
    market: "S&P 500",
    type: "US Equities",
  },
  {
    symbol: "VOO",
    name: "Vanguard S&P 500 ETF",
    market: "S&P 500",
    type: "US Equities",
  },
  {
    symbol: "IVV",
    name: "iShares Core S&P 500 ETF",
    market: "S&P 500",
    type: "US Equities",
  },
  {
    symbol: "QQQ",
    name: "Invesco QQQ",
    market: "Nasdaq-100",
    type: "US Equities",
  },
  {
    symbol: "VTI",
    name: "Vanguard Total Stock Market ETF",
    market: "Broad US Stock Market",
    type: "US Equities",
  },
  {
    symbol: "GLD",
    name: "SPDR Gold Shares",
    market: "Gold",
    type: "Gold ETP",
  },
];

function PopularETFsTable() {
  return (
    <Panel
      title="Popular ETFs and Exchange-Traded Products"
      icon={<Globe2 size={22} />}
      footnote="These are educational examples, not rankings or investment recommendations. Product structures, expenses and availability differ by jurisdiction and broker."
    >
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {POPULAR_ETFS.map((fund) => (
          <div
            key={fund.symbol}
            className="flex min-w-0 items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-[#eaf2fc]">
              <span className="text-xs font-bold text-[#176ac8] sm:text-sm">
                {fund.symbol}
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-bold leading-5 text-[#102747] sm:text-sm">
                {fund.name}
              </div>

              <div className="mt-1 text-[11px] text-slate-500 sm:text-xs">
                {fund.type}
              </div>

              <div className="mt-2 inline-block rounded-md bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-700 sm:text-xs">
                {fund.market}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   INVESTMENT COMPARISON
========================================================= */

function InvestmentComparison() {
  return (
    <Panel
      title="ETFs Compared with Other Financial Instruments"
      icon={<Scale size={22} />}
    >
      <DataTable
        minWidth={530}
        headers={[
          "Instrument",
          "Market Exposure",
          "Trading",
          "Diversification",
        ]}
        rows={[
          [
            "ETF",
            "Portfolio or strategy",
            "Exchange trading sessions",
            "Depends on holdings",
          ],
          [
            "Individual Stock",
            "Single company",
            "Exchange trading sessions",
            "Company-specific exposure",
          ],
          [
            "Market Index",
            "Statistical market benchmark",
            "Not directly purchasable",
            "Depends on constituents",
          ],
          [
            "Traditional Mutual Fund",
            "Investment portfolio",
            "Typically priced at daily NAV",
            "Depends on holdings",
          ],
          [
            "CFD",
            "Reference asset price movements",
            "Broker trading conditions",
            "Depends on underlying asset",
          ],
        ]}
      />
    </Panel>
  );
}

function ETFCFDComparison() {
  return (
    <Panel
      title="Real ETF Ownership vs ETF CFD Trading"
      icon={<Scale size={22} />}
    >
      <div className="mb-3 grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-center sm:p-4">
          <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-white text-emerald-700">
            <PieChart size={22} />
          </div>

          <div className="text-sm font-bold text-emerald-800 sm:text-base">
            Real ETFs
          </div>

          <div className="mt-1 text-[11px] leading-6 text-emerald-700 sm:text-xs">
            Ownership of fund shares
          </div>
        </div>

        <div className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-center sm:p-4">
          <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#176ac8]">
            <Activity size={22} />
          </div>

          <div className="text-sm font-bold text-[#102747] sm:text-base">
            ETF CFDs
          </div>

          <div className="mt-1 text-[11px] leading-6 text-blue-700 sm:text-xs">
            Price exposure without ownership
          </div>
        </div>
      </div>

      <DataTable
        minWidth={510}
        headers={[
          "Feature",
          "Real ETF",
          "ETF CFD",
        ]}
        rows={[
          [
            "Ownership",
            "Ownership of fund shares",
            "No ownership of underlying shares",
          ],
          [
            "Leverage",
            "None when fully cash-funded",
            "Depends on contract conditions",
          ],
          [
            "Distributions",
            "According to fund policy",
            "Contractual cash adjustments may apply",
          ],
          [
            "Management Expenses",
            "Reflected in fund value",
            "May be reflected in reference price",
          ],
          [
            "Overnight Financing",
            "None for ordinary cash holdings",
            "May apply to open positions",
          ],
          [
            "Short Selling",
            "Usually requires share borrowing",
            "May be directly available",
          ],
          [
            "Margin Liquidation",
            "Not applicable to cash-funded holdings",
            "Possible under margin rules",
          ],
          [
            "Typical Use",
            "Investing or exchange trading",
            "Price speculation",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   FEATURED BROKER CARD
========================================================= */

function FeaturedBrokerCard({
  broker,
}: {
  broker: FeaturedBroker | null;
}) {
  if (!broker) return null;

  const accountUrl = getSafeExternalUrl(
    broker.real_account_url
  );

  const name =
    broker.name_en || broker.name || "Exness";

  return (
    <aside
      dir="ltr"
      aria-label="Explore Exness index CFD trading"
      className="my-6 overflow-hidden rounded-2xl border border-[#29415e] bg-gradient-to-r from-[#1a466f] via-[#112c49] to-[#0c1d30] shadow-sm sm:my-8"
    >
      <div className="h-[2px] bg-gradient-to-r from-[#e6b94d] via-[#f6dd91] to-[#a27a31]" />

      <div className="grid grid-cols-[82px_minmax(0,1fr)] items-center gap-x-3 gap-y-3 p-3.5 md:grid-cols-[135px_minmax(0,1fr)_180px] md:gap-4 md:p-4 lg:grid-cols-[155px_minmax(0,1fr)_270px] lg:p-5">
        <Link
          href={LINKS.exness}
          className="flex h-[66px] min-w-0 items-center justify-center overflow-hidden rounded-xl bg-white px-2 !no-underline md:h-[82px] md:px-3 lg:h-[90px]"
        >
          {broker.logo ? (
            <img
              src={broker.logo}
              alt={`${name} logo`}
              loading="lazy"
              decoding="async"
              className="!m-0 !block !h-[48px] !w-[72px] !max-w-full !rounded-none object-contain md:!h-[68px] md:!w-[118px] lg:!h-[74px] lg:!w-[138px]"
            />
          ) : (
            <span className="text-sm font-bold text-[#102747] md:text-xl">
              {name}
            </span>
          )}
        </Link>

        <div className="min-w-0">
          <div className="text-[10px] font-bold text-[#efd487] md:text-[12px]">
            Explore the Broker
          </div>

          <div className="mt-0.5 text-[19px] font-bold leading-7 text-white md:text-[23px] lg:text-[25px]">
            {name}
          </div>

          <div className="mt-1 text-[11px] leading-5 text-blue-100 md:text-[12px] md:leading-6 lg:text-[13px]">
            Explore Exness trading accounts,
            supported platforms and index CFD
            trading conditions.
          </div>
        </div>

        <div className="col-span-2 grid grid-cols-2 gap-2 md:col-span-1 md:gap-2 lg:gap-2.5">
          <Link
            href={LINKS.exness}
            className={`flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-2 !text-[11px] font-bold !text-white !no-underline transition hover:bg-white/10 md:!text-xs ${
              accountUrl ? "" : "col-span-2"
            }`}
          >
            Broker Review

            <ArrowUpRight size={13} />
          </Link>

          {accountUrl && (
            <a
              href={accountUrl}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#f3d77a] to-[#e8b83e] px-2 !text-[11px] font-bold !text-[#102747] !no-underline transition hover:brightness-105 md:!text-xs"
            >
              Open Account

              <ArrowRight size={13} />
            </a>
          )}
        </div>
      </div>

      <div className="border-t border-white/10 px-3 py-2 text-center text-[9px] leading-4 text-slate-300 md:px-4 md:text-[10px] md:leading-5">
        Exness offers index CFDs, not direct
        ownership of ETF shares. Broker Alarab
        may receive compensation through referral
        links. CFD trading involves a risk of
        capital loss.
      </div>
    </aside>
  );
}

/* =========================================================
   TRADING STEPS
========================================================= */

function TradingSteps() {
  const steps = [
    {
      title: "Identify the Investment Product",
      description:
        "Determine whether the instrument is a real ETF, an ETF CFD or a direct index derivative.",
      icon: <Layers3 size={20} />,
    },
    {
      title: "Research the Fund",
      description:
        "Review its investment objective, benchmark, holdings, structure and recurring expenses.",
      icon: <Search size={20} />,
    },
    {
      title: "Evaluate the Broker",
      description:
        "Verify licensing, product availability, asset ownership and trading conditions.",
      icon: <ShieldCheck size={20} />,
    },
    {
      title: "Find the Correct Ticker",
      description:
        "Check the exchange, fund share class, trading currency and instrument specifications.",
      icon: <BookOpen size={20} />,
    },
    {
      title: "Calculate Position Size",
      description:
        "Determine the number of shares, total execution cost and potential financial exposure.",
      icon: <Calculator size={20} />,
    },
    {
      title: "Select an Order Type",
      description:
        "Evaluate the bid-ask spread and select an order that matches the execution objective.",
      icon: <Target size={20} />,
    },
    {
      title: "Monitor the Position",
      description:
        "Follow changes in fund holdings, market conditions, performance and trading costs.",
      icon: <Activity size={20} />,
    },
    {
      title: "Define an Exit Plan",
      description:
        "Establish conditions for exiting or rebalancing based on the original investment objective.",
      icon: <ListChecks size={20} />,
    },
  ];

  return (
    <Panel
      title="How to Place an ETF Trade"
      icon={<ListChecks size={22} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf2fc] text-[#176ac8]">
              {step.icon}
            </div>

            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-bold text-[#102747] sm:text-[15px]">
                {index + 1}. {step.title}
              </div>

              <div className="mt-1.5 text-[12px] leading-6 text-slate-600 sm:text-sm">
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
   ORDER TYPES
========================================================= */

function OrderTypes() {
  return (
    <Panel
      title="Market Orders vs Limit Orders"
      icon={<Target size={22} />}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="font-bold text-[#102747]">
            Market Order
          </div>

          <div className="mt-1 text-xs font-semibold text-[#176ac8]">
            Prioritises execution
          </div>

          <div className="mt-3 text-[13px] leading-7 text-slate-600">
            Executes at available market prices.
            The final execution price may differ
            from the displayed quote, especially
            during volatile or illiquid conditions.
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="font-bold text-[#102747]">
            Limit Order
          </div>

          <div className="mt-1 text-xs font-semibold text-[#176ac8]">
            Prioritises price control
          </div>

          <div className="mt-3 text-[13px] leading-7 text-slate-600">
            Sets a maximum purchase price or
            minimum selling price. The specified
            price is protected, but execution
            is not guaranteed.
          </div>
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-blue-100 bg-blue-50 p-3.5 text-center sm:p-4">
        <div className="text-sm font-bold text-[#102747]">
          Example: ETF Buy Limit
        </div>

        <div className="mt-2 text-xl font-bold text-[#176ac8]">
          $100.00
        </div>

        <div className="mt-1 text-xs leading-6 text-slate-600">
          The order cannot execute above the
          specified limit price. It may remain
          unfilled if the market does not reach it.
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   ETF SELECTION CHECKLIST
========================================================= */

function ETFSelectionChecklist() {
  return (
    <Panel
      title="Key Metrics to Compare Before Trading an ETF"
      icon={<Search size={22} />}
    >
      <DataTable
        minWidth={430}
        headers={[
          "Metric",
          "What It Tells You",
        ]}
        rows={[
          [
            "Benchmark",
            "The market or investment strategy the fund targets",
          ],
          [
            "Fund Holdings",
            "Underlying assets, sector allocations and concentration",
          ],
          [
            "Expense Ratio",
            "Recurring annual operating expenses",
          ],
          [
            "Liquidity",
            "Trading depth, spreads and underlying asset liquidity",
          ],
          [
            "Assets Under Management",
            "The total value of assets managed by the fund",
          ],
          [
            "Tracking Difference",
            "The return difference between the ETF and its benchmark",
          ],
          [
            "Tracking Error",
            "The variability of periodic return differences",
          ],
          [
            "Distribution Policy",
            "Whether income is distributed or accumulated",
          ],
          [
            "Fund Domicile",
            "Legal jurisdiction and regulatory structure",
          ],
          [
            "Currency Exposure",
            "Trading currency, underlying exposure and hedging",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   ETF TRADING HOURS
========================================================= */

function NextDayTime({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div>
      <NumberValue>
        {children}
      </NumberValue>

      <div className="text-[10px] font-normal leading-4 text-slate-400">
        Closes next day
      </div>
    </div>
  );
}

function TradingHoursTable() {
  return (
    <Panel
      title="US ETF Regular Trading Hours in Different Time Zones"
      icon={<Clock3 size={22} />}
      footnote="Regular US exchange sessions. Summer and winter refer to US daylight saving and standard time. Holidays, early closes, and regional daylight saving transition dates may affect local times."
    >
      <DataTable
        minWidth={350}
        headers={[
          "Location",
          "US Summer",
          "US Winter",
        ]}
        rows={[
          [
            "New York",
            <NumberValue key="ny1">09:30 – 16:00</NumberValue>,
            <NumberValue key="ny2">09:30 – 16:00</NumberValue>,
          ],
          [
            "London",
            <NumberValue key="uk1">14:30 – 21:00</NumberValue>,
            <NumberValue key="uk2">14:30 – 21:00</NumberValue>,
          ],
          [
            "Dubai",
            <NextDayTime key="ae1">17:30 – 00:00</NextDayTime>,
            <NextDayTime key="ae2">18:30 – 01:00</NextDayTime>,
          ],
          [
            "Riyadh",
            <NumberValue key="sa1">16:30 – 23:00</NumberValue>,
            <NextDayTime key="sa2">17:30 – 00:00</NextDayTime>,
          ],
          [
            "Jakarta",
            <NextDayTime key="id1">20:30 – 03:00</NextDayTime>,
            <NextDayTime key="id2">21:30 – 04:00</NextDayTime>,
          ],
          [
            "Bangkok",
            <NextDayTime key="th1">20:30 – 03:00</NextDayTime>,
            <NextDayTime key="th2">21:30 – 04:00</NextDayTime>,
          ],
          [
            "Kuala Lumpur",
            <NextDayTime key="my1">21:30 – 04:00</NextDayTime>,
            <NextDayTime key="my2">22:30 – 05:00</NextDayTime>,
          ],
          [
            "Singapore",
            <NextDayTime key="sg1">21:30 – 04:00</NextDayTime>,
            <NextDayTime key="sg2">22:30 – 05:00</NextDayTime>,
          ],
          [
            "Manila",
            <NextDayTime key="ph1">21:30 – 04:00</NextDayTime>,
            <NextDayTime key="ph2">22:30 – 05:00</NextDayTime>,
          ],
          [
            "Nairobi",
            <NumberValue key="ke1">16:30 – 23:00</NumberValue>,
            <NextDayTime key="ke2">17:30 – 00:00</NextDayTime>,
          ],
        ]}
      />

      <div className="mt-3 text-center">
        <Link
          href={LINKS.marketHours}
          className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-white px-4 py-2.5 text-xs font-bold !text-[#176ac8] !no-underline hover:bg-blue-50"
        >
          Check Global Market Trading Hours

          <ArrowRight size={14} />
        </Link>
      </div>
    </Panel>
  );
}

/* =========================================================
   ETF TRADING COSTS
========================================================= */

function ETFCostComparison() {
  return (
    <Panel
      title="ETF Ownership Costs vs CFD Trading Costs"
      icon={<Wallet size={22} />}
    >
      <DataTable
        minWidth={500}
        headers={[
          "Cost",
          "Real ETF",
          "ETF CFD",
        ]}
        rows={[
          [
            "Expense Ratio",
            "Reflected in fund assets",
            "May be reflected in reference price",
          ],
          [
            "Bid-Ask Spread",
            "Exchange market spread",
            "Broker pricing",
          ],
          [
            "Trading Commission",
            "Depends on brokerage",
            "Depends on account and contract",
          ],
          [
            "Overnight Financing",
            "Not applicable to ordinary cash holdings",
            "May apply",
          ],
          [
            "Currency Conversion",
            "May apply",
            "May apply",
          ],
          [
            "Taxes",
            "Depends on product and investor residence",
            "Depends on local tax treatment",
          ],
        ]}
      />
    </Panel>
  );
}

function ExpenseRatioExample() {
  const choices = [
    {
      name: "Fund A",
      ratio: "0.05%",
      fee: "$5",
      width: "10%",
      color: "bg-emerald-500",
    },
    {
      name: "Fund B",
      ratio: "0.25%",
      fee: "$25",
      width: "50%",
      color: "bg-[#176ac8]",
    },
    {
      name: "Fund C",
      ratio: "0.50%",
      fee: "$50",
      width: "100%",
      color: "bg-[#d4a947]",
    },
  ];

  return (
    <Panel
      title="Annual Expense Ratio on a $10,000 Investment"
      icon={<Calculator size={22} />}
      footnote="Illustrative annual expenses assuming a constant investment value. Actual operating expenses are reflected in the fund rather than normally charged as a separate annual invoice."
    >
      <div className="space-y-2.5">
        {choices.map((choice) => (
          <div
            key={choice.name}
            className="rounded-xl border border-slate-200 bg-white p-3.5 sm:p-5"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="text-sm font-bold text-[#102747]">
                {choice.name}
              </div>

              <div className="flex items-center gap-3 sm:gap-5">
                <NumberValue color="blue">
                  {choice.ratio}
                </NumberValue>

                <NumberValue>
                  {choice.fee}
                </NumberValue>
              </div>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-slate-100">
              <div
                style={{
                  width: choice.width,
                }}
                className={`h-full rounded-full ${choice.color}`}
              />
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   PROFIT AND LOSS EXAMPLES
========================================================= */

function ProfitLossExample() {
  return (
    <Panel
      title="Example: Buying 10 ETF Shares"
      icon={<Wallet size={22} />}
      footnote="Hypothetical gross outcomes before trading commissions, taxes, currency conversion and any fund distributions."
    >
      <div className="grid grid-cols-3 gap-2">
        {[
          ["Shares", "10"],
          ["Entry Price", "$100"],
          ["Investment", "$1,000"],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-xl border border-slate-200 bg-white p-2.5 text-center sm:p-4"
          >
            <div className="text-[16px] font-bold text-[#102747] sm:text-xl">
              {value}
            </div>

            <div className="mt-1.5 text-[10px] leading-5 text-slate-500 sm:text-xs">
              {label}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 sm:p-5">
          <div className="flex items-center gap-2 font-bold text-emerald-800">
            <TrendingUp size={20} />

            Price Increases
          </div>

          <div className="mt-4 space-y-3 text-[13px] sm:text-sm">
            <div className="flex justify-between">
              <span>Exit Price</span>

              <NumberValue color="green">
                $110
              </NumberValue>
            </div>

            <div className="flex justify-between">
              <span>Position Value</span>

              <NumberValue>
                $1,100
              </NumberValue>
            </div>

            <div className="flex justify-between">
              <span>Price Return</span>

              <NumberValue color="green">
                +10%
              </NumberValue>
            </div>
          </div>

          <div className="mt-4 rounded-lg bg-white/80 p-3 text-center">
            <div className="text-xs text-emerald-700">
              Gross Profit
            </div>

            <div className="mt-1 text-2xl font-bold text-emerald-700">
              +$100
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-red-200 bg-red-50 p-4 sm:p-5">
          <div className="flex items-center gap-2 font-bold text-red-700">
            <TrendingDown size={20} />

            Price Decreases
          </div>

          <div className="mt-4 space-y-3 text-[13px] sm:text-sm">
            <div className="flex justify-between">
              <span>Exit Price</span>

              <NumberValue color="red">
                $90
              </NumberValue>
            </div>

            <div className="flex justify-between">
              <span>Position Value</span>

              <NumberValue>
                $900
              </NumberValue>
            </div>

            <div className="flex justify-between">
              <span>Price Return</span>

              <NumberValue color="red">
                -10%
              </NumberValue>
            </div>
          </div>

          <div className="mt-4 rounded-lg bg-white/80 p-3 text-center">
            <div className="text-xs text-red-600">
              Gross Loss
            </div>

            <div className="mt-1 text-2xl font-bold text-red-600">
              -$100
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

function LeverageExample() {
  return (
    <Panel
      title="The Effect of Leverage on Capital Exposure"
      icon={<Scale size={22} />}
      footnote="Hypothetical comparison of $1,000 market exposure using cash funding or 1:5 leverage. Excludes financing, execution costs and possible margin liquidation."
    >
      <DataTable
        minWidth={440}
        headers={[
          "Metric",
          "Cash ETF",
          "1:5 CFD",
        ]}
        rows={[
          [
            "Market Exposure",
            <NumberValue key="a">$1,000</NumberValue>,
            <NumberValue key="b">$1,000</NumberValue>,
          ],
          [
            "Initial Capital Used",
            <NumberValue key="c">$1,000</NumberValue>,
            <NumberValue key="d">$200</NumberValue>,
          ],
          [
            "5% Price Increase",
            <NumberValue key="e" color="green">+$50</NumberValue>,
            <NumberValue key="f" color="green">+$50</NumberValue>,
          ],
          [
            "5% Price Decrease",
            <NumberValue key="g" color="red">-$50</NumberValue>,
            <NumberValue key="h" color="red">-$50</NumberValue>,
          ],
          [
            "Loss Relative to Initial Capital",
            <NumberValue key="i" color="red">5%</NumberValue>,
            <NumberValue key="j" color="red">25%</NumberValue>,
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   DIVIDEND COMPARISON
========================================================= */

function DividendComparison() {
  return (
    <Panel
      title="Distributing vs Accumulating ETFs"
      icon={<Wallet size={22} />}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <div className="font-bold text-[#102747]">
            Distributing ETF
          </div>

          <div className="mt-1 text-xs font-semibold text-[#176ac8]">
            Cash distributions
          </div>

          <div className="mt-4 rounded-lg bg-blue-50 p-3 font-semibold text-[#102747]">
            Portfolio Income
          </div>

          <div className="my-2 flex justify-center text-slate-400">
            <ArrowDown size={20} />
          </div>

          <div className="rounded-lg bg-emerald-50 p-3 text-sm font-bold text-emerald-700">
            Cash Paid to Shareholders
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <div className="font-bold text-[#102747]">
            Accumulating ETF
          </div>

          <div className="mt-1 text-xs font-semibold text-[#176ac8]">
            Internal reinvestment
          </div>

          <div className="mt-4 rounded-lg bg-blue-50 p-3 font-semibold text-[#102747]">
            Portfolio Income
          </div>

          <div className="my-2 flex justify-center text-slate-400">
            <ArrowDown size={20} />
          </div>

          <div className="rounded-lg bg-[#edf4fc] p-3 text-sm font-bold text-[#176ac8]">
            Income Reinvested in the Fund
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   LEVERAGED ETF EXAMPLE
========================================================= */

function LeveragedETFExample() {
  return (
    <Panel
      title="Why a 2x ETF Does Not Always Double Long-Term Returns"
      icon={<AlertTriangle size={22} />}
      footnote="Hypothetical example of a fund targeting twice the daily benchmark return, before management expenses and tracking differences."
    >
      <DataTable
        minWidth={360}
        headers={[
          "Period",
          "Benchmark",
          "2x ETF",
        ]}
        rows={[
          [
            "Starting Value",
            <NumberValue key="s1">100</NumberValue>,
            <NumberValue key="s2">100</NumberValue>,
          ],
          [
            "Day One",
            <div key="d1a">
              <NumberValue>110</NumberValue>

              <div>
                <NumberValue color="green">
                  +10%
                </NumberValue>
              </div>
            </div>,
            <div key="d1b">
              <NumberValue>120</NumberValue>

              <div>
                <NumberValue color="green">
                  +20%
                </NumberValue>
              </div>
            </div>,
          ],
          [
            "Day Two",
            <div key="d2a">
              <NumberValue>100</NumberValue>

              <div>
                <NumberValue color="red">
                  -9.09%
                </NumberValue>
              </div>
            </div>,
            <div key="d2b">
              <NumberValue>98.18</NumberValue>

              <div>
                <NumberValue color="red">
                  -18.18%
                </NumberValue>
              </div>
            </div>,
          ],
          [
            "Cumulative Return",
            <NumberValue key="r1">0%</NumberValue>,
            <NumberValue key="r2" color="red">
              -1.82%
            </NumberValue>,
          ],
        ]}
      />

      <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-[12px] leading-7 text-amber-900 sm:text-sm">
        The benchmark returns to its starting
        value, but the leveraged ETF records
        a loss because of daily return compounding.
      </div>
    </Panel>
  );
}

/* =========================================================
   ADVANTAGES AND RISKS
========================================================= */

function AdvantagesRisks() {
  const advantages = [
    "Access to multiple assets through one investment product.",
    "Exchange trading during available market sessions.",
    "Exposure to a wide range of markets and strategies.",
    "Transparent benchmark comparisons for many funds.",
    "Potentially low recurring costs for some passive ETFs.",
    "Flexibility for investing, trading and portfolio rebalancing.",
  ];

  const risks = [
    "Capital losses when underlying assets decline.",
    "Concentration in selected companies, sectors or markets.",
    "Wider spreads and weaker liquidity in certain products.",
    "Interest rate and currency exposure.",
    "Differences between fund and benchmark performance.",
    "Additional complexity and losses from leverage or derivatives.",
  ];

  return (
    <Panel
      title="Advantages and Risks of ETF Trading"
      icon={<Scale size={22} />}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-200 bg-white p-4 sm:p-5">
          <div className="mb-4 flex items-center gap-2 font-bold text-emerald-700">
            <CheckCircle2 size={21} />

            Advantages
          </div>

          <div className="space-y-3">
            {advantages.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 text-[13px] leading-7 text-slate-700 sm:text-sm"
              >
                <CheckCircle2
                  size={16}
                  className="mt-1.5 shrink-0 text-emerald-600"
                />

                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-red-200 bg-white p-4 sm:p-5">
          <div className="mb-4 flex items-center gap-2 font-bold text-red-600">
            <AlertTriangle size={21} />

            Risks
          </div>

          <div className="space-y-3">
            {risks.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 text-[13px] leading-7 text-slate-700 sm:text-sm"
              >
                <AlertTriangle
                  size={16}
                  className="mt-1.5 shrink-0 text-red-500"
                />

                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   SOURCES
========================================================= */

function SourcesPanel() {
  return (
    <Panel
      title="Selected Sources and References"
      icon={<Globe2 size={22} />}
    >
      <div className="space-y-2">
        {SOURCES.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3.5 text-[12px] font-semibold leading-6 !text-[#176ac8] !no-underline hover:border-blue-300 sm:text-[14px]"
          >
            <span>{source.title}</span>

            <ExternalLink
              size={14}
              className="shrink-0"
            />
          </a>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQS = [
  {
    question: "What does ETF stand for?",
    answer:
      "ETF stands for Exchange-Traded Fund. It is an investment fund whose shares can be bought and sold on an exchange. ETFs may track a benchmark or follow an actively managed investment strategy.",
  },
  {
    question: "How do beginners start trading ETFs?",
    answer:
      "The process involves understanding the product, identifying a suitable regulated brokerage service, researching fund holdings and expenses, finding the correct ticker, and placing an order with an appropriate position size.",
  },
  {
    question: "How much money do you need to buy an ETF?",
    answer:
      "The minimum amount depends on the ETF share price, broker requirements and trading costs. Some brokers support fractional shares, while others require investors to purchase at least one full share.",
  },
  {
    question: "What is the difference between SPY, VOO and IVV?",
    answer:
      "All three products aim to track the S&P 500 Index. However, they differ in issuer, legal structure, expense ratios, liquidity and certain operational characteristics.",
  },
  {
    question: "Are ETFs safer than individual stocks?",
    answer:
      "A diversified ETF can reduce exposure to the performance of an individual company. However, ETF risk depends on its holdings, concentration, strategy and structure. Sector-specific and leveraged funds may carry substantial risks.",
  },
  {
    question: "Can ETFs be traded using CFDs?",
    answer:
      "Some brokers provide CFDs referencing the prices of selected ETFs. These contracts offer price exposure without ownership of fund shares and may involve leverage, overnight financing and margin requirements.",
  },
  {
    question: "Do ETFs pay dividends?",
    answer:
      "Distributing ETFs may pay portfolio income to shareholders, while accumulating ETFs reinvest income within the fund. Distribution amounts and schedules depend on fund policies and underlying investments.",
  },
  {
    question: "What is the best time of day to trade ETFs?",
    answer:
      "No single time is optimal for every ETF. Liquidity, spreads and execution conditions depend on the exchange, underlying market hours, news events and market volatility. Opening and closing periods can experience greater price fluctuations.",
  },
  {
    question: "Can you lose money investing in ETFs?",
    answer:
      "Yes. ETF values can fall when underlying assets decline or market conditions change. Diversification does not prevent losses, and leveraged or complex products can increase the magnitude of potential losses.",
  },
  {
    question: "Are there Shariah-compliant ETFs?",
    answer:
      "Yes. Certain ETFs follow Shariah-screened investment methodologies. Their suitability depends on screening rules, underlying holdings, fund structure, oversight and the method through which they are purchased or traded.",
  },
  {
    question: "Can I buy real ETFs through Exness?",
    answer:
      "Exness publicly offers stock index trading through CFDs. This differs from purchasing and owning actual ETF shares. An index CFD position should not be treated as direct ownership of an exchange-traded fund.",
  },
  {
    question: "Are ETFs suitable for long-term investing?",
    answer:
      "Some ETFs are commonly used for long-term investing, but suitability depends on their investment objective, expense ratio, diversification and risk profile. Daily leveraged and inverse ETFs have different performance characteristics from conventional index funds.",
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
   MAIN PAGE
========================================================= */

export default async function ETFTradingEnglishPage() {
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
              Exchange-traded funds (ETFs)
            </Strong>{" "}
            provide a way to access financial
            markets without purchasing every
            underlying security individually.
            A single ETF can offer exposure
            to hundreds of companies, an
            entire stock market, a particular
            industry or another asset class.
          </Paragraph>

          <Paragraph>
            However, buying ETF shares and
            trading an ETF through contracts
            for difference are fundamentally
            different activities. They involve
            different ownership rights,
            execution methods, costs and
            financial risks.
          </Paragraph>

          <Paragraph>
            Understanding these differences
            is particularly important when
            comparing international brokers,
            as a platform offering stock index
            CFDs may not provide access to
            exchange-listed ETF shares.
          </Paragraph>

          <Paragraph>
            This Broker Alarab guide explains
            how to trade ETFs, how exchange-traded
            funds work, how to evaluate their
            costs and liquidity, and how to
            calculate potential trading outcomes.
            It also examines leveraged products,
            international trading hours and
            common ETF trading mistakes.
          </Paragraph>

          <ETFQuickOverview />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-are-etfs"
        eyebrow="ETF Fundamentals"
        title="What Are Exchange-Traded Funds (ETFs)?"
      >
        <Paragraph>
          An exchange-traded fund is an
          investment vehicle that pools capital
          into a portfolio or defined investment
          strategy. Its shares are listed on
          an exchange, where investors can
          generally buy and sell them throughout
          available trading sessions.
        </Paragraph>

        <Paragraph>
          Many ETFs are designed to track
          benchmarks such as the S&P 500,
          Nasdaq-100 or broad international
          equity indices. Others provide
          exposure to bonds, selected sectors,
          geographic regions or actively
          managed portfolios.
        </Paragraph>

        <SubHeading>
          Are ETFs the Same as Index Funds?
        </SubHeading>

        <Paragraph>
          The terms are often used interchangeably,
          but they describe different characteristics.
          An index fund is designed to track a
          benchmark, while an ETF describes an
          exchange-traded investment structure.
        </Paragraph>

        <Paragraph>
          An index fund may operate as a
          traditional mutual fund or an ETF.
          Similarly, an ETF may be passively
          managed or use an active investment
          strategy.
        </Paragraph>

        <Note
          title="Not Every ETF Tracks an Index"
          tone="blue"
        >
          Some ETFs employ active portfolio
          management, quantitative strategies
          or specialised investment objectives.
          The name of the product alone does
          not establish its holdings, investment
          methodology or risk profile.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="how-etfs-work"
        eyebrow="Fund Structure"
        title="How Do ETFs Work?"
      >
        <Paragraph>
          When an investor purchases shares
          in a conventional ETF, they acquire
          an interest in the fund rather than
          separately owning every security
          in its portfolio.
        </Paragraph>

        <Paragraph>
          The fund's performance depends on
          its investments, operating expenses
          and investment methodology, while
          its exchange price is influenced
          by market supply and demand.
        </Paragraph>

        <ETFMechanism />

        <SubHeading>
          Physical and Synthetic Replication
        </SubHeading>

        <Paragraph>
          A physically replicated index ETF
          purchases underlying securities
          to pursue its investment objective.
          Some funds hold all benchmark
          constituents, while others use
          representative sampling.
        </Paragraph>

        <Paragraph>
          Synthetic replication uses derivatives,
          such as swap arrangements, to obtain
          benchmark exposure. This introduces
          structural and counterparty considerations
          that differ from conventional physical
          replication.
        </Paragraph>

        <SubHeading>
          What Is ETF Net Asset Value?
        </SubHeading>

        <Paragraph>
          Net Asset Value, or NAV, represents
          the value of a fund's assets after
          subtracting its liabilities.
          NAV per share is calculated by
          dividing that net value by the
          number of outstanding fund shares.
        </Paragraph>

        <div className="my-4 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center sm:p-6">
          <div className="text-sm font-bold text-[#102747] sm:text-base">
            NAV per Share
          </div>

          <div className="mt-3 rounded-lg bg-white p-3.5 text-[13px] font-bold leading-7 text-[#176ac8] sm:text-base">
            (Total Assets − Total Liabilities)
            ÷ Shares Outstanding
          </div>
        </div>

        <NAVExample />

        <SubHeading>
          ETF Creation and Redemption
        </SubHeading>

        <Paragraph>
          Authorised participants can generally
          create or redeem large blocks of
          ETF shares through arrangements
          with the fund. This mechanism helps
          connect the exchange price of the
          ETF with the value of its portfolio.
        </Paragraph>

        <Paragraph>
          It does not eliminate pricing
          differences entirely. ETFs can trade
          at premiums or discounts, particularly
          when underlying markets are closed,
          volatile or difficult to trade.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="etf-types"
        eyebrow="Asset Classes"
        title="What Are the Different Types of ETFs?"
      >
        <Paragraph>
          ETF markets include broad investment
          products as well as highly specialised
          strategies. Understanding the underlying
          exposure is more important than simply
          identifying a product as an ETF.
        </Paragraph>

        <ETFTypes />

        <Paragraph>
          For example, a broad equity market
          ETF may provide exposure to hundreds
          of companies, while a semiconductor
          ETF may concentrate most of its assets
          in a relatively small group of businesses.
        </Paragraph>

        <Paragraph>
          Bond ETFs introduce different sources
          of risk, including interest rate
          sensitivity, issuer creditworthiness
          and changes in credit spreads.
        </Paragraph>

        <Note
          title="Commodity ETFs and Other ETPs"
          tone="blue"
        >
          Products commonly described as
          commodity ETFs may have legal
          structures that differ from conventional
          investment funds. Physical commodity
          trusts, futures-based products and
          exchange-traded notes should be
          evaluated according to their specific
          structure and prospectus.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="popular-etfs"
        eyebrow="Global ETF Markets"
        title="Popular ETFs: SPY, VOO, IVV, QQQ and Other Examples"
      >
        <Paragraph>
          US-listed ETFs are widely followed
          because they provide access to
          major equity benchmarks and other
          globally recognised investment markets.
        </Paragraph>

        <Paragraph>
          Common examples include SPY,
          VOO and IVV, which target the
          S&P 500, and QQQ, which targets
          the Nasdaq-100.
        </Paragraph>

        <PopularETFsTable />

        <SubHeading>
          SPY vs VOO vs IVV
        </SubHeading>

        <Paragraph>
          These three products pursue exposure
          to the same stock market benchmark.
          Nevertheless, their legal structures,
          expense ratios, trading characteristics
          and distribution arrangements are
          not necessarily identical.
        </Paragraph>

        <Paragraph>
          A lower recurring expense ratio can
          reduce long-term fund costs, while
          execution spreads and trading depth
          also matter when positions are
          frequently opened and closed.
          Learn more about the underlying
          benchmark in our{" "}
          <ArticleLink href={LINKS.sp500}>
            S&P 500 trading guide
          </ArticleLink>.
        </Paragraph>

        <SubHeading>
          QQQ vs VTI
        </SubHeading>

        <Paragraph>
          QQQ follows the Nasdaq-100, whereas
          VTI targets a significantly broader
          segment of the US equity market.
          Their exposures can overlap, but
          differences in sector weighting
          and company coverage may produce
          substantially different risk and
          return characteristics.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <ArticleLink href={LINKS.nasdaq}>
            Nasdaq-100 trading guide
          </ArticleLink>{" "}
          provides further context on the
          benchmark and the factors that
          influence its performance.
        </Paragraph>

        <SubHeading>
          Can International Investors Access US ETFs?
        </SubHeading>

        <Paragraph>
          Product availability depends on the
          investor's country of residence,
          the broker's legal entity and the
          relevant securities distribution rules.
        </Paragraph>

        <Paragraph>
          International investors may encounter
          US-listed funds, UCITS ETFs listed
          on European exchanges, or derivative
          products referencing major indices
          and funds. These instruments can
          provide similar market exposure
          without being equivalent in legal
          structure or tax treatment.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="etf-comparison"
        eyebrow="Investment Instruments"
        title="ETFs vs Stocks, Index Funds and Other Trading Instruments"
      >
        <Paragraph>
          Owning an individual stock provides
          direct equity exposure to one business.
          Owning shares in an ETF provides
          exposure to the investment portfolio
          or strategy implemented by that fund.
        </Paragraph>

        <Paragraph>
          A market index is different again.
          It measures the performance of a
          selected group of assets and cannot
          normally be purchased directly as
          an investment security.
        </Paragraph>

        <InvestmentComparison />

        <Paragraph>
          Investors can obtain index exposure
          through ETFs, futures and other
          derivatives. These products are not
          interchangeable simply because they
          reference the same benchmark.
        </Paragraph>

        <Paragraph>
          For example, a fund tracking the
          Dow Jones Industrial Average is
          different from a US30 CFD position.
          Our{" "}
          <ArticleLink href={LINKS.us30}>
            US30 trading guide
          </ArticleLink>{" "}
          explains the characteristics of
          Dow Jones index trading instruments.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="etf-vs-cfd"
        eyebrow="Asset Ownership vs Derivatives"
        title="What Is the Difference Between Real ETFs and ETF CFDs?"
      >
        <Paragraph>
          The distinction between purchasing
          ETF shares and trading an ETF CFD
          affects nearly every part of the
          transaction, including asset ownership,
          financing costs, leverage and the
          rights associated with the product.
        </Paragraph>

        <SubHeading>
          Buying Real ETF Shares
        </SubHeading>

        <Paragraph>
          A conventional securities brokerage
          account may allow investors to purchase
          exchange-listed ETF shares. When
          purchased with cash, these positions
          generally do not incur overnight
          financing simply because they remain open.
        </Paragraph>

        <Paragraph>
          Investors remain exposed to changes
          in the value of the fund and may
          receive distributions according
          to its distribution policy.
        </Paragraph>

        <SubHeading>
          Trading ETFs Through CFDs
        </SubHeading>

        <Paragraph>
          An ETF CFD is a derivative contract
          referencing the price of an ETF.
          The trader does not acquire the
          underlying fund shares.
          Instead, the financial outcome
          depends on the change in price
          between opening and closing the position.
        </Paragraph>

        <Paragraph>
          Depending on the broker and applicable
          restrictions, CFD positions may
          involve leverage, margin requirements,
          daily financing and short-selling
          functionality.
        </Paragraph>

        <ETFCFDComparison />

        <Note
          title="Check the Instrument, Not Just the Ticker"
          tone="amber"
        >
          Identical or similar instrument names
          do not guarantee equivalent products.
          A US500 CFD, an S&P 500 ETF CFD
          and real shares in an S&P 500
          ETF represent different instruments.
          Review the contract specification
          and ownership arrangements.
        </Note>

        <Paragraph>
          For a broader comparison of physical
          ownership and derivatives, read our
          guide to{" "}
          <ArticleLink href={LINKS.stocksCFDs}>
            real stocks versus CFDs
          </ArticleLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="how-to-trade"
        eyebrow="Practical Trading Guide"
        title="How to Trade ETFs: A Step-by-Step Guide"
      >
        <Paragraph>
          The ETF trading process starts
          with identifying the intended
          investment product and confirming
          that the brokerage platform provides
          the required market access.
        </Paragraph>

        <TradingSteps />

        <SubHeading>
          How to Choose an ETF Trading Platform
        </SubHeading>

        <Paragraph>
          Not every forex and CFD broker
          provides direct ETF ownership.
          Some specialise in derivatives,
          while others provide access to
          international securities exchanges
          or offer a combination of both.
        </Paragraph>

        <BulletList
          items={[
            "Check whether the platform provides real ETF shares, ETF CFDs or index CFDs.",
            "Verify the regulatory status of the legal entity serving your country.",
            "Review securities custody and client asset protection arrangements.",
            "Compare commissions, spreads, currency conversion and financing costs.",
            "Confirm whether fractional shares or minimum trade sizes apply.",
            "Understand margin requirements and liquidation rules for leveraged products.",
          ]}
        />

        <Paragraph>
          Our{" "}
          <ArticleLink href={LINKS.licenses}>
            broker licence verification guide
          </ArticleLink>{" "}
          explains how to evaluate regulatory
          information. You can also compare
          available services using the{" "}
          <ArticleLink href={LINKS.compare}>
            broker comparison tool
          </ArticleLink>.
        </Paragraph>

        <SubHeading>
          Understanding ETF Order Execution
        </SubHeading>

        <Paragraph>
          ETF prices fluctuate during the
          trading session. A market order
          prioritises execution, whereas
          a limit order provides control
          over the maximum purchase or
          minimum selling price.
        </Paragraph>

        <OrderTypes />

        <Paragraph>
          The displayed market price does
          not necessarily represent the
          execution price for a particular
          order size. Larger orders and
          thinner markets can increase
          execution costs and{" "}
          <ArticleLink href={LINKS.slippage}>
            price slippage
          </ArticleLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          FEATURED BROKER PLACEMENT
      ===================================================== */}

      <FeaturedBrokerCard broker={broker} />

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="choose-etf"
        eyebrow="ETF Research and Comparison"
        title="How to Evaluate and Compare ETFs"
      >
        <Paragraph>
          The best-performing ETF over a
          recent period is not necessarily
          the most appropriate product for
          a particular investment objective.
          Performance should be assessed
          alongside expenses, exposure,
          liquidity and fund structure.
        </Paragraph>

        <ETFSelectionChecklist />

        <SubHeading>
          ETF Liquidity and Bid-Ask Spreads
        </SubHeading>

        <Paragraph>
          ETF liquidity depends on more than
          the number of fund shares traded
          during the day. The liquidity of
          underlying securities, market maker
          activity and the creation-redemption
          mechanism also influence executable
          prices.
        </Paragraph>

        <Paragraph>
          A product with relatively low daily
          exchange volume may still have
          access to liquid underlying assets,
          while a specialised ETF holding
          less liquid securities can experience
          wider spreads during market stress.
        </Paragraph>

        <SubHeading>
          Tracking Difference vs Tracking Error
        </SubHeading>

        <Paragraph>
          Tracking difference measures how
          a fund's return compares with its
          benchmark over a particular period.
          If an index returns 8% and the ETF
          returns 7.8%, the fund's return
          difference is negative 0.2
          percentage points.
        </Paragraph>

        <Paragraph>
          Tracking error measures the
          variability of periodic return
          differences. It describes how
          consistently the fund follows
          the benchmark rather than just
          comparing the final returns.
        </Paragraph>

        <SubHeading>
          ETF Portfolio Overlap
        </SubHeading>

        <Paragraph>
          Owning several ETFs does not
          automatically create a diversified
          portfolio. Different funds may
          contain many of the same large
          companies, resulting in overlapping
          equity and sector exposure.
        </Paragraph>

        <Note
          title="Diversification Depends on the Underlying Holdings"
          tone="blue"
        >
          Evaluating the combined portfolio
          exposure provides more meaningful
          information than simply counting
          the number of ETFs held.
          Multiple funds can increase rather
          than reduce concentration in the
          same companies or sectors.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="trading-hours"
        eyebrow="Global Market Sessions"
        title="ETF Trading Hours: When Can You Trade ETFs?"
      >
        <Paragraph>
          ETF trading hours depend on the
          exchange where the product is
          listed. Most US-listed ETFs are
          available during the regular
          equity trading session from
          9:30 AM to 4:00 PM New York time.
        </Paragraph>

        <Paragraph>
          International investors need to
          convert these hours into their
          local time zone and account for
          daylight saving changes.
          Some brokers also support trading
          outside the regular exchange session.
        </Paragraph>

        <TradingHoursTable />

        <SubHeading>
          Why Underlying Market Hours Matter
        </SubHeading>

        <Paragraph>
          An ETF listed in the United States
          may hold securities from Asian
          or European exchanges. When those
          markets are closed, pricing may
          rely more heavily on available
          market signals and valuation estimates.
        </Paragraph>

        <Paragraph>
          The result can be wider bid-ask
          spreads or larger differences
          between the ETF's market price
          and its most recently calculated NAV.
        </Paragraph>

        <SubHeading>
          What Is the Best Time to Trade ETFs?
        </SubHeading>

        <Paragraph>
          There is no universally optimal
          ETF trading time. Market conditions,
          underlying asset liquidity and
          scheduled economic announcements
          can affect execution throughout
          the session.
        </Paragraph>

        <Paragraph>
          Opening and closing periods may
          experience increased volatility.
          Extended-hours sessions may also
          involve reduced liquidity and
          different order eligibility.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="etf-costs"
        eyebrow="Trading and Investment Expenses"
        title="ETF Trading Fees: How Much Does It Cost to Trade ETFs?"
      >
        <Paragraph>
          ETF investing is often associated
          with relatively low costs, especially
          for conventional passive index funds.
          However, management expenses are
          only one part of the total cost
          of owning or trading an ETF.
        </Paragraph>

        <ETFCostComparison />

        <SubHeading>
          ETF Expense Ratio
        </SubHeading>

        <Paragraph>
          The expense ratio expresses
          recurring fund operating expenses
          as a percentage of fund assets.
          These expenses reduce fund value
          over time rather than generally
          appearing as a separate annual
          bill to each shareholder.
        </Paragraph>

        <ExpenseRatioExample />

        <Paragraph>
          Expense ratio differences may
          appear small over a short period.
          Their cumulative effect, however,
          can become more noticeable over
          longer holding periods when fund
          values and returns compound.
        </Paragraph>

        <SubHeading>
          Bid-Ask Spread and Trading Commission
        </SubHeading>

        <Paragraph>
          Suppose an ETF has a bid price
          of $99.95 and an ask price of
          $100.05. The quoted spread is
          $0.10 per share.
        </Paragraph>

        <Paragraph>
          Buying 100 shares at the ask
          and immediately selling them at
          the unchanged bid would produce
          a $10 gross trading loss before
          commissions and other costs.
        </Paragraph>

        <Paragraph>
          A commission-free ETF trade
          therefore does not necessarily
          mean a cost-free transaction.
          Review the spread alongside{" "}
          <ArticleLink href={LINKS.commission}>
            trading commissions
          </ArticleLink>{" "}
          and possible currency conversion fees.
        </Paragraph>

        <SubHeading>
          ETF CFDs and Overnight Financing
        </SubHeading>

        <Paragraph>
          ETF CFD positions may incur
          financing expenses when held
          beyond the broker's specified
          daily rollover time. These charges
          can accumulate over longer
          holding periods.
        </Paragraph>

        <Paragraph>
          Funding arrangements vary by
          instrument and broker. Read our{" "}
          <ArticleLink href={LINKS.swap}>
            overnight financing and swap guide
          </ArticleLink>{" "}
          for a broader explanation of
          leveraged holding costs.
        </Paragraph>

        <SubHeading>
          Foreign Exchange and Tax Considerations
        </SubHeading>

        <Paragraph>
          International investors may incur
          currency conversion costs when
          funding an account, purchasing a
          foreign-listed product or converting
          investment proceeds.
        </Paragraph>

        <Paragraph>
          Tax treatment can also vary with
          fund domicile, investor residence,
          distribution type and local law.
          A particular ETF structure should
          not be assumed to have the same
          tax consequences for investors in
          different countries.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="profit-loss"
        eyebrow="Practical Calculations"
        title="How to Calculate ETF Trading Profits and Losses"
      >
        <Paragraph>
          The gross trading result of a
          conventional long ETF share
          position can be calculated using
          the difference between the sale
          and purchase prices multiplied
          by the number of shares.
        </Paragraph>

        <div className="my-4 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center sm:p-6">
          <div className="font-bold text-[#102747]">
            Gross Trading Profit or Loss
          </div>

          <div className="mt-3 rounded-lg bg-white p-3 text-[13px] font-bold leading-7 text-[#176ac8] sm:text-base">
            (Exit Price − Entry Price)
            × Number of Shares
          </div>
        </div>

        <ProfitLossExample />

        <Paragraph>
          The net investment result must also
          account for transaction costs,
          applicable taxes, currency movements
          and any distributions received
          during the holding period.
        </Paragraph>

        <SubHeading>
          Price Return vs Total Return
        </SubHeading>

        <Paragraph>
          Price return measures the change
          in the value of the investment.
          Total return also accounts for
          distributions and, depending on
          the methodology, assumes income
          is reinvested.
        </Paragraph>

        <Paragraph>
          Meaningful fund comparisons require
          consistent return methodologies.
          Comparing a dividend-adjusted fund
          return against a price-only index
          return may produce misleading conclusions.
        </Paragraph>

        <SubHeading>
          How Leverage Changes the Risk Calculation
        </SubHeading>

        <Paragraph>
          Leverage increases market exposure
          relative to the margin committed.
          The same underlying price movement
          can therefore create a much larger
          percentage gain or loss relative
          to the initial margin.
        </Paragraph>

        <LeverageExample />

        <Note
          title="Initial Margin Is Not Necessarily the Maximum Loss"
          tone="amber"
        >
          Leveraged positions may experience
          rapid losses, margin calls, forced
          liquidation and execution differences
          during market stress. Negative balance
          protection varies by jurisdiction,
          account type and broker entity.
        </Note>

        <Paragraph>
          Learn more about{" "}
          <ArticleLink href={LINKS.leverage}>
            high-leverage trading risks
          </ArticleLink>{" "}
          and{" "}
          <ArticleLink href={LINKS.risk}>
            risk and money management
          </ArticleLink>{" "}
          before evaluating leveraged trading
          products.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="dividends"
        eyebrow="ETF Investment Income"
        title="Do ETFs Pay Dividends?"
      >
        <Paragraph>
          ETFs can generate income from
          underlying shares, bonds or other
          income-producing assets. Whether
          that income is distributed to
          shareholders depends on the fund's
          investment structure and distribution
          policy.
        </Paragraph>

        <DividendComparison />

        <SubHeading>
          Distributing ETFs
        </SubHeading>

        <Paragraph>
          Distributing ETFs pay eligible
          portfolio income to shareholders
          according to a defined schedule.
          Distribution amounts can vary and
          are not guaranteed simply because
          a fund has paid dividends historically.
        </Paragraph>

        <SubHeading>
          Accumulating ETFs
        </SubHeading>

        <Paragraph>
          Accumulating ETFs reinvest portfolio
          income within the fund rather than
          distributing that income directly
          as cash to shareholders.
        </Paragraph>

        <Paragraph>
          Investors should check the specific
          share class, listing exchange and
          fund identifier, as different
          versions of the same investment
          strategy may follow different
          income policies.
        </Paragraph>

        <Note
          title="CFD Dividend Adjustments Are Different"
          tone="blue"
        >
          A CFD broker may apply contractual
          cash adjustments to positions
          affected by distributions.
          These adjustments are not the
          same as owning ETF shares and
          receiving shareholder distributions.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="trading-strategies"
        eyebrow="Trading and Portfolio Approaches"
        title="Common ETF Trading and Investment Strategies"
      >
        <Paragraph>
          ETFs are used across a range of
          investment approaches, from
          multi-year portfolio construction
          to shorter-term trading strategies.
          Each approach involves different
          costs, objectives and exposure
          to market movements.
        </Paragraph>

        <SubHeading>
          Long-Term Buy and Hold
        </SubHeading>

        <Paragraph>
          A buy-and-hold approach involves
          retaining investments across
          extended market cycles. Conventional
          diversified ETFs are commonly used
          in this type of portfolio structure.
        </Paragraph>

        <Paragraph>
          Long holding periods do not
          eliminate market risk. Funds can
          experience substantial drawdowns
          and prolonged periods of negative
          or limited returns.
        </Paragraph>

        <SubHeading>
          Dollar-Cost Averaging
        </SubHeading>

        <Paragraph>
          Dollar-cost averaging involves
          investing a fixed amount at regular
          intervals. When prices fall, the
          same contribution may purchase
          more shares, while higher prices
          purchase fewer shares.
        </Paragraph>

        <Paragraph>
          This approach reduces reliance on
          a single entry price, but it does
          not guarantee a profit or outperform
          an immediate investment in every
          market environment.
        </Paragraph>

        <SubHeading>
          ETF Swing Trading
        </SubHeading>

        <Paragraph>
          Swing trading focuses on price
          movements over several days or
          weeks. Traders may analyse trends,
          support and resistance, price
          momentum and broader market conditions.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <ArticleLink href={LINKS.technical}>
            technical analysis guide
          </ArticleLink>{" "}
          explains the main analytical tools
          used to study market behaviour.
        </Paragraph>

        <SubHeading>
          ETF Day Trading
        </SubHeading>

        <Paragraph>
          Day trading involves opening and
          closing positions within the same
          trading session. The strategy is
          particularly sensitive to spreads,
          execution speed, slippage and the
          cumulative cost of frequent trades.
        </Paragraph>

        <Paragraph>
          High trading volume does not
          guarantee profitable intraday
          opportunities. Short-term price
          movements can remain unpredictable,
          even in heavily traded funds.
        </Paragraph>

        <SubHeading>
          Portfolio Rebalancing
        </SubHeading>

        <Paragraph>
          Rebalancing adjusts portfolio
          holdings to restore a predefined
          asset allocation after price
          movements cause investment weights
          to change.
        </Paragraph>

        <Paragraph>
          For example, equity and bond funds
          may experience different returns,
          leading their relative portfolio
          weights to diverge from the original
          allocation.
        </Paragraph>

        <Panel
          title="Comparison of Common ETF Strategies"
          icon={<BarChart3 size={22} />}
        >
          <DataTable
            minWidth={470}
            headers={[
              "Strategy",
              "Typical Time Horizon",
              "Main Considerations",
            ]}
            rows={[
              [
                "Buy and Hold",
                "Multiple years",
                "Market drawdowns and portfolio concentration",
              ],
              [
                "Periodic Investing",
                "Regular intervals",
                "Market declines and contribution consistency",
              ],
              [
                "Swing Trading",
                "Days to weeks",
                "Price gaps and trend changes",
              ],
              [
                "Day Trading",
                "Within a session",
                "Execution, spread and short-term volatility",
              ],
              [
                "Rebalancing",
                "Portfolio-dependent",
                "Transaction costs, allocation and taxes",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          ETF performance can also be influenced
          by macroeconomic conditions.
          Interest rates, inflation, earnings
          and economic growth affect different
          portfolios in different ways.
          Read our{" "}
          <ArticleLink href={LINKS.fundamental}>
            fundamental analysis guide
          </ArticleLink>{" "}
          to understand these broader market drivers.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 14
      ===================================================== */}

      <ArticleSection
        id="leveraged-etfs"
        eyebrow="Complex Exchange-Traded Products"
        title="How Do Leveraged and Inverse ETFs Work?"
      >
        <Paragraph>
          Leveraged ETFs generally pursue
          a multiple of the daily performance
          of a selected benchmark, such
          as twice its daily return.
        </Paragraph>

        <Paragraph>
          Inverse ETFs generally target
          the opposite daily performance
          of their reference benchmark.
          Some products combine inverse
          exposure with leverage.
        </Paragraph>

        <Paragraph>
          These products may use swaps,
          futures and other derivatives
          alongside daily portfolio
          rebalancing to pursue their
          stated objectives.
        </Paragraph>

        <LeveragedETFExample />

        <SubHeading>
          Daily Reset and Path Dependence
        </SubHeading>

        <Paragraph>
          The daily reset is an important
          feature of many leveraged and
          inverse funds. Returns compound
          over time, meaning the final
          outcome depends on the sequence
          of daily price movements.
        </Paragraph>

        <Paragraph>
          A fund targeting twice the daily
          benchmark return does not necessarily
          deliver twice its monthly, quarterly
          or annual return.
          Volatility, holding duration,
          expenses and return compounding
          can materially affect results.
        </Paragraph>

        <Note
          title="Leveraged ETFs Are Not Conventional Index Funds"
          tone="amber"
        >
          These are complex products with
          distinct risk and return characteristics.
          A benchmark may finish a period
          unchanged while a leveraged ETF
          records a substantial loss.
          Their daily investment objectives
          should not be confused with guaranteed
          long-term performance multiples.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 15
      ===================================================== */}

      <ArticleSection
        id="islamic-etfs"
        eyebrow="Shariah-Compliant Investing"
        title="Are There Islamic or Shariah-Compliant ETFs?"
      >
        <Paragraph>
          Some exchange-traded funds
          follow investment methodologies
          designed to comply with specified
          Shariah screening criteria.
          These methodologies commonly
          evaluate business activities
          and selected financial ratios.
        </Paragraph>

        <Paragraph>
          Such products can provide
          exposure to screened equity
          portfolios, but their actual
          characteristics depend on the
          fund's methodology, oversight
          and investment structure.
        </Paragraph>

        <Panel
          title="Factors to Evaluate in Shariah-Screened ETFs"
          icon={<ShieldCheck size={22} />}
        >
          <div className="grid gap-2.5 sm:grid-cols-2">
            {[
              [
                "Business Activities",
                "Review the screening of company operations and revenue sources.",
              ],
              [
                "Financial Criteria",
                "Check debt thresholds, income screening and methodology.",
              ],
              [
                "Shariah Oversight",
                "Identify the supervisory body and ongoing screening arrangements.",
              ],
              [
                "Product Structure",
                "Understand asset ownership, derivatives, lending and execution.",
              ],
            ].map(([title, description]) => (
              <div
                key={title}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4"
              >
                <ShieldCheck
                  size={21}
                  className="mt-0.5 shrink-0 text-[#176ac8]"
                />

                <div>
                  <div className="font-bold text-[#102747]">
                    {title}
                  </div>

                  <div className="mt-1.5 text-[12px] leading-6 text-slate-600 sm:text-sm">
                    {description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          Purchasing shares in a screened
          ETF is not automatically equivalent
          to trading a CFD referencing that
          fund. The derivative contract has
          separate legal and financial
          characteristics.
        </Paragraph>

        <Paragraph>
          Similarly, a swap-free or Islamic
          brokerage account does not establish
          that every available instrument
          or trading method satisfies the
          same religious criteria.
        </Paragraph>

        <Paragraph>
          Our guide to{" "}
          <ArticleLink href={LINKS.islamic}>
            Islamic trading accounts
          </ArticleLink>{" "}
          explains how broker account
          arrangements and financing
          exemptions may differ.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 16
      ===================================================== */}

      <ArticleSection
        id="advantages-risks"
        eyebrow="Benefits and Risk Considerations"
        title="What Are the Advantages and Risks of Trading ETFs?"
      >
        <Paragraph>
          ETFs can simplify access to
          investment portfolios and global
          markets, but they remain exposed
          to the risks of the assets and
          strategies they represent.
        </Paragraph>

        <AdvantagesRisks />

        <SubHeading>
          Currency Risk for International Investors
        </SubHeading>

        <Paragraph>
          Investors purchasing foreign-listed
          ETFs can experience changes in
          investment value when exchange
          rates move against their home
          currency.
        </Paragraph>

        <Paragraph>
          Importantly, the currency in which
          an ETF is traded is not necessarily
          the same as its underlying economic
          currency exposure.
          A USD-listed fund may hold assets
          from multiple international markets.
        </Paragraph>

        <Paragraph>
          Currency-hedged products attempt
          to reduce selected currency
          exposures, but they can introduce
          additional expenses and may not
          eliminate all exchange rate
          effects.
        </Paragraph>

        <SubHeading>
          Fund Closure and Delisting Risk
        </SubHeading>

        <Paragraph>
          ETF providers may decide to liquidate,
          merge or delist a fund. Such events
          can result in the disposal of
          underlying investments or other
          actions under the fund's governing
          documents.
        </Paragraph>

        <Paragraph>
          A closure may create an unintended
          exit date, additional transaction
          costs or tax consequences.
          Fund size, investment mandate and
          provider announcements are relevant
          considerations when evaluating
          an ETF.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 17
      ===================================================== */}

      <ArticleSection
        id="common-mistakes"
        eyebrow="Practical Risk Awareness"
        title="Common ETF Trading Mistakes to Avoid"
      >
        <Paragraph>
          Many ETF trading mistakes arise
          from misunderstanding product
          ownership, overlooking accumulated
          costs or assuming that a familiar
          ticker automatically represents
          a diversified investment.
        </Paragraph>

        <Panel
          title="Eight Common ETF Trading Mistakes"
          icon={<AlertTriangle size={22} />}
        >
          <div className="grid gap-2.5 sm:grid-cols-2">
            {[
              [
                "Confusing ETFs with CFDs",
                "Assuming that price exposure through a derivative provides ownership of fund shares.",
              ],
              [
                "Chasing Past Performance",
                "Selecting funds only because they recently generated strong returns.",
              ],
              [
                "Ignoring Total Costs",
                "Overlooking expense ratios, spreads, commissions and currency conversion fees.",
              ],
              [
                "Overlooking Concentration",
                "Assuming every ETF provides broad diversification without checking its holdings.",
              ],
              [
                "Ignoring Trading Liquidity",
                "Placing orders without reviewing spreads, market depth and execution conditions.",
              ],
              [
                "Misunderstanding Daily Leverage",
                "Expecting a daily leveraged product to deliver the same multiple over longer periods.",
              ],
              [
                "Assuming Guaranteed Dividends",
                "Treating historical distributions as guaranteed future income.",
              ],
              [
                "Ignoring International Restrictions",
                "Assuming the same product, tax treatment and investor protections apply globally.",
              ],
            ].map(([title, description]) => (
              <div
                key={title}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
              >
                <AlertTriangle
                  size={19}
                  className="mt-1 shrink-0 text-amber-600"
                />

                <div>
                  <div className="text-[13px] font-bold text-[#102747] sm:text-[15px]">
                    {title}
                  </div>

                  <div className="mt-1.5 text-[12px] leading-6 text-slate-600 sm:text-sm">
                    {description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          Another common misconception is
          that an ETF with a lower nominal
          share price is necessarily cheaper
          or has greater upside potential.
        </Paragraph>

        <Paragraph>
          The share price alone does not
          determine valuation or investment
          quality. Fund assets, expenses,
          holdings, structure and investment
          objectives provide more useful
          information than a simple price
          comparison.
        </Paragraph>

        <Panel
          title="Explore Related Trading Guides"
          icon={<BookOpen size={22} />}
        >
          <div className="grid gap-2.5 sm:grid-cols-2">
            {[
              [
                "How to Trade the S&P 500",
                LINKS.sp500,
              ],
              [
                "How to Trade the Nasdaq-100",
                LINKS.nasdaq,
              ],
              [
                "How to Trade the Dow Jones US30",
                LINKS.us30,
              ],
              [
                "Real Stocks vs CFDs",
                LINKS.stocksCFDs,
              ],
              [
                "Risk and Money Management",
                LINKS.risk,
              ],
              [
                "High-Leverage Trading Risks",
                LINKS.leverage,
              ],
            ].map(([title, href]) => (
              <Link
                key={href}
                href={href}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 text-[13px] font-bold leading-6 !text-[#102747] !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:text-sm"
              >
                {title}

                <ArrowRight
                  size={15}
                  className="shrink-0 text-[#176ac8]"
                />
              </Link>
            ))}
          </div>
        </Panel>
      </ArticleSection>

      {/* =====================================================
          SOURCES
      ===================================================== */}

      <SourcesPanel />

      {/* =====================================================
          FREQUENTLY ASKED QUESTIONS
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Common Questions"
        title="Frequently Asked Questions About ETF Trading"
      >
        <div className="space-y-3">
          {FAQS.map((item) => (
            <FAQItem
              key={item.question}
              question={item.question}
            >
              {item.answer}
            </FAQItem>
          ))}
        </div>

        <Note
          title="Investment and Trading Risk Disclosure"
          tone="amber"
        >
          This article provides general
          educational information about
          exchange-traded funds and related
          financial instruments. Examples
          are hypothetical and do not represent
          investment recommendations or
          forecasts of future performance.
          Investments can decline in value.
          Leveraged products and CFDs involve
          additional risks and may result
          in substantial capital losses.
          Product availability, legal protections
          and tax treatment vary by broker,
          legal entity and investor jurisdiction.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}