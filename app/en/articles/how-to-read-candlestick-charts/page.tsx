import Link from "next/link";
import type { ReactNode } from "react";
import { createClient } from "@/lib/supabase/server";

import {
  Activity,
  BarChart3,
  BookOpen,
  ChartCandlestick,
  CheckCircle2,
  Clock3,
  ExternalLink,
  Globe2,
  Layers3,
  Scale,
  ShieldCheck,
  Star,
  Target,
  TrendingDown,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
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

const SLUG = "how-to-read-candlestick-charts";

const CATEGORY = "Trading Education";

const CATEGORY_HREF = "/en/learn-trading";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "How to Read Candlestick Charts in Trading",

  shortTitle: "How to Read Candlestick Charts",

  seoTitle: "How to Read Candlestick Charts in Trading",

  description:
    "Learn how to read candlestick charts, interpret candle bodies and wicks, understand bullish and bearish patterns, and analyse price action with illustrated trading examples.",

  subcategory: CATEGORY,

  articleType: "Technical Analysis Guide",

  author: "Broker Alarab Editorial Team",

  published: "2027-01-01",

  modified: "2027-01-01",

  heroAlt:
    "Japanese candlestick chart showing bullish and bearish price movements in financial markets",

  heroCaption:
    "Each Japanese candlestick summarises four prices within a selected time period, helping traders interpret price movement and market behaviour.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  education: "/en/learn-trading",

  technical: "/en/articles/what-is-technical-analysis",

  fundamental: "/en/articles/what-is-fundamental-analysis",

  doji: "/en/articles/doji-candlestick-pattern",

  hammer: "/en/articles/hammer-candlestick-pattern",

  hangingMan: "/en/articles/hanging-man-candlestick-pattern",

  invertedHammer:
    "/en/articles/inverted-hammer-candlestick-pattern",

  shootingStar:
    "/en/articles/shooting-star-candlestick-pattern",

  divergence: "/en/articles/divergence-in-trading",

  headShoulders:
    "/en/articles/head-and-shoulders-pattern",

  fibonacci: "/en/articles/fibonacci-trading-levels",

  macd: "/en/articles/macd-indicator",

  atr: "/en/articles/atr-indicator",

  risk: "/en/articles/forex-risk-money-management",

  pip: "/en/articles/what-is-pip-in-forex",

  gaps: "/en/articles/price-gaps-trading",

  spread: "/en/articles/fixed-vs-variable-spread",

  slippage: "/en/articles/forex-slippage",

  leverage: "/en/articles/high-leverage-trading-risks",

  eurusd: "/en/articles/how-to-trade-eurusd",

  gold: "/en/articles/gold-trading-for-beginners",

  calendar: "/en/tools/economic-calendar",

  riskCalculator: "/en/tools/risk-calculator",

  pipCalculator: "/en/tools/pip-calculator",

  technicalSnapshot: "/en/technical-analysis",

  oneroyal: "/en/brokers/oneroyal",
};

/* =========================================================
   REFERENCES
========================================================= */

const SOURCES = [
  {
    title:
      "StockCharts ChartSchool – Introduction to Candlesticks",

    url:
      "https://chartschool.stockcharts.com/table-of-contents/chart-analysis/candlestick-charts/introduction-to-candlesticks",
  },
  {
    title:
      "CME Group – Chart Types: Candlestick, Line and Bar",

    url:
      "https://www.cmegroup.com/education/courses/technical-analysis/chart-types-candlestick-line-bar",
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
    "Japanese Candlesticks",
    "Candlestick Charts",
    "Candlestick Patterns",
    "Technical Analysis",
    "Price Action",
    "Forex Trading",
    "Trading Education",
    "OHLC",
  ],

  keywords: [
    "how to read candlestick charts",
    "how to read candlesticks in trading",
    "candlestick charts for beginners",
    "Japanese candlesticks explained",
    "candlestick chart meaning",
    "how to understand candlestick charts",
    "candlestick chart analysis",
    "candlestick body and wick",
    "bullish and bearish candles",
    "candlestick patterns for beginners",
    "how to read forex candlesticks",
    "candlestick timeframes",
    "candle wick meaning",
    "open high low close",
    "OHLC candlestick chart",
    "price action candlestick analysis",
    "how to read stock candlestick charts",
    "gold trading candlestick charts",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Japanese Candlesticks",
    },
    {
      "@type": "Thing",
      name: "Candlestick Charts",
    },
    {
      "@type": "Thing",
      name: "Technical Analysis",
    },
    {
      "@type": "Thing",
      name: "Price Action",
    },
    {
      "@type": "Thing",
      name: "Financial Markets",
    },
    {
      "@type": "Thing",
      name: "Risk Management",
    },
  ],

  sources: SOURCES.map(({ title, url }) => ({
    title,
    url,
  })),
};

export const metadata = createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "what-are-candlesticks",
    label: "What Are Candlestick Charts?",
  },
  {
    id: "candlestick-anatomy",
    label: "Anatomy of a Candlestick",
  },
  {
    id: "bullish-bearish-candles",
    label: "Bullish vs Bearish Candles",
  },
  {
    id: "body-and-wicks",
    label: "Reading Candle Bodies and Wicks",
  },
  {
    id: "candlestick-timeframes",
    label: "Understanding Candlestick Timeframes",
  },
  {
    id: "how-to-read-candles",
    label: "How to Read Candlesticks Step by Step",
  },
  {
    id: "candlestick-patterns",
    label: "Essential Candlestick Patterns",
  },
  {
    id: "single-multiple-patterns",
    label: "Single and Multiple Candle Patterns",
  },
  {
    id: "market-context",
    label: "Reading Candles in Market Context",
  },
  {
    id: "practical-examples",
    label: "Practical Trading Chart Examples",
  },
  {
    id: "chart-types",
    label: "Candlestick vs Other Chart Types",
  },
  {
    id: "limitations",
    label: "Limitations of Candlestick Analysis",
  },
  {
    id: "common-mistakes",
    label: "Common Candlestick Reading Mistakes",
  },
  {
    id: "practical-test",
    label: "Test Your Candlestick Reading Skills",
  },
  {
    id: "conclusion",
    label: "Key Takeaways",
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
    question: "What is a candlestick chart in trading?",

    answer:
      "A candlestick chart is a visual representation of financial market prices. Each candle displays the opening, highest, lowest and closing prices recorded within a selected time period, such as five minutes, one hour or one trading day.",
  },
  {
    question: "How do beginners read candlestick charts?",

    answer:
      "Start by identifying the chart timeframe, then examine the candle's opening and closing prices, colour, body size and upper and lower wicks. Compare the candle with previous price movements and consider its position within the broader trend.",
  },
  {
    question:
      "What is the difference between green and red candlesticks?",

    answer:
      "A green candle normally indicates that the closing price is higher than the opening price. A red candle indicates that the closing price is lower than the opening price. Chart colours can be customised depending on the trading platform.",
  },
  {
    question: "What does a long candlestick wick mean?",

    answer:
      "A long wick indicates that price reached a level relatively far from the real body before moving away from that extreme. It may reflect price rejection or volatility, but its interpretation depends on market context.",
  },
  {
    question:
      "What is the best timeframe for reading candlestick charts?",

    answer:
      "There is no universally best timeframe. Higher timeframes such as four-hour and daily charts provide a broader view of price movements, while lower timeframes reveal shorter-term detail and may display more frequent price fluctuations.",
  },
  {
    question:
      "Can candlestick patterns predict future price movements?",

    answer:
      "Candlestick patterns describe historical price behaviour and may help traders form probabilistic expectations. They cannot reliably predict every future price movement, and individual patterns can fail.",
  },
  {
    question:
      "What is the difference between a hammer and a hanging man?",

    answer:
      "Both patterns have a small real body near the upper end of their range and a long lower wick. A hammer appears after a price decline, while a hanging man appears after a price advance. Their potential implications depend on the preceding trend.",
  },
  {
    question:
      "Are candlestick charts the same in forex, gold and stocks?",

    answer:
      "The basic principles of reading OHLC candlesticks are the same across these markets. However, trading hours, liquidity, volatility, price gaps and execution conditions differ between assets.",
  },
  {
    question:
      "Should you wait for a candlestick to close before analysing it?",

    answer:
      "An unfinished candle can change its colour, body size and wick length before its trading period ends. Patterns requiring specific closing conditions cannot be fully assessed until the relevant candle has closed.",
  },
  {
    question:
      "Can you analyse a market using candlestick patterns alone?",

    answer:
      "Candlesticks can provide the foundation for price action analysis. However, interpreting isolated candle formations without considering market structure, support and resistance, volatility and risk can produce misleading conclusions.",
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
  rating: number | string | null;
  real_account_url: string | null;
};

async function getFeaturedBroker(): Promise<FeaturedBroker | null> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(
        "slug,name,name_en,logo,rating,real_account_url"
      )
      .eq("slug", "oneroyal")
      .eq("publication_status", "published")
      .eq("is_full_review", true)
      .maybeSingle();

    if (error) {
      console.error(
        "[Candlestick Featured Broker]",
        error.message
      );

      return null;
    }

    return data as FeaturedBroker | null;
  } catch (error) {
    console.error(
      "[Candlestick Featured Broker]",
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
   COMMON ARTICLE COMPONENTS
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
    <div
      dir="ltr"
      className="my-5 overflow-hidden rounded-2xl border border-slate-200 bg-[#f4f7fa] sm:my-7"
    >
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3 sm:px-5 sm:py-4">
        <span className="flex shrink-0 items-center text-[#e1b95c]">
          {icon}
        </span>

        <h3 className="!m-0 !text-[14px] !font-bold !leading-6 !text-white sm:!text-[17px]">
          {title}
        </h3>
      </div>

      <div className="p-3 sm:p-5">
        {children}
      </div>

      {footnote && (
        <div className="border-t border-slate-200 px-3.5 py-2.5 text-[11px] leading-6 text-slate-500 sm:px-5 sm:text-xs">
          {footnote}
        </div>
      )}
    </div>
  );
}

