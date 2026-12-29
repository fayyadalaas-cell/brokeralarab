import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Activity,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Building2,
  Calculator,
  CalendarDays,
  ChartCandlestick,
  CheckCircle2,
  Clock3,
  DollarSign,
  ExternalLink,
  Globe2,
  Landmark,
  Layers3,
  Percent,
  Scale,
  ShieldCheck,
  Star,
  Target,
  TrendingDown,
  TrendingUp,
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

const SLUG = "what-is-fundamental-analysis";
const CATEGORY = "Trading Education";
const CATEGORY_HREF = "/en/learn-trading";
const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "What Is Fundamental Analysis in Financial Markets?",

  seoTitle: "What Is Fundamental Analysis? How It Works in Trading",

  shortTitle: "Fundamental Analysis",

  description:
    "Learn how fundamental analysis works in trading, from interest rates and inflation to economic calendars, forex, gold, stock valuation and practical examples.",

  subcategory: CATEGORY,
  articleType: "Fundamental Analysis Guide",

  author: "Broker Alarab Editorial Team",

  published: "2026-12-28",
  modified: "2026-12-28",

  heroAlt:
    "Fundamental analysis of financial markets using economic indicators, interest rates, inflation data and corporate financial statements",

  heroCaption:
    "Fundamental analysis evaluates the economic, financial and political factors that influence asset valuations and financial market behavior.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  learnTrading: "/en/learn-trading",

  technicalAnalysis:
    "/en/articles/what-is-technical-analysis",

  technicalScanner: "/en/technical-analysis",

  calendar: "/en/tools/economic-calendar",

  interestRates: "/en/interest-rates",

  fedRates: "/en/interest-rates/fed",

  marketHours: "/en/tools/market-hours",

  strategies: "/en/strategies",

  dxy: "/en/articles/us-dollar-index-dxy",

  inflationGold:
    "/en/articles/us-inflation-impact-on-gold",

  nfpGold:
    "/en/articles/us-jobs-report-impact-on-gold",

  fedGold:
    "/en/articles/gold-reaction-fed-decisions",

  treasuryGold:
    "/en/articles/us-treasury-yields-impact-on-gold",

  centralBankGold:
    "/en/articles/why-central-banks-buy-gold",

  opec:
    "/en/articles/how-opec-decisions-affect-oil-prices",

  dollarForecast:
    "/en/articles/us-dollar-forecast-2027",

  gold:
    "/en/articles/gold-trading-for-beginners",

  us30:
    "/en/articles/how-to-trade-us30",

  nasdaq:
    "/en/articles/nasdaq-100-trading-guide",

  sp500:
    "/en/articles/sp500-trading-guide",

  stocksVsCfds:
    "/en/articles/stocks-vs-cfds",

  gaps:
    "/en/articles/price-gaps-trading",

  slippage:
    "/en/articles/forex-slippage",

  spread:
    "/en/articles/fixed-vs-variable-spread",

  riskManagement:
    "/en/articles/forex-risk-money-management",

  leverage:
    "/en/articles/high-leverage-trading-risks",

  riskCalculator:
    "/en/tools/risk-calculator",

  lotCalculator:
    "/en/tools/lot-size-calculator",

  profitCalculator:
    "/en/tools/profit-calculator",

  economicArticles:
    "/en/articles/category/financial-markets-economy",

  exness: "/en/brokers/exness",
};

/* =========================================================
   OFFICIAL AND EDUCATIONAL REFERENCES
========================================================= */

const SOURCES = [
  {
    title: "Federal Reserve – Monetary Policy",
    url: "https://www.federalreserve.gov/aboutthefed/fedexplained/monetary-policy.htm",
  },
  {
    title: "Bureau of Labor Statistics – Consumer Price Index",
    url: "https://www.bls.gov/cpi/",
  },
  {
    title: "Bureau of Labor Statistics – Employment Situation",
    url: "https://www.bls.gov/news.release/empsit.htm",
  },
  {
    title: "Bureau of Economic Analysis – GDP",
    url: "https://www.bea.gov/data/gdp/gross-domestic-product",
  },
  {
    title: "Bureau of Economic Analysis – PCE Price Index",
    url: "https://www.bea.gov/data/personal-consumption-expenditures-price-index",
  },
  {
    title: "SEC – Beginners' Guide to Financial Statements",
    url: "https://www.sec.gov/reportspubs/investor-publications/investorpubsbegfinstmtguidehtm.html",
  },
  {
    title: "EIA – Weekly Petroleum Status Report",
    url: "https://www.eia.gov/petroleum/supply/weekly/index.php",
  },
  {
    title: "Saxo Bank – Fundamental Analysis",
    url: "https://www.home.saxo/learn/guides/trading-strategies/how-and-when-to-use-fundamental-analysis",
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
    "Fundamental Analysis",
    "Forex Fundamental Analysis",
    "Economic Indicators",
    "Economic Calendar",
    "Interest Rates",
    "Inflation",
    "Monetary Policy",
    "Stock Valuation",
    "Financial Markets",
    "Trading Education",
  ],

  keywords: [
    "what is fundamental analysis",
    "fundamental analysis",
    "fundamental analysis in trading",
    "fundamental analysis for beginners",
    "fundamental analysis forex",
    "forex fundamental analysis",
    "how to use fundamental analysis",
    "how fundamental analysis works",
    "fundamental analysis of stocks",
    "fundamental analysis of gold",
    "fundamental analysis tools",
    "types of fundamental analysis",
    "fundamental analysis vs technical analysis",
    "economic indicators for trading",
    "how to read an economic calendar",
    "how to analyze forex news",
    "interest rates and forex",
    "inflation and financial markets",
    "economic news trading",
    "intrinsic value of stocks",
    "financial statement analysis",
    "stock valuation ratios",
    "quantitative and qualitative analysis",
    "top down fundamental analysis",
    "bottom up fundamental analysis",
    "learn fundamental analysis",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Fundamental Analysis",
    },
    {
      "@type": "Thing",
      name: "Economic Indicators",
    },
    {
      "@type": "Thing",
      name: "Monetary Policy",
    },
    {
      "@type": "Thing",
      name: "Interest Rates",
    },
    {
      "@type": "Thing",
      name: "Inflation",
    },
    {
      "@type": "Thing",
      name: "Financial Markets",
    },
    {
      "@type": "Thing",
      name: "Financial Statement Analysis",
    },
  ],

  sources: SOURCES,
};

