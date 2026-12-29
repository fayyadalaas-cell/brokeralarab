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
  Calculator,
  ChartCandlestick,
  CheckCircle2,
  Clock3,
  ExternalLink,
  Layers3,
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

const SLUG = "what-is-technical-analysis";
const CATEGORY = "Trading Education";
const CATEGORY_HREF = "/en/learn-trading";
const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "What Is Technical Analysis and How Does It Work in Trading?",

  seoTitle: "What Is Technical Analysis? How It Works in Trading",

  shortTitle: "Technical Analysis",

  description:
    "Learn how technical analysis works in trading, including chart reading, market trends, support and resistance, technical indicators and practical examples for beginners.",

  subcategory: CATEGORY,
  articleType: "Technical Analysis Guide",

  author: "Broker Alarab Editorial Team",

  published: "2026-12-28",
  modified: "2026-12-28",

  heroAlt:
    "Technical analysis in financial trading using candlestick charts, market trends, support and resistance levels and technical indicators",

  heroCaption:
    "Technical analysis uses market data and historical price behavior to identify trends and evaluate potential trading scenarios.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  learnTrading: "/en/learn-trading",
  technicalAnalysis: "/en/technical-analysis",
  strategies: "/en/strategies",

  supportResistance: "/en/strategies/support-and-resistance",
  rsi: "/en/strategies/rsi",

  macd: "/en/articles/macd-indicator",
  atr: "/en/articles/atr-indicator",
  fibonacci: "/en/articles/fibonacci-trading-levels",
  divergence: "/en/articles/divergence-in-trading",
  headAndShoulders: "/en/articles/head-and-shoulders-pattern",
  gaps: "/en/articles/price-gaps-trading",

  riskManagement: "/en/articles/forex-risk-money-management",
  leverage: "/en/articles/high-leverage-trading-risks",
  slippage: "/en/articles/forex-slippage",
  spread: "/en/articles/fixed-vs-variable-spread",

  platforms: "/en/articles/mt5-vs-ctrader",
  gold: "/en/articles/gold-trading-for-beginners",
  goldSpread: "/en/articles/gold-spread-trading-costs",
  us30: "/en/articles/how-to-trade-us30",
  nasdaq: "/en/articles/nasdaq-100-trading-guide",
  sp500: "/en/articles/sp500-trading-guide",
  stocksVsCfds: "/en/articles/stocks-vs-cfds",

  riskCalculator: "/en/tools/risk-calculator",
  lotCalculator: "/en/tools/lot-size-calculator",
  pipCalculator: "/en/tools/pip-calculator",
  profitCalculator: "/en/tools/profit-calculator",
  drawdownCalculator: "/en/tools/drawdown-calculator",
  fibonacciCalculator: "/en/tools/fibonacci-calculator",
  pivotCalculator: "/en/tools/pivot-point-calculator",

  calendar: "/en/tools/economic-calendar",
  marketHours: "/en/tools/market-hours",

  exness: "/en/brokers/exness",
};

/* =========================================================
   EDUCATIONAL REFERENCES
========================================================= */

const SOURCES = [
  {
    title: "Fidelity – What Is Technical Analysis?",
    url: "https://www.fidelity.com/learning-center/trading-investing/technical-analysis/what-is-technical-analysis",
  },
  {
    title: "IG Academy – Introduction to Technical Analysis",
    url: "https://www.ig.com/en/ig-academy/the-basics-of-technical-analysis/introduction-to-technical-analysis",
  },
  {
    title: "Saxo Bank – What Is Technical Analysis?",
    url: "https://www.home.saxo/learn/guides/trading-strategies/what-is-technical-analysis",
  },
  {
    title: "CMC Markets – Technical Analysis in CFD Trading",
    url: "https://www.cmcmarkets.com/en-CA/technical-analysis",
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
    "Technical Analysis",
    "Technical Analysis for Beginners",
    "Forex Technical Analysis",
    "Price Action",
    "Chart Patterns",
    "Technical Indicators",
    "Market Structure",
    "Support and Resistance",
    "Candlestick Charts",
    "Trading Education",
  ],

  keywords: [
    "what is technical analysis",
    "technical analysis",
    "technical analysis in trading",
    "technical analysis for beginners",
    "how to use technical analysis",
    "how does technical analysis work",
    "technical analysis basics",
    "technical analysis guide",
    "technical analysis forex",
    "forex technical analysis",
    "stock market technical analysis",
    "gold technical analysis",
    "technical analysis tools",
    "technical analysis indicators",
    "technical analysis chart patterns",
    "types of technical analysis",
    "technical analysis strategies",
    "technical analysis vs fundamental analysis",
    "how to read trading charts",
    "price action trading",
    "market structure",
    "support and resistance",
    "trend analysis",
    "technical analysis accuracy",
    "learn technical analysis",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Technical Analysis",
    },
    {
      "@type": "Thing",
      name: "Financial Markets",
    },
    {
      "@type": "Thing",
      name: "Candlestick Charts",
    },
    {
      "@type": "Thing",
      name: "Technical Indicators",
    },
    {
      "@type": "Thing",
      name: "Market Structure",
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
  {
    id: "what-is-technical-analysis",
    label: "What Is Technical Analysis?",
  },
  {
    id: "history",
    label: "History of Technical Analysis",
  },
  {
    id: "principles",
    label: "Three Core Principles",
  },
  {
    id: "chart-types",
    label: "Types of Trading Charts",
  },
  {
    id: "candlesticks",
    label: "Reading Candlestick Charts",
  },
  {
    id: "market-trends",
    label: "Trends and Market Structure",
  },
  {
    id: "support-resistance",
    label: "Support and Resistance",
  },
  {
    id: "trendlines",
    label: "Trendlines and Price Channels",
  },
  {
    id: "technical-indicators",
    label: "Key Technical Indicators",
  },
  {
    id: "chart-patterns",
    label: "Technical Chart Patterns",
  },
  {
    id: "analysis-methods",
    label: "Types of Technical Analysis",
  },
  {
    id: "timeframes",
    label: "Trading Timeframes",
  },
  {
    id: "how-to-use",
    label: "How to Use Technical Analysis",
  },
  {
    id: "practical-examples",
    label: "Practical Trading Examples",
  },
  {
    id: "technical-vs-fundamental",
    label: "Technical vs Fundamental Analysis",
  },
  {
    id: "accuracy",
    label: "Does Technical Analysis Work?",
  },
  {
    id: "pros-cons",
    label: "Advantages and Limitations",
  },
  {
    id: "mistakes",
    label: "Common Beginner Mistakes",
  },
  {
    id: "learning-path",
    label: "How to Learn Technical Analysis",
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
    question: "What is technical analysis in simple terms?",
    answer:
      "Technical analysis is the study of price movements and other market data to identify trends, evaluate price behavior and develop possible scenarios for future market movements.",
  },

  {
    question: "What are the three main principles of technical analysis?",
    answer:
      "Traditional technical analysis is based on three assumptions: market prices reflect relevant information, prices tend to move in trends, and certain patterns of market behavior may repeat over time.",
  },

  {
    question: "Is technical analysis suitable for beginners?",
    answer:
      "Yes. Beginners can start with chart reading, candlesticks, market trends, support and resistance before progressing to technical indicators, chart patterns and strategy testing.",
  },

  {
    question: "What are the most common technical analysis tools?",
    answer:
      "Common tools include candlestick charts, moving averages, trendlines, support and resistance, technical chart patterns, RSI, MACD, ATR and other indicators that measure market behavior.",
  },

  {
    question: "Can you trade using technical analysis without indicators?",
    answer:
      "Price action analysis focuses on price movements, candlesticks, market structure and key price levels without requiring additional technical indicators. Its effectiveness depends on the rules and market conditions involved.",
  },

  {
    question: "What is the difference between technical and fundamental analysis?",
    answer:
      "Technical analysis focuses primarily on price movements and market data, while fundamental analysis examines economic, financial and business factors that influence the value of an asset.",
  },

  {
    question: "Is technical analysis 100% accurate?",
    answer:
      "No. Technical analysis cannot predict future prices with certainty. Indicators and chart patterns can fail, and there is no universal accuracy rate that applies to all markets and strategies.",
  },

  {
    question: "What is the best timeframe for technical analysis?",
    answer:
      "There is no universally best timeframe. The appropriate timeframe depends on the market, analytical objective, trading style and expected holding period.",
  },

  {
    question: "Does technical analysis work for forex and gold?",
    answer:
      "Technical analysis can be applied to forex, gold, stocks, indices and other markets with sufficient price data. Market-specific volatility, liquidity, trading hours and execution costs must also be considered.",
  },

  {
    question: "Is price action the same as technical analysis?",
    answer:
      "Price action is an approach within technical analysis that emphasizes direct observation of price behavior, candlesticks and market structure. Technical analysis is a broader field that also includes indicators and quantitative tools.",
  },

  {
    question: "How long does it take to learn technical analysis?",
    answer:
      "Basic chart-reading concepts can be learned relatively quickly, but developing a consistent analytical process requires practice, testing and ongoing review. There is no fixed learning period.",
  },

  {
    question: "Can technical analysis guarantee profitable trading?",
    answer:
      "No. Trading results depend on strategy effectiveness, risk management, position sizing, market conditions, execution costs and trader behavior. Technical analysis does not guarantee profitability.",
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
      console.error("[Technical Analysis EN Partner]", error.message);
      return null;
    }

    return data as FeaturedBroker | null;
  } catch (error) {
    console.error("[Technical Analysis EN Partner]", error);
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
   REUSABLE UI COMPONENTS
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
  children,
  color = "#102747",
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  color?: string;
}) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-5">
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
      className="group flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50/30 sm:p-4"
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

/* =========================================================
   QUICK SUMMARY
========================================================= */

