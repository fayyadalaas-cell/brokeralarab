
import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Coins,
  ChartCandlestick,
  TrendingUp,
  TrendingDown,
  Scale,
  Wallet,
  ShieldCheck,
  Calculator,
  Clock3,
  Landmark,
  ArrowRight,
  ArrowLeftRight,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  BookOpen,
  Layers3,
  LockKeyhole,
  Globe2,
  BarChart3,
  Info,
  Star,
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
   ENGLISH ARTICLE — GOLD TRADING VS PHYSICAL GOLD
========================================================= */

export const revalidate = 3600;

const SLUG = "gold-trading-vs-physical-gold";

const HERO_IMAGE =
  "/articles/gold-trading-vs-physical-gold.webp";

const CATEGORY = "Trading Education";

const CATEGORY_HREF = "/en/learn-trading";

const ARTICLE = {
  title:
    "Gold Trading vs. Buying Gold Bars: Which Is Better?",

  seoTitle:
    "Gold Trading vs. Physical Gold: Which Is Better?",

  shortTitle:
    "Gold Trading vs. Physical Gold",

  titleMain:
    "Gold Trading vs. Buying Gold Bars:",

  titleHighlight:
    "Which Is Better?",

  description:
    "Compare gold trading and physical gold investment, including gold bars, XAUUSD CFDs, leverage, trading costs, potential profits, losses and long-term investment risks.",

  subcategory: CATEGORY,

  articleType:
    "Gold Investment and Trading Guide",

  breadcrumb:
    "Gold Trading vs. Physical Gold",

  author:
    "Broker Alarab Editorial Team",

  published:
    "2026-12-14",

  modified:
    "2026-12-14",

  heroAlt:
    "Comparison of physical gold bars and online XAUUSD gold trading, illustrating gold investment, trading platforms and financial market exposure",

  heroCaption:
    "An educational comparison of physical gold ownership and gold CFD trading, including investment costs, leverage and financial risks.",
};

/* =========================================================
   VERIFIED INTERNAL LINKS
========================================================= */

const LINKS = {
  goldBrokers:
    "/en/best-brokers/gold",

  commodities:
    "/en/best-brokers/commodities",

  goldBeginners:
    "/en/articles/gold-trading-for-beginners",

  goldProfit:
    "/en/articles/gold-trading-profit-loss-calculation",

  goldForecast:
    "/en/articles/gold-price-forecast-2027",

  goldTradingTime:
    "/en/articles/best-time-to-trade-gold",

  goldInflation:
    "/en/articles/us-inflation-impact-on-gold",

  goldInterestRates:
    "/en/articles/gold-reaction-fed-decisions",

  margin:
    "/en/tools/margin-calculator",

  leverage:
    "/en/tools/leverage-calculator",

  pip:
    "/en/tools/pip-calculator",

  risk:
    "/en/tools/risk-calculator",

  economicCalendar:
    "/en/tools/economic-calendar",

  compare:
    "/en/compare",

  licenses:
    "/en/licenses",

  verifyLicense:
    "/en/articles/how-to-verify-forex-broker-license",

  malaysia:
    "/en/best-brokers/malaysia",

  indonesia:
    "/en/best-brokers/indonesia",

  thailand:
    "/en/best-brokers/thailand",

  singapore:
    "/en/best-brokers/singapore",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const sources = [
  {
    title:
      "World Gold Council — How to Invest in Gold",

    url:
      "https://www.gold.org/goldhub/how-to-invest",
  },
  {
    title:
      "Financial Conduct Authority (FCA) — Contracts for Difference",

    url:
      "https://www.fca.org.uk/firms/contract-for-differences",
  },
];

/* =========================================================
   SEO CONFIGURATION
========================================================= */

const ARTICLE_KEYWORDS = [
  "gold trading vs physical gold",
  "gold trading vs buying gold bars",
  "physical gold vs gold CFDs",
  "buying gold vs trading gold",
  "is gold trading better than buying gold",
  "gold bars investment",
  "physical gold investment",
  "online gold trading",
  "XAUUSD trading",
  "gold CFD trading",
  "gold trading leverage",
  "gold trading risks",
  "gold investment costs",
  "gold bullion investment",
  "gold bars vs gold ETF",
  "gold bars vs gold jewelry",
  "gold investment for beginners",
  "long term gold investment",
  "short term gold trading",
  "gold investment Malaysia",
  "gold investment Indonesia",
  "gold trading Thailand",
  "gold investment Singapore",
  "gold trading UAE",
  "gold trading Saudi Arabia",
  "best gold trading brokers",
];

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
    "Gold",
    "Gold Bullion",
    "Physical Gold",
    "Gold Trading",
    "XAUUSD",
    "Gold CFDs",
    "Gold Investment",
    "Financial Leverage",
    "Risk Management",
  ],

  keywords: ARTICLE_KEYWORDS,

  about: [
    {
      "@type": "Thing",
      name: "Gold",
    },
    {
      "@type": "Thing",
      name: "Physical Gold",
    },
    {
      "@type": "Thing",
      name: "Gold Bullion",
    },
    {
      "@type": "Thing",
      name: "Gold Trading",
    },
    {
      "@type": "Thing",
      name: "XAU/USD",
    },
    {
      "@type": "Thing",
      name: "Contracts for Difference",
    },
    {
      "@type": "Thing",
      name: "Financial Leverage",
    },
    {
      "@type": "Thing",
      name: "Gold Exchange Traded Funds",
    },
  ],

  sources,
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "gold-trading-vs-buying",
    label: "Gold Trading vs. Physical Gold",
  },
  {
    id: "physical-gold-investment",
    label: "How Physical Gold Investment Works",
  },
  {
    id: "gold-cfd-trading",
    label: "How XAUUSD Gold Trading Works",
  },
  {
    id: "gold-comparison",
    label: "Physical Gold vs. CFDs Comparison",
  },
  {
    id: "profit-loss-comparison",
    label: "Profit and Loss Examples",
  },
  {
    id: "gold-leverage",
    label: "Gold Trading Leverage and Margin",
  },
  {
    id: "gold-investment-costs",
    label: "Investment and Trading Costs",
  },
  {
    id: "long-term-gold-investment",
    label: "Long-Term Gold Investment",
  },
  {
    id: "short-term-gold-trading",
    label: "Short-Term Gold Trading",
  },
  {
    id: "gold-bars-jewelry-etf",
    label: "Gold Bars, Jewelry and ETFs",
  },
  {
    id: "gold-international-markets",
    label: "Gold Investment by Country",
  },
  {
    id: "gold-trading-brokers",
    label: "Gold Trading Brokers",
  },
  {
    id: "choose-gold-investment",
    label: "Choosing the Right Gold Investment",
  },
  {
    id: "conclusion",
    label: "Conclusion",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
  {
    id: "sources",
    label: "Official Sources",
  },
];

/* =========================================================
   SUPABASE — SELECTED GOLD BROKERS
========================================================= */

const SELECTED_BROKERS = [
  {
    slug: "pu-prime",

    sponsored: true,

    description:
      "Review available gold trading accounts, XAUUSD contract specifications, spreads, margin requirements and the legal entity responsible for your account.",
  },
  {
    slug: "icmarkets",

    sponsored: false,

    description:
      "Compare trading account structures, execution costs and available platforms. Verify gold contract specifications, commissions and overnight financing conditions.",
  },
  {
    slug: "exness",

    sponsored: false,

    description:
      "Explore available trading accounts and gold trading conditions, including minimum position sizes, margin requirements and applicable leverage restrictions.",
  },
];

type BrokerData = {
  id: number;
  slug: string | null;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

type SelectedBrokerData = BrokerData & {
  sponsored: boolean;
  description: string;
};

async function getGoldBrokers(): Promise<
  SelectedBrokerData[]
> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(`
        id,
        slug,
        name,
        name_en,
        logo,
        rating,
        real_account_url
      `)
      .in(
        "slug",
        SELECTED_BROKERS.map((broker) => broker.slug)
      )
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {
      console.error(
        "[Gold Trading vs Physical Gold EN] Brokers:",
        error.message
      );

      return [];
    }

    const rows = (data ?? []) as BrokerData[];

    return SELECTED_BROKERS.flatMap((selected) => {
      const broker = rows.find(
        (row) => row.slug === selected.slug
      );

      if (!broker) return [];

      return [
        {
          ...broker,
          sponsored: selected.sponsored,
          description: selected.description,
        },
      ];
    });
  } catch (error) {
    console.error(
      "[Gold Trading vs Physical Gold EN] Request failed:",
      error
    );

    return [];
  }
}

/* =========================================================
   SHARED FORMATTING
========================================================= */

function usd(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  }).format(value);
}

function signedUsd(value: number) {
  return `${value >= 0 ? "+" : "−"}${usd(
    Math.abs(value)
  )}`;
}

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

function Money({
  value,
  signed = false,
}: {
  value: number;
  signed?: boolean;
}) {
  return (
    <span
      dir="ltr"
      className="inline-block whitespace-nowrap tabular-nums"
    >
      {signed ? signedUsd(value) : usd(value)}
    </span>
  );
}

/* =========================================================
   QUICK ANSWER
========================================================= */

function QuickAnswer() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <div className="flex items-center gap-2 bg-[#102747] px-4 py-3.5 text-white sm:px-5">
        <Scale
          size={22}
          className="shrink-0 text-[#e8bd64]"
        />

        <span className="text-[15px] font-black sm:text-[17px]">
          Quick Answer: Which Is Better?
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-2 sm:p-4">
        <div className="rounded-xl border border-[#ead9ad] bg-[#fffbf0] p-4">
          <div className="flex items-center gap-2 text-[16px] font-black text-[#8c621d]">
            <Coins size={23} className="shrink-0" />

            Buying Physical Gold
          </div>

          <p className="!mb-0 !mt-2 text-[13px] leading-7 text-slate-700 sm:text-[14px]">
            Generally aligned with investors seeking
            direct ownership of gold and long-term
            holding without leveraged margin requirements
            or margin-related forced liquidation.
          </p>

          <div className="mt-3 border-t border-[#ead9ad] pt-3 text-[12px] font-bold text-[#8c621d]">
            Direct ownership of the metal
          </div>
        </div>

        <div className="rounded-xl border border-blue-200 bg-[#f1f7fd] p-4">
          <div className="flex items-center gap-2 text-[16px] font-black text-[#176ac8]">
            <ChartCandlestick
              size={23}
              className="shrink-0"
            />

            Online Gold Trading
          </div>

          <p className="!mb-0 !mt-2 text-[13px] leading-7 text-slate-700 sm:text-[14px]">
            Provides exposure to rising and falling
            gold prices without owning the metal,
            but requires an understanding of contract
            sizes, trading costs and leveraged risk.
          </p>

          <div className="mt-3 border-t border-blue-200 pt-3 text-[12px] font-bold text-[#176ac8]">
            Financial exposure to price movements
          </div>
        </div>
      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] px-4 py-3 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
        Neither approach is universally better.
        The appropriate choice depends on investment
        objectives, time horizon, available capital,
        ownership preferences and risk tolerance.
      </div>
    </div>
  );
}

/* =========================================================
   PHYSICAL GOLD INVESTMENT PROCESS
========================================================= */