export const metadata = createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "definition",
    label: "What Is Fundamental Analysis?",
  },
  {
    id: "intrinsic-value",
    label: "Intrinsic Value and Fair Value",
  },
  {
    id: "analysis-types",
    label: "Types of Fundamental Analysis",
  },
  {
    id: "market-drivers",
    label: "Key Fundamental Market Drivers",
  },
  {
    id: "monetary-policy",
    label: "Central Banks and Interest Rates",
  },
  {
    id: "economic-indicators",
    label: "Major Economic Indicators",
  },
  {
    id: "economic-calendar",
    label: "How to Read an Economic Calendar",
  },
  {
    id: "market-expectations",
    label: "Market Expectations and Priced-In News",
  },
  {
    id: "forex-analysis",
    label: "Fundamental Analysis in Forex",
  },
  {
    id: "gold-analysis",
    label: "Fundamental Analysis of Gold",
  },
  {
    id: "oil-analysis",
    label: "Fundamental Analysis of Oil",
  },
  {
    id: "stock-analysis",
    label: "Fundamental Analysis of Stocks",
  },
  {
    id: "stock-valuation",
    label: "Stock Valuation Metrics",
  },
  {
    id: "market-indices",
    label: "Fundamental Analysis of Indices",
  },
  {
    id: "practical-examples",
    label: "Economic Data Analysis Examples",
  },
  {
    id: "technical-vs-fundamental",
    label: "Fundamental vs Technical Analysis",
  },
  {
    id: "advantages-limitations",
    label: "Advantages and Limitations",
  },
  {
    id: "news-risk",
    label: "Risks of Trading Economic News",
  },
  {
    id: "learning-path",
    label: "How to Learn Fundamental Analysis",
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
    question: "What is fundamental analysis in simple terms?",
    answer:
      "Fundamental analysis is the study of economic, financial and other underlying factors that influence asset values and financial market movements. These factors include interest rates, inflation, economic growth, corporate earnings and supply-and-demand conditions.",
  },
  {
    question: "Why is fundamental analysis important in trading?",
    answer:
      "Fundamental analysis helps traders understand the underlying drivers of market movements, changes in economic expectations and factors that may influence currencies, commodities, stocks and other financial assets.",
  },
  {
    question: "What are the most important fundamental indicators?",
    answer:
      "Major economic indicators include interest rates, inflation measures such as CPI and PCE, gross domestic product, employment data, unemployment, purchasing managers' indices and retail sales. For stocks, earnings, revenue and cash flow are also important.",
  },
  {
    question: "What is the difference between fundamental and technical analysis?",
    answer:
      "Fundamental analysis examines economic and financial factors influencing an asset, while technical analysis studies price movements, chart patterns, trends and market indicators.",
  },
  {
    question: "Is fundamental analysis better than technical analysis?",
    answer:
      "Neither approach is universally better. Fundamental analysis provides economic and valuation context, while technical analysis focuses on observable market behavior. The two methods can complement each other.",
  },
  {
    question: "How does fundamental analysis work in forex trading?",
    answer:
      "Forex fundamental analysis compares the economic conditions, monetary policies, inflation, growth and interest rate expectations of the economies represented by the currencies in a currency pair.",
  },
  {
    question: "Do higher interest rates always strengthen a currency?",
    answer:
      "No. Higher relative interest rates may support a currency in certain conditions, but the actual response also depends on market expectations, inflation, growth, risk sentiment and monetary policies in other economies.",
  },
  {
    question: "Why can markets fall after positive economic news?",
    answer:
      "The positive news may already be reflected in prices, may fall short of market expectations or may be accompanied by other developments. Market reactions depend on new information relative to what participants previously expected.",
  },
  {
    question: "What do actual, forecast and previous mean in an economic calendar?",
    answer:
      "Previous refers to the earlier economic reading, forecast represents estimated expectations before publication, and actual is the newly reported value. Previous readings may also be revised.",
  },
  {
    question: "Is fundamental analysis only about economic news?",
    answer:
      "No. It also includes monetary and fiscal policy, financial statements, corporate performance, asset valuations, geopolitical developments and supply-and-demand analysis.",
  },
  {
    question: "Can fundamental analysis be used for short-term trading?",
    answer:
      "Fundamental information can influence both short-term market movements and longer-term trends. However, trading around economic announcements may involve increased volatility, wider spreads and execution risks.",
  },
  {
    question: "Can fundamental analysis predict markets with certainty?",
    answer:
      "No. Fundamental analysis involves changing information, expectations and valuation assumptions. It cannot guarantee future market direction, price targets or profitable trading outcomes.",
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
   FEATURED PARTNER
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
        "[Fundamental Analysis EN Partner]",
        error.message
      );

      return null;
    }

    return data as FeaturedBroker | null;
  } catch (error) {
    console.error(
      "[Fundamental Analysis EN Partner]",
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
   REUSABLE UI
========================================================= */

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
                key={index}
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
              className="border-t border-slate-200 even:bg-slate-50/70"
            >
              {row.map((cell, columnIndex) => (
                <td
                  key={columnIndex}
                  className={`break-words px-2.5 py-3.5 align-middle !text-[12px] leading-6 text-slate-700 sm:px-5 sm:py-4 sm:!text-[15px] ${
                    columnIndex === 0
                      ? "!text-left font-semibold"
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

function InfoCard({
  title,
  subtitle,
  icon,
  children,
  color = "#102747",
}: {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  children: ReactNode;
  color?: string;
}) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-5">
      {icon && (
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
          {icon}
        </div>
      )}

      <div
        style={{ color }}
        className="text-sm font-black leading-6 sm:text-base"
      >
        {title}
      </div>

      {subtitle && (
        <div className="mt-1 text-[10px] leading-5 text-slate-500 sm:text-xs">
          {subtitle}
        </div>
      )}

      <div className="mt-3 text-xs leading-7 text-slate-600 sm:text-sm">
        {children}
      </div>
    </div>
  );
}

function ReadingLink({
  href,
  title,
  description,
}: {
  href: string;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="group flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50/40 sm:p-4"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
        <BookOpen size={19} />
      </span>

      <div className="min-w-0 flex-1">
        <div className="text-xs font-black leading-6 text-[#102747] sm:text-sm">
          {title}
        </div>

        <div className="mt-1 text-[11px] leading-5 text-slate-500 sm:text-xs">
          {description}
        </div>
      </div>

      <ArrowRight
        size={16}
        className="shrink-0 text-[#176ac8] transition group-hover:translate-x-1"
      />
    </Link>
  );
}

function MetricCard({
  label,
  value,
  description,
  color = "#176ac8",
}: {
  label: string;
  value: string;
  description?: string;
  color?: string;
}) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-5">
      <div className="text-[11px] leading-5 text-slate-500 sm:text-xs">
        {label}
      </div>

      <div
        dir="ltr"
        style={{ color }}
        className="mt-2 text-lg font-black tabular-nums sm:text-2xl"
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

/* =========================================================
   QUICK SUMMARY
========================================================= */

function QuickSummary() {
  const items = [
    {
      title: "Main Objective",
      value: "Understand Market Drivers",
      icon: Target,
    },
    {
      title: "Core Information",
      value: "Economic and Financial Data",
      icon: BarChart3,
    },
    {
      title: "Primary Tools",
      value: "News and Economic Indicators",
      icon: CalendarDays,
    },
    {
      title: "Nature of Results",
      value: "Estimates and Probabilities",
      icon: ShieldCheck,
    },
  ];

  return (
    <Panel
      title="Fundamental Analysis at a Glance"
      icon={<Globe2 size={21} />}
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-5"
            >
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-[#176ac8]">
                <Icon size={22} />
              </div>

              <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-xs">
                {item.title}
              </div>

              <div className="mt-1 text-xs font-black leading-6 text-[#102747] sm:text-sm">
                {item.value}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   INTRINSIC VALUE VISUAL
========================================================= */

function IntrinsicValueVisual() {
  return (
    <Panel
      title="Market Price vs Estimated Intrinsic Value"
      icon={<Scale size={21} />}
      footnote="Hypothetical valuation example. The estimated intrinsic value is not an established or guaranteed future market price."
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="text-center text-sm font-black text-[#102747]">
            Market Price and Estimated Value
          </div>

          <div
            dir="ltr"
            className="mt-5 grid h-[190px] grid-cols-2 items-end gap-8 border-b border-slate-300 px-5"
          >
            <div className="flex h-full flex-col items-center justify-end text-center">
              <div className="mb-2 text-xl font-black text-[#176ac8]">
                $80
              </div>

              <div className="h-[104px] w-full max-w-[95px] rounded-t-lg bg-[#176ac8]" />
            </div>

            <div className="flex h-full flex-col items-center justify-end text-center">
              <div className="mb-2 text-xl font-black text-[#b5892f]">
                $100
              </div>

              <div className="h-[130px] w-full max-w-[95px] rounded-t-lg bg-[#c99c40]" />
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3 text-center text-xs font-bold text-slate-600">
            <span>Market Price</span>
            <span>Estimated Value</span>
          </div>
        </div>

        <div className="grid gap-3">
          <MetricCard
            label="Hypothetical Market Price"
            value="$80"
          />

          <MetricCard
            label="Estimated Intrinsic Value"
            value="$100"
            color="#b5892f"
          />

          <MetricCard
            label="Discount to Estimated Value"
            value="20%"
            color="#059669"
            description="Not a guaranteed investment return"
          />
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   ANALYSIS TYPES
========================================================= */

function AnalysisTypesVisual() {
  const groups = [
    {
      title: "Quantitative Analysis",
      icon: <Calculator size={21} />,
      items: [
        "Revenue and earnings",
        "Financial valuation ratios",
        "Inflation and economic growth",
        "Interest rates and debt levels",
      ],
    },
    {
      title: "Qualitative Analysis",
      icon: <Building2 size={21} />,
      items: [
        "Management quality",
        "Competitive advantages",
        "Political and regulatory conditions",
        "Investor confidence and expectations",
      ],
    },
  ];

  return (
    <Panel
      title="Quantitative vs Qualitative Fundamental Analysis"
      icon={<Layers3 size={21} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {groups.map((group) => (
          <InfoCard
            key={group.title}
            title={group.title}
            icon={group.icon}
          >
            <div className="space-y-2">
              {group.items.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 border-b border-slate-100 pb-2 last:border-0"
                >
                  <CheckCircle2
                    size={14}
                    className="shrink-0 text-[#176ac8]"
                  />

                  {item}
                </div>
              ))}
            </div>
          </InfoCard>
        ))}
      </div>
    </Panel>
  );
}

function AnalysisDirectionVisual() {
  const methods = [
    {
      title: "Top-Down Analysis",
      steps: [
        "Global and Domestic Economy",
        "Industry or Economic Sector",
        "Individual Company or Asset",
      ],
    },
    {
      title: "Bottom-Up Analysis",
      steps: [
        "Individual Company or Asset",
        "Industry and Competitors",
        "Broader Economic Environment",
      ],
    },
  ];

  return (
    <Panel
      title="Top-Down vs Bottom-Up Fundamental Analysis"
      icon={<Layers3 size={21} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {methods.map((method) => (
          <div
            key={method.title}
            className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
          >
            <div className="text-center text-sm font-black text-[#102747] sm:text-base">
              {method.title}
            </div>

            <div className="mt-5 space-y-2">
              {method.steps.map((step, index) => (
                <div key={step}>
                  <div
                    className={`rounded-lg px-3 py-3 text-center text-xs font-bold sm:text-sm ${
                      index === 0
                        ? "bg-[#102747] text-white"
                        : "bg-[#edf4fc] text-[#176ac8]"
                    }`}
                  >
                    {step}
                  </div>

                  {index < method.steps.length - 1 && (
                    <div className="py-1 text-center text-lg font-black text-[#b5892f]">
                      ↓
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   FUNDAMENTAL MARKET DRIVERS
========================================================= */

function MarketDrivers() {
  const items = [
    {
      title: "Interest Rates",
      description:
        "Influence borrowing costs, financial conditions and asset valuations.",
      icon: Landmark,
    },
    {
      title: "Inflation",
      description:
        "Affects purchasing power and expectations about monetary policy.",
      icon: Percent,
    },
    {
      title: "Economic Growth",
      description:
        "Describes changes in production, demand and economic activity.",
      icon: TrendingUp,
    },
    {
      title: "Labor Markets",
      description:
        "Provide information about employment, unemployment and wages.",
      icon: Building2,
    },
    {
      title: "Supply and Demand",
      description:
        "Influence market balances, particularly in commodity markets.",
      icon: Scale,
    },
    {
      title: "Geopolitical Risk",
      description:
        "Can change investor confidence, expectations and capital flows.",
      icon: Globe2,
    },
  ];

  return (
    <Panel
      title="Six Major Fundamental Market Drivers"
      icon={<Globe2 size={21} />}
    >
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <InfoCard
              key={item.title}
              title={item.title}
              icon={<Icon size={22} />}
            >
              {item.description}
            </InfoCard>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   MONETARY POLICY VISUAL
========================================================= */

function MonetaryPolicyVisual() {
  return (
    <Panel
      title="How Monetary Policy Influences Financial Markets"
      icon={<Landmark size={21} />}
    >
      <div className="mx-auto max-w-3xl">
        <div className="rounded-xl bg-[#102747] p-4 text-center text-sm font-black text-white sm:text-base">
          Central Bank Decisions and Policy Expectations
        </div>

        <div className="py-2 text-center text-2xl font-black text-[#b5892f]">
          ↓
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-center">
            <div className="text-xs font-black text-[#176ac8] sm:text-sm">
              Interest Rates and Yields
            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-600">
              Changes in financing costs and available returns
            </div>
          </div>

          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-center">
            <div className="text-xs font-black text-[#176ac8] sm:text-sm">
              Expectations and Financial Conditions
            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-600">
              Changes in market expectations and risk assessments
            </div>
          </div>
        </div>

        <div className="py-2 text-center text-2xl font-black text-[#b5892f]">
          ↓
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {[
            "Currencies",
            "Stocks",
            "Gold",
            "Bonds",
          ].map((item) => (
            <div
              key={item}
              className="rounded-lg border border-slate-200 bg-white p-3.5 text-center text-xs font-black text-[#102747] sm:text-sm"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

function InterestRateExample() {
  return (
    <Panel
      title="Understanding Interest Rate Changes and Basis Points"
      icon={<Percent size={21} />}
      footnote="Hypothetical interest rate change for educational purposes. It does not represent a current central bank decision."
    >
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
        <MetricCard
          label="Previous Rate"
          value="4.00%"
        />

        <MetricCard
          label="New Rate"
          value="4.25%"
          color="#059669"
        />

        <MetricCard
          label="Rate Change"
          value="+25 bps"
          color="#b5892f"
        />
      </div>

      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-3.5 text-center sm:p-5">
        <div className="text-xs font-black text-[#102747] sm:text-sm">
          One Hundred Basis Points Equal One Percentage Point
        </div>

        <div className="mt-2 text-sm font-black text-[#176ac8] sm:text-lg">
          25 bps = 0.25 percentage points
        </div>
      </div>
    </Panel>
  );
}

function InterestRatesCard() {
  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-[#dce5ed] bg-[#f4f8fc]">
      <div className="flex flex-col items-start gap-4 p-4 sm:p-6 md:flex-row md:items-center">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#102747] text-[#e1b95c]">
          <Landmark size={28} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-sm font-black text-[#102747] sm:text-lg">
            Global Central Bank Interest Rates
          </div>

          <p className="!mb-0 mt-2 text-xs leading-7 text-slate-600 sm:text-sm">
            Explore benchmark interest rates, central bank
            decisions and upcoming monetary policy meetings
            across major global economies.
          </p>
        </div>

        <Link
          href={LINKS.interestRates}
          className="flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-5 py-3 !text-xs font-black !text-white !no-underline hover:bg-blue-700 md:w-auto"
        >
          View Interest Rates
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}

/* =========================================================
   ECONOMIC INDICATORS
========================================================= */

function EconomicIndicatorsTable() {
  return (
    <Panel
      title="Key Economic Indicators for Fundamental Analysis"
      icon={<BarChart3 size={21} />}
      footnote="Publication schedules, definitions and calculation methods can differ across economies. Market reactions depend on context and expectations."
    >
      <DataTable
        headers={[
          "Economic Indicator",
          "Abbreviation",
          "What It Measures",
        ]}
        rows={[
          [
            "Interest Rate Decision",
            "Policy Rate",
            "Monetary policy stance",
          ],
          [
            "Consumer Price Index",
            "CPI",
            "Changes in consumer prices",
          ],
          [
            "Producer Price Index",
            "PPI",
            "Changes in producer prices",
          ],
          [
            "Personal Consumption Expenditures",
            "PCE Price Index",
            "Changes in consumer expenditure prices",
          ],
          [
            "Gross Domestic Product",
            "GDP",
            "Economic output and activity",
          ],
          [
            "Nonfarm Payrolls",
            "NFP",
            "Changes in US nonfarm payroll employment",
          ],
          [
            "Unemployment Rate",
            "Unemployment",
            "Unemployment within the labor force",
          ],
          [
            "Average Hourly Earnings",
            "AHE",
            "Changes in hourly earnings",
          ],
          [
            "Purchasing Managers' Index",
            "PMI",
            "Business activity conditions",
          ],
          [
            "Retail Sales",
            "Retail Sales",
            "Retail spending activity",
          ],
          [
            "Consumer Confidence",
            "Confidence Index",
            "Consumer assessments and expectations",
          ],
          [
            "Trade Balance",
            "Trade Balance",
            "Difference between exports and imports",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   INFLATION VISUAL
========================================================= */

function InflationVisual() {
  const values = [
    {
      label: "Period 1",
      value: 5,
    },
    {
      label: "Period 2",
      value: 4,
    },
    {
      label: "Period 3",
      value: 3.5,
    },
    {
      label: "Period 4",
      value: 3,
    },
  ];

  return (
    <Panel
      title="Falling Inflation Does Not Necessarily Mean Falling Prices"
      icon={<TrendingDown size={21} />}
      footnote="Hypothetical positive inflation rates illustrating the difference between disinflation and deflation."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
        <div
          dir="ltr"
          className="grid h-[200px] grid-cols-4 items-end gap-3 border-b border-slate-300 px-2 sm:gap-6 sm:px-6"
        >
          {values.map((item) => (
            <div
              key={item.label}
              className="flex h-full min-w-0 flex-col items-center justify-end"
            >
              <div className="mb-2 text-sm font-black text-[#176ac8] sm:text-lg">
                {item.value}%
              </div>

              <div
                style={{
                  height: `${item.value * 30}px`,
                }}
                className="w-full max-w-[95px] rounded-t-lg bg-gradient-to-t from-[#176ac8] to-[#65a4df]"
              />
            </div>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-4 gap-2 text-center">
          {values.map((item) => (
            <div
              key={item.label}
              className="text-[10px] font-semibold leading-5 text-slate-500 sm:text-xs"
            >
              {item.label}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-blue-100 bg-blue-50 p-3.5 text-xs leading-7 text-blue-900 sm:text-sm">
        Inflation declining from 5% to 3% means that the
        general price level is increasing more slowly
        over the relevant comparison periods. It does not
        mean that prices have returned to their previous levels.
      </div>
    </Panel>
  );
}

/* =========================================================
   ECONOMIC CALENDAR EXAMPLE
========================================================= */

function EconomicCalendarExample() {
  const rows = [
    {
      currency: "USD",
      event: "Annual CPI",
      actual: "3.3%",
      forecast: "3.1%",
      previous: "3.4%",
      importance: 3,
      surprise: "above",
    },
    {
      currency: "USD",
      event: "Nonfarm Payrolls",
      actual: "220K",
      forecast: "150K",
      previous: "200K",
      importance: 3,
      surprise: "above",
    },
    {
      currency: "EUR",
      event: "GDP Growth",
      actual: "0.2%",
      forecast: "0.3%",
      previous: "0.1%",
      importance: 2,
      surprise: "below",
    },
    {
      currency: "GBP",
      event: "Retail Sales",
      actual: "0.4%",
      forecast: "0.4%",
      previous: "0.2%",
      importance: 2,
      surprise: "equal",
    },
  ];

  return (
    <Panel
      title="How to Read an Economic Calendar: Example"
      icon={<CalendarDays size={21} />}
      footnote="All figures are hypothetical. Colors indicate whether a numerical reading exceeded or fell below its forecast, not whether a currency should rise or fall."
    >
      <div className="hidden overflow-hidden rounded-xl border border-slate-200 bg-white md:block">
        <table
          dir="ltr"
          className="!m-0 w-full border-collapse"
        >
          <thead>
            <tr className="bg-[#eaf0f7]">
              {[
                "Economic Event",
                "Currency",
                "Impact",
                "Previous",
                "Forecast",
                "Actual",
              ].map((header, index) => (
                <th
                  key={header}
                  scope="col"
                  className={`px-3 py-4 !text-[13px] font-black !text-[#102747] ${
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
            {rows.map((row) => (
              <tr
                key={row.event}
                className="border-t border-slate-200 even:bg-slate-50/60"
              >
                <td className="px-3 py-4 !text-left text-sm font-semibold text-[#102747]">
                  {row.event}
                </td>

                <td className="px-3 py-4 !text-center text-sm font-bold">
                  {row.currency}
                </td>

                <td className="px-3 py-4 !text-center">
                  <div
                    aria-label={
                      row.importance === 3
                        ? "High impact"
                        : "Medium impact"
                    }
                    className="flex justify-center gap-1"
                  >
                    {Array.from(
                      { length: 3 },
                      (_, index) => (
                        <span
                          key={index}
                          className={`h-2.5 w-2.5 rounded-full ${
                            index < row.importance
                              ? row.importance === 3
                                ? "bg-red-500"
                                : "bg-amber-400"
                              : "bg-slate-200"
                          }`}
                        />
                      )
                    )}
                  </div>
                </td>

                <td className="px-3 py-4 !text-center text-sm font-semibold tabular-nums text-slate-600">
                  {row.previous}
                </td>

                <td className="px-3 py-4 !text-center text-sm font-semibold tabular-nums text-slate-600">
                  {row.forecast}
                </td>

                <td
                  className={`px-3 py-4 !text-center text-sm font-black tabular-nums ${
                    row.surprise === "above"
                      ? "text-emerald-700"
                      : row.surprise === "below"
                        ? "text-red-700"
                        : "text-[#102747]"
                  }`}
                >
                  {row.actual}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-2.5 md:hidden">
        {rows.map((row) => (
          <div
            key={row.event}
            className="rounded-xl border border-slate-200 bg-white p-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-black leading-6 text-[#102747]">
                {row.event}
              </div>

              <span className="rounded-md bg-[#edf4fc] px-2 py-1 text-[10px] font-black text-[#176ac8]">
                {row.currency}
              </span>
            </div>

            <div className="mt-1 text-[10px] text-slate-500">
              {row.importance === 3
                ? "High Impact"
                : "Medium Impact"}
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg bg-slate-50 p-2">
                <div className="text-[10px] text-slate-500">
                  Previous
                </div>

                <div className="mt-1 text-xs font-bold tabular-nums text-slate-700">
                  {row.previous}
                </div>
              </div>

              <div className="rounded-lg bg-blue-50 p-2">
                <div className="text-[10px] text-[#176ac8]">
                  Forecast
                </div>

                <div className="mt-1 text-xs font-bold tabular-nums text-[#176ac8]">
                  {row.forecast}
                </div>
              </div>

              <div
                className={`rounded-lg p-2 ${
                  row.surprise === "above"
                    ? "bg-emerald-50 text-emerald-700"
                    : row.surprise === "below"
                      ? "bg-red-50 text-red-700"
                      : "bg-slate-50 text-[#102747]"
                }`}
              >
                <div className="text-[10px]">
                  Actual
                </div>

                <div className="mt-1 text-xs font-black tabular-nums">
                  {row.actual}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap justify-center gap-4 text-[11px]">
        <span className="flex items-center gap-1.5 text-emerald-700">
          <span className="h-2 w-2 rounded-full bg-emerald-600" />
          Above Forecast
        </span>

        <span className="flex items-center gap-1.5 text-red-700">
          <span className="h-2 w-2 rounded-full bg-red-600" />
          Below Forecast
        </span>

        <span className="flex items-center gap-1.5 text-slate-600">
          <span className="h-2 w-2 rounded-full bg-slate-500" />
          In Line with Forecast
        </span>
      </div>
    </Panel>
  );
}

/* =========================================================
   ECONOMIC CALENDAR TOOL CARD
========================================================= */

function EconomicCalendarCard() {
  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-[#29415e] bg-gradient-to-r from-[#174572] via-[#102747] to-[#0b1d31] shadow-sm">
      <div className="h-[2px] bg-gradient-to-r from-[#e1b95c] to-[#b5892f]" />

      <div className="grid items-center gap-5 p-4 sm:p-6 lg:grid-cols-[1fr_280px]">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs font-bold text-[#e1b95c]">
            <CalendarDays size={19} />
            Broker Alarab Trading Tools
          </div>

          <div className="mt-3 text-lg font-black text-white sm:text-2xl">
            Explore the Economic Calendar
          </div>

          <p className="!mb-0 mt-3 text-xs leading-7 text-blue-100 sm:text-sm">
            Follow scheduled economic releases, interest
            rate decisions and market-moving events across
            major economies. Compare previous, forecast
            and actual data using your preferred time zone.
          </p>

          <Link
            href={LINKS.calendar}
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#ffd84a] to-[#ffbd00] px-5 py-3 !text-xs font-black !text-[#102747] !no-underline hover:brightness-105 sm:!text-sm"
          >
            View Economic Calendar
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="rounded-xl border border-white/15 bg-white/5 p-4">
          {[
            {
              title: "Economic Data Releases",
              icon: CalendarDays,
            },
            {
              title: "Central Bank Decisions",
              icon: Landmark,
            },
            {
              title: "Forecast and Actual Data",
              icon: BarChart3,
            },
            {
              title: "Local Event Times",
              icon: Clock3,
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-center gap-3 border-b border-white/10 py-3 last:border-b-0"
              >
                <Icon
                  size={17}
                  className="shrink-0 text-[#e1b95c]"
                />

                <span className="text-xs font-bold text-white">
                  {item.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   MARKET EXPECTATIONS
========================================================= */

function MarketReactionChart({
  reversal,
}: {
  reversal: boolean;
}) {
  const points = reversal
    ? "15,150 45,120 75,131 105,78 135,90 170,36 190,30 215,85 246,65 270,121 300,110 335,151"
    : "15,140 45,125 75,140 105,116 135,132 170,122 188,66 215,85 246,45 270,60 300,35 335,25";

  return (
    <svg
      viewBox="0 0 350 185"
      role="img"
      aria-label={
        reversal
          ? "Hypothetical price decline following a previously anticipated positive release"
          : "Hypothetical positive price reaction to an economic surprise"
      }
      style={{ direction: "ltr" }}
      className="!m-0 !block w-full rounded-lg"
    >
      <rect
        width="350"
        height="185"
        rx="10"
        fill="#f5f8fb"
      />

      <rect
        x="170"
        y="5"
        width="175"
        height="160"
        fill={reversal ? "#ef4444" : "#10b981"}
        opacity=".06"
      />

      {[40, 80, 120, 160].map((y) => (
        <line
          key={y}
          x1="12"
          x2="338"
          y1={y}
          y2={y}
          stroke="#dce4ed"
        />
      ))}

      <line
        x1="170"
        x2="170"
        y1="22"
        y2="160"
        stroke="#b5892f"
        strokeDasharray="5 4"
        strokeWidth="2"
      />

      <polyline
        points={points}
        fill="none"
        stroke={reversal ? "#176ac8" : "#059669"}
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      <text
        x="170"
        y="15"
        textAnchor="middle"
        fontSize="11"
        fontWeight="700"
        fill="#a16207"
      >
        RELEASE
      </text>

      <text
        x="90"
        y="178"
        textAnchor="middle"
        fontSize="10"
        fill="#64748b"
      >
        BEFORE NEWS
      </text>

      <text
        x="260"
        y="178"
        textAnchor="middle"
        fontSize="10"
        fill="#64748b"
      >
        AFTER NEWS
      </text>
    </svg>
  );
}

function MarketExpectationsVisual() {
  return (
    <Panel
      title="Different Market Reactions to Economic News"
      icon={<Activity size={21} />}
      footnote="Conceptual price illustrations, not historical data or predictions of future market behavior."
    >
      <div className="grid gap-3 md:grid-cols-2">
        <InfoCard
          title="Positive Economic Surprise"
          color="#047857"
        >
          <MarketReactionChart reversal={false} />

          <p className="!mb-0 mt-3">
            Unexpected information may lead market
            participants to reassess valuations and
            move prices beyond their previous range.
          </p>
        </InfoCard>

        <InfoCard
          title="Positive News Already Priced In"
          color="#b91c1c"
        >
          <MarketReactionChart reversal />

          <p className="!mb-0 mt-3">
            Price may decline after an anticipated
            positive release if the result provides
            little additional favorable information or
            other market conditions change.
          </p>
        </InfoCard>
      </div>
    </Panel>
  );
}

/* =========================================================
   FEATURED PARTNER CARD
========================================================= */

function FeaturedPartnerCard({
  broker,
}: {
  broker: FeaturedBroker | null;
}) {
  if (!broker) return null;

  const accountUrl = getSafeExternalUrl(
    broker.real_account_url
  );

  const displayName =
    broker.name_en || broker.name || "Exness";

  return (
    <aside
      dir="ltr"
      aria-label="Broker Alarab promotional partner"
      className="my-6 overflow-hidden rounded-2xl border border-[#29415e] bg-gradient-to-r from-[#174572] via-[#102747] to-[#0b1d31] shadow-md sm:my-8"
    >
      <div className="h-[2px] bg-gradient-to-r from-[#e1b95c] via-[#f6d979] to-[#9d792c]" />

      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3.5 py-2.5 sm:px-5">
        <div className="flex items-center gap-2">
          <Star
            size={16}
            className="shrink-0 fill-[#e1b95c] text-[#e1b95c]"
          />

          <span className="text-xs font-black text-[#f1d78a] sm:text-sm">
            Meet Our Featured Partner
          </span>
        </div>

        <span className="rounded-full border border-white/15 bg-white/5 px-2 py-1 text-[10px] text-slate-300">
          Advertisement
        </span>
      </div>

      <div className="grid grid-cols-2 items-center gap-3 p-3.5 sm:grid-cols-[145px_minmax(0,1fr)_180px] sm:gap-5 sm:p-5">
        <Link
          href={LINKS.exness}
          className="flex h-[80px] min-w-0 items-center justify-center overflow-hidden rounded-xl bg-white px-3 !no-underline sm:h-[85px]"
        >
          {broker.logo ? (
            <img
              src={broker.logo}
              alt={`${displayName} logo`}
              loading="lazy"
              decoding="async"
              className="!m-0 !block !h-[60px] !w-[125px] !max-w-full !rounded-none object-contain"
            />
          ) : (
            <span className="font-black text-[#102747]">
              {displayName}
            </span>
          )}
        </Link>

        <div className="hidden min-w-0 sm:block">
          <div className="text-lg font-black text-white">
            {displayName}
          </div>

          <div className="mt-1 text-xs leading-6 text-blue-100 lg:text-sm">
            Explore available trading accounts, platforms
            and applicable trading conditions.
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-2">
          {accountUrl && (
            <a
              href={accountUrl}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#ffd84a] to-[#ffbd00] px-2 py-2.5 !text-[12px] font-black !text-[#102747] !no-underline hover:brightness-105"
            >
              Open Account
              <ArrowRight size={15} />
            </a>
          )}

          <Link
            href={LINKS.exness}
            className="flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-2 py-2.5 !text-[12px] font-bold !text-white !no-underline hover:bg-white/10"
          >
            Read Review
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 px-3.5 py-2.5 text-center text-[10px] leading-5 text-slate-300">
        Promotional placement independent of editorial content.
        Broker Alarab may receive compensation through
        referral links. Leveraged trading involves a risk
        of capital loss.
      </div>
    </aside>
  );
}

/* =========================================================
   FOREX FUNDAMENTAL ANALYSIS
========================================================= */

function ForexComparisonVisual() {
  const economies = [
    {
      flag: "🇪🇺",
      name: "Euro Area",
      currency: "EUR",
      interest: "3.00%",
      inflation: "2.1%",
      growth: "1.0%",
    },
    {
      flag: "🇺🇸",
      name: "United States",
      currency: "USD",
      interest: "4.50%",
      inflation: "3.0%",
      growth: "2.2%",
    },
  ];

  return (
    <Panel
      title="Comparative Forex Fundamental Analysis: EUR/USD"
      icon={<Globe2 size={21} />}
      footnote="All economic readings are hypothetical and are used solely to illustrate comparison between two economies."
    >
      <div className="grid grid-cols-2 gap-3">
        {economies.map((economy) => (
          <div
            key={economy.currency}
            className="rounded-xl border border-slate-200 bg-white p-3.5 text-center sm:p-5"
          >
            <div className="text-3xl">
              {economy.flag}
            </div>

            <div className="mt-2 text-sm font-black text-[#102747] sm:text-base">
              {economy.name}
            </div>

            <div className="mt-1 text-xs font-bold text-[#176ac8]">
              {economy.currency}
            </div>

            <div className="mt-4 space-y-3">
              {[
                {
                  label: "Policy Rate",
                  value: economy.interest,
                },
                {
                  label: "Annual Inflation",
                  value: economy.inflation,
                },
                {
                  label: "Annual Real GDP Growth",
                  value: economy.growth,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg bg-slate-50 p-3"
                >
                  <div className="text-[10px] leading-5 text-slate-500 sm:text-xs">
                    {item.label}
                  </div>

                  <div className="mt-1 text-base font-black tabular-nums text-[#102747] sm:text-lg">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center">
        <div className="text-xs font-bold text-slate-600 sm:text-sm">
          Illustrative Interest Rate Differential in Favor of USD
        </div>

        <div className="mt-2 text-2xl font-black text-[#176ac8] sm:text-3xl">
          1.50 pp
        </div>

        <div className="mt-2 text-[11px] leading-6 text-slate-500">
          Equivalent to 150 basis points. This difference
          alone does not establish the future direction
          of EUR/USD.
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   GOLD FUNDAMENTAL FACTORS
========================================================= */

function GoldFactors() {
  const factors = [
    {
      title: "Federal Reserve Decisions",
      href: LINKS.fedGold,
      description:
        "Changes in monetary policy and expectations about future interest rates.",
    },
    {
      title: "US Inflation",
      href: LINKS.inflationGold,
      description:
        "Inflation expectations, purchasing power and monetary policy implications.",
    },
    {
      title: "Treasury Yields",
      href: LINKS.treasuryGold,
      description:
        "The role of nominal and real yields in gold valuation.",
    },
    {
      title: "US Dollar Index",
      href: LINKS.dxy,
      description:
        "The changing relationship between the dollar and gold prices.",
    },
    {
      title: "Nonfarm Payrolls",
      href: LINKS.nfpGold,
      description:
        "Employment data and its influence on monetary policy expectations.",
    },
    {
      title: "Central Bank Gold Demand",
      href: LINKS.centralBankGold,
      description:
        "Official sector demand and reserve diversification.",
    },
  ];

  return (
    <Panel
      title="Key Fundamental Drivers of Gold Prices"
      icon={<DollarSign size={21} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {factors.map((factor) => (
          <ReadingLink
            key={factor.href}
            {...factor}
          />
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   FINANCIAL STATEMENTS
========================================================= */

function FinancialStatementsGrid() {
  return (
    <Panel
      title="The Main Financial Statements Used in Stock Analysis"
      icon={<Building2 size={21} />}
    >
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        <InfoCard
          title="Income Statement"
          icon={<BarChart3 size={21} />}
        >
          Reports revenue, expenses and net profit or
          loss over a specified reporting period.
        </InfoCard>

        <InfoCard
          title="Balance Sheet"
          icon={<Scale size={21} />}
        >
          Shows assets, liabilities and shareholders'
          equity at a particular reporting date.
        </InfoCard>

        <InfoCard
          title="Cash Flow Statement"
          icon={<DollarSign size={21} />}
        >
          Reports cash movements from operating,
          investing and financing activities.
        </InfoCard>

        <InfoCard
          title="Statement of Equity"
          icon={<Layers3 size={21} />}
        >
          Describes changes in shareholders' equity
          during the relevant financial period.
        </InfoCard>
      </div>
    </Panel>
  );
}

function GrowthChart({
  title,
  previous,
  current,
  currentColor,
}: {
  title: string;
  previous: string;
  current: string;
  currentColor: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="text-center text-sm font-black text-[#102747]">
        {title}
      </div>

      <div className="mt-5 grid h-[190px] grid-cols-2 items-end gap-8 border-b border-slate-300 px-5">
        <div className="flex h-full flex-col items-center justify-end text-center">
          <div className="mb-2 text-sm font-black text-[#102747]">
            {previous}
          </div>

          <div className="h-[120px] w-full max-w-[95px] rounded-t-lg bg-slate-400" />
        </div>

        <div className="flex h-full flex-col items-center justify-end text-center">
          <div className="mb-2 text-sm font-black text-[#102747]">
            {current}
          </div>

          <div
            style={{
              backgroundColor: currentColor,
            }}
            className="h-[144px] w-full max-w-[95px] rounded-t-lg"
          />
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 text-center text-xs text-slate-500">
        <span>Previous Year</span>
        <span>Current Year</span>
      </div>

      <div className="mt-4 rounded-lg bg-emerald-50 p-2.5 text-center text-sm font-black text-emerald-700">
        +20% Growth
      </div>
    </div>
  );
}

function CompanyGrowthVisual() {
  return (
    <Panel
      title="Example of Revenue and Net Income Growth"
      icon={<BarChart3 size={21} />}
      footnote="All data relate to a hypothetical company. Figures are expressed in millions of US dollars."
    >
      <div className="grid gap-3 md:grid-cols-2">
        <GrowthChart
          title="Revenue"
          previous="$100M"
          current="$120M"
          currentColor="#176ac8"
        />

        <GrowthChart
          title="Net Income"
          previous="$10M"
          current="$12M"
          currentColor="#059669"
        />
      </div>

      <div className="mt-3">
        <DataTable
          headers={[
            "Financial Metric",
            "Previous Year",
            "Current Year",
          ]}
          rows={[
            [
              "Revenue",
              "$100M",
              "$120M",
            ],
            [
              "Net Income",
              "$10M",
              "$12M",
            ],
            [
              "Net Profit Margin",
              "10%",
              "10%",
            ],
          ]}
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   STOCK VALUATION METRICS
========================================================= */

function ValuationMetrics() {
  return (
    <Panel
      title="Common Fundamental Stock Valuation Metrics"
      icon={<Calculator size={21} />}
    >
      <DataTable
        headers={[
          "Financial Metric",
          "Abbreviation",
          "Primary Purpose",
        ]}
        rows={[
          [
            "Earnings Per Share",
            "EPS",
            "Earnings attributable to each ordinary share",
          ],
          [
            "Price-to-Earnings Ratio",
            "P/E",
            "Compare share price with earnings per share",
          ],
          [
            "Price-to-Book Ratio",
            "P/B",
            "Compare market price with book value",
          ],
          [
            "Return on Equity",
            "ROE",
            "Assess profitability relative to shareholders' equity",
          ],
          [
            "Net Profit Margin",
            "Net Margin",
            "Measure net income relative to revenue",
          ],
          [
            "Debt-to-Equity Ratio",
            "D/E",
            "Evaluate financing structure and debt exposure",
          ],
          [
            "Free Cash Flow",
            "FCF",
            "Assess cash remaining after capital expenditure",
          ],
          [
            "Dividend Yield",
            "Dividend Yield",
            "Compare annual dividends with the share price",
          ],
        ]}
      />
    </Panel>
  );
}

function StockValuationExample() {
  return (
    <Panel
      title="How to Calculate EPS and the P/E Ratio"
      icon={<Calculator size={21} />}
      footnote="Hypothetical company. The example assumes earnings are fully attributable to ordinary shareholders and the weighted average number of ordinary shares is 10 million."
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        <MetricCard
          label="Annual Net Income"
          value="$12M"
        />

        <MetricCard
          label="Weighted Average Shares"
          value="10M"
        />

        <MetricCard
          label="Earnings Per Share"
          value="$1.20"
          color="#059669"
        />

        <MetricCard
          label="Hypothetical Share Price"
          value="$24"
        />
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <div className="text-xs font-black text-[#102747] sm:text-sm">
            Earnings Per Share
          </div>

          <div className="mt-3 break-words text-sm font-black text-[#176ac8] sm:text-lg">
            EPS = $12,000,000 ÷ 10,000,000
          </div>

          <div className="mt-3 text-2xl font-black text-emerald-700">
            $1.20
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <div className="text-xs font-black text-[#102747] sm:text-sm">
            Price-to-Earnings Ratio
          </div>

          <div className="mt-3 text-sm font-black text-[#176ac8] sm:text-lg">
            P/E = $24 ÷ $1.20
          </div>

          <div className="mt-3 text-2xl font-black text-emerald-700">
            20x
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   PRACTICAL ECONOMIC EXAMPLES
========================================================= */

function InflationSurpriseExample() {
  return (
    <Panel
      title="Example 1: Analyzing a US Inflation Release"
      icon={<Percent size={21} />}
      footnote="Hypothetical economic figures, not current US inflation readings."
    >
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
        <MetricCard
          label="Previous Reading"
          value="3.4%"
          color="#64748b"
        />

        <MetricCard
          label="Market Forecast"
          value="3.1%"
        />

        <MetricCard
          label="Actual Reading"
          value="3.3%"
          color="#b5892f"
        />
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <div className="text-xs font-black text-emerald-800 sm:text-sm">
            Compared with Previous Reading
          </div>

          <div className="mt-2 text-xl font-black text-emerald-700">
            -0.1 pp
          </div>

          <div className="mt-2 text-xs leading-6 text-emerald-800">
            Inflation declined relative to the previous reading.
          </div>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <div className="text-xs font-black text-amber-800 sm:text-sm">
            Compared with Market Expectations
          </div>

          <div className="mt-2 text-xl font-black text-amber-700">
            +0.2 pp
          </div>

          <div className="mt-2 text-xs leading-6 text-amber-800">
            Inflation was higher than expected despite
            declining from its previous level.
          </div>
        </div>
      </div>
    </Panel>
  );
}

function EmploymentExample() {
  return (
    <Panel
      title="Example 2: Interpreting the US Nonfarm Payrolls Report"
      icon={<Building2 size={21} />}
      footnote="All figures are hypothetical. The payroll headline alone does not establish the direction of the US dollar or gold."
    >
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
        <MetricCard
          label="Previous Initial Reading"
          value="200K"
          color="#64748b"
        />

        <MetricCard
          label="Expected Payrolls"
          value="150K"
        />

        <MetricCard
          label="Actual Payrolls"
          value="220K"
          color="#059669"
        />
      </div>

      <div className="mt-4">
        <DataTable
          headers={[
            "Report Component",
            "Forecast",
            "Actual",
          ]}
          rows={[
            [
              "Nonfarm Payrolls",
              "150K",
              "220K",
            ],
            [
              "Unemployment Rate",
              "4.1%",
              "4.3%",
            ],
            [
              "Monthly Wage Growth",
              "0.3%",
              "0.1%",
            ],
          ]}
        />
      </div>

      <div className="mt-3 rounded-xl border border-slate-200 bg-white p-4">
        <div className="text-xs font-black text-[#102747] sm:text-sm">
          Revision to Previous Payrolls
        </div>

        <div className="mt-2 text-center text-xl font-black text-[#b91c1c]">
          200K → 140K
        </div>

        <div className="mt-2 text-center text-xs leading-6 text-slate-600">
          The previous reading was revised downward
          by 60,000 jobs.
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   ADVANTAGES AND LIMITATIONS
========================================================= */

function AdvantagesLimitations() {
  const advantages = [
    "Provides context for financial market movements.",
    "Helps evaluate economic and monetary policy expectations.",
    "Supports asset valuation and company analysis.",
    "Can be applied across major asset classes.",
    "Encourages examination of underlying market drivers.",
    "Can complement technical analysis and risk assessment.",
  ];

  const limitations = [
    "Cannot reliably determine exact market entry timing.",
    "Expected events may already be reflected in prices.",
    "Economic data may be revised after publication.",
    "Valuations depend on assumptions and methodology.",
    "Different fundamental factors may produce conflicting signals.",
    "Unexpected developments can rapidly change the analysis.",
  ];

  return (
    <Panel
      title="Advantages and Limitations of Fundamental Analysis"
      icon={<Scale size={21} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {[
          {
            title: "Advantages",
            items: advantages,
            icon: CheckCircle2,
            border: "border-emerald-200",
            color: "text-emerald-700",
          },
          {
            title: "Limitations",
            items: limitations,
            icon: AlertTriangle,
            border: "border-red-200",
            color: "text-red-700",
          },
        ].map((group) => {
          const Icon = group.icon;

          return (
            <div
              key={group.title}
              className={`rounded-xl border bg-white p-4 sm:p-5 ${group.border}`}
            >
              <div className={`mb-4 flex items-center gap-2 font-black ${group.color}`}>
                <Icon size={20} />
                {group.title}
              </div>

              <div className="space-y-3">
                {group.items.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2"
                  >
                    <Icon
                      size={15}
                      className={`mt-1 shrink-0 ${group.color}`}
                    />

                    <span className="text-xs leading-6 text-slate-700 sm:text-sm">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   NEWS TRADING RISKS
========================================================= */

function NewsRiskVisual() {
  const items = [
    {
      title: "Increased Volatility",
      description:
        "Prices can move rapidly around important economic announcements.",
      icon: Activity,
    },
    {
      title: "Wider Spreads",
      description:
        "The difference between bid and ask prices may increase.",
      icon: Scale,
    },
    {
      title: "Price Slippage",
      description:
        "Orders may execute at prices different from their requested levels.",
      icon: TrendingDown,
    },
    {
      title: "Market Gaps",
      description:
        "Price may move between levels without executable prices at every intermediate point.",
      icon: ChartCandlestick,
    },
  ];

  return (
    <Panel
      title="Major Risks Around Economic News Releases"
      icon={<AlertTriangle size={21} />}
    >
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <InfoCard
              key={item.title}
              title={item.title}
              color="#b91c1c"
              icon={<Icon size={21} />}
            >
              {item.description}
            </InfoCard>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   LEARNING PATH
========================================================= */

function LearningPath() {
  const levels = [
    {
      title: "Stage 1: Understand Economic Fundamentals",
      description:
        "Learn inflation, economic growth, unemployment and interest rate concepts.",
      links: [
        {
          title: "Trading Education",
          href: LINKS.learnTrading,
        },
        {
          title: "Global Interest Rates",
          href: LINKS.interestRates,
        },
      ],
    },
    {
      title: "Stage 2: Read Economic Data",
      description:
        "Understand forecasts, actual readings, previous data and revisions.",
      links: [
        {
          title: "Economic Calendar",
          href: LINKS.calendar,
        },
        {
          title: "Nonfarm Payrolls",
          href: LINKS.nfpGold,
        },
        {
          title: "US Inflation",
          href: LINKS.inflationGold,
        },
      ],
    },
    {
      title: "Stage 3: Study Monetary Policy",
      description:
        "Explore interest rate expectations, central bank decisions and bond yields.",
      links: [
        {
          title: "Federal Reserve Rates",
          href: LINKS.fedRates,
        },
        {
          title: "Treasury Yields",
          href: LINKS.treasuryGold,
        },
        {
          title: "US Dollar Index",
          href: LINKS.dxy,
        },
      ],
    },
    {
      title: "Stage 4: Analyze Individual Asset Classes",
      description:
        "Understand the different fundamental drivers of currencies, commodities and stocks.",
      links: [
        {
          title: "Central Banks and Gold",
          href: LINKS.centralBankGold,
        },
        {
          title: "OPEC and Oil Prices",
          href: LINKS.opec,
        },
      ],
    },
    {
      title: "Stage 5: Combine Analysis and Risk Management",
      description:
        "Connect economic context with market behavior and financial exposure.",
      links: [
        {
          title: "Technical Analysis",
          href: LINKS.technicalAnalysis,
        },
        {
          title: "Forex Risk Management",
          href: LINKS.riskManagement,
        },
        {
          title: "Risk Calculator",
          href: LINKS.riskCalculator,
        },
      ],
    },
  ];

  return (
    <Panel
      title="Fundamental Analysis Learning Roadmap"
      icon={<BookOpen size={21} />}
    >
      <div className="space-y-3">
        {levels.map((level, index) => (
          <div
            key={level.title}
            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:gap-4 sm:p-5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#102747] text-sm font-black text-white sm:h-11 sm:w-11">
              {index + 1}
            </div>

            <div className="min-w-0 flex-1">
              <div className="text-sm font-black leading-6 text-[#102747] sm:text-base">
                {level.title}
              </div>

              <p className="!mb-0 mt-2 text-xs leading-7 text-slate-600 sm:text-sm">
                {level.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {level.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-md bg-[#edf4fc] px-2.5 py-1.5 !text-[11px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-100 sm:!text-xs"
                  >
                    {link.title}
                  </Link>
                ))}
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
      title: "What Is Technical Analysis?",
      href: LINKS.technicalAnalysis,
      description:
        "Learn market structure, technical indicators and chart reading.",
    },
    {
      title: "Forex Risk and Money Management",
      href: LINKS.riskManagement,
      description:
        "Understand risk exposure, position sizing and account drawdown.",
    },
    {
      title: "Federal Reserve Decisions and Gold",
      href: LINKS.fedGold,
      description:
        "Historical analysis of gold price reactions to Fed decisions.",
    },
    {
      title: "US Inflation and Gold Prices",
      href: LINKS.inflationGold,
      description:
        "Explore inflation, monetary policy and gold market behavior.",
    },
    {
      title: "US Nonfarm Payrolls and Gold",
      href: LINKS.nfpGold,
      description:
        "Understand employment reports, wages and data revisions.",
    },
    {
      title: "US Dollar Index (DXY)",
      href: LINKS.dxy,
      description:
        "Learn how the dollar index measures USD performance.",
    },
  ];

  return (
    <Panel
      title="Further Reading on Fundamental Analysis"
      icon={<BookOpen size={21} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2">
        {articles.map((article) => (
          <ReadingLink
            key={article.href}
            {...article}
          />
        ))}
      </div>
    </Panel>
  );
}

function References() {
  return (
    <Panel
      title="Official Sources and Educational References"
      icon={<BookOpen size={21} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2">
        {SOURCES.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50/30"
          >
            <BookOpen
              size={20}
              className="shrink-0 text-[#176ac8]"
            />

            <span className="min-w-0 flex-1 text-xs font-bold leading-6 text-[#102747] sm:text-sm">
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
   MAIN ARTICLE
========================================================= */

export default async function FundamentalAnalysisEnglishPage() {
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
            <Strong>Fundamental analysis</Strong> is a method
            of evaluating financial assets by examining the
            economic, financial and other underlying factors
            that influence their value and market behavior.
          </Paragraph>

          <Paragraph>
            Traders and investors use fundamental analysis
            to understand how interest rates, inflation,
            economic growth, employment, corporate earnings
            and geopolitical developments may affect
            currencies, stocks, commodities and financial indices.
          </Paragraph>

          <Paragraph>
            While technical analysis focuses primarily on
            observable price movements, fundamental analysis
            investigates the conditions and expectations
            that may help explain those movements.
          </Paragraph>

          <Paragraph>
            This comprehensive Broker Alarab guide explains
            how fundamental analysis works, which economic
            indicators matter, how to interpret an economic
            calendar and how fundamental information can be
            applied to forex, gold, oil and stock market analysis.
          </Paragraph>

          <QuickSummary />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="definition"
        eyebrow="Fundamental Analysis Basics"
        title="What Is Fundamental Analysis in Trading?"
      >
        <Paragraph>
          Fundamental analysis is the study of economic,
          financial, political and asset-specific information
          to assess the underlying drivers of financial
          markets and evaluate potential asset valuations.
        </Paragraph>

        <Paragraph>
          Unlike an approach based exclusively on historical
          prices, fundamental analysis considers the
          circumstances influencing the decisions of market
          participants.
        </Paragraph>

        <Paragraph>
          In forex trading, this may involve comparing the
          economic performance and monetary policies of two
          countries. In equity markets, it may involve
          analyzing corporate earnings, debt, cash flow
          and expected business growth.
        </Paragraph>

        <Paragraph>
          In commodity markets, analysts may focus on
          production, inventories, consumption, financing
          conditions and changes in global demand.
        </Paragraph>

        <SubHeading>
          What Is the Purpose of Fundamental Analysis?
        </SubHeading>

        <Paragraph>
          The purpose is to develop an informed understanding
          of the factors influencing an asset, how these
          factors may change and whether existing market
          expectations adequately reflect available information.
        </Paragraph>

        <Paragraph>
          For some assets, particularly equities,
          fundamental analysis can support estimates of
          intrinsic value. For currencies and commodities,
          it often focuses on relative economic conditions,
          supply and demand, and expectations about
          future market developments.
        </Paragraph>

        <Note
          title="Fundamental Analysis Is More Than Following Economic News"
          tone="blue"
        >
          Individual news releases provide only part of
          the fundamental picture. Longer-term economic
          trends, policy expectations, corporate performance
          and asset-specific conditions also influence
          financial markets.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="intrinsic-value"
        eyebrow="Asset Valuation"
        title="Intrinsic Value and Fair Value in Fundamental Analysis"
      >
        <Paragraph>
          Intrinsic value refers to an analytical estimate
          of what an asset may be worth based on selected
          financial information, expected future benefits
          and relevant valuation assumptions.
        </Paragraph>

        <Paragraph>
          Market price, by comparison, represents the
          price at which an asset is currently traded
          or quoted under existing market conditions.
        </Paragraph>

        <IntrinsicValueVisual />

        <Paragraph>
          Suppose a hypothetical stock trades at $80
          while a valuation model estimates its intrinsic
          value at $100. The market price is therefore
          20% below the estimated value.
        </Paragraph>

        <Paragraph>
          This does not establish that the stock will
          eventually reach $100. The valuation model may
          rely on inaccurate assumptions, future earnings
          may change, or investors may continue to value
          the asset differently.
        </Paragraph>

        <SubHeading>
          Does Every Financial Asset Have a Calculable Fair Value?
        </SubHeading>

        <Paragraph>
          Valuation methods vary considerably between asset
          classes. Companies may be evaluated using expected
          earnings, cash flows and comparable valuations,
          while currency and commodity analysis requires
          different economic and market-based considerations.
        </Paragraph>

        <Paragraph>
          Fundamental valuation should therefore be understood
          as an estimate derived from a particular analytical
          framework rather than a single universally correct price.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="analysis-types"
        eyebrow="Fundamental Analysis Methods"
        title="What Are the Different Types of Fundamental Analysis?"
      >
        <Paragraph>
          Fundamental analysis includes several approaches
          that differ according to the information being
          studied and the order in which an asset or
          market is evaluated.
        </Paragraph>

        <AnalysisTypesVisual />

        <SubHeading>Quantitative Fundamental Analysis</SubHeading>

        <Paragraph>
          Quantitative analysis examines measurable
          information such as revenue, earnings, financial
          ratios, economic output, inflation and interest
          rates.
        </Paragraph>

        <Paragraph>
          Numerical measurements make comparisons easier,
          but their interpretation still depends on
          context, accounting methods and underlying
          assumptions.
        </Paragraph>

        <SubHeading>Qualitative Fundamental Analysis</SubHeading>

        <Paragraph>
          Qualitative analysis considers characteristics
          that are difficult to represent through a single
          numerical measurement.
        </Paragraph>

        <Paragraph>
          Examples include management quality, competitive
          positioning, regulatory developments, political
          stability and the credibility of corporate
          or economic expectations.
        </Paragraph>

        <AnalysisDirectionVisual />

        <Paragraph>
          A top-down approach begins with broader economic
          conditions before examining sectors and individual
          assets. A bottom-up approach begins with the
          characteristics of a particular company or asset
          before placing it within the wider economic
          environment.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="market-drivers"
        eyebrow="Economic Market Drivers"
        title="What Factors Are Used in Fundamental Analysis?"
      >
        <Paragraph>
          Financial markets respond to multiple interacting
          forces. Understanding these relationships requires
          more than identifying whether a particular
          economic indicator increased or decreased.
        </Paragraph>

        <MarketDrivers />

        <SubHeading>Macroeconomic Conditions</SubHeading>

        <Paragraph>
          Macroeconomic analysis includes national output,
          inflation, employment, consumer spending,
          industrial activity and international trade.
          Together, these measurements provide information
          about current economic conditions and their
          potential evolution.
        </Paragraph>

        <SubHeading>Monetary and Fiscal Policy</SubHeading>

        <Paragraph>
          Monetary policy concerns the actions of central
          banks to influence interest rates and financial
          conditions, while fiscal policy concerns government
          decisions about taxation, spending and borrowing.
        </Paragraph>

        <Paragraph>
          Both can influence market expectations, financing
          conditions, economic activity and the valuation
          of financial assets.
        </Paragraph>

        <SubHeading>Political and Geopolitical Developments</SubHeading>

        <Paragraph>
          Trade disputes, regulatory changes, elections
          and geopolitical events can alter expectations
          concerning economic growth, capital flows,
          energy supplies and investor risk preferences.
        </Paragraph>

        <Paragraph>
          Their influence varies depending on the specific
          development and how much of its potential
          impact was already anticipated by financial markets.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="monetary-policy"
        eyebrow="Central Bank Analysis"
        title="How Interest Rates and Monetary Policy Affect Markets"
      >
        <Paragraph>
          Central bank decisions are among the most closely
          monitored fundamental developments in forex,
          fixed income, precious metals and equity markets.
        </Paragraph>

        <Paragraph>
          Monetary policy affects financial conditions,
          borrowing costs and expectations about future
          economic activity. These effects can influence
          the valuation of different asset classes.
        </Paragraph>

        <MonetaryPolicyVisual />

        <SubHeading>What Happens When Interest Rates Rise?</SubHeading>

        <Paragraph>
          An increase in benchmark interest rates can
          contribute to tighter financial conditions,
          depending on how the decision affects broader
          market interest rates and expectations.
        </Paragraph>

        <Paragraph>
          Higher relative yields may increase the appeal
          of a particular currency or interest-bearing
          asset in some circumstances. However, exchange
          rates also reflect relative economic performance,
          inflation, risk and future policy expectations.
        </Paragraph>

        <SubHeading>What Happens When Interest Rates Fall?</SubHeading>

        <Paragraph>
          Lower policy rates can ease financing conditions
          and influence economic activity through borrowing
          and spending decisions.
        </Paragraph>

        <Paragraph>
          Nevertheless, rate cuts may also reflect concerns
          about deteriorating growth or financial conditions.
          A rate cut does not automatically establish a
          bullish equity market or bearish currency outlook.
        </Paragraph>

        <InterestRateExample />

        <SubHeading>
          Why Future Interest Rate Expectations Matter
        </SubHeading>

        <Paragraph>
          Market participants frequently adjust their
          expectations before an official policy decision
          takes place.
        </Paragraph>

        <Paragraph>
          Central bank statements, inflation reports
          and employment data may therefore influence
          asset prices even when the current policy
          rate remains unchanged.
        </Paragraph>

        <InterestRatesCard />

        <Paragraph>
          Our{" "}
          <ArticleLink href={LINKS.fedRates}>
            Federal Reserve interest rate page
          </ArticleLink>{" "}
          provides additional information about US monetary
          policy decisions and the benchmark rate relevant
          to US dollar analysis.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="economic-indicators"
        eyebrow="Economic Data"
        title="The Most Important Economic Indicators in Fundamental Analysis"
      >
        <Paragraph>
          Economic indicators are statistical measurements
          used to assess different aspects of an economy.
          They provide information about prices, production,
          employment, spending and other characteristics
          that influence market expectations.
        </Paragraph>

        <EconomicIndicatorsTable />

        <SubHeading>Consumer Price Index (CPI)</SubHeading>

        <Paragraph>
          The Consumer Price Index measures changes in
          the prices of a defined basket of consumer goods
          and services. It is one of the major indicators
          used to monitor inflation.
        </Paragraph>

        <Paragraph>
          Analysts may examine monthly and annual changes,
          headline inflation, core inflation and the
          contributions of individual categories to the
          overall reading.
        </Paragraph>

        <InflationVisual />

        <Paragraph>
          Inflation surprises can influence monetary
          policy expectations and market yields. Their
          impact varies across assets, as explained in
          our analysis of{" "}
          <ArticleLink href={LINKS.inflationGold}>
            US inflation and gold prices
          </ArticleLink>.
        </Paragraph>

        <SubHeading>Producer Price Index (PPI)</SubHeading>

        <Paragraph>
          The Producer Price Index measures changes in
          prices received by producers for goods or
          services within the scope of the relevant
          statistical series.
        </Paragraph>

        <Paragraph>
          Producer price changes can provide information
          about pricing pressures at earlier stages of
          production, although they do not necessarily
          pass through to consumer prices immediately
          or in equal proportions.
        </Paragraph>

        <SubHeading>
          Personal Consumption Expenditures Price Index (PCE)
        </SubHeading>

        <Paragraph>
          The PCE Price Index measures changes in prices
          associated with consumer expenditure.
          The US Federal Reserve uses PCE inflation as
          the reference measure for its longer-run
          price stability objective.
        </Paragraph>

        <SubHeading>Gross Domestic Product (GDP)</SubHeading>

        <Paragraph>
          GDP measures the value of final goods and
          services produced within an economy over a
          specified period.
        </Paragraph>

        <Paragraph>
          Real GDP growth attempts to measure changes
          in economic activity after adjusting for
          price changes.
        </Paragraph>

        <Paragraph>
          Comparisons require attention to reporting
          conventions. Quarter-on-quarter, year-on-year
          and annualized quarterly growth rates describe
          different calculations.
        </Paragraph>

        <SubHeading>Nonfarm Payrolls (NFP)</SubHeading>

        <Paragraph>
          Nonfarm Payrolls measure changes in US nonfarm
          payroll employment through the establishment
          survey. The broader US Employment Situation report
          also provides unemployment, earnings and other
          labor market information.
        </Paragraph>

        <Paragraph>
          The payroll headline is only one component.
          Wage growth, unemployment, labor force
          participation and revisions to previous data
          can alter the overall interpretation.
        </Paragraph>

        <ReadingLink
          href={LINKS.nfpGold}
          title="How US Nonfarm Payrolls Affect Gold"
          description="A detailed explanation of payroll releases, unemployment, wages, revisions and gold price reactions."
        />

        <SubHeading>Purchasing Managers' Index (PMI)</SubHeading>

        <Paragraph>
          Purchasing Managers' Indices use business
          surveys to describe changing conditions within
          sectors such as manufacturing and services.
        </Paragraph>

        <Paragraph>
          A reading above 50 generally indicates
          expansion in the activity measured by the
          survey compared with the previous period.
          A reading below 50 generally indicates
          contraction in that measured activity.
        </Paragraph>

        <Paragraph>
          PMI readings do not necessarily establish
          that the entire national economy is expanding
          or contracting.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="economic-calendar"
        eyebrow="Economic News Analysis"
        title="How to Read an Economic Calendar for Trading"
      >
        <Paragraph>
          An economic calendar is an organized schedule
          of economic data releases, central bank decisions
          and other financial events that may influence
          market behavior.
        </Paragraph>

        <Paragraph>
          It helps traders identify when information
          is expected to become available and compare
          newly reported economic data with previous
          readings and market forecasts.
        </Paragraph>

        <EconomicCalendarExample />

        <SubHeading>What Does Previous Mean?</SubHeading>

        <Paragraph>
          Previous represents the economic reading for
          an earlier reporting period. This value may
          change when the responsible statistical authority
          publishes a revision.
        </Paragraph>

        <SubHeading>What Does Forecast Mean?</SubHeading>

        <Paragraph>
          Forecast represents an estimate of the upcoming
          economic reading, often based on surveyed
          analysts or aggregated market expectations.
        </Paragraph>

        <Paragraph>
          Different economic calendar providers may display
          different consensus forecasts because of their
          sources and calculation methodologies.
        </Paragraph>

        <SubHeading>What Does Actual Mean?</SubHeading>

        <Paragraph>
          Actual represents the newly released economic
          reading reported by the relevant authority.
          Comparing it with the forecast helps identify
          the numerical economic surprise.
        </Paragraph>

        <Panel
          title="Economic Calendar Terminology Explained"
          icon={<CalendarDays size={21} />}
        >
          <DataTable
            headers={[
              "Calendar Component",
              "Meaning",
            ]}
            rows={[
              [
                "Release Time",
                "Scheduled announcement time in the displayed time zone",
              ],
              [
                "Currency",
                "Currency or economy associated with the event",
              ],
              [
                "Impact",
                "Estimated significance of the event",
              ],
              [
                "Previous",
                "Previously reported economic reading",
              ],
              [
                "Forecast",
                "Estimated outcome before publication",
              ],
              [
                "Actual",
                "Newly reported economic reading",
              ],
              [
                "Revision",
                "Adjustment to a previously published reading",
              ],
            ]}
          />
        </Panel>

        <EconomicCalendarCard />

        <Note
          title="Economic Calendar Colors Are Not Trading Signals"
          tone="blue"
        >
          A figure appearing above its forecast does not
          automatically represent favorable news for
          the associated currency. The interpretation
          depends on the indicator, economic environment
          and current policy expectations.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="market-expectations"
        eyebrow="Market Expectations"
        title="What Does Priced In Mean in Fundamental Analysis?"
      >
        <Paragraph>
          Information is described as priced in when
          market participants have already incorporated
          some expectation of an event into current
          asset prices before its official announcement.
        </Paragraph>

        <Paragraph>
          For example, if investors widely anticipate
          a central bank rate cut, market prices may
          adjust during the weeks leading up to the
          meeting rather than waiting for the official
          announcement.
        </Paragraph>

        <MarketExpectationsVisual />

        <SubHeading>
          Why Do Markets Sometimes Move Against Economic News?
        </SubHeading>

        <Paragraph>
          A release can appear positive relative to
          previous data but still disappoint market
          expectations. Alternatively, the headline may
          be favorable while other components of the
          report contain less favorable information.
        </Paragraph>

        <Paragraph>
          Existing positioning, profit-taking, liquidity,
          simultaneous announcements and changes in the
          expected policy path can also influence the
          market reaction.
        </Paragraph>

        <Paragraph>
          This is why fundamental analysis should distinguish
          between the economic event itself and the new
          information it provides relative to prior market
          expectations.
        </Paragraph>

        <ReadingLink
          href={LINKS.fedGold}
          title="How Federal Reserve Decisions Affect Gold Prices"
          description="Explore Broker Alarab's published historical study of gold market reactions to 41 Federal Reserve decisions."
        />
      </ArticleSection>

      <FeaturedPartnerCard broker={broker} />

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="forex-analysis"
        eyebrow="Forex Fundamental Analysis"
        title="How Fundamental Analysis Works in Forex Trading"
      >
        <Paragraph>
          Forex fundamental analysis evaluates currencies
          by comparing economic conditions, monetary policy,
          interest rate expectations and other factors
          between the relevant economies.
        </Paragraph>

        <Paragraph>
          Because forex instruments are quoted as currency
          pairs, analyzing a single economy in isolation
          may provide an incomplete picture of the
          factors influencing the exchange rate.
        </Paragraph>

        <ForexComparisonVisual />

        <Paragraph>
          In this hypothetical EUR/USD example, the two
          economies have different inflation rates,
          benchmark interest rates and real GDP growth
          readings.
        </Paragraph>

        <Paragraph>
          These differences provide a starting point for
          evaluating relative economic conditions, rather
          than establishing an automatic direction for
          the currency pair.
        </Paragraph>

        <SubHeading>
          Interest Rate Differentials in Forex
        </SubHeading>

        <Paragraph>
          An interest rate differential describes the
          difference between relevant interest rates
          associated with two currencies.
        </Paragraph>

        <Paragraph>
          Such differences can influence funding costs,
          capital allocation and currency market expectations.
          However, exchange rate changes and other financial
          risks can outweigh the potential benefit of
          a higher interest rate.
        </Paragraph>

        <SubHeading>Analyzing US Dollar Strength</SubHeading>

        <Paragraph>
          The{" "}
          <ArticleLink href={LINKS.dxy}>
            US Dollar Index (DXY)
          </ArticleLink>{" "}
          measures US dollar performance against a defined
          basket of currencies and provides one reference
          for studying broader dollar movements.
        </Paragraph>

        <Paragraph>
          It does not include every major global currency,
          so its readings should be interpreted within
          the context of its specific composition.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <ArticleLink href={LINKS.dollarForecast}>
            US dollar outlook
          </ArticleLink>{" "}
          provides an example of how macroeconomic information
          and policy expectations can be organized into
          broader market scenarios.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="gold-analysis"
        eyebrow="Precious Metals"
        title="Fundamental Analysis of Gold (XAU/USD)"
      >
        <Paragraph>
          Gold fundamental analysis examines the factors
          influencing demand for the metal, the cost
          of holding it relative to alternatives and
          broader conditions affecting global financial markets.
        </Paragraph>

        <Paragraph>
          Unlike a company, gold does not generate
          operating earnings. Unlike an interest-bearing
          security, physically held gold does not pay
          interest to its owner.
        </Paragraph>

        <GoldFactors />

        <SubHeading>Real Yields and Gold Prices</SubHeading>

        <Paragraph>
          Real yields describe returns after considering
          inflation. They can influence the relative
          attractiveness of interest-bearing assets
          compared with non-interest-bearing assets
          such as gold.
        </Paragraph>

        <Paragraph>
          For analytical purposes, an expected real yield
          can be approximated by subtracting expected
          inflation from a nominal yield over a comparable
          time horizon.
        </Paragraph>

        <Panel
          title="Illustrative Real Yield Calculation"
          icon={<Calculator size={21} />}
          footnote="Hypothetical calculation using the approximate subtraction method."
        >
          <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
            <MetricCard
              label="Nominal Yield"
              value="5.0%"
            />

            <MetricCard
              label="Expected Inflation"
              value="3.0%"
              color="#b5892f"
            />

            <MetricCard
              label="Approximate Real Yield"
              value="2.0%"
              color="#059669"
            />
          </div>
        </Panel>

        <Paragraph>
          Higher real yields may increase the opportunity
          cost of holding gold in certain circumstances.
          However, changes in central bank demand, currency
          markets, investment flows and geopolitical
          conditions can modify or outweigh this relationship.
        </Paragraph>

        <Paragraph>
          Additional information about the characteristics
          of this market is available in our{" "}
          <ArticleLink href={LINKS.gold}>
            gold trading guide for beginners
          </ArticleLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="oil-analysis"
        eyebrow="Energy Markets"
        title="Fundamental Analysis of Crude Oil"
      >
        <Paragraph>
          Crude oil fundamental analysis focuses heavily
          on global supply and demand, available production
          capacity, inventories, economic activity and
          potential disruptions to energy markets.
        </Paragraph>

        <Panel
          title="Fundamental Supply and Demand Drivers of Oil"
          icon={<Globe2 size={21} />}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <InfoCard title="Supply-Side Factors">
              <div className="space-y-2">
                <div>Production in major exporting countries.</div>
                <div>OPEC and partner production decisions.</div>
                <div>Production capacity and investment.</div>
                <div>Transport and supply disruptions.</div>
              </div>
            </InfoCard>

            <InfoCard title="Demand-Side Factors">
              <div className="space-y-2">
                <div>Global economic growth.</div>
                <div>Manufacturing and transportation activity.</div>
                <div>Seasonal energy consumption.</div>
                <div>Changes in the energy mix.</div>
              </div>
            </InfoCard>
          </div>
        </Panel>

        <Paragraph>
          Oil inventory reports can provide additional
          information about short-term market balances.
          However, the implications of inventory changes
          depend on their causes, market expectations and
          other contemporaneous developments.
        </Paragraph>

        <Paragraph>
          Production cuts do not guarantee higher prices,
          just as production increases do not guarantee
          lower prices. Demand conditions, expectations
          and actual implementation remain important.
        </Paragraph>

        <ReadingLink
          href={LINKS.opec}
          title="How OPEC Decisions Affect Oil Prices"
          description="Understand production decisions, market balances, oil supply and demand."
        />
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="stock-analysis"
        eyebrow="Equity Analysis"
        title="How to Use Fundamental Analysis for Stocks"
      >
        <Paragraph>
          Stock fundamental analysis evaluates a company's
          financial performance, business model, growth
          prospects, competitive advantages and financial
          risks.
        </Paragraph>

        <Paragraph>
          Unlike forex analysis, which frequently compares
          entire economies, equity analysis concentrates
          on the cash-generating capacity and operating
          performance of individual businesses within
          their broader economic environment.
        </Paragraph>

        <FinancialStatementsGrid />

        <SubHeading>Revenue and Earnings Growth</SubHeading>

        <Paragraph>
          Revenue measures the income generated through
          a company's business activities before relevant
          expenses are deducted. Net income reflects
          the result after accounting for applicable
          costs, expenses and other financial items.
        </Paragraph>

        <CompanyGrowthVisual />

        <Paragraph>
          The hypothetical company shown above increased
          its revenue from $100 million to $120 million
          and its net income from $10 million to
          $12 million.
        </Paragraph>

        <Paragraph>
          Although both measurements increased by 20%,
          the net profit margin remained at 10%.
          This illustrates why earnings growth should
          be interpreted alongside profitability ratios
          rather than in isolation.
        </Paragraph>

        <SubHeading>Cash Flow and Financial Strength</SubHeading>

        <Paragraph>
          Reported accounting profits and actual cash
          movements can differ because of non-cash
          expenses, timing differences and other
          accounting adjustments.
        </Paragraph>

        <Paragraph>
          Analysts therefore examine operating cash
          generation, capital expenditure, available
          liquidity, total debt and repayment obligations
          when evaluating financial strength.
        </Paragraph>

        <Paragraph>
          It is also important to distinguish owning
          a company's shares from obtaining exposure to
          its price through derivatives. Our{" "}
          <ArticleLink href={LINKS.stocksVsCfds}>
            stocks vs CFDs guide
          </ArticleLink>{" "}
          explains the major differences between these
          financial instruments.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="stock-valuation"
        eyebrow="Financial Ratios"
        title="Important Stock Valuation Ratios in Fundamental Analysis"
      >
        <Paragraph>
          Financial ratios convert accounting and market
          information into measurements that can help
          compare companies across reporting periods
          or against comparable businesses.
        </Paragraph>

        <ValuationMetrics />

        <StockValuationExample />

        <SubHeading>
          Does a Low P/E Ratio Mean a Stock Is Undervalued?
        </SubHeading>

        <Paragraph>
          Not necessarily. A low price-to-earnings ratio
          may reflect expectations of weak future earnings,
          business-specific risks or declining growth.
        </Paragraph>

        <Paragraph>
          A high valuation multiple may reflect stronger
          growth expectations, lower perceived risk or
          excessive optimism. The appropriate interpretation
          requires additional company and industry information.
        </Paragraph>

        <Panel
          title="Illustrative P/E Ratio Comparison"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={[
              "Financial Metric",
              "Company A",
              "Company B",
            ]}
            rows={[
              [
                "Share Price",
                "$24",
                "$30",
              ],
              [
                "Earnings Per Share",
                "$1.20",
                "$2.00",
              ],
              [
                "P/E Ratio",
                "20x",
                "15x",
              ],
              [
                "Hypothetical Earnings Growth",
                "15%",
                "2%",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          Company B has a lower earnings multiple in
          this example, while Company A has a higher
          assumed earnings growth rate. Neither figure
          independently establishes which company
          represents the more attractive valuation.
        </Paragraph>

        <SubHeading>
          Discounted Cash Flow Analysis (DCF)
        </SubHeading>

        <Paragraph>
          Discounted cash flow analysis estimates the
          present value of expected future cash flows
          using a discount rate that accounts for the
          time value of money and relevant valuation risks.
        </Paragraph>

        <Paragraph>
          Estimated value can change significantly when
          assumptions about future cash flows, growth,
          terminal value or discount rates are adjusted.
          DCF results should therefore be understood
          within the assumptions of the valuation model.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 14
      ===================================================== */}

      <ArticleSection
        id="market-indices"
        eyebrow="Stock Market Indices"
        title="Fundamental Analysis of Stock Market Indices"
      >
        <Paragraph>
          Equity indices represent the performance of
          selected groups of companies according to
          specified index methodologies.
        </Paragraph>

        <Paragraph>
          Fundamental index analysis may incorporate
          aggregate earnings, economic growth, financial
          conditions, sector exposure, valuation levels
          and expected monetary policy developments.
        </Paragraph>

        <Panel
          title="Fundamental Drivers Across Major Equity Indices"
          icon={<BarChart3 size={21} />}
        >
          <DataTable
            headers={[
              "Market Index",
              "Important Fundamental Considerations",
            ]}
            rows={[
              [
                <ArticleLink href={LINKS.us30}>
                  Dow Jones (US30)
                </ArticleLink>,
                "Constituent company earnings and US economic conditions",
              ],
              [
                <ArticleLink href={LINKS.nasdaq}>
                  Nasdaq 100
                </ArticleLink>,
                "Growth expectations, technology exposure and interest rates",
              ],
              [
                <ArticleLink href={LINKS.sp500}>
                  S&P 500
                </ArticleLink>,
                "Broad corporate earnings, financial conditions and economic growth",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          Different index compositions and weighting
          methodologies can lead to different responses
          to the same economic announcement.
        </Paragraph>

        <Paragraph>
          An economic development that significantly
          affects growth company valuations may have
          a different relative impact on an index with
          a different sector composition.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 15
      ===================================================== */}

      <ArticleSection
        id="practical-examples"
        eyebrow="Practical Fundamental Analysis"
        title="Fundamental Analysis Examples: CPI and Nonfarm Payrolls"
      >
        <Paragraph>
          Analyzing economic news requires examining
          the relationship between actual data, previous
          readings and market expectations.
        </Paragraph>

        <Paragraph>
          The following hypothetical examples demonstrate
          why apparently straightforward economic releases
          can produce more than one reasonable interpretation.
        </Paragraph>

        <InflationSurpriseExample />

        <Paragraph>
          In the first example, inflation declined from
          3.4% to 3.3%, representing a decrease of
          0.1 percentage points relative to the previous
          reading.
        </Paragraph>

        <Paragraph>
          However, the market expected inflation to
          decline to 3.1%. The actual release therefore
          exceeded expectations by 0.2 percentage points.
        </Paragraph>

        <Paragraph>
          Although inflation is moderating, the reading
          may cause market participants to reconsider
          expectations about the pace of future monetary
          policy easing. The resulting market response
          depends on the broader information environment.
        </Paragraph>

        <EmploymentExample />

        <Paragraph>
          In the second example, employment increased by
          220,000 jobs compared with a forecast of
          150,000, producing a positive headline payroll
          surprise of 70,000 jobs.
        </Paragraph>

        <Paragraph>
          Nevertheless, unemployment exceeded expectations,
          wage growth was weaker than forecast, and the
          previous payroll reading was revised downward.
        </Paragraph>

        <Paragraph>
          These components provide different information
          about labor market conditions. The headline
          figure alone is therefore insufficient to
          establish how the broader report may influence
          currency, bond or gold market expectations.
        </Paragraph>

        <Note
          title="Look Beyond the Headline Number"
          tone="amber"
        >
          Economic publications often contain multiple
          components, revisions and contextual details.
          Interpreting an individual number without
          examining the wider release can produce an
          incomplete understanding of fundamental
          market conditions.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 16
      ===================================================== */}

      <ArticleSection
        id="technical-vs-fundamental"
        eyebrow="Comparing Market Analysis Methods"
        title="Fundamental Analysis vs Technical Analysis"
      >
        <Paragraph>
          Fundamental analysis and technical analysis
          evaluate financial markets from different
          perspectives.
        </Paragraph>

        <Paragraph>
          Fundamental analysis examines the underlying
          economic, financial and asset-specific factors
          that influence valuation, while technical analysis
          focuses on observable price behavior, market
          trends and quantitative indicators.
        </Paragraph>

        <Panel
          title="Fundamental Analysis vs Technical Analysis: Key Differences"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={[
              "Comparison",
              "Fundamental Analysis",
              "Technical Analysis",
            ]}
            rows={[
              [
                "Primary Focus",
                "Economic and financial factors",
                "Price and market behavior",
              ],
              [
                "Information",
                "News, economic data and financial statements",
                "Prices, charts and available volume data",
              ],
              [
                "Main Tools",
                "Economic indicators and valuation models",
                "Trends, chart patterns and indicators",
              ],
              [
                "Objective",
                "Understand underlying market drivers and value",
                "Evaluate market structure and price scenarios",
              ],
              [
                "Time Horizon",
                "Short to long term",
                "Short to long term",
              ],
              [
                "Limitations",
                "Valuation uncertainty and market expectations",
                "False signals and changing market behavior",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          Can Fundamental and Technical Analysis Be Combined?
        </SubHeading>

        <Paragraph>
          Yes. Fundamental analysis can provide context
          about changing expectations, while technical
          analysis can describe how financial markets
          are responding through price movements.
        </Paragraph>

        <Paragraph>
          For example, a change in expected interest rate
          policy may affect currency valuations, while
          chart analysis can examine whether market
          structure and momentum have changed in response.
        </Paragraph>

        <ReadingLink
          href={LINKS.technicalAnalysis}
          title="What Is Technical Analysis?"
          description="A complete guide to trading charts, candlesticks, market trends, technical indicators and price action."
        />

        <Paragraph>
          Readers can also explore the periodically
          calculated{" "}
          <ArticleLink href={LINKS.technicalScanner}>
            forex, gold and silver technical analysis tools
          </ArticleLink>{" "}
          while considering data availability and update
          times.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 17
      ===================================================== */}

      <ArticleSection
        id="advantages-limitations"
        eyebrow="Benefits and Limitations"
        title="Advantages and Disadvantages of Fundamental Analysis"
      >
        <Paragraph>
          Fundamental analysis provides an economic and
          financial framework for evaluating markets.
          Its usefulness depends on the quality of the
          information, the analytical assumptions and
          an understanding of changing expectations.
        </Paragraph>

        <AdvantagesLimitations />

        <SubHeading>How Accurate Is Fundamental Analysis?</SubHeading>

        <Paragraph>
          There is no universal accuracy rate for
          fundamental analysis. It represents a family
          of analytical approaches rather than a single
          strategy with standardized entry and exit rules.
        </Paragraph>

        <Paragraph>
          Even a correct economic forecast does not
          guarantee a correct price forecast. The
          anticipated information may already be reflected
          in current valuations, or other developments
          may influence market behavior.
        </Paragraph>

        <Paragraph>
          Economic forecast accuracy, asset valuation
          accuracy and actual trading profitability
          should therefore be evaluated as different
          concepts.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 18
      ===================================================== */}

      <ArticleSection
        id="news-risk"
        eyebrow="Trading Risk"
        title="Risks of Trading Around Economic News Releases"
      >
        <Paragraph>
          Economic announcements can introduce new information
          rapidly, leading to substantial price volatility
          and changing execution conditions.
        </Paragraph>

        <Paragraph>
          Understanding fundamental data is therefore
          separate from managing the financial risks
          associated with trading during its release.
        </Paragraph>

        <NewsRiskVisual />

        <Paragraph>
          During periods of elevated volatility,{" "}
          <ArticleLink href={LINKS.spread}>
            trading spreads
          </ArticleLink>{" "}
          may widen, while{" "}
          <ArticleLink href={LINKS.slippage}>
            price slippage
          </ArticleLink>{" "}
          can cause execution prices to differ from
          requested order levels.
        </Paragraph>

        <Paragraph>
          Market discontinuities and{" "}
          <ArticleLink href={LINKS.gaps}>
            price gaps
          </ArticleLink>{" "}
          can further affect the relationship between
          theoretical risk calculations and actual
          financial outcomes.
        </Paragraph>

        <Panel
          title="Common Fundamental Analysis Mistakes"
          icon={<AlertTriangle size={21} />}
        >
          <DataTable
            headers={[
              "Common Mistake",
              "Potential Problem",
            ]}
            rows={[
              [
                "Relying on a Single Economic Indicator",
                "Incomplete understanding of economic conditions",
              ],
              [
                "Ignoring the Forecast",
                "Failure to account for market expectations",
              ],
              [
                "Ignoring Data Revisions",
                "Reliance on outdated economic information",
              ],
              [
                "Assuming Rate Hikes Always Strengthen Currencies",
                "Ignoring relative policy and broader market conditions",
              ],
              [
                "Ignoring Priced-In Expectations",
                "Misinterpreting actual market reactions",
              ],
              [
                "Relying on Unverified News",
                "Exposure to incorrect or incomplete information",
              ],
              [
                "Ignoring Execution Costs",
                "Unrealistic risk and performance calculations",
              ],
              [
                "Excessive Leverage",
                "Greater financial exposure to adverse price movements",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          <ArticleLink href={LINKS.leverage}>
            High trading leverage
          </ArticleLink>{" "}
          can amplify losses relative to deposited capital,
          even during market movements that appear small
          in percentage terms.
        </Paragraph>

        <ReadingLink
          href={LINKS.riskManagement}
          title="Forex Risk and Money Management"
          description="A detailed guide to financial exposure, position size, risk-to-reward ratios, stop losses and account drawdown."
        />

        <Panel
          title="Risk Assessment Tools"
          icon={<Calculator size={21} />}
        >
          <div className="grid gap-2.5 sm:grid-cols-3">
            <ReadingLink
              href={LINKS.riskCalculator}
              title="Risk Calculator"
              description="Estimate hypothetical financial exposure."
            />

            <ReadingLink
              href={LINKS.lotCalculator}
              title="Position Size Calculator"
              description="Calculate position size from selected inputs."
            />

            <ReadingLink
              href={LINKS.profitCalculator}
              title="Profit and Loss Calculator"
              description="Evaluate hypothetical financial outcomes."
            />
          </div>
        </Panel>
      </ArticleSection>

      {/* =====================================================
          SECTION 19
      ===================================================== */}

      <ArticleSection
        id="learning-path"
        eyebrow="Fundamental Analysis for Beginners"
        title="How to Learn Fundamental Analysis from Scratch"
      >
        <Paragraph>
          Learning fundamental analysis does not require
          memorizing the effects of every economic release.
          A structured approach begins with understanding
          essential economic concepts before evaluating
          more complex relationships between policy,
          expectations and asset valuations.
        </Paragraph>

        <LearningPath />

        <Paragraph>
          Historical economic announcements can be studied
          alongside prior market expectations and
          subsequent price behavior. Comparing different
          releases may reveal why similar headline
          figures do not always produce similar outcomes.
        </Paragraph>

        <Paragraph>
          Primary sources such as central bank publications,
          government statistical releases, company filings
          and official industry reports can help establish
          the original context of the information.
        </Paragraph>

        <Paragraph>
          Additional market research and educational
          studies are available in Broker Alarab's{" "}
          <ArticleLink href={LINKS.economicArticles}>
            financial markets and economy section
          </ArticleLink>.
        </Paragraph>

        <Note
          title="The Goal of Learning Fundamental Analysis"
          tone="blue"
        >
          The objective is not to establish a fixed rule
          connecting each economic indicator with a
          particular price direction. It is to understand
          how changing economic conditions, valuation
          assumptions and market expectations interact.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 20
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Fundamental Analysis FAQs"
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
          title="Key Takeaways: Fundamental Analysis in Trading"
          icon={<CheckCircle2 size={21} />}
        >
          <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 text-xs leading-8 text-slate-700 sm:p-5 sm:text-sm">
            <p className="!m-0">
              Fundamental analysis evaluates the economic,
              financial and asset-specific conditions
              influencing financial markets and asset
              valuations.
            </p>

            <p className="!m-0">
              Major analytical inputs include interest
              rates, inflation, economic growth, labor
              market data, central bank policy, corporate
              financial statements and supply-and-demand
              conditions.
            </p>

            <p className="!m-0">
              Understanding the difference between
              previous, forecast and actual readings
              is essential when interpreting economic
              news, particularly when expectations may
              already be reflected in market prices.
            </p>

            <p className="!m-0">
              Fundamental analysis does not guarantee
              accurate price forecasts or profitable
              trading outcomes. It can be combined with
              technical analysis and risk assessment
              to create a broader framework for
              evaluating financial markets.
            </p>
          </div>
        </Panel>

        <References />

        <Note
          title="Trading Risk Disclosure"
          tone="amber"
        >
          Broker Alarab provides educational and informational
          content about financial markets and trading.
          This article does not constitute personalized
          investment advice, an offer to trade or a
          guarantee of future performance.

          All hypothetical economic data, financial
          calculations, valuation examples and price
          illustrations are presented for educational
          purposes. They do not represent current market
          forecasts, actual trades or verified investment
          results.

          Forex, CFDs and other leveraged financial
          instruments involve significant risk and may
          result in the loss of part or all of invested
          capital. Under certain circumstances, losses
          may exceed the initial deposit, depending on
          the product, legal entity and applicable
          account protections.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}