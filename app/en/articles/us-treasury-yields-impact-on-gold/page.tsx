import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  ArrowDown,
  TrendingUp,
  TrendingDown,
  ArrowLeftRight,
  BarChart3,
  Landmark,
  Coins,
  CircleDollarSign,
  CalendarDays,
  Clock3,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  ChartNoAxesCombined,
  Layers3,
  Scale,
  Info,
  Star,
  Globe2,
  Target,
  Calculator,
  Activity,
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
   US TREASURY YIELDS AND GOLD PRICES
   ENGLISH ARTICLE
========================================================= */

export const revalidate = 3600;

const SLUG = "us-treasury-yields-impact-on-gold";

const HERO_IMAGE =
  "/articles/us-treasury-yields-impact-on-gold.webp";

const CATEGORY = "Markets & Economy";

const CATEGORY_HREF =
  "/en/articles/category/financial-markets-economy";

const ARTICLE = {
  title:
    "How US Treasury Yields Affect Gold Prices",

  seoTitle:
    "How US Treasury Yields Affect Gold",

  shortTitle:
    "Treasury Yields and Gold",

  titleMain:
    "How US Treasury Yields",

  titleHighlight:
    "Affect Gold Prices",

  description:
    "Discover how US Treasury yields affect gold prices, the role of real yields, inflation and the US dollar, with historical analysis, market data and practical economic scenarios.",

  subcategory: CATEGORY,

  articleType:
    "Economic Research & Market Analysis",

  breadcrumb:
    "Treasury Yields and Gold",

  author:
    "Broker Alarab Editorial Team",

  published:
    "2026-12-15",

  modified:
    "2026-12-15",

  heroAlt:
    "Relationship between US Treasury yields, real interest rates, gold prices and the US dollar",

  heroCaption:
    "Real US Treasury yields are an important measure of the opportunity cost of holding gold, alongside inflation, the US dollar and investment demand.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers: "/en/brokers",

  compare: "/en/compare",

  compareAccounts: "/en/compare-accounts",

  licenses: "/en/licenses",

  bestGoldBrokers:
    "/en/best-brokers/gold",

  economicCalendar:
    "/en/tools/economic-calendar",

  interestRates:
    "/en/interest-rates",

  fedRate:
    "/en/interest-rates/fed",

  goldDollar:
    "/en/articles/gold-us-dollar-relationship",

  inflationGold:
    "/en/articles/us-inflation-impact-on-gold",

  fedGold:
    "/en/articles/gold-reaction-fed-decisions",

  goldForecast:
    "/en/articles/gold-price-forecast-2027",

  goldBeginners:
    "/en/articles/gold-trading-for-beginners",

  goldTradingTimes:
    "/en/articles/best-time-to-trade-gold",

  goldPhysical:
    "/en/articles/gold-trading-vs-physical-gold",

  leverageRisk:
    "/en/articles/high-leverage-trading-risks",

  riskCalculator:
    "/en/tools/risk-calculator",
};

/* =========================================================
   EXTERNAL RESEARCH SOURCES
========================================================= */

const SOURCES = [
  {
    name:
      "Federal Reserve Bank of St. Louis — FRED",

    description:
      "Daily nominal and inflation-indexed 10-year US Treasury yields, published through the Federal Reserve H.15 statistical release.",

    url:
      "https://fred.stlouisfed.org/graph/?graph_id=1394748",

    label:
      "Federal Reserve Economic Data",
  },
  {
    name:
      "World Gold Council",

    description:
      "Research published on June 24, 2025, examining US fiscal concerns, real yields and the changing drivers of gold demand.",

    url:
      "https://www.gold.org/goldhub/gold-focus/2025/06/you-asked-we-answered-are-fiscal-concerns-driving-gold",

    label:
      "Gold Market Research",
  },
];

/* =========================================================
   SELECTED COMMERCIAL BROKERS
========================================================= */

const SELECTED_BROKERS = [
  {
    name: "IC Markets",

    aliases: [
      "ic-markets",
      "icmarkets",
      "ic-markets-global",
    ],
  },
  {
    name: "Equiti",

    aliases: [
      "equiti",
      "equiti-group",
      "equitigroup",
    ],
  },
  {
    name: "XS",

    aliases: [
      "xs",
      "xs-com",
      "xscom",
    ],
  },
];

/* =========================================================
   BROKER TYPES
========================================================= */

