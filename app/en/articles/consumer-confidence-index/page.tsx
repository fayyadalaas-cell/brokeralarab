import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Activity,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Landmark,
  DollarSign,
  Coins,
  ShoppingCart,
  CalendarDays,
  Scale,
  Users,
  Globe2,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  BookOpen,
  Target,
  Wallet,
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

const SLUG = "consumer-confidence-index";

const CATEGORY = "Markets & Economy";

const CATEGORY_HREF =
  "/en/articles/category/financial-markets-economy";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title:
    "Consumer Confidence Index and Its Impact on Financial Markets",

  shortTitle:
    "Consumer Confidence Index",

  seoTitle:
    "Consumer Confidence Index: Meaning and Market Impact",

  description:
    "Learn how the Consumer Confidence Index works, how to interpret CB and Michigan sentiment reports, and how consumer confidence affects forex, gold, stocks, bonds and interest rates.",

  subcategory: CATEGORY,

  articleType: "Economic Indicators and Market Analysis",

  author: "Broker Alarab Editorial Team",

  published: "2027-01-01",

  modified: "2027-01-01",

  heroAlt:
    "US Consumer Confidence Index and the relationship between household spending expectations and global financial markets",

  heroCaption:
    "Consumer confidence reflects household perceptions of current economic conditions and expectations for future income, employment and spending.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  fundamental: "/en/articles/what-is-fundamental-analysis",
  technical: "/en/articles/what-is-technical-analysis",

  calendar: "/en/tools/economic-calendar",
  interestRates: "/en/interest-rates/fed",

  dollarIndex: "/en/articles/us-dollar-index-dxy",
  dollarForecast: "/en/articles/us-dollar-forecast-2027",

  goldForecast: "/en/articles/gold-price-forecast-2027",
  goldDollar: "/en/articles/gold-us-dollar-relationship",
  goldInflation: "/en/articles/us-inflation-impact-on-gold",
  goldFed: "/en/articles/gold-reaction-fed-decisions",
  goldJobs: "/en/articles/us-jobs-report-impact-on-gold",

  oilDollar: "/en/articles/oil-prices-us-dollar-relationship",
  oilForecast: "/en/articles/oil-price-forecast-2027",

  vix: "/en/articles/vix-volatility-index",

  sp500: "/en/articles/sp500-trading-guide",
  nasdaq: "/en/articles/nasdaq-100-trading-guide",
  dowJones: "/en/articles/dow-jones-forecast-2027",

  eurusd: "/en/articles/how-to-trade-eurusd",
  eurusdForecast: "/en/articles/eur-usd-forecast-2027",

  marketReview: "/en/articles/global-markets-performance-2026",

  risk: "/en/articles/forex-risk-money-management",
  spread: "/en/articles/fixed-vs-variable-spread",
  slippage: "/en/articles/forex-slippage",

  xs: "/en/brokers/xs",
};

/* =========================================================
   REFERENCES
========================================================= */

const SOURCES = [
  {
    title:
      "The Conference Board – US Consumer Confidence Survey",

    url:
      "https://www.conference-board.org/topics/consumer-confidence/",
  },
  {
    title:
      "University of Michigan – Surveys of Consumers",

    url:
      "https://www.sca.isr.umich.edu/",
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
    "Consumer Confidence Index",
    "Consumer Sentiment",
    "Conference Board",
    "Michigan Consumer Sentiment",
    "Economic Indicators",
    "Fundamental Analysis",
    "US Dollar",
    "Interest Rates",
    "Financial Markets",
  ],

  keywords: [
    "consumer confidence index",
    "what is the consumer confidence index",
    "consumer confidence index meaning",
    "CCI economic indicator",
    "CB consumer confidence",
    "US consumer confidence index",
    "Michigan consumer sentiment index",
    "consumer confidence vs consumer sentiment",
    "consumer confidence impact on forex",
    "consumer confidence impact on gold",
    "consumer confidence and stock market",
    "consumer confidence and interest rates",
    "consumer confidence and recession",
    "consumer confidence release time",
    "how to read consumer confidence data",
    "consumer confidence economic calendar",
    "consumer confidence and inflation",
    "consumer confidence and US dollar",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Consumer Confidence Index",
    },
    {
      "@type": "Thing",
      name: "Consumer Sentiment Index",
    },
    {
      "@type": "Organization",
      name: "The Conference Board",
    },
    {
      "@type": "Organization",
      name: "University of Michigan",
    },
    {
      "@type": "Thing",
      name: "Monetary Policy",
    },
    {
      "@type": "Thing",
      name: "Financial Markets",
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
    id: "what-is-consumer-confidence",
    label: "What Is the Consumer Confidence Index?",
  },
  {
    id: "calculation",
    label: "How Is Consumer Confidence Calculated?",
  },
  {
    id: "conference-board-vs-michigan",
    label: "CB Consumer Confidence vs. Michigan Sentiment",
  },
  {
    id: "release-schedule",
    label: "Consumer Confidence Release Schedule",
  },
  {
    id: "reading-the-index",
    label: "How to Read Consumer Confidence Data",
  },
  {
    id: "historical-example",
    label: "December 2026: A Real-World Example",
  },
  {
    id: "impact-on-dollar",
    label: "Impact on the US Dollar and Forex",
  },
  {
    id: "impact-on-gold",
    label: "Impact on Gold Prices",
  },
  {
    id: "impact-on-stocks-bonds",
    label: "Impact on Stocks and Bonds",
  },
  {
    id: "impact-on-oil",
    label: "Impact on Oil Prices",
  },
  {
    id: "inflation-interest-rates",
    label: "Consumer Confidence, Inflation and Interest Rates",
  },
  {
    id: "recession",
    label: "Can Consumer Confidence Predict a Recession?",
  },
  {
    id: "market-scenarios",
    label: "Understanding Market Reaction Scenarios",
  },
  {
    id: "other-economic-indicators",
    label: "CCI vs. Other Economic Indicators",
  },
  {
    id: "common-mistakes",
    label: "Common Interpretation Mistakes",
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
   SHARED UI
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
    <bdi
      dir="ltr"
      className={`inline-block font-bold tabular-nums ${colors[color]}`}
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
        <span className="flex shrink-0 items-center text-[#e1b95c]">
          {icon}
        </span>

        <div className="min-w-0 text-sm font-bold leading-6 text-white sm:text-[17px]">
          {title}
        </div>
      </div>

      <div className="p-3 sm:p-5">
        {children}
      </div>

      {footnote && (
        <div className="border-t border-[#dce5ed] px-3.5 py-3 text-xs leading-6 text-slate-500 sm:px-5 sm:text-[13px]">
          {footnote}
        </div>
      )}
    </div>
  );
}