function QuickSummary() {
  const items = [
    {
      title: "Main Objective",
      value: "Understand Market Behavior",
      icon: Target,
    },
    {
      title: "Core Data",
      value: "Price and Volume",
      icon: BarChart3,
    },
    {
      title: "Main Tools",
      value: "Charts and Indicators",
      icon: ChartCandlestick,
    },
    {
      title: "Nature of Results",
      value: "Probabilities, Not Certainty",
      icon: ShieldCheck,
    },
  ];

  return (
    <Panel
      title="Technical Analysis at a Glance"
      icon={<Activity size={21} />}
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-5"
            >
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#176ac8]">
                <Icon size={21} />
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
   GENERAL CHART COMPONENT
========================================================= */

type ChartLine = {
  y: number;
  color: string;
  dashed?: boolean;
};

type ChartGuide = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  dashed?: boolean;
};

type ChartLabel = {
  x: number;
  y: number;
  text: string;
  color?: string;
};

function PriceChart({
  points,
  color = "#176ac8",
  lines = [],
  guides = [],
  labels = [],
  title,
}: {
  points: string;
  color?: string;
  lines?: ChartLine[];
  guides?: ChartGuide[];
  labels?: ChartLabel[];
  title: string;
}) {
  return (
    <svg
      viewBox="0 0 340 190"
      role="img"
      aria-label={title}
      style={{ direction: "ltr" }}
      className="!m-0 !block w-full overflow-hidden rounded-lg"
    >
      <rect
        x="1"
        y="1"
        width="338"
        height="188"
        rx="10"
        fill="#f5f8fb"
        stroke="#e2e8f0"
      />

      {[35, 70, 105, 140].map((y) => (
        <line
          key={y}
          x1="15"
          x2="325"
          y1={y}
          y2={y}
          stroke="#dce4ed"
          strokeWidth="1"
        />
      ))}

      {[65, 125, 185, 245, 305].map((x) => (
        <line
          key={x}
          x1={x}
          x2={x}
          y1="12"
          y2="175"
          stroke="#e6edf3"
          strokeWidth="1"
        />
      ))}

      {lines.map((line, index) => (
        <line
          key={index}
          x1="15"
          x2="325"
          y1={line.y}
          y2={line.y}
          stroke={line.color}
          strokeWidth="2"
          strokeDasharray={line.dashed ? "6 4" : undefined}
        />
      ))}

      {guides.map((guide, index) => (
        <line
          key={index}
          x1={guide.x1}
          y1={guide.y1}
          x2={guide.x2}
          y2={guide.y2}
          stroke={guide.color}
          strokeWidth="2"
          strokeDasharray={guide.dashed ? "6 4" : undefined}
        />
      ))}

      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {labels.map((label, index) => (
        <text
          key={index}
          x={label.x}
          y={label.y}
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          fill={label.color || "#334155"}
        >
          {label.text}
        </text>
      ))}
    </svg>
  );
}

/* =========================================================
   THREE PRINCIPLES
========================================================= */

function PrinciplesGrid() {
  const principles = [
    {
      title: "Market Prices Reflect Information",
      description:
        "Price behavior reflects many of the expectations, decisions and supply-and-demand forces influencing a market.",
      icon: Activity,
    },
    {
      title: "Prices Tend to Move in Trends",
      description:
        "Markets may develop sustained directional movements until their underlying structure or conditions change.",
      icon: TrendingUp,
    },
    {
      title: "Market Behavior Can Repeat",
      description:
        "Recurring participant behavior may produce similar chart patterns, although their outcomes are not guaranteed to repeat.",
      icon: Layers3,
    },
  ];

  return (
    <Panel
      title="The Three Core Principles of Technical Analysis"
      icon={<Layers3 size={21} />}
    >
      <div className="grid gap-3 md:grid-cols-3">
        {principles.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">
                <Icon size={23} />
              </span>

              <div className="mt-4 text-sm font-black leading-6 text-[#102747] sm:text-base">
                {item.title}
              </div>

              <p className="!mb-0 mt-3 text-xs leading-7 text-slate-600 sm:text-sm">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   CHART TYPES
========================================================= */

const CHART_DATA = [
  { o: 40, h: 49, l: 35, c: 46 },
  { o: 46, h: 62, l: 43, c: 58 },
  { o: 58, h: 64, l: 47, c: 51 },
  { o: 51, h: 70, l: 48, c: 66 },
  { o: 66, h: 79, l: 62, c: 75 },
  { o: 75, h: 80, l: 63, c: 68 },
  { o: 68, h: 90, l: 65, c: 86 },
  { o: 86, h: 96, l: 80, c: 92 },
];

function ChartTypeVisual({
  type,
}: {
  type: "line" | "bar" | "candle";
}) {
  const getX = (index: number) => 24 + index * 39;
  const getY = (value: number) => 165 - value * 1.42;

  return (
    <svg
      viewBox="0 0 320 180"
      role="img"
      aria-label={`${type} trading chart illustration`}
      style={{ direction: "ltr" }}
      className="!m-0 !block w-full"
    >
      <rect
        width="320"
        height="180"
        rx="10"
        fill="#f5f8fb"
      />

      {[35, 70, 105, 140].map((y) => (
        <line
          key={y}
          x1="10"
          x2="310"
          y1={y}
          y2={y}
          stroke="#dce4ed"
        />
      ))}

      {type === "line" ? (
        <polyline
          points={CHART_DATA.map(
            (item, index) =>
              `${getX(index)},${getY(item.c)}`
          ).join(" ")}
          fill="none"
          stroke="#176ac8"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        CHART_DATA.map((item, index) => {
          const x = getX(index);

          const color =
            item.c >= item.o
              ? "#059669"
              : "#dc2626";

          return (
            <g key={index}>
              <line
                x1={x}
                x2={x}
                y1={getY(item.h)}
                y2={getY(item.l)}
                stroke={color}
                strokeWidth="2"
              />

              {type === "bar" ? (
                <>
                  <line
                    x1={x - 9}
                    x2={x}
                    y1={getY(item.o)}
                    y2={getY(item.o)}
                    stroke={color}
                    strokeWidth="2.8"
                  />

                  <line
                    x1={x}
                    x2={x + 9}
                    y1={getY(item.c)}
                    y2={getY(item.c)}
                    stroke={color}
                    strokeWidth="2.8"
                  />
                </>
              ) : (
                <rect
                  x={x - 8}
                  y={Math.min(getY(item.o), getY(item.c))}
                  width="16"
                  height={Math.max(
                    2,
                    Math.abs(getY(item.o) - getY(item.c))
                  )}
                  rx="1.5"
                  fill={color}
                />
              )}
            </g>
          );
        })
      )}
    </svg>
  );
}

function ChartTypesGrid() {
  const items = [
    {
      title: "Line Chart",
      type: "line" as const,
      description:
        "Typically connects closing prices to provide a simplified view of price direction.",
    },
    {
      title: "Bar Chart",
      type: "bar" as const,
      description:
        "Displays the open, high, low and close for each period.",
    },
    {
      title: "Candlestick Chart",
      type: "candle" as const,
      description:
        "Presents OHLC information through candle bodies and wicks.",
    },
  ];

  return (
    <Panel
      title="Three Common Types of Trading Charts"
      icon={<ChartCandlestick size={21} />}
      footnote="All three illustrations use the same hypothetical dataset to demonstrate different chart formats."
    >
      <div className="grid gap-3 md:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.type}
            className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
          >
            <div className="text-sm font-black text-[#102747] sm:text-base">
              {item.title}
            </div>

            <div className="mt-4">
              <ChartTypeVisual type={item.type} />
            </div>

            <p className="!mb-0 mt-3 text-xs leading-6 text-slate-600">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   CANDLESTICK ANATOMY
========================================================= */

function CandleAnatomy({
  bullish,
}: {
  bullish: boolean;
}) {
  const color = bullish ? "#059669" : "#dc2626";

  const labels = [
    { y: 24, text: "HIGH" },
    {
      y: 60,
      text: bullish ? "CLOSE" : "OPEN",
    },
    {
      y: 132,
      text: bullish ? "OPEN" : "CLOSE",
    },
    { y: 168, text: "LOW" },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
      <div
        className={`text-center text-sm font-black sm:text-base ${
          bullish ? "text-emerald-700" : "text-red-700"
        }`}
      >
        {bullish
          ? "Bullish Candlestick"
          : "Bearish Candlestick"}
      </div>

      <svg
        viewBox="0 0 300 195"
        role="img"
        aria-label={
          bullish
            ? "Anatomy of a bullish candlestick"
            : "Anatomy of a bearish candlestick"
        }
        style={{ direction: "ltr" }}
        className="mx-auto !my-3 !block w-full max-w-[350px]"
      >
        <rect
          width="300"
          height="195"
          rx="10"
          fill="#f7fafc"
        />

        <line
          x1="100"
          x2="100"
          y1="24"
          y2="168"
          stroke={color}
          strokeWidth="3"
        />

        <rect
          x="75"
          y="60"
          width="50"
          height="72"
          fill={color}
          rx="3"
        />

        {labels.map((item) => (
          <g key={item.text}>
            <line
              x1="130"
              x2="179"
              y1={item.y}
              y2={item.y}
              stroke="#94a3b8"
              strokeDasharray="4 3"
            />

            <text
              x="188"
              y={item.y + 4}
              textAnchor="start"
              fontSize="12"
              fontWeight="700"
              fill="#334155"
            >
              {item.text}
            </text>
          </g>
        ))}
      </svg>

      <div
        className={`rounded-lg p-2.5 text-center text-[11px] font-bold sm:text-xs ${
          bullish
            ? "bg-emerald-50 text-emerald-700"
            : "bg-red-50 text-red-700"
        }`}
      >
        {bullish
          ? "Closing Price Above Opening Price"
          : "Closing Price Below Opening Price"}
      </div>
    </div>
  );
}

function CandlestickVisual() {
  return (
    <Panel
      title="Understanding Candlestick Anatomy"
      icon={<ChartCandlestick size={21} />}
    >
      <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
        <CandleAnatomy bullish />
        <CandleAnatomy bullish={false} />
      </div>
    </Panel>
  );
}

/* =========================================================
   MARKET STRUCTURE
========================================================= */

function MarketStructureVisual() {
  return (
    <Panel
      title="The Three Main Types of Market Trends"
      icon={<TrendingUp size={21} />}
    >
      <div className="grid gap-3 md:grid-cols-3">
        <InfoCard
          title="Uptrend"
          subtitle="Higher Highs and Higher Lows"
          color="#047857"
        >
          <PriceChart
            title="Uptrend with higher highs and higher lows"
            points="18,160 65,105 112,133 165,67 211,95 264,30 285,56 320,20"
            color="#059669"
            guides={[
              {
                x1: 18,
                y1: 169,
                x2: 310,
                y2: 51,
                color: "#059669",
                dashed: true,
              },
            ]}
            labels={[
              { x: 65, y: 92, text: "HH", color: "#047857" },
              { x: 112, y: 151, text: "HL", color: "#047857" },
              { x: 165, y: 53, text: "HH", color: "#047857" },
              { x: 211, y: 113, text: "HL", color: "#047857" },
              { x: 264, y: 17, text: "HH", color: "#047857" },
            ]}
          />

          <p className="!mb-0 mt-3">
            Price generally forms progressively higher swing
            highs and swing lows.
          </p>
        </InfoCard>

        <InfoCard
          title="Downtrend"
          subtitle="Lower Highs and Lower Lows"
          color="#b91c1c"
        >
          <PriceChart
            title="Downtrend with lower highs and lower lows"
            points="18,25 65,78 112,50 165,117 211,91 264,155 285,127 320,174"
            color="#dc2626"
            guides={[
              {
                x1: 18,
                y1: 16,
                x2: 310,
                y2: 134,
                color: "#dc2626",
                dashed: true,
              },
            ]}
            labels={[
              { x: 65, y: 94, text: "LL", color: "#b91c1c" },
              { x: 112, y: 37, text: "LH", color: "#b91c1c" },
              { x: 165, y: 134, text: "LL", color: "#b91c1c" },
              { x: 211, y: 78, text: "LH", color: "#b91c1c" },
              { x: 264, y: 171, text: "LL", color: "#b91c1c" },
            ]}
          />

          <p className="!mb-0 mt-3">
            Price generally forms progressively lower swing
            highs and swing lows.
          </p>
        </InfoCard>

        <InfoCard
          title="Sideways Market"
          subtitle="Range-Bound Price Action"
          color="#a16207"
        >
          <PriceChart
            title="Range-bound market"
            points="18,100 53,42 96,143 141,47 189,143 237,44 280,137 320,82"
            color="#c19336"
            lines={[
              { y: 40, color: "#b58b32", dashed: true },
              { y: 145, color: "#b58b32", dashed: true },
            ]}
          />

          <p className="!mb-0 mt-3">
            Price fluctuates within an identifiable range
            without a sustained directional trend.
          </p>
        </InfoCard>
      </div>
    </Panel>
  );
}

/* =========================================================
   SUPPORT AND RESISTANCE
========================================================= */

function SupportResistanceVisual() {
  return (
    <Panel
      title="Support, Resistance and Breakout Behavior"
      icon={<Target size={21} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        <InfoCard
          title="Support"
          color="#047857"
        >
          <PriceChart
            title="Price reactions around support"
            points="18,35 57,85 99,146 148,67 194,143 247,65 320,26"
            lines={[
              { y: 146, color: "#059669", dashed: true },
            ]}
          />

          <div className="mt-3 rounded-lg bg-emerald-50 p-2.5 text-center text-xs font-bold text-emerald-700">
            Potential Demand Area
          </div>
        </InfoCard>

        <InfoCard
          title="Resistance"
          color="#b91c1c"
        >
          <PriceChart
            title="Price reactions around resistance"
            points="18,159 60,112 101,42 149,117 198,45 248,125 320,160"
            lines={[
              { y: 41, color: "#dc2626", dashed: true },
            ]}
          />

          <div className="mt-3 rounded-lg bg-red-50 p-2.5 text-center text-xs font-bold text-red-700">
            Potential Supply Area
          </div>
        </InfoCard>

        <InfoCard title="Breakout and Retest">
          <PriceChart
            title="Illustrative breakout and retest"
            points="18,151 62,93 104,130 145,92 175,125 215,52 250,92 280,58 320,22"
            lines={[
              { y: 92, color: "#c19336", dashed: true },
            ]}
          />

          <p className="!mb-0 mt-3">
            Previous resistance may become support after
            a breakout, although the transition is not guaranteed.
          </p>
        </InfoCard>

        <InfoCard title="False Breakout">
          <PriceChart
            title="Illustration of a false breakout"
            points="18,151 63,91 103,132 147,91 182,126 218,28 256,106 288,137 320,119"
            lines={[
              { y: 90, color: "#dc2626", dashed: true },
            ]}
          />

          <p className="!mb-0 mt-3">
            Price temporarily moves beyond resistance before
            returning to its previous trading range.
          </p>
        </InfoCard>
      </div>
    </Panel>
  );
}

/* =========================================================
   TRENDLINES AND CHANNELS
========================================================= */

function TrendlinesVisual() {
  return (
    <Panel
      title="Trendlines and Price Channels Explained"
      icon={<TrendingUp size={21} />}
    >
      <div className="grid gap-3 md:grid-cols-3">
        <InfoCard title="Ascending Trendline">
          <PriceChart
            title="Ascending trendline"
            points="20,160 65,90 105,130 153,58 195,98 246,26 277,69 320,17"
            guides={[
              {
                x1: 18,
                y1: 164,
                x2: 320,
                y2: 53,
                color: "#059669",
                dashed: true,
              },
            ]}
          />

          <p className="!mb-0 mt-3">
            Connects a series of rising swing lows.
          </p>
        </InfoCard>

        <InfoCard title="Descending Trendline">
          <PriceChart
            title="Descending trendline"
            points="20,25 65,91 105,55 153,124 195,86 246,159 277,116 320,174"
            guides={[
              {
                x1: 18,
                y1: 20,
                x2: 320,
                y2: 132,
                color: "#dc2626",
                dashed: true,
              },
            ]}
          />

          <p className="!mb-0 mt-3">
            Connects a series of declining swing highs.
          </p>
        </InfoCard>

        <InfoCard title="Price Channel">
          <PriceChart
            title="Ascending price channel"
            points="22,154 63,82 105,128 151,55 193,101 239,30 280,76 320,16"
            guides={[
              {
                x1: 16,
                y1: 87,
                x2: 326,
                y2: 2,
                color: "#176ac8",
                dashed: true,
              },
              {
                x1: 16,
                y1: 157,
                x2: 326,
                y2: 72,
                color: "#176ac8",
                dashed: true,
              },
            ]}
          />

          <p className="!mb-0 mt-3">
            Describes price movement between approximately
            parallel boundaries.
          </p>
        </InfoCard>
      </div>
    </Panel>
  );
}

/* =========================================================
   TECHNICAL INDICATORS
========================================================= */

function IndicatorTable() {
  return (
    <Panel
      title="Common Technical Indicators and Their Uses"
      icon={<BarChart3 size={21} />}
      footnote="Indicators measure different characteristics of market behavior and do not guarantee reliable entry or exit signals."
    >
      <DataTable
        headers={[
          "Indicator",
          "Category",
          "Primary Function",
        ]}
        rows={[
          [
            "SMA / EMA",
            "Trend",
            "Smooth price data and assess direction",
          ],
          [
            <ArticleLink href={LINKS.rsi}>
              RSI
            </ArticleLink>,
            "Momentum",
            "Assess relative price momentum",
          ],
          [
            <ArticleLink href={LINKS.macd}>
              MACD
            </ArticleLink>,
            "Trend / Momentum",
            "Study moving average relationships and momentum changes",
          ],
          [
            <ArticleLink href={LINKS.atr}>
              ATR
            </ArticleLink>,
            "Volatility",
            "Measure average market range",
          ],
          [
            "ADX",
            "Trend Strength",
            "Evaluate trend strength without identifying direction",
          ],
          [
            "Bollinger Bands",
            "Volatility",
            "Assess price range around a moving average",
          ],
          [
            "Stochastic",
            "Momentum",
            "Compare the closing price with a historical range",
          ],
          [
            "Volume",
            "Activity",
            "Measure available trading activity data",
          ],
        ]}
      />
    </Panel>
  );
}

function IndicatorChart() {
  return (
    <Panel
      title="How Indicators Complement Price Analysis"
      icon={<Activity size={21} />}
      footnote="The charts illustrate indicator placement and general behavior rather than actual calculations from market data."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
        <div className="mb-3 text-xs font-black text-[#102747] sm:text-sm">
          Price and Moving Average
        </div>

        <svg
          viewBox="0 0 640 215"
          role="img"
          aria-label="Price chart with moving average"
          style={{ direction: "ltr" }}
          className="!m-0 !block w-full rounded-lg"
        >
          <rect
            width="640"
            height="215"
            rx="10"
            fill="#f5f8fb"
          />

          {[40, 80, 120, 160, 200].map((y) => (
            <line
              key={y}
              x1="15"
              x2="625"
              y1={y}
              y2={y}
              stroke="#dae4ee"
            />
          ))}

          <path
            d="M20 180 L65 155 L110 167 L155 110 L200 136 L245 92 L290 126 L335 75 L380 95 L425 50 L470 81 L515 32 L560 55 L620 19"
            fill="none"
            stroke="#176ac8"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            d="M20 183 C110 180 145 150 200 145 S300 118 350 105 S445 78 495 70 S575 45 620 42"
            fill="none"
            stroke="#c19336"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>

        <div className="my-4 flex flex-wrap justify-center gap-4 text-xs">
          <span className="flex items-center gap-2 font-semibold text-[#176ac8]">
            <span className="h-1 w-5 rounded bg-[#176ac8]" />
            Price
          </span>

          <span className="flex items-center gap-2 font-semibold text-[#a16207]">
            <span className="h-1 w-5 rounded bg-[#c19336]" />
            Moving Average
          </span>
        </div>

        <div className="border-t border-slate-200 pt-4">
          <div className="mb-3 text-xs font-black text-[#102747] sm:text-sm">
            Momentum Oscillator Illustration
          </div>

          <svg
            viewBox="0 0 640 145"
            role="img"
            aria-label="Illustrative momentum oscillator with 30 and 70 reference levels"
            style={{ direction: "ltr" }}
            className="!m-0 !block w-full rounded-lg"
          >
            <rect
              width="640"
              height="145"
              rx="10"
              fill="#f5f8fb"
            />

            <rect
              x="16"
              y="42"
              width="570"
              height="62"
              fill="#eef0fa"
            />

            <line
              x1="16"
              x2="586"
              y1="42"
              y2="42"
              stroke="#dc2626"
              strokeDasharray="6 4"
            />

            <line
              x1="16"
              x2="586"
              y1="104"
              y2="104"
              stroke="#059669"
              strokeDasharray="6 4"
            />

            <text
              x="610"
              y="46"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill="#dc2626"
            >
              70
            </text>

            <text
              x="610"
              y="108"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill="#059669"
            >
              30
            </text>

            <polyline
              points="18,99 60,86 105,104 150,61 196,81 242,32 285,57 330,45 375,72 420,24 465,54 510,37 550,66 586,42"
              fill="none"
              stroke="#7651ae"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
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
            Explore the broker's available trading accounts,
            platforms and applicable trading conditions.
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
        Broker Alarab may receive compensation through referral
        links. Leveraged trading involves a risk of capital loss.
      </div>
    </aside>
  );
}

/* =========================================================
   CHART PATTERNS
========================================================= */

function PatternsGrid() {
  return (
    <Panel
      title="Common Technical Analysis Chart Patterns"
      icon={<Layers3 size={21} />}
      footnote="A recognizable chart formation does not establish that a pattern has been confirmed or that its expected outcome will occur."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <InfoCard
          title="Head and Shoulders"
          subtitle="Potential Reversal Pattern"
        >
          <PriceChart
            title="Head and shoulders chart pattern"
            points="18,160 70,65 115,117 170,22 225,117 270,65 310,117 325,155"
            lines={[
              { y: 117, color: "#c19336", dashed: true },
            ]}
          />

          <p className="!mb-0 mt-3">
            A formation consisting of three peaks, with the
            central peak positioned above the two shoulders.
          </p>

          <div className="mt-3">
            <ArticleLink href={LINKS.headAndShoulders}>
              Complete Head and Shoulders Pattern Guide
            </ArticleLink>
          </div>
        </InfoCard>

        <InfoCard
          title="Double Top"
          subtitle="Potential Bearish Reversal"
        >
          <PriceChart
            title="Double top chart pattern"
            points="18,160 90,38 170,118 245,42 290,118 325,159"
            lines={[
              { y: 118, color: "#c19336", dashed: true },
            ]}
          />

          <p className="!mb-0 mt-3">
            Two peaks near a similar price area may indicate
            difficulty sustaining an existing upward movement.
          </p>
        </InfoCard>

        <InfoCard
          title="Double Bottom"
          subtitle="Potential Bullish Reversal"
        >
          <PriceChart
            title="Double bottom chart pattern"
            points="18,25 90,150 170,70 245,148 290,70 325,26"
            lines={[
              { y: 70, color: "#c19336", dashed: true },
            ]}
          />

          <p className="!mb-0 mt-3">
            Two lows near a similar price area may indicate
            changing behavior within a previous downtrend.
          </p>
        </InfoCard>

        <InfoCard
          title="Symmetrical Triangle"
          subtitle="Price Consolidation"
        >
          <PriceChart
            title="Symmetrical triangle chart pattern"
            points="18,35 60,155 100,54 140,136 180,73 220,116 260,91 285,102 325,40"
            guides={[
              {
                x1: 18,
                y1: 35,
                x2: 296,
                y2: 102,
                color: "#c19336",
                dashed: true,
              },
              {
                x1: 18,
                y1: 175,
                x2: 296,
                y2: 102,
                color: "#c19336",
                dashed: true,
              },
            ]}
          />

          <p className="!mb-0 mt-3">
            Converging boundaries describe a narrowing price
            range before a potential breakout in either direction.
          </p>
        </InfoCard>
      </div>
    </Panel>
  );
}

/* =========================================================
   ANALYSIS METHODS
========================================================= */

function MethodsGrid() {
  const methods = [
    {
      title: "Classical Technical Analysis",
      description:
        "Focuses on trendlines, support, resistance, chart patterns and price channels.",
    },
    {
      title: "Price Action Analysis",
      description:
        "Studies candlesticks, swing points and direct price behavior around important market levels.",
    },
    {
      title: "Indicator-Based Analysis",
      description:
        "Uses mathematical calculations to evaluate trends, momentum, volatility and other market characteristics.",
    },
    {
      title: "Fibonacci Analysis",
      description:
        "Uses retracement and extension ratios to identify potential areas of price interest.",
      href: LINKS.fibonacci,
    },
    {
      title: "Elliott Wave Analysis",
      description:
        "Interprets price movements through proposed wave structures, which can involve substantial subjective judgment.",
    },
    {
      title: "Multi-Timeframe Analysis",
      description:
        "Compares price structure and market behavior across different chart timeframes.",
    },
  ];

  return (
    <Panel
      title="Major Approaches to Technical Analysis"
      icon={<Layers3 size={21} />}
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {methods.map((method) => (
          <InfoCard
            key={method.title}
            title={method.title}
          >
            {method.description}

            {method.href && (
              <div className="mt-3">
                <ArticleLink href={method.href}>
                  Read the Detailed Guide
                </ArticleLink>
              </div>
            )}
          </InfoCard>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   MULTIPLE TIMEFRAMES
========================================================= */

function MultiTimeframeVisual() {
  return (
    <Panel
      title="Why Different Timeframes Can Show Different Trends"
      icon={<Clock3 size={21} />}
      footnote="Conceptual illustration of an hourly upward correction within a broader daily downtrend."
    >
      <div className="grid gap-3 md:grid-cols-2">
        <InfoCard
          title="Daily Chart"
          subtitle="D1"
          color="#b91c1c"
        >
          <PriceChart
            title="Daily downtrend with an upward correction"
            points="18,20 66,69 112,42 168,119 212,87 258,163 285,139 320,109"
            color="#dc2626"
          />

          <div className="mt-3 rounded-lg bg-red-50 p-3 text-center text-xs font-bold text-red-700">
            Broader Bearish Trend
          </div>
        </InfoCard>

        <InfoCard
          title="Hourly Chart"
          subtitle="H1"
          color="#047857"
        >
          <PriceChart
            title="Hourly upward movement"
            points="18,156 65,102 110,132 156,74 196,99 246,37 280,59 320,20"
            color="#059669"
          />

          <div className="mt-3 rounded-lg bg-emerald-50 p-3 text-center text-xs font-bold text-emerald-700">
            Short-Term Bullish Movement
          </div>
        </InfoCard>
      </div>
    </Panel>
  );
}

/* =========================================================
   TECHNICAL ANALYSIS PLATFORM
========================================================= */

function TechnicalAnalysisCard() {
  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-[#dce5ed] bg-[#f4f8fc]">
      <div className="flex flex-col gap-5 p-4 sm:p-6 lg:flex-row lg:items-center">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-xs font-bold text-[#176ac8]">
            <Activity size={18} />
            Broker Alarab Trading Tools
          </div>

          <div className="mt-2 text-lg font-black text-[#102747] sm:text-xl">
            Explore Market Technical Analysis
          </div>

          <p className="!mb-0 mt-2 text-xs leading-7 text-slate-600 sm:text-sm">
            Explore periodically calculated technical readings
            for forex pairs, gold and silver. Compare market
            direction, trend strength and momentum across
            different timeframes while checking data availability
            and update times.
          </p>

          <div className="mt-4">
            <Link
              href={LINKS.technicalAnalysis}
              className="inline-flex items-center gap-2 rounded-lg bg-[#176ac8] px-5 py-3 !text-xs font-black !text-white !no-underline hover:bg-blue-700 sm:!text-sm"
            >
              Explore Technical Analysis
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        <div className="w-full rounded-xl border border-slate-200 bg-white p-4 lg:w-[290px]">
          {[
            ["Moving Averages", "Trend"],
            ["RSI / MACD", "Momentum"],
            ["ADX", "Trend Strength"],
            ["ATR", "Volatility"],
          ].map(([indicator, category]) => (
            <div
              key={indicator}
              className="flex items-center justify-between gap-2 border-b border-slate-100 py-2.5 last:border-b-0"
            >
              <span className="text-[11px] font-bold text-[#102747]">
                {indicator}
              </span>

              <span className="text-[10px] text-[#176ac8] sm:text-xs">
                {category}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-[#dce5ed] px-4 py-3 text-center text-[11px] leading-6 text-slate-500">
        Technical readings are informational and periodically
        calculated. They are not real-time executable prices
        or guaranteed trading recommendations.
      </div>
    </div>
  );
}

/* =========================================================
   ANALYSIS WORKFLOW
========================================================= */

function AnalysisWorkflow() {
  const steps = [
    {
      title: "Select the Market and Timeframe",
      text: "Define the instrument and the period being analyzed.",
    },
    {
      title: "Identify the Market Trend",
      text: "Examine the sequence of swing highs and swing lows.",
    },
    {
      title: "Map Important Price Levels",
      text: "Identify relevant support and resistance zones.",
    },
    {
      title: "Evaluate Price Behavior",
      text: "Study candles, corrections and breakout behavior.",
    },
    {
      title: "Assess Technical Indicators",
      text: "Evaluate complementary momentum or volatility information.",
    },
    {
      title: "Define Scenario Conditions",
      text: "Identify what supports or invalidates the hypothesis.",
    },
    {
      title: "Evaluate Potential Risk",
      text: "Calculate hypothetical exposure and execution costs.",
    },
    {
      title: "Test and Review",
      text: "Record decisions and assess the rules consistently.",
    },
  ];

  return (
    <Panel
      title="Technical Analysis: An Eight-Step Framework"
      icon={<CheckCircle2 size={21} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#102747] text-xs font-black text-white">
              {index + 1}
            </span>

            <div className="min-w-0">
              <div className="text-xs font-black leading-6 text-[#102747] sm:text-sm">
                {step.title}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-xs">
                {step.text}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   PRACTICAL EXAMPLE CHARTS
========================================================= */

function ExampleVisual({
  bearish,
}: {
  bearish: boolean;
}) {
  const targetY = bearish ? 151 : 31;
  const stopY = bearish ? 31 : 151;
  const entryY = bearish ? 71 : 111;

  const points = bearish
    ? "20,32 75,70 124,47 172,105 215,71 270,71"
    : "20,149 75,92 124,124 172,70 215,111 270,111";

  const target = bearish ? "2330" : "1.0950";
  const entry = bearish ? "2350" : "1.0850";
  const stop = bearish ? "2360" : "1.0800";

  return (
    <svg
      viewBox="0 0 360 190"
      role="img"
      aria-label={
        bearish
          ? "Hypothetical bearish gold technical analysis scenario"
          : "Hypothetical bullish EUR/USD technical analysis scenario"
      }
      style={{ direction: "ltr" }}
      className="!m-0 !block w-full rounded-lg"
    >
      <rect
        width="360"
        height="190"
        rx="10"
        fill="#f5f8fb"
      />

      {[35, 70, 105, 140, 175].map((y) => (
        <line
          key={y}
          x1="10"
          x2="350"
          y1={y}
          y2={y}
          stroke="#e2e8f0"
        />
      ))}

      <rect
        x="220"
        y={Math.min(entryY, targetY)}
        width="64"
        height={Math.abs(entryY - targetY)}
        fill="#10b981"
        opacity=".12"
      />

      <rect
        x="220"
        y={Math.min(entryY, stopY)}
        width="64"
        height={Math.abs(entryY - stopY)}
        fill="#ef4444"
        opacity=".12"
      />

      {[
        {
          y: targetY,
          color: "#059669",
          value: target,
        },
        {
          y: entryY,
          color: "#176ac8",
          value: entry,
        },
        {
          y: stopY,
          color: "#dc2626",
          value: stop,
        },
      ].map((level) => (
        <g key={level.value}>
          <line
            x1="10"
            x2="284"
            y1={level.y}
            y2={level.y}
            stroke={level.color}
            strokeWidth="1.8"
            strokeDasharray="5 4"
          />

          <rect
            x="286"
            y={level.y - 10}
            width="68"
            height="20"
            rx="4"
            fill={level.color}
          />

          <text
            x="320"
            y={level.y + 4}
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="white"
          >
            {level.value}
          </text>
        </g>
      ))}

      <polyline
        points={points}
        fill="none"
        stroke="#176ac8"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <circle
        cx="270"
        cy={entryY}
        r="5"
        fill="white"
        stroke="#176ac8"
        strokeWidth="2.5"
      />
    </svg>
  );
}

function ExampleLevels({
  bearish,
}: {
  bearish: boolean;
}) {
  const items = bearish
    ? [
        {
          label: "Stop Loss",
          value: "$2,360",
          color: "bg-red-50 text-red-700",
        },
        {
          label: "Hypothetical Entry",
          value: "$2,350",
          color: "bg-blue-50 text-blue-700",
        },
        {
          label: "Theoretical Target",
          value: "$2,330",
          color: "bg-emerald-50 text-emerald-700",
        },
      ]
    : [
        {
          label: "Theoretical Target",
          value: "1.0950",
          color: "bg-emerald-50 text-emerald-700",
        },
        {
          label: "Hypothetical Entry",
          value: "1.0850",
          color: "bg-blue-50 text-blue-700",
        },
        {
          label: "Stop Loss",
          value: "1.0800",
          color: "bg-red-50 text-red-700",
        },
      ];

  return (
    <div className="mt-4 grid grid-cols-3 gap-2 text-center">
      {items.map((item) => (
        <div
          key={item.label}
          className={`rounded-lg p-2 ${item.color}`}
        >
          <div className="text-[10px] leading-5">
            {item.label}
          </div>

          <div className="mt-1 text-xs font-black tabular-nums sm:text-sm">
            {item.value}
          </div>
        </div>
      ))}
    </div>
  );
}

function TradingExamples() {
  return (
    <>
      <Panel
        title="Example 1: EUR/USD Technical Analysis"
        icon={<TrendingUp size={21} />}
        footnote="Hypothetical prices and scenarios for educational purposes. This illustration is not current market analysis or a trading recommendation."
      >
        <div className="grid items-start gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="font-black text-[#102747]">
                EUR/USD
              </span>

              <span className="rounded-md bg-emerald-50 px-2 py-1 text-[11px] font-bold text-emerald-700">
                Bullish Scenario
              </span>
            </div>

            <ExampleVisual bearish={false} />

            <ExampleLevels bearish={false} />
          </div>

          <DataTable
            headers={[
              "Analysis Component",
              "Hypothetical Value",
            ]}
            rows={[
              ["Broader Trend", "Bullish"],
              ["Market Context", "Pullback toward a price level"],
              ["Hypothetical Entry", "1.0850"],
              ["Hypothetical Stop Loss", "1.0800"],
              ["Theoretical Target", "1.0950"],
              ["Risk Distance", "50 pips"],
              ["Reward Distance", "100 pips"],
              ["Risk-to-Reward Ratio", "1:2"],
            ]}
          />
        </div>
      </Panel>

      <Panel
        title="Example 2: Gold Technical Analysis"
        icon={<TrendingDown size={21} />}
        footnote="Price distances are expressed in US dollars per ounce, rather than the total financial profit or loss of a trading account."
      >
        <div className="grid items-start gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="font-black text-[#102747]">
                XAU/USD
              </span>

              <span className="rounded-md bg-red-50 px-2 py-1 text-[11px] font-bold text-red-700">
                Bearish Scenario
              </span>
            </div>

            <ExampleVisual bearish />

            <ExampleLevels bearish />
          </div>

          <DataTable
            headers={[
              "Analysis Component",
              "Hypothetical Value",
            ]}
            rows={[
              ["Broader Trend", "Bearish"],
              ["Market Context", "Retracement toward resistance"],
              ["Hypothetical Entry", "$2,350"],
              ["Hypothetical Stop Loss", "$2,360"],
              ["Theoretical Target", "$2,330"],
              ["Risk Distance", "$10 per ounce"],
              ["Reward Distance", "$20 per ounce"],
              ["Risk-to-Reward Ratio", "1:2"],
            ]}
          />
        </div>
      </Panel>
    </>
  );
}

/* =========================================================
   ADVANTAGES AND LIMITATIONS
========================================================= */

function AdvantagesLimitations() {
  const advantages = [
    "Provides a visual framework for understanding price behavior.",
    "Helps identify and describe market trends.",
    "Can be applied to multiple markets and timeframes.",
    "Helps define conditions that invalidate a market hypothesis.",
    "Supports rule-based historical strategy testing.",
    "Can be combined with position-sizing and risk-management tools.",
  ];

  const limitations = [
    "Cannot predict future market movements with certainty.",
    "Some indicators respond to price changes with a delay.",
    "Chart patterns and breakout signals can fail.",
    "Different analysts may interpret the same chart differently.",
    "Unexpected news can rapidly change market conditions.",
    "Data quality and execution costs affect practical results.",
  ];

  return (
    <Panel
      title="Advantages and Limitations of Technical Analysis"
      icon={<Scale size={21} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-emerald-200 bg-white p-4 sm:p-5">
          <div className="mb-4 flex items-center gap-2 font-black text-emerald-700">
            <CheckCircle2 size={20} />
            Advantages
          </div>

          <div className="space-y-3">
            {advantages.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2"
              >
                <CheckCircle2
                  size={15}
                  className="mt-1 shrink-0 text-emerald-600"
                />

                <span className="text-xs leading-6 text-slate-700 sm:text-sm">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-red-200 bg-white p-4 sm:p-5">
          <div className="mb-4 flex items-center gap-2 font-black text-red-700">
            <AlertTriangle size={20} />
            Limitations
          </div>

          <div className="space-y-3">
            {limitations.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2"
              >
                <AlertTriangle
                  size={15}
                  className="mt-1 shrink-0 text-red-500"
                />

                <span className="text-xs leading-6 text-slate-700 sm:text-sm">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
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
      title: "Stage 1: Chart Reading and Market Basics",
      description:
        "Understand price charts, candlesticks, market trends and important price areas.",
      links: [
        {
          title: "Learn Trading",
          href: LINKS.learnTrading,
        },
        {
          title: "Support and Resistance",
          href: LINKS.supportResistance,
        },
      ],
    },
    {
      title: "Stage 2: Technical Indicators",
      description:
        "Learn how different tools measure momentum, direction and market volatility.",
      links: [
        {
          title: "RSI",
          href: LINKS.rsi,
        },
        {
          title: "MACD",
          href: LINKS.macd,
        },
        {
          title: "ATR",
          href: LINKS.atr,
        },
      ],
    },
    {
      title: "Stage 3: Chart Patterns and Price Action",
      description:
        "Study common chart formations, retracements and changes in market behavior.",
      links: [
        {
          title: "Head and Shoulders",
          href: LINKS.headAndShoulders,
        },
        {
          title: "Fibonacci Levels",
          href: LINKS.fibonacci,
        },
        {
          title: "Divergence",
          href: LINKS.divergence,
        },
        {
          title: "Price Gaps",
          href: LINKS.gaps,
        },
      ],
    },
    {
      title: "Stage 4: Risk and Money Management",
      description:
        "Understand position sizing, potential losses, trading costs and account drawdown.",
      links: [
        {
          title: "Forex Risk Management",
          href: LINKS.riskManagement,
        },
        {
          title: "Position Size Calculator",
          href: LINKS.lotCalculator,
        },
        {
          title: "Risk Calculator",
          href: LINKS.riskCalculator,
        },
      ],
    },
    {
      title: "Stage 5: Strategy Testing and Review",
      description:
        "Develop measurable conditions, review historical examples and evaluate strategy limitations.",
      links: [
        {
          title: "Trading Strategies",
          href: LINKS.strategies,
        },
        {
          title: "Market Technical Analysis",
          href: LINKS.technicalAnalysis,
        },
      ],
    },
  ];

  return (
    <Panel
      title="A Technical Analysis Learning Roadmap"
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
   RELATED CONTENT
========================================================= */

function RelatedArticles() {
  const articles = [
    {
      title: "Forex Risk and Money Management",
      href: LINKS.riskManagement,
      description:
        "Understand position sizing, risk exposure and account drawdown.",
    },
    {
      title: "MACD Indicator Explained",
      href: LINKS.macd,
      description:
        "Explore MACD calculations, momentum and indicator behavior.",
    },
    {
      title: "Average True Range (ATR)",
      href: LINKS.atr,
      description:
        "Learn how ATR measures market volatility.",
    },
    {
      title: "Head and Shoulders Pattern",
      href: LINKS.headAndShoulders,
      description:
        "Understand pattern structure, necklines and confirmation.",
    },
    {
      title: "Fibonacci Trading Levels",
      href: LINKS.fibonacci,
      description:
        "Explore Fibonacci retracement and extension concepts.",
    },
    {
      title: "What Is Divergence in Trading?",
      href: LINKS.divergence,
      description:
        "Understand differences between price movements and momentum.",
    },
  ];

  return (
    <Panel
      title="Continue Learning Technical Analysis"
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
      title="Educational References and Further Reading"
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

export default async function TechnicalAnalysisEnglishPage() {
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
            <Strong>Technical analysis</Strong> is a method of
            evaluating financial markets by studying price
            movements, historical market data, chart patterns
            and technical indicators to identify trends and
            assess potential future price behavior.
          </Paragraph>

          <Paragraph>
            Traders use technical analysis across forex,
            stocks, commodities, indices and cryptocurrency
            markets to understand market direction, identify
            areas of price interest and develop structured
            trading scenarios.
          </Paragraph>

          <Paragraph>
            However, technical analysis involves more than
            recognizing chart patterns or following indicator
            signals. Its practical application requires an
            understanding of market structure, timeframe
            relationships, volatility, execution costs and
            risk management.
          </Paragraph>

          <Paragraph>
            This comprehensive Broker Alarab guide explains
            how technical analysis works, the tools traders
            commonly use, how to interpret price charts and
            how technical analysis can be applied within a
            structured and testable trading process.
          </Paragraph>

          <QuickSummary />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-is-technical-analysis"
        eyebrow="Technical Analysis Basics"
        title="What Is Technical Analysis in Trading?"
      >
        <Paragraph>
          Technical analysis is the study of historical and
          current market data, primarily price and available
          volume information, to evaluate market trends,
          identify recurring patterns and assess possible
          future movements.
        </Paragraph>

        <Paragraph>
          Unlike fundamental analysis, which investigates
          the economic or financial factors influencing an
          asset, technical analysis concentrates on observing
          how the market itself behaves.
        </Paragraph>

        <Paragraph>
          A technical analyst may study whether price is
          forming higher highs and higher lows, approaching
          an established resistance zone, consolidating
          within a range or experiencing a change in momentum.
        </Paragraph>

        <SubHeading>
          What Is the Purpose of Technical Analysis?
        </SubHeading>

        <Paragraph>
          The primary purpose is to organize market
          observations into a consistent analytical framework.
          Technical analysis can help identify conditions
          that support or challenge a market hypothesis,
          rather than attempting to predict every price
          movement with certainty.
        </Paragraph>

        <Panel
          title="Key Functions of Technical Analysis"
          icon={<Target size={21} />}
        >
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Identify Market Trends",
              "Locate Support and Resistance",
              "Evaluate Momentum and Volatility",
              "Develop Potential Price Scenarios",
              "Define Invalidation Conditions",
              "Support Risk Assessment",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white p-3.5 text-xs font-bold text-[#102747] sm:text-sm"
              >
                <CheckCircle2
                  size={17}
                  className="shrink-0 text-[#176ac8]"
                />

                {item}
              </div>
            ))}
          </div>
        </Panel>

        <Note
          title="Technical Analysis Is Probabilistic"
          tone="blue"
        >
          Technical analysis evaluates possible market
          outcomes. It cannot establish with certainty
          where prices will move next, and historical
          market behavior does not guarantee future results.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="history"
        eyebrow="Origins of Technical Analysis"
        title="A Brief History of Technical Analysis"
      >
        <Paragraph>
          The observation of market prices and recurring
          trading behavior predates modern electronic
          trading platforms. Early market participants
          developed various methods for recording and
          interpreting price changes over time.
        </Paragraph>

        <Paragraph>
          Modern Western technical analysis is closely
          associated with the work of Charles Dow.
          His observations about market movements provided
          foundations for what later became known as Dow
          Theory.
        </Paragraph>

        <Paragraph>
          Dow Theory helped establish the importance of
          distinguishing primary market trends from
          secondary reactions and shorter-term price
          fluctuations.
        </Paragraph>

        <Paragraph>
          Advances in computing subsequently made it
          possible to calculate moving averages, momentum
          oscillators, volatility indicators and other
          analytical measurements automatically.
        </Paragraph>

        <Paragraph>
          Today's trading platforms provide extensive
          charting, historical data and strategy-testing
          capabilities. However, more advanced tools do
          not necessarily produce more reliable results.
          Explore our{" "}
          <ArticleLink href={LINKS.platforms}>
            MetaTrader 5 vs cTrader comparison
          </ArticleLink>{" "}
          for additional information about modern trading
          platforms.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="principles"
        eyebrow="Core Assumptions"
        title="The Three Main Principles of Technical Analysis"
      >
        <Paragraph>
          Traditional technical analysis is built around
          three broad assumptions concerning market
          information, price trends and recurring market
          behavior.
        </Paragraph>

        <PrinciplesGrid />

        <SubHeading>
          1. Market Prices Reflect Available Information
        </SubHeading>

        <Paragraph>
          The technical approach assumes that price
          reflects the combined influence of many market
          participants, including their expectations,
          available information and buying or selling
          activity.
        </Paragraph>

        <Paragraph>
          This does not mean that markets possess all
          relevant information or incorporate every new
          development immediately. Unexpected economic
          announcements and other events can significantly
          alter price behavior.
        </Paragraph>

        <SubHeading>
          2. Prices Tend to Develop Trends
        </SubHeading>

        <Paragraph>
          Market movements can develop into sustained
          upward or downward trends. During other periods,
          price may remain within a relatively stable
          trading range.
        </Paragraph>

        <Paragraph>
          Trend analysis attempts to distinguish directional
          movement from temporary corrections, consolidation
          and potential structural changes.
        </Paragraph>

        <SubHeading>
          3. Certain Market Behaviors Can Repeat
        </SubHeading>

        <Paragraph>
          Recurring participant behaviors, expectations,
          risk preferences and reactions to changing market
          conditions may contribute to the development of
          similar price formations over time.
        </Paragraph>

        <Paragraph>
          However, visual similarity does not establish
          that two historical patterns have the same
          probability of success. Liquidity, volatility
          and market conditions may be substantially
          different.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="chart-types"
        eyebrow="Trading Charts"
        title="Types of Charts Used in Technical Analysis"
      >
        <Paragraph>
          A trading chart represents changes in the price
          of a financial instrument over time. Different
          chart formats present market information in
          different ways, even when they use the same
          underlying data.
        </Paragraph>

        <ChartTypesGrid />

        <SubHeading>Line Charts</SubHeading>

        <Paragraph>
          A line chart commonly connects the closing
          prices of successive periods. This provides a
          simplified view of the broader price direction,
          making it useful for observing general trends
          without displaying every intraperiod fluctuation.
        </Paragraph>

        <SubHeading>Bar Charts</SubHeading>

        <Paragraph>
          A bar chart displays the opening, highest,
          lowest and closing prices for each period.
          These four values are commonly abbreviated
          as OHLC data.
        </Paragraph>

        <Paragraph>
          The vertical bar represents the price range,
          while horizontal marks indicate the opening
          and closing prices.
        </Paragraph>

        <SubHeading>Candlestick Charts</SubHeading>

        <Paragraph>
          Candlestick charts present OHLC information
          through candle bodies and upper or lower
          shadows. Their visual structure makes it
          easier to compare the relationship between
          opening and closing prices across periods.
        </Paragraph>

        <Panel
          title="Line Charts vs Bar Charts vs Candlesticks"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={[
              "Chart Type",
              "Data Displayed",
              "Common Use",
            ]}
            rows={[
              [
                "Line",
                "Usually closing prices",
                "Broad trend observation",
              ],
              [
                "Bar",
                "Open, high, low, close",
                "Price range analysis",
              ],
              [
                "Candlestick",
                "OHLC through bodies and wicks",
                "Price action and pattern analysis",
              ],
            ]}
          />
        </Panel>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="candlesticks"
        eyebrow="Candlestick Fundamentals"
        title="How to Read Candlestick Charts in Trading"
      >
        <Paragraph>
          Every candlestick summarizes price activity
          during a specified period. On an hourly chart,
          one candle represents an hour of market data.
          On a daily chart, it represents a trading day
          according to the applicable market and data
          provider.
        </Paragraph>

        <CandlestickVisual />

        <Panel
          title="The Four Components of OHLC Data"
          icon={<ChartCandlestick size={21} />}
        >
          <DataTable
            headers={[
              "Component",
              "Definition",
            ]}
            rows={[
              [
                "Open",
                "Price at the beginning of the selected period",
              ],
              [
                "High",
                "Highest price recorded during the period",
              ],
              [
                "Low",
                "Lowest price recorded during the period",
              ],
              [
                "Close",
                "Price at the end of the selected period",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          Candlestick Bodies and Wicks
        </SubHeading>

        <Paragraph>
          The body represents the difference between the
          opening and closing prices. The upper and lower
          wicks represent price excursions beyond the body.
        </Paragraph>

        <Paragraph>
          A bullish candle closes above its opening price,
          while a bearish candle closes below it. These
          descriptions refer to the individual candle,
          not necessarily the direction of the broader
          market trend.
        </Paragraph>

        <Paragraph>
          Common candlestick formations include doji
          candles, hammers and engulfing patterns. Their
          interpretation depends on the preceding price
          movement, surrounding market structure and
          relevant price levels.
        </Paragraph>

        <Note
          title="A Candlestick Does Not Reveal Every Price Movement"
          tone="blue"
        >
          OHLC data summarizes a period but does not
          necessarily reveal the exact sequence in which
          its high, low and other intraperiod prices
          occurred.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="market-trends"
        eyebrow="Price Structure"
        title="How to Identify Market Trends and Market Structure"
      >
        <Paragraph>
          Market structure describes the relationship
          between successive price highs and lows.
          Understanding these relationships is fundamental
          to distinguishing directional trends from
          consolidating markets.
        </Paragraph>

        <MarketStructureVisual />

        <Panel
          title="Market Structure Terminology"
          icon={<Activity size={21} />}
        >
          <DataTable
            headers={[
              "Abbreviation",
              "Meaning",
              "Description",
            ]}
            rows={[
              [
                "HH",
                "Higher High",
                "A swing high above the previous high",
              ],
              [
                "HL",
                "Higher Low",
                "A swing low above the previous low",
              ],
              [
                "LH",
                "Lower High",
                "A swing high below the previous high",
              ],
              [
                "LL",
                "Lower Low",
                "A swing low below the previous low",
              ],
            ]}
          />
        </Panel>

        <SubHeading>Uptrend</SubHeading>

        <Paragraph>
          An uptrend is typically characterized by a
          sequence of higher swing highs and higher swing
          lows. Temporary declines may occur without
          changing the larger upward structure.
        </Paragraph>

        <SubHeading>Downtrend</SubHeading>

        <Paragraph>
          A downtrend generally develops through lower
          swing highs and lower swing lows. Upward
          corrections can occur while the broader
          directional structure remains bearish.
        </Paragraph>

        <SubHeading>Sideways or Range-Bound Markets</SubHeading>

        <Paragraph>
          During consolidation, price may fluctuate
          between relatively identifiable upper and lower
          areas without developing a sustained directional
          trend.
        </Paragraph>

        <SubHeading>
          Pullback vs Trend Reversal
        </SubHeading>

        <Paragraph>
          A pullback is a movement against an existing
          trend that may be temporary. A trend reversal
          involves a more substantial change in directional
          structure.
        </Paragraph>

        <Paragraph>
          Distinguishing between the two can be difficult
          while a movement is still developing. A single
          candle or broken trendline does not necessarily
          confirm a reversal.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="support-resistance"
        eyebrow="Price Levels"
        title="Support and Resistance in Technical Analysis"
      >
        <Paragraph>
          Support and resistance are areas where market
          behavior may change due to the interaction
          between buying and selling activity.
        </Paragraph>

        <Paragraph>
          <Strong>Support</Strong> describes an area where
          buying interest may increase or selling pressure
          may weaken. <Strong>Resistance</Strong> describes
          an area where selling interest may increase or
          buying pressure may weaken.
        </Paragraph>

        <SupportResistanceVisual />

        <SubHeading>
          Price Levels vs Price Zones
        </SubHeading>

        <Paragraph>
          Support and resistance do not always occur at
          an exact price. In many cases, market reactions
          take place across a range of prices, particularly
          in instruments with substantial volatility.
        </Paragraph>

        <Paragraph>
          Representing an area as a zone can acknowledge
          this uncertainty more effectively than treating
          every price level as an absolute boundary.
        </Paragraph>

        <SubHeading>
          Breakouts, Breakdowns and Retests
        </SubHeading>

        <Paragraph>
          A breakout occurs when price moves above an
          established resistance area. A breakdown refers
          to a move below support.
        </Paragraph>

        <Paragraph>
          After crossing an important area, price may
          return to test it. Previous resistance can
          sometimes behave as support, while previous
          support can sometimes behave as resistance.
        </Paragraph>

        <Paragraph>
          Not all breakouts are sustained, and a retest
          does not occur in every market situation.
          Our{" "}
          <ArticleLink href={LINKS.supportResistance}>
            support and resistance guide
          </ArticleLink>{" "}
          covers these concepts in greater detail.
        </Paragraph>

        <Paragraph>
          Calculated reference levels can also be explored
          using the{" "}
          <ArticleLink href={LINKS.pivotCalculator}>
            pivot point calculator
          </ArticleLink>,
          although calculated levels do not automatically
          establish reliable support or resistance.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="trendlines"
        eyebrow="Technical Drawing Tools"
        title="Understanding Trendlines and Price Channels"
      >
        <Paragraph>
          A trendline is a chart annotation that connects
          selected price highs or lows to describe the
          general direction of a market movement.
        </Paragraph>

        <TrendlinesVisual />

        <Paragraph>
          An ascending trendline typically connects
          rising swing lows, while a descending trendline
          connects declining swing highs.
        </Paragraph>

        <Paragraph>
          Two points are sufficient to draw a straight
          line geometrically. However, further price
          reactions may provide additional information
          about how well the line represents market
          behavior.
        </Paragraph>

        <SubHeading>
          What Is a Price Channel?
        </SubHeading>

        <Paragraph>
          A price channel consists of approximately
          parallel boundaries that contain a series of
          price movements. Channels may be ascending,
          descending or horizontal.
        </Paragraph>

        <Paragraph>
          They provide a way to describe the range
          and direction of price movement, but accelerating
          trends or changing volatility can cause price
          to move outside the channel.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="technical-indicators"
        eyebrow="Technical Indicators"
        title="The Most Common Technical Analysis Indicators"
      >
        <Paragraph>
          Technical indicators are mathematical tools
          calculated from market data. They transform
          price, volume or related information into
          measurements that describe specific characteristics
          of market behavior.
        </Paragraph>

        <Paragraph>
          Different indicators serve different purposes.
          Understanding what an indicator actually
          measures is more important than simply
          identifying whether its latest reading is
          rising or falling.
        </Paragraph>

        <IndicatorTable />

        <IndicatorChart />

        <SubHeading>Trend Indicators</SubHeading>

        <Paragraph>
          Trend indicators such as simple moving averages
          (SMA) and exponential moving averages (EMA)
          smooth historical price information to provide
          perspective on market direction.
        </Paragraph>

        <Paragraph>
          These indicators rely on previously recorded
          prices, meaning their readings can lag behind
          abrupt changes in market direction.
        </Paragraph>

        <SubHeading>Momentum Indicators</SubHeading>

        <Paragraph>
          Momentum indicators assess characteristics of
          price change. Common examples include the{" "}
          <ArticleLink href={LINKS.rsi}>
            Relative Strength Index (RSI)
          </ArticleLink>{" "}
          and Stochastic oscillator.
        </Paragraph>

        <Paragraph>
          The{" "}
          <ArticleLink href={LINKS.macd}>
            Moving Average Convergence Divergence
          </ArticleLink>{" "}
          combines moving average relationships with
          information that can help describe momentum
          changes.
        </Paragraph>

        <Paragraph>
          When price and momentum behave differently,
          the relationship may form a{" "}
          <ArticleLink href={LINKS.divergence}>
            trading divergence
          </ArticleLink>.
          Such a difference can provide additional market
          context but does not independently establish
          that a reversal will occur.
        </Paragraph>

        <SubHeading>Volatility Indicators</SubHeading>

        <Paragraph>
          Volatility indicators measure the extent of
          market movement rather than necessarily
          its direction.
        </Paragraph>

        <Paragraph>
          The{" "}
          <ArticleLink href={LINKS.atr}>
            Average True Range (ATR)
          </ArticleLink>{" "}
          is a widely used measure of average price
          range, while Bollinger Bands describe price
          dispersion around a moving average.
        </Paragraph>

        <Paragraph>
          Increasing volatility does not automatically
          indicate bullish or bearish market conditions.
          A rising ATR, for example, describes a larger
          average price range without specifying the
          direction of that movement.
        </Paragraph>

        <SubHeading>Volume and Trading Activity</SubHeading>

        <Paragraph>
          Volume analysis studies the amount of trading
          activity associated with price movements.
          Its interpretation depends on how the relevant
          market records and distributes volume data.
        </Paragraph>

        <Paragraph>
          Spot forex is decentralized, so the volume
          displayed by an individual broker does not
          necessarily represent total global foreign
          exchange activity.
        </Paragraph>

        <Paragraph>
          Retail forex platforms may provide tick
          volume, which measures the number of price
          updates during a period rather than the total
          financial amount traded across the global market.
        </Paragraph>

        <Note
          title="More Indicators Do Not Necessarily Mean Better Analysis"
          tone="blue"
        >
          Several indicators may use the same underlying
          data and measure closely related characteristics.
          Agreement between them does not automatically
          represent independent confirmation.
        </Note>
      </ArticleSection>

      <FeaturedPartnerCard broker={broker} />

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="chart-patterns"
        eyebrow="Price Formations"
        title="Common Chart Patterns in Technical Analysis"
      >
        <Paragraph>
          Chart patterns are recognizable configurations
          of price movements. They can describe consolidation,
          changing market structure or possible transitions
          between directional trends.
        </Paragraph>

        <PatternsGrid />

        <SubHeading>Reversal Patterns</SubHeading>

        <Paragraph>
          Reversal patterns are used to study whether an
          established trend may be losing its existing
          structure. Examples include head and shoulders,
          double tops and double bottoms.
        </Paragraph>

        <Paragraph>
          Recognizing a familiar shape is only the
          beginning of the analysis. Market context,
          pattern completion conditions and invalidation
          levels remain important.
        </Paragraph>

        <SubHeading>Continuation Patterns</SubHeading>

        <Paragraph>
          Flags, pennants and some consolidating formations
          may occur during temporary pauses within
          established market trends.
        </Paragraph>

        <Paragraph>
          Although these formations are commonly classified
          as continuation patterns, price can break against
          the previous trend and invalidate the expected
          scenario.
        </Paragraph>

        <Paragraph>
          Other price formations may involve{" "}
          <ArticleLink href={LINKS.gaps}>
            trading gaps
          </ArticleLink>,
          particularly around market closures, reopening
          periods or significant changes in information.
        </Paragraph>

        <ReadingLink
          href={LINKS.headAndShoulders}
          title="Head and Shoulders Pattern: Complete Guide"
          description="Explore regular and inverse formations, neckline confirmation, measured moves and pattern failure."
        />
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="analysis-methods"
        eyebrow="Technical Analysis Methods"
        title="What Are the Different Types of Technical Analysis?"
      >
        <Paragraph>
          Technical analysis is a broad field rather
          than a single strategy. Analysts may use
          different tools and analytical approaches
          depending on the market data available and
          the characteristics they want to study.
        </Paragraph>

        <MethodsGrid />

        <SubHeading>
          Classical Technical Analysis vs Price Action
        </SubHeading>

        <Paragraph>
          Classical technical analysis commonly includes
          trend analysis, support and resistance, price
          channels and chart formations.
        </Paragraph>

        <Paragraph>
          Price action analysis places greater emphasis
          on direct observation of price movements,
          individual candles and the relationship between
          swing highs and lows.
        </Paragraph>

        <Paragraph>
          These approaches are not mutually exclusive.
          Both can be used to describe the same market
          from complementary perspectives.
        </Paragraph>

        <SubHeading>
          Fibonacci Retracement and Extension Analysis
        </SubHeading>

        <Paragraph>
          Fibonacci tools apply selected ratios to an
          identified price movement. Retracement levels
          describe possible areas within a correction,
          while extension levels project reference areas
          beyond a selected movement.
        </Paragraph>

        <Paragraph>
          These calculated values do not guarantee a
          market reaction. Learn more in our{" "}
          <ArticleLink href={LINKS.fibonacci}>
            Fibonacci trading levels guide
          </ArticleLink>{" "}
          or explore the{" "}
          <ArticleLink href={LINKS.fibonacciCalculator}>
            Fibonacci calculator
          </ArticleLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="timeframes"
        eyebrow="Chart Timeframes"
        title="What Is the Best Timeframe for Technical Analysis?"
      >
        <Paragraph>
          A chart timeframe defines the period represented
          by each price bar or candlestick. The chosen
          timeframe influences the amount of historical
          detail visible and the market structures that
          become apparent.
        </Paragraph>

        <Panel
          title="Common Trading Timeframes"
          icon={<Clock3 size={21} />}
        >
          <DataTable
            headers={[
              "Timeframe",
              "Period",
              "Common Application",
            ]}
            rows={[
              [
                "M1 – M5",
                "1–5 minutes",
                "Very short-term price analysis",
              ],
              [
                "M15 – M30",
                "15–30 minutes",
                "Short-term market movements",
              ],
              [
                "H1",
                "1 hour",
                "Intraday trend assessment",
              ],
              [
                "H4",
                "4 hours",
                "Swing movements and corrections",
              ],
              [
                "D1",
                "1 day",
                "Broader daily market trends",
              ],
              [
                "W1 / MN1",
                "Week / Month",
                "Long-term market direction",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          Multi-Timeframe Technical Analysis
        </SubHeading>

        <Paragraph>
          Multi-timeframe analysis involves comparing price
          behavior across different chart periods. A higher
          timeframe can describe the broader market context,
          while a lower timeframe provides a more detailed
          view of individual movements within it.
        </Paragraph>

        <MultiTimeframeVisual />

        <Paragraph>
          A bearish daily chart and a bullish hourly
          chart do not necessarily contradict one another.
          The hourly movement may represent an upward
          correction within the larger daily downtrend.
        </Paragraph>

        <TechnicalAnalysisCard />
      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="how-to-use"
        eyebrow="Practical Technical Analysis"
        title="How to Use Technical Analysis in Trading"
      >
        <Paragraph>
          Applying technical analysis involves more than
          identifying an indicator crossover or a familiar
          formation. A structured process establishes
          the market context, identifies relevant evidence
          and defines the conditions under which an
          analytical hypothesis would become invalid.
        </Paragraph>

        <AnalysisWorkflow />

        <SubHeading>
          Establish the Market Context
        </SubHeading>

        <Paragraph>
          The analytical process begins with identifying
          the instrument, relevant timeframe and current
          market environment.
        </Paragraph>

        <Paragraph>
          Price behavior may differ between active
          trading sessions and quieter periods. Economic
          announcements can also change market volatility
          and execution conditions.
        </Paragraph>

        <Paragraph>
          The{" "}
          <ArticleLink href={LINKS.marketHours}>
            market hours tool
          </ArticleLink>{" "}
          and{" "}
          <ArticleLink href={LINKS.calendar}>
            economic calendar
          </ArticleLink>{" "}
          can provide additional context about scheduled
          sessions and market events.
        </Paragraph>

        <SubHeading>
          Define the Conditions Behind a Scenario
        </SubHeading>

        <Paragraph>
          A technical scenario should explain the evidence
          supporting it, including market structure,
          important levels and relevant indicator readings.
        </Paragraph>

        <Paragraph>
          It must also account for the possibility that
          the market behaves differently. Establishing
          an invalidation condition helps distinguish
          a testable hypothesis from an unrestricted
          prediction.
        </Paragraph>

        <SubHeading>
          Technical Analysis and Risk Management
        </SubHeading>

        <Paragraph>
          An analytical price level does not independently
          determine the appropriate amount of financial
          exposure. Position size, contract specifications,
          stop distance and execution costs influence
          the potential financial outcome.
        </Paragraph>

        <Paragraph>
          Risk management therefore represents a separate
          but closely related part of the trading process.
          A technically plausible scenario can still
          produce substantial losses when financial
          exposure is excessive.
        </Paragraph>

        <ReadingLink
          href={LINKS.riskManagement}
          title="Forex Risk and Money Management"
          description="Learn about position sizing, risk-to-reward ratios, stop losses, drawdown and trading risk calculations."
        />

        <Panel
          title="Trading Calculators for Risk Assessment"
          icon={<Calculator size={21} />}
        >
          <div className="grid gap-2.5 sm:grid-cols-2">
            <ReadingLink
              href={LINKS.riskCalculator}
              title="Risk Calculator"
              description="Calculate hypothetical financial risk."
            />

            <ReadingLink
              href={LINKS.lotCalculator}
              title="Position Size Calculator"
              description="Estimate position size from selected inputs."
            />

            <ReadingLink
              href={LINKS.pipCalculator}
              title="Pip Value Calculator"
              description="Calculate the monetary value of a pip."
            />

            <ReadingLink
              href={LINKS.profitCalculator}
              title="Profit and Loss Calculator"
              description="Evaluate hypothetical price movement outcomes."
            />
          </div>
        </Panel>
      </ArticleSection>

      {/* =====================================================
          SECTION 14
      ===================================================== */}

      <ArticleSection
        id="practical-examples"
        eyebrow="Educational Trading Examples"
        title="Technical Analysis Examples in Forex and Gold Trading"
      >
        <Paragraph>
          The relationship between market structure,
          price levels and risk assessment becomes clearer
          through hypothetical examples.
        </Paragraph>

        <Paragraph>
          In the first illustration, EUR/USD develops
          an upward structure followed by a pullback.
          The scenario includes a hypothetical reference
          entry, a predefined invalidation area and
          a theoretical target.
        </Paragraph>

        <Paragraph>
          The second illustration considers gold within
          a broader downward structure, followed by
          a retracement toward potential resistance.
          All prices are illustrative and do not represent
          current market recommendations.
        </Paragraph>

        <TradingExamples />

        <SubHeading>
          Understanding the Risk-to-Reward Calculation
        </SubHeading>

        <Paragraph>
          In the EUR/USD example, the difference between
          1.0850 and 1.0800 equals 50 pips, while the
          difference between 1.0850 and 1.0950 equals
          100 pips.
        </Paragraph>

        <Paragraph>
          In the gold example, the hypothetical adverse
          price distance is $10 per ounce, compared with
          a potential favorable movement of $20 per ounce.
        </Paragraph>

        <Paragraph>
          Both examples represent a theoretical 1:2
          risk-to-reward ratio before trading costs.
          The actual financial outcome depends on position
          size, contract specifications and execution.
        </Paragraph>

        <Note
          title="What Happens When the Technical Scenario Fails?"
          tone="amber"
        >
          A market move beyond the predefined invalidation
          area challenges the original hypothesis.
          Stop-loss orders do not guarantee execution at
          a specific price under all market conditions,
          particularly during gaps or periods of substantial
          volatility.
        </Note>

        <SubHeading>
          Does Technical Analysis Work the Same Way in Every Market?
        </SubHeading>

        <Paragraph>
          Technical analysis concepts can be applied
          across different asset classes, but markets
          differ in liquidity, contract structure,
          trading hours, volatility and fundamental
          influences.
        </Paragraph>

        <Panel
          title="Technical Analysis Across Financial Markets"
          icon={<BarChart3 size={21} />}
        >
          <DataTable
            headers={[
              "Market",
              "Important Analytical Considerations",
            ]}
            rows={[
              [
                "Forex",
                "Trading sessions, interest rates and economic data",
              ],
              [
                <ArticleLink href={LINKS.gold}>
                  Gold
                </ArticleLink>,
                "US dollar behavior, yields and volatility",
              ],
              [
                <ArticleLink href={LINKS.us30}>
                  Dow Jones (US30)
                </ArticleLink>,
                "US equity sessions and economic developments",
              ],
              [
                <ArticleLink href={LINKS.nasdaq}>
                  Nasdaq 100
                </ArticleLink>,
                "Technology sector performance and interest rates",
              ],
              [
                <ArticleLink href={LINKS.sp500}>
                  S&P 500
                </ArticleLink>,
                "Broad equity trends and economic conditions",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          Analyzing an underlying asset is also different
          from trading exposure through a derivative
          contract. Our guide to{" "}
          <ArticleLink href={LINKS.stocksVsCfds}>
            stocks vs CFDs
          </ArticleLink>{" "}
          explains important differences in product ownership,
          exposure and risk.
        </Paragraph>

        <Paragraph>
          For gold specifically, differences in contract
          specifications and execution expenses may affect
          hypothetical calculations. See our{" "}
          <ArticleLink href={LINKS.goldSpread}>
            gold spreads and trading costs guide
          </ArticleLink>{" "}
          for further information.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 15
      ===================================================== */}

      <ArticleSection
        id="technical-vs-fundamental"
        eyebrow="Market Analysis Approaches"
        title="Technical Analysis vs Fundamental Analysis"
      >
        <Paragraph>
          Technical and fundamental analysis approach
          financial markets from different perspectives.
          Technical analysis studies market behavior
          through price and related data, while fundamental
          analysis evaluates the economic, financial
          and business factors influencing an asset.
        </Paragraph>

        <Paragraph>
          A fundamental analyst studying a company may
          examine earnings, cash flow, debt and valuation.
          A technical analyst may instead focus on price
          structure, momentum and market reactions around
          established levels.
        </Paragraph>

        <Panel
          title="Technical vs Fundamental Analysis: Key Differences"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={[
              "Comparison",
              "Technical Analysis",
              "Fundamental Analysis",
            ]}
            rows={[
              [
                "Primary Focus",
                "Price and market behavior",
                "Economic and financial factors",
              ],
              [
                "Data Sources",
                "Price, charts and volume",
                "Financial reports and economic data",
              ],
              [
                "Main Tools",
                "Indicators, trends and chart patterns",
                "Valuation and economic analysis",
              ],
              [
                "Objective",
                "Evaluate market behavior and price scenarios",
                "Understand value and influencing factors",
              ],
              [
                "Time Horizon",
                "Short to long term",
                "Depends on analytical objective",
              ],
              [
                "Limitations",
                "False signals and changing market conditions",
                "Valuation uncertainty and market timing",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          Can Fundamental and Technical Analysis Be Combined?
        </SubHeading>

        <Paragraph>
          Yes. Fundamental analysis can provide context
          about the forces influencing a market, while
          technical analysis describes how price responds
          to those forces.
        </Paragraph>

        <Paragraph>
          For example, economic developments may explain
          why expectations are changing in a currency
          market, while chart analysis can describe the
          resulting trend, volatility and price behavior.
        </Paragraph>

        <Paragraph>
          Combining analytical approaches may provide a
          broader perspective, but it does not eliminate
          uncertainty or guarantee successful trading
          outcomes.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 16
      ===================================================== */}

      <ArticleSection
        id="accuracy"
        eyebrow="Reliability and Strategy Testing"
        title="Does Technical Analysis Really Work?"
      >
        <Paragraph>
          There is no universal success rate for technical
          analysis. Its practical usefulness depends on
          the specific rules, market, instrument, timeframe,
          risk controls and evaluation methods involved.
        </Paragraph>

        <Paragraph>
          Some technical approaches may perform differently
          under different market conditions. A method that
          describes sustained trends may be less useful
          during periods of frequent reversals or
          range-bound price behavior.
        </Paragraph>

        <SubHeading>
          Technical Analysis Accuracy vs Profitability
        </SubHeading>

        <Paragraph>
          Accuracy, winning percentage and profitability
          are distinct concepts. A strategy with a
          relatively high percentage of winning trades
          can still lose money if its average losses
          substantially exceed its average gains.
        </Paragraph>

        <Panel
          title="Why a Higher Win Rate Does Not Guarantee Better Results"
          icon={<BarChart3 size={21} />}
          footnote="Hypothetical arithmetic example using ten trades per strategy, fixed loss amounts within each strategy and no execution costs."
        >
          <DataTable
            headers={[
              "Performance Metric",
              "Strategy A",
              "Strategy B",
            ]}
            rows={[
              [
                "Total Trades",
                "10",
                "10",
              ],
              [
                "Winning Trades",
                "7",
                "4",
              ],
              [
                "Losing Trades",
                "3",
                "6",
              ],
              [
                "Win Rate",
                "70%",
                "40%",
              ],
              [
                "Average Win",
                "$50",
                "$200",
              ],
              [
                "Average Loss",
                "$150",
                "$100",
              ],
              [
                "Gross Profit",
                "$350",
                "$800",
              ],
              [
                "Gross Loss",
                "$450",
                "$600",
              ],
              [
                "Net Result",
                <span className="font-black tabular-nums text-red-700">
                  -$100
                </span>,
                <span className="font-black tabular-nums text-emerald-700">
                  +$200
                </span>,
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          Although Strategy B has a lower winning
          percentage in this hypothetical example, the
          larger average winning amount produces a
          positive arithmetic result.
        </Paragraph>

        <Paragraph>
          This does not establish that either strategy
          would be profitable in real markets. Ten trades
          are insufficient to establish reliable long-term
          strategy effectiveness.
        </Paragraph>

        <SubHeading>
          Backtesting Technical Analysis Strategies
        </SubHeading>

        <Paragraph>
          Backtesting involves applying defined analytical
          or trading rules to historical market data to
          evaluate hypothetical past outcomes.
        </Paragraph>

        <Paragraph>
          A meaningful test requires consistent rules,
          appropriate historical data, realistic cost
          assumptions and safeguards against using
          information that would not have been available
          when the historical decision was made.
        </Paragraph>

        <Paragraph>
          Strategy development data should also be
          distinguished from data used to evaluate the
          strategy outside the development sample.
          Otherwise, excessive optimization can produce
          misleading historical results.
        </Paragraph>

        <Paragraph>
          Actual trading outcomes can differ from
          historical tests because of{" "}
          <ArticleLink href={LINKS.slippage}>
            slippage
          </ArticleLink>,
          changing{" "}
          <ArticleLink href={LINKS.spread}>
            trading spreads
          </ArticleLink>,
          commissions, liquidity constraints and other
          execution factors.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 17
      ===================================================== */}

      <ArticleSection
        id="pros-cons"
        eyebrow="Strengths and Weaknesses"
        title="Advantages and Disadvantages of Technical Analysis"
      >
        <Paragraph>
          Technical analysis provides a useful framework
          for examining market behavior. Its value,
          however, depends on recognizing the limitations
          of the data, assumptions and tools involved.
        </Paragraph>

        <AdvantagesLimitations />

        <Paragraph>
          One of its central limitations is that technical
          tools process historical or currently available
          information, while future prices may respond to
          developments that were unknown when the
          analysis was prepared.
        </Paragraph>

        <Paragraph>
          In leveraged markets, even relatively small
          adverse price movements can have a substantial
          impact on an account. Read our guide to{" "}
          <ArticleLink href={LINKS.leverage}>
            high leverage trading risks
          </ArticleLink>{" "}
          for a more detailed explanation of financial
          exposure and potential losses.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 18
      ===================================================== */}

      <ArticleSection
        id="mistakes"
        eyebrow="Common Trading Mistakes"
        title="Common Technical Analysis Mistakes Beginners Make"
      >
        <Paragraph>
          Many difficulties with technical analysis arise
          not from the absence of sophisticated tools,
          but from inconsistent interpretation, excessive
          complexity or unrealistic expectations.
        </Paragraph>

        <Panel
          title="Common Mistakes and Their Consequences"
          icon={<AlertTriangle size={21} />}
        >
          <DataTable
            headers={[
              "Common Mistake",
              "Potential Problem",
            ]}
            rows={[
              [
                "Using Too Many Indicators",
                "Repeated information and conflicting interpretations",
              ],
              [
                "Ignoring Higher Timeframes",
                "Loss of broader market context",
              ],
              [
                "Relying on One Signal",
                "Insufficient evaluation of other market conditions",
              ],
              [
                "Forcing Chart Patterns",
                "Selective interpretation of price data",
              ],
              [
                "Analyzing Unclosed Candles as Final",
                "Signals may change before the candle closes",
              ],
              [
                "Ignoring Economic Events",
                "Unexpected changes in volatility or direction",
              ],
              [
                "Ignoring Trading Costs",
                "Unrealistic profitability calculations",
              ],
              [
                "Overfitting Historical Data",
                "Poor performance outside the development sample",
              ],
              [
                "Ignoring Position Size",
                "Excessive financial exposure",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          Confirmation bias is another important
          challenge. An analyst may selectively focus
          on evidence supporting an existing prediction
          while overlooking information suggesting that
          the original hypothesis is no longer valid.
        </Paragraph>

        <Paragraph>
          Documenting the original analytical conditions
          and reviewing completed results can help identify
          repeated interpretation errors and distinguish
          strategy limitations from changes in market
          conditions.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 19
      ===================================================== */}

      <ArticleSection
        id="learning-path"
        eyebrow="Technical Analysis for Beginners"
        title="How to Learn Technical Analysis from Scratch"
      >
        <Paragraph>
          Beginners do not need to learn every technical
          indicator or analytical theory simultaneously.
          A structured learning process starts with
          understanding the information displayed on a
          chart before introducing increasingly complex
          analytical tools.
        </Paragraph>

        <Paragraph>
          Chart reading, trends and market structure
          provide the foundation for understanding
          support and resistance, chart patterns and
          indicator behavior.
        </Paragraph>

        <LearningPath />

        <Paragraph>
          Historical examples and hypothetical scenarios
          can help learners observe how analytical
          conditions develop over time. Studying failed
          patterns is just as important as examining
          formations that produced their expected outcomes.
        </Paragraph>

        <Paragraph>
          Understanding financial risk is also essential.
          The{" "}
          <ArticleLink href={LINKS.drawdownCalculator}>
            drawdown calculator
          </ArticleLink>{" "}
          provides a way to explore the hypothetical
          effects of losses on account recovery.
        </Paragraph>

        <Paragraph>
          Additional lessons are available in our{" "}
          <ArticleLink href={LINKS.learnTrading}>
            trading education section
          </ArticleLink>{" "}
          and{" "}
          <ArticleLink href={LINKS.strategies}>
            trading strategies library
          </ArticleLink>.
        </Paragraph>

        <Note
          title="Technical Knowledge Is Not the Same as Trading Proficiency"
          tone="blue"
        >
          Recognizing indicators and chart formations
          does not demonstrate that a strategy will
          produce reliable results. Practical proficiency
          requires consistent evaluation, risk awareness,
          realistic execution assumptions and ongoing review.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 20
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Technical Analysis FAQs"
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
          title="Key Takeaways: Technical Analysis in Trading"
          icon={<CheckCircle2 size={21} />}
        >
          <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 text-xs leading-8 text-slate-700 sm:p-5 sm:text-sm">
            <p className="!m-0">
              Technical analysis provides a structured
              approach to studying price behavior,
              market trends, volatility and potential
              price scenarios using market data.
            </p>

            <p className="!m-0">
              Its main tools include candlestick charts,
              trendlines, support and resistance, technical
              indicators, market structure and recurring
              price formations.
            </p>

            <p className="!m-0">
              Technical analysis can be applied across
              forex, commodities, stocks, indices and
              other financial markets, provided that
              sufficient and appropriate market data
              is available.
            </p>

            <p className="!m-0">
              No indicator or chart pattern guarantees
              future market direction. Effective evaluation
              requires clearly defined conditions, realistic
              testing, an understanding of execution costs
              and appropriate risk assessment.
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

          All prices, charts, calculations and market
          scenarios presented for illustrative purposes
          are hypothetical and do not represent actual
          trades or verified strategy performance.

          Forex, CFDs and other leveraged financial
          instruments involve significant risk and may
          result in the loss of part or all of invested
          capital. In certain circumstances, losses may
          exceed the initial deposit, depending on the
          product, legal entity and applicable account
          protections.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}