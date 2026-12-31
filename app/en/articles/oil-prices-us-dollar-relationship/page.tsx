import type { ReactNode } from "react";
import Link from "next/link";

import {
  Activity,
  ArrowRight,
  ArrowDown,
  ArrowUp,
  BarChart3,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Globe2,
  Scale,
  Landmark,
  Droplets,
  Calculator,
  AlertTriangle,
  CheckCircle2,
  BookOpen,
  ExternalLink,
  Layers3,
  Target,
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

const SLUG = "oil-prices-us-dollar-relationship";

const CATEGORY = "Markets & Economy";

const CATEGORY_HREF = "/en/articles";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "The Relationship Between Oil Prices and the US Dollar",

  seoTitle: "Oil Prices and the US Dollar: How Are They Related?",

  shortTitle: "Oil Prices and the US Dollar",

  description:
    "Understand the relationship between crude oil prices and the US dollar, how DXY, interest rates and inflation influence oil markets, and why oil and the dollar can rise together.",

  subcategory: CATEGORY,

  articleType: "Oil and Currency Market Analysis",

  author: "Broker Alarab Editorial Team",

  published: "2026-12-30",

  modified: "2026-12-30",

  heroAlt:
    "The relationship between crude oil prices and the US dollar, illustrating the impact of currency strength and exchange rates on global energy markets",

  heroCaption:
    "The relationship between crude oil and the US dollar changes with monetary policy, economic conditions and global energy supply and demand.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  articles: "/en/articles",

  oilInventories:
    "/en/articles/us-oil-inventories-impact-on-prices",

  naturalGas:
    "/en/articles/factors-affecting-natural-gas-prices",

  vix:
    "/en/articles/vix-volatility-index",

  fundamentalAnalysis:
    "/en/articles/what-is-fundamental-analysis",

  technicalAnalysis:
    "/en/articles/what-is-technical-analysis",

  riskManagement:
    "/en/articles/forex-risk-money-management",

  eurusd:
    "/en/articles/eur-usd-forecast-2027",

  leverage:
    "/en/articles/high-leverage-trading-risks",

  slippage:
    "/en/articles/forex-slippage",

  spread:
    "/en/articles/fixed-vs-variable-spread",

  economicCalendar:
    "/en/tools/economic-calendar",

  learnTrading:
    "/en/learn-trading",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const SOURCES = [
  {
    title:
      "US Energy Information Administration (EIA) – Stronger US Dollar and International Crude Oil Prices",

    url:
      "https://www.eia.gov/todayinenergy/detail.php?id=52399",
  },
  {
    title:
      "European Central Bank (ECB) – The Link Between Oil Prices and the US Dollar: Evidence and Economic Implications",

    url:
      "https://www.ecb.europa.eu/press/economic-bulletin/focus/2024/html/ecb.ebbox202407_02~5ce155d504.en.html",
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
    "Crude Oil",
    "US Dollar",
    "US Dollar Index",
    "DXY",
    "Oil Prices",
    "Interest Rates",
    "Inflation",
    "Energy Markets",
    "Petrodollar",
    "Currency Correlation",
  ],

  keywords: [
    "relationship between oil prices and the US dollar",
    "oil and US dollar correlation",
    "crude oil and dollar relationship",
    "oil prices and dollar index",
    "DXY and oil prices",
    "how does the US dollar affect oil prices",
    "why do oil prices fall when the dollar rises",
    "strong dollar and oil prices",
    "weak dollar and crude oil",
    "inverse relationship between oil and dollar",
    "oil prices and interest rates",
    "oil prices and inflation",
    "oil and USD CAD correlation",
    "can oil and the dollar rise together",
    "Brent crude and US dollar",
    "WTI and US dollar correlation",
    "petrodollar explained",
    "oil prices and exchange rates",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Crude Oil Prices",
    },
    {
      "@type": "Thing",
      name: "United States Dollar",
    },
    {
      "@type": "Thing",
      name: "US Dollar Index",
    },
    {
      "@type": "Thing",
      name: "Monetary Policy",
    },
    {
      "@type": "Thing",
      name: "Petrodollar",
    },
    {
      "@type": "Thing",
      name: "Energy Markets",
    },
    {
      "@type": "Thing",
      name: "Inflation",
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
    id: "oil-dollar-relationship",
    label: "Oil and US Dollar Relationship",
  },
  {
    id: "oil-priced-in-dollars",
    label: "Why Is Oil Priced in Dollars?",
  },
  {
    id: "petrodollar",
    label: "What Is the Petrodollar?",
  },
  {
    id: "strong-dollar",
    label: "Impact of a Strong Dollar",
  },
  {
    id: "weak-dollar",
    label: "Impact of a Weak Dollar",
  },
  {
    id: "dxy-oil",
    label: "DXY and Crude Oil Prices",
  },
  {
    id: "inverse-relationship",
    label: "Is the Relationship Always Inverse?",
  },
  {
    id: "historical-examples",
    label: "Historical Market Examples",
  },
  {
    id: "shale-oil",
    label: "The US Shale Oil Revolution",
  },
  {
    id: "interest-rates",
    label: "Interest Rates and Oil Prices",
  },
  {
    id: "inflation",
    label: "Oil, Inflation and the Dollar",
  },
  {
    id: "geopolitical-risk",
    label: "Geopolitical Risk and Recessions",
  },
  {
    id: "canadian-dollar",
    label: "Oil and USD/CAD",
  },
  {
    id: "arab-economies",
    label: "Impact on Global Economies",
  },
  {
    id: "currency-calculation",
    label: "Oil Prices in Local Currencies",
  },
  {
    id: "market-scenarios",
    label: "Four Market Scenarios",
  },
  {
    id: "market-analysis",
    label: "Using Oil and USD in Market Analysis",
  },
  {
    id: "common-mistakes",
    label: "Common Analysis Mistakes",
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
      "What is the relationship between oil prices and the US dollar?",

    answer:
      "Crude oil prices and the US dollar often exhibit an inverse correlation because oil is predominantly priced in US dollars. However, this relationship changes over time depending on global demand, oil supply, monetary policy and financial market conditions.",
  },
  {
    question:
      "Why do oil prices fall when the US dollar strengthens?",

    answer:
      "A stronger dollar can make crude oil more expensive for buyers using other currencies. This may weaken purchasing power and put downward pressure on oil demand and prices. However, supply shortages or strong global demand can outweigh the currency effect.",
  },
  {
    question:
      "Do oil prices rise when the dollar weakens?",

    answer:
      "A weaker dollar may support crude oil prices by improving purchasing power outside the United States. Nevertheless, weak global demand, excess supply or recession concerns can cause oil prices to decline even when the dollar is falling.",
  },
  {
    question:
      "Can crude oil and the US dollar rise together?",

    answer:
      "Yes. Oil and the dollar can rise simultaneously when energy supply disruptions support crude prices while monetary tightening or demand for liquidity strengthens the US currency. Parts of 2022 provided a notable historical example.",
  },
  {
    question:
      "Why is crude oil priced in US dollars?",

    answer:
      "The dollar plays a central role in international trade, financial markets, foreign exchange reserves and commodity pricing. Major oil benchmarks are quoted in dollars, although some physical oil transactions can be settled in other currencies.",
  },
  {
    question:
      "Does falling oil strengthen the US dollar?",

    answer:
      "Not necessarily. Falling oil prices may coincide with dollar strength during periods of global risk aversion, but weak US growth or expectations of lower interest rates could cause both oil and the dollar to decline.",
  },
  {
    question:
      "How does the US Dollar Index affect crude oil prices?",

    answer:
      "DXY measures the value of the US dollar against six major currencies. Its movements provide useful context for analysing commodity markets, but the index does not independently determine crude oil prices.",
  },
  {
    question:
      "Do higher US interest rates reduce oil prices?",

    answer:
      "Higher interest rates can support the dollar, increase financing costs and slow economic activity, potentially weighing on oil prices. The actual market response also depends on expectations, oil supply and global demand.",
  },
  {
    question:
      "What is the relationship between crude oil and USD/CAD?",

    answer:
      "Higher crude oil prices can support the Canadian dollar because energy exports contribute significantly to Canada's economy. This may put downward pressure on USD/CAD, although interest rate differentials and other economic factors can change the relationship.",
  },
  {
    question:
      "Can the US dollar be used to predict oil prices?",

    answer:
      "The dollar is one of several variables used in crude oil market analysis. Its movements alone cannot reliably predict oil prices, which also respond to inventories, production, global consumption, geopolitical events and market expectations.",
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
      className="font-bold !text-[#176ac8] underline-offset-4 hover:underline"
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
      className="my-5 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#f4f7fa] sm:my-7 sm:rounded-2xl"
    >
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <span className="shrink-0 text-[#e1b95c]">
          {icon}
        </span>

        <h3 className="!m-0 !text-[14px] font-bold leading-7 !text-white sm:!text-[17px]">
          {title}
        </h3>
      </div>

      <div className="p-3 sm:p-5">
        {children}
      </div>

      {footnote && (
        <div className="border-t border-[#dce5ed] px-3.5 py-3 text-[11px] leading-6 text-slate-500 sm:px-5 sm:text-xs">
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
                className={`px-2.5 py-3.5 !text-[12px] font-bold leading-6 !text-[#102747] sm:px-5 sm:py-4 sm:!text-[15px] ${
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
              className="border-t border-slate-200 even:bg-slate-50"
            >
              {row.map((cell, index) => (
                <td
                  key={index}
                  className={`px-2.5 py-3.5 align-middle !text-[12px] leading-6 !text-slate-700 sm:px-5 sm:py-4 sm:!text-[15px] ${
                    index === 0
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

function NumberText({
  children,
  color = "neutral",
}: {
  children: ReactNode;
  color?: "neutral" | "green" | "red" | "blue";
}) {
  const colors = {
    neutral: "text-[#102747]",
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

function Direction({
  direction,
  label,
}: {
  direction: "up" | "down";
  label?: string;
}) {
  const positive = direction === "up";

  return (
    <span
      className={`inline-flex flex-wrap items-center justify-center gap-1 font-bold ${
        positive
          ? "text-emerald-700"
          : "text-red-600"
      }`}
    >
      {positive ? (
        <ArrowUp size={15} className="shrink-0" />
      ) : (
        <ArrowDown size={15} className="shrink-0" />
      )}

      {label || (positive ? "Rising" : "Falling")}
    </span>
  );
}

/* =========================================================
   QUICK SUMMARY
========================================================= */

function QuickSummary() {
  const items = [
    {
      icon: <Scale size={23} />,

      title: "Traditional Relationship",

      text:
        "Oil and the US dollar often move in opposite directions, but the correlation is not permanent.",
    },
    {
      icon: <DollarSign size={23} />,

      title: "Dollar Strength",

      text:
        "A stronger dollar can increase the cost of imported oil for buyers using other currencies.",
    },
    {
      icon: <Droplets size={23} />,

      title: "Supply and Demand",

      text:
        "Production cuts, supply disruptions and rising consumption can outweigh the currency effect.",
    },
    {
      icon: <Activity size={23} />,

      title: "Changing Correlation",

      text:
        "Oil prices and the dollar can rise or fall together under different economic conditions.",
    },
  ];

  return (
    <Panel
      title="Oil and the US Dollar: Key Takeaways"
      icon={<BookOpen size={22} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-3.5 sm:p-5"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                {item.icon}
              </div>

              <h4 className="!m-0 !text-[14px] font-bold !text-[#102747] sm:!text-base">
                {item.title}
              </h4>
            </div>

            <p className="!mb-0 !mt-3 text-[12px] leading-7 text-slate-600 sm:text-[14px]">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   OIL AND DOLLAR RELATIONSHIP CHARTS
========================================================= */

function RelationshipChart({
  positive,
}: {
  positive: boolean;
}) {
  const dollarPoints =
    "18,145 65,126 112,137 159,92 206,108 253,63 300,32";

  const oilPoints = positive
    ? "18,157 65,147 112,108 159,118 206,69 253,81 300,21"
    : "18,35 65,49 112,40 159,92 206,76 253,126 300,153";

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-100 p-3.5 sm:p-4">
        <div className="flex items-center gap-2">
          {positive ? (
            <TrendingUp
              size={21}
              className="text-emerald-600"
            />
          ) : (
            <Activity
              size={21}
              className="text-[#176ac8]"
            />
          )}

          <h4 className="!m-0 !text-[14px] font-bold !text-[#102747] sm:!text-base">
            {positive
              ? "Positive Correlation"
              : "Inverse Correlation"}
          </h4>
        </div>

        <p className="!mb-0 !mt-1 text-[11px] leading-6 text-slate-500 sm:text-xs">
          {positive
            ? "Oil and the dollar move in the same direction."
            : "Oil and the dollar move in opposite directions."}
        </p>
      </div>

      <div className="p-3 sm:p-4">
        <div className="rounded-xl border border-slate-200 bg-[#f8fafc] p-2">
          <svg
            viewBox="0 0 320 180"
            className="block h-auto w-full"
            role="img"
            aria-label={
              positive
                ? "Illustration of crude oil and the US dollar rising together"
                : "Illustration of crude oil falling as the US dollar rises"
            }
          >
            {[30, 60, 90, 120, 150].map((y) => (
              <line
                key={y}
                x1="10"
                x2="310"
                y1={y}
                y2={y}
                stroke="#dce5ed"
                strokeWidth="1"
              />
            ))}

            {[18, 65, 112, 159, 206, 253, 300].map(
              (x) => (
                <line
                  key={x}
                  x1={x}
                  x2={x}
                  y1="10"
                  y2="170"
                  stroke="#e2e8f0"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />
              )
            )}

            <polyline
              points={dollarPoints}
              fill="none"
              stroke="#176ac8"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <polyline
              points={oilPoints}
              fill="none"
              stroke="#bd9132"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <circle
              cx="300"
              cy="32"
              r="4"
              fill="#176ac8"
            />

            <circle
              cx="300"
              cy={positive ? 21 : 153}
              r="4"
              fill="#bd9132"
            />
          </svg>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-600 sm:text-xs">
            <span className="h-1 w-6 rounded-full bg-[#176ac8]" />

            US Dollar
          </div>

          <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-600 sm:text-xs">
            <span className="h-1 w-6 rounded-full bg-[#bd9132]" />

            Crude Oil
          </div>
        </div>
      </div>
    </div>
  );
}

function RelationshipCharts() {
  return (
    <Panel
      title="Inverse and Positive Correlation Between Oil and the Dollar"
      icon={<BarChart3 size={22} />}
      footnote="Illustrative charts explaining different correlation patterns. The lines do not represent actual historical market prices."
    >
      <div className="grid gap-3 md:grid-cols-2">
        <RelationshipChart positive={false} />

        <RelationshipChart positive />
      </div>
    </Panel>
  );
}

/* =========================================================
   DOLLAR STRENGTH EXPLAINER
========================================================= */

function DollarImpactDiagram({
  strong,
}: {
  strong: boolean;
}) {
  const items = strong
    ? [
        {
          title: "US Dollar",
          subtitle: "Dollar appreciation",
          direction: "up" as const,
          icon: <DollarSign size={25} />,
        },
        {
          title: "Oil Import Costs",
          subtitle: "Higher in weaker currencies",
          direction: "up" as const,
          icon: <Calculator size={25} />,
        },
        {
          title: "Oil Demand",
          subtitle: "Potential demand pressure",
          direction: "down" as const,
          icon: <Droplets size={25} />,
        },
        {
          title: "Oil Prices",
          subtitle: "Potential downward pressure",
          direction: "down" as const,
          icon: <TrendingDown size={25} />,
        },
      ]
    : [
        {
          title: "US Dollar",
          subtitle: "Dollar depreciation",
          direction: "down" as const,
          icon: <DollarSign size={25} />,
        },
        {
          title: "Oil Import Costs",
          subtitle: "Lower in stronger currencies",
          direction: "down" as const,
          icon: <Calculator size={25} />,
        },
        {
          title: "Purchasing Power",
          subtitle: "Potential improvement",
          direction: "up" as const,
          icon: <Globe2 size={25} />,
        },
        {
          title: "Oil Prices",
          subtitle: "Potential upward pressure",
          direction: "up" as const,
          icon: <TrendingUp size={25} />,
        },
      ];

  return (
    <Panel
      title={
        strong
          ? "How a Stronger Dollar Can Affect Oil Prices"
          : "How a Weaker Dollar Can Affect Oil Prices"
      }
      icon={<Activity size={22} />}
      footnote="Illustrates a possible economic transmission mechanism, assuming other market conditions remain unchanged."
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex min-w-0 flex-col items-center rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-5"
          >
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">
              {item.icon}
            </div>

            <div className="text-[12px] font-bold leading-6 text-[#102747] sm:text-[15px]">
              {item.title}
            </div>

            <div className="my-2">
              <Direction direction={item.direction} />
            </div>

            <div className="text-[11px] leading-6 text-slate-500 sm:text-xs">
              {item.subtitle}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   CORRELATION SCALE
========================================================= */

function CorrelationScale() {
  const values = [
    {
      value: "-1",
      label: "Perfect Negative Correlation",
      color: "text-red-600",
    },
    {
      value: "0",
      label: "No Linear Correlation",
      color: "text-slate-600",
    },
    {
      value: "+1",
      label: "Perfect Positive Correlation",
      color: "text-emerald-700",
    },
  ];

  return (
    <Panel
      title="Understanding the Correlation Coefficient"
      icon={<Scale size={22} />}
      footnote="Correlation measures the direction and strength of a linear statistical relationship. It does not establish causation."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <div dir="ltr">
          <div
            className="h-3.5 rounded-full sm:h-5"
            style={{
              background:
                "linear-gradient(to right, #dc2626, #f1a7a7, #e2e8f0, #a7ddc8, #059669)",
            }}
          />

          <div className="mt-3 grid grid-cols-3 gap-2">
            {values.map((item) => (
              <div
                key={item.value}
                className="text-center"
              >
                <div
                  className={`text-lg font-bold tabular-nums sm:text-2xl ${item.color}`}
                >
                  {item.value}
                </div>

                <div className="mt-1 text-[10px] font-semibold leading-5 text-slate-600 sm:text-[13px]">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   HISTORICAL DATA VISUALIZATION
========================================================= */

function HistoricalComparison() {
  const data = [
    {
      label: "Brent Price Increase in US Dollars",

      value: 59,

      color: "#176ac8",

      textColor: "text-[#176ac8]",
    },
    {
      label: "Brent Price Increase in Euros",

      value: 86,

      color: "#bd9132",

      textColor: "text-[#a77a20]",
    },
  ];

  return (
    <Panel
      title="How Dollar Strength Amplified Oil Prices in 2021–2022"
      icon={<BarChart3 size={22} />}
      footnote="Source: US Energy Information Administration, May 17, 2022. Changes measured from June 1, 2021."
    >
      <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        {data.map((item) => (
          <div key={item.label}>
            <div className="mb-2 flex items-center justify-between gap-3">
              <div className="text-[12px] font-semibold leading-6 text-[#102747] sm:text-[15px]">
                {item.label}
              </div>

              <div
                className={`shrink-0 text-xl font-bold tabular-nums sm:text-2xl ${item.textColor}`}
              >
                +{item.value}%
              </div>
            </div>

            <div className="h-6 overflow-hidden rounded-lg bg-slate-100 sm:h-8">
              <div
                className="h-full rounded-lg"
                style={{
                  width: `${item.value}%`,
                  backgroundColor: item.color,
                }}
              />
            </div>
          </div>
        ))}

        <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-center sm:p-5">
          <div className="text-2xl font-bold text-[#a77a20] sm:text-3xl">
            27
          </div>

          <div className="mt-1 text-[12px] font-semibold leading-6 text-amber-900 sm:text-[14px]">
            Percentage-point difference between
            the euro-denominated and dollar-denominated
            price increases
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   FEDERAL RESERVE TRANSMISSION
========================================================= */

function InterestRateChannels() {
  const channels = [
    {
      icon: <DollarSign size={23} />,

      title: "Exchange Rate Channel",

      text:
        "Higher US interest rates may support the dollar, increasing oil import costs for some international buyers.",
    },
    {
      icon: <Landmark size={23} />,

      title: "Financing Channel",

      text:
        "Monetary tightening can increase borrowing costs, affecting investment, inventory financing and consumption.",
    },
    {
      icon: <Globe2 size={23} />,

      title: "Economic Growth Channel",

      text:
        "Slower industrial activity, transportation and economic growth may reduce global energy demand.",
    },
  ];

  return (
    <Panel
      title="Three Channels Through Which US Interest Rates Affect Oil"
      icon={<Landmark size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-3">
        {channels.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                {item.icon}
              </div>

              <div className="text-[14px] font-bold text-[#102747] sm:text-[15px]">
                {item.title}
              </div>
            </div>

            <p className="!mb-0 !mt-3 text-[12px] leading-7 text-slate-600 sm:text-[14px]">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   CURRENCY CONVERSION EXAMPLE
========================================================= */

function CurrencyCalculation() {
  return (
    <>
      <Panel
        title="Calculating Oil Prices in Local Currency"
        icon={<Calculator size={22} />}
      >
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-6">
          <div className="text-[12px] font-semibold text-slate-500 sm:text-[14px]">
            Currency Conversion Formula
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-[14px] font-bold leading-8 text-[#102747] sm:gap-4 sm:text-lg">
            <span className="rounded-lg bg-[#edf4fc] px-3 py-2">
              Oil Price in USD
            </span>

            <span>×</span>

            <span className="rounded-lg bg-amber-50 px-3 py-2">
              Local Currency Units per USD
            </span>
          </div>

          <div className="my-3 text-xl font-bold text-slate-400">
            =
          </div>

          <div className="rounded-xl border border-blue-100 bg-[#edf4fc] p-3.5 text-[15px] font-bold text-[#176ac8] sm:text-xl">
            Oil Price in Local Currency
          </div>
        </div>
      </Panel>

      <Panel
        title="Example: Unchanged Oil Price With a Stronger Dollar"
        icon={<DollarSign size={22} />}
        footnote="Hypothetical exchange rates for educational purposes. These are not current market quotations."
      >
        <DataTable
          headers={[
            "Variable",
            "Initial Scenario",
            "New Scenario",
          ]}
          rows={[
            [
              "Oil Price per Barrel",

              <NumberText>$80</NumberText>,

              <NumberText>$80</NumberText>,
            ],
            [
              "Local Currency per USD",

              <NumberText>10</NumberText>,

              <NumberText>11</NumberText>,
            ],
            [
              "Oil Cost in Local Currency",

              <NumberText>800</NumberText>,

              <NumberText color="red">
                880
              </NumberText>,
            ],
            [
              "Change in Oil Cost",

              "—",

              <NumberText color="red">
                +10%
              </NumberText>,
            ],
          ]}
        />

        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:gap-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
            <div className="text-2xl font-bold text-[#102747] sm:text-3xl">
              0%
            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-500 sm:text-[13px]">
              Change in USD Oil Price
            </div>
          </div>

          <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-center sm:p-5">
            <div className="text-2xl font-bold text-red-600 sm:text-3xl">
              +10%
            </div>

            <div className="mt-2 text-[11px] leading-6 text-red-700 sm:text-[13px]">
              Increase in Local Currency Cost
            </div>
          </div>
        </div>
      </Panel>
    </>
  );
}

/* =========================================================
   MARKET SCENARIOS
========================================================= */

function MarketScenarios() {
  const scenarios = [
    {
      title: "Stronger Dollar, Lower Oil Prices",

      usd: "up" as const,

      oil: "down" as const,

      explanation:
        "May occur during monetary tightening, weak global demand or rising risk aversion.",

      style: "border-blue-200 bg-blue-50/50",
    },
    {
      title: "Weaker Dollar, Higher Oil Prices",

      usd: "down" as const,

      oil: "up" as const,

      explanation:
        "May accompany improving global growth, stronger energy consumption and declining dollar strength.",

      style: "border-emerald-200 bg-emerald-50/50",
    },
    {
      title: "Dollar and Oil Both Rising",

      usd: "up" as const,

      oil: "up" as const,

      explanation:
        "May occur when oil supply disruptions coincide with monetary tightening or strong demand for dollars.",

      style: "border-amber-200 bg-amber-50/50",
    },
    {
      title: "Dollar and Oil Both Falling",

      usd: "down" as const,

      oil: "down" as const,

      explanation:
        "May occur when deteriorating US growth lowers interest rate expectations while weakening global energy demand.",

      style: "border-slate-200 bg-slate-50",
    },
  ];

  return (
    <Panel
      title="Four Possible Oil and US Dollar Market Scenarios"
      icon={<Layers3 size={22} />}
      footnote="Illustrative economic scenarios. Similar price movements can result from different underlying market forces."
    >
      <div className="grid gap-3 md:grid-cols-2">
        {scenarios.map((item) => (
          <div
            key={item.title}
            className={`rounded-xl border p-3.5 sm:p-5 ${item.style}`}
          >
            <h4 className="!m-0 !text-[14px] font-bold leading-7 !text-[#102747] sm:!text-base">
              {item.title}
            </h4>

            <div className="my-3 grid grid-cols-2 gap-2.5">
              <div className="rounded-lg border border-slate-200 bg-white p-3 text-center">
                <div className="mb-2 text-[11px] font-semibold text-slate-500 sm:text-xs">
                  US Dollar
                </div>

                <Direction direction={item.usd} />
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-3 text-center">
                <div className="mb-2 text-[11px] font-semibold text-slate-500 sm:text-xs">
                  Crude Oil
                </div>

                <Direction direction={item.oil} />
              </div>
            </div>

            <p className="!m-0 text-[12px] leading-7 text-slate-600 sm:text-[14px]">
              {item.explanation}
            </p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   ANALYSIS CHECKLIST
========================================================= */

function AnalysisChecklist() {
  const steps = [
    {
      title: "Assess Dollar Strength",

      text:
        "Monitor DXY, US Treasury yields and changes in interest rate expectations.",
    },
    {
      title: "Examine Oil Market Fundamentals",

      text:
        "Review global production, inventories, consumption and supply developments.",
    },
    {
      title: "Identify the Underlying Driver",

      text:
        "Distinguish between supply shocks, demand shocks and monetary policy changes.",
    },
    {
      title: "Compare Market Returns",

      text:
        "Examine percentage changes in oil and the dollar over matching time periods.",
    },
    {
      title: "Monitor Upcoming Economic Events",

      text:
        "Follow inflation, monetary policy, growth data and scheduled energy reports.",
    },
    {
      title: "Understand Market Risk",

      text:
        "Account for volatility, trading costs and potential changes in historical correlations.",
    },
  ];

  return (
    <Panel
      title="A Framework for Analysing Oil and Dollar Correlation"
      icon={<Target size={22} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#102747] text-sm font-bold text-white">
              {index + 1}
            </div>

            <div className="min-w-0">
              <div className="text-[13px] font-bold leading-6 text-[#102747] sm:text-[15px]">
                {step.title}
              </div>

              <p className="!mb-0 !mt-1 text-[12px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
                {step.text}
              </p>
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
      href: LINKS.oilInventories,

      title:
        "How US Crude Oil Inventories Affect Oil Prices",

      description:
        "Understand EIA inventory reports and how supply and demand surprises influence crude oil.",
    },
    {
      href: LINKS.naturalGas,

      title:
        "Factors Affecting Natural Gas Prices",

      description:
        "Explore the fundamental drivers of global and regional natural gas markets.",
    },
    {
      href: LINKS.vix,

      title:
        "The VIX Index and Its Relationship With Stock Markets",

      description:
        "Understand market volatility, investor expectations and risk sentiment.",
    },
    {
      href: LINKS.fundamentalAnalysis,

      title:
        "What Is Fundamental Analysis in Financial Markets?",

      description:
        "Learn how economic data and monetary policy influence financial assets.",
    },
    {
      href: LINKS.technicalAnalysis,

      title:
        "What Is Technical Analysis in Trading?",

      description:
        "Explore price charts, market trends and technical analysis tools.",
    },
    {
      href: LINKS.riskManagement,

      title:
        "Forex Risk and Money Management",

      description:
        "Understand position exposure, asset correlation and trading risk.",
    },
  ];

  return (
    <Panel
      title="Related Oil, Currency and Financial Market Articles"
      icon={<BookOpen size={22} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
        {articles.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 !no-underline transition hover:border-blue-300 sm:p-4"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
              <BookOpen size={19} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-bold leading-6 text-[#102747] group-hover:text-[#176ac8] sm:text-[15px]">
                {item.title}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-500 sm:text-xs">
                {item.description}
              </div>
            </div>

            <ArrowRight
              size={17}
              className="shrink-0 text-[#176ac8]"
            />
          </Link>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   SOURCES PANEL
========================================================= */

function SourcesPanel() {
  return (
    <Panel
      title="Official Sources and References"
      icon={<Globe2 size={22} />}
    >
      <div className="space-y-2.5">
        {SOURCES.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 text-[12px] font-semibold leading-6 !text-[#176ac8] !no-underline transition hover:border-blue-300 sm:p-4 sm:text-[14px]"
          >
            <span>{source.title}</span>

            <ExternalLink
              size={17}
              className="shrink-0"
            />
          </a>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default function OilDollarRelationshipEnglishPage() {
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
              Crude oil prices and the US dollar
            </Strong>{" "}
            often move in opposite directions.
            Because oil is predominantly priced
            in dollars, a stronger US currency
            can increase energy costs for
            international buyers and potentially
            place downward pressure on global
            oil demand.
          </Paragraph>

          <Paragraph>
            Conversely, a weaker dollar can
            improve purchasing power outside
            the United States and provide
            support for commodity prices.
            This traditional inverse relationship
            is widely followed across forex,
            commodity and global financial markets.
          </Paragraph>

          <Paragraph>
            However, oil and the dollar do
            not always move in opposite
            directions. Supply disruptions,
            monetary policy, economic growth
            and geopolitical uncertainty can
            cause both assets to rise or
            fall simultaneously.
          </Paragraph>

          <Paragraph>
            This Broker Alarab guide examines
            the economic mechanisms behind
            oil and dollar correlation, how
            the relationship has changed over
            time, and how exchange rates,
            interest rates and inflation interact
            with crude oil markets.
          </Paragraph>

          <QuickSummary />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="oil-dollar-relationship"
        eyebrow="Energy and Currency Markets"
        title="What Is the Relationship Between Oil Prices and the US Dollar?"
      >
        <Paragraph>
          The relationship between crude oil
          and the US dollar reflects the
          interaction between global energy
          markets and the currency used to
          price most internationally traded oil.
        </Paragraph>

        <Paragraph>
          Major crude oil benchmarks, including{" "}
          <Strong>Brent crude</Strong>{" "}
          and{" "}
          <Strong>West Texas Intermediate (WTI)</Strong>,
          are generally quoted in US dollars
          per barrel.
        </Paragraph>

        <Paragraph>
          When the dollar appreciates against
          another currency, buyers using that
          currency may need to spend more
          to purchase the same quantity
          of oil, even if the benchmark
          price remains unchanged.
        </Paragraph>

        <Paragraph>
          This creates an economic channel
          through which exchange rates can
          influence energy consumption,
          purchasing power and ultimately
          crude oil prices.
        </Paragraph>

        <Paragraph>
          Oil prices, however, are also
          determined by physical supply and
          demand, production capacity,
          inventories, transportation constraints
          and expectations about future
          energy consumption.
        </Paragraph>

        <Note
          title="An Economic Relationship, Not a Fixed Pricing Rule"
          tone="blue"
        >
          A rising dollar does not automatically
          mean falling oil prices. The strength
          and direction of the relationship
          depend on the underlying economic
          forces affecting both markets.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="oil-priced-in-dollars"
        eyebrow="International Commodity Trade"
        title="Why Is Crude Oil Priced in US Dollars?"
      >
        <Paragraph>
          The US dollar has a central
          role in international trade, global
          financing and foreign exchange
          reserves. Its widespread use has
          made it the dominant pricing
          currency for many internationally
          traded commodities.
        </Paragraph>

        <Paragraph>
          Oil futures markets also provide
          dollar-denominated reference prices
          that are widely used by producers,
          refiners, traders and financial
          institutions.
        </Paragraph>

        <SubHeading>
          Why the Dollar Remains Important to Oil Markets
        </SubHeading>

        <Panel
          title="The Role of the US Dollar in Global Oil Markets"
          icon={<Globe2 size={22} />}
        >
          <DataTable
            headers={[
              "Factor",
              "Importance for Oil Markets",
            ]}
            rows={[
              [
                "International Trade",
                "The dollar is widely used to invoice and settle international transactions.",
              ],
              [
                "Financial Market Liquidity",
                "Deep financial markets facilitate dollar-denominated financing and hedging.",
              ],
              [
                "Benchmark Pricing",
                "Brent and WTI are generally quoted in US dollars per barrel.",
              ],
              [
                "Foreign Exchange Reserves",
                "Central banks and financial institutions hold dollar-denominated assets.",
              ],
              [
                "Global Financing",
                "The dollar is widely used in trade finance, commodity contracts and debt markets.",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          This does not mean every physical
          oil transaction must be settled
          in dollars. Some international
          transactions use alternative currencies,
          even when the underlying oil price
          is referenced to a dollar-denominated
          benchmark.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="petrodollar"
        eyebrow="Oil and the International Monetary System"
        title="What Is the Petrodollar?"
      >
        <Paragraph>
          The term{" "}
          <Strong>petrodollar</Strong>{" "}
          generally refers to US dollar
          revenues received by oil-exporting
          countries and companies through
          international petroleum sales.
        </Paragraph>

        <Paragraph>
          These revenues can be used to
          finance imports, government spending,
          infrastructure investment and foreign
          financial assets.
        </Paragraph>

        <Paragraph>
          Petrodollar recycling describes
          the process through which oil
          export revenues flow back into
          the international economy through
          investment, trade, banking and
          financial markets.
        </Paragraph>

        <Panel
          title="How Dollar-Denominated Oil Revenues Circulate"
          icon={<DollarSign size={22} />}
        >
          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {[
              {
                icon: <Droplets size={24} />,
                title: "Oil Exports",
                desc: "Petroleum is sold internationally.",
              },
              {
                icon: <DollarSign size={24} />,
                title: "Export Revenues",
                desc: "Proceeds are received in dollars.",
              },
              {
                icon: <Landmark size={24} />,
                title: "Financial Assets",
                desc: "Revenues enter government or corporate finances.",
              },
              {
                icon: <Globe2 size={24} />,
                title: "Reinvestment",
                desc: "Funds support global trade and investment.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-3.5 text-center sm:p-5"
              >
                <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                  {item.icon}
                </div>

                <div className="text-[13px] font-bold text-[#102747] sm:text-[15px]">
                  {item.title}
                </div>

                <div className="mt-2 text-[11px] leading-6 text-slate-500 sm:text-xs">
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Note
          title="The Petrodollar Is Not a Separate Currency"
          tone="blue"
        >
          The term refers to dollar-denominated
          oil revenues and their financial
          implications. It does not describe
          a separate monetary unit or a
          requirement that every international
          oil transaction must use US dollars.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="strong-dollar"
        eyebrow="Exchange Rate Effects"
        title="How Does a Stronger US Dollar Affect Oil Prices?"
      >
        <Paragraph>
          A stronger dollar can reduce
          the purchasing power of international
          oil buyers whose currencies have
          depreciated against it.
        </Paragraph>

        <Paragraph>
          Importers may face higher energy
          bills even when international crude
          oil benchmarks remain unchanged.
          Over time, higher energy costs
          can affect industrial production,
          transportation, consumption and
          investment decisions.
        </Paragraph>

        <DollarImpactDiagram strong />

        <SubHeading>
          Why Oil Can Remain Expensive Despite a Strong Dollar
        </SubHeading>

        <Paragraph>
          Oil demand is relatively difficult
          to adjust over short periods,
          particularly in transportation and
          industries that depend on petroleum
          products.
        </Paragraph>

        <Paragraph>
          An unexpected supply disruption
          or a significant increase in
          consumption can therefore support
          oil prices even as the dollar
          strengthens.
        </Paragraph>

        <Paragraph>
          The exchange rate effect should
          consequently be understood as
          one influence on the market,
          rather than a mechanism that
          determines the price of crude
          oil independently.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="weak-dollar"
        eyebrow="Global Purchasing Power"
        title="How Does a Weaker US Dollar Affect Crude Oil?"
      >
        <Paragraph>
          A weaker US dollar can make
          dollar-denominated crude oil more
          affordable for buyers using
          currencies that have appreciated
          against it.
        </Paragraph>

        <Paragraph>
          Dollar weakness may also occur
          alongside easing financial conditions,
          lower financing costs and improved
          global growth expectations, which
          can support demand for energy.
        </Paragraph>

        <DollarImpactDiagram strong={false} />

        <Paragraph>
          However, a falling dollar is
          not always associated with a
          favourable economic outlook.
          Currency depreciation caused by
          deteriorating US growth or recession
          concerns may coincide with weaker
          global oil demand.
        </Paragraph>

        <Note
          title="The Reason Behind Dollar Weakness Matters"
          tone="blue"
        >
          Dollar depreciation during an
          economic expansion can have
          different implications for crude
          oil than depreciation caused by
          a recession or a financial crisis.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="dxy-oil"
        eyebrow="US Dollar Strength"
        title="The Relationship Between DXY and Crude Oil Prices"
      >
        <Paragraph>
          The{" "}
          <Strong>US Dollar Index (DXY)</Strong>{" "}
          measures the value of the US
          dollar against a basket of six
          major international currencies.
        </Paragraph>

        <Paragraph>
          It is widely followed in forex
          and commodity market analysis
          because it provides a broader
          measure of dollar strength than
          an individual currency pair.
        </Paragraph>

        <Panel
          title="US Dollar Index (DXY) Currency Composition"
          icon={<BarChart3 size={22} />}
        >
          <DataTable
            headers={[
              "Currency",
              "Symbol",
              "Weight",
            ]}
            rows={[
              [
                "Euro",
                "EUR",
                <NumberText>57.6%</NumberText>,
              ],
              [
                "Japanese Yen",
                "JPY",
                <NumberText>13.6%</NumberText>,
              ],
              [
                "British Pound",
                "GBP",
                <NumberText>11.9%</NumberText>,
              ],
              [
                "Canadian Dollar",
                "CAD",
                <NumberText>9.1%</NumberText>,
              ],
              [
                "Swedish Krona",
                "SEK",
                <NumberText>4.2%</NumberText>,
              ],
              [
                "Swiss Franc",
                "CHF",
                <NumberText>3.6%</NumberText>,
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          Does DXY Represent All Major Oil-Importing Economies?
        </SubHeading>

        <Paragraph>
          DXY is useful, but it does
          not include the currencies of
          several major oil-consuming economies,
          including China and India.
        </Paragraph>

        <Paragraph>
          Furthermore, the euro accounts
          for more than half of the
          index's weighting. DXY may rise
          substantially because of European
          economic weakness even when the
          dollar's movements against other
          currencies are relatively modest.
        </Paragraph>

        <Paragraph>
          Monitoring{" "}
          <ArticleLink href={LINKS.eurusd}>
            EUR/USD and its economic drivers
          </ArticleLink>{" "}
          can therefore provide additional
          context for interpreting movements
          in the Dollar Index.
        </Paragraph>

        <Paragraph>
          For international oil import costs,
          the relevant bilateral exchange
          rate may be more informative
          than DXY alone.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="inverse-relationship"
        eyebrow="Intermarket Correlation"
        title="Are Oil Prices and the US Dollar Always Inversely Correlated?"
      >
        <Paragraph>
          No. Although crude oil and the
          US dollar have frequently demonstrated
          a negative correlation, historical
          evidence shows that the relationship
          is neither constant nor universally
          negative.
        </Paragraph>

        <Paragraph>
          Research published by the European
          Central Bank in 2024 highlighted
          that negative correlation became
          particularly evident following the
          global financial crisis, while
          more recent periods featured oil
          prices and the dollar moving
          in the same direction.
        </Paragraph>

        <RelationshipCharts />

        <SubHeading>
          How Oil and Dollar Correlation Is Measured
        </SubHeading>

        <Paragraph>
          A correlation coefficient can
          be used to measure the direction
          and strength of the statistical
          relationship between changes in
          two financial variables.
        </Paragraph>

        <CorrelationScale />

        <Paragraph>
          A coefficient close to minus
          one indicates strong negative
          linear correlation, while a
          coefficient close to plus one
          indicates strong positive linear
          correlation.
        </Paragraph>

        <Paragraph>
          When examining crude oil and
          the dollar, analysts typically
          compare percentage returns over
          matching periods rather than
          comparing their raw price levels.
          This helps reduce misleading
          conclusions caused by different
          long-term price trends and
          measurement units.
        </Paragraph>

        <SubHeading>
          Why Rolling Correlation Is Useful
        </SubHeading>

        <Paragraph>
          Rolling correlation recalculates
          the statistical relationship over
          a moving observation window.
          A 30-day correlation may therefore
          differ substantially from a
          90-day or 12-month correlation.
        </Paragraph>

        <Paragraph>
          This approach highlights how
          intermarket relationships change
          when economic conditions,
          monetary policy and supply
          constraints evolve.
        </Paragraph>

        <Note
          title="Correlation Does Not Establish Causation"
          tone="amber"
        >
          Oil may fall while the dollar
          rises because both assets respond
          to a third factor, such as
          deteriorating global growth or
          increased demand for liquidity.
          Correlation alone cannot establish
          which variable caused the other
          to move.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="historical-examples"
        eyebrow="Historical Market Evidence"
        title="Historical Examples of Oil and US Dollar Correlation"
      >
        <SubHeading>
          The 2008–2009 Global Financial Crisis
        </SubHeading>

        <Paragraph>
          During the global financial
          crisis, deteriorating economic
          activity weakened expectations for
          global energy consumption.
        </Paragraph>

        <Paragraph>
          At the same time, demand for
          US dollar liquidity and assets
          viewed as relatively defensive
          increased during periods of
          intense financial stress.
        </Paragraph>

        <Paragraph>
          These conditions contributed to
          periods of falling oil prices
          and a strengthening dollar.
          The underlying mechanism involved
          both weaker energy demand and
          changing financial market risk
          preferences.
        </Paragraph>

        <SubHeading>
          The Simultaneous Oil and Dollar Rally of 2021–2022
        </SubHeading>

        <Paragraph>
          The recovery in global activity
          following the pandemic and
          subsequent energy supply disruptions
          supported crude oil prices during
          parts of 2021 and 2022.
        </Paragraph>

        <Paragraph>
          At the same time, rising US
          interest rate expectations and
          heightened global uncertainty
          contributed to dollar strength.
        </Paragraph>

        <Paragraph>
          According to an EIA report
          published on May 17, 2022,
          Brent crude had increased by
          59% in US dollars since
          June 1, 2021, compared with
          an increase of 86% when
          measured in euros.
        </Paragraph>

        <HistoricalComparison />

        <Paragraph>
          The difference demonstrates how
          currency depreciation can amplify
          the local economic impact of
          an increase in international
          commodity prices.
        </Paragraph>

        <Panel
          title="Comparing Historical Oil and Dollar Market Conditions"
          icon={<Activity size={22} />}
        >
          <DataTable
            headers={[
              "Period",
              "Primary Market Drivers",
              "Observed Relationship",
            ]}
            rows={[
              [
                "Global Financial Crisis",
                "Demand contraction and financial risk aversion",
                "Inverse during parts of the crisis",
              ],
              [
                "2021–2022",
                "Demand recovery, supply disruptions and dollar strength",
                "Simultaneous increases during parts of the period",
              ],
            ]}
          />
        </Panel>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="shale-oil"
        eyebrow="Structural Changes in Energy Markets"
        title="How the US Shale Oil Revolution Changed the Relationship"
      >
        <Paragraph>
          Advances in shale oil extraction
          transformed the US energy industry,
          substantially increasing domestic
          crude oil production and expanding
          the country's petroleum exports.
        </Paragraph>

        <Paragraph>
          When the United States depended
          more heavily on imported oil,
          rising crude prices increased
          the cost of energy imports
          and could worsen the country's
          terms of trade.
        </Paragraph>

        <Paragraph>
          With a larger domestic energy
          sector, higher oil prices may
          also support domestic production,
          investment, export revenues and
          employment in energy-related
          industries.
        </Paragraph>

        <Panel
          title="How the Economic Impact of Higher Oil Prices Can Change"
          icon={<Droplets size={22} />}
        >
          <DataTable
            headers={[
              "Economic Factor",
              "Greater Import Dependence",
              "Larger Production and Export Sector",
            ]}
            rows={[
              [
                "Energy Imports",
                "Higher import costs",
                "Continued exposure with a different trade balance",
              ],
              [
                "Domestic Oil Producers",
                "Potential revenue gains",
                "Potential benefits across a larger energy sector",
              ],
              [
                "Households",
                "Higher fuel and energy costs",
                "Continued exposure to rising energy costs",
              ],
              [
                "US Dollar",
                "Response depends on economic conditions",
                "Response depends on competing economic effects",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          A distinction must also be
          made between crude oil trade
          and total petroleum trade.
          A country can remain a net
          importer of crude oil while
          being a net exporter of
          petroleum when refined products
          are included.
        </Paragraph>

        <Note
          title="Greater US Production Does Not Guarantee Positive Correlation"
          tone="blue"
        >
          ECB research indicates that
          increased US oil production
          alone is insufficient to establish
          a permanent positive correlation
          between crude oil and the dollar.
          The nature of economic and
          financial shocks remains important.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="interest-rates"
        eyebrow="Federal Reserve Monetary Policy"
        title="How US Interest Rates Affect Oil Prices and the Dollar"
      >
        <Paragraph>
          Federal Reserve monetary policy
          can influence energy markets
          through exchange rates, borrowing
          costs and expectations about
          future economic activity.
        </Paragraph>

        <Paragraph>
          Higher US interest rates relative
          to those in other economies
          may increase demand for certain
          dollar-denominated financial assets,
          supporting the US currency.
        </Paragraph>

        <InterestRateChannels />

        <SubHeading>
          Do Federal Reserve Rate Cuts Always Support Oil?
        </SubHeading>

        <Paragraph>
          The market reaction to monetary
          easing depends on why interest
          rates are being reduced.
        </Paragraph>

        <Paragraph>
          Rate cuts during a period
          of stable economic growth and
          declining inflation may support
          demand expectations. However,
          emergency easing during a recession
          may coincide with declining
          consumption and weaker crude
          oil prices.
        </Paragraph>

        <Panel
          title="Potential Oil and Dollar Responses to US Interest Rate Decisions"
          icon={<Landmark size={22} />}
        >
          <DataTable
            headers={[
              "Policy Decision",
              "Potential USD Effect",
              "Potential Oil Effect",
            ]}
            rows={[
              [
                "Rate Increase",
                <Direction
                  direction="up"
                  label="Supportive"
                />,
                <Direction
                  direction="down"
                  label="Downward Pressure"
                />,
              ],
              [
                "Rate Cut",
                <Direction
                  direction="down"
                  label="Downward Pressure"
                />,
                <Direction
                  direction="up"
                  label="Supportive"
                />,
              ],
              [
                "Rates Unchanged",
                "Depends on expectations",
                "Depends on growth and demand",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          Financial markets often adjust
          to anticipated monetary policy
          before an official announcement.
          As a result, the reaction to a
          rate decision may depend more
          on its difference from market
          expectations than on the decision
          itself.
        </Paragraph>

        <Paragraph>
          Federal Reserve meetings, inflation
          publications and US economic releases
          can be followed through our{" "}
          <ArticleLink href={LINKS.economicCalendar}>
            economic calendar
          </ArticleLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="inflation"
        eyebrow="Energy Prices and Inflation"
        title="How Higher Oil Prices Affect Inflation and the US Dollar"
      >
        <Paragraph>
          Crude oil influences the cost
          of fuel, transportation, manufacturing
          and the distribution of goods.
          Rising oil prices can therefore
          contribute to broader inflationary
          pressures.
        </Paragraph>

        <Paragraph>
          The direct effect may be
          visible in gasoline and other
          petroleum products, while indirect
          effects arise when higher energy
          costs increase production and
          transportation expenses.
        </Paragraph>

        <Panel
          title="How an Oil Price Increase Can Feed Into Inflation"
          icon={<TrendingUp size={22} />}
        >
          <div className="space-y-2.5">
            {[
              "Higher Crude Oil Prices",
              "Rising Energy and Transportation Costs",
              "Potential Increases in Goods and Services Prices",
              "Changing Inflation and Monetary Policy Expectations",
            ].map((item, index) => (
              <div key={item}>
                <div className="rounded-xl border border-slate-200 bg-white px-3 py-3.5 text-center text-[13px] font-bold leading-7 text-[#102747] sm:text-[15px]">
                  {item}
                </div>

                {index !== 3 && (
                  <div className="flex justify-center pt-2.5 text-[#bd9132]">
                    <ArrowDown size={20} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          If higher oil prices increase
          US inflation expectations, investors
          may revise their expectations
          about the future path of interest
          rates. This can affect Treasury
          yields and the US dollar.
        </Paragraph>

        <Paragraph>
          However, an energy supply shock
          can also damage consumer purchasing
          power and weaken economic growth.
          The dollar's reaction will depend
          partly on how markets assess
          these competing inflation and
          growth effects.
        </Paragraph>

        <Paragraph>
          Understanding such economic
          interactions is an important
          application of{" "}
          <ArticleLink href={LINKS.fundamentalAnalysis}>
            fundamental analysis in financial markets
          </ArticleLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="geopolitical-risk"
        eyebrow="Global Risk and Economic Shocks"
        title="How Geopolitical Risk and Recessions Affect Oil and the Dollar"
      >
        <Paragraph>
          Geopolitical developments can
          disrupt oil production, transportation
          and export flows, increasing
          uncertainty about future energy
          supplies.
        </Paragraph>

        <Paragraph>
          During periods of international
          uncertainty, companies and investors
          may also increase their demand
          for dollar liquidity and financial
          assets perceived as relatively safe.
        </Paragraph>

        <Paragraph>
          This combination can create a
          market environment in which oil
          prices and the US dollar rise
          together.
        </Paragraph>

        <Panel
          title="Supply Shocks, Demand Shocks and Their Potential Market Effects"
          icon={<Globe2 size={22} />}
        >
          <DataTable
            headers={[
              "Economic Shock",
              "Potential Oil Effect",
              "Potential USD Effect",
            ]}
            rows={[
              [
                "Oil Supply Disruption",
                <Direction direction="up" />,
                "Depends on risk sentiment and monetary policy",
              ],
              [
                "Weak Global Demand",
                <Direction direction="down" />,
                "May strengthen during risk aversion",
              ],
              [
                "Stronger Global Growth",
                <Direction direction="up" />,
                "May weaken as risk appetite improves",
              ],
              [
                "Severe US Recession",
                "Potential demand pressure",
                "Depends on policy expectations and liquidity demand",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          The{" "}
          <ArticleLink href={LINKS.vix}>
            VIX volatility index
          </ArticleLink>{" "}
          can provide useful context about
          expected equity market volatility
          and changes in risk sentiment,
          although it does not directly
          measure crude oil supply risk.
        </Paragraph>

        <Paragraph>
          Energy market disruptions may
          also affect natural gas, but
          the{" "}
          <ArticleLink href={LINKS.naturalGas}>
            factors influencing natural gas prices
          </ArticleLink>{" "}
          differ because of regional infrastructure,
          storage, transportation and market
          structures.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="canadian-dollar"
        eyebrow="Commodity-Linked Currencies"
        title="The Relationship Between Crude Oil and USD/CAD"
      >
        <Paragraph>
          The economic influence of crude
          oil extends beyond the US dollar.
          Currencies associated with significant
          commodity-exporting economies are
          often described as commodity
          currencies.
        </Paragraph>

        <Paragraph>
          The Canadian dollar (CAD) is
          closely monitored in oil market
          analysis because petroleum and energy
          exports contribute to Canada's
          international trade and domestic
          economic activity.
        </Paragraph>

        <Paragraph>
          Higher oil prices can support
          export income and economic conditions
          in Canada, potentially strengthening
          the Canadian dollar against the
          US dollar.
        </Paragraph>

        <Panel
          title="Traditional Potential Relationship Between Oil and USD/CAD"
          icon={<Activity size={22} />}
          footnote="Assumes that other economic influences remain unchanged. This relationship is not a guaranteed trading signal."
        >
          <DataTable
            headers={[
              "Crude Oil",
              "Canadian Dollar",
              "USD/CAD",
            ]}
            rows={[
              [
                <Direction direction="up" />,
                <Direction
                  direction="up"
                  label="May Strengthen"
                />,
                <Direction
                  direction="down"
                  label="May Fall"
                />,
              ],
              [
                <Direction direction="down" />,
                <Direction
                  direction="down"
                  label="May Weaken"
                />,
                <Direction
                  direction="up"
                  label="May Rise"
                />,
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          Why USD/CAD Can Rise Even When Oil Prices Increase
        </SubHeading>

        <Paragraph>
          USD/CAD is influenced by several
          additional factors, including interest
          rate differentials, inflation, employment
          data and differences between US
          and Canadian economic growth.
        </Paragraph>

        <Paragraph>
          If crude oil prices increase
          while demand for US dollars
          strengthens considerably, USD/CAD may
          rise despite improving conditions
          for Canadian energy exporters.
        </Paragraph>

        <Note
          title="DXY and USD/CAD Measure Different Relationships"
          tone="blue"
        >
          DXY measures the dollar against
          a weighted basket of currencies,
          whereas USD/CAD measures the exchange
          rate between the US and Canadian
          dollars. Their relationships with
          crude oil should not be treated
          as identical.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 14
      ===================================================== */}

      <ArticleSection
        id="arab-economies"
        eyebrow="International Economic Impact"
        title="How Oil and Dollar Movements Affect Oil-Importing and Exporting Economies"
      >
        <Paragraph>
          The economic consequences of
          changing oil prices and exchange
          rates vary according to whether
          a country is a net energy
          importer or exporter, as well
          as its exchange rate regime.
        </Paragraph>

        <SubHeading>
          Oil-Exporting Economies
        </SubHeading>

        <Paragraph>
          Higher crude oil prices may
          improve export revenues, fiscal
          balances and foreign currency
          earnings for petroleum-exporting
          economies.
        </Paragraph>

        <Paragraph>
          The overall benefit also depends
          on export volumes, domestic energy
          consumption, government expenditure,
          production costs and international
          financial obligations.
        </Paragraph>

        <SubHeading>
          Oil-Importing Economies
        </SubHeading>

        <Paragraph>
          Major oil-importing economies
          across Asia and other regions
          may face pressure when crude
          oil prices and the US dollar
          rise simultaneously.
        </Paragraph>

        <Paragraph>
          An increase in both variables
          can raise local currency energy
          costs, increase inflationary pressures
          and affect trade balances and
          corporate operating expenses.
        </Paragraph>

        <Panel
          title="Potential Economic Effects of Higher Oil Prices and a Stronger Dollar"
          icon={<Globe2 size={22} />}
        >
          <DataTable
            headers={[
              "Economic Structure",
              "Oil Price Effect",
              "Exchange Rate Effect",
            ]}
            rows={[
              [
                "Net Oil Exporter",
                "Potential improvement in export revenues",
                "Depends on currency movements and foreign liabilities",
              ],
              [
                "Net Oil Importer",
                "Higher energy import expenditure",
                "Additional pressure if the local currency depreciates",
              ],
              [
                "USD-Pegged Currency",
                "Local oil prices broadly reflect USD benchmark changes",
                "Limited direct bilateral currency effect while the peg remains effective",
              ],
              [
                "Floating Exchange Rate",
                "Exposure to changing international oil prices",
                "Exchange rate movements may amplify or offset price changes",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          Oil Prices and Dollar-Pegged Gulf Currencies
        </SubHeading>

        <Paragraph>
          Several Gulf economies maintain
          exchange rate arrangements linking
          their currencies to the US
          dollar. Kuwait instead maintains
          a currency basket arrangement.
        </Paragraph>

        <Paragraph>
          These arrangements can reduce
          direct exchange rate fluctuations
          against the dollar, but the
          economies remain exposed to
          changing international oil prices,
          global demand and US monetary
          policy.
        </Paragraph>

        <Paragraph>
          For economies with floating
          currencies, including several
          major Asian energy importers,
          the bilateral exchange rate
          against the dollar can have a
          substantial effect on domestic
          energy costs.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 15
      ===================================================== */}

      <ArticleSection
        id="currency-calculation"
        eyebrow="Practical Currency Translation"
        title="How Exchange Rates Change the Local Currency Price of Oil"
      >
        <Paragraph>
          The economic impact of a
          changing dollar can be demonstrated
          by separating the international
          oil benchmark price from its
          local currency equivalent.
        </Paragraph>

        <Paragraph>
          Assume crude oil costs $80
          per barrel and one US dollar
          initially purchases 10 units
          of a hypothetical local currency.
        </Paragraph>

        <Paragraph>
          If the dollar subsequently
          appreciates to 11 local currency
          units, the local cost of oil
          increases by 10%, despite the
          dollar-denominated benchmark remaining
          unchanged.
        </Paragraph>

        <CurrencyCalculation />

        <SubHeading>
          What Happens if Oil and the Dollar Both Rise?
        </SubHeading>

        <Paragraph>
          Now assume the price of crude
          oil increases from $80 to $88
          per barrel while the exchange
          rate simultaneously rises from
          10 to 11 local currency units
          per dollar.
        </Paragraph>

        <Panel
          title="The Combined Effect of Rising Oil Prices and Dollar Strength"
          icon={<Calculator size={22} />}
        >
          <DataTable
            headers={[
              "Variable",
              "Before",
              "After",
            ]}
            rows={[
              [
                "Oil Price",

                <NumberText>$80</NumberText>,

                <NumberText>$88</NumberText>,
              ],
              [
                "Local Currency per USD",

                <NumberText>10</NumberText>,

                <NumberText>11</NumberText>,
              ],
              [
                "Oil Cost in Local Currency",

                <NumberText>800</NumberText>,

                <NumberText color="red">
                  968
                </NumberText>,
              ],
            ]}
          />

          <div className="mt-3 rounded-xl border border-red-100 bg-red-50 p-4 text-center sm:p-6">
            <div className="text-3xl font-bold text-red-600 sm:text-4xl">
              +21%
            </div>

            <div className="mt-2 text-[12px] font-semibold leading-6 text-red-700 sm:text-[15px]">
              Combined increase in the local
              currency cost of one barrel
            </div>
          </div>
        </Panel>

        <Paragraph>
          A 10% increase in crude oil
          prices combined with a 10%
          appreciation of the US dollar
          against the local currency
          results in a 21% increase in
          local currency cost.
        </Paragraph>

        <Paragraph>
          This compounded effect helps
          explain why oil-importing economies
          can experience greater inflationary
          pressure when crude oil and
          the dollar strengthen together.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 16
      ===================================================== */}

      <ArticleSection
        id="market-scenarios"
        eyebrow="Intermarket Economic Scenarios"
        title="When Do Oil Prices and the US Dollar Move Together?"
      >
        <Paragraph>
          The relationship between crude
          oil and the US dollar can be
          categorised into four broad market
          scenarios.
        </Paragraph>

        <Paragraph>
          Each scenario can arise from
          different combinations of global
          growth, monetary policy, physical
          energy supply and financial market
          conditions.
        </Paragraph>

        <MarketScenarios />

        <Paragraph>
          Identifying whether oil and
          the dollar are moving together
          or in opposite directions is
          only the starting point.
        </Paragraph>

        <Paragraph>
          An increase in crude oil
          caused by expanding global
          consumption has different
          implications from an increase
          caused by a production disruption,
          even when the immediate price
          movement is similar.
        </Paragraph>

        <Paragraph>
          The underlying economic driver
          is therefore important when
          assessing the sustainability
          and wider implications of a
          market trend.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 17
      ===================================================== */}

      <ArticleSection
        id="market-analysis"
        eyebrow="Applied Financial Market Analysis"
        title="How to Use Oil and Dollar Correlation in Market Analysis"
      >
        <Paragraph>
          Oil and dollar correlation forms
          part of intermarket analysis,
          an approach that examines the
          connections between currencies,
          commodities, equities and bond
          markets.
        </Paragraph>

        <Paragraph>
          Its purpose is not to derive
          automatic buy or sell signals
          from the movement of another
          financial asset, but to establish
          a broader understanding of
          market conditions.
        </Paragraph>

        <AnalysisChecklist />

        <SubHeading>
          Economic Indicators That Influence Both Markets
        </SubHeading>

        <Panel
          title="Key Data and Events for Oil and Currency Market Analysis"
          icon={<BarChart3 size={22} />}
        >
          <DataTable
            headers={[
              "Indicator or Event",
              "Market Relevance",
            ]}
            rows={[
              [
                "Federal Reserve Decisions",
                "Interest rate expectations, financing conditions and dollar strength.",
              ],
              [
                "CPI and PCE Inflation",
                "Inflation dynamics and expectations for monetary policy.",
              ],
              [
                "Gross Domestic Product",
                "Economic growth and potential energy consumption.",
              ],
              [
                "Purchasing Managers' Indices",
                "Changes in manufacturing, services and broader business activity.",
              ],
              [
                "US Crude Oil Inventories",
                "Developments in petroleum supply, demand and storage.",
              ],
              [
                "OPEC+ Decisions",
                "Potential changes to global crude oil production.",
              ],
              [
                "Geopolitical Developments",
                "Energy supply uncertainty and changes in market risk sentiment.",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          Oil inventory data deserves
          particular attention because it
          provides information about physical
          petroleum market balances rather
          than currency strength.
        </Paragraph>

        <Paragraph>
          Our dedicated guide to{" "}
          <ArticleLink href={LINKS.oilInventories}>
            how US crude oil inventories affect oil prices
          </ArticleLink>{" "}
          explains the EIA and API reports,
          inventory surprises and their
          potential implications for energy
          markets.
        </Paragraph>

        <SubHeading>
          Combining Fundamental and Technical Analysis
        </SubHeading>

        <Paragraph>
          Fundamental analysis helps explain
          the economic conditions behind
          price movements, while{" "}
          <ArticleLink href={LINKS.technicalAnalysis}>
            technical analysis
          </ArticleLink>{" "}
          examines actual market behaviour,
          trends, momentum and price levels.
        </Paragraph>

        <Paragraph>
          It is also important to understand
          how several positions can share
          exposure to a common economic
          driver. This forms part of
          effective{" "}
          <ArticleLink href={LINKS.riskManagement}>
            risk and money management
          </ArticleLink>{" "}
          across financial markets.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 18
      ===================================================== */}

      <ArticleSection
        id="common-mistakes"
        eyebrow="Correlation Limitations"
        title="Common Mistakes When Analysing Crude Oil and the US Dollar"
      >
        <Panel
          title="Common Oil and Dollar Correlation Mistakes"
          icon={<AlertTriangle size={22} />}
        >
          <DataTable
            headers={[
              "Common Mistake",
              "More Accurate Interpretation",
            ]}
            rows={[
              [
                "Assuming a Permanent Inverse Relationship",
                "Correlation can change significantly across economic environments.",
              ],
              [
                "Ignoring Physical Oil Fundamentals",
                "Production, consumption and inventories independently influence crude prices.",
              ],
              [
                "Confusing DXY With USD/CAD",
                "The index and the currency pair measure different exchange rate relationships.",
              ],
              [
                "Comparing Raw Price Levels",
                "Percentage returns over matching time periods are generally more useful for correlation analysis.",
              ],
              [
                "Ignoring Local Currency Costs",
                "Domestic energy costs can diverge from USD-denominated benchmark movements.",
              ],
              [
                "Treating Correlation as Causation",
                "Both markets may respond to a shared macroeconomic driver.",
              ],
              [
                "Relying on One Historical Period",
                "Intermarket relationships change as economic conditions evolve.",
              ],
              [
                "Overlooking Trading Costs and Exposure",
                "Volatility, leverage and transaction costs can materially affect financial outcomes.",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          Energy markets can experience
          significant volatility during
          economic announcements or unexpected
          supply developments.
        </Paragraph>

        <Paragraph>
          Such periods may involve widening
          spreads, increased{" "}
          <ArticleLink href={LINKS.slippage}>
            price slippage
          </ArticleLink>{" "}
          and substantial changes in
          market liquidity. These risks
          can become more pronounced when{" "}
          <ArticleLink href={LINKS.leverage}>
            high leverage
          </ArticleLink>{" "}
          is involved.
        </Paragraph>

        <Note
          title="Correlation and Combined Position Exposure"
          tone="amber"
        >
          Holding multiple positions in
          oil and currencies can create
          overlapping exposure to the
          same economic driver. Historical
          correlations may also change
          unexpectedly, reducing the
          effectiveness of a presumed
          hedge.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 19
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Oil and Currency Market Questions"
        title="Frequently Asked Questions About Oil Prices and the US Dollar"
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

        <Panel
          title="Final Takeaways: Oil Prices and the US Dollar"
          icon={<CheckCircle2 size={22} />}
        >
          <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 text-[13px] leading-8 text-slate-700 sm:p-6 sm:text-[15px]">
            <p className="!m-0">
              Crude oil and the US dollar
              are connected through international
              commodity pricing, purchasing
              power, global financing and
              economic activity.
            </p>

            <p className="!m-0">
              A stronger dollar can place
              downward pressure on crude
              oil prices, while a weaker
              dollar may provide support.
              However, these mechanisms do
              not establish a permanent
              inverse relationship.
            </p>

            <p className="!m-0">
              Monetary policy, inflation,
              supply disruptions, changes
              in energy production and
              financial market conditions
              can cause oil and the dollar
              to move in the same direction.
            </p>

            <p className="!m-0">
              Understanding the relationship
              therefore requires a broader
              assessment of global economic
              conditions and physical energy
              market fundamentals rather
              than relying on historical
              correlation alone.
            </p>
          </div>
        </Panel>

        <Note
          title="Risk Disclosure"
          tone="amber"
        >
          Broker Alarab provides educational
          and informational content about
          financial markets and economics.
          This article does not provide
          personalised investment recommendations
          or guarantee future market movements.

          Illustrative charts and numerical
          examples are hypothetical unless
          explicitly identified as historical
          data from an official source.

          Trading crude oil, forex, CFDs
          and other leveraged financial
          instruments involves significant
          risk and may result in the
          loss of invested capital.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}