function BulletList({
  items,
}: {
  items: ReactNode[];
}) {
  return (
    <ul className="!my-4 !list-none space-y-3 !p-0">
      {items.map((item, index) => (
        <li
          key={index}
          className="flex items-start gap-2.5 text-sm leading-7 text-slate-700 sm:text-[15px]"
        >
          <CheckCircle2
            size={17}
            className="mt-1.5 shrink-0 text-[#176ac8]"
          />

          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* =========================================================
   RESPONSIVE TABLE
========================================================= */

function DataTable({
  headers,
  rows,
  minWidth = 550,
}: {
  headers: string[];
  rows: ReactNode[][];
  minWidth?: number;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="hidden overflow-x-auto md:block">
        <table
          dir="ltr"
          style={{ minWidth }}
          className="!m-0 w-full border-collapse text-[13px] leading-7 lg:text-[14px]"
        >
          <thead>
            <tr className="bg-[#e8eef6]">
              {headers.map((header, index) => (
                <th
                  key={index}
                  scope="col"
                  className={`border-b border-slate-200 px-4 py-4 font-bold text-[#102747] ${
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
                className={
                  rowIndex % 2 === 0
                    ? "bg-white"
                    : "bg-slate-50"
                }
              >
                {row.map((cell, index) => (
                  <td
                    key={index}
                    className={`border-b border-slate-200 px-4 py-4 align-middle ${
                      index === 0
                        ? "!text-left font-semibold text-[#102747]"
                        : "!text-center text-slate-700"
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

      <div className="divide-y divide-slate-200 md:hidden">
        {rows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className="p-3.5"
          >
            <div className="mb-3 text-[13px] font-bold text-[#102747]">
              {row[0]}
            </div>

            <div className="space-y-2.5">
              {row.slice(1).map((cell, index) => (
                <div
                  key={index}
                  className="flex items-start justify-between gap-3 text-[12px] leading-6"
                >
                  <span className="max-w-[43%] text-slate-500">
                    {headers[index + 1]}
                  </span>

                  <span className="min-w-0 flex-1 text-right font-medium text-slate-700">
                    {cell}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   INFORMATION CARDS
========================================================= */

type InformationItem = {
  icon: ReactNode;
  title: string;
  description: ReactNode;
};

function InformationCards({
  items,
}: {
  items: InformationItem[];
}) {
  return (
    <div className="grid items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.title}
          className="flex h-full min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
        >
          <div className="flex items-center gap-2.5">
            <span className="shrink-0 text-[#176ac8]">
              {item.icon}
            </span>

            <div className="text-[13px] font-bold leading-6 text-[#102747] sm:text-[14px]">
              {item.title}
            </div>
          </div>

          <div className="mt-3 text-[13px] leading-7 text-slate-600">
            {item.description}
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   INDEX OVERVIEW
========================================================= */

function IndexOverview() {
  const metrics = [
    {
      value: "CCI",
      title: "Common abbreviation",
      detail: "Consumer Confidence Index",
    },
    {
      value: "1985",
      title: "Base year",
      detail: "Conference Board index",
    },
    {
      value: "5",
      title: "Core questions",
      detail: "Used to calculate the headline index",
    },
    {
      value: "6 Months",
      title: "Expectations horizon",
      detail: "Business, employment and income",
    },
  ];

  return (
    <Panel
      title="Consumer Confidence Index at a Glance"
      icon={<Users size={21} />}
      footnote="These characteristics refer specifically to the US Consumer Confidence Index published by The Conference Board."
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 lg:grid-cols-4">
        {metrics.map((item) => (
          <div
            key={item.title}
            className="flex h-full min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
          >
            <div className="text-lg font-bold text-[#176ac8] sm:text-2xl">
              {item.value}
            </div>

            <div className="mt-2 text-[12px] font-bold leading-6 text-[#102747] sm:text-[14px]">
              {item.title}
            </div>

            <div className="mt-auto pt-1 text-[10px] leading-5 text-slate-500 sm:text-[12px]">
              {item.detail}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   CONFIDENCE TRANSMISSION
========================================================= */

function ConfidenceTransmission() {
  const scenarios = [
    {
      title: "Rising Consumer Confidence",
      icon: <TrendingUp size={19} />,
      color: "text-emerald-700",
      background: "bg-emerald-50",
      steps: [
        "Improving expectations for income and the economy",
        "Greater potential willingness to spend",
        "Possible improvement in demand and business revenues",
        "Potential support for economic growth",
      ],
    },
    {
      title: "Falling Consumer Confidence",
      icon: <TrendingDown size={19} />,
      color: "text-red-700",
      background: "bg-red-50",
      steps: [
        "Growing concerns about employment and income",
        "Possible postponement of major purchases",
        "Potential weakening of household demand",
        "Risk of slower economic activity",
      ],
    },
  ];

  return (
    <Panel
      title="How Consumer Confidence Can Influence the Economy"
      icon={<Activity size={21} />}
      footnote="Illustrative economic transmission channels. Changes in consumer confidence do not automatically translate into equivalent changes in actual spending."
    >
      <div className="grid items-stretch gap-3 md:grid-cols-2">
        {scenarios.map((scenario) => (
          <div
            key={scenario.title}
            className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
          >
            <div
              className={`flex items-center justify-center gap-2 rounded-lg p-3 text-center text-[14px] font-bold ${scenario.background} ${scenario.color}`}
            >
              {scenario.icon}

              {scenario.title}
            </div>

            <div className="mt-3 flex flex-1 flex-col">
              {scenario.steps.map((step, index) => (
                <div key={step}>
                  <div className="flex min-h-[64px] items-center justify-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-center text-[12px] font-medium leading-6 text-slate-700 sm:text-[13px]">
                    {step}
                  </div>

                  {index < scenario.steps.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="py-1 text-center text-lg font-bold text-[#b28c3e]"
                    >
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
   INDEX COMPONENTS
========================================================= */

function IndexComponents() {
  return (
    <Panel
      title="The Two Components of the Conference Board CCI"
      icon={<BarChart3 size={21} />}
      footnote="The proportions represent the number of core questions used in the headline index, not the percentage of optimistic consumers."
    >
      <div className="grid items-stretch gap-3 md:grid-cols-2">
        <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2.5">
            <Activity
              size={20}
              className="shrink-0 text-[#176ac8]"
            />

            <div className="font-bold text-[#102747]">
              Present Situation Index
            </div>
          </div>

          <div className="my-4 text-center">
            <span className="text-3xl font-bold text-[#176ac8]">
              2 / 5
            </span>

            <div className="mt-1 text-xs text-slate-500">
              Core questions
            </div>
          </div>

          <BulletList
            items={[
              "Assessment of current business conditions.",
              "Assessment of current employment conditions.",
            ]}
          />
        </div>

        <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2.5">
            <Target
              size={20}
              className="shrink-0 text-[#b28c3e]"
            />

            <div className="font-bold text-[#102747]">
              Expectations Index
            </div>
          </div>

          <div className="my-4 text-center">
            <span className="text-3xl font-bold text-[#b28c3e]">
              3 / 5
            </span>

            <div className="mt-1 text-xs text-slate-500">
              Core questions
            </div>
          </div>

          <BulletList
            items={[
              "Business expectations for the next six months.",
              "Employment expectations for the next six months.",
              "Household income expectations for the next six months.",
            ]}
          />
        </div>
      </div>

      <div
        dir="ltr"
        className="mt-4 flex h-9 overflow-hidden rounded-lg text-xs font-bold text-white"
      >
        <div className="flex w-[40%] items-center justify-center bg-[#176ac8]">
          40%
        </div>

        <div className="flex w-[60%] items-center justify-center bg-[#b28c3e]">
          60%
        </div>
      </div>

      <div className="mt-2 flex justify-between gap-3 text-[11px] text-slate-600">
        <span>Present situation</span>

        <span>Future expectations</span>
      </div>
    </Panel>
  );
}

/* =========================================================
   ECONOMIC RELEASE EXAMPLE
========================================================= */

function EconomicReleaseExample() {
  return (
    <Panel
      title="Example: Reading a Consumer Confidence Release"
      icon={<CalendarDays size={21} />}
      footnote="Hypothetical values used to illustrate how economic calendar figures are interpreted."
    >
      <div className="grid grid-cols-3 items-stretch gap-2.5">
        {[
          {
            label: "Previous",
            value: "96.0",
            color: "text-[#102747]",
          },
          {
            label: "Forecast",
            value: "98.0",
            color: "text-[#176ac8]",
          },
          {
            label: "Actual",
            value: "103.0",
            color: "text-emerald-700",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-white px-2 py-4 text-center sm:p-5"
          >
            <div className="text-[11px] text-slate-500 sm:text-[13px]">
              {item.label}
            </div>

            <div className={`mt-2 text-xl font-bold tabular-nums sm:text-3xl ${item.color}`}>
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3.5 text-center">
          <div className="text-[12px] font-bold text-emerald-800">
            Surprise vs. forecast
          </div>

          <div className="mt-2 text-xl">
            <NumberValue color="green">
              +5.0
            </NumberValue>
          </div>

          <div className="mt-1 text-[11px] text-emerald-700">
            Index points
          </div>
        </div>

        <div className="rounded-xl border border-blue-100 bg-[#eaf3fc] p-3.5 text-center">
          <div className="text-[12px] font-bold text-[#176ac8]">
            Change vs. previous
          </div>

          <div className="mt-2 text-xl">
            <NumberValue color="blue">
              +7.0
            </NumberValue>
          </div>

          <div className="mt-1 text-[11px] text-slate-600">
            Index points
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   HISTORICAL DECEMBER 2026 EXAMPLE
========================================================= */

function HistoricalExample() {
  const data = [
    {
      name: "Conference Board",
      previous: 102.4,
      current: 92.2,
      change: -10.2,
      positive: false,
    },
    {
      name: "University of Michigan",
      previous: 51.5,
      current: 56.4,
      change: 4.9,
      positive: true,
    },
  ];

  return (
    <Panel
      title="US Consumer Confidence and Sentiment in December 2026"
      icon={<BarChart3 size={21} />}
      footnote="Source: The Conference Board and University of Michigan, December 2026 releases. Each index has a different methodology and base period."
    >
      <div className="grid items-stretch gap-3 md:grid-cols-2">
        {data.map((item) => (
          <div
            key={item.name}
            className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3.5 sm:p-5"
          >
            <div className="flex min-h-7 items-center justify-center text-center text-sm font-bold text-[#102747] sm:text-[16px]">
              {item.name}
            </div>

            <div className="mt-5 space-y-4">
              {[
                {
                  label: "November",
                  value: item.previous,
                  color: "#94a3b8",
                },
                {
                  label: "December",
                  value: item.current,
                  color: item.positive
                    ? "#059669"
                    : "#dc3545",
                },
              ].map((bar) => (
                <div key={bar.label}>
                  <div className="mb-1.5 flex items-center justify-between text-xs text-slate-600">
                    <span>{bar.label}</span>

                    <NumberValue>
                      {bar.value.toFixed(1)}
                    </NumberValue>
                  </div>

                  <div className="h-9 overflow-hidden rounded-md bg-slate-100">
                    <div
                      className="h-full rounded-md"
                      style={{
                        width: `${(bar.value / 120) * 100}%`,
                        backgroundColor: bar.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div
              className={`mt-5 rounded-lg p-3 text-center ${
                item.positive
                  ? "bg-emerald-50"
                  : "bg-red-50"
              }`}
            >
              <div className="text-xl">
                <NumberValue
                  color={item.positive ? "green" : "red"}
                >
                  {item.change > 0 ? "+" : ""}
                  {item.change.toFixed(1)}
                </NumberValue>
              </div>

              <div className="mt-1 text-[11px] text-slate-600">
                Monthly index-point change
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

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

async function getFeaturedBroker():
  Promise<FeaturedBroker | null> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select("slug,name,name_en,logo,real_account_url")
      .eq("slug", "xs")
      .eq("publication_status", "published")
      .eq("is_full_review", true)
      .maybeSingle();

    if (error) {
      console.error(
        "[Consumer Confidence Featured Broker]",
        error.message
      );

      return null;
    }

    return data as FeaturedBroker | null;
  } catch (error) {
    console.error(
      "[Consumer Confidence Featured Broker]",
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

function FeaturedBrokerCard({
  broker,
}: {
  broker: FeaturedBroker | null;
}) {
  if (!broker) return null;

  const name =
    broker.name_en || broker.name || "XS";

  const accountUrl =
    getSafeExternalUrl(broker.real_account_url);

  return (
    <aside
      dir="ltr"
      aria-label="Featured trading broker"
      className="my-7 overflow-hidden rounded-xl border border-[#29415e] bg-gradient-to-r from-[#0b1d31] via-[#102747] to-[#174572] shadow-sm sm:my-9"
    >
      <div className="h-[2px] bg-gradient-to-r from-[#b28c3e] via-[#f6d979] to-[#e1b95c]" />

      <div className="grid grid-cols-[110px_minmax(0,1fr)] items-center gap-3 p-3 sm:grid-cols-[145px_minmax(0,1fr)_auto] sm:gap-4 sm:p-4 lg:grid-cols-[155px_minmax(0,1fr)_auto]">
        <Link
          href={LINKS.xs}
          className="flex h-[70px] min-w-0 items-center justify-center overflow-hidden rounded-lg bg-white p-2 sm:h-[82px]"
        >
          {broker.logo ? (
            <img
              src={broker.logo}
              alt={`${name} logo`}
              loading="lazy"
              decoding="async"
              className="!m-0 !block !h-full !w-full !max-w-full !rounded-none object-contain !scale-[1.4] origin-center"
            />
          ) : (
            <span className="text-base font-bold text-[#102747]">
              {name}
            </span>
          )}
        </Link>

        <div className="min-w-0 border-l border-white/10 pl-3 sm:border-l-0 sm:pl-0">
          <div className="text-[11px] font-bold leading-6 text-[#f1d78a] sm:text-[14px]">
            Discover This Trading Broker
          </div>

          <div className="mt-1 hidden text-[13px] leading-6 text-slate-200 lg:block">
            Explore trading platforms, accounts,
            costs and regulatory information
            in our broker review.
          </div>
        </div>

        <div className="col-span-2 flex min-w-0 gap-2 sm:col-span-1">
          <Link
            href={LINKS.xs}
            className="flex min-h-[40px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-white/20 bg-white/5 px-3 text-center !text-[12px] font-bold !text-white !no-underline transition hover:bg-white/10 sm:min-w-[110px] sm:!text-[13px]"
          >
            Read Review
          </Link>

          {accountUrl && (
            <a
              href={accountUrl}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="flex min-h-[40px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#e5bd59] to-[#f8db79] px-3 text-center !text-[12px] font-bold !text-[#102747] !no-underline transition hover:brightness-105 sm:min-w-[120px] sm:!text-[13px]"
            >
              Open Account

              <ArrowRight
                size={14}
                className="hidden lg:block"
              />
            </a>
          )}
        </div>
      </div>

      <div className="border-t border-white/10 px-3 py-2.5 text-center text-[10px] leading-5 text-slate-300 sm:text-[11px]">
        Broker Alarab may receive compensation through
        referral links. Leveraged trading involves the
        risk of capital loss.
      </div>
    </aside>
  );
}

/* =========================================================
   MARKET IMPACT CARDS
========================================================= */

function MarketImpactCards() {
  const markets = [
    {
      title: "US Dollar",
      symbol: "USD",
      icon: <DollarSign size={21} />,
      strong:
        "Potential support if growth and interest rate expectations rise.",
      weak:
        "Potential pressure if expectations of rate cuts increase.",
    },
    {
      title: "Gold",
      symbol: "XAU/USD",
      icon: <Coins size={21} />,
      strong:
        "Potential pressure from higher real yields and a stronger dollar.",
      weak:
        "Potential support from lower yields or defensive demand.",
    },
    {
      title: "Stock Markets",
      symbol: "Equities",
      icon: <TrendingUp size={21} />,
      strong:
        "Possible improvement in revenue and corporate earnings expectations.",
      weak:
        "Growing concerns about spending and corporate earnings growth.",
    },
    {
      title: "Government Bonds",
      symbol: "Bonds",
      icon: <Landmark size={21} />,
      strong:
        "Yields may rise as investors reassess economic and rate expectations.",
      weak:
        "Yields may decline if monetary easing becomes more likely.",
    },
    {
      title: "Crude Oil",
      symbol: "WTI / Brent",
      icon: <Activity size={21} />,
      strong:
        "Potential improvement in expectations for energy demand.",
      weak:
        "Growing concerns about demand and consumption growth.",
    },
    {
      title: "Market Volatility",
      symbol: "VIX",
      icon: <BarChart3 size={21} />,
      strong:
        "Volatility may ease if the economic outlook improves.",
      weak:
        "Volatility may increase as concerns about economic growth intensify.",
    },
  ];

  return (
    <Panel
      title="Potential Impact of Consumer Confidence Across Markets"
      icon={<Globe2 size={21} />}
      footnote="Illustrative relationships assuming other relevant factors remain broadly unchanged. Market outcomes are not guaranteed."
    >
      <div className="grid items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {markets.map((market) => (
          <div
            key={market.symbol}
            className="flex h-full min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
          >
            <div className="flex items-center gap-2.5">
              <span className="shrink-0 text-[#176ac8]">
                {market.icon}
              </span>

              <div>
                <div className="text-[14px] font-bold text-[#102747]">
                  {market.title}
                </div>

                <div className="text-[11px] text-slate-500">
                  {market.symbol}
                </div>
              </div>
            </div>

            <div className="mt-4 grid flex-1 grid-rows-2 gap-2.5">
              <div className="rounded-lg bg-emerald-50 p-3">
                <div className="text-[11px] font-bold text-emerald-700">
                  Rising confidence
                </div>

                <div className="mt-1 text-[12px] leading-6 text-slate-700">
                  {market.strong}
                </div>
              </div>

              <div className="rounded-lg bg-red-50 p-3">
                <div className="text-[11px] font-bold text-red-700">
                  Falling confidence
                </div>

                <div className="mt-1 text-[12px] leading-6 text-slate-700">
                  {market.weak}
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
   FAQ DATA
========================================================= */

const FAQS = [
  {
    question: "What is the Consumer Confidence Index?",

    answer:
      "The Consumer Confidence Index is a survey-based economic indicator that measures household perceptions of current economic conditions and expectations for future business conditions, employment and income.",
  },
  {
    question: "What does CCI mean in economics?",

    answer:
      "CCI stands for Consumer Confidence Index. In the context of US economic releases, it commonly refers to the monthly index published by The Conference Board.",
  },
  {
    question: "When is the US Consumer Confidence Index released?",

    answer:
      "The Conference Board generally publishes its Consumer Confidence Index on the last Tuesday of each month at 10:00 AM New York time. Release dates can change because of holidays or adjustments to the official schedule.",
  },
  {
    question: "What is the difference between CB Consumer Confidence and Michigan Consumer Sentiment?",

    answer:
      "The Conference Board index emphasises business conditions, employment and income expectations, while the Michigan survey focuses on personal finances, broader economic expectations and buying conditions. Their methodologies, base periods and release schedules also differ.",
  },
  {
    question: "Is high consumer confidence bullish for the US dollar?",

    answer:
      "Higher-than-expected consumer confidence may support the US dollar when it strengthens economic growth expectations or increases expected US interest rates. However, Federal Reserve policy, market positioning and other economic data can alter the response.",
  },
  {
    question: "How does consumer confidence affect gold prices?",

    answer:
      "Consumer confidence can indirectly influence gold through changes in the US dollar, real bond yields, interest rate expectations and demand for defensive assets. There is no fixed relationship that guarantees gold will rise or fall after a release.",
  },
  {
    question: "Is a Consumer Confidence Index below 100 bad?",

    answer:
      "A reading below 100 indicates that the Conference Board index is below its historical 1985 base level. It does not automatically indicate a recession, economic contraction or negative near-term market performance.",
  },
  {
    question: "Is consumer confidence a leading economic indicator?",

    answer:
      "Consumer confidence may provide early information about future household spending and economic conditions. However, it measures survey responses rather than actual behaviour, and its predictive power varies over time.",
  },
  {
    question: "What is the difference between Consumer Confidence Index and Commodity Channel Index?",

    answer:
      "Consumer Confidence Index is a survey-based economic indicator. Commodity Channel Index is a technical analysis indicator calculated from price data. Both use the abbreviation CCI, but they measure entirely different things.",
  },
  {
    question: "Can consumer confidence alone predict financial market movements?",

    answer:
      "No. Financial markets respond to expectations, economic conditions, monetary policy, positioning and other information. A confidence report should be interpreted as one component of broader economic and market analysis.",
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
   MAIN ARTICLE PAGE
========================================================= */

export default async function ConsumerConfidenceEnglishPage() {
  const featuredBroker = await getFeaturedBroker();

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
            The{" "}
            <Strong>Consumer Confidence Index (CCI)</Strong>{" "}
            measures how households view the economy,
            their financial prospects and future
            employment conditions. It provides an
            important perspective on consumer behaviour
            that is not immediately visible in
            conventional economic statistics.
          </Paragraph>

          <Paragraph>
            Consumer spending accounts for approximately
            two-thirds of US economic activity. Changes
            in household confidence can therefore
            influence expectations for economic growth,
            corporate revenues and inflation.
          </Paragraph>

          <Paragraph>
            For participants in forex, stock, commodity
            and bond markets, the most important
            information is often the difference between
            reported confidence and what investors had
            anticipated before the release.
          </Paragraph>

          <Paragraph>
            This guide explains how consumer confidence
            is measured, how the Conference Board index
            differs from the University of Michigan
            Consumer Sentiment Index, and how both
            reports may influence financial markets.
          </Paragraph>

          <IndexOverview />
        </>
      }
    >
      {/* =================================================
          WHAT IS CONSUMER CONFIDENCE?
      ================================================= */}

      <ArticleSection
        id="what-is-consumer-confidence"
        eyebrow="Economic Indicators"
        title="What Is the Consumer Confidence Index?"
      >
        <Paragraph>
          The Consumer Confidence Index is a survey-based
          measure of household optimism or pessimism
          about economic conditions.
        </Paragraph>

        <Paragraph>
          When households feel secure about employment
          and future income, they may become more
          comfortable making purchases. When uncertainty
          increases, consumers may postpone discretionary
          spending or become more cautious about taking
          on financial commitments.
        </Paragraph>

        <Paragraph>
          Unlike retail sales or personal consumption
          expenditures, consumer confidence measures
          attitudes and expectations rather than actual
          transactions. Economists often describe such
          survey-based measures as soft economic data.
        </Paragraph>

        <ConfidenceTransmission />

        <SubHeading>
          Why Consumer Confidence Matters to Financial Markets
        </SubHeading>

        <Paragraph>
          Household demand influences business revenues,
          employment decisions and investment plans.
          Investors therefore monitor changes in
          consumer confidence for potential early signs
          of strengthening or weakening economic activity.
        </Paragraph>

        <Paragraph>
          Consumer confidence is one element of{" "}
          <ArticleLink href={LINKS.fundamental}>
            fundamental analysis
          </ArticleLink>
          , alongside inflation, employment, economic
          growth and central bank policy.
        </Paragraph>

        <Note title="Confidence Is Not Actual Spending" tone="blue">
          Consumers may express pessimism about the
          economy while maintaining their expenditure
          because of stable income, savings or access
          to credit. Survey results should therefore
          be compared with observed economic activity.
        </Note>
      </ArticleSection>

      {/* =================================================
          CALCULATION
      ================================================= */}

      <ArticleSection
        id="calculation"
        eyebrow="Survey Methodology"
        title="How Is the Consumer Confidence Index Calculated?"
      >
        <Paragraph>
          The Conference Board publishes the US Consumer
          Confidence Index using responses collected
          through a monthly household survey.
        </Paragraph>

        <Paragraph>
          The headline index is calculated from five
          core questions covering present economic
          conditions and expectations for the next
          six months. Responses are converted into
          individual index values relative to a
          historical benchmark and combined into
          the headline measure.
        </Paragraph>

        <IndexComponents />

        <SubHeading>
          What Does a Consumer Confidence Reading of 100 Mean?
        </SubHeading>

        <Paragraph>
          The Conference Board index uses 1985 as
          its reference year, with a benchmark value
          of 100.
        </Paragraph>

        <Paragraph>
          An index reading above 100 indicates confidence
          above that reference level. A reading below
          100 indicates a lower level relative to the
          same benchmark.
        </Paragraph>

        <Panel
          title="Understanding Consumer Confidence Index Levels"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={[
              "Index reading",
              "Interpretation relative to base year",
            ]}
            rows={[
              [
                <NumberValue key="a" color="green">
                  120
                </NumberValue>,
                "Above the historical reference level",
              ],
              [
                <NumberValue key="b">
                  100
                </NumberValue>,
                "Equal to the historical reference level",
              ],
              [
                <NumberValue key="c" color="red">
                  80
                </NumberValue>,
                "Below the historical reference level",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          These levels do not represent the percentage
          of confident households. The 100-point
          benchmark is also not a universal boundary
          between economic expansion and recession.
        </Paragraph>

        <Paragraph>
          The monthly direction of the index, its
          longer-term trend and the relationship between
          its components provide more useful context
          than a single isolated reading.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          CONFERENCE BOARD VS MICHIGAN
      ================================================= */}

      <ArticleSection
        id="conference-board-vs-michigan"
        eyebrow="US Consumer Surveys"
        title="CB Consumer Confidence vs. Michigan Consumer Sentiment"
      >
        <Paragraph>
          Two major US consumer surveys appear regularly
          on economic calendars: the Conference Board
          Consumer Confidence Index and the University
          of Michigan Index of Consumer Sentiment.
        </Paragraph>

        <Paragraph>
          Although both describe household attitudes,
          they use different survey questions and
          calculation methodologies. Their results
          can therefore move in opposite directions
          during the same month.
        </Paragraph>

        <Panel
          title="Conference Board vs. University of Michigan"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={[
              "Characteristic",
              "Conference Board",
              "University of Michigan",
            ]}
            rows={[
              [
                "Headline measure",
                "Consumer Confidence Index",
                "Index of Consumer Sentiment",
              ],
              [
                "Base year",
                "1985",
                "1966",
              ],
              [
                "Primary focus",
                "Business, employment and income",
                "Personal finances, economic outlook and buying conditions",
              ],
              [
                "Expectations horizon",
                "Next six months",
                "Short-term and longer-term outlook",
              ],
              [
                "Release frequency",
                "Monthly",
                "Preliminary and final monthly reports",
              ],
              [
                "Additional market relevance",
                "Labour market and growth expectations",
                "Consumer inflation expectations",
              ],
              [
                "Can readings diverge?",
                "Yes",
                "Yes",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          Conference Board Consumer Confidence
        </SubHeading>

        <Paragraph>
          The Conference Board survey places considerable
          emphasis on current business and employment
          conditions, together with expectations for
          future employment and household income.
        </Paragraph>

        <SubHeading>
          University of Michigan Consumer Sentiment
        </SubHeading>

        <Paragraph>
          The Michigan survey focuses on personal
          financial conditions, household views of the
          broader economy and perceptions of whether
          conditions are favourable for purchasing
          major household goods.
        </Paragraph>

        <Paragraph>
          The survey also publishes separate measures
          of short-term and longer-term inflation
          expectations. These may attract attention
          when investors are assessing whether
          inflation expectations remain stable.
        </Paragraph>

        <Note title="Why the Two Reports Can Disagree" tone="blue">
          Consumers may become more optimistic about
          purchasing conditions while becoming more
          concerned about future employment. Because
          the surveys weight different aspects of
          household attitudes, they do not always
          produce the same directional signal.
        </Note>
      </ArticleSection>

      {/* =================================================
          RELEASE SCHEDULE
      ================================================= */}

      <ArticleSection
        id="release-schedule"
        eyebrow="Economic Calendar"
        title="When Is Consumer Confidence Data Released?"
      >
        <Paragraph>
          The Conference Board generally publishes
          its monthly Consumer Confidence Index
          on the last Tuesday of the month at
          10:00 AM New York time.
        </Paragraph>

        <Paragraph>
          The University of Michigan typically publishes
          a preliminary consumer sentiment report around
          the middle of the month and a final reading
          towards the end of the month.
        </Paragraph>

        <Panel
          title="US Consumer Confidence Release Times"
          icon={<CalendarDays size={21} />}
          footnote="Time conversions assume the usual Conference Board release at 10:00 AM New York time. Release dates can change during holidays."
        >
          <DataTable
            headers={[
              "Location",
              "US Daylight Saving Time",
              "US Standard Time",
            ]}
            rows={[
              [
                "New York",
                "10:00 AM",
                "10:00 AM",
              ],
              [
                "Coordinated Universal Time",
                "14:00 UTC",
                "15:00 UTC",
              ],
              [
                "Dubai",
                "6:00 PM",
                "7:00 PM",
              ],
              [
                "Riyadh",
                "5:00 PM",
                "6:00 PM",
              ],
              [
                "Singapore",
                "10:00 PM",
                "11:00 PM",
              ],
              [
                "Kuala Lumpur",
                "10:00 PM",
                "11:00 PM",
              ],
              [
                "Bangkok / Jakarta",
                "9:00 PM",
                "10:00 PM",
              ],
            ]}
          />
        </Panel>

        <div className="my-5 rounded-xl border border-blue-100 bg-[#edf5fc] p-4 sm:p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#176ac8]">
                <CalendarDays size={22} />
              </span>

              <div>
                <div className="text-sm font-bold text-[#102747] sm:text-[16px]">
                  Track Upcoming Economic Releases
                </div>

                <div className="mt-1 text-[12px] leading-6 text-slate-600 sm:text-[13px]">
                  Monitor release times, forecasts,
                  actual figures and previous readings.
                </div>
              </div>
            </div>

            <Link
              href={LINKS.calendar}
              className="flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-4 py-3 !text-[13px] font-bold !text-white !no-underline"
            >
              Economic Calendar

              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </ArticleSection>

      {/* =================================================
          READING THE INDEX
      ================================================= */}

      <ArticleSection
        id="reading-the-index"
        eyebrow="Interpreting Economic Data"
        title="How to Read Consumer Confidence Data in Trading"
      >
        <Paragraph>
          A consumer confidence release is not simply
          classified as positive when the index rises
          or negative when it falls. Financial markets
          are forward-looking and frequently incorporate
          expected economic developments before official
          figures are announced.
        </Paragraph>

        <InformationCards
          items={[
            {
              icon: <CalendarDays size={19} />,
              title: "Previous",
              description:
                "The previously reported index value, which may be revised when new data is released.",
            },
            {
              icon: <Target size={19} />,
              title: "Forecast",
              description:
                "The consensus estimate available before the announcement.",
            },
            {
              icon: <Activity size={19} />,
              title: "Actual",
              description:
                "The newly published result from the reporting institution.",
            },
          ]}
        />

        <EconomicReleaseExample />

        <Paragraph>
          In this example, consumer confidence increases
          from 96 to 103, compared with a forecast
          of 98.
        </Paragraph>

        <Paragraph>
          The release produces a positive economic
          surprise of five index points, which is
          different from the seven-point increase
          relative to the previous reading.
        </Paragraph>

        <SubHeading>
          Can Falling Consumer Confidence Be Better Than Expected?
        </SubHeading>

        <Paragraph>
          Yes. If the previous index stood at 105,
          economists expected 95 and the actual result
          was 100, household confidence would have
          declined while still outperforming the market
          consensus.
        </Paragraph>

        <Panel
          title="Consumer Confidence Surprise Scenarios"
          icon={<BarChart3 size={21} />}
        >
          <DataTable
            headers={[
              "Scenario",
              "Previous",
              "Forecast",
              "Actual",
              "Surprise",
            ]}
            rows={[
              [
                "Rise above forecast",
                "96",
                "98",
                "103",
                <NumberValue key="p" color="green">+5</NumberValue>,
              ],
              [
                "Rise below forecast",
                "96",
                "105",
                "100",
                <NumberValue key="p" color="red">-5</NumberValue>,
              ],
              [
                "Decline better than forecast",
                "105",
                "95",
                "100",
                <NumberValue key="p" color="green">+5</NumberValue>,
              ],
              [
                "Decline worse than forecast",
                "105",
                "100",
                "94",
                <NumberValue key="p" color="red">-6</NumberValue>,
              ],
              [
                "In line with expectations",
                "96",
                "100",
                "100",
                "0",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          The economic surprise is an important starting
          point, but the market response also depends
          on what the result implies for growth,
          inflation and future monetary policy.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          HISTORICAL EXAMPLE
      ================================================= */}

      <ArticleSection
        id="historical-example"
        eyebrow="Economic Case Study"
        title="December 2026: When US Consumer Confidence and Sentiment Diverged"
      >
        <Paragraph>
          The December 2026 releases offer a useful
          example of why consumer confidence and consumer
          sentiment should not be treated as identical
          measures.
        </Paragraph>

        <Paragraph>
          The Conference Board reported a decline
          from 102.4 in November to 92.2 in December,
          according to its December 22, 2026 release.
        </Paragraph>

        <Paragraph>
          Meanwhile, the University of Michigan's
          final December sentiment reading rose
          from 51.5 to 56.4.
        </Paragraph>

        <HistoricalExample />

        <Panel
          title="December 2026 Headline and Component Readings"
          icon={<Activity size={21} />}
          footnote="Figures reflect the readings published in each institution's December 2026 report."
        >
          <DataTable
            headers={[
              "Survey",
              "Current conditions",
              "Expectations",
              "Headline index",
            ]}
            rows={[
              [
                "Conference Board",
                "119.9",
                "73.8",
                "92.2",
              ],
              [
                "University of Michigan",
                "52.9",
                "58.7",
                "56.4",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          What Does This Divergence Tell Us?
        </SubHeading>

        <Paragraph>
          The Conference Board recorded a deterioration
          in confidence during a month in which the
          Michigan survey showed improving sentiment.
          This illustrates how different survey frameworks
          can provide distinct perspectives on the
          same economy.
        </Paragraph>

        <Paragraph>
          It would be incorrect to conclude that
          a headline reading of 92.2 represents
          stronger absolute confidence than a reading
          of 56.4, because the two series use different
          calculation methods and historical benchmarks.
        </Paragraph>

        <Note title="Scope of This Case Study" tone="blue">
          The comparison illustrates differences between
          the two consumer surveys. It does not establish
          that their December releases caused any
          particular movement in asset prices.
        </Note>
      </ArticleSection>

      {/* =================================================
          USD IMPACT
      ================================================= */}

      <ArticleSection
        id="impact-on-dollar"
        eyebrow="Forex Markets"
        title="How Does Consumer Confidence Affect the US Dollar?"
      >
        <Paragraph>
          Consumer confidence can influence the US
          dollar by changing investor expectations
          for household spending, economic growth
          and future Federal Reserve policy.
        </Paragraph>

        <Paragraph>
          Stronger-than-expected confidence may reduce
          expectations of an economic slowdown. If that
          leads investors to anticipate higher interest
          rates or a delay in monetary easing, the
          dollar may receive support.
        </Paragraph>

        <Panel
          title="Consumer Confidence and US Dollar Transmission"
          icon={<DollarSign size={21} />}
        >
          <div className="grid items-stretch gap-3 md:grid-cols-2">
            <div className="flex h-full flex-col rounded-xl border border-emerald-100 bg-white p-4">
              <div className="flex items-center gap-2 font-bold text-emerald-700">
                <TrendingUp size={19} />

                Stronger-than-expected data
              </div>

              <BulletList
                items={[
                  "Improving economic growth expectations.",
                  "Potentially reduced expectations of rate cuts.",
                  "Possible increase in demand for dollar-denominated assets.",
                  "Potential support for the US dollar.",
                ]}
              />
            </div>

            <div className="flex h-full flex-col rounded-xl border border-red-100 bg-white p-4">
              <div className="flex items-center gap-2 font-bold text-red-700">
                <TrendingDown size={19} />

                Weaker-than-expected data
              </div>

              <BulletList
                items={[
                  "Concerns about weaker household demand.",
                  "Potentially greater expectations of monetary easing.",
                  "Possible decline in bond yields.",
                  "Potential pressure on the US dollar.",
                ]}
              />
            </div>
          </div>
        </Panel>

        <Paragraph>
          These relationships are conditional. Weak US
          consumer confidence can sometimes trigger
          global risk aversion and increase demand
          for dollar liquidity, supporting the currency
          despite a deteriorating domestic outlook.
        </Paragraph>

        <Paragraph>
          The{" "}
          <ArticleLink href={LINKS.dollarIndex}>
            US Dollar Index (DXY)
          </ArticleLink>{" "}
          provides one way to monitor the broader
          currency response.
        </Paragraph>

        <Paragraph>
          Individual currency pairs also respond to
          relative economic conditions. This is
          particularly relevant when analysing{" "}
          <ArticleLink href={LINKS.eurusd}>
            EUR/USD
          </ArticleLink>{" "}
          and the policy differences considered in
          our{" "}
          <ArticleLink href={LINKS.eurusdForecast}>
            EUR/USD outlook
          </ArticleLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          GOLD IMPACT
      ================================================= */}

      <ArticleSection
        id="impact-on-gold"
        eyebrow="Precious Metals"
        title="How Does Consumer Confidence Affect Gold Prices?"
      >
        <Paragraph>
          Consumer confidence affects gold primarily
          through changes in the US dollar, real
          interest rates and investor demand for
          defensive assets.
        </Paragraph>

        <Paragraph>
          Strong consumer confidence may increase
          expectations that interest rates will remain
          elevated. If real bond yields and the dollar
          rise, gold can face pressure because it does
          not provide a regular interest payment.
        </Paragraph>

        <Paragraph>
          Weak confidence may support gold when it
          leads to lower real yields, expectations
          of monetary easing or demand for safe-haven
          assets.
        </Paragraph>

        <Panel
          title="Three Channels Through Which Consumer Confidence Affects Gold"
          icon={<Coins size={21} />}
        >
          <InformationCards
            items={[
              {
                icon: <DollarSign size={19} />,
                title: "US dollar strength",
                description:
                  "A stronger dollar can make gold more expensive for buyers using other currencies.",
              },
              {
                icon: <Landmark size={19} />,
                title: "Real interest rates",
                description:
                  "Higher inflation-adjusted yields may increase the opportunity cost of holding gold.",
              },
              {
                icon: <ShieldCheck size={19} />,
                title: "Defensive demand",
                description:
                  "Growing economic uncertainty may increase interest in gold as a diversifying asset.",
              },
            ]}
          />
        </Panel>

        <Paragraph>
          These channels do not always reinforce one
          another. During periods of financial stress,
          demand for gold and the US dollar may
          increase simultaneously.
        </Paragraph>

        <Paragraph>
          Explore these relationships further in our
          analysis of the{" "}
          <ArticleLink href={LINKS.goldDollar}>
            relationship between gold and the US dollar
          </ArticleLink>
          ,{" "}
          <ArticleLink href={LINKS.goldFed}>
            Federal Reserve decisions and gold prices
          </ArticleLink>{" "}
          and our{" "}
          <ArticleLink href={LINKS.goldForecast}>
            gold price forecast for 2027
          </ArticleLink>
          .
        </Paragraph>

        <FeaturedBrokerCard broker={featuredBroker} />
      </ArticleSection>

      {/* =================================================
          STOCKS AND BONDS
      ================================================= */}

      <ArticleSection
        id="impact-on-stocks-bonds"
        eyebrow="Equities and Fixed Income"
        title="Consumer Confidence and the Stock and Bond Markets"
      >
        <SubHeading>
          Impact on Stock Markets
        </SubHeading>

        <Paragraph>
          Consumer spending is an important source
          of revenue for retailers, car manufacturers,
          travel businesses and companies selling
          discretionary goods and services.
        </Paragraph>

        <Paragraph>
          Improving confidence may support expectations
          for future corporate earnings. However, stronger
          demand can also increase inflation concerns
          and interest rate expectations, placing
          pressure on some stock valuations.
        </Paragraph>

        <Panel
          title="How Different Stock Market Sectors May Respond"
          icon={<TrendingUp size={21} />}
        >
          <DataTable
            headers={[
              "Sector",
              "Potential sensitivity",
              "Primary transmission channel",
            ]}
            rows={[
              [
                "Retail",
                "High",
                "Household spending and sales",
              ],
              [
                "Automotive",
                "High",
                "Durable goods demand and financing costs",
              ],
              [
                "Travel and leisure",
                "Relatively high",
                "Discretionary expenditure",
              ],
              [
                "Technology",
                "Variable",
                "Earnings growth and discount rates",
              ],
              [
                "Consumer staples",
                "Relatively lower",
                "Demand for essential goods",
              ],
              [
                "Financial services",
                "Variable",
                "Credit demand and interest rates",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          Sector composition helps explain why major
          equity indices do not always react in the
          same way. Compare the{" "}
          <ArticleLink href={LINKS.sp500}>
            S&amp;P 500 index
          </ArticleLink>{" "}
          with the more technology-focused{" "}
          <ArticleLink href={LINKS.nasdaq}>
            Nasdaq 100
          </ArticleLink>
          .
        </Paragraph>

        <SubHeading>
          Impact on Government Bond Yields
        </SubHeading>

        <Paragraph>
          Positive confidence surprises may raise
          expectations for economic growth and future
          policy rates, potentially increasing Treasury
          yields and reducing the prices of existing
          fixed-rate bonds.
        </Paragraph>

        <Paragraph>
          Weak data may have the opposite effect if
          investors expect monetary easing or increase
          demand for government debt as a defensive
          asset.
        </Paragraph>

        <Note title="Bond Prices and Yields Move in Opposite Directions" tone="blue">
          For a conventional fixed-rate bond, rising
          market yields generally reduce its price,
          while declining yields generally increase
          its price, assuming other relevant factors
          remain unchanged.
        </Note>
      </ArticleSection>

      {/* =================================================
          OIL IMPACT
      ================================================= */}

      <ArticleSection
        id="impact-on-oil"
        eyebrow="Energy Markets"
        title="Can Consumer Confidence Influence Oil Prices?"
      >
        <Paragraph>
          Higher confidence can improve expectations
          for travel, transportation, fuel consumption
          and economic activity. These developments
          may support expectations for future oil demand.
        </Paragraph>

        <Paragraph>
          Nevertheless, crude oil prices are also
          heavily influenced by global supply, inventories,
          production decisions and geopolitical events.
          US household confidence alone does not
          determine the global oil market balance.
        </Paragraph>

        <Paragraph>
          Currency movements may further complicate
          the relationship. A stronger dollar can
          raise the local-currency cost of oil for
          some international buyers. See our guide to
          the{" "}
          <ArticleLink href={LINKS.oilDollar}>
            relationship between oil prices and the US dollar
          </ArticleLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          INFLATION AND INTEREST RATES
      ================================================= */}

      <ArticleSection
        id="inflation-interest-rates"
        eyebrow="Monetary Policy"
        title="Consumer Confidence, Inflation and Interest Rates"
      >
        <Paragraph>
          Consumer confidence interacts with inflation
          and monetary policy through several channels.
          Rising prices can weaken purchasing power,
          while higher borrowing costs may make housing,
          vehicles and other major purchases less
          affordable.
        </Paragraph>

        <Paragraph>
          Conversely, strong household demand may
          contribute to persistent price pressures
          when the supply of goods and services
          cannot expand at a comparable pace.
        </Paragraph>

        <Panel
          title="Consumer Confidence and Inflation Scenarios"
          icon={<Landmark size={21} />}
        >
          <DataTable
            headers={[
              "Confidence",
              "Inflation",
              "Potential economic implication",
            ]}
            rows={[
              [
                "High",
                "Low or stable",
                "Demand-supported growth with relatively stable prices",
              ],
              [
                "High",
                "High",
                "Strong demand may complicate monetary easing",
              ],
              [
                "Low",
                "Low",
                "Potential demand weakness and monetary easing",
              ],
              [
                "Low",
                "High",
                "Pressure on real purchasing power and stagflation risks",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          Does the Federal Reserve Use Consumer Confidence Data?
        </SubHeading>

        <Paragraph>
          Consumer surveys can contribute to assessments
          of economic conditions, particularly when
          they offer information about household demand
          and inflation expectations.
        </Paragraph>

        <Paragraph>
          Federal Reserve decisions, however, are not
          determined by one confidence index. Policymakers
          also examine employment, observed inflation,
          economic output, financial conditions and
          other relevant information.
        </Paragraph>

        <Paragraph>
          Monitor current US monetary policy through
          our{" "}
          <ArticleLink href={LINKS.interestRates}>
            Federal Reserve interest rate page
          </ArticleLink>
          . Our reports on{" "}
          <ArticleLink href={LINKS.goldInflation}>
            US inflation and gold
          </ArticleLink>{" "}
          and the{" "}
          <ArticleLink href={LINKS.goldJobs}>
            US employment report
          </ArticleLink>{" "}
          explain additional channels affecting
          financial markets.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          RECESSION
      ================================================= */}

      <ArticleSection
        id="recession"
        eyebrow="Economic Cycles"
        title="Can Consumer Confidence Predict a Recession?"
      >
        <Paragraph>
          A prolonged deterioration in consumer
          confidence can indicate rising concerns
          about employment, income and future economic
          activity.
        </Paragraph>

        <Paragraph>
          The Expectations Index is particularly
          relevant because it captures household
          views of future conditions rather than
          focusing exclusively on their current
          circumstances.
        </Paragraph>

        <Paragraph>
          However, low confidence does not prove that
          a recession is imminent. Households may
          continue spending despite widespread economic
          dissatisfaction, particularly when employment
          and income remain supportive.
        </Paragraph>

        <Panel
          title="Additional Indicators for Assessing Recession Risk"
          icon={<AlertTriangle size={21} />}
        >
          <InformationCards
            items={[
              {
                icon: <Users size={19} />,
                title: "Labour market",
                description:
                  "Employment growth, unemployment and jobless claims.",
              },
              {
                icon: <ShoppingCart size={19} />,
                title: "Actual consumer spending",
                description:
                  "Retail sales and personal consumption expenditures.",
              },
              {
                icon: <BarChart3 size={19} />,
                title: "Economic output",
                description:
                  "Real GDP, industrial production and investment activity.",
              },
              {
                icon: <Wallet size={19} />,
                title: "Household finances",
                description:
                  "Real income, savings, debt and financial obligations.",
              },
              {
                icon: <Landmark size={19} />,
                title: "Credit conditions",
                description:
                  "Borrowing costs and the availability of household credit.",
              },
              {
                icon: <Activity size={19} />,
                title: "Financial market volatility",
                description:
                  "Changing expectations of financial market uncertainty.",
              },
            ]}
          />
        </Panel>

        <Paragraph>
          Economic concerns may coincide with an
          increase in the{" "}
          <ArticleLink href={LINKS.vix}>
            VIX volatility index
          </ArticleLink>
          . However, VIX measures expected equity
          market volatility derived from S&amp;P 500
          index options rather than household
          confidence in the economy.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          MARKET SCENARIOS
      ================================================= */}

      <ArticleSection
        id="market-scenarios"
        eyebrow="Cross-Market Analysis"
        title="Understanding Financial Market Reactions to Consumer Confidence"
      >
        <MarketImpactCards />

        <SubHeading>
          Why Can Stocks Fall After Strong Consumer Confidence Data?
        </SubHeading>

        <Paragraph>
          Investors may interpret strong economic
          data as evidence that the Federal Reserve
          has less reason to reduce interest rates.
          Higher expected discount rates can lower
          equity valuations despite an improvement
          in the economic outlook.
        </Paragraph>

        <SubHeading>
          Why Can the Dollar Rise After Weak Confidence Data?
        </SubHeading>

        <Paragraph>
          A disappointing release can increase global
          financial uncertainty. In some circumstances,
          investors seek dollar liquidity and defensive
          assets, supporting the US currency even
          when domestic growth expectations weaken.
        </Paragraph>

        <SubHeading>
          Why Do Markets Sometimes Ignore the Release?
        </SubHeading>

        <Paragraph>
          Data close to consensus may contain limited
          new information. Other simultaneous releases,
          central bank announcements or unexpected
          developments may also dominate price action.
        </Paragraph>

        <Panel
          title="Consumer Confidence and Potential Market Reaction Scenarios"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={[
              "Economic scenario",
              "US dollar",
              "Gold",
              "Stocks",
            ]}
            rows={[
              [
                "Strong confidence and higher rate expectations",
                "Potential support",
                "Potential pressure",
                "Mixed response",
              ],
              [
                "Weak confidence and expected rate cuts",
                "Potential pressure",
                "Potential support",
                "Mixed response",
              ],
              [
                "Weak confidence and recession concerns",
                "Possible defensive demand",
                "Possible defensive demand",
                "Potential pressure",
              ],
              [
                "Strong confidence and stable inflation",
                "Variable",
                "Variable",
                "Potential earnings support",
              ],
              [
                "Results in line with expectations",
                "Potentially limited impact",
                "Potentially limited impact",
                "Potentially limited impact",
              ],
            ]}
          />
        </Panel>
      </ArticleSection>

      {/* =================================================
          OTHER ECONOMIC INDICATORS
      ================================================= */}

      <ArticleSection
        id="other-economic-indicators"
        eyebrow="Comparing Economic Indicators"
        title="Consumer Confidence vs. Other Economic Indicators"
      >
        <Paragraph>
          Consumer confidence is most informative
          when interpreted alongside indicators that
          describe actual economic activity.
        </Paragraph>

        <Panel
          title="Consumer Confidence Compared with Major Economic Indicators"
          icon={<BarChart3 size={21} />}
        >
          <DataTable
            headers={[
              "Indicator",
              "What it measures",
              "Data type",
            ]}
            rows={[
              [
                "Consumer Confidence",
                "Household assessments and expectations",
                "Consumer survey",
              ],
              [
                "Retail Sales",
                "Retail spending",
                "Estimated economic activity",
              ],
              [
                "PCE",
                "Personal consumption expenditures",
                "Household spending",
              ],
              [
                "CPI",
                "Changes in consumer prices",
                "Price data",
              ],
              [
                "GDP",
                "Total economic output",
                "Aggregate economic activity",
              ],
              [
                "Nonfarm Payrolls",
                "Changes in nonfarm employment",
                "Labour market data",
              ],
              [
                "PMI",
                "Business operating conditions",
                "Business survey",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          Comparing consumer confidence with retail
          sales or real personal consumption expenditures
          can help identify whether changes in household
          sentiment are translating into changes in
          economic behaviour.
        </Paragraph>

        <Note title="CCI Has Two Different Meanings in Trading" tone="blue">
          Consumer Confidence Index is an economic
          survey measure. Commodity Channel Index
          is a price-based technical indicator.
          Although both are abbreviated CCI, their
          calculations and applications are entirely
          different.
        </Note>
      </ArticleSection>

      {/* =================================================
          COMMON MISTAKES
      ================================================= */}

      <ArticleSection
        id="common-mistakes"
        eyebrow="Economic Analysis Mistakes"
        title="Common Mistakes When Interpreting Consumer Confidence"
      >
        <Panel
          title="Six Consumer Confidence Interpretation Mistakes"
          icon={<AlertTriangle size={21} />}
        >
          <InformationCards
            items={[
              {
                icon: <AlertTriangle size={18} />,
                title: "Ignoring consensus forecasts",
                description:
                  "An increase relative to the previous month may still disappoint market expectations.",
              },
              {
                icon: <AlertTriangle size={18} />,
                title: "Treating 100 as a recession threshold",
                description:
                  "The base-year benchmark is not a fixed boundary between economic growth and contraction.",
              },
              {
                icon: <AlertTriangle size={18} />,
                title: "Confusing different surveys",
                description:
                  "The Conference Board and Michigan indices cannot be compared directly by headline levels.",
              },
              {
                icon: <AlertTriangle size={18} />,
                title: "Ignoring actual spending",
                description:
                  "Changes in household attitudes do not always produce equivalent changes in consumption.",
              },
              {
                icon: <AlertTriangle size={18} />,
                title: "Assuming a fixed price reaction",
                description:
                  "Strong consumer confidence does not guarantee a stronger dollar or lower gold prices.",
              },
              {
                icon: <AlertTriangle size={18} />,
                title: "Underestimating execution risks",
                description:
                  "Price volatility, wider spreads and slippage can affect execution around economic releases.",
              },
            ]}
          />
        </Panel>

        <Paragraph>
          Economic announcements can create rapidly
          changing market conditions. Understanding{" "}
          <ArticleLink href={LINKS.spread}>
            fixed and variable spreads
          </ArticleLink>
          ,{" "}
          <ArticleLink href={LINKS.slippage}>
            forex slippage
          </ArticleLink>{" "}
          and{" "}
          <ArticleLink href={LINKS.risk}>
            risk and money management
          </ArticleLink>{" "}
          provides important context when evaluating
          these periods.
        </Paragraph>

        <Paragraph>
          Combining broader economic analysis with{" "}
          <ArticleLink href={LINKS.technical}>
            technical analysis
          </ArticleLink>{" "}
          can also help distinguish short-term
          announcement-related movements from the
          underlying market trend.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          CONCLUSION
      ================================================= */}

      <ArticleSection
        id="conclusion"
        eyebrow="Key Takeaways"
        title="Understanding the Role of Consumer Confidence in Financial Markets"
      >
        <Paragraph>
          The Consumer Confidence Index provides
          a valuable perspective on how households
          assess economic conditions and their future
          financial prospects.
        </Paragraph>

        <BulletList
          items={[
            "Consumer confidence measures attitudes and expectations rather than actual household spending.",
            "Conference Board and Michigan sentiment reports use different survey methodologies.",
            "Actual results should be compared with consensus expectations and previous readings.",
            "Market effects often operate through growth, monetary policy, bond yields and currency movements.",
            "There is no universal relationship between consumer confidence and the direction of financial assets.",
          ]}
        />

        <Paragraph>
          Its value lies in helping investors understand
          how expectations about the economy are
          changing, rather than providing a standalone
          signal for future market movements.
        </Paragraph>

        <Paragraph>
          Track upcoming releases using our{" "}
          <ArticleLink href={LINKS.calendar}>
            economic calendar
          </ArticleLink>
          , and explore further economic reports in the{" "}
          <ArticleLink href={CATEGORY_HREF}>
            Markets &amp; Economy section
          </ArticleLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          FAQ
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Consumer Confidence Index FAQs"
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

        <div className="my-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-[#102747]">
            <BookOpen
              size={17}
              className="shrink-0 text-[#176ac8]"
            />

            Official Sources and References
          </div>

          <div className="space-y-2">
            {SOURCES.map((source) => (
              <a
                key={source.url}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2.5 !text-[12px] font-medium !text-[#176ac8] !no-underline hover:border-blue-300 sm:!text-[13px]"
              >
                <span>{source.title}</span>

                <ExternalLink
                  size={13}
                  className="shrink-0"
                />
              </a>
            ))}
          </div>
        </div>

        <Note title="Trading Risk Disclosure" tone="amber">
          This article provides general educational
          and analytical information about economic
          indicators and financial markets. It is not
          a personal recommendation to buy or sell
          any financial instrument.

          Hypothetical examples and potential market
          scenarios do not represent guaranteed
          outcomes.

          Forex, CFDs and other leveraged financial
          instruments involve significant risk and
          may result in the loss of part or all
          of invested capital.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}