type BrokerData = {
  id: number;
  name: string | null;
  name_en: string | null;
  slug: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

type PreparedBroker = BrokerData & {
  displayName: string;
};

/* =========================================================
   DATA HELPERS
========================================================= */

function normalizeName(
  value: string | null | undefined
) {
  return (value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function formatRating(
  value: number | string | null
) {
  if (
    value === null ||
    String(value).trim() === "" ||
    !Number.isFinite(Number(value))
  ) {
    return "—";
  }

  return Number(value).toFixed(2);
}

function hasValidReferral(
  broker: PreparedBroker
) {
  if (
    !broker.slug ||
    !broker.real_account_url?.trim()
  ) {
    return false;
  }

  try {
    const url = new URL(
      broker.real_account_url
    );

    return (
      url.protocol === "https:" ||
      url.protocol === "http:"
    );
  } catch {
    return false;
  }
}

function formatPercent(value: number) {
  return `${value.toFixed(2)}%`;
}

/* =========================================================
   FETCH SELECTED BROKERS
========================================================= */

async function getSelectedBrokers():
  Promise<PreparedBroker[]> {
  try {
    const supabase = await createClient();

    const result = await supabase
      .from("brokers")
      .select(`
        id,
        name,
        name_en,
        slug,
        logo,
        rating,
        real_account_url
      `);

    if (result.error) {
      console.error(
        "Treasury yields article EN: broker query failed",
        result.error.message
      );

      return [];
    }

    const brokers =
      (result.data || []) as BrokerData[];

    return SELECTED_BROKERS.map((item) => {
      const broker = brokers.find((broker) => {
        const slug =
          normalizeName(broker.slug);

        const nameEn =
          normalizeName(broker.name_en);

        const name =
          normalizeName(broker.name);

        return (
          Boolean(broker.slug) &&
          (
            item.aliases.some(
              (alias) =>
                normalizeName(alias) === slug
            ) ||
            nameEn === normalizeName(item.name) ||
            name === normalizeName(item.name)
          )
        );
      });

      if (!broker) {
        return null;
      }

      return {
        ...broker,

        displayName: item.name,
      };
    }).filter(
      (broker): broker is PreparedBroker =>
        broker !== null
    );
  } catch (error) {
    console.error(
      "Treasury yields article EN: broker data error",
      error
    );

    return [];
  }
}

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
    "Gold Prices",
    "US Treasury Yields",
    "Real Yields",
    "US Dollar",
    "Federal Reserve",
    "US Inflation",
    "Treasury Bonds",
    "Fundamental Analysis",
  ],

  keywords: [
    "how US Treasury yields affect gold prices",
    "Treasury yields and gold",
    "gold and bond yield relationship",
    "real yields and gold prices",
    "rising bond yields and gold",
    "falling Treasury yields and gold",
    "US 10 year Treasury yield and gold",
    "US 2 year Treasury yield",
    "US 30 year Treasury yield",
    "why gold falls when bond yields rise",
    "why gold rises despite higher yields",
    "gold and real interest rates",
    "nominal yields vs real yields",
    "gold DXY and Treasury yields",
    "US dollar and gold price relationship",
    "Federal Reserve policy and gold",
    "inflation expectations and gold",
    "TIPS yields and gold",
    "Treasury inflation protected securities",
    "breakeven inflation and gold",
    "opportunity cost of holding gold",
    "US debt concerns and gold prices",
    "gold fundamental analysis",
    "how to monitor Treasury yields",
    "US10Y and XAUUSD",
    "DGS10",
    "DFII10",
    "T10YIE",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Gold",
    },
    {
      "@type": "Thing",
      name: "United States Treasury Securities",
    },
    {
      "@type": "Thing",
      name: "Real Interest Rates",
    },
    {
      "@type": "Thing",
      name: "US Dollar",
    },
    {
      "@type": "Thing",
      name: "Inflation",
    },
    {
      "@type": "Thing",
      name: "Monetary Policy",
    },
    {
      "@type": "Thing",
      name: "Opportunity Cost",
    },
  ],
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS — 14 SECTIONS
========================================================= */

const contents = [
  {
    id: "what-are-treasury-yields",
    label: "What Are US Treasury Yields?",
  },
  {
    id: "why-yields-affect-gold",
    label: "Why Do Treasury Yields Affect Gold?",
  },
  {
    id: "nominal-vs-real-yields",
    label: "Nominal Yields vs Real Yields",
  },
  {
    id: "treasury-maturities",
    label: "2-Year, 10-Year and 30-Year Yields",
  },
  {
    id: "gold-dollar-yields",
    label: "Gold, the US Dollar and Treasury Yields",
  },
  {
    id: "rising-falling-yields",
    label: "Impact of Rising and Falling Yields",
  },
  {
    id: "gold-rising-with-yields",
    label: "Why Gold Can Rise Despite Higher Yields",
  },
  {
    id: "inflation-fed-yields",
    label: "Inflation, Federal Reserve Policy and Yields",
  },
  {
    id: "historical-analysis",
    label: "Historical Analysis and Treasury Yield Data",
  },
  {
    id: "gold-economic-scenarios",
    label: "6 Economic Scenarios for Gold",
  },
  {
    id: "monitoring-treasury-yields",
    label: "How to Monitor Treasury Yields",
  },
  {
    id: "gold-trading-brokers",
    label: "Compare Gold Trading Brokers",
  },
  {
    id: "conclusion",
    label: "Broker Alarab's Conclusion",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
];

/* =========================================================
   VERIFIED FRED DATA
   Daily observations — December 2026

   DGS10: Nominal 10-year Treasury yield
   DFII10: Real 10-year Treasury yield
   Breakeven: Calculated difference
========================================================= */

const DATA_DATE = "December 14, 2026";

const YIELD_DATA = [
  {
    date: "Dec 8",
    shortDate: "Dec 8",
    nominal: 5.01,
    real: 2.88,
  },
  {
    date: "Dec 9",
    shortDate: "Dec 9",
    nominal: 4.92,
    real: 2.81,
  },
  {
    date: "Dec 10",
    shortDate: "Dec 10",
    nominal: 4.93,
    real: 2.80,
  },
  {
    date: "Dec 11",
    shortDate: "Dec 11",
    nominal: 4.88,
    real: 2.79,
  },
  {
    date: "Dec 14",
    shortDate: "Dec 14",
    nominal: 4.86,
    real: 2.78,
  },
];

const FIRST_YIELD = YIELD_DATA[0];

const LAST_YIELD =
  YIELD_DATA[YIELD_DATA.length - 1];

const NOMINAL_CHANGE_BPS = Math.round(
  (
    LAST_YIELD.nominal -
    FIRST_YIELD.nominal
  ) * 100
);

const REAL_CHANGE_BPS = Math.round(
  (
    LAST_YIELD.real -
    FIRST_YIELD.real
  ) * 100
);

const BREAKEVEN_INFLATION =
  LAST_YIELD.nominal -
  LAST_YIELD.real;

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
      className="font-bold text-[#176ac8] underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  );
}

function PanelHeader({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 bg-[#102747] px-3.5 py-3.5 text-white sm:px-5 sm:py-4">
      <div className="mt-0.5 shrink-0 text-[#e8bd64]">
        {children}
      </div>

      <div className="min-w-0 flex-1">
        <div className="text-[13px] font-black leading-6 !text-white sm:text-[17px]">
          {title}
        </div>

        {subtitle && (
          <div className="mt-1 text-[10px] leading-5 text-slate-300 sm:text-[12px] sm:leading-6">
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
}

function PanelFooter({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="border-t border-slate-200 bg-[#f8fafc] px-3 py-2.5 text-[11px] leading-6 text-slate-600 sm:px-4 sm:text-[12px]">
      {children}
    </div>
  );
}

function Panel({
  title,
  subtitle,
  icon,
  footer,
  children,
}: {
  title: string;
  subtitle?: string;
  icon: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader
        title={title}
        subtitle={subtitle}
      >
        {icon}
      </PanelHeader>

      {children}

      {footer && (
        <PanelFooter>
          {footer}
        </PanelFooter>
      )}
    </div>
  );
}

function WarningBox({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="!my-5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 sm:p-4">
      <div className="flex items-start gap-2 text-[13px] font-black text-amber-900 sm:text-[15px]">
        <AlertTriangle
          size={21}
          className="mt-0.5 shrink-0"
        />

        <span>{title}</span>
      </div>

      <div className="mt-2 text-[12px] leading-7 text-amber-900 sm:text-[13px]">
        {children}
      </div>
    </div>
  );
}

/* =========================================================
   TREASURY PRICE AND YIELD EXAMPLE
========================================================= */

function BondPriceYieldExample() {
  const items = [
    {
      price: "$900",

      yield: "4.44%",

      label: "Lower Bond Price",

      direction: "Higher Current Yield",

      color: "text-[#c34b45]",

      background: "bg-red-50",
    },
    {
      price: "$1,000",

      yield: "4.00%",

      label: "Reference Price",

      direction: "Initial Current Yield",

      color: "text-[#176ac8]",

      background: "bg-blue-50",
    },
    {
      price: "$1,100",

      yield: "3.64%",

      label: "Higher Bond Price",

      direction: "Lower Current Yield",

      color: "text-[#14876b]",

      background: "bg-emerald-50",
    },
  ];

  return (
    <Panel
      title="The Inverse Relationship Between Bond Prices and Yields"
      subtitle="Illustrative bond with a $1,000 face value and a $40 annual coupon"
      icon={<Landmark size={25} />}
      footer={
        <>
          This example illustrates current yield,
          not yield to maturity (YTM), which also
          accounts for the remaining cash flows,
          maturity date and redemption value.
        </>
      }
    >
      <div className="grid grid-cols-3 gap-2 p-2.5 sm:gap-3 sm:p-4">
        {items.map((item) => (
          <div
            key={item.price}
            className={`min-w-0 rounded-xl border border-slate-200 p-2.5 text-center sm:p-4 ${item.background}`}
          >
            <div className="text-[10px] font-bold leading-5 text-slate-600 sm:text-[12px]">
              {item.label}
            </div>

            <div className="mt-2 text-[17px] font-black text-[#102747] sm:text-[27px]">
              {item.price}
            </div>

            <div className="my-2 border-t border-slate-200" />

            <div className={`text-[20px] font-black sm:text-[30px] ${item.color}`}>
              {item.yield}
            </div>

            <div className="mt-1 text-[10px] leading-5 text-slate-600 sm:text-[11px]">
              {item.direction}
            </div>
          </div>
        ))}
      </div>

      <div className="mx-3 mb-3 rounded-lg bg-[#edf3f9] p-3 text-center sm:mx-4 sm:mb-4">
        <div className="text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">
          Current Yield = Annual Coupon ÷ Bond Price
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   GOLD VS REAL YIELDS RELATIONSHIP
========================================================= */

function YieldGoldRelationship() {
  const scenarios = [
    {
      title: "Rising Real Yields",

      icon: TrendingUp,

      middle:
        "Higher Opportunity Cost of Holding Gold",

      result:
        "Potential Downward Pressure",

      text:
        "On gold prices",

      color: "text-[#c34b45]",

      background:
        "border-red-200 bg-red-50",

      resultIcon: TrendingDown,
    },
    {
      title: "Falling Real Yields",

      icon: TrendingDown,

      middle:
        "Lower Opportunity Cost of Holding Gold",

      result:
        "Potential Upward Support",

      text:
        "For gold prices",

      color: "text-[#14876b]",

      background:
        "border-emerald-200 bg-emerald-50",

      resultIcon: TrendingUp,
    },
  ];

  return (
    <Panel
      title="How Treasury Yields Influence Gold Prices"
      subtitle="The opportunity cost transmission channel"
      icon={<ArrowLeftRight size={25} />}
      footer={
        <>
          This diagram illustrates the theoretical
          relationship when other factors remain
          unchanged. It is not a guaranteed market
          outcome or a trading signal.
        </>
      }
    >
      <div className="grid grid-cols-2 grid-rows-[auto_auto_auto_auto_auto] items-stretch gap-x-2.5 p-3 sm:gap-x-4 sm:p-4">
        {scenarios.map((item) => {
          const Icon = item.icon;

          const ResultIcon =
            item.resultIcon;

          return (
            <div
              key={item.title}
              className="row-span-5 grid min-w-0 grid-rows-[subgrid]"
            >
              <div className="flex min-h-[90px] flex-col items-center justify-center gap-2 rounded-xl bg-[#102747] p-2.5 text-center sm:min-h-[105px] sm:p-4">
                <Icon
                  size={30}
                  className="text-[#e8bd64]"
                />

                <div className="text-[11px] font-black leading-6 !text-white sm:text-[14px]">
                  {item.title}
                </div>
              </div>

              <div className="flex justify-center py-2">
                <ArrowDown
                  size={20}
                  className="text-slate-400"
                />
              </div>

              <div className="flex flex-1 items-center justify-center rounded-xl border border-[#dce6ef] bg-[#f3f7fb] p-2.5 text-center sm:p-4">
                <div className="text-[11px] font-bold leading-6 text-[#102747] sm:text-[13px] sm:leading-7">
                  {item.middle}
                </div>
              </div>

              <div className="flex justify-center py-2">
                <ArrowDown
                  size={20}
                  className="text-slate-400"
                />
              </div>

              <div className={`flex min-h-[105px] flex-col items-center justify-center rounded-xl border p-2.5 text-center sm:p-4 ${item.background}`}>
                <ResultIcon
                  size={30}
                  className={item.color}
                />

                <div className={`mt-2 text-[12px] font-black leading-6 sm:text-[15px] ${item.color}`}>
                  {item.result}
                </div>

                <div className="mt-1 text-[10px] text-slate-600 sm:text-[12px]">
                  {item.text}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   NOMINAL VS REAL YIELDS
========================================================= */

function RealYieldFormula() {
  const items = [
    {
      title: "Nominal Yield",

      value: "4.5%",

      description:
        "Quoted bond yield",

      color: "text-[#176ac8]",

      background: "bg-blue-50",
    },
    {
      title: "Expected Inflation",

      value: "3%",

      description:
        "Expected purchasing power erosion",

      color: "text-[#c34b45]",

      background: "bg-red-50",
    },
    {
      title: "Real Yield",

      value: "1.5%",

      description:
        "Approximate inflation-adjusted return",

      color: "text-[#14876b]",

      background: "bg-emerald-50",
    },
  ];

  return (
    <Panel
      title="How to Calculate Real Treasury Yields"
      subtitle="A simplified calculation example"
      icon={<Calculator size={24} />}
      footer={
        <>
          Hypothetical figures for illustration.
          Subtracting expected inflation provides
          an approximation. Market-based real yields
          can also be observed directly through
          Treasury inflation-protected securities.
        </>
      }
    >
      <div className="grid grid-cols-3 gap-2 p-3 sm:gap-3 sm:p-4">
        {items.map((item) => (
          <div
            key={item.title}
            className={`min-w-0 rounded-xl border border-slate-200 p-2.5 text-center sm:p-4 ${item.background}`}
          >
            <div className="text-[10px] font-black leading-5 text-[#102747] sm:text-[13px]">
              {item.title}
            </div>

            <div className={`mt-2 text-[23px] font-black sm:text-[37px] ${item.color}`}>
              {item.value}
            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px]">
              {item.description}
            </div>
          </div>
        ))}
      </div>

      <div className="mx-3 mb-3 rounded-xl bg-[#102747] p-3 text-center sm:mx-4 sm:mb-4 sm:p-5">
        <div className="text-[24px] font-black tracking-wide !text-white sm:text-[34px]">
          4.5% − 3% = 1.5%
        </div>

        <div className="mt-2 text-[11px] leading-6 text-slate-300 sm:text-[13px]">
          Nominal Yield − Expected Inflation
          ≈ Real Yield
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   REAL YIELD COMPARISON TABLE
========================================================= */

function RealYieldScenarioTable() {
  const rows = [
    {
      name: "Reference Scenario",
      nominal: "4.5%",
      inflation: "3%",
      real: "1.5%",
      impact: "Baseline",
      color: "text-slate-600",
      background: "bg-slate-100",
    },
    {
      name: "Rising Nominal Yield",
      nominal: "5%",
      inflation: "4%",
      real: "1%",
      impact: "Potential Gold Support",
      color: "text-[#14876b]",
      background: "bg-emerald-50",
    },
    {
      name: "Falling Nominal Yield",
      nominal: "4%",
      inflation: "2%",
      real: "2%",
      impact: "Potential Gold Pressure",
      color: "text-[#c34b45]",
      background: "bg-red-50",
    },
  ];

  return (
    <Panel
      title="Why Nominal Treasury Yields Alone Can Be Misleading"
      icon={<Scale size={23} />}
      footer={
        <>
          Hypothetical comparison against the
          reference scenario. The theoretical
          effect assumes other gold price drivers
          remain unchanged.
        </>
      }
    >
      {/* Desktop and tablet */}

      <div className="hidden md:block">
        <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">
          <thead>
            <tr className="bg-[#edf3f9]">
              {[
                "Scenario",
                "Nominal Yield",
                "Expected Inflation",
                "Real Yield",
                "Potential Impact",
              ].map((heading) => (
                <th
                  key={heading}
                  scope="col"
                  className="border-b border-slate-200 px-2 py-3 text-center text-[11px] font-black leading-6 text-[#102747] sm:text-[12px]"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr
                key={row.name}
                className={`border-b border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f8fafc]"
                }`}
              >
                <td className="px-2 py-3.5 text-center text-[12px] font-bold leading-6 text-[#102747]">
                  {row.name}
                </td>

                {[
                  row.nominal,
                  row.inflation,
                  row.real,
                ].map((value, valueIndex) => (
                  <td
                    key={valueIndex}
                    className={`px-2 py-3.5 text-center text-[15px] font-black ${
                      valueIndex === 2
                        ? "text-[#176ac8]"
                        : "text-[#102747]"
                    }`}
                  >
                    {value}
                  </td>
                ))}

                <td className="p-2 text-center">
                  <span className={`inline-flex rounded-lg px-2 py-2 text-[11px] font-bold leading-5 ${row.background} ${row.color}`}>
                    {row.impact}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile */}

      <div className="divide-y divide-slate-200 md:hidden">
        {rows.map((row) => (
          <div
            key={row.name}
            className="p-3"
          >
            <div className="mb-2 text-[12px] font-black text-[#102747]">
              {row.name}
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                {
                  name: "Nominal Yield",
                  value: row.nominal,
                },
                {
                  name: "Expected Inflation",
                  value: row.inflation,
                },
                {
                  name: "Real Yield",
                  value: row.real,
                },
              ].map((item) => (
                <div
                  key={item.name}
                  className="min-w-0 rounded-lg bg-[#edf3f9] p-2 text-center"
                >
                  <div className="text-[10px] leading-5 text-slate-500">
                    {item.name}
                  </div>

                  <div className="mt-1 text-[17px] font-black text-[#102747]">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            <div className={`mt-2 rounded-lg p-2 text-center text-[12px] font-bold ${row.background} ${row.color}`}>
              {row.impact}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   TREASURY MATURITY COMPARISON
========================================================= */

function TreasuryMaturityCards() {
  const items = [
    {
      title: "2-Year Treasury",

      symbol: "US02Y",

      focus: "Federal Reserve Expectations",

      description:
        "Highly sensitive to expectations surrounding near-term monetary policy and US interest rates.",

      usage:
        "Useful when interpreting inflation reports, employment data and FOMC announcements.",

      featured: false,
    },
    {
      title: "10-Year Treasury",

      symbol: "US10Y",

      focus: "Key Market Benchmark",

      description:
        "Reflects longer-term expectations for growth, inflation, interest rates and the term premium.",

      usage:
        "Its inflation-adjusted yield provides an important reference for the opportunity cost of holding gold.",

      featured: true,
    },
    {
      title: "30-Year Treasury",

      symbol: "US30Y",

      focus: "Long-Term Economic Risks",

      description:
        "Influenced by long-term inflation expectations, Treasury supply and the term premium.",

      usage:
        "Useful when assessing concerns surrounding US debt, fiscal deficits and long-term financing conditions.",

      featured: false,
    },
  ];

  return (
    <Panel
      title="Which Treasury Yields Matter Most for Gold?"
      icon={<Clock3 size={24} />}
      footer={
        <>
          Ticker symbols may differ across data
          providers and trading platforms.
          This comparison refers to Treasury
          maturities rather than bond trading
          contracts.
        </>
      }
    >
      <div className="grid grid-cols-1 gap-3 p-3 md:grid-cols-3 md:p-4">
        {items.map((item) => (
          <div
            key={item.symbol}
            className={`flex min-w-0 flex-col rounded-xl border p-3.5 sm:p-4 ${
              item.featured
                ? "border-[#91b8e5] bg-[#eef5fc]"
                : "border-[#dce6ef] bg-[#f8fafc]"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="rounded-md bg-[#102747] px-2.5 py-1 text-[11px] font-black !text-white">
                {item.symbol}
              </div>

              {item.featured && (
                <span className="rounded-md bg-white px-2 py-1 text-[10px] font-black text-[#176ac8]">
                  Key Benchmark
                </span>
              )}
            </div>

            <div className="mt-3 text-[19px] font-black text-[#102747] sm:text-[23px]">
              {item.title}
            </div>

            <div className="mt-1 text-[12px] font-bold text-[#176ac8]">
              {item.focus}
            </div>

            <div className="mt-3 text-[12px] leading-7 text-slate-700">
              {item.description}
            </div>

            <div className="mt-auto pt-3">
              <div className="rounded-lg border border-slate-200 bg-white p-2.5 text-[11px] leading-6 text-slate-600">
                {item.usage}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   GOLD, DOLLAR AND YIELDS
========================================================= */

function GoldDollarYieldDiagram() {
  const items = [
    {
      title: "Treasury Yields",

      subtitle:
        "Opportunity Cost",

      icon: Landmark,

      description:
        "Higher real yields may increase the relative attractiveness of income-generating assets.",
    },
    {
      title: "US Dollar",

      subtitle:
        "Currency Strength",

      icon: CircleDollarSign,

      description:
        "A stronger dollar may increase the cost of purchasing gold for holders of other currencies.",
    },
  ];

  return (
    <Panel
      title="Three Interconnected Variables in the Gold Market"
      icon={<Layers3 size={24} />}
      footer={
        <>
          The dollar and Treasury yields do not
          always move in the same direction.
          Divergence may create conflicting
          signals for the gold market.
        </>
      }
    >
      <div className="p-3 sm:p-5">
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="min-w-0 rounded-xl border border-[#dce6ef] bg-[#f3f7fb] p-3 text-center sm:p-4"
              >
                <Icon
                  size={30}
                  className="mx-auto text-[#176ac8]"
                />

                <div className="mt-2 text-[13px] font-black text-[#102747] sm:text-[16px]">
                  {item.title}
                </div>

                <div className="mt-1 text-[11px] font-bold text-[#176ac8] sm:text-[12px]">
                  {item.subtitle}
                </div>

                <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                  {item.description}
                </div>
              </div>
            );
          })}
        </div>

        <svg
          viewBox="0 0 320 50"
          className="mx-auto block h-[48px] w-full max-w-[500px]"
          aria-hidden="true"
        >
          <path
            d="M80 0 V18 H160 M240 0 V18 H160 V42"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="2"
          />

          <path
            d="M154 35 L160 43 L166 35"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div className="mx-auto max-w-[520px] rounded-xl border border-amber-200 bg-[#fff9eb] p-4 text-center sm:p-5">
          <Coins
            size={37}
            className="mx-auto text-amber-600"
          />

          <div className="mt-2 text-[21px] font-black text-[#102747] sm:text-[26px]">
            Gold Prices
          </div>

          <div className="mt-1 text-[12px] font-bold text-amber-700">
            XAU/USD
          </div>

          <div className="mt-2 text-[12px] leading-7 text-slate-700 sm:text-[13px]">
            The final market outcome reflects
            the interaction between yields,
            currency strength, investment demand
            and global economic risks.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   RISING AND FALLING YIELDS
========================================================= */

function YieldDirectionCards() {
  const items = [
    {
      title: "Rising Yields",

      icon: TrendingUp,

      result:
        "Potential Pressure on Gold",

      description:
        "When higher yields reflect expectations of tighter monetary policy and higher real interest rates, bonds may become relatively more attractive than gold.",

      color: "text-[#c34b45]",

      background:
        "border-red-200 bg-red-50",

      factors: [
        "Tighter monetary policy expectations",
        "Higher real Treasury yields",
        "A stronger US dollar",
      ],
    },
    {
      title: "Falling Yields",

      icon: TrendingDown,

      result:
        "Potential Support for Gold",

      description:
        "Falling real yields may reduce the opportunity cost of holding gold, potentially improving its relative attractiveness.",

      color: "text-[#14876b]",

      background:
        "border-emerald-200 bg-emerald-50",

      factors: [
        "Interest rate cut expectations",
        "A weaker US dollar",
        "Concerns about economic growth",
      ],
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-2 gap-2.5 sm:gap-4">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className={`flex min-w-0 flex-col rounded-2xl border p-3 sm:p-4 ${item.background}`}
          >
            <Icon
              size={32}
              className={item.color}
            />

            <div className="mt-2 text-[14px] font-black text-[#102747] sm:text-[19px]">
              {item.title}
            </div>

            <div className={`mt-1 text-[11px] font-black leading-6 sm:text-[13px] ${item.color}`}>
              {item.result}
            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-700 sm:text-[13px] sm:leading-7">
              {item.description}
            </div>

            <div className="mt-auto pt-3">
              <div className="space-y-2 rounded-xl bg-white/80 p-2.5 sm:p-3">
                {item.factors.map((factor) => (
                  <div
                    key={factor}
                    className="flex items-start gap-1.5 text-[10px] font-bold leading-5 text-slate-700 sm:text-[12px]"
                  >
                    <CheckCircle2
                      size={14}
                      className={`mt-0.5 shrink-0 ${item.color}`}
                    />

                    {factor}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   WHY GOLD MAY RISE WITH YIELDS
========================================================= */

function GoldResilienceFactors() {
  const items = [
    {
      icon: Landmark,

      title: "Central Bank Gold Purchases",

      text:
        "Official-sector demand for reserve diversification may support gold even when real yields remain elevated.",
    },
    {
      icon: ShieldCheck,

      title: "Safe-Haven Demand",

      text:
        "Investors may increase demand for gold during periods of economic, financial or geopolitical uncertainty.",
    },
    {
      icon: BarChart3,

      title: "Rising Inflation Expectations",

      text:
        "Nominal yields may rise while real yields decline if inflation compensation increases by a greater amount.",
    },
    {
      icon: Globe2,

      title: "US Fiscal and Debt Concerns",

      text:
        "Concerns about government finances may simultaneously increase Treasury yields and demand for alternative reserve assets.",
    },
    {
      icon: CircleDollarSign,

      title: "US Dollar Weakness",

      text:
        "A declining dollar may support gold prices even when Treasury yields remain comparatively high.",
    },
    {
      icon: Activity,

      title: "Investment Flows and Momentum",

      text:
        "Changes in investment fund flows, positioning and market momentum may influence short- and medium-term gold performance.",
    },
  ];

  return (
    <Panel
      title="6 Factors That Can Offset Higher Treasury Yields"
      subtitle="Why the traditional inverse relationship is not constant"
      icon={<Coins size={25} />}
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 md:grid-cols-3 md:gap-3 md:p-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4"
            >
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8]">
                <Icon size={23} />
              </div>

              <div className="break-words text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">
                {item.title}
              </div>

              <div className="mt-1.5 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                {item.text}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   ECONOMIC EVENTS IMPACT
========================================================= */

function EconomicImpactTable() {
  const events = [
    {
      name: "Consumer Price Index",

      symbol: "CPI",

      impact:
        "Influences inflation expectations and monetary policy pricing.",

      higher:
        "Above-forecast inflation may increase expectations of tighter policy.",

      lower:
        "Below-forecast inflation may support expectations of monetary easing.",
    },
    {
      name: "Personal Consumption Expenditures",

      symbol: "PCE",

      impact:
        "An important inflation measure for Federal Reserve policy.",

      higher:
        "Stronger inflation may support expectations of higher interest rates.",

      lower:
        "Cooling inflation may increase expectations of future rate cuts.",
    },
    {
      name: "Nonfarm Payrolls",

      symbol: "NFP",

      impact:
        "Provides information about the labour market and economic activity.",

      higher:
        "Stronger employment data may support yields if rate-cut expectations decline.",

      lower:
        "Weak employment may reduce yields through increased growth concerns.",
    },
    {
      name: "Federal Reserve Decisions",

      symbol: "FOMC",

      impact:
        "Reshapes market expectations for the future interest rate path.",

      higher:
        "A more hawkish policy outlook may support Treasury yields.",

      lower:
        "A more dovish policy outlook may put downward pressure on yields.",
    },
    {
      name: "Gross Domestic Product",

      symbol: "GDP",

      impact:
        "Influences expectations surrounding US economic growth.",

      higher:
        "Stronger growth expectations may support higher yields.",

      lower:
        "Recession concerns may contribute to lower yields.",
    },
    {
      name: "US Treasury Auctions",

      symbol: "Auctions",

      impact:
        "Provides insight into investor demand for government debt.",

      higher:
        "Weak auction demand may contribute to higher yields.",

      lower:
        "Strong auction demand may support bond prices and lower yields.",
    },
  ];

  return (
    <Panel
      title="Economic Events That Influence Treasury Yields and Gold"
      subtitle="Potential market reactions to economic surprises"
      icon={<CalendarDays size={25} />}
      footer={
        <>
          These are conditional economic scenarios.
          Actual market reactions depend on existing
          expectations, positioning and other
          developments at the time of the announcement.
        </>
      }
    >
      <div className="divide-y divide-slate-200">
        {events.map((event, index) => (
          <div
            key={event.symbol}
            className={`p-3 sm:p-4 ${
              index % 2 === 0
                ? "bg-white"
                : "bg-[#f8fafc]"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0 text-[12px] font-black text-[#102747] sm:text-[15px]">
                {event.name}
              </div>

              <span className="shrink-0 rounded-md bg-[#eaf2fb] px-2 py-1 text-[10px] font-black text-[#176ac8] sm:text-[12px]">
                {event.symbol}
              </span>
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              {event.impact}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <div className="min-w-0 rounded-lg border border-blue-100 bg-blue-50 p-2.5">
                <TrendingUp
                  size={18}
                  className="mb-1 text-[#176ac8]"
                />

                <div className="text-[11px] font-bold leading-6 text-[#102747] sm:text-[12px]">
                  {event.higher}
                </div>
              </div>

              <div className="min-w-0 rounded-lg border border-emerald-100 bg-emerald-50 p-2.5">
                <TrendingDown
                  size={18}
                  className="mb-1 text-[#14876b]"
                />

                <div className="text-[11px] font-bold leading-6 text-[#102747] sm:text-[12px]">
                  {event.lower}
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
   HISTORICAL MARKET ANALYSIS
========================================================= */

function HistoricalAnalysis() {
  const periods = [
    {
      year: "2019",

      title: "Return to Monetary Easing",

      yieldDirection:
        "Declining yields during parts of the year",

      description:
        "Slower growth and changing interest rate expectations renewed attention to the opportunity cost of holding gold.",

      color: "#176ac8",
    },
    {
      year: "2020",

      title: "The Pandemic and Economic Uncertainty",

      yieldDirection:
        "A low-yield environment",

      description:
        "Economic uncertainty, monetary expansion and declining real yields during parts of the year contributed to gold's investment appeal.",

      color: "#14876b",
    },
    {
      year: "2022",

      title: "Rising Real Interest Rates",

      yieldDirection:
        "Monetary policy tightening",

      description:
        "Higher yields and a stronger US dollar created challenges for gold, while other demand drivers complicated the relationship throughout the year.",

      color: "#c34b45",
    },
    {
      year: "2023–2024",

      title: "Increasing Importance of Independent Demand Drivers",

      yieldDirection:
        "Elevated real yields",

      description:
        "Official-sector demand, investment flows and global uncertainty became important explanations for gold's resilience despite elevated opportunity costs.",

      color: "#d09b35",
    },
    {
      year: "2025",

      title: "US Fiscal Concerns",

      yieldDirection:
        "Greater attention to sovereign debt risks",

      description:
        "World Gold Council research published in June examined how fiscal uncertainty and capital reallocation helped explain gold's strength alongside elevated Treasury yields.",

      color: "#176ac8",
    },
    {
      year: "2026",

      title: "Monitoring Nominal and Real Yields Together",

      yieldDirection:
        "A multi-factor interpretation",

      description:
        "The December observations below demonstrate why nominal yields, real yields and breakeven inflation should be examined together. They do not represent a full-year analysis of gold returns.",

      color: "#102747",
    },
  ];

  return (
    <Panel
      title="Historical Developments in the Gold and Treasury Yield Relationship"
      subtitle="Qualitative analysis covering 2019–2026"
      icon={<Clock3 size={25} />}
      footer={
        <>
          Broker Alarab's qualitative summary
          of selected economic periods, based
          on monetary policy developments,
          Treasury yield data and World Gold
          Council research. This is not a
          statistical correlation study.
        </>
      }
    >
      <div className="p-3 sm:p-5">
        {periods.map((period, index) => (
          <div
            key={period.year}
            className="relative flex items-stretch gap-3 sm:gap-4"
          >
            <div className="flex w-[67px] shrink-0 flex-col items-center sm:w-[88px]">
              <div
                className="z-10 flex min-h-[36px] w-full items-center justify-center rounded-lg px-1 text-[11px] font-black !text-white sm:min-h-[44px] sm:text-[14px]"
                style={{
                  backgroundColor:
                    period.color,
                }}
              >
                {period.year}
              </div>

              {index !== periods.length - 1 && (
                <div className="min-h-[20px] w-px flex-1 bg-slate-300" />
              )}
            </div>

            <div className={`min-w-0 flex-1 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4 ${
              index !== periods.length - 1
                ? "mb-3"
                : ""
            }`}>
              <div className="text-[12px] font-black leading-6 text-[#102747] sm:text-[15px]">
                {period.title}
              </div>

              <div
                className="mt-1 text-[11px] font-bold leading-6 sm:text-[12px]"
                style={{
                  color: period.color,
                }}
              >
                {period.yieldDirection}
              </div>

              <div className="mt-1.5 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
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
   VERIFIED MARKET SNAPSHOT
========================================================= */

function CurrentYieldSnapshot() {
  const items = [
    {
      title: "Nominal Yield",

      value: formatPercent(
        LAST_YIELD.nominal
      ),

      code: "DGS10",

      description:
        "10-year US Treasury yield",

      color: "text-[#176ac8]",

      background: "bg-blue-50",
    },
    {
      title: "Real Yield",

      value: formatPercent(
        LAST_YIELD.real
      ),

      code: "DFII10",

      description:
        "10-year inflation-indexed Treasury yield",

      color: "text-[#14876b]",

      background: "bg-emerald-50",
    },
    {
      title: "Breakeven Inflation",

      value: formatPercent(
        BREAKEVEN_INFLATION
      ),

      code: "DGS10 − DFII10",

      description:
        "Calculated nominal-real yield spread",

      color: "text-amber-700",

      background: "bg-amber-50",
    },
  ];

  return (
    <Panel
      title="US Treasury Yield Market Snapshot"
      subtitle={`${DATA_DATE} — FRED Historical Data`}
      icon={<Activity size={25} />}
      footer={
        <>
          Fixed historical observations, not live
          market quotations. Breakeven inflation
          is calculated by subtracting the
          inflation-indexed Treasury yield
          from the nominal yield of the same maturity.
        </>
      }
    >
      <div className="grid grid-cols-3 gap-2 p-3 sm:gap-3 sm:p-4">
        {items.map((item) => (
          <div
            key={item.title}
            className={`min-w-0 rounded-xl border border-slate-200 p-2.5 text-center sm:p-4 ${item.background}`}
          >
            <div className="text-[10px] font-black leading-5 text-[#102747] sm:text-[13px]">
              {item.title}
            </div>

            <div className={`mt-2 text-[22px] font-black leading-none sm:text-[36px] ${item.color}`}>
              {item.value}
            </div>

            <div className="mt-2 break-words text-[9px] font-bold text-slate-500 sm:text-[11px]">
              {item.code}
            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[11px]">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   ORIGINAL TREASURY YIELDS CHART
   STATIC SVG — NO CLIENT JAVASCRIPT
========================================================= */

function YieldMiniChart({
  type,
}: {
  type: "nominal" | "real";
}) {
  const isNominal =
    type === "nominal";

  const color =
    isNominal
      ? "#176ac8"
      : "#14876b";

  const width = 340;

  const height = 175;

  const left = 42;

  const right = 22;

  const top = 23;

  const bottom = 34;

  const plotWidth =
    width - left - right;

  const plotHeight =
    height - top - bottom;

  const min =
    isNominal ? 4.80 : 2.74;

  const max =
    isNominal ? 5.05 : 2.92;

  const ticks =
    isNominal
      ? [4.80, 4.85, 4.90, 4.95, 5.00, 5.05]
      : [2.74, 2.80, 2.86, 2.92];

  function getX(index: number) {
    return (
      left +
      (index / (YIELD_DATA.length - 1)) *
        plotWidth
    );
  }

  function getY(value: number) {
    return (
      top +
      (
        (max - value) /
        (max - min)
      ) *
        plotHeight
    );
  }

  const points = YIELD_DATA.map(
    (row, index) => ({
      x: getX(index),

      y: getY(row[type]),

      value: row[type],

      date: row.shortDate,
    })
  );

  const line = points
    .map(
      (point, index) =>
        `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`
    )
    .join(" ");

  const area = [
    line,
    `L ${points[points.length - 1].x} ${top + plotHeight}`,
    `L ${points[0].x} ${top + plotHeight}`,
    "Z",
  ].join(" ");

  const gradientId =
    `yield-gradient-en-${type}`;

  return (
    <div className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-3">
      <div className="flex items-start justify-between gap-2 px-1">
        <div>
          <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
            {isNominal
              ? "Nominal Yield"
              : "Real Yield"}
          </div>

          <div className="mt-1 text-[10px] text-slate-500">
            {isNominal
              ? "DGS10"
              : "DFII10"}
          </div>
        </div>

        <div
          className="shrink-0 text-[23px] font-black sm:text-[27px]"
          style={{
            color,
          }}
        >
          {formatPercent(
            LAST_YIELD[type]
          )}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={
          isNominal
            ? "Nominal US Treasury yields from December 8 to 14, 2026"
            : "Real US Treasury yields from December 8 to 14, 2026"
        }
        className="mt-2 block h-auto w-full"
        direction="ltr"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor={color}
              stopOpacity="0.20"
            />

            <stop
              offset="100%"
              stopColor={color}
              stopOpacity="0.02"
            />
          </linearGradient>
        </defs>

        {ticks.map((tick) => (
          <g key={tick}>
            <line
              x1={left}
              y1={getY(tick)}
              x2={width - right}
              y2={getY(tick)}
              stroke="#e2e8f0"
              strokeWidth="1"
              strokeDasharray="4 4"
            />

            <text
              x={left - 6}
              y={getY(tick) + 3}
              textAnchor="end"
              fontSize="10"
              fill="#64748b"
            >
              {tick.toFixed(2)}%
            </text>
          </g>
        ))}

        <path
          d={area}
          fill={`url(#${gradientId})`}
        />

        <path
          d={line}
          fill="none"
          stroke={color}
          strokeWidth="2.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {points.map((point) => (
          <g key={point.date}>
            <circle
              cx={point.x}
              cy={point.y}
              r="3.7"
              fill="white"
              stroke={color}
              strokeWidth="2"
            >
              <title>
                {`${point.date}: ${point.value.toFixed(2)}%`}
              </title>
            </circle>

            <text
              x={point.x}
              y={point.y - 10}
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill={color}
            >
              {point.value.toFixed(2)}
            </text>

            <text
              x={point.x}
              y={height - 13}
              textAnchor="middle"
              fontSize="10"
              fill="#64748b"
            >
              {point.date}
            </text>
          </g>
        ))}
      </svg>

      <div className="flex items-center justify-between gap-2 rounded-lg bg-[#f3f7fb] px-3 py-2">
        <span className="text-[10px] font-bold text-slate-600 sm:text-[11px]">
          Change Over Period
        </span>

        <span className="text-[13px] font-black text-[#176ac8]">
          {isNominal
            ? NOMINAL_CHANGE_BPS
            : REAL_CHANGE_BPS}{" "}
          bps
        </span>
      </div>
    </div>
  );
}

function TreasuryYieldsChart() {
  return (
    <Panel
      title="US Treasury Yield Movements"
      subtitle="December 8–14, 2026 | Five Trading Sessions"
      icon={<ChartNoAxesCombined size={25} />}
      footer={
        <>
          Source: Federal Reserve Board,
          H.15 statistical release via FRED,
          series DGS10 and DFII10.
          Calculations and charts by Broker Alarab.
          Each chart uses an independent vertical
          scale, with observations spaced by trading
          session rather than calendar day.
        </>
      }
    >
      <div className="grid grid-cols-1 gap-3 bg-[#f3f7fb] p-3 lg:grid-cols-2 lg:p-4">
        <YieldMiniChart type="nominal" />

        <YieldMiniChart type="real" />
      </div>

      <div className="p-3 sm:p-4">
        <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">
          <thead>
            <tr className="bg-[#edf3f9]">
              {[
                "Date",
                "Nominal",
                "Real",
                "Breakeven",
              ].map((heading) => (
                <th
                  key={heading}
                  scope="col"
                  className="border-b border-[#dce6ef] px-1 py-2.5 text-center text-[10px] font-black leading-5 text-[#102747] sm:px-2 sm:text-[12px]"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {YIELD_DATA.map((row, index) => (
              <tr
                key={row.date}
                className={`border-b border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f8fafc]"
                }`}
              >
                <td className="px-1 py-3 text-center text-[11px] font-bold text-[#102747] sm:text-[13px]">
                  {row.date}
                </td>

                <td className="px-1 py-3 text-center text-[12px] font-black text-[#176ac8] sm:text-[14px]">
                  {formatPercent(
                    row.nominal
                  )}
                </td>

                <td className="px-1 py-3 text-center text-[12px] font-black text-[#14876b] sm:text-[14px]">
                  {formatPercent(
                    row.real
                  )}
                </td>

                <td className="px-1 py-3 text-center text-[12px] font-black text-slate-700 sm:text-[14px]">
                  {formatPercent(
                    row.nominal - row.real
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

/* =========================================================
   FIRST COMMERCIAL PLACEMENT
   INTERNAL GOLD BROKER BANNER
========================================================= */

function GoldBrokersBanner() {
  return (
    <div className="!my-7 overflow-hidden rounded-2xl bg-gradient-to-r from-[#102747] via-[#173b60] to-[#165787] p-4 sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 sm:h-16 sm:w-16">
            <Coins
              size={32}
              className="text-[#e8bd64] sm:h-10 sm:w-10"
            />
          </div>

          <div className="min-w-0">
            <div className="text-[16px] font-black leading-7 !text-white sm:text-[21px] sm:leading-9">
              Compare the Best Gold Trading Brokers
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-200 sm:text-[13px]">
              Explore broker regulation, account
              types and gold trading conditions
              with Broker Alarab.
            </div>
          </div>
        </div>

        <Link
          href={LINKS.bestGoldBrokers}
          className="!flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#e8bd64] px-4 py-3 text-center text-[12px] font-black !text-[#102747] !no-underline transition hover:bg-[#f1ce83] sm:text-[13px]"
        >
          Best Gold Brokers

          <ArrowRight
            size={17}
            className="shrink-0"
          />
        </Link>
      </div>
    </div>
  );
}

/* =========================================================
   SIX-SCENARIO ANALYSIS MATRIX
========================================================= */

const SCENARIOS = [
  {
    name: "Monetary Tightening",

    realYield: "Rising",

    dollar: "Rising",

    condition:
      "Persistent inflation and higher interest rate expectations",

    outcome:
      "Potential Downward Pressure",

    explanation:
      "Higher opportunity costs and a stronger dollar may combine to put pressure on gold.",

    tone: "negative",
  },
  {
    name: "Monetary Easing",

    realYield: "Falling",

    dollar: "Falling",

    condition:
      "Cooling inflation and expectations of rate cuts",

    outcome:
      "Potential Upward Support",

    explanation:
      "Lower real yields and dollar weakness may improve gold's relative investment appeal.",

    tone: "positive",
  },
  {
    name: "US Fiscal Concerns",

    realYield: "Rising",

    dollar: "Falling",

    condition:
      "Concerns about US government debt and fiscal sustainability",

    outcome:
      "Conflicting Signals",

    explanation:
      "Demand for alternative safe-haven assets may offset the effect of higher real yields.",

    tone: "mixed",
  },
  {
    name: "Recession Concerns",

    realYield: "Falling",

    dollar: "Rising",

    condition:
      "Economic slowdown and demand for liquidity",

    outcome:
      "Conflicting Signals",

    explanation:
      "Lower yields may support gold, while dollar strength and liquidity-driven selling may exert pressure in the opposite direction.",

    tone: "mixed",
  },
  {
    name: "Strong Official Demand",

    realYield: "Rising",

    dollar: "Stable",

    condition:
      "Strong central bank gold purchases",

    outcome:
      "Gold May Remain Resilient",

    explanation:
      "Official-sector demand may offset some of the pressure created by elevated opportunity costs.",

    tone: "mixed",
  },
  {
    name: "Elevated Global Risk",

    realYield: "Falling",

    dollar: "Falling",

    condition:
      "Increased demand for safe-haven assets",

    outcome:
      "Multiple Supportive Factors",

    explanation:
      "Monetary conditions and investment demand may simultaneously support gold prices.",

    tone: "positive",
  },
];

function getScenarioStyle(tone: string) {
  if (tone === "positive") {
    return {
      color: "text-[#14876b]",

      background:
        "border-emerald-200 bg-emerald-50",
    };
  }

  if (tone === "negative") {
    return {
      color: "text-[#c34b45]",

      background:
        "border-red-200 bg-red-50",
    };
  }

  return {
    color: "text-amber-800",

    background:
      "border-amber-200 bg-amber-50",
  };
}

function ScenarioDirection({
  value,
}: {
  value: string;
}) {
  const Icon =
    value === "Rising"
      ? TrendingUp
      : value === "Falling"
        ? TrendingDown
        : ArrowLeftRight;

  const color =
    value === "Rising"
      ? "text-[#176ac8]"
      : value === "Falling"
        ? "text-slate-600"
        : "text-amber-700";

  return (
    <span className={`inline-flex items-center justify-center gap-1 text-[11px] font-black sm:text-[12px] ${color}`}>
      <Icon
        size={15}
        className="shrink-0"
      />

      {value}
    </span>
  );
}

function EconomicScenarioMatrix() {
  return (
    <Panel
      title="Broker Alarab Gold Market Analysis Matrix"
      subtitle="Six scenarios combining real yields, dollar strength and economic conditions"
      icon={<BarChart3 size={25} />}
      footer={
        <>
          An educational analytical framework
          developed by Broker Alarab, not a
          statistical forecasting model.
          These scenarios do not represent
          buy or sell signals or guaranteed
          gold price movements.
        </>
      }
    >
      {/* Desktop */}

      <div className="hidden lg:block">
        <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">
          <thead>
            <tr className="bg-[#edf3f9]">
              {[
                "Scenario",
                "Real Yields",
                "US Dollar",
                "Economic Conditions",
                "Potential Impact",
              ].map((heading) => (
                <th
                  key={heading}
                  scope="col"
                  className="border-b border-[#dce6ef] px-2 py-3 text-center text-[11px] font-black leading-6 text-[#102747]"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {SCENARIOS.map((scenario, index) => {
              const style =
                getScenarioStyle(
                  scenario.tone
                );

              return (
                <tr
                  key={scenario.name}
                  className={`border-b border-slate-200 ${
                    index % 2 === 0
                      ? "bg-white"
                      : "bg-[#f8fafc]"
                  }`}
                >
                  <td className="px-2 py-3.5 text-center text-[12px] font-black leading-6 text-[#102747]">
                    {scenario.name}
                  </td>

                  <td className="px-1 py-3.5 text-center">
                    <ScenarioDirection
                      value={scenario.realYield}
                    />
                  </td>

                  <td className="px-1 py-3.5 text-center">
                    <ScenarioDirection
                      value={scenario.dollar}
                    />
                  </td>

                  <td className="px-2 py-3.5 text-center text-[11px] font-medium leading-6 text-slate-700">
                    {scenario.condition}

                    <div className="mt-1 text-[10px] font-normal leading-5 text-slate-500">
                      {scenario.explanation}
                    </div>
                  </td>

                  <td className="p-2">
                    <div className={`rounded-lg border p-2 text-center text-[11px] font-black leading-5 ${style.color} ${style.background}`}>
                      {scenario.outcome}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile and smaller tablets */}

      <div className="grid grid-cols-1 gap-2.5 bg-[#f3f7fb] p-3 sm:grid-cols-2 lg:hidden">
        {SCENARIOS.map((scenario, index) => {
          const style =
            getScenarioStyle(
              scenario.tone
            );

          return (
            <div
              key={scenario.name}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#102747] text-[11px] font-black !text-white">
                  {index + 1}
                </span>

                <div className="text-[13px] font-black text-[#102747]">
                  {scenario.name}
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-[#f3f7fb] p-2 text-center">
                  <div className="mb-1 text-[10px] text-slate-500">
                    Real Yields
                  </div>

                  <ScenarioDirection
                    value={scenario.realYield}
                  />
                </div>

                <div className="rounded-lg bg-[#f3f7fb] p-2 text-center">
                  <div className="mb-1 text-[10px] text-slate-500">
                    US Dollar
                  </div>

                  <ScenarioDirection
                    value={scenario.dollar}
                  />
                </div>
              </div>

              <div className="mt-2.5 text-[11px] font-bold leading-6 text-[#102747]">
                {scenario.condition}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-600">
                {scenario.explanation}
              </div>

              <div className="mt-auto pt-3">
                <div className={`rounded-lg border p-2.5 text-center text-[12px] font-black ${style.background} ${style.color}`}>
                  {scenario.outcome}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   PRACTICAL NOMINAL VS REAL YIELD EXAMPLE
========================================================= */

function YieldDivergenceExample() {
  const rows = [
    {
      label: "Nominal Yield",
      before: "4.50%",
      after: "4.70%",
      change: "+20 bps",
      color: "text-[#176ac8]",
    },
    {
      label: "Breakeven Inflation",
      before: "2.30%",
      after: "2.60%",
      change: "+30 bps",
      color: "text-amber-700",
    },
    {
      label: "Real Yield",
      before: "2.20%",
      after: "2.10%",
      change: "-10 bps",
      color: "text-[#14876b]",
    },
  ];

  return (
    <Panel
      title="When Nominal and Real Yields Move in Opposite Directions"
      subtitle="Hypothetical inflation announcement example"
      icon={<Calculator size={24} />}
    >
      <div className="p-3 sm:p-4">
        <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">
          <thead>
            <tr className="bg-[#edf3f9]">
              {[
                "Indicator",
                "Before",
                "After",
                "Change",
              ].map((heading) => (
                <th
                  key={heading}
                  scope="col"
                  className="px-1 py-3 text-center text-[10px] font-black leading-5 text-[#102747] sm:text-[12px]"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => (
              <tr
                key={row.label}
                className="border-b border-slate-200"
              >
                <td className="px-1 py-3 text-center text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                  {row.label}
                </td>

                <td className="px-1 py-3 text-center text-[12px] font-bold text-[#102747] sm:text-[14px]">
                  {row.before}
                </td>

                <td className="px-1 py-3 text-center text-[12px] font-bold text-[#102747] sm:text-[14px]">
                  {row.after}
                </td>

                <td className={`px-1 py-3 text-center text-[11px] font-black sm:text-[13px] ${row.color}`}>
                  {row.change}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-[12px] font-bold leading-7 text-emerald-900">
          Key finding: Higher nominal yields do
          not necessarily translate into a higher
          real opportunity cost of holding gold.
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   INDICATORS DASHBOARD
========================================================= */

function GoldMonitoringIndicators() {
  const indicators = [
    {
      code: "XAU/USD",

      title: "Gold Spot Price",

      description:
        "Monitor the price of gold against the US dollar.",

      icon: Coins,

      color: "text-amber-700",

      background: "bg-amber-50",
    },
    {
      code: "US10Y",

      title: "10-Year Nominal Yield",

      description:
        "Track the direction of nominal US Treasury yields.",

      icon: Landmark,

      color: "text-[#176ac8]",

      background: "bg-blue-50",
    },
    {
      code: "DFII10",

      title: "10-Year Real Yield",

      description:
        "Assess the inflation-adjusted opportunity cost of holding gold.",

      icon: ChartNoAxesCombined,

      color: "text-[#14876b]",

      background: "bg-emerald-50",
    },
    {
      code: "DXY",

      title: "US Dollar Index",

      description:
        "Monitor the dollar against a basket of major currencies.",

      icon: CircleDollarSign,

      color: "text-[#176ac8]",

      background: "bg-blue-50",
    },
    {
      code: "T10YIE",

      title: "Breakeven Inflation",

      description:
        "Track market-implied inflation compensation over ten years.",

      icon: BarChart3,

      color: "text-amber-700",

      background: "bg-amber-50",
    },
    {
      code: "US02Y",

      title: "2-Year Treasury Yield",

      description:
        "Monitor changes in near-term monetary policy expectations.",

      icon: Clock3,

      color: "text-[#176ac8]",

      background: "bg-blue-50",
    },
  ];

  return (
    <Panel
      title="6 Indicators for Monitoring Gold and Treasury Yields"
      subtitle="A practical fundamental analysis dashboard"
      icon={<Activity size={25} />}
      footer={
        <>
          This dashboard lists analytical
          indicators and reference symbols.
          It does not display live market prices.
          Treasury yield symbols may differ
          between data providers.
        </>
      }
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 md:grid-cols-3 md:gap-3 md:p-4">
        {indicators.map((indicator) => {
          const Icon = indicator.icon;

          return (
            <div
              key={indicator.code}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${indicator.background} ${indicator.color}`}>
                  <Icon size={21} />
                </div>

                <span className="rounded-md bg-[#102747] px-2 py-1 text-[10px] font-black !text-white">
                  {indicator.code}
                </span>
              </div>

              <div className="mt-3 text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">
                {indicator.title}
              </div>

              <div className="mt-1.5 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                {indicator.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   ANALYSIS WORKFLOW
========================================================= */

function GoldAnalysisWorkflow() {
  const steps = [
    {
      title: "Identify the Economic Event",

      text:
        "Review the announcement schedule and market expectations before interpreting price movements.",
    },
    {
      title: "Monitor Real Treasury Yields",

      text:
        "Determine whether changes in nominal yields are accompanied by similar movements in real yields.",
    },
    {
      title: "Check US Dollar Direction",

      text:
        "Assess whether dollar strength reinforces or offsets the theoretical effect of yields on gold.",
    },
    {
      title: "Examine Gold's Market Reaction",

      text:
        "Compare gold price movements with the economic indicators and consider whether other demand drivers are dominating the market.",
    },
    {
      title: "Assess Trading Risk",

      text:
        "Consider volatility, liquidity, execution costs and the possibility that the original economic interpretation may change.",
    },
  ];

  return (
    <Panel
      title="How to Analyse Gold Using Treasury Yields"
      icon={<Target size={24} />}
    >
      <div className="space-y-2.5 p-3 sm:p-4">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#102747] text-[14px] font-black !text-white sm:h-10 sm:w-10">
              {index + 1}
            </div>

            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">
                {step.title}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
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
   BROKER ALARAB MARKET TOOLS
========================================================= */

function MarketToolsCTA() {
  const tools = [
    {
      title: "Economic Calendar",

      description:
        "Track inflation, employment and economic growth releases.",

      href: LINKS.economicCalendar,

      icon: CalendarDays,
    },
    {
      title: "Federal Reserve Interest Rates",

      description:
        "Follow FOMC meetings and monetary policy decisions.",

      href: LINKS.fedRate,

      icon: Landmark,
    },
    {
      title: "Trading Risk Calculator",

      description:
        "Estimate position size and planned trading risk.",

      href: LINKS.riskCalculator,

      icon: ShieldCheck,
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl bg-[#102747] p-3 sm:p-5">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#e8bd64] sm:h-12 sm:w-12">
          <Activity size={27} />
        </div>

        <div className="min-w-0">
          <div className="text-[15px] font-black leading-7 !text-white sm:text-[20px]">
            Follow Global Markets with Broker Alarab
          </div>

          <div className="mt-1 text-[11px] leading-6 text-slate-300 sm:text-[13px]">
            Free economic tools and trading
            calculators to help you monitor
            market developments and assess risk.
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5 md:grid-cols-3">
        {tools.map((tool) => {
          const Icon = tool.icon;

          return (
            <Link
              key={tool.href}
              href={tool.href}
              className="flex min-w-0 items-center gap-3 rounded-xl bg-white p-3 !no-underline transition hover:bg-blue-50 md:flex-col md:items-start"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8]">
                <Icon size={23} />
              </div>

              <div className="min-w-0 flex-1">
                <div className="text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">
                  {tool.title}
                </div>

                <div className="mt-1 text-[11px] leading-6 text-slate-600">
                  {tool.description}
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1 text-[11px] font-bold text-[#176ac8] md:mt-auto">
                <span className="hidden md:inline">
                  Explore Tool
                </span>

                <ArrowRight size={16} />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================
   BROKER LOGOS
========================================================= */

function BrokerLogo({
  broker,
}: {
  broker: PreparedBroker;
}) {
  return (
    <div className="flex h-[72px] w-full min-w-0 items-center justify-center overflow-hidden rounded-lg bg-white px-1 sm:h-[87px] sm:px-2">
      {broker.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={broker.logo}
          alt={`${broker.displayName} logo`}
          loading="lazy"
          decoding="async"
          className="block h-full w-full max-w-[210px] object-contain"
        />
      ) : (
        <span className="text-center text-[17px] font-black text-[#102747]">
          {broker.displayName}
        </span>
      )}
    </div>
  );
}

/* =========================================================
   SECOND COMMERCIAL PLACEMENT
   SELECTED GOLD BROKERS
========================================================= */

function FeaturedGoldBrokers({
  brokers,
}: {
  brokers: PreparedBroker[];
}) {
  if (brokers.length === 0) {
    return null;
  }

  return (
    <Panel
      title="Compare Gold Trading Brokers"
      subtitle="Selected companies from the Broker Alarab broker review directory"
      icon={<Coins size={27} />}
    >
      <div
        className={`grid grid-cols-1 gap-2.5 bg-[#f3f7fb] p-3 md:gap-3 md:p-4 ${
          brokers.length === 3
            ? "md:grid-cols-3"
            : brokers.length === 2
              ? "md:grid-cols-2"
              : "md:grid-cols-1"
        }`}
      >
        {brokers.map((broker) => (
          <div
            key={broker.id}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3"
          >
            <div className="flex min-w-0 items-center gap-3 md:flex-col md:gap-2">
              <div className="w-[47%] min-w-0 shrink-0 md:w-full">
                <BrokerLogo
                  broker={broker}
                />
              </div>

              <div className="min-w-0 flex-1 text-center md:w-full">
                <div className="text-[15px] font-black leading-6 text-[#102747] sm:text-[17px]">
                  {broker.displayName}
                </div>

                <div className="mt-1 text-[11px] text-slate-500">
                  Broker Alarab Rating
                </div>

                <div className="mt-1.5 flex items-center justify-center gap-1.5">
                  <Star
                    size={19}
                    className="shrink-0 fill-[#e5aa37] text-[#e5aa37]"
                  />

                  <span className="text-[25px] font-black leading-none text-[#102747] sm:text-[29px]">
                    {formatRating(
                      broker.rating
                    )}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-auto pt-3">
              <div className="grid grid-cols-2 gap-2 md:grid-cols-1 xl:grid-cols-2">
                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className="!flex min-h-[42px] min-w-0 items-center justify-center gap-1.5 rounded-lg border border-[#cbdcec] px-2 py-2 text-center text-[11px] font-black leading-5 !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[12px]"
                >
                  Read Review

                  <ArrowRight
                    size={14}
                    className="shrink-0"
                  />
                </Link>

                {hasValidReferral(broker) ? (
                  <a
                    href={`/go/${broker.slug}?type=real&source=${SLUG}`}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    aria-label={`Open an account with ${broker.displayName}`}
                    className="!flex min-h-[42px] min-w-0 items-center justify-center gap-1.5 rounded-lg bg-[#14876b] px-2 py-2 text-center text-[11px] font-black leading-5 !text-white !no-underline transition hover:bg-[#10735b] sm:text-[12px]"
                  >
                    Open Account

                    <ExternalLink
                      size={13}
                      className="shrink-0"
                    />
                  </a>
                ) : (
                  <span className="flex min-h-[42px] items-center justify-center rounded-lg bg-slate-100 px-2 text-center text-[11px] font-bold text-slate-500">
                    Link Unavailable
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 p-3 sm:p-4">
        <Link
          href={LINKS.compare}
          className="!flex min-h-[43px] w-full items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-3 py-2.5 text-center text-[12px] font-black !text-white !no-underline hover:bg-[#1058a9] sm:text-[14px]"
        >
          <Scale size={19} />

          Compare Trading Brokers

          <ArrowRight size={16} />
        </Link>

        <div className="mt-3 flex items-start gap-2">
          <Info
            size={15}
            className="mt-1 shrink-0 text-slate-400"
          />

          <div className="text-[10px] leading-6 text-slate-500 sm:text-[11px]">
            Commercial disclosure: Broker Alarab
            may receive compensation through
            affiliate links. The ratings displayed
            are overall broker ratings, not independent
            measurements of gold trading execution
            or costs. Product availability and account
            conditions vary by jurisdiction, legal
            entity and account type.
            CFD trading involves significant risk.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   GOLD BROKER CONDITIONS
========================================================= */

function GoldBrokerConditions() {
  const items = [
    {
      title: "Gold Trading Costs",

      text:
        "Review spreads, commissions and actual execution costs.",

      icon: Scale,
    },
    {
      title: "Margin and Leverage",

      text:
        "Check contract sizes, margin requirements and available leverage.",

      icon: Layers3,
    },
    {
      title: "Order Execution",

      text:
        "Review execution policies and potential slippage during volatile periods.",

      icon: Activity,
    },
    {
      title: "Regulation and Client Protection",

      text:
        "Verify the contracting legal entity and applicable regulatory protections.",

      icon: ShieldCheck,
    },
  ];

  return (
    <div className="!my-5 grid grid-cols-2 gap-2.5 sm:gap-3">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4"
          >
            <Icon
              size={23}
              className="mb-2 text-[#176ac8]"
            />

            <div className="text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">
              {item.title}
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              {item.text}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

function RelatedGoldArticles() {
  const articles = [
    {
      title:
        "How US Inflation Data Affects Gold Prices",

      href:
        LINKS.inflationGold,

      icon: BarChart3,
    },
    {
      title:
        "The Relationship Between Gold and the US Dollar",

      href:
        LINKS.goldDollar,

      icon: CircleDollarSign,
    },
    {
      title:
        "How Federal Reserve Decisions Affect Gold",

      href:
        LINKS.fedGold,

      icon: Landmark,
    },
    {
      title:
        "Gold Price Forecast 2027",

      href:
        LINKS.goldForecast,

      icon: TrendingUp,
    },
    {
      title:
        "Best Time to Trade Gold",

      href:
        LINKS.goldTradingTimes,

      icon: Clock3,
    },
    {
      title:
        "Gold Trading for Beginners",

      href:
        LINKS.goldBeginners,

      icon: Coins,
    },
  ];

  return (
    <Panel
      title="Related Gold Trading Research and Guides"
      icon={<Layers3 size={24} />}
    >
      <div className="grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-2 sm:p-4">
        {articles.map((article) => {
          const Icon = article.icon;

          return (
            <Link
              key={article.href}
              href={article.href}
              className="flex min-w-0 items-center gap-2.5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 !no-underline transition hover:bg-blue-50"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8]">
                <Icon size={21} />
              </span>

              <span className="min-w-0 flex-1 text-[12px] font-black leading-6 text-[#102747] sm:text-[13px]">
                {article.title}
              </span>

              <ArrowRight
                size={16}
                className="shrink-0 text-[#176ac8]"
              />
            </Link>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   KEY RESEARCH FINDINGS
========================================================= */

function ResearchFindings() {
  const items = [
    "Higher real Treasury yields may pressure gold by increasing its opportunity cost.",

    "Rising nominal yields do not necessarily mean that real yields are also rising.",

    "Gold and Treasury yields may rise together when fiscal concerns or independent demand drivers become more influential.",

    "The 10-year inflation-indexed Treasury yield is an important reference for gold fundamental analysis.",

    "US dollar movements and Federal Reserve expectations may dominate gold's performance during some periods.",

    "A comprehensive analysis should consider the reason yields are changing, the relevant time horizon and other sources of gold demand.",
  ];

  return (
    <Panel
      title="Key Research Findings"
      icon={<CheckCircle2 size={25} />}
    >
      <div className="space-y-3 p-3.5 sm:p-5">
        {items.map((item) => (
          <div
            key={item}
            className="flex items-start gap-2.5 rounded-lg bg-[#f3f7fb] p-3"
          >
            <CheckCircle2
              size={20}
              className="mt-0.5 shrink-0 text-[#14876b]"
            />

            <div className="text-[12px] font-bold leading-7 text-[#102747] sm:text-[13px]">
              {item}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   ARTICLE SOURCES
   NO EXTRA MAIN SECTION
========================================================= */

function ArticleSources() {
  return (
    <Panel
      title="Research Sources and Market Data"
      subtitle="Primary references used in this analysis"
      icon={<Landmark size={23} />}
      footer={
        <>
          Research prepared on December 15, 2026.
          Treasury yield observations are sourced
          from FRED, specifically DGS10 and DFII10.
          The discussion of gold's changing drivers
          since 2022 draws on World Gold Council
          research published in June 2025.
          Illustrative calculations, diagrams and
          economic scenarios were prepared by
          the Broker Alarab editorial team.
        </>
      }
    >
      <div className="space-y-2.5 p-3 sm:p-4">
        {SOURCES.map((source, index) => (
          <div
            key={source.url}
            className="rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3"
          >
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-w-0 items-start gap-3 !no-underline hover:text-[#176ac8]"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#102747] text-[12px] font-black !text-white">
                0{index + 1}
              </div>

              <div className="min-w-0 flex-1">
                <div className="text-[12px] font-black leading-6 text-[#176ac8] sm:text-[14px]">
                  {source.name}
                </div>

                <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                  {source.description}
                </div>

                <div className="mt-1 break-words text-[10px] text-slate-500">
                  {source.label}
                </div>
              </div>

              <ExternalLink
                size={16}
                className="mt-1 shrink-0 text-[#176ac8]"
              />
            </a>

            {index === 0 && (
              <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-200 pt-3">
                <a
                  href="https://fred.stlouisfed.org/series/DGS10"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md border border-blue-100 bg-white px-2.5 py-1.5 text-[11px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-50"
                >
                  DGS10 — Nominal Yield
                </a>

                <a
                  href="https://fred.stlouisfed.org/series/DFII10"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md border border-blue-100 bg-white px-2.5 py-1.5 text-[11px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-50"
                >
                  DFII10 — Real Yield
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "How do rising US Treasury yields affect gold prices?",

    answer:
      "Rising real Treasury yields may increase the opportunity cost of holding gold, potentially putting downward pressure on its price. However, gold can still rise if investment demand, central bank purchases, fiscal uncertainty or dollar weakness outweigh the effect of higher yields.",
  },
  {
    question:
      "Are gold and US Treasury yields always inversely correlated?",

    answer:
      "No. Gold often exhibits an inverse economic relationship with real Treasury yields, but this relationship is not constant. Inflation expectations, the US dollar, central bank demand and global risks can alter or offset its effect.",
  },
  {
    question:
      "Are nominal or real Treasury yields more important for gold?",

    answer:
      "Real yields are particularly useful because they reflect inflation-adjusted returns and help measure the opportunity cost of holding gold. However, nominal yields, real yields and inflation compensation should be examined together.",
  },
  {
    question:
      "Why does gold sometimes rise when Treasury yields increase?",

    answer:
      "Gold may rise alongside Treasury yields when higher yields reflect fiscal concerns, inflation expectations or changing government debt demand. Central bank purchases, geopolitical uncertainty and a weaker US dollar may also offset the traditional opportunity cost effect.",
  },
  {
    question:
      "Why is the US 10-year Treasury yield important for gold?",

    answer:
      "The US 10-year Treasury yield is a widely monitored benchmark for long-term financial conditions. The corresponding inflation-indexed Treasury yield provides a market-based measure of real yields, which is useful when comparing gold with income-generating assets.",
  },
  {
    question:
      "What is the difference between a Treasury bond price and its yield?",

    answer:
      "The bond price is the amount at which the security trades, while its yield represents the return associated with investing at that price. For a conventional fixed-coupon bond, prices and yields generally move in opposite directions when other conditions remain unchanged.",
  },
  {
    question:
      "Does a Federal Reserve interest rate cut always increase gold prices?",

    answer:
      "No. Expected rate cuts may already be reflected in market prices. Gold's reaction also depends on future monetary policy expectations, real Treasury yields, the US dollar and the difference between the announced decision and market expectations.",
  },
  {
    question:
      "What are Treasury Inflation-Protected Securities or TIPS?",

    answer:
      "TIPS are US Treasury securities whose principal is adjusted according to changes in consumer inflation under their issuance terms. Their market yields provide a useful measure of real interest rates for specific maturities, subject to liquidity and other market influences.",
  },
  {
    question:
      "Where can I track US Treasury yields for gold analysis?",

    answer:
      "FRED provides the DGS10 series for nominal 10-year Treasury yields and DFII10 for inflation-indexed 10-year Treasury yields. Financial data providers may also display reference symbols such as US10Y, US02Y and US30Y.",
  },
  {
    question:
      "Can Treasury yields alone predict gold prices?",

    answer:
      "No. Treasury yields are one part of a broader fundamental analysis framework. Gold prices also respond to currency movements, inflation expectations, investment flows, central bank demand and geopolitical risks. Historical relationships do not guarantee future market outcomes.",
  },
];

/* =========================================================
   FAQ STRUCTURED DATA
========================================================= */

function FAQStructuredData() {
  const schema = {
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
          schema
        ).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function TreasuryYieldsGoldPage() {
  const brokers =
    await getSelectedBrokers();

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
            US Treasury yields are among the
            most important economic indicators
            monitored by investors and traders
            when analysing gold prices.
            Higher real yields may increase
            the relative attractiveness of
            income-generating assets, while
            declining real yields can reduce
            the opportunity cost of holding gold.
          </Paragraph>

          <Paragraph>
            However, the relationship between
            Treasury yields and gold is not
            always straightforward.
            Gold can rise despite increasing
            bond yields, particularly when
            inflation expectations, financial
            uncertainty or central bank demand
            become more influential.
          </Paragraph>

          <Paragraph>
            In this Broker Alarab research
            article, we examine{" "}
            <Strong>
              how US Treasury yields affect gold prices
            </Strong>
            , explain the difference between
            nominal and real yields, and analyse
            the role of the US dollar, inflation
            and Federal Reserve policy using
            historical context, actual economic
            data and practical market scenarios.
          </Paragraph>
        </>
      }
    >

      {/* =================================================
          SECTION 01
      ================================================= */}

      <ArticleSection
        id="what-are-treasury-yields"
        eyebrow="US Treasury Market"
        title="What Are US Treasury Yields and How Are They Determined?"
      >
        <Paragraph>
          US Treasury securities are debt
          instruments issued by the United
          States government to finance its
          obligations and expenditure.
          Investors receive cash flows according
          to the security's issuance terms,
          including repayment at maturity.
        </Paragraph>

        <Paragraph>
          A Treasury yield represents the
          return associated with investing
          in a government security at its
          prevailing market price.
          Yields change as bond prices,
          inflation expectations, economic
          growth forecasts and monetary policy
          expectations evolve.
        </Paragraph>

        <SubHeading>
          Why Do Bond Yields Rise When Bond Prices Fall?
        </SubHeading>

        <Paragraph>
          When a conventional bond pays a
          fixed annual coupon, a lower market
          price means that the coupon represents
          a larger percentage of the purchase
          price. Conversely, a higher bond price
          reduces its current yield.
        </Paragraph>

        <BondPriceYieldExample />

        <Paragraph>
          Therefore, an increase in US Treasury
          yields should not be confused with
          an increase in Treasury bond prices.
          Higher yields often reflect declining
          bond prices as investors reassess
          inflation, interest rates or the
          compensation required to hold government
          debt.
        </Paragraph>

        <Note title="Bond Yield Is Not the Same as the Coupon Rate">
          A coupon is a payment determined by
          the security's issuance terms, while
          its market yield changes with its price.
          Treasury yields should also be
          distinguished from the official policy
          rate established by the Federal Reserve.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 02
      ================================================= */}

      <ArticleSection
        id="why-yields-affect-gold"
        eyebrow="Opportunity Cost"
        title="Why Do US Treasury Yields Affect Gold Prices?"
      >
        <Paragraph>
          Physical gold does not inherently
          generate regular interest payments
          like conventional interest-bearing
          bonds. Its financial return depends
          primarily on changes in its market
          value, after accounting for transaction
          and holding costs.
        </Paragraph>

        <Paragraph>
          When real Treasury yields increase,
          some investors may find income-generating
          assets more attractive relative to gold.
          The return that an investor could earn
          from an alternative asset is part of
          what economists describe as opportunity
          cost.
        </Paragraph>

        <YieldGoldRelationship />

        <SubHeading>
          A Practical Example of the Opportunity Cost of Gold
        </SubHeading>

        <Paragraph>
          Consider an investor comparing
          $10,000 held in gold with an alternative
          investment offering a hypothetical
          annual return of 4%.
          The alternative investment would
          generate $400 over one year before
          taxes and costs, while the value of
          gold would need to increase by the
          same amount to produce an equivalent
          nominal return before holding costs.
        </Paragraph>

        <Paragraph>
          This example does not establish
          that bonds are preferable to gold
          in every market environment.
          Investors may hold gold for
          diversification, liquidity or risk
          management purposes rather than
          regular income.
          Treasury securities and gold have
          different financial characteristics
          and risk exposures.
        </Paragraph>

        <Paragraph>
          It is also important to distinguish
          physical gold ownership from leveraged
          gold CFDs. Their financing costs,
          contract structures and risk profiles
          differ significantly.
          Read our comparison of{" "}
          <InternalLink href={LINKS.goldPhysical}>
            gold trading versus physical gold
          </InternalLink>{" "}
          for a more detailed explanation.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 03
      ================================================= */}

      <ArticleSection
        id="nominal-vs-real-yields"
        eyebrow="Real Yields and Inflation"
        title="What Is the Difference Between Nominal and Real Treasury Yields?"
      >
        <Paragraph>
          Distinguishing nominal yields from
          real yields is essential for understanding
          the relationship between gold and
          US government bonds.
          A higher nominal yield does not
          necessarily improve an investor's
          inflation-adjusted return.
        </Paragraph>

        <SubHeading>
          What Is a Nominal Treasury Yield?
        </SubHeading>

        <Paragraph>
          A nominal yield is expressed in
          monetary terms without directly
          adjusting for inflation.
          When financial news refers to the
          US 10-year Treasury yield, it usually
          refers to the nominal benchmark
          commonly represented by US10Y.
        </Paragraph>

        <SubHeading>
          What Is a Real Treasury Yield?
        </SubHeading>

        <Paragraph>
          A real yield accounts for the
          effect of inflation on purchasing
          power.
          An approximate expected real yield
          can be calculated by subtracting
          expected inflation over the corresponding
          period from the nominal yield.
        </Paragraph>

        <RealYieldFormula />

        <RealYieldScenarioTable />

        <Paragraph>
          In the second scenario, the nominal
          yield rises from 4.5% to 5%, but
          expected inflation increases from
          3% to 4%.
          The approximate real yield therefore
          declines from 1.5% to 1%.
        </Paragraph>

        <Paragraph>
          Conversely, a falling nominal yield
          can coexist with a rising real yield
          when inflation expectations decline
          more rapidly.
          This is one reason why gold may
          react differently from what a trader
          would expect by monitoring nominal
          Treasury yields alone.
        </Paragraph>

        <SubHeading>
          Why Are TIPS Yields Important for Gold?
        </SubHeading>

        <Paragraph>
          Treasury Inflation-Protected Securities,
          commonly known as TIPS, are US government
          securities whose principal is adjusted
          for changes in consumer inflation
          according to their issuance terms.
          Their market yields provide a useful
          reference for real interest rates.
        </Paragraph>

        <Paragraph>
          The FRED series DFII10 measures
          the inflation-indexed Treasury
          yield at a constant maturity of
          ten years.
          It provides a market-based reference
          instead of comparing a ten-year
          nominal Treasury yield with the
          current annual consumer inflation rate.
        </Paragraph>

        <Note title="Breakeven Inflation Is Not a Guaranteed Inflation Forecast">
          The difference between nominal and
          inflation-indexed Treasury yields
          represents market-implied inflation
          compensation. It also reflects
          inflation risk premiums and relative
          liquidity conditions, so it should
          not be interpreted as a precise
          forecast of future consumer inflation.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 04
      ================================================= */}

      <ArticleSection
        id="treasury-maturities"
        eyebrow="Treasury Maturities"
        title="Which Matters Most for Gold: 2-Year, 10-Year or 30-Year Treasury Yields?"
      >
        <Paragraph>
          US Treasury securities are issued
          across a range of maturities.
          Different points on the yield
          curve reflect different aspects
          of monetary policy, inflation
          expectations, economic growth
          and government financing conditions.
        </Paragraph>

        <TreasuryMaturityCards />

        <SubHeading>
          Why Do Gold Traders Focus on the 10-Year Treasury Yield?
        </SubHeading>

        <Paragraph>
          The 10-year Treasury yield is
          an important benchmark for broader
          financial conditions.
          Its inflation-indexed counterpart
          provides a useful reference for
          assessing the real opportunity cost
          of holding gold over a longer horizon.
        </Paragraph>

        <Paragraph>
          However, the 10-year yield does not
          necessarily dominate every trading
          session.
          Shorter-term Treasury yields may
          respond more directly to unexpected
          inflation releases, employment figures
          or changes in the expected path
          of Federal Reserve policy.
        </Paragraph>

        <SubHeading>
          What Can the Treasury Yield Curve Tell Us?
        </SubHeading>

        <Paragraph>
          The difference between 10-year and
          2-year Treasury yields can provide
          additional information about growth
          expectations, future policy rates
          and term premiums.
          Changes in the slope of the yield
          curve may therefore reflect significant
          changes in market expectations.
        </Paragraph>

        <Paragraph>
          A steepening or inversion of the
          yield curve alone does not establish
          whether gold should rise or fall.
          It is necessary to determine whether
          the change was caused by rising
          long-term yields, falling short-term
          yields or a combination of both.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 05
      ================================================= */}

      <ArticleSection
        id="gold-dollar-yields"
        eyebrow="Gold, Dollar and Treasury Markets"
        title="The Relationship Between Treasury Yields, the US Dollar and Gold"
      >
        <Paragraph>
          Treasury yields do not operate
          independently of the foreign
          exchange market.
          Higher relative yields on US
          dollar-denominated assets may
          increase their attractiveness
          compared with alternatives in
          other economies.
        </Paragraph>

        <Paragraph>
          This may contribute to increased
          demand for the US dollar, creating
          another transmission channel to
          gold prices.
          Nevertheless, currency performance
          also depends on global monetary
          policy, capital flows and demand
          for liquidity.
        </Paragraph>

        <GoldDollarYieldDiagram />

        <Paragraph>
          When real Treasury yields rise
          alongside the dollar, gold may
          face pressure from two related
          mechanisms.
          Higher yields increase the relative
          opportunity cost of holding gold,
          while dollar strength may make
          dollar-priced gold more expensive
          for holders of other currencies.
        </Paragraph>

        <Paragraph>
          If Treasury yields rise while
          the dollar weakens, the interpretation
          becomes more complex.
          The increase in yields may reflect
          government debt supply, a higher
          term premium or changing demand
          for US assets rather than stronger
          growth expectations alone.
        </Paragraph>

        <Paragraph>
          For a more detailed examination
          of the currency channel, read our
          research on the{" "}
          <InternalLink href={LINKS.goldDollar}>
            relationship between gold and the
            US dollar index
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 06
      ================================================= */}

      <ArticleSection
        id="rising-falling-yields"
        eyebrow="Treasury Yield Direction"
        title="What Happens to Gold When US Treasury Yields Rise or Fall?"
      >
        <Paragraph>
          The impact of changing Treasury
          yields depends heavily on the
          reasons behind the movement.
          Higher yields caused by strong
          economic growth and tighter
          monetary policy may affect gold
          differently from higher yields
          caused by weak government bond
          demand or fiscal uncertainty.
        </Paragraph>

        <YieldDirectionCards />

        <SubHeading>
          When Are Rising Treasury Yields Negative for Gold?
        </SubHeading>

        <Paragraph>
          Gold may face downward pressure
          when real yields increase because
          of higher interest rate expectations
          or falling expected inflation.
          This pressure can become more
          pronounced if the US dollar
          strengthens and demand for safe-haven
          assets remains limited.
        </Paragraph>

        <SubHeading>
          When Are Falling Treasury Yields Supportive of Gold?
        </SubHeading>

        <Paragraph>
          Gold may benefit from declining
          real yields when the relative
          attractiveness of interest-bearing
          assets decreases.
          Dollar weakness and increasing
          investment demand can reinforce
          this effect.
        </Paragraph>

        <WarningBox title="Yield Direction Alone Is Not a Gold Trading Signal">
          Gold may decline alongside falling
          yields during periods of liquidity-driven
          selling. It can also rise alongside
          increasing yields when other sources
          of demand dominate the market.
          The economic reason for the yield
          movement is therefore important.
        </WarningBox>
      </ArticleSection>

      {/* =================================================
          SECTION 07
      ================================================= */}

      <ArticleSection
        id="gold-rising-with-yields"
        eyebrow="Beyond the Traditional Relationship"
        title="Why Does Gold Sometimes Rise Despite Higher US Treasury Yields?"
      >
        <Paragraph>
          The traditional relationship
          between gold and real yields
          is supported by the concept of
          opportunity cost, but it does
          not fully explain every period
          of gold market performance.
        </Paragraph>

        <Paragraph>
          World Gold Council research
          published in June 2025 noted
          that other drivers had increasingly
          offset the inverse relationship
          between gold and real rates
          since 2022.
          These included central bank buying
          and investor demand associated
          with economic and financial risks.
        </Paragraph>

        <GoldResilienceFactors />

        <SubHeading>
          How Can US Debt Concerns Increase Both Gold Prices and Treasury Yields?
        </SubHeading>

        <Paragraph>
          Investors may require higher
          compensation to hold long-term
          government debt when concerns
          increase about bond supply,
          future fiscal conditions or
          uncertainty surrounding longer-term
          financial returns.
        </Paragraph>

        <Paragraph>
          At the same time, demand for
          gold may increase because directly
          owned physical gold is not itself
          a debt obligation issued by a
          government or company.
          Under these circumstances, Treasury
          yields and gold prices can rise
          simultaneously.
        </Paragraph>

        <Paragraph>
          This does not mean that rising
          government debt automatically
          increases gold prices, nor does
          it establish that a financial
          crisis is imminent.
          It demonstrates why higher yields
          must be interpreted in the context
          of their underlying economic drivers.
        </Paragraph>

        <Note title="The Important Question Is Why Yields Are Rising">
          Similar increases in Treasury yields
          can result from different combinations
          of monetary policy expectations,
          inflation compensation, term premiums
          and fiscal uncertainty.
          Each combination may carry different
          implications for gold.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 08
      ================================================= */}

      <ArticleSection
        id="inflation-fed-yields"
        eyebrow="Inflation and Monetary Policy"
        title="How Inflation and Federal Reserve Decisions Affect Treasury Yields and Gold"
      >
        <Paragraph>
          US Treasury yields reflect investor
          expectations surrounding the future
          path of interest rates and inflation.
          New economic information can change
          these expectations, affecting
          government bond prices, currency
          markets and gold.
        </Paragraph>

        <EconomicImpactTable />

        <SubHeading>
          Why Can Gold Fall After a Federal Reserve Rate Cut?
        </SubHeading>

        <Paragraph>
          Financial markets frequently
          incorporate expected policy decisions
          before their official announcement.
          If investors have already anticipated
          an interest rate cut, much of its
          expected impact may already be
          reflected in gold and Treasury
          prices.
        </Paragraph>

        <Paragraph>
          The Federal Reserve may lower
          its policy rate while simultaneously
          indicating that future cuts are
          likely to be less extensive than
          investors previously expected.
          Some Treasury yields may consequently
          rise despite the reduction in the
          official interest rate.
        </Paragraph>

        <Paragraph>
          The policy statement, economic
          projections and subsequent press
          conference can therefore be as
          important as the announced rate
          decision itself.
        </Paragraph>

        <Paragraph>
          Broker Alarab's{" "}
          <InternalLink href={LINKS.interestRates}>
            central bank interest rate tracker
          </InternalLink>{" "}
          allows international traders to
          follow monetary policy developments,
          while our study of{" "}
          <InternalLink href={LINKS.fedGold}>
            how Federal Reserve decisions affect gold
          </InternalLink>{" "}
          examines the metal's historical
          reactions to monetary policy announcements.
        </Paragraph>

        <Paragraph>
          Our separate research on{" "}
          <InternalLink href={LINKS.inflationGold}>
            how US inflation data affects gold prices
          </InternalLink>{" "}
          explores why demand for inflation
          protection and changes in real
          interest rates can produce different
          market outcomes.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 09
      ================================================= */}

      <ArticleSection
        id="historical-analysis"
        eyebrow="Historical Analysis and Market Data"
        title="Historical Analysis of Gold and US Treasury Yields"
      >
        <Paragraph>
          Financial markets have experienced
          several distinct economic environments
          in recent years, including monetary
          easing, elevated inflation, rising
          interest rates and renewed attention
          to long-term government financing risks.
        </Paragraph>

        <Paragraph>
          Reviewing these periods helps explain
          why Treasury yields have not maintained
          a constant relationship with gold
          over time.
          The relative importance of monetary
          conditions, currency movements and
          investment demand can change
          substantially between market regimes.
        </Paragraph>

        <HistoricalAnalysis />

        <SubHeading>
          What Do December 2026 Treasury Yield Data Show?
        </SubHeading>

        <Paragraph>
          Federal Reserve data published
          through FRED show that the nominal
          10-year Treasury yield reached
          4.86% on December 14, 2026,
          while the corresponding inflation-indexed
          yield stood at 2.78%.
        </Paragraph>

        <CurrentYieldSnapshot />

        <TreasuryYieldsChart />

        <SubHeading>
          Broker Alarab's Analysis of the Data
        </SubHeading>

        <Paragraph>
          Between December 8 and December 14,
          2026, the nominal 10-year Treasury
          yield declined from 5.01% to 4.86%,
          representing a decrease of 15 basis
          points.
        </Paragraph>

        <Paragraph>
          During the same five-session period,
          the real 10-year Treasury yield
          declined from 2.88% to 2.78%,
          a decrease of 10 basis points.
          The calculated breakeven inflation
          spread also narrowed from 2.13%
          to 2.08%, a decline of five basis points.
        </Paragraph>

        <Paragraph>
          This decomposition demonstrates
          that the decline in nominal yields
          was not attributable to changes
          in real yields alone.
          Both real yields and inflation
          compensation contributed to the
          observed movement.
        </Paragraph>

        <Paragraph>
          From an opportunity cost perspective,
          declining real yields may be
          supportive of gold if other
          factors remain unchanged.
          However, these observations do
          not establish that gold actually
          increased during the same period,
          because the corresponding gold
          and US dollar price series are
          not included in this comparison.
        </Paragraph>

        <Note title="Research Methodology and Limitations">
          This analysis presents verified daily
          Treasury yield observations across
          five trading sessions, calculated
          changes in basis points and a
          qualitative historical review.
          No statistical correlation coefficient
          between gold and Treasury yields
          has been calculated.
          The charts should not be interpreted
          as a validated gold price forecasting model.
        </Note>

        <GoldBrokersBanner />
      </ArticleSection>

      {/* =================================================
          SECTION 10
      ================================================= */}

      <ArticleSection
        id="gold-economic-scenarios"
        eyebrow="Gold Fundamental Analysis Matrix"
        title="6 Economic Scenarios and Their Potential Impact on Gold Prices"
      >
        <Paragraph>
          A more comprehensive approach
          to gold fundamental analysis
          considers the direction of real
          Treasury yields, the strength of
          the US dollar and the economic
          conditions responsible for these
          movements.
        </Paragraph>

        <Paragraph>
          The Broker Alarab analysis matrix
          below illustrates six hypothetical
          market environments and how their
          underlying economic factors may
          interact in the gold market.
        </Paragraph>

        <EconomicScenarioMatrix />

        <SubHeading>
          Practical Example: Rising Inflation and Rising Treasury Yields
        </SubHeading>

        <Paragraph>
          Assume that a US inflation report
          exceeds market expectations,
          contributing to an increase in
          the nominal 10-year Treasury
          yield from 4.5% to 4.7%.
        </Paragraph>

        <Paragraph>
          If breakeven inflation simultaneously
          rises from 2.3% to 2.6%,
          the implied real yield declines
          from 2.2% to 2.1%.
          Although the nominal yield increases
          by 20 basis points, the calculated
          real yield decreases by 10 basis points.
        </Paragraph>

        <YieldDivergenceExample />

        <Paragraph>
          This hypothetical situation
          demonstrates why monitoring nominal
          Treasury yields alone can lead to
          an incomplete interpretation of
          the economic environment surrounding
          gold prices.
        </Paragraph>

        <Paragraph>
          The higher nominal yield initially
          appears negative for gold, but
          the declining real yield indicates
          that its inflation-adjusted
          opportunity cost has decreased
          in this particular example.
          The actual gold price response
          would still depend on dollar
          movements and investment demand.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 11
      ================================================= */}

      <ArticleSection
        id="monitoring-treasury-yields"
        eyebrow="Practical Market Monitoring"
        title="How to Monitor US Treasury Yields and Analyse Gold Prices"
      >
        <Paragraph>
          Gold traders can develop a more
          structured approach to fundamental
          analysis by monitoring a small
          group of complementary indicators.
          The objective is not to follow
          every economic statistic, but to
          identify the variables most relevant
          to a particular market movement.
        </Paragraph>

        <GoldMonitoringIndicators />

        <SubHeading>
          How to Interpret Gold's Reaction to Economic News
        </SubHeading>

        <Paragraph>
          Ahead of major economic announcements,
          markets generally develop expectations
          about the likely outcome.
          When the figures are released,
          the difference between actual
          results and consensus expectations
          may be more important than the
          headline reading in isolation.
        </Paragraph>

        <GoldAnalysisWorkflow />

        <Paragraph>
          If real Treasury yields and the
          US dollar rise together but gold
          remains strong, alternative demand
          drivers may be exerting a greater
          influence on the market.
          These can include changes in
          investment positioning, official-sector
          demand or the perception of
          global economic risks.
        </Paragraph>

        <SubHeading>
          Why the Analysis Timeframe Matters
        </SubHeading>

        <Paragraph>
          The relationship between gold
          and Treasury yields observed
          during the first minutes after
          an economic release may differ
          from the relationship observed
          over several months.
        </Paragraph>

        <Paragraph>
          Daily FRED observations do not
          necessarily represent the precise
          intraday yield available when a
          particular transaction is executed.
          Traders should distinguish
          historical economic data from
          live market quotations.
        </Paragraph>

        <Paragraph>
          International traders across
          the United Kingdom, Australia,
          Indonesia, Malaysia, Thailand,
          Vietnam, the Philippines, Singapore
          and African markets should also
          account for local time differences
          when following US economic releases.
          An important announcement may
          occur outside normal local
          business hours.
        </Paragraph>

        <Paragraph>
          Historical comparisons should
          use consistent observation periods,
          compatible pricing conventions
          and appropriately aligned trading
          dates.
          Differences in market closing
          times, public holidays and data
          collection can otherwise distort
          the apparent relationship.
        </Paragraph>

        <MarketToolsCTA />

        <Paragraph>
          You can also explore our research
          on the{" "}
          <InternalLink href={LINKS.goldTradingTimes}>
            best time to trade gold
          </InternalLink>{" "}
          to understand how market activity
          and volatility differ across
          Asian, European and US trading
          sessions.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 12
      ================================================= */}

      <ArticleSection
        id="gold-trading-brokers"
        eyebrow="Gold Trading Brokers"
        title="Comparing Gold Trading Brokers During Treasury Yield Volatility"
      >
        <Paragraph>
          Gold traders frequently monitor
          Federal Reserve decisions, Treasury
          yields and major economic releases.
          However, understanding fundamental
          price drivers does not eliminate
          the importance of trading costs,
          execution policies and account
          conditions.
        </Paragraph>

        <Paragraph>
          During volatile market periods,
          gold spreads, available liquidity,
          execution prices and margin
          requirements may change.
          Comparing brokers solely on their
          advertised minimum spreads may
          therefore provide an incomplete
          picture of actual trading conditions.
        </Paragraph>

        <GoldBrokerConditions />

        <FeaturedGoldBrokers
          brokers={brokers}
        />

        <Paragraph>
          Available trading conditions can
          differ across jurisdictions and
          legal entities.
          International traders in the
          United Kingdom, Australia, South
          Africa, Kenya, Nigeria, Ghana and
          Southeast Asian markets should
          confirm the terms applicable to
          their own residence and account,
          including the availability and
          regulatory treatment of gold CFDs.
        </Paragraph>

        <Paragraph>
          Broker Alarab provides a detailed{" "}
          <InternalLink href={LINKS.compareAccounts}>
            trading account comparison tool
          </InternalLink>{" "}
          and a{" "}
          <InternalLink href={LINKS.licenses}>
            broker regulatory licence directory
          </InternalLink>{" "}
          to help readers examine account
          features and applicable regulatory
          arrangements.
        </Paragraph>

        <Paragraph>
          Rapid changes in gold prices
          following economic announcements
          can create substantial financial
          losses for excessively leveraged
          accounts.
          Our guide to the{" "}
          <InternalLink href={LINKS.leverageRisk}>
            risks of high leverage in forex trading
          </InternalLink>{" "}
          explains how market exposure,
          account equity and position size
          affect potential losses.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 13
      ================================================= */}

      <ArticleSection
        id="conclusion"
        eyebrow="Research Conclusion"
        title="Broker Alarab's Conclusion on Treasury Yields and Gold Prices"
      >
        <Paragraph>
          US Treasury yields are an important
          component of gold fundamental
          analysis, but they cannot independently
          determine the future direction
          of gold prices.
          Real Treasury yields are especially
          useful because they provide a
          market-based reference for
          inflation-adjusted returns.
        </Paragraph>

        <Paragraph>
          The central analytical principle
          is that understanding why yields
          are changing can be more informative
          than simply observing their direction.
          Yield increases associated with
          tighter monetary policy may carry
          different implications from those
          associated with higher government
          debt supply or fiscal uncertainty.
        </Paragraph>

        <ResearchFindings />

        <Paragraph>
          Monitoring Treasury yields is
          most useful when combined with
          a broader understanding of currency
          movements, inflation expectations,
          monetary policy and investment
          demand.
          These indicators can help explain
          the economic environment surrounding
          gold without providing guaranteed
          signals about its future price.
        </Paragraph>

        <RelatedGoldArticles />
      </ArticleSection>

      {/* =================================================
          SECTION 14
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Frequently Asked Questions About US Treasury Yields and Gold"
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

        <ArticleSources />

        <div className="!my-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 sm:p-4">
          <AlertTriangle
            size={22}
            className="mt-1 shrink-0 text-amber-700"
          />

          <div className="text-[11px] leading-6 text-amber-900 sm:text-[12px] sm:leading-7">
            <strong>
              Risk Disclaimer:
            </strong>{" "}

            This research is provided for
            educational and analytical
            purposes only. It does not
            constitute a recommendation
            to buy or sell gold or open
            a trading position.
            Historical market relationships
            do not guarantee future results.
            Trading gold through leveraged
            contracts for difference involves
            significant financial risk and
            may result in the loss of some
            or all invested capital.
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}

/* =========================================================
   END ARTICLE
========================================================= */