function GoldInvestmentSteps() {
  const steps = [
    {
      title: "Buy Gold",

      description:
        "Select the weight, purity and dealer. Pay the underlying gold value plus applicable premiums and charges.",

      icon: Coins,
    },
    {
      title: "Store Gold",

      description:
        "Keep the gold securely and consider storage, insurance and verification costs where applicable.",

      icon: LockKeyhole,
    },
    {
      title: "Sell Gold",

      description:
        "Sell the gold at an available dealer or market price, after any applicable discounts and transaction costs.",

      icon: Wallet,
    },
  ];

  return (
    <div className="!my-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
      {steps.map((step, index) => {
        const Icon = step.icon;

        return (
          <div
            key={step.title}
            className="rounded-xl border border-[#dce6ef] bg-white p-4"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#fff4dc] text-[#a6782b]">
                <Icon size={19} />
              </span>

              <span className="text-[14px] font-black text-[#102747]">
                {index + 1}. {step.title}
              </span>
            </div>

            <p className="!mb-0 !mt-2 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {step.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   RESPONSIVE COMPARISON TABLE
========================================================= */

type ComparisonRow = {
  label: string;
  physical: string;
  trading: string;
};

function ComparisonTable({
  rows,
  title,
}: {
  rows: ComparisonRow[];
  title: string;
}) {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <div className="flex items-center gap-2 bg-[#102747] px-4 py-3.5 text-white">
        <Scale
          size={20}
          className="shrink-0 text-[#e8bd64]"
        />

        <span className="text-[14px] font-black sm:text-[16px]">
          {title}
        </span>
      </div>

      {/* Desktop */}

      <div className="hidden md:block">
        <table className="w-full table-fixed border-collapse text-left">
          <thead>
            <tr>
              <th className="w-[25%] bg-[#edf3f9] p-3.5 text-[13px] font-black text-[#102747]">
                Comparison
              </th>

              <th className="w-[37.5%] bg-[#fff4dc] p-3.5 text-[14px] font-black text-[#8c621d]">
                <span className="flex items-center gap-2">
                  <Coins
                    size={19}
                    className="shrink-0"
                  />

                  Physical Gold
                </span>
              </th>

              <th className="w-[37.5%] bg-[#eaf3fd] p-3.5 text-[14px] font-black text-[#176ac8]">
                <span className="flex items-center gap-2">
                  <ChartCandlestick
                    size={19}
                    className="shrink-0"
                  />

                  Gold CFDs
                </span>
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr
                key={row.label}
                className={`border-t border-slate-200 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f8fafc]"
                }`}
              >
                <th
                  scope="row"
                  className="p-3.5 align-top text-[13px] font-black leading-7 text-[#102747]"
                >
                  {row.label}
                </th>

                <td className="border-l border-slate-100 p-3.5 align-top text-[13px] leading-7 text-slate-700">
                  {row.physical}
                </td>

                <td className="border-l border-slate-100 p-3.5 align-top text-[13px] leading-7 text-slate-700">
                  {row.trading}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile */}

      <div className="divide-y divide-slate-200 md:hidden">
        {rows.map((row) => (
          <div key={row.label}>
            <div className="bg-[#edf3f9] px-3.5 py-2.5 text-[13px] font-black text-[#102747]">
              {row.label}
            </div>

            <div className="grid grid-cols-2 divide-x divide-slate-200">
              <div className="min-w-0 bg-[#fffcf5] p-3">
                <div className="mb-1 flex items-center gap-1.5 text-[11px] font-black text-[#9a7029]">
                  <Coins
                    size={15}
                    className="shrink-0"
                  />

                  Physical Gold
                </div>

                <div className="break-words text-[12px] leading-6 text-slate-700">
                  {row.physical}
                </div>
              </div>

              <div className="min-w-0 bg-[#f7fbff] p-3">
                <div className="mb-1 flex items-center gap-1.5 text-[11px] font-black text-[#176ac8]">
                  <ChartCandlestick
                    size={15}
                    className="shrink-0"
                  />

                  Gold CFDs
                </div>

                <div className="break-words text-[12px] leading-6 text-slate-700">
                  {row.trading}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const comparisonRows: ComparisonRow[] = [
  {
    label: "Ownership",

    physical:
      "Direct ownership of physical gold.",

    trading:
      "Contractual exposure to gold prices without owning the metal.",
  },
  {
    label: "Capital Required",

    physical:
      "Full purchase price plus applicable charges.",

    trading:
      "Depends on position size, margin and account equity.",
  },
  {
    label: "Financial Leverage",

    physical:
      "None when purchased outright with cash.",

    trading:
      "May be available depending on account and jurisdiction.",
  },
  {
    label: "Falling Gold Prices",

    physical:
      "Holding physical gold does not directly profit from falling prices.",

    trading:
      "Short positions can benefit from declines but lose when prices rise.",
  },
  {
    label: "Storage",

    physical:
      "Requires secure physical storage.",

    trading:
      "No physical gold storage required.",
  },
  {
    label: "Holding Costs",

    physical:
      "May include storage and insurance.",

    trading:
      "May include overnight financing charges.",
  },
  {
    label: "Liquidity",

    physical:
      "Depends on dealer availability and resale quotations.",

    trading:
      "Depends on market hours, liquidity and execution.",
  },
  {
    label: "Forced Liquidation",

    physical:
      "No margin-related liquidation when purchased outright.",

    trading:
      "Positions may be closed automatically when equity falls.",
  },
  {
    label: "Time Horizon",

    physical:
      "Commonly used for medium- and long-term holding.",

    trading:
      "Commonly used for short- and medium-term trading.",
  },
  {
    label: "Main Risks",

    physical:
      "Price declines, theft, counterfeit products and resale costs.",

    trading:
      "Price volatility, leverage, execution and counterparty risks.",
  },
  {
    label: "Regular Income",

    physical:
      "Physical gold does not generate dividends or interest.",

    trading:
      "Trading does not provide guaranteed or regular income.",
  },
];

/* =========================================================
   FINANCIAL SCENARIOS
========================================================= */

const EXAMPLE_PRICE = 3000;

const scenarios = [
  {
    id: "physical",

    title: "Buying a One-Ounce Gold Bar",

    shortTitle: "Physical Gold",

    ounces: 1,

    notional: 3000,

    capital: 3060,

    margin: null,

    costs: 105,

    grossUp: 300,

    grossDown: -300,

    netUp: 195,

    netDown: -405,

    color: "#c18a32",
  },
  {
    id: "cfd-one",

    title: "Trading One Ounce of Gold",

    shortTitle: "One-Ounce CFD",

    ounces: 1,

    notional: 3000,

    capital: 3060,

    margin: 300,

    costs: 5,

    grossUp: 300,

    grossDown: -300,

    netUp: 295,

    netDown: -305,

    color: "#176ac8",
  },
  {
    id: "cfd-ten",

    title: "Trading Ten Ounces of Gold",

    shortTitle: "Ten-Ounce CFD",

    ounces: 10,

    notional: 30000,

    capital: 6000,

    margin: 3000,

    costs: 50,

    grossUp: 3000,

    grossDown: -3000,

    netUp: 2950,

    netDown: -3050,

    color: "#102747",
  },
];

/* =========================================================
   GOLD PRICE SCENARIO
========================================================= */

function GoldPriceScenario() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-[#f8fafc] p-4 sm:p-5">
      <div className="flex items-center gap-2 text-[15px] font-black text-[#102747] sm:text-[17px]">
        <BarChart3
          size={22}
          className="shrink-0 text-[#176ac8]"
        />

        Hypothetical Gold Price Movement
      </div>

      <div className="mt-1 text-[12px] leading-6 text-slate-500">
        An illustrative calculation, not a live
        gold market quotation.
      </div>

      <div className="mt-5 rounded-xl bg-white p-3 sm:p-5">
        <svg
          viewBox="0 0 360 175"
          className="h-auto w-full"
          role="img"
          aria-label="Hypothetical gold price movement from 3000 dollars to 3300 dollars or 2700 dollars"
        >
          <line
            x1="52"
            y1="32"
            x2="322"
            y2="32"
            stroke="#e2e8f0"
            strokeDasharray="5 5"
          />

          <line
            x1="52"
            y1="84"
            x2="322"
            y2="84"
            stroke="#cbd5e1"
            strokeDasharray="5 5"
          />

          <line
            x1="52"
            y1="136"
            x2="322"
            y2="136"
            stroke="#e2e8f0"
            strokeDasharray="5 5"
          />

          <text
            x="6"
            y="36"
            fontSize="11"
            fill="#64748b"
          >
            $3,300
          </text>

          <text
            x="6"
            y="88"
            fontSize="11"
            fill="#64748b"
          >
            $3,000
          </text>

          <text
            x="6"
            y="140"
            fontSize="11"
            fill="#64748b"
          >
            $2,700
          </text>

          <path
            d="M 67 84 C 130 82, 196 49, 297 32"
            fill="none"
            stroke="#14876b"
            strokeWidth="4"
            strokeLinecap="round"
          />

          <path
            d="M 67 84 C 135 86, 202 121, 297 136"
            fill="none"
            stroke="#c34b45"
            strokeWidth="4"
            strokeLinecap="round"
          />

          <circle
            cx="67"
            cy="84"
            r="5"
            fill="#102747"
          />

          <circle
            cx="297"
            cy="32"
            r="5"
            fill="#14876b"
          />

          <circle
            cx="297"
            cy="136"
            r="5"
            fill="#c34b45"
          />

          <text
            x="309"
            y="21"
            fontSize="13"
            fontWeight="700"
            textAnchor="middle"
            fill="#14876b"
          >
            +10%
          </text>

          <text
            x="309"
            y="157"
            fontSize="13"
            fontWeight="700"
            textAnchor="middle"
            fill="#c34b45"
          >
            −10%
          </text>

          <text
            x="67"
            y="104"
            fontSize="10"
            fontWeight="700"
            textAnchor="middle"
            fill="#102747"
          >
            START
          </text>
        </svg>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          {
            label: "10% Decline",

            value: 2700,

            style:
              "border-red-200 bg-red-50 text-red-700",
          },
          {
            label: "Starting Price",

            value: EXAMPLE_PRICE,

            style:
              "border-slate-200 bg-white text-[#102747]",
          },
          {
            label: "10% Increase",

            value: 3300,

            style:
              "border-emerald-200 bg-emerald-50 text-emerald-700",
          },
        ].map((item) => (
          <div
            key={item.label}
            className={`rounded-xl border px-2 py-3 text-center ${item.style}`}
          >
            <div className="text-[10px] font-bold sm:text-[12px]">
              {item.label}
            </div>

            <div className="mt-1 text-[17px] font-black sm:text-[24px]">
              <Money value={item.value} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   PROFIT AND LOSS COMPARISON CHART
========================================================= */

function ProfitLossChart() {
  const maxValue = 3200;

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <div className="bg-[#102747] px-4 py-4 sm:px-5">
        <div className="flex items-center gap-2 text-[15px] font-black text-white sm:text-[17px]">
          <BarChart3
            size={22}
            className="shrink-0 text-[#e8bd64]"
          />

          Net Profit and Loss After Costs
        </div>

        <div className="mt-1 text-[11px] leading-6 text-slate-300 sm:text-[12px]">
          Financial outcomes in US dollars following
          a hypothetical 10% gold price movement.
        </div>
      </div>

      <div className="p-3 sm:p-5">
        <div className="mb-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] font-bold text-slate-600 sm:text-[12px]">
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm bg-[#14876b]" />

            Gold Price Increase
          </span>

          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm bg-[#c34b45]" />

            Gold Price Decline
          </span>
        </div>

        <div className="space-y-5">
          {scenarios.map((scenario) => (
            <div
              key={scenario.id}
              className="rounded-xl border border-slate-200 bg-[#f8fafc] p-3.5"
            >
              <div className="flex items-center gap-2">
                <span
                  className="h-3 w-3 shrink-0 rounded-full"
                  style={{
                    backgroundColor: scenario.color,
                  }}
                />

                <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                  {scenario.title}
                </div>
              </div>

              <div
                dir="ltr"
                className="mt-3 grid grid-cols-2 gap-3"
              >
                <div className="text-left">
                  <span className="text-[17px] font-black text-[#c34b45] sm:text-[22px]">
                    {signedUsd(scenario.netDown)}
                  </span>
                </div>

                <div className="text-right">
                  <span className="text-[17px] font-black text-[#14876b] sm:text-[22px]">
                    {signedUsd(scenario.netUp)}
                  </span>
                </div>
              </div>

              <div
                dir="ltr"
                className="mt-2 grid h-7 grid-cols-2 overflow-hidden rounded-md bg-slate-200"
              >
                <div className="flex items-stretch justify-end border-r border-white">
                  <div
                    className="rounded-l-md bg-[#c34b45]"
                    style={{
                      width: `${
                        (Math.abs(scenario.netDown) /
                          maxValue) *
                        100
                      }%`,
                    }}
                  />
                </div>

                <div className="flex items-stretch justify-start">
                  <div
                    className="rounded-r-md bg-[#14876b]"
                    style={{
                      width: `${
                        (scenario.netUp / maxValue) *
                        100
                      }%`,
                    }}
                  />
                </div>
              </div>

              <div
                dir="ltr"
                className="mt-1 flex justify-between text-[10px] font-medium text-slate-500"
              >
                <span>−$3,200</span>

                <span>$0</span>

                <span>+$3,200</span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-200 pt-3 text-[11px] sm:text-[12px]">
                <div>
                  <div className="text-slate-500">
                    Notional Exposure
                  </div>

                  <div className="mt-1 font-black text-[#102747]">
                    <Money value={scenario.notional} />
                  </div>
                </div>

                <div>
                  <div className="text-slate-500">
                    Assumed Costs
                  </div>

                  <div className="mt-1 font-black text-[#102747]">
                    <Money value={scenario.costs} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 text-[11px] leading-6 text-slate-500 sm:text-[12px]">
          All bars use the same financial scale.
          The calculations assume positions remain
          open until the final price, without forced
          liquidation or additional execution slippage.
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   FINANCIAL SCENARIO CARDS
========================================================= */

function FinancialScenarioCards() {
  return (
    <div className="!my-5 grid grid-cols-1 gap-3">
      {scenarios.map((scenario, index) => (
        <div
          key={scenario.id}
          className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
        >
          <div
            className="flex items-center gap-2 px-4 py-3 text-white"
            style={{
              backgroundColor: scenario.color,
            }}
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/20 text-[12px] font-black">
              {index + 1}
            </span>

            <span className="text-[13px] font-black sm:text-[15px]">
              {scenario.title}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-3 p-4 sm:grid-cols-3">
            {[
              {
                label: "Gold Exposure",

                value: (
                  <span>
                    {scenario.ounces} oz
                  </span>
                ),
              },
              {
                label: "Notional Value",

                value: (
                  <Money value={scenario.notional} />
                ),
              },
              {
                label:
                  scenario.margin === null
                    ? "Initial Purchase"
                    : "Account Capital",

                value: (
                  <Money value={scenario.capital} />
                ),
              },
              {
                label: "Initial Margin",

                value:
                  scenario.margin === null ? (
                    <span>Not Required</span>
                  ) : (
                    <Money value={scenario.margin} />
                  ),
              },
              {
                label: "Total Costs",

                value: (
                  <Money value={scenario.costs} />
                ),
              },
              {
                label: "Assumed Leverage",

                value:
                  scenario.margin === null ? (
                    <span>No Leverage</span>
                  ) : (
                    <span dir="ltr">1:10</span>
                  ),
              },
            ].map((item) => (
              <div key={item.label}>
                <div className="text-[11px] font-medium leading-6 text-slate-500 sm:text-[12px]">
                  {item.label}
                </div>

                <div className="text-[15px] font-black text-[#102747] sm:text-[17px]">
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 border-t border-slate-200 p-3">
            <div className="rounded-lg bg-emerald-50 p-3 text-center">
              <div className="flex items-center justify-center gap-1 text-[11px] font-bold text-emerald-700">
                <TrendingUp
                  size={17}
                  className="shrink-0"
                />

                Net Profit
              </div>

              <div className="mt-1 text-[20px] font-black text-[#14876b] sm:text-[25px]">
                <Money
                  value={scenario.netUp}
                  signed
                />
              </div>
            </div>

            <div className="rounded-lg bg-red-50 p-3 text-center">
              <div className="flex items-center justify-center gap-1 text-[11px] font-bold text-red-700">
                <TrendingDown
                  size={17}
                  className="shrink-0"
                />

                Net Loss
              </div>

              <div className="mt-1 text-[20px] font-black text-[#c34b45] sm:text-[25px]">
                <Money
                  value={scenario.netDown}
                  signed
                />
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="text-[11px] leading-6 text-slate-500">
        The physical gold purchase amount includes
        the initial dealer premium. Subsequent storage
        and resale costs are included in the net
        profit and loss calculations.
      </div>
    </div>
  );
}

/* =========================================================
   LEVERAGE AND NOTIONAL EXPOSURE VISUALIZATION
========================================================= */

function LeverageExposureChart() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white p-4 sm:p-5">
      <div className="flex items-center gap-2 text-[15px] font-black text-[#102747] sm:text-[17px]">
        <Layers3
          size={22}
          className="shrink-0 text-[#176ac8]"
        />

        How Gold Trading Margin Works
      </div>

      <p className="!mb-0 !mt-1 text-[12px] leading-7 text-slate-500">
        A hypothetical ten-ounce gold position
        at $3,000 per ounce using 1:10 leverage.
      </p>

      <div className="mt-5 rounded-xl bg-[#f3f7fb] p-4">
        <div className="text-[12px] font-bold text-slate-600">
          Total Notional Position Value
        </div>

        <div className="mt-1 text-[30px] font-black text-[#102747]">
          <Money value={30000} />
        </div>

        <div
          dir="ltr"
          className="mt-4 flex h-10 overflow-hidden rounded-lg"
          role="img"
          aria-label="Initial margin represents ten percent of the thirty thousand dollar notional gold position"
        >
          {Array.from({ length: 10 }).map(
            (_, index) => (
              <div
                key={index}
                className={`flex-1 border-r border-white/40 ${
                  index === 0
                    ? "bg-[#c18a32]"
                    : "bg-[#176ac8]"
                }`}
              />
            )
          )}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-[#ead9ad] bg-[#fffbf0] p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#8c621d]">
              <span className="h-2.5 w-2.5 shrink-0 rounded-sm bg-[#c18a32]" />

              Initial Margin: 10%
            </div>

            <div className="mt-1 text-[20px] font-black text-[#8c621d] sm:text-[25px]">
              <Money value={3000} />
            </div>
          </div>

          <div className="rounded-lg border border-blue-200 bg-white p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#176ac8]">
              <span className="h-2.5 w-2.5 shrink-0 rounded-sm bg-[#176ac8]" />

              Remaining Exposure
            </div>

            <div className="mt-1 text-[20px] font-black text-[#176ac8] sm:text-[25px]">
              <Money value={27000} />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-2 text-[13px] font-black text-[#102747]">
            <Wallet
              size={19}
              className="shrink-0 text-[#176ac8]"
            />

            Starting Account Balance
          </div>

          <div className="mt-1 text-[25px] font-black text-[#102747]">
            <Money value={6000} />
          </div>

          <div className="mt-2 text-[12px] leading-6 text-slate-600">
            Includes the required margin and
            additional funds available to absorb
            losses and trading costs.
          </div>
        </div>

        <div className="rounded-xl border border-red-200 bg-red-50 p-4">
          <div className="flex items-center gap-2 text-[13px] font-black text-red-700">
            <AlertTriangle
              size={19}
              className="shrink-0"
            />

            Gold Price Falls 10%
          </div>

          <div className="mt-1 text-[25px] font-black text-[#c34b45]">
            −$3,050
          </div>

          <div className="mt-2 text-[12px] leading-6 text-red-800">
            A net loss of approximately 50.8%
            of the hypothetical starting account balance.
          </div>
        </div>
      </div>

      <div className="mt-3 text-[11px] leading-6 text-slate-500">
        This diagram illustrates margin and notional
        exposure. It does not imply physical ownership
        or a cash loan paid directly to the trader.
      </div>
    </div>
  );
}

/* =========================================================
   INVESTMENT AND TRADING COSTS
========================================================= */

const costRows: ComparisonRow[] = [
  {
    label: "Entry Costs",

    physical:
      "Dealer premium, production and distribution costs.",

    trading:
      "Bid-ask spread and applicable commissions.",
  },
  {
    label: "Exit Costs",

    physical:
      "Difference between benchmark prices and dealer buyback quotations.",

    trading:
      "Execution costs, applicable commissions and potential slippage.",
  },
  {
    label: "Daily Holding Costs",

    physical:
      "Generally no daily financing fees for outright purchases.",

    trading:
      "Overnight financing may apply to open positions.",
  },
  {
    label: "Storage and Insurance",

    physical:
      "Potential storage and insurance expenses.",

    trading:
      "No physical storage expenses.",
  },
  {
    label: "Currency Conversion",

    physical:
      "Exchange rates can affect local purchase and resale values.",

    trading:
      "Conversion charges may apply to funding, withdrawals or profits.",
  },
  {
    label: "Taxes and Duties",

    physical:
      "Depend on country, gold purity and product classification.",

    trading:
      "Depend on tax residency, local legislation and product structure.",
  },
];

/* =========================================================
   COST BREAKDOWN
========================================================= */

function CostBreakdown() {
  const groups = [
    {
      title: "One-Ounce Gold Bar",

      total: 105,

      color: "#c18a32",

      items: [
        {
          title: "Purchase Premium",
          amount: 60,
        },
        {
          title: "Resale Discount",
          amount: 30,
        },
        {
          title: "Storage and Insurance",
          amount: 15,
        },
      ],
    },
    {
      title: "One-Ounce Gold CFD",

      total: 5,

      color: "#176ac8",

      items: [
        {
          title: "Spread Cost",
          amount: 2,
        },
        {
          title: "Total Commission",
          amount: 1,
        },
        {
          title: "Financing Costs",
          amount: 2,
        },
      ],
    },
    {
      title: "Ten-Ounce Gold CFD",

      total: 50,

      color: "#102747",

      items: [
        {
          title: "Spread Cost",
          amount: 20,
        },
        {
          title: "Total Commission",
          amount: 10,
        },
        {
          title: "Financing Costs",
          amount: 20,
        },
      ],
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 xl:grid-cols-3">
      {groups.map((group) => (
        <div
          key={group.title}
          className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
        >
          <div
            className="px-4 py-3 text-[13px] font-black text-white"
            style={{
              backgroundColor: group.color,
            }}
          >
            {group.title}
          </div>

          <div className="space-y-3 p-4">
            {group.items.map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between gap-2 text-[12px] text-slate-600"
              >
                <span>{item.title}</span>

                <span className="font-black text-[#102747]">
                  <Money value={item.amount} />
                </span>
              </div>
            ))}

            <div className="flex items-center justify-between border-t border-slate-200 pt-3">
              <span className="text-[12px] font-black text-[#102747]">
                Total
              </span>

              <span
                className="text-[23px] font-black"
                style={{
                  color: group.color,
                }}
              >
                <Money value={group.total} />
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   GOLD INVESTMENT PRODUCTS
========================================================= */

function GoldProductCards() {
  const products = [
    {
      title: "Physical Gold Bars",

      icon: Coins,

      color: "#a6782b",

      background: "bg-[#fffbf0]",

      ownership:
        "Direct ownership of the metal after purchase and delivery.",

      costs:
        "Dealer premiums, storage and insurance.",

      suitability:
        "Physical ownership and long-term holding.",
    },
    {
      title: "Gold Jewelry",

      icon: Star,

      color: "#a6782b",

      background: "bg-[#fffbf0]",

      ownership:
        "Ownership of a gold product designed for personal use.",

      costs:
        "Manufacturing charges, design costs and retail margins.",

      suitability:
        "Combining personal use with gold ownership.",
    },
    {
      title: "Gold ETFs",

      icon: Landmark,

      color: "#176ac8",

      background: "bg-[#f1f7fd]",

      ownership:
        "Ownership of shares or units in a gold-related investment product.",

      costs:
        "Management fees, trading charges and bid-ask spreads.",

      suitability:
        "Gold exposure within an investment portfolio.",
    },
    {
      title: "Gold CFDs",

      icon: ChartCandlestick,

      color: "#102747",

      background: "bg-[#f3f6fa]",

      ownership:
        "A financial position linked to gold prices without ownership of the metal.",

      costs:
        "Spreads, commissions and potential financing charges.",

      suitability:
        "Active trading with significant financial risks.",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {products.map((product) => {
        const Icon = product.icon;

        return (
          <div
            key={product.title}
            className={`rounded-xl border border-[#dce6ef] p-4 ${product.background}`}
          >
            <div
              className="flex items-center gap-2 text-[16px] font-black"
              style={{
                color: product.color,
              }}
            >
              <Icon
                size={23}
                className="shrink-0"
              />

              {product.title}
            </div>

            <div className="mt-3 space-y-2.5">
              {[
                {
                  label: "Ownership",
                  value: product.ownership,
                },
                {
                  label: "Costs",
                  value: product.costs,
                },
                {
                  label: "Typical Use",
                  value: product.suitability,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="text-[12px] leading-7 text-slate-700 sm:text-[13px]"
                >
                  <span className="font-black text-[#102747]">
                    {item.label}:{" "}
                  </span>

                  {item.value}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   INTERNATIONAL GOLD MARKETS
========================================================= */

type CountryData = {
  flag: string;
  title: string;
  currency: string;
  code: string;
  consideration: string;
  description: string;
  href?: string;
};

const GCC_COUNTRIES: CountryData[] = [
  {
    flag: "🇸🇦",

    title: "Saudi Arabia",

    currency: "Saudi Riyal",

    code: "SAR",

    consideration:
      "Bullion purity and authorized financial services",

    description:
      "Compare bullion dealers, gold purity, invoices and buyback policies. For online trading, verify whether the relevant legal entity is permitted to provide the financial service to Saudi residents.",
  },
  {
    flag: "🇦🇪",

    title: "United Arab Emirates",

    currency: "UAE Dirham",

    code: "AED",

    consideration:
      "Dealer pricing and financial licensing scope",

    description:
      "The UAE offers access to established physical gold markets and investment products. Online traders should distinguish domestic promotional permissions from authorization to provide or execute trading services.",
  },
  {
    flag: "🇰🇼",

    title: "Kuwait",

    currency: "Kuwaiti Dinar",

    code: "KWD",

    consideration:
      "Local resale quotations and broker eligibility",

    description:
      "Compare physical gold prices and dealer buyback terms in Kuwaiti dinars. For leveraged trading, check the broker's legal entity, relevant permissions and eligibility to serve local residents.",
  },
];

const ASIAN_COUNTRIES: CountryData[] = [
  {
    flag: "🇲🇾",

    title: "Malaysia",

    currency: "Malaysian Ringgit",

    code: "MYR",

    consideration:
      "Local investment products and licensing",

    href: LINKS.malaysia,

    description:
      "Investors should compare physical bullion, eligible gold investment accounts and exchange-traded products. Gold ownership rights and the authorization of CFD providers require separate consideration.",
  },
  {
    flag: "🇮🇩",

    title: "Indonesia",

    currency: "Indonesian Rupiah",

    code: "IDR",

    consideration:
      "Gold authenticity and provider authorization",

    href: LINKS.indonesia,

    description:
      "Compare physical bullion prices, product authenticity and local resale conditions. For online products, distinguish ownership-based gold services from leveraged derivative trading and verify the applicable authorization.",
  },
  {
    flag: "🇹🇭",

    title: "Thailand",

    currency: "Thai Baht",

    code: "THB",

    consideration:
      "Local gold purity and weight conventions",

    href: LINKS.thailand,

    description:
      "Thai gold products can use different purity and weight conventions from international bullion. Compare fine-gold content rather than relying only on the quoted local weight, and verify trading provider eligibility.",
  },
  {
    flag: "🇸🇬",

    title: "Singapore",

    currency: "Singapore Dollar",

    code: "SGD",

    consideration:
      "Investment-grade products and financial permissions",

    href: LINKS.singapore,

    description:
      "Investors can examine physical bullion, professionally stored gold and eligible exchange-traded products. Compare storage arrangements, applicable tax treatment and the regulatory status of financial service providers.",
  },
];

function CountryCards({
  countries,
}: {
  countries: CountryData[];
}) {
  return (
    <div className="!my-6 space-y-3">
      {countries.map((country) => (
        <div
          key={country.code}
          className="rounded-xl border border-[#dce6ef] bg-white p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="shrink-0 text-[26px]">
                {country.flag}
              </span>

              <span className="text-[15px] font-black text-[#102747]">
                {country.title}
              </span>
            </div>

            <span className="rounded-md bg-[#edf3f9] px-2 py-1 text-[11px] font-black text-[#176ac8]">
              {country.code}
            </span>
          </div>

          <p className="!mb-0 !mt-3 text-[13px] leading-7 text-slate-700">
            {country.description}
          </p>

          <div className="mt-3 grid grid-cols-1 gap-2 rounded-lg bg-[#f8fafc] p-3 sm:grid-cols-2">
            <div>
              <div className="text-[11px] text-slate-500">
                Local Currency
              </div>

              <div className="mt-1 text-[12px] font-black text-[#102747]">
                {country.currency}
              </div>
            </div>

            <div>
              <div className="text-[11px] text-slate-500">
                Key Consideration
              </div>

              <div className="mt-1 text-[12px] font-black leading-6 text-[#102747]">
                {country.consideration}
              </div>
            </div>
          </div>

          {country.href && (
            <Link
              href={country.href}
              className="mt-3 flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-[#cbdcec] px-3 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50"
            >
              Compare Brokers in {country.title}

              <ArrowRight
                size={16}
                className="shrink-0"
              />
            </Link>
          )}
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   BROKER LOGO SCALING
========================================================= */

function getBrokerLogoScale(slug: string | null) {
  const key = (slug ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

  switch (key) {
    case "capitalcom":
    case "capital":
      return "scale-[3.4]";

    case "xs":
    case "xscom":
      return "scale-[1.8]";

    case "activtrades":
      return "scale-[1.8]";

    case "multibank":
    case "multibankgroup":
      return "scale-[2.0]";

    default:
      return "scale-100";
  }
}

function isValidAccountUrl(
  url: string | null
): url is string {
  if (!url) return false;

  try {
    const parsed = new URL(url);

    return (
      parsed.protocol === "https:" ||
      parsed.protocol === "http:"
    );
  } catch {
    return false;
  }
}

/* =========================================================
   BROKER CARD
========================================================= */

function BrokerCard({
  broker,
}: {
  broker: SelectedBrokerData;
}) {
  const brokerName =
    broker.name_en ||
    broker.name ||
    broker.slug ||
    "Trading Broker";

  const rating =
    broker.rating !== null &&
    broker.rating !== ""
      ? Number(broker.rating)
      : null;

  const validRating =
    rating !== null &&
    Number.isFinite(rating) &&
    rating > 0 &&
    rating <= 5;

  const accountUrl = broker.real_account_url;

  if (!broker.slug) return null;

  return (
    <div
      className={`relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border bg-white ${
        broker.sponsored
          ? "border-[#dfc68c]"
          : "border-[#dce6ef]"
      }`}
    >
      <div
        className={`flex min-h-[35px] items-center justify-center gap-1.5 px-3 py-2 text-center text-[11px] font-black ${
          broker.sponsored
            ? "bg-[#fff3d7] text-[#8c621d]"
            : "bg-[#edf3f9] text-[#102747]"
        }`}
      >
        {broker.sponsored ? (
          <>
            <Star
              size={14}
              className="shrink-0"
            />

            Featured Gold Trading Partner
          </>
        ) : (
          <>
            <ChartCandlestick
              size={15}
              className="shrink-0"
            />

            Gold Broker Comparison
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <Link
          href={`/en/brokers/${broker.slug}`}
          aria-label={`${brokerName} broker review`}
          className="flex min-h-[100px] items-center justify-center !no-underline sm:min-h-[115px]"
        >
          <div className="flex h-[82px] w-full max-w-[230px] items-center justify-center overflow-hidden sm:h-[94px] sm:max-w-[240px]">
            {broker.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={broker.logo}
                alt={`${brokerName} logo`}
                loading="lazy"
                decoding="async"
                className={`h-full w-full object-contain ${getBrokerLogoScale(
                  broker.slug
                )}`}
              />
            ) : (
              <span
                dir="ltr"
                className="text-center text-[22px] font-black text-[#102747]"
              >
                {brokerName}
              </span>
            )}
          </div>
        </Link>

        {validRating && rating !== null && (
          <div className="mx-auto mt-1 flex items-center justify-center gap-1.5 rounded-lg border border-[#ead9ad] bg-[#fffbf0] px-3 py-1.5">
            <Star
              size={16}
              fill="#c18a32"
              className="shrink-0 text-[#c18a32]"
            />

            <span
              dir="ltr"
              className="text-[15px] font-black text-[#102747]"
            >
              {rating.toFixed(2)}

              <span className="text-[11px] font-medium text-slate-500">
                {" "}/ 5
              </span>
            </span>
          </div>
        )}

        <p className="!mb-0 !mt-3 flex-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
          {broker.description}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <Link
            href={`/en/brokers/${broker.slug}`}
            className="flex min-h-[43px] items-center justify-center gap-1.5 rounded-lg border border-[#cbdcec] px-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50"
          >
            Read Review

            <ArrowRight
              size={15}
              className="shrink-0"
            />
          </Link>

          {isValidAccountUrl(accountUrl) ? (
            <a
              href={accountUrl}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="flex min-h-[43px] items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
            >
              Open Account

              <ExternalLink
                size={14}
                className="shrink-0"
              />
            </a>
          ) : (
            <span className="flex min-h-[43px] items-center justify-center rounded-lg bg-slate-100 px-2 text-center text-[11px] font-bold text-slate-500">
              Link Unavailable
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   GOLD BROKER CARDS
========================================================= */

function GoldBrokerCards({
  brokers,
}: {
  brokers: SelectedBrokerData[];
}) {
  const sponsoredBroker = brokers.find(
    (broker) => broker.sponsored
  );

  const otherBrokers = brokers.filter(
    (broker) => !broker.sponsored
  );

  return (
    <div className="!my-6 space-y-4">
      {sponsoredBroker && (
        <div className="rounded-2xl border border-[#ead9ad] bg-[#fffbf0] p-3 sm:p-4">
          <div className="mb-3 flex items-center gap-2 text-[13px] font-black text-[#8c621d]">
            <Info
              size={17}
              className="shrink-0"
            />

            Sponsored Placement
          </div>

          <div className="mx-auto w-full max-w-[540px]">
            <BrokerCard broker={sponsoredBroker} />
          </div>

          <p className="!mb-0 !mt-3 text-[11px] leading-6 text-[#8c621d]">
            PU Prime is an advertising partner of
            Broker Alarab. This paid placement is
            separate from our independent editorial
            rankings and does not imply that PU Prime
            is the highest-rated gold broker or the
            most suitable choice for every trader.
          </p>
        </div>
      )}

      {otherBrokers.length > 0 && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {otherBrokers.map((broker) => (
            <BrokerCard
              key={broker.id}
              broker={broker}
            />
          ))}
        </div>
      )}

      {brokers.length === 0 && (
        <div className="rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-4 text-[13px] leading-7 text-slate-600">
          Broker information is temporarily unavailable.
          Visit our gold broker comparison page to
          explore available reviews and account details.
        </div>
      )}

      <div className="rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-4">
        <div className="flex items-start gap-2">
          <Info
            size={18}
            className="mt-1 shrink-0 text-[#176ac8]"
          />

          <div className="text-[12px] leading-7 text-slate-600">
            Displayed ratings represent the overall
            broker ratings recorded in the Broker
            Alarab database, not dedicated gold trading
            scores. We may receive compensation through
            referral links or advertising partnerships.
            Broker inclusion does not constitute a
            personal investment recommendation.
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   RELATED TRADING TOOLS
========================================================= */

function RelatedGoldTools() {
  const tools = [
    {
      title: "Margin Calculator",

      description:
        "Estimate margin requirements based on position size and leverage.",

      href: LINKS.margin,

      icon: Wallet,
    },
    {
      title: "Leverage Calculator",

      description:
        "Understand the relationship between margin and notional exposure.",

      href: LINKS.leverage,

      icon: Layers3,
    },
    {
      title: "Pip Value Calculator",

      description:
        "Estimate the financial value of price movements using contract specifications.",

      href: LINKS.pip,

      icon: Calculator,
    },
    {
      title: "Risk Calculator",

      description:
        "Estimate potential trading losses relative to your account balance.",

      href: LINKS.risk,

      icon: ShieldCheck,
    },
  ];

  return (
    <div className="!my-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
      {tools.map((tool) => {
        const Icon = tool.icon;

        return (
          <Link
            key={tool.href}
            href={tool.href}
            className="group flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eaf3fd] text-[#176ac8]">
              <Icon size={22} />
            </span>

            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-1.5 text-[13px] font-black text-[#102747]">
                {tool.title}

                <ArrowRight
                  size={14}
                  className="shrink-0 text-[#176ac8]"
                />
              </span>

              <span className="mt-1 block text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                {tool.description}
              </span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}

/* =========================================================
   GOLD TOPIC CLUSTER
========================================================= */

function RelatedGoldGuides() {
  const guides = [
    {
      title: "Gold Trading for Beginners",

      description:
        "Learn XAUUSD fundamentals, gold contracts and position sizing.",

      href: LINKS.goldBeginners,

      icon: BookOpen,
    },
    {
      title: "Gold Profit and Loss Calculator",

      description:
        "Calculate gold trading outcomes, lot sizes and price movements.",

      href: LINKS.goldProfit,

      icon: Calculator,
    },
    {
      title: "Gold Price Forecast 2027",

      description:
        "Explore major financial institutions' gold forecasts and market drivers.",

      href: LINKS.goldForecast,

      icon: TrendingUp,
    },
    {
      title: "Best Time to Trade Gold",

      description:
        "Explore trading sessions, historical volatility and market activity.",

      href: LINKS.goldTradingTime,

      icon: Clock3,
    },
    {
      title: "How Inflation Affects Gold",

      description:
        "Understand inflation, real yields and their relationship with gold.",

      href: LINKS.goldInflation,

      icon: BarChart3,
    },
    {
      title: "How Fed Decisions Affect Gold",

      description:
        "Explore historical gold price reactions to monetary policy decisions.",

      href: LINKS.goldInterestRates,

      icon: Landmark,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
      {guides.map((guide) => {
        const Icon = guide.icon;

        return (
          <Link
            key={guide.href}
            href={guide.href}
            className="group flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-white p-3.5 !no-underline transition hover:border-blue-300 hover:bg-[#f8fbff]"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf3f9] text-[#176ac8]">
              <Icon size={21} />
            </span>

            <span className="min-w-0 flex-1">
              <span className="text-[13px] font-black leading-6 text-[#102747] group-hover:text-[#176ac8]">
                {guide.title}
              </span>

              <span className="mt-1 block text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                {guide.description}
              </span>
            </span>

            <ArrowRight
              size={15}
              className="mt-1 shrink-0 text-[#176ac8]"
            />
          </Link>
        );
      })}
    </div>
  );
}

/* =========================================================
   INVESTMENT DECISION FRAMEWORK
========================================================= */

function InvestmentDecisionCards() {
  const profiles = [
    {
      title: "Direct Gold Ownership",

      icon: LockKeyhole,

      color: "#a6782b",

      answer: "Consider Physical Gold Bars",

      description:
        "When the objective is direct ownership of the metal and long-term holding without margin-based trading.",
    },
    {
      title: "Portfolio Diversification",

      icon: Layers3,

      color: "#176ac8",

      answer: "Compare Bullion and Gold ETFs",

      description:
        "When seeking gold exposure within a diversified investment portfolio without managing daily trades.",
    },
    {
      title: "Short-Term Speculation",

      icon: ChartCandlestick,

      color: "#102747",

      answer: "Understand Trading Products",

      description:
        "When seeking exposure to shorter-term price movements and accepting the significant risks of leveraged positions.",
    },
    {
      title: "Low Capacity for Losses",

      icon: ShieldCheck,

      color: "#14876b",

      answer: "Reassess the Investment",

      description:
        "When funds are needed for essential expenses, emergencies or financial commitments that cannot tolerate investment losses.",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {profiles.map((profile) => {
        const Icon = profile.icon;

        return (
          <div
            key={profile.title}
            className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
          >
            <div className="flex items-center gap-2 bg-[#f8fafc] p-3.5">
              <Icon
                size={21}
                className="shrink-0"
                style={{
                  color: profile.color,
                }}
              />

              <span className="text-[14px] font-black text-[#102747]">
                {profile.title}
              </span>
            </div>

            <div className="p-4">
              <div
                className="text-[14px] font-black"
                style={{
                  color: profile.color,
                }}
              >
                {profile.answer}
              </div>

              <div className="mt-2 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {profile.description}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   FINAL CTA
========================================================= */

function FinalCTA() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl bg-[#102747] p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#e8bd64]">
          <Globe2 size={27} />
        </div>

        <div>
          <div className="text-[17px] font-black leading-8 !text-white sm:text-[21px]">
            Compare Gold Brokers Before Trading
          </div>

          <div className="mt-1 text-[12px] leading-6 text-slate-300">
            Explore broker ratings, regulation,
            account conditions and trading costs.
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <Link
          href={LINKS.goldBrokers}
          className="flex min-h-[45px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-3 text-center text-[13px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
        >
          <Coins
            size={19}
            className="shrink-0"
          />

          Best Gold Brokers

          <ArrowRight
            size={16}
            className="shrink-0"
          />
        </Link>

        <Link
          href={LINKS.compare}
          className="flex min-h-[45px] items-center justify-center gap-2 rounded-lg bg-white px-3 text-center text-[13px] font-black !text-[#102747] !no-underline transition hover:bg-blue-50"
        >
          <ArrowLeftRight
            size={18}
            className="shrink-0"
          />

          Compare Trading Brokers
        </Link>
      </div>

      <div className="mt-3 text-[11px] leading-6 text-slate-300">
        Review account specifications, legal entities
        and the risks of leveraged CFDs before
        making any trading decision.
      </div>
    </div>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "Is gold trading better than buying physical gold?",

    answer:
      "Neither approach is universally better. Physical gold is generally more aligned with direct ownership and long-term holding, while gold CFDs provide exposure to shorter-term price movements without owning the metal. CFDs introduce additional margin, leverage and forced liquidation risks.",
  },
  {
    question:
      "Does trading XAUUSD mean I own real gold?",

    answer:
      "No, not when trading a typical XAUUSD CFD. You hold a financial contract linked to the price of gold rather than physical bullion. Other digital or allocated gold products may provide different ownership rights depending on their structure and contractual terms.",
  },
  {
    question:
      "Is buying gold bars a safe investment?",

    answer:
      "Physical gold purchased outright avoids margin-related liquidation, but it remains exposed to price declines, theft, storage costs, authenticity risks and unfavorable resale prices. Gold does not guarantee investment profits or preserve purchasing power over every period.",
  },
  {
    question:
      "How much money do I need to start trading gold?",

    answer:
      "The amount depends on contract size, minimum trading volume, leverage, margin requirements and trading costs. A broker's minimum deposit does not establish whether the account has enough capital to absorb potential trading losses.",
  },
  {
    question:
      "Does leverage increase profits when trading gold?",

    answer:
      "Leverage does not change the profit or loss of a fixed-size position. It reduces required margin and may allow traders to open larger positions, increasing exposure to both favorable and adverse market movements.",
  },
  {
    question:
      "Can I profit when the price of gold falls?",

    answer:
      "Certain financial instruments, including gold CFDs, allow traders to open short positions that may generate gross profits when gold prices decline. However, rising gold prices produce losses, and financing, execution costs and leverage must also be considered.",
  },
  {
    question:
      "Are gold bars better than gold jewelry for investment?",

    answer:
      "Gold bars generally focus more directly on the value of their metal content. Jewelry prices may include manufacturing and design charges that are not fully recovered when sold. Jewelry can nevertheless provide personal utility alongside its underlying gold value.",
  },
  {
    question:
      "Are gold ETFs better than physical gold?",

    answer:
      "Gold ETFs can provide convenient price exposure without personal storage responsibilities, but they introduce management fees, fund structure and custody considerations. Physical bullion provides direct ownership when purchased and delivered. Suitability depends on investment objectives.",
  },
  {
    question:
      "Do gold CFD positions have overnight fees?",

    answer:
      "Many brokers apply overnight financing to eligible gold CFD positions held beyond a daily settlement time. Charges vary by broker, position direction, account type and holding period. Swap-free accounts may have separate administrative fees or eligibility restrictions.",
  },
  {
    question:
      "Can I hold a gold CFD position for several years?",

    answer:
      "Some CFD products may allow extended holding periods, depending on contractual terms. However, accumulated financing charges, changing margin requirements and forced liquidation risks make long-term CFD holding substantially different from owning physical gold or unleveraged gold ETF units.",
  },
  {
    question:
      "Can I lose my entire trading balance when trading gold?",

    answer:
      "Yes. Large leveraged positions and severe price movements can deplete an account balance. Losses may exceed the initial deposit in circumstances where negative balance protection does not apply. Stop-loss orders may also experience slippage during volatile markets.",
  },
  {
    question:
      "How do I choose a gold trading broker?",

    answer:
      "Verify the exact legal entity, regulatory authorization and eligibility to provide services in your country. Compare gold contract specifications, spreads, commissions, financing charges, margin requirements, stop-out levels and funding conditions before considering an account.",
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
        __html: JSON.stringify(schema).replace(
          /</g,
          "\\u003c"
        ),
      }}
    />
  );
}

/* =========================================================
   ARTICLE SOURCES
========================================================= */

function ArticleSources() {
  return (
    <div className="!my-5 space-y-2.5">
      {sources.map((source, index) => (
        <a
          key={source.url}
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf3fd] text-[12px] font-black text-[#176ac8]">
            {index + 1}
          </span>

          <span className="min-w-0 flex-1 text-[12px] font-bold leading-7 text-[#102747] sm:text-[13px]">
            {source.title}
          </span>

          <ExternalLink
            size={16}
            className="shrink-0 text-[#176ac8]"
          />
        </a>
      ))}
    </div>
  );
}

/* =========================================================
   ARTICLE PAGE
========================================================= */

export default async function GoldTradingVsPhysicalGoldPageEN() {
  const brokers = await getGoldBrokers();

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
            <Strong>
              Is it better to buy physical gold
              bars or trade gold online?
            </Strong>{" "}
            Investors seeking exposure to gold
            can choose between owning the precious
            metal and using financial products
            that track its market price. Although
            both approaches are influenced by
            movements in global gold prices,
            they involve fundamentally different
            ownership structures and financial risks.
          </Paragraph>

          <Paragraph>
            Buying gold bullion provides direct
            ownership of a physical asset.
            Trading gold through XAU/USD contracts
            for difference, commonly called CFDs,
            instead creates a financial position
            whose value depends on price movements,
            contract size and trading conditions.
          </Paragraph>

          <Paragraph>
            This Broker Alarab guide compares
            physical gold and online gold trading
            using practical financial examples,
            including hypothetical profits and
            losses, investment costs, leverage,
            margin requirements and international
            market considerations. It also explains
            how gold ETFs and jewelry differ from
            traditional bullion investment.
          </Paragraph>

          <QuickAnswer />
        </>
      }
    >

      {/* =================================================
          SECTION 1 — GOLD OWNERSHIP VS GOLD TRADING
      ================================================= */}

      <ArticleSection
        id="gold-trading-vs-buying"
        eyebrow="Understanding Gold Investment"
        title="What Is the Difference Between Gold Trading and Buying Physical Gold?"
      >
        <Paragraph>
          The primary difference between buying
          gold and trading gold CFDs is the
          nature of the asset or contract.
          Purchasing and taking delivery of a gold
          bar provides ownership of physical metal.
          Its continued ownership does not depend
          on maintaining a trading account or
          meeting financial margin requirements.
        </Paragraph>

        <Paragraph>
          Gold CFD trading provides exposure
          to price movements without requiring
          delivery of the underlying metal.
          A trader enters a contract with a
          financial service provider, and the
          position's gross profit or loss is
          determined by the difference between
          opening and closing prices.
        </Paragraph>

        <Paragraph>
          Two investors can therefore experience
          the same underlying gold price movement
          but achieve different financial outcomes.
          Contract size, transaction costs, leverage
          and currency conversion can substantially
          affect their results.
        </Paragraph>

        <Paragraph>
          Physical gold investment and CFD trading
          should consequently be evaluated as
          different methods of obtaining gold
          exposure rather than interchangeable
          products.
        </Paragraph>

        <Note title="Does Online Gold Trading Always Mean CFD Trading?">
          No. Online platforms can also provide
          access to allocated gold, gold investment
          accounts, ETFs and other products.
          This comparison specifically examines
          physical gold bars and conventional
          leveraged XAUUSD CFDs.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 2 — PHYSICAL GOLD INVESTMENT
      ================================================= */}

      <ArticleSection
        id="physical-gold-investment"
        eyebrow="Physical Gold and Bullion"
        title="How Does Investing in Physical Gold Bars Work?"
      >
        <Paragraph>
          Physical gold investment involves
          purchasing a specified quantity of gold,
          typically in the form of high-purity
          bullion bars. Investment-grade products
          commonly display purity levels such as
          999 or 999.9, together with their
          weight and manufacturer information.
        </Paragraph>

        <Paragraph>
          Gold bars are available in various
          weights, including one gram, five grams,
          ten grams, one troy ounce and larger
          denominations. One troy ounce, the
          standard unit used in international
          gold pricing, equals approximately
          31.1035 grams.
        </Paragraph>

        <GoldInvestmentSteps />

        <SubHeading>
          Why Do Investors Buy Gold Bars?
        </SubHeading>

        <Paragraph>
          Investors may hold physical gold as
          part of a broader diversification
          strategy or because they prefer owning
          a tangible asset. Direct possession
          also reduces dependence on a trading
          platform for continued ownership of
          the metal.
        </Paragraph>

        <Paragraph>
          However, gold prices fluctuate, and
          physical ownership does not eliminate
          investment risk. Gold does not pay
          dividends or interest merely because
          it is held, and purchasing it at a
          high price can result in losses even
          over an extended investment period.
        </Paragraph>

        <SubHeading>
          What Should You Check Before Buying Gold?
        </SubHeading>

        <div className="!my-4 space-y-2.5">
          {[
            "Gold purity and actual fine-gold content.",

            "Dealer reputation and product authenticity.",

            "Purchase invoices, manufacturer information and verification documents.",

            "Dealer premiums and available buyback quotations.",

            "Storage, insurance and access arrangements.",
          ].map((item) => (
            <div
              key={item}
              className="flex items-start gap-2.5 rounded-lg border border-[#dce6ef] bg-[#f8fafc] p-3"
            >
              <CheckCircle2
                size={18}
                className="mt-0.5 shrink-0 text-[#14876b]"
              />

              <span className="text-[13px] leading-6 text-slate-700">
                {item}
              </span>
            </div>
          ))}
        </div>

        <Paragraph>
          Smaller bars may carry higher premiums
          per gram because manufacturing and
          distribution costs are spread across
          less gold. They can nevertheless offer
          flexibility when selling only part of
          a physical gold holding.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 3 — GOLD CFD TRADING
      ================================================= */}

      <ArticleSection
        id="gold-cfd-trading"
        eyebrow="Online Gold Trading"
        title="How Does XAUUSD Gold CFD Trading Work?"
      >
        <Paragraph>
          Gold CFDs allow traders to speculate
          on price movements by opening long
          or short positions. A long position
          benefits from rising gold prices before
          costs, while a short position benefits
          from declining prices before costs.
        </Paragraph>

        <Paragraph>
          Assuming a broker defines one standard
          gold lot as 100 troy ounces, a position
          of 0.01 lot represents one ounce,
          while 0.10 lot represents ten ounces.
          Contract sizes are not universal and
          must be checked against the specific
          account and instrument.
        </Paragraph>

        <div className="!my-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="overflow-hidden rounded-xl border border-emerald-200 bg-emerald-50">
            <div className="flex items-center gap-2 bg-[#14876b] px-4 py-3 text-[14px] font-black text-white">
              <TrendingUp
                size={22}
                className="shrink-0"
              />

              BUY — Long Position
            </div>

            <div className="p-4">
              <p className="!mb-0 text-[13px] leading-7 text-slate-700">
                A long gold position generates
                gross profit when the closing
                price exceeds the opening price.
                Falling prices produce losses.
              </p>

              <div
                dir="ltr"
                className="mt-3 rounded-lg bg-white p-3 text-center text-[13px] font-black text-emerald-700"
              >
                (3,300 − 3,000) × 1 = $300
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-red-200 bg-red-50">
            <div className="flex items-center gap-2 bg-[#c34b45] px-4 py-3 text-[14px] font-black text-white">
              <TrendingDown
                size={22}
                className="shrink-0"
              />

              SELL — Short Position
            </div>

            <div className="p-4">
              <p className="!mb-0 text-[13px] leading-7 text-slate-700">
                A short gold position generates
                gross profit when the closing
                price is below the opening price.
                Rising prices produce losses.
              </p>

              <div
                dir="ltr"
                className="mt-3 rounded-lg bg-white p-3 text-center text-[13px] font-black text-red-700"
              >
                (3,000 − 2,700) × 1 = $300
              </div>
            </div>
          </div>
        </div>

        <Paragraph>
          These examples exclude spreads,
          commissions and financing charges.
          The ability to trade both directions
          does not guarantee profitability.
          Short positions can experience substantial
          losses when gold prices rise unexpectedly.
        </Paragraph>

        <Paragraph>
          New traders can explore our{" "}
          <InternalLink href={LINKS.goldBeginners}>
            gold trading guide for beginners
          </InternalLink>{" "}
          to understand XAUUSD contract sizes,
          order types, platform functionality
          and the importance of risk management.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 4 — COMPARISON TABLE
      ================================================= */}

      <ArticleSection
        id="gold-comparison"
        eyebrow="Comparing Gold Investment Methods"
        title="Physical Gold vs. Gold CFDs: Complete Comparison"
      >
        <Paragraph>
          Comparing potential profits alone
          cannot determine which method of gold
          investment is more appropriate. Ownership,
          funding requirements, liquidity, holding
          costs and the possibility of forced
          liquidation are equally important.
        </Paragraph>

        <ComparisonTable
          title="Physical Gold Investment vs. Gold Trading"
          rows={comparisonRows}
        />

        <Paragraph>
          Physical gold removes certain trading
          account risks but introduces practical
          responsibilities related to authenticity,
          safekeeping and resale. CFD trading
          offers electronic execution and flexible
          position sizing, while introducing
          contractual and leveraged financial risks.
        </Paragraph>

        <Paragraph>
          Investors should also distinguish
          market liquidity from the liquidity of
          their specific product. A widely traded
          global gold market does not guarantee
          that an individual bullion dealer
          will immediately purchase every product
          at the international benchmark price.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 5 — FINANCIAL EXAMPLES
      ================================================= */}

      <ArticleSection
        id="profit-loss-comparison"
        eyebrow="Practical Investment Calculations"
        title="Gold Trading vs. Buying Gold: Profit and Loss Examples"
      >
        <Paragraph>
          Assume a hypothetical gold price of
          $3,000 per troy ounce. We compare buying
          one physical ounce, trading a CFD
          equivalent to one ounce and trading
          a larger position equivalent to ten
          ounces.
        </Paragraph>

        <Paragraph>
          These examples are not current market
          quotations or actual broker offers.
          All costs and margin conditions are
          hypothetical, using long positions
          and a common illustrative holding
          period for comparison.
        </Paragraph>

        <GoldPriceScenario />

        <SubHeading>
          Example 1: Buying One Ounce of Physical Gold
        </SubHeading>

        <Paragraph>
          Assume a dealer adds a $60 purchase
          premium to the $3,000 reference price.
          The initial purchase therefore costs
          $3,060. We also assume a $30 resale
          discount and $15 in storage and
          insurance expenses.
        </Paragraph>

        <Paragraph>
          If gold rises to $3,300, the net
          profit is $195 after deducting the
          total $105 in costs. If gold falls
          to $2,700, the net loss is $405.
          No additional trading margin is required
          to continue owning the fully paid bar.
        </Paragraph>

        <SubHeading>
          Example 2: Trading One Ounce of Gold
        </SubHeading>

        <Paragraph>
          A one-ounce CFD position has a
          notional value of $3,000. With assumed
          leverage of 1:10, the initial margin
          requirement is $300. For comparison,
          the account begins with $3,060,
          equivalent to the initial physical
          gold purchase amount.
        </Paragraph>

        <Paragraph>
          Assuming total trading costs of $5,
          a 10% increase produces a net profit
          of $295, while a 10% decline produces
          a net loss of $305, provided the
          position remains open until the
          specified closing price.
        </Paragraph>

        <SubHeading>
          Example 3: Trading Ten Ounces Using Leverage
        </SubHeading>

        <Paragraph>
          A ten-ounce gold position has a
          notional value of $30,000. At 1:10
          leverage, initial margin is $3,000.
          The hypothetical trading account
          contains $6,000 rather than only
          the minimum required margin.
        </Paragraph>

        <Paragraph>
          With assumed total costs of $50,
          a 10% gold price increase produces
          a net profit of $2,950. A 10%
          decline produces a net loss of
          $3,050, representing approximately
          50.8% of the starting account balance.
        </Paragraph>

        <FinancialScenarioCards />

        <ProfitLossChart />

        <Note title="Why Do Larger CFD Profits Not Prove Trading Is Better?">
          The ten-ounce example represents ten
          times the gold exposure of the other
          two examples. Increasing exposure
          magnifies both potential profits and
          potential losses. The scenarios use
          different exposure sizes and account
          capital amounts, so they are not
          equivalent-risk investments.
        </Note>

        <Paragraph>
          For additional examples covering
          contract sizes, lot values and stop-loss
          risk, explore our{" "}
          <InternalLink href={LINKS.goldProfit}>
            gold trading profit and loss calculator
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 6 — LEVERAGE AND MARGIN
      ================================================= */}

      <ArticleSection
        id="gold-leverage"
        eyebrow="Financial Leverage and Risk"
        title="How Does Leverage Affect Gold Trading?"
      >
        <Paragraph>
          Leverage reduces the initial margin
          required to establish a given market
          position. It does not reduce the
          financial impact of a price movement
          when the underlying position size
          remains unchanged.
        </Paragraph>

        <Paragraph>
          A ten-ounce position changes in value
          by $10 for every $1 movement in the
          gold price, before costs. That
          relationship remains the same whether
          the broker permits 1:10 leverage or
          a higher leverage ratio.
        </Paragraph>

        <LeverageExposureChart />

        <SubHeading>
          Account Capital, Margin and Notional Value
        </SubHeading>

        <div className="!my-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              title: "Account Capital",

              value: 6000,

              icon: Wallet,

              description:
                "The starting funds allocated to the trading account.",
            },
            {
              title: "Initial Margin",

              value: 3000,

              icon: LockKeyhole,

              description:
                "The amount required to establish the position.",
            },
            {
              title: "Notional Value",

              value: 30000,

              icon: Layers3,

              description:
                "The total financial exposure represented by ten ounces.",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-xl border border-[#dce6ef] bg-white p-4"
              >
                <div className="flex items-center gap-2 text-[13px] font-black text-[#102747]">
                  <Icon
                    size={19}
                    className="shrink-0 text-[#176ac8]"
                  />

                  {item.title}
                </div>

                <div className="mt-2 text-[24px] font-black text-[#102747]">
                  <Money value={item.value} />
                </div>

                <div className="mt-1 text-[12px] leading-6 text-slate-600">
                  {item.description}
                </div>
              </div>
            );
          })}
        </div>

        <SubHeading>
          When Can a Gold CFD Position Be Liquidated?
        </SubHeading>

        <Paragraph>
          Unrealized losses reduce account
          equity and can trigger margin-related
          position closures. These conditions
          depend on the broker's stop-out rules,
          margin calculation method and applicable
          regulatory requirements.
        </Paragraph>

        <Paragraph>
          Consider a separate account containing
          $3,100 and a gold position requiring
          $3,000 in initial margin. If the
          margin is assumed to remain fixed
          and the stop-out threshold equals
          50% of used margin, liquidation
          could occur when equity approaches
          $1,500.
        </Paragraph>

        <div className="!my-5 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">
          <div className="flex items-center gap-2 bg-[#102747] px-4 py-3 text-[14px] font-black text-white">
            <AlertTriangle
              size={20}
              className="shrink-0 text-[#e8bd64]"
            />

            Hypothetical Stop-Out Example
          </div>

          <div className="divide-y divide-slate-200">
            {[
              {
                label: "Starting Balance",

                value: "$3,100",
              },
              {
                label: "Assumed Fixed Margin",

                value: "$3,000",
              },
              {
                label: "Stop-Out Threshold",

                value: "50%",
              },
              {
                label: "Equity at Threshold",

                value: "$1,500",
              },
              {
                label: "Loss Before Trading Costs",

                value: "$1,600",
              },
              {
                label: "Gold Price Movement per Ounce",

                value: "−$160",
              },
              {
                label: "Approximate Gold Price",

                value: "$2,840",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-3 px-4 py-2.5"
              >
                <span className="text-[12px] leading-6 text-slate-600 sm:text-[13px]">
                  {item.label}
                </span>

                <span className="shrink-0 text-[13px] font-black text-[#102747] sm:text-[14px]">
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          <div className="bg-red-50 p-3.5 text-[12px] leading-7 text-red-800">
            Under these simplified assumptions,
            a decline of approximately 5.33%
            could trigger liquidation before gold
            reaches the 10% decline used in the
            earlier comparison. Actual costs and
            changing margin requirements can
            alter this threshold.
          </div>
        </div>

        <div className="!my-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <div className="flex items-center gap-2 text-[14px] font-black text-amber-900">
            <AlertTriangle
              size={21}
              className="shrink-0"
            />

            Margin Is Not the Maximum Potential Loss
          </div>

          <div className="mt-2 text-[13px] leading-7 text-amber-900">
            Leveraged gold trading can deplete
            account funds. Losses may exceed
            initial deposits where negative
            balance protection does not apply.
            Price gaps and execution slippage
            can also affect actual liquidation prices.
          </div>
        </div>

        <Paragraph>
          Broker Alarab provides educational
          tools to help explain the relationship
          between margin, position sizes,
          price movements and financial exposure.
        </Paragraph>

        <RelatedGoldTools />
      </ArticleSection>

      {/* =================================================
          SECTION 7 — COST COMPARISON
      ================================================= */}

      <ArticleSection
        id="gold-investment-costs"
        eyebrow="Understanding Investment Costs"
        title="Is Gold Trading Cheaper Than Buying Physical Gold?"
      >
        <Paragraph>
          Comparing physical gold and CFD costs
          requires examining the entire investment
          cycle. A low advertised trading spread
          does not necessarily establish the
          total cost of a leveraged position.
          Similarly, the quoted gold spot price
          does not represent the complete retail
          purchase price of a physical bar.
        </Paragraph>

        <ComparisonTable
          title="Physical Gold Costs vs. CFD Trading Costs"
          rows={costRows}
        />

        <SubHeading>
          Cost Breakdown of the Financial Examples
        </SubHeading>

        <CostBreakdown />

        <Paragraph>
          The examples assume fixed physical
          gold costs of $105 and CFD costs
          of $5 per ounce of notional exposure
          over the same unspecified illustrative
          holding period. These figures are
          assumptions, not estimates of typical
          market fees.
        </Paragraph>

        <Paragraph>
          Physical gold storage costs may be
          relatively low or substantial depending
          on the arrangement. CFD financing
          costs can accumulate over time and
          may change with market conditions
          and account terms.
        </Paragraph>

        <SubHeading>
          Gold Investment Break-Even Prices
        </SubHeading>

        <div className="!my-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-[#ead9ad] bg-[#fffbf0] p-4">
            <div className="flex items-center gap-2 text-[14px] font-black text-[#8c621d]">
              <Coins
                size={21}
                className="shrink-0"
              />

              Physical Gold Break-Even
            </div>

            <div className="mt-2 text-[28px] font-black text-[#8c621d]">
              $3,105
            </div>

            <div className="mt-1 text-[12px] leading-7 text-slate-700">
              A 3.5% increase in the reference
              gold price is required to cover
              the assumed $105 in total costs.
            </div>
          </div>

          <div className="rounded-xl border border-blue-200 bg-[#f1f7fd] p-4">
            <div className="flex items-center gap-2 text-[14px] font-black text-[#176ac8]">
              <ChartCandlestick
                size={21}
                className="shrink-0"
              />

              Gold CFD Break-Even
            </div>

            <div className="mt-2 text-[28px] font-black text-[#176ac8]">
              $3,005
            </div>

            <div className="mt-1 text-[12px] leading-7 text-slate-700">
              A one-ounce position requires
              approximately a 0.17% increase
              to cover the assumed $5 in costs.
            </div>
          </div>
        </div>

        <Paragraph>
          These break-even prices change if
          financing rates, resale discounts
          or holding periods change. Frequent
          CFD transactions can also produce
          cumulative trading costs exceeding
          the cost of purchasing and holding
          bullion over the same period.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 8 — LONG-TERM INVESTMENT
      ================================================= */}

      <ArticleSection
        id="long-term-gold-investment"
        eyebrow="Long-Term Gold Investment"
        title="Is Physical Gold Better for Long-Term Investment?"
      >
        <Paragraph>
          For investors seeking to hold gold
          for several years, ownership structure
          and ongoing costs become particularly
          important. Fully paid physical gold
          does not require maintaining a margin
          level, even during substantial price
          declines.
        </Paragraph>

        <Paragraph>
          Long-term CFD positions may encounter
          accumulated financing costs and changes
          in trading conditions. An investor
          can correctly anticipate a future
          price recovery yet experience forced
          liquidation before that recovery occurs.
        </Paragraph>

        <Paragraph>
          Gold can serve as one component of
          a diversified portfolio, but it is
          not consistently protected against
          inflation or economic uncertainty.
          Real interest rates, currency movements,
          investment demand and broader market
          conditions influence its performance.
        </Paragraph>

        <Paragraph>
          Readers can explore our analysis of{" "}
          <InternalLink href={LINKS.goldInflation}>
            how inflation affects gold prices
          </InternalLink>{" "}
          and our{" "}
          <InternalLink href={LINKS.goldForecast}>
            gold price forecast for 2027
          </InternalLink>{" "}
          to understand potential market
          drivers rather than treating any
          price forecast as a guaranteed outcome.
        </Paragraph>

        <Note title="Physical Gold Does Not Generate Regular Income">
          Gold does not pay interest or dividends
          simply because it is owned. Its potential
          investment return depends primarily
          on price appreciation after costs.
          Investors should consider opportunity
          costs when comparing gold with
          income-generating assets.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 9 — SHORT-TERM TRADING
      ================================================= */}

      <ArticleSection
        id="short-term-gold-trading"
        eyebrow="Short-Term Gold Market Exposure"
        title="When Is Gold CFD Trading Used for Short-Term Speculation?"
      >
        <Paragraph>
          Short-term traders seek exposure to
          price movements over minutes, hours
          or days. Electronic gold contracts
          allow positions to be opened and
          closed without the logistics of
          buying, transporting or reselling
          physical metal.
        </Paragraph>

        <Paragraph>
          However, execution speed does not
          make trading inherently profitable.
          Gold prices can move sharply following
          inflation releases, employment reports
          and central bank announcements.
          Spreads may widen, and execution
          prices may differ from expectations.
        </Paragraph>

        <Paragraph>
          Traders studying market conditions
          can review the{" "}
          <InternalLink href={LINKS.goldTradingTime}>
            best times to trade gold
          </InternalLink>
          , follow the{" "}
          <InternalLink href={LINKS.economicCalendar}>
            economic calendar
          </InternalLink>{" "}
          and explore historical{" "}
          <InternalLink href={LINKS.goldInterestRates}>
            gold price reactions to Federal Reserve decisions
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          Essential Skills Before Trading Gold
        </SubHeading>

        <div className="!my-5 space-y-3">
          {[
            {
              title: "Understand Position Size",

              text:
                "Identify the ounces represented by a contract and how price changes affect the position's financial value.",
            },
            {
              title: "Evaluate Financial Risk",

              text:
                "Understand how adverse price movements can affect available account equity and margin levels.",
            },
            {
              title: "Calculate Total Trading Costs",

              text:
                "Account for spreads, commissions and financing rather than considering gross trading profits alone.",
            },
            {
              title: "Understand Execution Conditions",

              text:
                "Consider market liquidity, economic announcements, price gaps and the possibility of execution slippage.",
            },
          ].map((item, index) => (
            <div
              key={item.title}
              className="flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf3fd] text-[13px] font-black text-[#176ac8]">
                {index + 1}
              </span>

              <div className="min-w-0">
                <div className="text-[14px] font-black text-[#102747]">
                  {item.title}
                </div>

                <div className="mt-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                  {item.text}
                </div>
              </div>
            </div>
          ))}
        </div>

        <Paragraph>
          Demo accounts can help explain
          platform operation and contract
          specifications without exposing real
          money to losses. However, simulated
          trading may not reproduce live
          execution conditions or the psychological
          effects of financial risk.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 10 — OTHER GOLD PRODUCTS
      ================================================= */}

      <ArticleSection
        id="gold-bars-jewelry-etf"
        eyebrow="Different Ways to Invest in Gold"
        title="Gold Bars vs. Jewelry vs. Gold ETFs"
      >
        <Paragraph>
          Physical gold bars and gold CFDs
          are not the only ways to obtain
          gold exposure. Jewelry, exchange-traded
          products and professionally stored
          bullion offer different ownership
          arrangements and cost structures.
        </Paragraph>

        <GoldProductCards />

        <SubHeading>
          Gold Bars or Gold Jewelry?
        </SubHeading>

        <Paragraph>
          Jewelry prices reflect both gold
          content and additional design,
          manufacturing and retail expenses.
          Those additional costs may not be
          recovered when jewelry is resold.
          Bullion bars generally provide more
          direct exposure to fine-gold content,
          while jewelry offers personal use.
        </Paragraph>

        <SubHeading>
          How Do Gold ETFs Work?
        </SubHeading>

        <Paragraph>
          Physically backed gold exchange-traded
          products can hold bullion through
          professional custody arrangements.
          Investors obtain exposure by purchasing
          shares or units through investment
          accounts instead of managing their
          own physical storage.
        </Paragraph>

        <Paragraph>
          Not every product marketed as a
          gold ETF holds physical gold.
          Some products use derivatives or
          invest in gold mining companies.
          Their performance, ownership rights
          and costs can differ significantly.
        </Paragraph>

        <Paragraph>
          Purchasing unleveraged gold ETF units
          with cash generally avoids margin-related
          liquidation, but does not eliminate
          market risk, management fees or
          product-specific risks.
        </Paragraph>

        <Paragraph>
          Retail investors should not assume
          that ETF ownership provides a right
          to collect physical gold bars.
          Redemption arrangements depend on the
          specific product and its prospectus.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 11 — INTERNATIONAL GOLD MARKETS
      ================================================= */}

      <ArticleSection
        id="gold-international-markets"
        eyebrow="Gold Investment Across Global Markets"
        title="Buying and Trading Gold in the Middle East and Southeast Asia"
      >
        <Paragraph>
          Although international gold prices
          are commonly quoted in US dollars
          per troy ounce, investors purchase
          bullion and fund investment accounts
          using local currencies. Exchange rates,
          dealer premiums, purity conventions
          and regulatory conditions can influence
          local investment outcomes.
        </Paragraph>

        <SubHeading>
          Gold Investment in Saudi Arabia, the UAE and Kuwait
        </SubHeading>

        <CountryCards countries={GCC_COUNTRIES} />

        <SubHeading>
          Gold Investment in Malaysia, Indonesia, Thailand and Singapore
        </SubHeading>

        <CountryCards countries={ASIAN_COUNTRIES} />

        <SubHeading>
          Calculating Physical Gold Prices in Local Currency
        </SubHeading>

        <Paragraph>
          To estimate the benchmark value of
          one gram of pure gold, divide the
          international price per troy ounce
          by 31.1035. Convert that amount using
          the applicable local exchange rate
          before adjusting for purity, dealer
          premiums and other charges.
        </Paragraph>

        <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-4">
          <div className="flex items-center gap-2 text-[14px] font-black text-[#102747]">
            <Calculator
              size={22}
              className="shrink-0 text-[#176ac8]"
            />

            Hypothetical Gold Price per Gram
          </div>

          <div
            dir="ltr"
            className="mt-4 rounded-lg bg-[#102747] p-4 text-center text-[17px] font-black text-white sm:text-[22px]"
          >
            $3,000 ÷ 31.1035 ≈ $96.45
          </div>

          <div className="mt-2 text-center text-[12px] leading-7 text-slate-600">
            Approximate benchmark value of one
            gram of pure gold before currency
            conversion and transaction costs.
          </div>
        </div>

        <Paragraph>
          Investors who measure returns in
          Malaysian ringgit, Indonesian rupiah,
          Thai baht or Singapore dollars may
          experience different percentage returns
          from the quoted US dollar gold price
          because currency exchange rates also
          change over time.
        </Paragraph>

        <Paragraph>
          For online trading, the accessibility
          of a broker's website does not
          establish authorization to serve every
          country. Investors should identify
          the legal entity responsible for their
          account and verify its permissions
          through the appropriate regulator.
        </Paragraph>

        <Paragraph>
          Broker Alarab's{" "}
          <InternalLink href={LINKS.licenses}>
            broker regulation and license database
          </InternalLink>{" "}
          and{" "}
          <InternalLink href={LINKS.verifyLicense}>
            broker licence verification guide
          </InternalLink>{" "}
          explain how to examine regulatory
          information. Country-specific tax
          treatment and product eligibility
          should be confirmed locally.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 12 — GOLD TRADING BROKERS
      ================================================= */}

      <ArticleSection
        id="gold-trading-brokers"
        eyebrow="Comparing Gold Trading Platforms"
        title="Gold Trading Brokers and XAUUSD Platforms"
      >
        <Paragraph>
          Investors considering gold CFDs rather
          than physical ownership should evaluate
          the broker's contractual conditions
          and financial protections instead
          of focusing exclusively on minimum
          deposits or advertised leverage.
        </Paragraph>

        <Paragraph>
          Important comparison criteria include
          XAUUSD contract size, minimum trading
          volume, spreads, commissions, overnight
          financing, margin requirements and
          the regulatory status of the legal
          entity serving the investor.
        </Paragraph>

        <GoldBrokerCards brokers={brokers} />

        <Paragraph>
          The displayed companies are not
          presented as an independent top-three
          ranking. Readers can explore our
          dedicated{" "}
          <InternalLink href={LINKS.goldBrokers}>
            best gold trading brokers comparison
          </InternalLink>{" "}
          or review additional commodity
          markets through our{" "}
          <InternalLink href={LINKS.commodities}>
            best commodity trading brokers
          </InternalLink>{" "}
          guide.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <InternalLink href={LINKS.compare}>
            broker comparison platform
          </InternalLink>{" "}
          allows readers to examine differences
          between providers before reviewing
          specific account conditions. Available
          products and financial protections
          can vary by country and legal entity.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 13 — INVESTMENT DECISION
      ================================================= */}

      <ArticleSection
        id="choose-gold-investment"
        eyebrow="Choosing a Gold Investment Method"
        title="How to Choose Between Gold Trading and Buying Gold Bars"
      >
        <Paragraph>
          The decision begins with identifying
          the purpose of obtaining gold exposure.
          Someone seeking direct ownership
          of a tangible asset has different
          requirements from an active trader
          seeking exposure to daily market
          price movements.
        </Paragraph>

        <InvestmentDecisionCards />

        <SubHeading>
          Five Questions Before Investing in Gold
        </SubHeading>

        <div className="!my-5 space-y-2.5">
          {[
            "Do I want to own physical gold or gain financial exposure to its price?",

            "Will I need these funds soon, or can I hold the investment for several years?",

            "How much financial loss can I absorb without affecting essential expenses?",

            "Do I understand all purchase, resale, trading and ongoing holding costs?",

            "Do I understand leveraged contracts, margin requirements and forced liquidation?",
          ].map((question, index) => (
            <div
              key={question}
              className="flex items-center gap-3 rounded-lg border border-[#dce6ef] bg-white p-3.5"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#102747] text-[12px] font-black text-white">
                {index + 1}
              </span>

              <span className="text-[13px] font-bold leading-7 text-slate-700">
                {question}
              </span>
            </div>
          ))}
        </div>

        <Paragraph>
          Some investors maintain physical
          gold or gold ETFs within a long-term
          portfolio and separately allocate
          funds to shorter-term trading.
          However, combining multiple gold
          products does not necessarily provide
          meaningful diversification when all
          positions depend on the same underlying
          gold price.
        </Paragraph>

        <Paragraph>
          Funds required for essential expenses,
          emergency savings or near-term
          financial obligations should not be
          treated as speculative trading capital.
          Leveraged losses can develop rapidly
          and may be difficult to recover.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 14 — CONCLUSION
      ================================================= */}

      <ArticleSection
        id="conclusion"
        eyebrow="Final Investment Considerations"
        title="Gold Trading or Buying Physical Gold: Which Is Better?"
      >
        <Paragraph>
          Physical gold bars are generally
          aligned with investors seeking direct
          ownership and long-term holding.
          Gold CFDs provide a different form
          of market exposure, allowing traders
          to speculate on price movements while
          accepting additional contractual,
          leveraged and execution risks.
        </Paragraph>

        <Paragraph>
          The financial examples demonstrate
          that identical gold exposure can
          produce identical gross price-related
          results before costs. Larger CFD
          positions magnify both potential
          profits and losses because they
          represent greater exposure to the
          underlying metal.
        </Paragraph>

        <Paragraph>
          Gold trading should not automatically
          be treated as a substitute for gold
          ownership, and physical gold should
          not be regarded as a guaranteed
          investment. The appropriate method
          depends on financial objectives,
          ownership preferences, costs, time
          horizon and the ability to absorb
          potential losses.
        </Paragraph>

        <RelatedGoldGuides />

        <FinalCTA />
      </ArticleSection>

      {/* =================================================
          SECTION 15 — FAQ
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="Gold Investment Questions"
        title="Gold Trading vs. Physical Gold: Frequently Asked Questions"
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
      </ArticleSection>

      {/* =================================================
          SECTION 16 — OFFICIAL SOURCES
      ================================================= */}

      <ArticleSection
        id="sources"
        eyebrow="Official References"
        title="Sources and References"
      >
        <Paragraph>
          This guide uses World Gold Council
          information on gold investment products
          and Financial Conduct Authority information
          on CFD regulation and risks to support
          its educational comparison of physical
          gold and leveraged trading.
        </Paragraph>

        <ArticleSources />

        <div className="!mt-5 rounded-xl border border-slate-200 bg-[#f8fafc] p-4">
          <div className="flex items-start gap-2.5">
            <Info
              size={19}
              className="mt-1 shrink-0 text-slate-500"
            />

            <p className="!mb-0 text-[11px] leading-7 text-slate-500 sm:text-[12px]">
              All prices, costs, leverage ratios
              and margin conditions used in this
              article are hypothetical and are
              provided for educational purposes.
              They do not represent live market
              quotations or actual broker offers.
              UK regulatory protections and CFD
              restrictions do not necessarily
              apply to accounts held under
              different international regulatory
              frameworks.
            </p>
          </div>
        </div>

        <div className="!mt-3 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <AlertTriangle
            size={21}
            className="mt-0.5 shrink-0 text-amber-700"
          />

          <div className="text-[12px] leading-7 text-amber-900">
            <strong>Risk Warning: </strong>

            Investing in gold and trading gold
            CFDs involve financial risk. Leveraged
            trading can result in the loss of
            all funds allocated to trading and,
            in certain circumstances, losses
            exceeding initial deposits. This
            content is educational and does not
            constitute personal investment advice,
            a recommendation to buy or sell,
            or a guarantee of future returns.
          </div>
        </div>
      </ArticleSection>

    </ArticleLayout>
  );
}

/* =========================================================
   END ARTICLE
========================================================= */