function DataTable({
  headers,
  rows,
  minWidth = 480,
}: {
  headers: string[];
  rows: ReactNode[][];
  minWidth?: number;
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table
        dir="ltr"
        className="!m-0 w-full border-collapse text-[12px] sm:text-sm"
        style={{ minWidth }}
      >
        <thead>
          <tr className="bg-[#e8eff7]">
            {headers.map((header, index) => (
              <th
                key={index}
                className={`border-b border-slate-200 px-3 py-3.5 font-bold text-[#102747] ${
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
          {rows.map((row, index) => (
            <tr
              key={index}
              className="odd:bg-white even:bg-[#f8fafc]"
            >
              {row.map((cell, columnIndex) => (
                <td
                  key={columnIndex}
                  className={`border-b border-slate-200 px-3 py-3.5 leading-6 ${
                    columnIndex === 0
                      ? "text-left font-semibold text-[#102747]"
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
  );
}

function BulletList({
  items,
}: {
  items: ReactNode[];
}) {
  return (
    <div className="my-4 space-y-2.5">
      {items.map((item, index) => (
        <div
          key={index}
          className="flex items-start gap-2.5 rounded-lg border border-slate-100 bg-[#f8fafc] px-3 py-2.5"
        >
          <CheckCircle2
            size={16}
            className="mt-1 shrink-0 text-[#176ac8]"
          />

          <div className="text-[13px] leading-7 text-slate-700 sm:text-[15px]">
            {item}
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   CANDLESTICK CHART COMPONENT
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

function CandleChart({
  candles,
  label,
  highlightedIndex,
  levels = [],
}: {
  candles: Candle[];
  label: string;
  highlightedIndex?: number;
  levels?: ChartLevel[];
}) {
  const width = 380;

  const height = 220;

  const paddingX = 24;

  const paddingY = 22;

  const maximum = Math.max(
    ...candles.map((candle) => candle.high),
    ...levels.map((level) => level.value)
  );

  const minimum = Math.min(
    ...candles.map((candle) => candle.low),
    ...levels.map((level) => level.value)
  );

  const range = maximum - minimum || 1;

  const highest = maximum + range * 0.12;

  const lowest = minimum - range * 0.12;

  const translateY = (price: number) =>
    paddingY +
    ((highest - price) / (highest - lowest)) *
      (height - paddingY * 2);

  const spacing =
    (width - paddingX * 2) / candles.length;

  const bodyWidth = Math.min(
    24,
    Math.max(8, spacing * 0.55)
  );

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      direction="ltr"
      role="img"
      aria-label={label}
      className="block h-auto w-full rounded-lg"
    >
      <rect
        width={width}
        height={height}
        rx="10"
        fill="#f4f7fa"
      />

      {[44, 88, 132, 176].map((y) => (
        <line
          key={y}
          x1="12"
          y1={y}
          x2={width - 12}
          y2={y}
          stroke="#dce5ee"
          strokeWidth="1"
        />
      ))}

      {levels.map((level) => (
        <g key={`${level.label}-${level.value}`}>
          <line
            x1="12"
            y1={translateY(level.value)}
            x2={width - 12}
            y2={translateY(level.value)}
            stroke={level.color}
            strokeWidth="1.6"
            strokeDasharray="6 5"
          />

          <text
            x={width - 15}
            y={translateY(level.value) - 6}
            textAnchor="end"
            fontSize="10"
            fontWeight="700"
            fill={level.color}
          >
            {level.label}
          </text>
        </g>
      ))}

      {candles.map((candle, index) => {
        const x =
          paddingX + spacing * index + spacing / 2;

        const color =
          candle.close > candle.open
            ? "#059669"
            : candle.close < candle.open
              ? "#dc2626"
              : "#b4913e";

        const top = translateY(
          Math.max(candle.open, candle.close)
        );

        const bottom = translateY(
          Math.min(candle.open, candle.close)
        );

        const bodyHeight = Math.max(
          2.5,
          bottom - top
        );

        return (
          <g key={index}>
            {highlightedIndex === index && (
              <rect
                x={x - bodyWidth / 2 - 7}
                y={translateY(candle.high) - 7}
                width={bodyWidth + 14}
                height={Math.max(
                  10,
                  translateY(candle.low) -
                    translateY(candle.high) +
                    14
                )}
                rx="5"
                fill="#e1b95c"
                fillOpacity="0.09"
                stroke="#b4913e"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
            )}

            <line
              x1={x}
              y1={translateY(candle.high)}
              x2={x}
              y2={translateY(candle.low)}
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
            />

            <rect
              x={x - bodyWidth / 2}
              y={top}
              width={bodyWidth}
              height={bodyHeight}
              rx="1.5"
              fill={color}
            />
          </g>
        );
      })}
    </svg>
  );
}

/* =========================================================
   SINGLE CANDLE ILLUSTRATION
========================================================= */

function CandleIllustration({
  candle,
  label,
}: {
  candle: Candle;
  label: string;
}) {
  return (
    <CandleChart
      candles={[candle]}
      label={label}
    />
  );
}

/* =========================================================
   ARTICLE OVERVIEW
========================================================= */

function CandlestickOverview() {
  const cards = [
    {
      title: "Open",
      description:
        "The first recorded price of the period.",
      color: "#176ac8",
    },
    {
      title: "High",
      description:
        "The highest price reached during the period.",
      color: "#059669",
    },
    {
      title: "Low",
      description:
        "The lowest price reached during the period.",
      color: "#dc2626",
    },
    {
      title: "Close",
      description:
        "The final recorded price of the period.",
      color: "#b4913e",
    },
  ];

  return (
    <Panel
      title="The Four Prices Every Candlestick Displays"
      icon={<ChartCandlestick size={21} />}
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {cards.map((item) => (
          <div
            key={item.title}
            className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
          >
            <div
              className="text-base font-bold sm:text-lg"
              style={{ color: item.color }}
            >
              {item.title}
            </div>

            <div className="mt-2 text-[12px] leading-6 text-slate-600">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   CANDLESTICK ANATOMY
========================================================= */

function AnatomyDiagram({
  bullish,
}: {
  bullish: boolean;
}) {
  const color = bullish ? "#059669" : "#dc2626";

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3">
      <div
        className={`text-center text-[14px] font-bold sm:text-base ${
          bullish ? "text-emerald-700" : "text-red-600"
        }`}
      >
        {bullish ? "Bullish Candle" : "Bearish Candle"}
      </div>

      <svg
        viewBox="0 0 340 250"
        direction="ltr"
        role="img"
        aria-label={
          bullish
            ? "Anatomy of a bullish Japanese candlestick"
            : "Anatomy of a bearish Japanese candlestick"
        }
        className="mx-auto block h-auto w-full max-w-[350px]"
      >
        <line
          x1="170"
          y1="28"
          x2="170"
          y2="221"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
        />

        <rect
          x="142"
          y="75"
          width="56"
          height="100"
          rx="2"
          fill={color}
        />

        {[
          {
            y: 28,
            start: 170,
            label: "High",
          },
          {
            y: 75,
            start: 198,
            label: bullish ? "Close" : "Open",
          },
          {
            y: 175,
            start: 198,
            label: bullish ? "Open" : "Close",
          },
          {
            y: 221,
            start: 170,
            label: "Low",
          },
        ].map((item) => (
          <g key={item.y}>
            <line
              x1={item.start}
              y1={item.y}
              x2="235"
              y2={item.y}
              stroke="#94a3b8"
              strokeDasharray="4 3"
            />

            <circle
              cx="235"
              cy={item.y}
              r="2.5"
              fill="#64748b"
            />

            <text
              x="247"
              y={item.y + 4}
              fontSize="13"
              fontWeight="700"
              fill="#102747"
            >
              {item.label}
            </text>
          </g>
        ))}

        <g fill="#64748b" fontSize="12">
          <line
            x1="170"
            y1="50"
            x2="101"
            y2="50"
            stroke="#94a3b8"
            strokeDasharray="4 3"
          />

          <text x="12" y="54">
            Upper wick
          </text>

          <line
            x1="142"
            y1="125"
            x2="101"
            y2="125"
            stroke="#94a3b8"
            strokeDasharray="4 3"
          />

          <text x="12" y="129">
            Real body
          </text>

          <line
            x1="170"
            y1="198"
            x2="101"
            y2="198"
            stroke="#94a3b8"
            strokeDasharray="4 3"
          />

          <text x="12" y="202">
            Lower wick
          </text>
        </g>
      </svg>

      <div className="rounded-lg bg-[#f4f7fa] p-3 text-center text-[12px] leading-6 text-slate-700">
        {bullish
          ? "The closing price is higher than the opening price."
          : "The closing price is lower than the opening price."}
      </div>
    </div>
  );
}

function CandlestickAnatomy() {
  return (
    <Panel
      title="Anatomy of a Japanese Candlestick"
      icon={<Layers3 size={21} />}
      footnote="The thin lines extending above and below the real body are called wicks or shadows."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <AnatomyDiagram bullish={true} />

        <AnatomyDiagram bullish={false} />
      </div>
    </Panel>
  );
}

/* =========================================================
   BODY AND WICK EXAMPLES
========================================================= */

const CANDLE_SHAPES = [
  {
    title: "Long Bullish Body",

    candle: {
      open: 20,
      high: 88,
      low: 15,
      close: 82,
    },

    description:
      "A substantial increase between the opening and closing prices.",

    meaning:
      "Relatively strong upward movement compared with nearby candles.",
  },
  {
    title: "Long Bearish Body",

    candle: {
      open: 82,
      high: 88,
      low: 15,
      close: 20,
    },

    description:
      "A substantial decline between the opening and closing prices.",

    meaning:
      "Relatively strong downward movement, without guaranteeing continuation.",
  },
  {
    title: "Small Body with Two Wicks",

    candle: {
      open: 48,
      high: 88,
      low: 12,
      close: 54,
    },

    description:
      "Opening and closing prices remain close despite movement in both directions.",

    meaning:
      "Possible indecision or a temporary balance within the period.",
  },
  {
    title: "Long Upper Wick",

    candle: {
      open: 24,
      high: 92,
      low: 19,
      close: 39,
    },

    description:
      "Price reached a substantially higher level before retreating.",

    meaning:
      "Potential rejection of higher prices.",
  },
  {
    title: "Long Lower Wick",

    candle: {
      open: 76,
      high: 83,
      low: 12,
      close: 64,
    },

    description:
      "Price moved lower before recovering away from the low.",

    meaning:
      "Potential rejection of lower prices.",
  },
  {
    title: "Candle Without Wicks",

    candle: {
      open: 15,
      high: 85,
      low: 15,
      close: 85,
    },

    description:
      "The opening and closing prices coincide with the range extremes.",

    meaning:
      "A full marubozu describes clear net directional movement.",
  },
];

function CandleShapeCards() {
  return (
    <Panel
      title="How to Interpret Different Candlestick Shapes"
      icon={<ChartCandlestick size={21} />}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CANDLE_SHAPES.map((item) => (
          <div
            key={item.title}
            className="grid h-full grid-rows-[auto_auto_1fr_auto] overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div className="flex min-h-[52px] items-center justify-center border-b border-slate-100 p-3 text-center text-[13px] font-bold text-[#102747] sm:text-sm">
              {item.title}
            </div>

            <div className="px-3 pt-3">
              <div className="mx-auto max-w-[230px]">
                <CandleIllustration
                  candle={item.candle}
                  label={item.title}
                />
              </div>
            </div>

            <div className="p-3 text-[12px] leading-7 text-slate-700 sm:text-[13px]">
              {item.description}
            </div>

            <div className="mx-3 mb-3 min-h-[105px] rounded-lg bg-[#edf4fb] p-3">
              <div className="mb-1 text-[11px] font-bold text-[#176ac8]">
                Potential Interpretation
              </div>

              <div className="text-[12px] leading-6 text-slate-700">
                {item.meaning}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   BODY AND RANGE CALCULATIONS
========================================================= */

function CandleCalculationExample() {
  return (
    <Panel
      title="Worked Example: Measuring a EUR/USD Candlestick"
      icon={<Scale size={21} />}
      footnote="Hypothetical illustration using a pip size of 0.0001 for EUR/USD."
    >
      <div className="grid items-stretch gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <CandleChart
            candles={[
              {
                open: 1.0800,
                high: 1.0860,
                low: 1.0780,
                close: 1.0840,
              },
            ]}
            label="Illustrative bullish EUR/USD candlestick"
          />

          <div className="mt-3 grid grid-cols-2 gap-2">
            {[
              ["Open", "1.0800"],
              ["High", "1.0860"],
              ["Low", "1.0780"],
              ["Close", "1.0840"],
            ].map(([title, value]) => (
              <div
                key={title}
                className="rounded-lg bg-slate-50 p-2.5 text-center"
              >
                <div className="text-[11px] text-slate-500">
                  {title}
                </div>

                <div
                  dir="ltr"
                  className="mt-1 font-bold tabular-nums text-[#102747]"
                >
                  {value}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {[
            {
              title: "Real Body",
              value: "40",
              color: "text-emerald-700",
              formula: "1.0840 − 1.0800",
            },
            {
              title: "Upper Wick",
              value: "20",
              color: "text-[#176ac8]",
              formula: "1.0860 − 1.0840",
            },
            {
              title: "Lower Wick",
              value: "20",
              color: "text-[#176ac8]",
              formula: "1.0800 − 1.0780",
            },
            {
              title: "Total Range",
              value: "80",
              color: "text-[#102747]",
              formula: "1.0860 − 1.0780",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-2.5 text-center sm:p-4"
            >
              <div className="text-[12px] font-semibold text-slate-600">
                {item.title}
              </div>

              <div
                className={`mt-2 text-2xl font-bold ${item.color}`}
              >
                {item.value}
              </div>

              <div className="text-[10px] text-slate-500">
                pips
              </div>

              <div
                dir="ltr"
                className="mt-2 text-[10px] tabular-nums text-slate-500"
              >
                {item.formula}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   TIMEFRAME AGGREGATION
========================================================= */

const FIFTEEN_MINUTE_CANDLES: Candle[] = [
  {
    open: 100,
    high: 104,
    low: 98,
    close: 103,
  },
  {
    open: 103,
    high: 107,
    low: 102,
    close: 106,
  },
  {
    open: 106,
    high: 108,
    low: 103,
    close: 104,
  },
  {
    open: 104,
    high: 110,
    low: 103,
    close: 109,
  },
];

function TimeframeAggregation() {
  return (
    <Panel
      title="How Four 15-Minute Candles Form One Hourly Candle"
      icon={<Clock3 size={21} />}
    >
      <div className="grid items-center gap-3 sm:grid-cols-[1fr_40px_1fr]">
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <div className="mb-3 text-center text-sm font-bold text-[#102747]">
            Four 15-Minute Candles
          </div>

          <CandleChart
            candles={FIFTEEN_MINUTE_CANDLES}
            label="Four consecutive 15-minute candlesticks"
          />

          <div
            dir="ltr"
            className="mt-2 grid grid-cols-4 text-center text-[10px] text-slate-500"
          >
            <span>09:00</span>
            <span>09:15</span>
            <span>09:30</span>
            <span>09:45</span>
          </div>
        </div>

        <div className="flex justify-center">
          <ArrowRight
            size={28}
            className="rotate-90 text-[#b4913e] sm:rotate-0"
          />
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <div className="mb-3 text-center text-sm font-bold text-[#102747]">
            One Hourly Candlestick
          </div>

          <CandleChart
            candles={[
              {
                open: 100,
                high: 110,
                low: 98,
                close: 109,
              },
            ]}
            label="Hourly candlestick formed by four smaller candles"
          />
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-4">
        {[
          ["Hourly Open", "100"],
          ["Highest Price", "110"],
          ["Lowest Price", "98"],
          ["Hourly Close", "109"],
        ].map(([title, value]) => (
          <div
            key={title}
            className="rounded-lg border border-slate-200 bg-white p-3 text-center"
          >
            <div className="text-[11px] text-slate-500">
              {title}
            </div>

            <div className="mt-1 text-lg font-bold text-[#102747]">
              {value}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function TimeframesTable() {
  return (
    <Panel
      title="Common Candlestick Chart Timeframes"
      icon={<Clock3 size={21} />}
    >
      <DataTable
        minWidth={470}
        headers={[
          "Timeframe",
          "Candle Duration",
          "Common Application",
        ]}
        rows={[
          ["M1", "1 minute", "Immediate price activity"],
          ["M5", "5 minutes", "Short-term analysis"],
          ["M15", "15 minutes", "Intraday price movement"],
          ["M30", "30 minutes", "Intraday market structure"],
          ["H1", "1 hour", "Session and daily trends"],
          ["H4", "4 hours", "Intermediate trends"],
          ["D1", "1 trading day", "Broader market direction"],
          ["W1", "1 trading week", "Longer-term trends"],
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

  const displayName =
    broker.name_en || broker.name || "OneRoyal";

  const accountUrl = getSafeExternalUrl(
    broker.real_account_url
  );

  const rating =
    broker.rating !== null &&
    broker.rating !== undefined
      ? Number(broker.rating)
      : null;

  const validRating =
    rating !== null &&
    Number.isFinite(rating) &&
    rating >= 0 &&
    rating <= 5;

  return (
    <aside
      dir="ltr"
      aria-label="Discover OneRoyal"
      className="my-6 overflow-hidden rounded-2xl border border-[#29415e] bg-gradient-to-r from-[#0b1d31] via-[#102747] to-[#174572] shadow-md sm:my-8"
    >
      <div className="h-[2px] bg-gradient-to-r from-[#9d792c] via-[#f4d47e] to-[#d0a84b]" />

      <div className="grid grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] items-center gap-3 p-3 sm:grid-cols-[130px_minmax(0,1fr)_150px] sm:gap-4 sm:p-4 lg:grid-cols-[150px_minmax(0,1fr)_185px]">
        <div className="min-w-0">
          <Link
            href={LINKS.oneroyal}
            className="flex h-[70px] w-full items-center justify-center overflow-hidden rounded-xl bg-white p-2 !no-underline sm:h-[82px]"
          >
            {broker.logo ? (
              <img
                src={broker.logo}
                alt={`${displayName} logo`}
                loading="lazy"
                decoding="async"
                className="!m-0 !block !h-full !w-full !max-w-full !rounded-none object-contain"
              />
            ) : (
              <span className="text-center text-sm font-bold text-[#102747]">
                {displayName}
              </span>
            )}
          </Link>

          {validRating && (
            <div className="mt-1.5 flex items-center justify-center gap-1.5">
              <Star
                size={13}
                className="fill-[#e1b95c] text-[#e1b95c]"
              />

              <span className="text-[12px] font-bold text-white">
                {rating?.toFixed(2)}/5
              </span>
            </div>
          )}
        </div>

        <div className="hidden min-w-0 sm:block">
          <div className="text-[11px] font-bold text-[#e1b95c] sm:text-xs">
            Discover This Trading Broker
          </div>

          {!broker.logo && (
            <div className="mt-1 text-lg font-bold text-white">
              {displayName}
            </div>
          )}

          <div className="mt-1.5 text-[12px] leading-6 text-blue-100 lg:text-[14px]">
            Explore OneRoyal's trading accounts,
            platforms, trading costs and regulatory
            entities in our comprehensive broker review.
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-2 border-l border-white/10 pl-3 sm:border-l-0 sm:pl-0">
          <div className="mb-0.5 text-center text-[10px] font-bold leading-4 text-[#e1b95c] sm:hidden">
            Discover This Broker
          </div>

          <Link
            href={LINKS.oneroyal}
            className="flex min-h-[35px] items-center justify-center rounded-lg border border-white/25 bg-white/5 px-2 py-2 !text-[11px] font-semibold !text-white !no-underline hover:bg-white/10 sm:!text-[13px]"
          >
            Read Review
          </Link>

          {accountUrl && (
            <a
              href={accountUrl}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="flex min-h-[35px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#edc760] to-[#f4d888] px-2 py-2 !text-[11px] font-bold !text-[#102747] !no-underline hover:brightness-105 sm:!text-[13px]"
            >
              Open Account
            </a>
          )}
        </div>
      </div>

      <div className="border-t border-white/10 px-3 py-2 text-center text-[9px] leading-5 text-slate-300 sm:text-[11px]">
        Broker Alarab may receive compensation through
        referral links. Trading conditions and protections
        vary by account and regulatory entity. Leveraged
        trading involves the risk of capital loss.
      </div>
    </aside>
  );
}

/* =========================================================
   READING PROCESS
========================================================= */

function ReadingSteps() {
  const steps = [
    {
      title: "Identify the Timeframe",

      description:
        "Determine the period represented by each candle before comparing price movements.",

      icon: <Clock3 size={21} />,
    },
    {
      title: "Read the Candle Direction",

      description:
        "Compare opening and closing prices instead of relying exclusively on colour.",

      icon: <ChartCandlestick size={21} />,
    },
    {
      title: "Study the Body and Wicks",

      description:
        "Compare the real body with the full range and identify where price moved away from its extremes.",

      icon: <Scale size={21} />,
    },
    {
      title: "Compare Previous Candles",

      description:
        "Observe changes in candle sizes, price swings, highs and lows.",

      icon: <BarChart3 size={21} />,
    },
    {
      title: "Assess Market Context",

      description:
        "Consider the broader trend, support and resistance, volatility and surrounding price structure.",

      icon: <Target size={21} />,
    },
    {
      title: "Check Candle Completion",

      description:
        "Distinguish completed candles from those whose OHLC values are still changing.",

      icon: <CheckCircle2 size={21} />,
    },
  ];

  return (
    <Panel
      title="Six Steps to Reading Candlestick Charts"
      icon={<BookOpen size={21} />}
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((item, index) => (
          <div
            key={item.title}
            className="h-full rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fb] text-[#176ac8]">
                {item.icon}
              </span>

              <div className="min-w-0 flex-1 text-[13px] font-bold leading-6 text-[#102747] sm:text-sm">
                {item.title}
              </div>

              <span className="shrink-0 text-sm font-bold text-[#b4913e]">
                {index + 1}
              </span>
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
   CANDLESTICK PATTERN DIRECTORY
========================================================= */

const PATTERNS = [
  {
    title: "Doji",

    candle: {
      open: 50,
      high: 90,
      low: 10,
      close: 50,
    },

    context:
      "Uptrends, downtrends or trading ranges",

    meaning: "Potential indecision",

    href: LINKS.doji,

    tone: "neutral",
  },
  {
    title: "Hammer",

    candle: {
      open: 73,
      high: 89,
      low: 10,
      close: 85,
    },

    context: "After a price decline",

    meaning: "Potential bullish reversal",

    href: LINKS.hammer,

    tone: "bullish",
  },
  {
    title: "Hanging Man",

    candle: {
      open: 85,
      high: 89,
      low: 10,
      close: 73,
    },

    context: "After a price advance",

    meaning: "Potential bearish reversal",

    href: LINKS.hangingMan,

    tone: "bearish",
  },
  {
    title: "Inverted Hammer",

    candle: {
      open: 14,
      high: 90,
      low: 10,
      close: 27,
    },

    context: "After a price decline",

    meaning: "Potential bullish reversal",

    href: LINKS.invertedHammer,

    tone: "bullish",
  },
  {
    title: "Shooting Star",

    candle: {
      open: 27,
      high: 90,
      low: 10,
      close: 14,
    },

    context: "After a price advance",

    meaning: "Potential bearish reversal",

    href: LINKS.shootingStar,

    tone: "bearish",
  },
];

function PatternDirectory() {
  return (
    <Panel
      title="Five Essential Single-Candle Patterns"
      icon={<ChartCandlestick size={21} />}
      footnote="A pattern's name and interpretation depend on its location within the preceding trend, not simply its colour or shape."
    >
      <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-5">
        {PATTERNS.map((pattern) => (
          <div
            key={pattern.title}
            className="grid h-full grid-rows-[auto_auto_1fr_auto] overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div className="flex min-h-[65px] items-center justify-center border-b border-slate-100 px-2.5 py-3 text-center">
              <div className="text-[13px] font-bold leading-5 text-[#102747]">
                {pattern.title}
              </div>
            </div>

            <div className="p-2.5">
              <CandleIllustration
                candle={pattern.candle}
                label={pattern.title}
              />
            </div>

            <div className="flex flex-col gap-2 px-2.5 pb-3">
              <div className="flex flex-1 items-center justify-center text-center text-[11px] leading-6 text-slate-600">
                {pattern.context}
              </div>

              <div
                className={`flex min-h-[60px] items-center justify-center rounded-lg p-2 text-center text-[11px] font-semibold leading-5 ${
                  pattern.tone === "bullish"
                    ? "bg-emerald-50 text-emerald-700"
                    : pattern.tone === "bearish"
                      ? "bg-red-50 text-red-700"
                      : "bg-amber-50 text-amber-800"
                }`}
              >
                {pattern.meaning}
              </div>
            </div>

            <Link
              href={pattern.href}
              className="mx-2.5 mb-2.5 flex items-center justify-center gap-1.5 rounded-lg border border-blue-100 bg-[#edf4fb] px-2 py-2.5 !text-[11px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-100"
            >
              Learn More

              <ArrowRight size={13} />
            </Link>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   SAME SHAPE DIFFERENT CONTEXT
========================================================= */

function ContextComparison() {
  const examples = [
    {
      title: "Hammer After a Downtrend",

      description:
        "A long lower wick following a decline may suggest that lower prices encountered resistance from buyers.",

      candles: [
        { open: 90, high: 95, low: 75, close: 78 },
        { open: 78, high: 82, low: 60, close: 64 },
        { open: 64, high: 70, low: 45, close: 49 },
        { open: 49, high: 53, low: 22, close: 46 },
        { open: 46, high: 65, low: 42, close: 62 },
      ],

      bullish: true,
    },
    {
      title: "Hanging Man After an Uptrend",

      description:
        "The same candle shape following an advance may indicate emerging selling pressure and a potential weakening of the trend.",

      candles: [
        { open: 20, high: 39, low: 15, close: 35 },
        { open: 35, high: 57, low: 31, close: 53 },
        { open: 53, high: 74, low: 49, close: 70 },
        { open: 74, high: 78, low: 47, close: 71 },
        { open: 71, high: 75, low: 50, close: 53 },
      ],

      bullish: false,
    },
  ];

  return (
    <Panel
      title="Identical Candle Shapes, Different Market Contexts"
      icon={<Scale size={21} />}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {examples.map((item) => (
          <div
            key={item.title}
            className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3.5"
          >
            <div className="mb-3 flex items-center gap-2">
              {item.bullish ? (
                <TrendingUp
                  size={20}
                  className="shrink-0 text-emerald-600"
                />
              ) : (
                <TrendingDown
                  size={20}
                  className="shrink-0 text-red-600"
                />
              )}

              <div className="text-[13px] font-bold text-[#102747] sm:text-sm">
                {item.title}
              </div>
            </div>

            <CandleChart
              candles={item.candles}
              highlightedIndex={3}
              label={item.title}
            />

            <div className="mt-3 flex-1 text-[12px] leading-7 text-slate-700">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   MULTI-CANDLE PATTERNS
========================================================= */

const COMPOSITE_PATTERNS = [
  {
    title: "Bullish Engulfing",

    candles: [
      { open: 70, high: 75, low: 44, close: 46 },
      { open: 43, high: 86, low: 38, close: 81 },
    ],

    description:
      "A bullish real body engulfs the preceding bearish body following a decline.",
  },
  {
    title: "Bearish Engulfing",

    candles: [
      { open: 42, high: 75, low: 38, close: 70 },
      { open: 74, high: 80, low: 15, close: 26 },
    ],

    description:
      "A bearish real body engulfs the preceding bullish body following an advance.",
  },
  {
    title: "Morning Star",

    candles: [
      { open: 88, high: 94, low: 48, close: 52 },
      { open: 42, high: 45, low: 24, close: 35 },
      { open: 44, high: 90, low: 40, close: 80 },
    ],

    description:
      "A three-candle formation that may indicate a transition from selling pressure towards recovery.",
  },
  {
    title: "Evening Star",

    candles: [
      { open: 18, high: 65, low: 12, close: 58 },
      { open: 71, high: 92, low: 65, close: 78 },
      { open: 63, high: 68, low: 17, close: 24 },
    ],

    description:
      "A three-candle formation that may indicate weakening bullish momentum and emerging selling pressure.",
  },
];

function CompositePatternCards() {
  return (
    <Panel
      title="Common Two-Candle and Three-Candle Patterns"
      icon={<Layers3 size={21} />}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {COMPOSITE_PATTERNS.map((item) => (
          <div
            key={item.title}
            className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div className="flex min-h-[58px] items-center justify-center border-b border-slate-100 px-3 py-3 text-center">
              <div className="text-[13px] font-bold text-[#102747]">
                {item.title}
              </div>
            </div>

            <div className="p-2.5">
              <CandleChart
                candles={item.candles}
                label={item.title}
              />
            </div>

            <div className="flex-1 px-3 pb-3 text-[12px] leading-7 text-slate-700">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   MARKET CONTEXT EXAMPLES
========================================================= */

function MarketContextCards() {
  const markets = [
    {
      title: "Uptrend",

      color: "text-emerald-700",

      icon: <TrendingUp size={20} />,

      candles: [
        { open: 20, high: 35, low: 15, close: 30 },
        { open: 30, high: 48, low: 27, close: 44 },
        { open: 44, high: 50, low: 34, close: 38 },
        { open: 38, high: 66, low: 35, close: 62 },
        { open: 62, high: 70, low: 50, close: 55 },
        { open: 55, high: 86, low: 52, close: 82 },
      ],

      description:
        "Price develops progressively higher swing highs and lows, despite occasional bearish candles.",
    },
    {
      title: "Downtrend",

      color: "text-red-600",

      icon: <TrendingDown size={20} />,

      candles: [
        { open: 85, high: 90, low: 67, close: 72 },
        { open: 72, high: 77, low: 50, close: 55 },
        { open: 55, high: 68, low: 52, close: 65 },
        { open: 65, high: 69, low: 38, close: 42 },
        { open: 42, high: 54, low: 37, close: 50 },
        { open: 50, high: 55, low: 17, close: 22 },
      ],

      description:
        "Price develops lower swing highs and lows. An isolated bullish candle does not necessarily end the downtrend.",
    },
    {
      title: "Sideways Market",

      color: "text-[#b4913e]",

      icon: <Activity size={20} />,

      candles: [
        { open: 40, high: 77, low: 31, close: 68 },
        { open: 68, high: 85, low: 55, close: 60 },
        { open: 60, high: 65, low: 24, close: 32 },
        { open: 32, high: 65, low: 20, close: 55 },
        { open: 55, high: 84, low: 48, close: 74 },
        { open: 74, high: 80, low: 27, close: 35 },
      ],

      description:
        "Price fluctuates within a range without establishing a consistent sequence of higher or lower swings.",
    },
  ];

  return (
    <Panel
      title="Reading Candlesticks Within Market Structure"
      icon={<Activity size={21} />}
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {markets.map((item) => (
          <div
            key={item.title}
            className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3"
          >
            <div
              className={`mb-3 flex items-center gap-2 text-sm font-bold ${item.color}`}
            >
              {item.icon}

              {item.title}
            </div>

            <CandleChart
              candles={item.candles}
              label={item.title}
            />

            <div className="mt-3 flex-1 text-[12px] leading-7 text-slate-700">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   SUPPORT AND RESISTANCE
========================================================= */

function SupportResistanceExamples() {
  const examples = [
    {
      title: "Price Rejection Near Support",

      candles: [
        { open: 90, high: 94, low: 73, close: 77 },
        { open: 77, high: 81, low: 57, close: 62 },
        { open: 62, high: 65, low: 42, close: 47 },
        { open: 47, high: 54, low: 25, close: 51 },
        { open: 51, high: 72, low: 48, close: 68 },
      ],

      level: {
        value: 27,
        label: "Support",
        color: "#059669",
      },

      description:
        "Price tests support before recovering from the low. A subsequent higher close provides additional evidence of recovery without guaranteeing continuation.",
    },
    {
      title: "Price Rejection Near Resistance",

      candles: [
        { open: 20, high: 42, low: 17, close: 39 },
        { open: 39, high: 63, low: 36, close: 59 },
        { open: 59, high: 76, low: 55, close: 72 },
        { open: 74, high: 94, low: 68, close: 70 },
        { open: 70, high: 73, low: 49, close: 54 },
      ],

      level: {
        value: 92,
        label: "Resistance",
        color: "#dc2626",
      },

      description:
        "Price reaches resistance and retreats, leaving a long upper wick. A subsequent lower close may indicate weakness in the attempted breakout.",
    },
  ];

  return (
    <Panel
      title="Candlestick Rejection at Support and Resistance"
      icon={<Target size={21} />}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {examples.map((item) => (
          <div
            key={item.title}
            className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3.5"
          >
            <div className="mb-3 text-sm font-bold text-[#102747]">
              {item.title}
            </div>

            <CandleChart
              candles={item.candles}
              levels={[item.level]}
              highlightedIndex={3}
              label={item.title}
            />

            <div className="mt-3 flex-1 text-[12px] leading-7 text-slate-700">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   SAME OHLC DIFFERENT PRICE PATH
========================================================= */

function IntracandlePaths() {
  const paths = [
    {
      title: "Price Path One",

      points: "22,130 95,32 175,190 300,78",

      description:
        "Price reaches the high first, then falls to the low before recovering into the close.",
    },
    {
      title: "Price Path Two",

      points: "22,130 95,190 175,32 300,78",

      description:
        "Price reaches the low first, then rallies to the high before retreating into the close.",
    },
  ];

  return (
    <Panel
      title="Different Price Paths Can Produce the Same Candle"
      icon={<Activity size={21} />}
      footnote="Both examples share the same values: open 100, high 110, low 95 and close 105."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {paths.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-3"
          >
            <div className="mb-3 text-center text-sm font-bold text-[#102747]">
              {item.title}
            </div>

            <svg
              viewBox="0 0 320 220"
              direction="ltr"
              role="img"
              aria-label={item.title}
              className="block h-auto w-full rounded-lg bg-[#f4f7fa]"
            >
              {[32, 78, 130, 190].map((y) => (
                <line
                  key={y}
                  x1="12"
                  y1={y}
                  x2="308"
                  y2={y}
                  stroke="#dce5ee"
                  strokeDasharray="4 4"
                />
              ))}

              <polyline
                points={item.points}
                stroke="#176ac8"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />

              <circle
                cx="22"
                cy="130"
                r="5"
                fill="#b4913e"
              />

              <circle
                cx="300"
                cy="78"
                r="5"
                fill="#059669"
              />
            </svg>

            <div className="mt-3 text-[12px] leading-7 text-slate-700">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   CHART TYPES COMPARISON
========================================================= */

function ChartTypesComparison() {
  const candles: Candle[] = [
    { open: 20, high: 38, low: 15, close: 32 },
    { open: 32, high: 47, low: 28, close: 43 },
    { open: 43, high: 50, low: 31, close: 36 },
    { open: 36, high: 65, low: 33, close: 59 },
    { open: 59, high: 64, low: 48, close: 53 },
    { open: 53, high: 82, low: 50, close: 76 },
  ];

  const minimum = Math.min(
    ...candles.map((candle) => candle.low)
  );

  const maximum = Math.max(
    ...candles.map((candle) => candle.high)
  );

  const range = maximum - minimum || 1;

  const highest = maximum + range * 0.12;

  const lowest = minimum - range * 0.12;

  const chartY = (price: number) =>
    22 +
    ((highest - price) / (highest - lowest)) * 176;

  const chartX = (index: number) =>
    24 + ((index + 0.5) * 332) / candles.length;

  return (
    <Panel
      title="Comparing the Main Financial Chart Types"
      icon={<BarChart3 size={21} />}
    >
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <div className="mb-3 text-center text-sm font-bold text-[#102747]">
            Candlestick Chart
          </div>

          <CandleChart
            candles={candles}
            label="Japanese candlestick chart"
          />

          <div className="mt-3 text-center text-[12px] leading-6 text-slate-600">
            Displays OHLC prices using real bodies and wicks.
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <div className="mb-3 text-center text-sm font-bold text-[#102747]">
            Line Chart
          </div>

          <svg
            viewBox="0 0 380 220"
            direction="ltr"
            role="img"
            aria-label="Line chart"
            className="block h-auto w-full rounded-lg bg-[#f4f7fa]"
          >
            {[44, 88, 132, 176].map((y) => (
              <line
                key={y}
                x1="12"
                x2="368"
                y1={y}
                y2={y}
                stroke="#dce5ee"
              />
            ))}

            <polyline
              points={candles
                .map(
                  (item, index) =>
                    `${chartX(index)},${chartY(item.close)}`
                )
                .join(" ")}
              fill="none"
              stroke="#176ac8"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>

          <div className="mt-3 text-center text-[12px] leading-6 text-slate-600">
            Typically connects closing prices to simplify
            the overall price movement.
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <div className="mb-3 text-center text-sm font-bold text-[#102747]">
            OHLC Bar Chart
          </div>

          <svg
            viewBox="0 0 380 220"
            direction="ltr"
            role="img"
            aria-label="OHLC bar chart"
            className="block h-auto w-full rounded-lg bg-[#f4f7fa]"
          >
            {[44, 88, 132, 176].map((y) => (
              <line
                key={y}
                x1="12"
                x2="368"
                y1={y}
                y2={y}
                stroke="#dce5ee"
              />
            ))}

            {candles.map((item, index) => {
              const x = chartX(index);

              const color =
                item.close >= item.open
                  ? "#059669"
                  : "#dc2626";

              return (
                <g
                  key={index}
                  stroke={color}
                  strokeWidth="3"
                  strokeLinecap="round"
                >
                  <line
                    x1={x}
                    y1={chartY(item.high)}
                    x2={x}
                    y2={chartY(item.low)}
                  />

                  <line
                    x1={x - 12}
                    y1={chartY(item.open)}
                    x2={x}
                    y2={chartY(item.open)}
                  />

                  <line
                    x1={x}
                    y1={chartY(item.close)}
                    x2={x + 12}
                    y2={chartY(item.close)}
                  />
                </g>
              );
            })}
          </svg>

          <div className="mt-3 text-center text-[12px] leading-6 text-slate-600">
            Displays the same four prices without a
            rectangular real body.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   COMMON MISTAKES
========================================================= */

function CommonMistakes() {
  const mistakes = [
    {
      title: "Treating Every Green Candle as a Buy Signal",

      explanation:
        "Candle colour describes the relationship between open and close. It does not determine the direction of the next price movement.",
    },
    {
      title: "Ignoring the Preceding Trend",

      explanation:
        "Similar candle shapes may represent different patterns depending on their position within the broader market structure.",
    },
    {
      title: "Analysing Unfinished Candle Patterns",

      explanation:
        "Candle colour, body size and wick length may change substantially before the period closes.",
    },
    {
      title: "Ignoring Relative Candle Size",

      explanation:
        "A candle that appears large may be relatively ordinary when compared with recent market volatility.",
    },
    {
      title: "Overlooking Economic News",

      explanation:
        "Unexpected data releases can generate large price movements that invalidate technical expectations.",
    },
    {
      title: "Assuming Wicks Reveal Price Sequence",

      explanation:
        "OHLC data identifies the high and low but does not necessarily show the order in which they occurred.",
    },
    {
      title: "Using Identical Rules Across All Markets",

      explanation:
        "Liquidity, gaps, volatility and execution costs vary between forex, stocks, commodities and other assets.",
    },
    {
      title: "Neglecting Risk Management",

      explanation:
        "A technically valid candlestick pattern can still fail to produce the anticipated outcome.",
    },
  ];

  return (
    <Panel
      title="Eight Common Candlestick Reading Mistakes"
      icon={<AlertTriangle size={21} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2">
        {mistakes.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-3.5"
          >
            <div className="flex items-center gap-2">
              <AlertTriangle
                size={17}
                className="shrink-0 text-amber-600"
              />

              <div className="text-[13px] font-bold leading-6 text-[#102747]">
                {item.title}
              </div>
            </div>

            <div className="mt-2 text-[12px] leading-7 text-slate-600">
              {item.explanation}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   SELF-ASSESSMENT
========================================================= */

function ReadingPractice() {
  const questions = [
    {
      title: "Question One",

      candle: {
        open: 100,
        high: 112,
        low: 98,
        close: 110,
      },

      question:
        "If the opening price is 100 and the closing price is 110, is this a bullish or bearish candlestick?",

      answer:
        "It is bullish because the closing price is higher than the opening price. Its real body measures 10 price units, while its upper and lower wicks measure two units each.",
    },
    {
      title: "Question Two",

      candle: {
        open: 100,
        high: 120,
        low: 98,
        close: 103,
      },

      question:
        "Price reached 120 before closing at 103. What does the long upper wick reveal?",

      answer:
        "Price moved away from its highest level before the close. This may reflect rejection of higher prices, but identifying a shooting star requires information about the preceding trend.",
    },
    {
      title: "Question Three",

      candle: {
        open: 100,
        high: 115,
        low: 88,
        close: 100,
      },

      question:
        "Which candlestick pattern may form when opening and closing prices are identical despite substantial fluctuations?",

      answer:
        "A doji. The identical opening and closing prices indicate no net price movement between the start and end of the period, but do not determine the direction of the next candle.",
    },
  ];

  return (
    <Panel
      title="Test Your Candlestick Reading Skills"
      icon={<BookOpen size={21} />}
    >
      <div className="grid gap-3 sm:grid-cols-3">
        {questions.map((item) => (
          <div
            key={item.title}
            className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3"
          >
            <div className="mb-3 font-bold text-[#102747]">
              {item.title}
            </div>

            <CandleIllustration
              candle={item.candle}
              label={item.title}
            />

            <div className="my-3 flex-1 text-[13px] leading-7 text-slate-700">
              {item.question}
            </div>

            <details className="rounded-lg border border-blue-100 bg-[#edf4fb] p-3">
              <summary className="cursor-pointer text-[12px] font-bold text-[#176ac8]">
                Show Answer
              </summary>

              <div className="mt-2 text-[12px] leading-7 text-slate-700">
                {item.answer}
              </div>
            </details>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

function RelatedResources() {
  const resources = [
    {
      title: "Technical Analysis Explained",

      description:
        "Learn how price trends and chart structures work.",

      href: LINKS.technical,

      icon: <BarChart3 size={20} />,
    },
    {
      title: "Forex Risk and Money Management",

      description:
        "Understand position risk and capital management.",

      href: LINKS.risk,

      icon: <ShieldCheck size={20} />,
    },
    {
      title: "Average True Range (ATR)",

      description:
        "Understand market volatility and price ranges.",

      href: LINKS.atr,

      icon: <Activity size={20} />,
    },
    {
      title: "Divergence in Trading",

      description:
        "Compare price movement with momentum indicators.",

      href: LINKS.divergence,

      icon: <TrendingUp size={20} />,
    },
    {
      title: "Head and Shoulders Pattern",

      description:
        "Study a larger technical chart formation.",

      href: LINKS.headShoulders,

      icon: <Layers3 size={20} />,
    },
    {
      title: "What Is a Pip in Forex?",

      description:
        "Understand how forex price movements are measured.",

      href: LINKS.pip,

      icon: <Target size={20} />,
    },
  ];

  return (
    <Panel
      title="Continue Learning Technical Analysis"
      icon={<BookOpen size={21} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {resources.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fb] text-[#176ac8]">
              {item.icon}
            </span>

            <div className="min-w-0">
              <div className="text-[13px] font-bold leading-6 text-[#102747]">
                {item.title}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-500">
                {item.description}
              </div>
            </div>
          </Link>
        ))}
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
      title="Further Reading and References"
      icon={<Globe2 size={20} />}
    >
      <div className="space-y-2">
        {SOURCES.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3 text-[12px] font-semibold leading-6 !text-[#176ac8] !no-underline hover:border-blue-300"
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
   ARTICLE PAGE
========================================================= */

export default async function CandlestickChartsEnglishPage() {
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
            Learning{" "}
            <Strong>
              how to read candlestick charts
            </Strong>{" "}
            is one of the fundamental skills
            in technical analysis. Whether you
            are studying forex, gold, stocks
            or other financial markets,
            candlesticks provide a structured
            way to understand how price has
            moved over a particular period.
          </Paragraph>

          <Paragraph>
            A Japanese candlestick summarises
            four essential prices: the open,
            high, low and close. Its real
            body and wicks visually describe
            the relationship between these
            prices, making it possible to
            assess directional movement,
            volatility and potential price
            rejection.
          </Paragraph>

          <Paragraph>
            However, understanding candlestick
            charts involves more than recognising
            bullish and bearish colours or
            memorising the names of chart
            patterns. A candle's interpretation
            also depends on its timeframe,
            surrounding price movements and
            position within the broader market
            structure.
          </Paragraph>

          <Paragraph>
            This illustrated guide from
            Broker Alarab explains how
            Japanese candlesticks work,
            how beginners can interpret them,
            and how individual candles form
            larger patterns across financial
            markets.
          </Paragraph>

          <CandlestickOverview />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-are-candlesticks"
        eyebrow="Chart Fundamentals"
        title="What Are Candlestick Charts in Trading?"
      >
        <Paragraph>
          A candlestick chart is a type of
          financial price chart that displays
          the opening, highest, lowest and
          closing prices of an asset for
          consecutive time periods.
        </Paragraph>

        <Paragraph>
          Each candlestick represents one
          selected interval. On a one-hour
          EUR/USD chart, for example, every
          candle summarises one hour of
          price activity. On a daily chart,
          each candle represents a daily
          trading period according to the
          market and data provider's session
          settings.
        </Paragraph>

        <Paragraph>
          Candlesticks are widely used in{" "}
          <ArticleLink href={LINKS.technical}>
            technical analysis
          </ArticleLink>{" "}
          because they reveal more about
          the price range within each period
          than a conventional closing-price
          line chart.
        </Paragraph>

        <SubHeading>
          Why Are They Called Japanese Candlesticks?
        </SubHeading>

        <Paragraph>
          The origins of candlestick analysis
          are associated with historical
          Japanese rice markets. Over time,
          these price-reading techniques
          developed into the charting methods
          recognised by modern traders.
        </Paragraph>

        <Paragraph>
          The approach became widely known
          in Western financial markets through
          the work of Steve Nison and other
          technical analysis educators.
          Today, candlestick charts are
          standard features on platforms
          such as MetaTrader and TradingView.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="candlestick-anatomy"
        eyebrow="Candlestick Anatomy"
        title="The Four Components of a Japanese Candlestick"
      >
        <Paragraph>
          Before interpreting candlestick
          patterns, it is essential to
          understand the four prices
          collectively known as{" "}
          <Strong>OHLC:</Strong>{" "}
          open, high, low and close.
        </Paragraph>

        <CandlestickAnatomy />

        <SubHeading>
          1. Opening Price (Open)
        </SubHeading>

        <Paragraph>
          The opening price represents the
          first recorded price within the
          selected candle period, according
          to the underlying market data.
        </Paragraph>

        <Paragraph>
          It appears at the lower end of
          a bullish candle's real body
          and the upper end of a bearish
          candle's real body.
        </Paragraph>

        <SubHeading>
          2. Highest Price (High)
        </SubHeading>

        <Paragraph>
          The high is the greatest price
          recorded during the period.
          It appears at the upper end
          of the candle's wick or at
          the top of its body when
          no upper wick exists.
        </Paragraph>

        <SubHeading>
          3. Lowest Price (Low)
        </SubHeading>

        <Paragraph>
          The low represents the smallest
          price recorded during the same
          interval. It appears at the bottom
          of the lower wick or at the lower
          edge of the real body when there
          is no lower shadow.
        </Paragraph>

        <SubHeading>
          4. Closing Price (Close)
        </SubHeading>

        <Paragraph>
          The closing price is the final
          recorded price of the candle's
          time period. It determines,
          together with the opening price,
          whether the completed candle
          is bullish, bearish or effectively
          neutral.
        </Paragraph>

        <Paragraph>
          Closing prices are particularly
          important when assessing candlestick
          formations because an unfinished
          candle may change substantially
          before its period ends.
        </Paragraph>

        <Note
          title="Real Body vs Total Candle Range"
          tone="blue"
        >
          The real body measures the
          difference between the opening
          and closing prices. The complete
          candle range measures the difference
          between its highest and lowest
          recorded prices. These are two
          different measurements.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="bullish-bearish-candles"
        eyebrow="Candlestick Direction"
        title="Bullish vs Bearish Candlesticks: What Do the Colours Mean?"
      >
        <Paragraph>
          Candlestick direction is determined
          by comparing the opening and
          closing prices of the same
          period, rather than comparing
          the current close with the
          previous candle's close.
        </Paragraph>

        <SubHeading>
          What Is a Bullish Candle?
        </SubHeading>

        <Paragraph>
          A bullish candlestick forms when
          its closing price is higher than
          its opening price. It is usually
          displayed in green, white or
          another colour chosen to represent
          upward price movement.
        </Paragraph>

        <Paragraph>
          A bullish candle describes a net
          price increase during its own
          period. It does not necessarily
          mean that the entire market is
          in an uptrend. Bullish candles
          frequently appear during corrective
          rallies within broader downtrends.
        </Paragraph>

        <SubHeading>
          What Is a Bearish Candle?
        </SubHeading>

        <Paragraph>
          A bearish candlestick forms when
          its closing price is lower than
          its opening price. It is commonly
          displayed in red or black.
        </Paragraph>

        <Paragraph>
          Although it describes a net
          decline during the selected
          period, a bearish candle can
          also appear during a temporary
          pullback within an established
          uptrend.
        </Paragraph>

        <Panel
          title="Bullish, Bearish and Neutral Candles"
          icon={<Scale size={21} />}
        >
          <DataTable
            minWidth={450}
            headers={[
              "Candle Type",
              "Price Relationship",
              "Common Colour",
              "Basic Meaning",
            ]}
            rows={[
              [
                <span className="text-emerald-700">
                  Bullish
                </span>,
                "Close above open",
                "Green",
                "Net price increase",
              ],
              [
                <span className="text-red-600">
                  Bearish
                </span>,
                "Close below open",
                "Red",
                "Net price decline",
              ],
              [
                "Doji",
                "Close near open",
                "Platform dependent",
                "Limited net movement",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          Can a Green Candle Close Below the Previous Candle?
        </SubHeading>

        <Paragraph>
          Yes. Suppose a stock closes one
          session at $100, opens the next
          session at $95 and eventually
          closes at $97.
        </Paragraph>

        <Paragraph>
          The new daily candle is bullish
          because the price increased from
          $95 to $97 during that session.
          Nevertheless, the stock remains
          below its previous $100 closing
          price.
        </Paragraph>

        <Paragraph>
          Understanding{" "}
          <ArticleLink href={LINKS.gaps}>
            price gaps
          </ArticleLink>{" "}
          helps explain why candle colour
          alone does not necessarily
          describe an asset's performance
          relative to the previous period.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="body-and-wicks"
        eyebrow="Understanding Price Behaviour"
        title="How to Read Candlestick Bodies and Wicks"
      >
        <Paragraph>
          The real body and shadows of
          a candlestick reveal different
          aspects of price behaviour.
          A large body describes substantial
          net movement, whereas long shadows
          indicate that price moved beyond
          the opening and closing levels
          before retreating from those
          extremes.
        </Paragraph>

        <CandleShapeCards />

        <SubHeading>
          What Does a Long Candlestick Body Mean?
        </SubHeading>

        <Paragraph>
          A long real body indicates a
          relatively large difference
          between the opening and closing
          prices. It may reflect strong
          directional movement during
          the period.
        </Paragraph>

        <Paragraph>
          However, candle size should be
          interpreted relative to recent
          market conditions. A 30-pip
          EUR/USD candle may be unusually
          large on one timeframe but
          entirely ordinary on another.
        </Paragraph>

        <Paragraph>
          Volatility measurements such
          as the{" "}
          <ArticleLink href={LINKS.atr}>
            Average True Range (ATR)
          </ArticleLink>{" "}
          can provide additional context
          when comparing the size of recent
          price movements.
        </Paragraph>

        <SubHeading>
          What Does a Small Candlestick Body Mean?
        </SubHeading>

        <Paragraph>
          A small body indicates that
          the opening and closing prices
          are relatively close together.
          It can occur during consolidation,
          reduced directional movement
          or temporary market indecision.
        </Paragraph>

        <Paragraph>
          When those prices become nearly
          identical, the resulting formation
          may be a{" "}
          <ArticleLink href={LINKS.doji}>
            doji candlestick
          </ArticleLink>
          .
          This describes limited net price
          movement rather than a guaranteed
          reversal.
        </Paragraph>

        <SubHeading>
          What Do Upper and Lower Wicks Tell You?
        </SubHeading>

        <Paragraph>
          A long upper wick indicates
          that price reached a higher
          level but subsequently moved
          away from that extreme before
          closing.
        </Paragraph>

        <Paragraph>
          A long lower wick indicates
          that price reached a lower
          level and recovered before
          the period ended.
        </Paragraph>

        <Paragraph>
          These formations may provide
          evidence of price rejection.
          However, the candle alone
          does not identify the exact
          participants, orders or
          underlying events responsible
          for the movement.
        </Paragraph>

        <SubHeading>
          How to Calculate Candlestick Body and Wick Lengths
        </SubHeading>

        <Panel
          title="Candlestick Measurement Formulas"
          icon={<Scale size={21} />}
        >
          <div className="grid gap-2.5 sm:grid-cols-2">
            {[
              {
                title: "Real Body",
                formula: "Body = |Close − Open|",
              },
              {
                title: "Upper Wick",
                formula: "High − Max(Open, Close)",
              },
              {
                title: "Lower Wick",
                formula: "Min(Open, Close) − Low",
              },
              {
                title: "Total Candle Range",
                formula: "Range = High − Low",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-3.5 text-center"
              >
                <div className="mb-2 text-[13px] font-bold text-[#102747]">
                  {item.title}
                </div>

                <div
                  dir="ltr"
                  className="break-words rounded-lg bg-[#edf4fb] p-2.5 text-[11px] font-semibold text-[#176ac8] sm:text-[13px]"
                >
                  {item.formula}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <CandleCalculationExample />

        <Paragraph>
          In forex, these distances are
          often expressed in pips. Our
          guide to{" "}
          <ArticleLink href={LINKS.pip}>
            pip measurement and pip value
          </ArticleLink>{" "}
          explains how a price movement
          relates to position size and
          potential financial exposure.
        </Paragraph>

        <Paragraph>
          The{" "}
          <ArticleLink href={LINKS.pipCalculator}>
            pip value calculator
          </ArticleLink>{" "}
          can also help illustrate this
          relationship for different
          currency pairs and trade sizes.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="candlestick-timeframes"
        eyebrow="Chart Timeframes"
        title="How Candlestick Timeframes Work"
      >
        <Paragraph>
          A chart timeframe determines
          how price information is grouped
          into individual candles. Changing
          the timeframe does not change
          what happened in the market;
          it changes how those events
          are organised and displayed.
        </Paragraph>

        <TimeframesTable />

        <SubHeading>
          How Smaller Candles Form Larger Candles
        </SubHeading>

        <Paragraph>
          Four consecutive 15-minute
          candles can be aggregated into
          one hourly candlestick when
          their intervals align and
          they use the same underlying
          price data.
        </Paragraph>

        <Paragraph>
          The hourly opening price
          comes from the first candle,
          the hourly closing price
          comes from the fourth candle,
          and the hourly high and low
          represent the highest and
          lowest prices across the
          complete hour.
        </Paragraph>

        <TimeframeAggregation />

        <SubHeading>
          Which Candlestick Timeframe Is Best for Beginners?
        </SubHeading>

        <Paragraph>
          Higher timeframes provide
          a broader view of market
          direction while compressing
          many shorter-term fluctuations.
          Lower timeframes reveal more
          detail about price activity
          within individual trading
          sessions.
        </Paragraph>

        <Paragraph>
          For educational purposes,
          comparing hourly, four-hour
          and daily charts can help
          demonstrate how a smaller
          price movement fits into
          a larger market trend.
        </Paragraph>

        <Paragraph>
          No single timeframe guarantees
          more accurate patterns. The
          usefulness of a formation
          depends on the market,
          volatility, analytical rules
          and the objective of the
          analysis.
        </Paragraph>

        <Note
          title="Why Daily Candles Can Differ Between Brokers"
          tone="blue"
        >
          Daily candles may differ
          between trading platforms
          because of server timezones,
          session boundaries and
          data feeds. These differences
          can alter the opening and
          closing prices and occasionally
          change whether a particular
          candlestick formation appears.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="how-to-read-candles"
        eyebrow="Practical Chart Reading"
        title="How to Read Candlestick Charts Step by Step"
      >
        <Paragraph>
          An effective approach to
          candlestick analysis starts
          with understanding the price
          information contained within
          the candle, then placing it
          in the context of earlier
          market movements.
        </Paragraph>

        <ReadingSteps />

        <SubHeading>
          Read Candlestick Charts from Left to Right
        </SubHeading>

        <Paragraph>
          Conventional trading charts
          display earlier price data
          on the left and the most
          recent market activity on
          the right.
        </Paragraph>

        <Paragraph>
          Examining candles chronologically
          allows you to observe how
          price swings, body sizes
          and market ranges evolve.
          This can help distinguish
          directional markets from
          sideways consolidation.
        </Paragraph>

        <SubHeading>
          Examine Where Each Candle Closes
        </SubHeading>

        <Paragraph>
          Two bullish candles may have
          equally large real bodies,
          but their closing positions
          within their total ranges
          may differ considerably.
        </Paragraph>

        <Paragraph>
          A candle closing near its
          highest price describes
          different behaviour from
          one that closes well below
          its high after leaving a
          substantial upper wick.
        </Paragraph>

        <Paragraph>
          The difference illustrates
          how much of the intraperiod
          advance was retained by the
          time the candle closed.
        </Paragraph>

        <SubHeading>
          Compare Candlesticks Instead of Counting Colours
        </SubHeading>

        <Paragraph>
          A sequence containing more
          green than red candles does
          not necessarily establish
          an uptrend. Several small
          bullish candles can be
          outweighed by a single
          large bearish move.
        </Paragraph>

        <Paragraph>
          The structure of price
          swings and their relative
          magnitude is therefore
          generally more informative
          than simply counting bullish
          and bearish candle colours.
        </Paragraph>

        <SubHeading>
          How to Read Candlesticks in MetaTrader
        </SubHeading>

        <Paragraph>
          MT4 and MT5 allow users to
          switch between candlestick,
          line and bar charts and
          select different timeframes.
        </Paragraph>

        <Paragraph>
          The platform's Data Window
          can display the exact open,
          high, low and close values
          for a selected candle,
          allowing traders to examine
          its measurements without
          relying entirely on visual
          estimation.
        </Paragraph>

        <Paragraph>
          It is also important to
          understand the price feed
          used to construct the
          chart. A chart based on
          bid prices may not display
          the exact price at which
          an order is executed.
          Differences between bid
          and ask prices form the{" "}
          <ArticleLink href={LINKS.spread}>
            trading spread
          </ArticleLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="candlestick-patterns"
        eyebrow="Candlestick Pattern Guide"
        title="Essential Candlestick Patterns for Beginners"
      >
        <Paragraph>
          Candlestick patterns are
          recognisable formations
          created by particular
          relationships between
          opening and closing prices,
          wicks and surrounding
          market structure.
        </Paragraph>

        <Paragraph>
          Some patterns are associated
          with potential reversals,
          while others describe
          indecision or temporary
          pauses within existing
          trends.
        </Paragraph>

        <PatternDirectory />

        <SubHeading>
          Doji Candlestick
        </SubHeading>

        <Paragraph>
          A doji develops when the
          opening and closing prices
          are identical or extremely
          close together. Different
          wick configurations produce
          variations such as the
          dragonfly doji, gravestone
          doji and long-legged doji.
        </Paragraph>

        <Paragraph>
          Our detailed{" "}
          <ArticleLink href={LINKS.doji}>
            doji candlestick pattern guide
          </ArticleLink>{" "}
          explains how these formations
          differ and why market
          context matters.
        </Paragraph>

        <SubHeading>
          Hammer Candlestick
        </SubHeading>

        <Paragraph>
          The hammer has a relatively
          small real body near the
          upper end of its range
          and a long lower wick.
          When it develops after
          a decline, it may indicate
          that lower prices encountered
          buying pressure.
        </Paragraph>

        <Paragraph>
          Learn more about its
          identification criteria
          and limitations in our{" "}
          <ArticleLink href={LINKS.hammer}>
            hammer candlestick pattern guide
          </ArticleLink>
          .
        </Paragraph>

        <SubHeading>
          Hanging Man Candlestick
        </SubHeading>

        <Paragraph>
          The hanging man shares the
          hammer's basic appearance
          but develops after a price
          advance. Its long lower
          shadow may warn that selling
          pressure has emerged within
          the existing uptrend.
        </Paragraph>

        <Paragraph>
          See our{" "}
          <ArticleLink href={LINKS.hangingMan}>
            hanging man candlestick pattern guide
          </ArticleLink>{" "}
          for a closer look at this
          potential bearish reversal
          formation.
        </Paragraph>

        <SubHeading>
          Inverted Hammer Candlestick
        </SubHeading>

        <Paragraph>
          The inverted hammer features
          a small real body near the
          lower end of its range and
          a long upper wick. It forms
          after a decline and may
          indicate an attempt to
          challenge the prevailing
          downward movement.
        </Paragraph>

        <Paragraph>
          Read our{" "}
          <ArticleLink href={LINKS.invertedHammer}>
            inverted hammer candlestick guide
          </ArticleLink>{" "}
          to understand its formation
          and confirmation requirements.
        </Paragraph>

        <SubHeading>
          Shooting Star Candlestick
        </SubHeading>

        <Paragraph>
          A shooting star has a similar
          shape to an inverted hammer
          but appears after a price
          advance. Its long upper
          shadow shows that the market
          moved higher before retreating
          towards the opening area.
        </Paragraph>

        <Paragraph>
          Explore our detailed{" "}
          <ArticleLink href={LINKS.shootingStar}>
            shooting star candlestick pattern guide
          </ArticleLink>{" "}
          for illustrated examples
          and interpretation.
        </Paragraph>

        <ContextComparison />
      </ArticleSection>

      <FeaturedBrokerCard broker={broker} />

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="single-multiple-patterns"
        eyebrow="Pattern Classification"
        title="Single, Double and Multiple Candlestick Patterns"
      >
        <Paragraph>
          Not all candlestick patterns
          consist of one candle.
          Some formations require
          examining the relationship
          between two or more
          consecutive candles.
        </Paragraph>

        <Panel
          title="Candlestick Patterns by Number of Candles"
          icon={<Layers3 size={21} />}
        >
          <DataTable
            minWidth={460}
            headers={[
              "Classification",
              "Number of Candles",
              "Examples",
            ]}
            rows={[
              [
                "Single-candle patterns",
                "One",
                "Doji, hammer, shooting star",
              ],
              [
                "Double-candle patterns",
                "Two",
                "Bullish and bearish engulfing",
              ],
              [
                "Triple-candle patterns",
                "Three",
                "Morning star, evening star",
              ],
              [
                "Multiple-candle patterns",
                "Four or more",
                "Rising and falling three methods",
              ],
            ]}
          />
        </Panel>

        <CompositePatternCards />

        <SubHeading>
          Reversal vs Continuation Candlestick Patterns
        </SubHeading>

        <Paragraph>
          Reversal patterns describe
          conditions that may accompany
          a change in an existing
          directional movement.
          Continuation patterns describe
          pauses or temporary corrections
          that may precede a resumption
          of the previous trend.
        </Paragraph>

        <Paragraph>
          Neither classification guarantees
          the expected outcome. The
          interpretation depends on the
          preceding trend, pattern
          structure and subsequent
          price behaviour.
        </Paragraph>

        <Paragraph>
          Candlestick patterns should
          also be distinguished from
          larger technical chart
          formations. The{" "}
          <ArticleLink href={LINKS.headShoulders}>
            head and shoulders pattern
          </ArticleLink>
          , for example, normally
          develops across numerous
          price swings rather than
          a fixed number of individual
          candlesticks.
        </Paragraph>

        <Note
          title="More Candles Do Not Automatically Mean a Stronger Pattern"
          tone="blue"
        >
          A three-candle formation
          is not inherently more
          reliable than a single-candle
          pattern. Pattern effectiveness
          depends on its definition,
          market conditions and the
          rules used to evaluate its
          outcomes.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="market-context"
        eyebrow="Market Structure"
        title="How to Read Candlesticks in the Context of Market Trends"
      >
        <Paragraph>
          Market context is what connects
          individual candlestick observations
          with a broader understanding
          of price action. Identical
          candle shapes can suggest
          entirely different conditions
          depending on their location
          within the trend.
        </Paragraph>

        <MarketContextCards />

        <SubHeading>
          Reading Candles Within an Uptrend
        </SubHeading>

        <Paragraph>
          An uptrend is commonly associated
          with a sequence of higher
          swing highs and higher swing
          lows. Bearish candles and
          downward corrections can
          occur within this structure
          without necessarily ending
          the trend.
        </Paragraph>

        <Paragraph>
          A potential bearish reversal
          candle therefore represents
          a warning or observation
          rather than conclusive
          evidence that the broader
          upward structure has ended.
        </Paragraph>

        <SubHeading>
          Reading Candles Within a Downtrend
        </SubHeading>

        <Paragraph>
          Downtrends commonly develop
          through lower swing highs
          and lower swing lows. A
          bullish candle may represent
          a temporary recovery, while
          the broader downward structure
          remains intact.
        </Paragraph>

        <Paragraph>
          Assessing subsequent highs,
          lows and important price
          levels can help distinguish
          a temporary recovery from
          a more substantial change
          in market behaviour.
        </Paragraph>

        <SubHeading>
          Reading Candles in Sideways Markets
        </SubHeading>

        <Paragraph>
          During sideways conditions,
          price fluctuates between
          boundaries without establishing
          a consistent directional
          structure.
        </Paragraph>

        <Paragraph>
          Candlestick patterns can
          appear repeatedly within
          these ranges, and formations
          near important range boundaries
          may carry different information
          from patterns developing
          near the middle of the range.
        </Paragraph>

        <SubHeading>
          Candlestick Analysis at Support and Resistance
        </SubHeading>

        <Paragraph>
          Support and resistance levels
          represent areas where price
          has previously encountered
          notable responses. These
          levels provide useful context
          for interpreting long wicks,
          attempted breakouts, retracements
          and potential reversals.
        </Paragraph>

        <SupportResistanceExamples />

        <Paragraph>
          Other technical approaches,
          such as{" "}
          <ArticleLink href={LINKS.fibonacci}>
            Fibonacci retracement levels
          </ArticleLink>{" "}
          and momentum analysis using
          the{" "}
          <ArticleLink href={LINKS.macd}>
            MACD indicator
          </ArticleLink>
          , can provide complementary
          information about price
          behaviour.
        </Paragraph>

        <Paragraph>
          Comparing price movement with
          momentum through{" "}
          <ArticleLink href={LINKS.divergence}>
            divergence analysis
          </ArticleLink>{" "}
          may also help identify changes
          in the character of a trend.
          Agreement between multiple
          technical observations does
          not eliminate uncertainty.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="practical-examples"
        eyebrow="Worked Examples"
        title="How to Read Forex, Gold and Stock Candlestick Charts"
      >
        <Paragraph>
          The basic rules of OHLC
          candlestick interpretation
          apply across different
          financial markets. However,
          the characteristics of
          individual instruments
          influence the practical
          interpretation of their
          price movements.
        </Paragraph>

        <SubHeading>
          Example One: Reading a EUR/USD Candlestick
        </SubHeading>

        <Paragraph>
          Suppose EUR/USD forms the
          following hourly candlestick
          after an extended decline.
          Price initially records
          a substantial lower extreme
          before eventually closing
          slightly above its opening
          level.
        </Paragraph>

        <Panel
          title="Analysing a Long Lower Wick on EUR/USD"
          icon={<ChartCandlestick size={21} />}
        >
          <div className="grid items-center gap-3 sm:grid-cols-2">
            <CandleChart
              candles={[
                {
                  open: 1.0900,
                  high: 1.0910,
                  low: 1.0860,
                  close: 1.0908,
                },
              ]}
              label="Hypothetical EUR/USD candlestick with a long lower wick"
            />

            <DataTable
              minWidth={0}
              headers={["Measurement", "Value"]}
              rows={[
                ["Open", "1.0900"],
                ["High", "1.0910"],
                ["Low", "1.0860"],
                ["Close", "1.0908"],
                ["Real Body", "8 pips"],
                ["Lower Wick", "40 pips"],
                ["Upper Wick", "2 pips"],
              ]}
            />
          </div>
        </Panel>

        <Paragraph>
          The candle has an eight-pip
          real body and a 40-pip
          lower shadow, describing
          substantial movement below
          the opening price followed
          by recovery.
        </Paragraph>

        <Paragraph>
          Following a downtrend, the
          formation may meet the
          structural characteristics
          of a hammer. Following
          an uptrend, a comparable
          formation may instead
          be interpreted as a hanging
          man.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <ArticleLink href={LINKS.eurusd}>
            EUR/USD trading guide
          </ArticleLink>{" "}
          provides additional information
          about the factors influencing
          this currency pair.
        </Paragraph>

        <SubHeading>
          Example Two: Reading a Gold Candlestick
        </SubHeading>

        <Paragraph>
          Assume gold opens a selected
          period at $2,600, reaches
          a high of $2,625 and a low
          of $2,598, before closing
          at $2,603.
        </Paragraph>

        <Paragraph>
          Its real body measures only
          $3, while its upper wick
          extends $22 above the
          closing price. This reveals
          that much of the upward
          movement was not retained
          at the end of the period.
        </Paragraph>

        <Panel
          title="Hypothetical Gold Candlestick Prices"
          icon={<Activity size={21} />}
          footnote="These prices are hypothetical educational examples, not live gold quotations."
        >
          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {[
              ["Open", "$2,600"],
              ["High", "$2,625"],
              ["Low", "$2,598"],
              ["Close", "$2,603"],
            ].map(([title, value]) => (
              <div
                key={title}
                className="rounded-xl border border-slate-200 bg-white p-3 text-center"
              >
                <div className="text-[11px] text-slate-500">
                  {title}
                </div>

                <div
                  dir="ltr"
                  className="mt-2 text-lg font-bold tabular-nums text-[#102747]"
                >
                  {value}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          Gold can experience substantial
          short-term fluctuations around
          monetary policy announcements,
          inflation releases and unexpected
          geopolitical developments.
        </Paragraph>

        <Paragraph>
          Reviewing the{" "}
          <ArticleLink href={LINKS.calendar}>
            economic calendar
          </ArticleLink>{" "}
          can therefore provide useful
          context when interpreting
          unusually large price ranges
          or wick formations.
        </Paragraph>

        <SubHeading>
          Example Three: Reading Stock Candlestick Charts
        </SubHeading>

        <Paragraph>
          Suppose a stock opens at
          $50, reaches a session
          high of $52, records a low
          of $47 and closes at $48.
        </Paragraph>

        <Paragraph>
          The candle is bearish because
          the closing price falls below
          the opening price. Its real
          body measures $2, while the
          complete range measures $5.
        </Paragraph>

        <Paragraph>
          The chart describes what
          happened to the share price,
          but it does not independently
          establish whether earnings,
          company news or broader
          market conditions caused
          the decline.
        </Paragraph>

        <Paragraph>
          This distinction illustrates
          why technical observations
          can be complemented by{" "}
          <ArticleLink href={LINKS.fundamental}>
            fundamental analysis
          </ArticleLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="chart-types"
        eyebrow="Financial Chart Types"
        title="Candlestick Charts vs Line Charts and Bar Charts"
      >
        <Paragraph>
          Trading platforms offer several
          ways to display the same
          underlying price history.
          Candlestick, bar and line
          charts are among the most
          widely used formats.
        </Paragraph>

        <ChartTypesComparison />

        <Panel
          title="Information Displayed by Different Chart Types"
          icon={<Scale size={21} />}
        >
          <DataTable
            minWidth={460}
            headers={[
              "Information",
              "Candlesticks",
              "OHLC Bars",
              "Line Chart",
            ]}
            rows={[
              [
                "Opening price",
                "Yes",
                "Yes",
                "Not usually",
              ],
              [
                "Highest price",
                "Yes",
                "Yes",
                "Not usually",
              ],
              [
                "Lowest price",
                "Yes",
                "Yes",
                "Not usually",
              ],
              [
                "Closing price",
                "Yes",
                "Yes",
                "Usually",
              ],
              [
                "Visible real body",
                "Yes",
                "No",
                "No",
              ],
              [
                "Trend visualisation",
                "Detailed",
                "Detailed",
                "Simplified",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          Are Candlestick Charts Better Than Bar Charts?
        </SubHeading>

        <Paragraph>
          Candlestick charts and conventional
          OHLC bar charts display the
          same four underlying price
          values. Their primary
          difference is the visual
          presentation.
        </Paragraph>

        <Paragraph>
          The rectangular candle body
          makes certain relationships
          between opening and closing
          prices easier to recognise
          visually. A line chart is
          simpler and can be useful
          for observing broader price
          direction without displaying
          all intraperiod details.
        </Paragraph>

        <Paragraph>
          The appropriate chart type
          depends on the information
          required for the analysis,
          rather than one format being
          universally superior.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="limitations"
        eyebrow="Analytical Limitations"
        title="What Candlestick Charts Cannot Tell You"
      >
        <Paragraph>
          Candlestick charts summarise
          market data, which makes
          them useful for studying
          price activity but also
          means they exclude certain
          information.
        </Paragraph>

        <Paragraph>
          Understanding these limitations
          is essential for avoiding
          conclusions that cannot be
          supported by the candle
          itself.
        </Paragraph>

        <SubHeading>
          A Candle Does Not Reveal the Entire Price Path
        </SubHeading>

        <Paragraph>
          A candlestick displays the
          highest and lowest prices
          recorded during its period,
          but it does not necessarily
          reveal which extreme was
          reached first, how often
          each level was tested or
          the precise sequence of
          price movements.
        </Paragraph>

        <IntracandlePaths />

        <Paragraph>
          Both price paths can produce
          an identical final candle
          despite describing different
          intraperiod movements.
          Examining smaller timeframes
          may reveal additional detail,
          subject to the granularity
          and quality of the available
          data.
        </Paragraph>

        <SubHeading>
          Candle Size Does Not Measure Trading Volume
        </SubHeading>

        <Paragraph>
          A long candlestick is not
          proof that a large volume
          of transactions occurred.
          Prices can travel substantial
          distances in relatively
          thin market conditions.
        </Paragraph>

        <Paragraph>
          Conversely, substantial
          transaction activity may
          occur within a narrow
          price range when buying and
          selling activity remains
          relatively balanced.
        </Paragraph>

        <Paragraph>
          Spot forex markets do not
          have a single centralised
          global volume record.
          Retail trading platforms
          frequently provide tick
          volume, which measures
          price update activity rather
          than total global traded
          volume.
        </Paragraph>

        <SubHeading>
          Candlesticks Do Not Guarantee Future Price Direction
        </SubHeading>

        <Paragraph>
          A hammer can appear before
          further declines, while a
          shooting star can develop
          before an uptrend resumes.
          Technically recognisable
          formations remain subject
          to failure.
        </Paragraph>

        <Paragraph>
          Any assessment of a trading
          methodology should therefore
          consider{" "}
          <ArticleLink href={LINKS.risk}>
            risk and money management
          </ArticleLink>
          , trading costs, potential{" "}
          <ArticleLink href={LINKS.slippage}>
            execution slippage
          </ArticleLink>{" "}
          and the effects of{" "}
          <ArticleLink href={LINKS.leverage}>
            financial leverage
          </ArticleLink>
          .
        </Paragraph>

        <Note
          title="Candlesticks Describe Price Rather Than Guarantee Outcomes"
          tone="amber"
        >
          A successful historical
          example does not demonstrate
          that a pattern will deliver
          the same result in future
          market conditions. Evaluating
          a trading methodology requires
          clearly defined rules,
          representative testing and
          consideration of costs
          and potential losses.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="common-mistakes"
        eyebrow="Avoiding Analytical Errors"
        title="Common Mistakes When Reading Candlestick Charts"
      >
        <Paragraph>
          Beginners frequently approach
          candlestick analysis as a
          collection of ready-made
          signals, attempting to
          associate every candle colour
          or formation with an immediate
          trading decision.
        </Paragraph>

        <Paragraph>
          This approach overlooks the
          market context that gives
          candlestick information
          much of its practical meaning.
        </Paragraph>

        <CommonMistakes />

        <SubHeading>
          How to Improve Your Candlestick Reading Skills
        </SubHeading>

        <BulletList
          items={[
            <>
              Understand OHLC values before
              attempting to memorise advanced
              candlestick formations.
            </>,
            <>
              Compare the same market across
              multiple timeframes to understand
              its broader structure.
            </>,
            <>
              Distinguish observed price movement
              from expectations about what may
              happen next.
            </>,
            <>
              Examine unsuccessful pattern
              examples as well as successful
              historical illustrations.
            </>,
            <>
              Use historical charts and demo
              environments to practise without
              exposing real trading capital.
            </>,
          ]}
        />

        <Paragraph>
          Additional resources, including
          our{" "}
          <ArticleLink href={LINKS.technicalSnapshot}>
            technical analysis overview
          </ArticleLink>{" "}
          and{" "}
          <ArticleLink href={LINKS.riskCalculator}>
            risk calculator
          </ArticleLink>
          , can help explain the relationship
          between technical conditions,
          position size and theoretical
          financial exposure.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 14
      ===================================================== */}

      <ArticleSection
        id="practical-test"
        eyebrow="Practical Learning"
        title="Test Your Understanding of Candlestick Charts"
      >
        <Paragraph>
          Now that you understand how
          candlestick bodies, shadows
          and opening and closing
          prices work, examine the
          following examples before
          revealing the answers.
        </Paragraph>

        <ReadingPractice />

        <Paragraph>
          The objective is not to
          guess whether the next
          candlestick will move
          higher or lower. Instead,
          these exercises test your
          ability to interpret recorded
          price information and identify
          what additional context
          would be necessary to form
          a technical expectation.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 15
      ===================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="Key Takeaways"
        title="How to Read Candlestick Charts: Final Takeaways"
      >
        <Paragraph>
          Reading candlestick charts
          begins with understanding
          the relationship between
          opening, closing, highest
          and lowest prices.
        </Paragraph>

        <Paragraph>
          The real body describes net
          price movement, while the
          upper and lower shadows
          reveal the range reached
          outside the body's boundaries.
          Comparing this information
          with surrounding candles
          provides a foundation for
          understanding broader price
          behaviour.
        </Paragraph>

        <Panel
          title="Six Things to Remember About Candlestick Charts"
          icon={<CheckCircle2 size={21} />}
        >
          <div className="grid gap-2.5 sm:grid-cols-2">
            {[
              "Candle colour compares the open with the close.",
              "The real body measures net price movement.",
              "Wicks identify price extremes beyond the real body.",
              "Candle size should be assessed relative to market volatility.",
              "Market context matters more than an isolated candle shape.",
              "Candlestick formations cannot guarantee future price direction.",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3"
              >
                <CheckCircle2
                  size={17}
                  className="mt-1 shrink-0 text-emerald-600"
                />

                <div className="text-[12px] leading-7 text-slate-700 sm:text-[13px]">
                  {item}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          Developing candlestick reading
          skills is ultimately about
          learning to interpret market
          behaviour systematically,
          recognising changes in price
          structure and understanding
          the limitations of the
          information displayed on a
          trading chart.
        </Paragraph>

        <Paragraph>
          Once these fundamentals
          are established, individual
          candlestick patterns become
          easier to recognise and
          evaluate as part of a
          broader technical analysis
          framework.
        </Paragraph>

        <RelatedResources />

        <SourcesPanel />
      </ArticleSection>

      {/* =====================================================
          SECTION 16
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Questions and Answers"
        title="Frequently Asked Questions About Reading Candlestick Charts"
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
          title="Trading Risk Disclosure"
          tone="amber"
        >
          This article provides general
          educational information about
          candlestick charts and technical
          analysis. It does not provide
          recommendations to buy or sell
          financial instruments. All price
          examples and illustrated charts
          are hypothetical and intended
          for educational purposes.
          Forex, CFDs and other leveraged
          financial instruments involve
          significant risk and may result
          in the loss of part or all of
          the capital invested. In certain
          circumstances, losses may exceed
          the initial deposit, depending
          on applicable account protections
          and trading conditions.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}