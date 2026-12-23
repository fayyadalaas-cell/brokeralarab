import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  ArrowLeftRight,
  ExternalLink,
  Landmark,
  ChartCandlestick,
  Scale,
  Calculator,
  Wallet,
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  FileText,
  TrendingUp,
  TrendingDown,
  Coins,
  Users,
  Search,
  Clock,
  Star,
  Info,
  BarChart3,
  BriefcaseBusiness,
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
   ENGLISH ARTICLE — REAL STOCKS VS CFDs
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "stocks-vs-cfds";

const HERO_IMAGE = "/articles/stocks-vs-cfds.webp";

const CATEGORY = "Trading Guides";

const CATEGORY_HREF = "/en/articles";

/* =========================================================
   ARTICLE INFORMATION
========================================================= */

const ARTICLE = {
  title:
    "Buying Stocks vs Trading CFDs: Key Differences",

  seoTitle:
    "Real Stocks vs CFDs: What's the Difference?",

  titleMain:
    "Buying Stocks vs Trading CFDs:",

  titleHighlight:
    "Key Differences",

  description:
    "Learn the differences between buying real stocks and trading stock CFDs, including share ownership, dividends, leverage, trading fees and risks, with a practical example.",

  subcategory:
    "Stock and CFD Trading",

  articleType:
    "Stock Trading Guide",

  breadcrumb:
    "Real Stocks vs CFDs",

  author:
    "Broker Alarab Editorial Team",

  published:
    "2026-12-22",

  modified:
    "2026-12-22",

  heroAlt:
    "Comparison of real stock ownership and stock CFD trading, including financial markets and share price movements",

  heroCaption:
    "Buying real stocks and trading stock CFDs differ in ownership, leverage, trading costs and financial risks.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  stocks:
    "/en/best-brokers/stocks",

  brokers:
    "/en/brokers",

  compare:
    "/en/compare",

  compareAccounts:
    "/en/compare-accounts",

  licenses:
    "/en/licenses",

  spread:
    "/en/learn-trading/spread",

  fixedVariableSpread:
    "/en/articles/fixed-vs-variable-spread",

  leverage:
    "/en/articles/high-leverage-trading-risks",

  margin:
    "/en/articles/forex-balance-vs-free-margin",

  swap:
    "/en/articles/forex-swap-fees-calculation",

  clientFunds:
    "/en/articles/how-forex-brokers-protect-client-funds",

  verifyLicense:
    "/en/articles/how-to-verify-forex-broker-license",

  nasdaq:
    "/en/articles/nasdaq-100-trading-guide",

  sp500:
    "/en/articles/sp500-trading-guide",
};

/* =========================================================
   EDUCATIONAL REFERENCES
========================================================= */

const sources = [
  {
    title:
      "Investor.gov — Stocks and Shareholder Rights",

    url:
      "https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks",
  },

  {
    title:
      "ASIC Moneysmart — Contracts for Difference and Their Risks",

    url:
      "https://moneysmart.gov.au/complex-investment-products/contracts-for-difference-cfds",
  },
];

/* =========================================================
   BROKER TYPES
========================================================= */

type BrokerRow = {
  id?: number;
  slug?: string | null;
  broker_slug?: string | null;
  name?: string | null;
  name_en?: string | null;
  name_ar?: string | null;
  broker_name?: string | null;
  title?: string | null;
  logo?: string | null;
  logo_url?: string | null;
  image?: string | null;
  rating?: number | string | null;
  score?: number | string | null;
  overall_rating?: number | string | null;
  real_account_url?: string | null;
  account_url?: string | null;
  trading_assets?: unknown;
  assets?: unknown;
  instruments?: unknown;
};

type StockBroker = {
  slug: string;
  name: string;
  logo: string | null;
  rating: number;
  accountUrl: string | null;
  productType: string;
  description: string;
};

/* =========================================================
   VERIFIED STOCK CFD PRODUCTS

   These labels describe verified stock CFD products.
   Availability may vary by legal entity and residence.
========================================================= */

const VERIFIED_PRODUCTS: Record<
  string,
  {
    productType: string;
    description: string;
  }
> = {
  icmarkets: {
    productType:
      "Stock CFDs",

    description:
      "Compare global stock CFD specifications, commissions and available trading platforms.",
  },

  icmarketsglobal: {
    productType:
      "Stock CFDs",

    description:
      "Explore global stock CFD specifications, trading costs and margin requirements.",
  },

  pepperstone: {
    productType:
      "Share CFDs",

    description:
      "Explore available share CFD markets, trading conditions and execution costs.",
  },

  exness: {
    productType:
      "Stock CFDs",

    description:
      "Compare stock CFD accounts, contract specifications, leverage and trading conditions.",
  },
};

/* =========================================================
   BROKER HELPERS
========================================================= */

function normalizeName(value: unknown) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function normalizeText(value: unknown) {
  if (value === null || value === undefined) {
    return "";
  }

  if (
    Array.isArray(value) ||
    typeof value === "object"
  ) {
    return JSON.stringify(value).toLowerCase();
  }

  return String(value).toLowerCase();
}

function getTradingAssets(broker: BrokerRow) {
  return (
    broker.trading_assets ??
    broker.assets ??
    broker.instruments ??
    ""
  );
}

function supportsStocks(broker: BrokerRow) {
  const assets = normalizeText(
    getTradingAssets(broker)
  )
    .replace(
      /\b(?:stock|share|equity)\s+(?:market\s+)?(?:indices|indexes|index)\b/g,
      ""
    )
    .replace(
      /مؤشرات\s+الأسهم|مؤشرات\s+اسهم|مؤشرات\s+أسهم/g,
      ""
    );

  return (
    /\b(stocks?|shares?|equities)\b/.test(
      assets
    ) ||
    assets.includes("الأسهم") ||
    assets.includes("الاسهم") ||
    assets.includes("أسهم") ||
    assets.includes("اسهم")
  );
}

function getBrokerRating(broker: BrokerRow) {
  const rating = Number(
    broker.rating ??
      broker.overall_rating ??
      broker.score ??
      0
  );

  return Number.isFinite(rating) &&
    rating > 0 &&
    rating <= 5
    ? rating
    : 0;
}

function getBrokerSlug(broker: BrokerRow) {
  return (
    broker.slug ||
    broker.broker_slug ||
    ""
  );
}

function getBrokerName(broker: BrokerRow) {
  return (
    broker.name_en ||
    broker.name ||
    broker.broker_name ||
    broker.title ||
    broker.name_ar ||
    getBrokerSlug(broker)
  );
}

function getBrokerLogo(broker: BrokerRow) {
  return (
    broker.logo ||
    broker.logo_url ||
    broker.image ||
    null
  );
}

function getAccountUrl(broker: BrokerRow) {
  return (
    broker.real_account_url ||
    broker.account_url ||
    null
  );
}

function isValidAccountUrl(
  value: string | null
) {
  if (!value) return false;

  try {
    const url = new URL(value);

    return (
      url.protocol === "https:" ||
      url.protocol === "http:"
    );
  } catch {
    return false;
  }
}

/* =========================================================
   DYNAMIC STOCK BROKERS
========================================================= */

async function getStockBrokers(): Promise<
  StockBroker[]
> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select("*")
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {
      console.error(
        "[Stocks vs CFDs EN]",
        error.message
      );

      return [];
    }

    return ((data ?? []) as BrokerRow[])

      .filter(
        (broker) =>
          Boolean(getBrokerSlug(broker)) &&
          supportsStocks(broker)
      )

      .map((broker) => {
        const slug = getBrokerSlug(broker);

        const name = getBrokerName(broker);

        const product =
          VERIFIED_PRODUCTS[
            normalizeName(slug)
          ] ||
          VERIFIED_PRODUCTS[
            normalizeName(name)
          ];

        return {
          slug,
          name,

          logo:
            getBrokerLogo(broker),

          rating:
            getBrokerRating(broker),

          accountUrl:
            getAccountUrl(broker),

          productType:
            product?.productType ||
            "Verify Available Stock Products",

          description:
            product?.description ||
            "Review available stock products, contract specifications and trading fees under the relevant legal entity.",
        };
      })

      .sort(
        (a, b) =>
          b.rating - a.rating ||
          a.name.localeCompare(b.name)
      )

      .slice(0, 3);
  } catch (error) {
    console.error(
      "[Stocks vs CFDs EN]",
      error
    );

    return [];
  }
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "What is the difference between real stocks and CFDs?",

    answer:
      "Buying real stocks provides an ownership interest in a company, subject to the share class and custody arrangements. Stock CFDs provide exposure to changes in share prices without ownership of the underlying shares. The two products also differ in leverage, trading costs, shareholder rights and financial risks.",
  },

  {
    question:
      "Do you receive dividends when trading stock CFDs?",

    answer:
      "Stock CFD traders do not receive dividends as shareholders because they do not own the underlying shares. However, a CFD provider may apply dividend-related cash adjustments to long and short positions according to its contract specifications and terms.",
  },

  {
    question:
      "Does trading without leverage mean buying real stocks?",

    answer:
      "No. Some brokers offer unleveraged CFD positions. A leverage ratio of 1:1 does not automatically establish ownership of the underlying shares. Investors should check the product description and client agreement.",
  },

  {
    question:
      "Can you hold stock CFDs for the long term?",

    answer:
      "Some stock CFDs can be held for extended periods, subject to the provider's terms. Overnight financing, margin requirements and changes in contract specifications may affect the cost and ability to maintain a position.",
  },

  {
    question:
      "Can you buy real stocks on MetaTrader 5?",

    answer:
      "MetaTrader 5 supports different financial instruments depending on the broker and its market connections. However, many forex brokers offer stocks through CFDs. Seeing a stock symbol in MetaTrader does not establish ownership of the underlying share.",
  },

  {
    question:
      "Are real stocks less risky than CFDs?",

    answer:
      "Fully paid shares held in a cash account do not normally carry leveraged margin liquidation risk, but they remain exposed to market declines and potential investment losses. CFDs introduce additional leverage, margin, execution and counterparty risks.",
  },

  {
    question:
      "Can CFD losses exceed the initial margin?",

    answer:
      "Yes. Losses can exceed the initial margin used to open a CFD position. Whether losses can exceed the total money held in the trading account depends on negative balance protection, applicable regulations, client classification and the provider's terms.",
  },

  {
    question:
      "How do I know if a broker offers real stocks?",

    answer:
      "Check the product description, client agreement, securities custody arrangements and shareholder rights. Confirm whether purchasing the instrument provides an ownership interest in the underlying shares or merely creates a CFD position.",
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
    "Real Stocks",
    "Stock CFDs",
    "Stock Trading",
    "Share Ownership",
    "Financial Leverage",
    "Trading Costs",
  ],

  keywords: [
    "real stocks vs CFDs",
    "stocks vs CFDs",
    "difference between stocks and CFDs",
    "buying shares vs CFD trading",
    "share dealing vs CFDs",
    "stock CFDs explained",
    "real shares vs share CFDs",
    "stock CFD dividends",
    "stock CFD overnight fees",
    "stock trading without leverage",
    "risks of stock CFD trading",
    "stock ownership vs CFD trading",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Stock Trading",
    },

    {
      "@type": "Thing",
      name: "Contracts for Difference",
    },

    {
      "@type": "Thing",
      name: "Share Ownership",
    },

    {
      "@type": "Thing",
      name: "Financial Leverage",
    },

    {
      "@type": "Thing",
      name: "Stock Dividends",
    },
  ],

  sources,
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS — 10 SECTIONS
========================================================= */

const contents = [
  {
    id: "main-difference",
    label:
      "Real Stocks vs CFDs: Main Differences",
  },

  {
    id: "real-stocks",
    label:
      "How Does Buying Real Stocks Work?",
  },

  {
    id: "stock-cfds",
    label:
      "How Do Stock CFDs Work?",
  },

  {
    id: "comparison",
    label:
      "Stocks vs CFDs Comparison Table",
  },

  {
    id: "practical-example",
    label:
      "Practical Profit and Loss Example",
  },

  {
    id: "trading-costs",
    label:
      "Stock and CFD Trading Costs",
  },

  {
    id: "risks",
    label:
      "Stocks vs CFDs: Risk Comparison",
  },

  {
    id: "identify-product",
    label:
      "How to Identify Real Stocks and CFDs",
  },

  {
    id: "stock-brokers",
    label:
      "Stock and CFD Trading Brokers",
  },

  {
    id: "faq",
    label:
      "Frequently Asked Questions",
  },
];

/* =========================================================
   INTERNAL LINK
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
      className="font-bold !text-[#176ac8] !no-underline transition hover:!underline"
    >
      {children}
    </Link>
  );
}

/* =========================================================
   VISUAL PANEL
========================================================= */

function VisualPanel({
  title,
  icon,
  children,
  footer,
}: {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[17px] border border-[#dce5ed] bg-[#f4f7fa]"
    >
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <div className="shrink-0 text-[#e8bd64]">
          {icon}
        </div>

        <div className="min-w-0 text-[14px] font-black !leading-6 !text-white sm:text-[18px]">
          {title}
        </div>
      </div>

      <div className="p-2.5 sm:p-4">
        {children}
      </div>

      {footer ? (
        <div className="border-t border-[#dce5ed] bg-white px-3 py-2.5 text-[10px] leading-5 text-slate-500 sm:px-4 sm:text-[11px] sm:leading-6">
          {footer}
        </div>
      ) : null}
    </div>
  );
}

/* =========================================================
   STOCKS VS CFDs — QUICK OVERVIEW
========================================================= */

function MainDifferenceCards() {
  const items = [
    {
      title: "Real Stocks",

      subtitle: "Share Ownership",

      icon: <Landmark size={23} />,

      theme:
        "border-emerald-100 bg-[#eaf8f3]",

      color:
        "text-[#087c62]",

      features: [
        "Ownership interest in a company",
        "Shareholder rights by share class",
        "Full purchase value in a cash account",
        "Dividends when eligible",
      ],
    },

    {
      title: "Stock CFDs",

      subtitle: "Price Exposure",

      icon: <ChartCandlestick size={23} />,

      theme:
        "border-blue-100 bg-[#eaf2fc]",

      color:
        "text-[#176ac8]",

      features: [
        "Price exposure without ownership",
        "Long and short positions",
        "Margin trading under contract terms",
        "Possible financing and cash adjustments",
      ],
    },
  ];

  return (
    <VisualPanel
      title="Two Different Ways to Access Stock Markets"
      icon={<ArrowLeftRight size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {items.map((item) => (
          <div
            key={item.title}
            className={`min-w-0 rounded-xl border p-2.5 sm:p-5 ${item.theme}`}
          >
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white sm:h-12 sm:w-12 ${item.color}`}
              >
                {item.icon}
              </div>

              <div className="min-w-0">
                <div
                  className={`text-[12px] font-black leading-5 sm:text-lg ${item.color}`}
                >
                  {item.title}
                </div>

                <div className="text-[9px] font-bold leading-4 text-slate-500 sm:text-[11px]">
                  {item.subtitle}
                </div>
              </div>
            </div>

            <div className="mt-3 space-y-2 sm:mt-4 sm:space-y-3">
              {item.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-1.5 sm:gap-2"
                >
                  <CheckCircle2
                    size={15}
                    className={`mt-0.5 shrink-0 ${item.color}`}
                  />

                  <div className="text-[10px] font-medium leading-5 text-slate-700 sm:text-[13px] sm:leading-6">
                    {feature}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   SHAREHOLDER RIGHTS
========================================================= */

function ShareholderRights() {
  const items = [
    {
      title: "Share Ownership",

      description:
        "An ownership interest in a company.",

      icon: <Landmark size={22} />,
    },

    {
      title: "Dividends",

      description:
        "Eligibility for declared dividend payments.",

      icon: <Coins size={22} />,
    },

    {
      title: "Voting Rights",

      description:
        "Depending on share class and ownership terms.",

      icon: <Users size={22} />,
    },

    {
      title: "Holding Period",

      description:
        "No margin requirement for fully paid cash shares.",

      icon: <Clock size={22} />,
    },
  ];

  return (
    <VisualPanel
      title="What Do You Get When Buying Real Stocks?"
      icon={<BriefcaseBusiness size={22} />}
      footer="Voting rights, share transfers and custody arrangements may vary by share class, broker and account agreement."
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-[#dce5ed] bg-white p-3 sm:p-4"
          >
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-10 sm:w-10">
                {item.icon}
              </div>

              <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                {item.title}
              </div>
            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   LONG AND SHORT POSITIONS
========================================================= */

function TradingDirections() {
  return (
    <VisualPanel
      title="Long and Short Positions in Stock CFD Trading"
      icon={<ArrowLeftRight size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3">

        <div className="rounded-xl border border-emerald-100 bg-[#eaf8f3] p-3 sm:p-5">
          <div className="flex items-center gap-2 text-[#087c62]">
            <TrendingUp
              size={23}
              className="shrink-0"
            />

            <div className="text-[12px] font-black sm:text-[17px]">
              Long Position
            </div>

            <span className="ml-auto text-[9px] font-bold sm:text-xs">
              BUY
            </span>
          </div>

          <div className="mt-3 text-[11px] leading-5 text-slate-700 sm:text-[13px] sm:leading-7">
            A position generates a gross profit
            when the share price rises and a
            gross loss when the price falls.
          </div>

          <div className="mt-3 rounded-lg bg-white/80 p-2.5 text-center text-[12px] font-black text-[#087c62] sm:text-[15px]">
            Rising Prices
          </div>
        </div>

        <div className="rounded-xl border border-red-100 bg-[#fdf0f0] p-3 sm:p-5">
          <div className="flex items-center gap-2 text-[#b42336]">
            <TrendingDown
              size={23}
              className="shrink-0"
            />

            <div className="text-[12px] font-black sm:text-[17px]">
              Short Position
            </div>

            <span className="ml-auto text-[9px] font-bold sm:text-xs">
              SELL
            </span>
          </div>

          <div className="mt-3 text-[11px] leading-5 text-slate-700 sm:text-[13px] sm:leading-7">
            A position generates a gross profit
            when the share price falls and a
            gross loss when the price rises.
          </div>

          <div className="mt-3 rounded-lg bg-white/80 p-2.5 text-center text-[12px] font-black text-[#b42336] sm:text-[15px]">
            Falling Prices
          </div>
        </div>

      </div>
    </VisualPanel>
  );
}

/* =========================================================
   COMPARISON DATA
========================================================= */

const comparisonRows = [
  {
    feature: "Share Ownership",
    stocks: "Ownership interest",
    cfds: "No ownership",
  },
  {
    feature: "Product Type",
    stocks: "Security",
    cfds: "Derivative contract",
  },
  {
    feature: "Capital Required",
    stocks: "Full purchase value",
    cfds: "Contract margin",
  },
  {
    feature: "Leverage",
    stocks: "None in cash accounts",
    cfds: "Subject to terms",
  },
  {
    feature: "Dividends",
    stocks: "When eligible",
    cfds: "Cash adjustments",
  },
  {
    feature: "Voting Rights",
    stocks: "By share class",
    cfds: "Not available",
  },
  {
    feature: "Short Selling",
    stocks: "Special arrangements",
    cfds: "Subject to availability",
  },
  {
    feature: "Overnight Financing",
    stocks: "Generally none in cash accounts",
    cfds: "May apply",
  },
  {
    feature: "Margin Close-Out",
    stocks: "Not applicable to cash shares",
    cfds: "Possible",
  },
  {
    feature: "Share Transfers",
    stocks: "Subject to custody terms",
    cfds: "No underlying shares",
  },
  {
    feature: "Long-Term Holding",
    stocks: "Possible",
    cfds: "Subject to contract and costs",
  },
  {
    feature: "Main Risks",
    stocks: "Market and company risk",
    cfds: "Market, leverage and execution risk",
  },
];

/* =========================================================
   RESPONSIVE COMPARISON TABLE
========================================================= */

function ComparisonTable() {
  return (
    <VisualPanel
      title="Real Stocks vs Stock CFDs Comparison"
      icon={<Scale size={22} />}
      footer="This comparison considers fully paid shares in a cash account and stock CFDs. Share margin accounts may have different conditions."
    >
      <div className="overflow-hidden rounded-xl border border-[#dce5ed] bg-white">
        <table className="!m-0 w-full table-fixed border-collapse text-left">
          <thead className="bg-[#e7f0f9]">
            <tr>
              <th className="w-[32%] px-2 py-3 text-left text-[10px] font-black text-[#102747] sm:px-4 sm:text-[13px]">
                Feature
              </th>

              <th className="w-[34%] px-1.5 py-3 text-center text-[10px] font-black text-[#087c62] sm:px-4 sm:text-[13px]">
                Real Stocks
              </th>

              <th className="w-[34%] px-1.5 py-3 text-center text-[10px] font-black text-[#176ac8] sm:px-4 sm:text-[13px]">
                Stock CFDs
              </th>
            </tr>
          </thead>

          <tbody>
            {comparisonRows.map(
              (row, index) => (
                <tr
                  key={row.feature}
                  className={`border-t border-[#e2e8f0] ${
                    index % 2 === 0
                      ? "bg-white"
                      : "bg-[#f6f8fa]"
                  }`}
                >
                  <td className="break-words px-2 py-2.5 text-[10px] font-bold leading-5 text-[#102747] sm:px-4 sm:py-3.5 sm:text-[13px] sm:leading-6">
                    {row.feature}
                  </td>

                  <td className="break-words px-1.5 py-2.5 text-center text-[10px] font-semibold leading-5 text-slate-700 sm:px-4 sm:py-3.5 sm:text-[12px] sm:leading-6">
                    {row.stocks}
                  </td>

                  <td className="break-words px-1.5 py-2.5 text-center text-[10px] font-semibold leading-5 text-slate-700 sm:px-4 sm:py-3.5 sm:text-[12px] sm:leading-6">
                    {row.cfds}
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   PRACTICAL EXAMPLE
========================================================= */

function ExampleRow({
  label,
  value,
  color = "text-[#102747]",
}: {
  label: string;
  value: string;
  color?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-1.5 rounded-lg bg-white px-2 py-2.5 sm:px-3 sm:py-3">
      <span className="min-w-0 text-[10px] font-bold leading-5 text-slate-500 sm:text-[12px]">
        {label}
      </span>

      <span
        dir="ltr"
        className={`shrink-0 whitespace-nowrap text-[12px] font-black tabular-nums sm:text-[17px] ${color}`}
      >
        {value}
      </span>
    </div>
  );
}

function PracticalExample() {
  return (
    <VisualPanel
      title="Example: Buying or Trading Ten Shares"
      icon={<Calculator size={22} />}
      footer="Hypothetical prices for educational purposes. Calculations exclude spreads, commissions, financing and taxes. CFD margin close-out may occur before certain loss levels are reached."
    >
      <div className="mb-3 grid grid-cols-3 gap-1.5 sm:gap-3">
        {[
          {
            label: "Share Price",
            value: "$100",
          },
          {
            label: "Shares",
            value: "10",
          },
          {
            label: "Total Exposure",
            value: "$1,000",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-[#dce5ed] bg-white px-1 py-3 text-center sm:p-4"
          >
            <div className="text-[9px] font-bold text-slate-500 sm:text-[12px]">
              {item.label}
            </div>

            <div
              dir="ltr"
              className="mt-1.5 text-[17px] font-black text-[#176ac8] sm:text-[25px]"
            >
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 sm:gap-3">

        <div className="min-w-0 rounded-xl border border-emerald-100 bg-[#eaf8f3] p-2.5 sm:p-5">
          <div className="flex items-center gap-2 text-[#087c62]">
            <Landmark
              size={21}
              className="shrink-0"
            />

            <div className="text-[12px] font-black sm:text-[18px]">
              Real Stocks
            </div>
          </div>

          <div className="my-3 text-center">
            <div className="text-[10px] font-bold text-slate-500 sm:text-xs">
              Capital Required
            </div>

            <div
              dir="ltr"
              className="mt-1 text-[26px] font-black text-[#087c62] sm:text-[36px]"
            >
              $1,000
            </div>
          </div>

          <div className="space-y-1.5 sm:space-y-2">
            <ExampleRow
              label="Price at $105"
              value="+$50"
              color="text-emerald-700"
            />

            <ExampleRow
              label="Price at $95"
              value="-$50"
              color="text-red-700"
            />

            <ExampleRow
              label="Return / Loss"
              value="±5%"
            />
          </div>
        </div>

        <div className="min-w-0 rounded-xl border border-blue-100 bg-[#eaf2fc] p-2.5 sm:p-5">
          <div className="flex items-center gap-2 text-[#176ac8]">
            <ChartCandlestick
              size={21}
              className="shrink-0"
            />

            <div className="text-[12px] font-black sm:text-[18px]">
              Stock CFDs
            </div>
          </div>

          <div className="my-3 text-center">
            <div className="text-[10px] font-bold text-slate-500 sm:text-xs">
              Margin at 1:5 Leverage
            </div>

            <div
              dir="ltr"
              className="mt-1 text-[26px] font-black text-[#176ac8] sm:text-[36px]"
            >
              $200
            </div>
          </div>

          <div className="space-y-1.5 sm:space-y-2">
            <ExampleRow
              label="Price at $105"
              value="+$50"
              color="text-emerald-700"
            />

            <ExampleRow
              label="Price at $95"
              value="-$50"
              color="text-red-700"
            />

            <ExampleRow
              label="Relative to Margin"
              value="±25%"
            />
          </div>
        </div>

      </div>

      <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-100 bg-[#fff9e9] p-3">
        <Info
          size={18}
          className="mt-0.5 shrink-0 text-amber-700"
        />

        <div className="text-[11px] leading-6 text-amber-900 sm:text-[13px]">
          Gross profit or loss is identical
          because both positions have the
          same market exposure. However,
          the percentage relative to the
          capital or initial margin differs.
        </div>
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   TRADING COSTS
========================================================= */

const costRows = [
  {
    name: "Trading Commission",
    stocks: "Broker-dependent",
    cfds: "Account and contract dependent",
  },
  {
    name: "Bid-Ask Spread",
    stocks: "Market spread",
    cfds: "Market and provider spread",
  },
  {
    name: "Overnight Financing",
    stocks: "Generally none for cash shares",
    cfds: "May apply daily",
  },
  {
    name: "Custody Fees",
    stocks: "May apply",
    cfds: "No shares held in custody",
  },
  {
    name: "Currency Conversion",
    stocks: "May apply",
    cfds: "May apply",
  },
  {
    name: "Taxes and Charges",
    stocks: "Market and country dependent",
    cfds: "Contract and country dependent",
  },
];

function TradingCostsTable() {
  return (
    <VisualPanel
      title="Real Stock and CFD Trading Cost Comparison"
      icon={<Wallet size={22} />}
      footer="Fee structures vary between brokers. Review the applicable fee schedule and instrument specifications before trading."
    >
      <div className="overflow-hidden rounded-xl border border-[#dce5ed] bg-white">
        <table className="!m-0 w-full table-fixed border-collapse">
          <thead className="bg-[#e7f0f9]">
            <tr>
              <th className="w-[32%] px-2 py-3 text-left text-[10px] font-black text-[#102747] sm:px-4 sm:text-[13px]">
                Cost Type
              </th>

              <th className="w-[34%] px-1.5 py-3 text-center text-[10px] font-black text-[#087c62] sm:px-4 sm:text-[13px]">
                Real Stocks
              </th>

              <th className="w-[34%] px-1.5 py-3 text-center text-[10px] font-black text-[#176ac8] sm:px-4 sm:text-[13px]">
                Stock CFDs
              </th>
            </tr>
          </thead>

          <tbody>
            {costRows.map((row, index) => (
              <tr
                key={row.name}
                className={`border-t border-[#e2e8f0] ${
                  index % 2
                    ? "bg-[#f6f8fa]"
                    : "bg-white"
                }`}
              >
                <td className="px-2 py-2.5 text-left text-[10px] font-bold leading-5 text-[#102747] sm:px-4 sm:py-3.5 sm:text-[13px]">
                  {row.name}
                </td>

                <td className="break-words px-1.5 py-2.5 text-center text-[10px] font-medium leading-5 text-slate-700 sm:px-4 sm:py-3.5 sm:text-[12px]">
                  {row.stocks}
                </td>

                <td className="break-words px-1.5 py-2.5 text-center text-[10px] font-medium leading-5 text-slate-700 sm:px-4 sm:py-3.5 sm:text-[12px]">
                  {row.cfds}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   RISK CARDS
========================================================= */

function RiskCards() {
  const risks = [
    {
      title: "Market Risk",

      description:
        "Share prices may decline due to company performance or wider market conditions.",

      icon: <TrendingDown size={22} />,

      type: "Stocks and CFDs",
    },

    {
      title: "Leverage Risk",

      description:
        "Price movements have a greater impact relative to the initial margin.",

      icon: <BarChart3 size={22} />,

      type: "Leveraged CFDs",
    },

    {
      title: "Margin Close-Out",

      description:
        "Positions may be closed when available account equity becomes insufficient.",

      icon: <ShieldAlert size={22} />,

      type: "Margin Trading",
    },

    {
      title: "Counterparty Risk",

      description:
        "The CFD provider may be unable to fulfil its contractual obligations.",

      icon: <Landmark size={22} />,

      type: "Stock CFDs",
    },

    {
      title: "Liquidity Risk",

      description:
        "Orders may execute at unexpected prices during low liquidity or volatility.",

      icon: <ArrowLeftRight size={22} />,

      type: "Stocks and CFDs",
    },

    {
      title: "Custody and Broker Risk",

      description:
        "Asset and fund protection depend on the legal entity and regulatory framework.",

      icon: <ShieldCheck size={22} />,

      type: "Stocks and CFDs",
    },
  ];

  return (
    <VisualPanel
      title="Key Risks of Stock and CFD Trading"
      icon={<ShieldAlert size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3">
        {risks.map((risk) => (
          <div
            key={risk.title}
            className="min-w-0 rounded-xl border border-[#dce5ed] bg-white p-3 sm:p-4"
          >
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#fff1ed] text-[#ba503a] sm:h-11 sm:w-11">
                {risk.icon}
              </div>

              <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[15px]">
                {risk.title}
              </div>
            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
              {risk.description}
            </div>

            <div className="mt-2 rounded-md bg-[#f1f5f9] px-2 py-1.5 text-center text-[9px] font-bold leading-4 text-slate-600 sm:text-[10px]">
              {risk.type}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   PRODUCT IDENTIFICATION CHECKLIST
========================================================= */

function ProductChecklist() {
  const checks = [
    {
      title: "Instrument Type",

      description:
        "Check whether the product is described as a real stock or a CFD.",

      icon: <Search size={21} />,
    },

    {
      title: "Client Agreement",

      description:
        "Review your legal rights and the broker's obligations.",

      icon: <FileText size={21} />,
    },

    {
      title: "Share Custody",

      description:
        "Identify the custodian and ownership arrangements.",

      icon: <Landmark size={21} />,
    },

    {
      title: "Financing Costs",

      description:
        "Check overnight fees, borrowing costs and margin requirements.",

      icon: <Wallet size={21} />,
    },

    {
      title: "Shareholder Rights",

      description:
        "Review dividend eligibility, voting rights and share transfers.",

      icon: <Users size={21} />,
    },

    {
      title: "Broker Regulation",

      description:
        "Check the legal entity and its authorisation for the offered service.",

      icon: <ShieldCheck size={21} />,
    },
  ];

  return (
    <VisualPanel
      title="Six Checks to Identify Your Stock Trading Product"
      icon={<CheckCircle2 size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3">
        {checks.map((item) => (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-[#dce5ed] bg-white p-3 sm:p-4"
          >
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf8f3] text-[#087c62] sm:h-11 sm:w-11">
                {item.icon}
              </div>

              <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[15px]">
                {item.title}
              </div>
            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   BROKER LOGO
   NORMALIZED EXNESS & ULTIMA SIZES
========================================================= */

function BrokerLogo({
  broker,
}: {
  broker: StockBroker;
}) {
  const name = normalizeName(broker.name);
  const slug = normalizeName(broker.slug);

  const isExness =
    name === "exness" ||
    slug === "exness";

  const isUltima =
    name.includes("ultima") ||
    slug.includes("ultima");

  const isICMarkets =
    name.includes("icmarkets") ||
    slug.includes("icmarkets");

  const isPepperstone =
    name.includes("pepperstone") ||
    slug.includes("pepperstone");

  const logoSize = isExness
    ? "!h-[46px] !w-[135px] sm:!h-[58px] sm:!w-[146px]"

    : isUltima
      ? "!h-[65px] !w-[90px] sm:!h-[78px] sm:!w-[100px]"

      : "!h-[65px] !w-[155px] sm:!h-[85px] sm:!w-[195px]";

  const mobileScale = isExness
    ? "scale-[1.75]"

    : isICMarkets || isPepperstone
      ? "scale-[1.8]"

      : isUltima
        ? "scale-100"

        : "scale-[1.2]";

  return (
    <Link
      href={`/en/brokers/${broker.slug}`}
      aria-label={`${broker.name} Review`}
      className="!flex h-[82px] min-w-0 items-center justify-center overflow-hidden !no-underline sm:h-[96px] sm:overflow-visible"
    >
      {broker.logo ? (
        <img
          src={broker.logo}
          alt={`${broker.name} logo`}
          loading="lazy"
          className={`!m-0 !block !max-w-full !max-h-full !rounded-none object-contain ${logoSize} ${mobileScale} sm:scale-100`}
        />
      ) : (
        <span
          dir="ltr"
          className="text-center text-[16px] font-black text-[#102747]"
        >
          {broker.name}
        </span>
      )}
    </Link>
  );
}

/* =========================================================
   DYNAMIC BROKER SHOWCASE
========================================================= */

function BrokerShowcase({
  brokers,
}: {
  brokers: StockBroker[];
}) {
  return (
    <div
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[17px] border border-[#dce5ed] bg-[#f4f7fa]"
    >
      <div className="bg-gradient-to-r from-[#102747] to-[#264662] px-4 py-5 sm:px-6 sm:py-6">
        <div className="flex items-center gap-2.5">
          <ChartCandlestick
            size={25}
            className="shrink-0 text-[#e8bd64]"
          />

          <div className="text-[17px] font-black !leading-7 !text-white sm:text-[23px]">
            Stock Trading Brokers
          </div>
        </div>

        <div className="mt-1.5 text-[11px] leading-6 text-slate-200 sm:text-[13px]">
          Compare available stock products, fees,
          platforms and contract specifications.
        </div>
      </div>

      {brokers.length > 0 ? (
        <div
          className={`grid grid-cols-1 items-stretch gap-2.5 p-2.5 sm:p-4 ${
            brokers.length === 3

              ? "md:grid-cols-3"

              : brokers.length === 2

                ? "md:grid-cols-2"

                : ""
          }`}
        >
          {brokers.map((broker) => (
            <div
              key={broker.slug}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce5ed] bg-white p-3 shadow-sm sm:p-4"
            >
              {/* LOGO AND RATING */}

              <div className="grid grid-cols-[minmax(0,1fr)_84px] items-center gap-2 md:grid-cols-1 md:gap-3">
                <BrokerLogo broker={broker} />

                <div className="flex min-h-[57px] flex-col items-center justify-center rounded-lg border border-blue-100 bg-[#eaf2fc] px-2 py-2 sm:min-h-[60px]">
                  <div
                    dir="ltr"
                    className="flex items-center gap-1 text-[22px] font-black leading-none text-[#176ac8]"
                  >
                    {broker.rating > 0
                      ? broker.rating.toFixed(2)
                      : "—"}

                    {broker.rating > 0 && (
                      <Star
                        size={14}
                        className="fill-amber-500 text-amber-500"
                      />
                    )}
                  </div>

                  <div className="mt-1 text-[9px] font-bold text-slate-500">
                    {broker.rating > 0
                      ? "Out of 5"
                      : "Rating"}
                  </div>
                </div>
              </div>

              {/* BROKER NAME */}

              <div
                dir="ltr"
                className="mt-2 text-center text-[14px] font-black text-[#102747] sm:mt-3 sm:text-[16px]"
              >
                {broker.name}
              </div>

              {/* PRODUCT LABEL */}

              <div className="mt-2 rounded-lg bg-[#f0f5fa] px-2 py-2 text-center text-[11px] font-black leading-5 text-[#176ac8] sm:text-[12px]">
                {broker.productType}
              </div>

              <div className="hidden flex-1 py-3 text-center text-[12px] leading-6 text-slate-600 md:block">
                {broker.description}
              </div>

              {/* ACTION BUTTONS */}

              <div className="mt-auto grid grid-cols-2 gap-2 pt-3 md:grid-cols-1">

                {isValidAccountUrl(
                  broker.accountUrl
                ) ? (
                  <a
                    href={`/go/${broker.slug}?type=real&source=${SLUG}`}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="!flex min-h-[40px] min-w-0 items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 text-center text-[11px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:text-[13px]"
                  >
                    Open Account

                    <ExternalLink
                      size={13}
                      className="shrink-0"
                    />
                  </a>
                ) : (
                  <span className="flex min-h-[40px] items-center justify-center rounded-lg bg-slate-100 px-2 text-center text-[10px] text-slate-500">
                    Link Unavailable
                  </span>
                )}

                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className="!flex min-h-[40px] min-w-0 items-center justify-center rounded-lg border border-[#176ac8] bg-white px-2 text-center text-[11px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:text-[13px]"
                >
                  Broker Review
                </Link>

              </div>
            </div>
          ))}
        </div>
      ) : null}

      <div className="px-3 pb-3 pt-2 sm:px-4 sm:pb-4">
        <Link
          href={LINKS.stocks}
          className="!flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-3 py-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[14px]"
        >
          View All Stock Trading Brokers

          <ArrowRight
            size={17}
            className="shrink-0"
          />
        </Link>
      </div>

      <div className="border-t border-[#dce5ed] bg-[#f7f9fb] px-3 py-3 text-[10px] leading-6 text-slate-500 sm:text-[11px]">
        Brokers are selected from the Broker Alarab
        database based on stock trading availability
        and ratings. Inclusion does not mean a broker
        offers real share ownership. Products and
        conditions vary by country and legal entity.
        Broker Alarab may receive compensation through
        referral links. CFD trading involves a high
        risk of financial loss.
      </div>
    </div>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

function RelatedArticles() {
  const articles = [
    {
      title:
        "How to Trade the S&P 500 Index",

      href: LINKS.sp500,
    },

    {
      title:
        "How to Trade the Nasdaq 100 Index",

      href: LINKS.nasdaq,
    },

    {
      title:
        "The Risks of High Leverage Trading",

      href: LINKS.leverage,
    },

    {
      title:
        "How Forex Brokers Protect Client Funds",

      href: LINKS.clientFunds,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
      {articles.map((article) => (
        <Link
          key={article.href}
          href={article.href}
          className="!flex items-center gap-2.5 rounded-lg border border-[#dce5ed] bg-[#f5f8fc] px-3 py-3 !no-underline transition hover:border-blue-200 hover:bg-blue-50"
        >
          <FileText
            size={18}
            className="shrink-0 text-[#176ac8]"
          />

          <span className="min-w-0 flex-1 text-[12px] font-bold leading-6 text-[#102747] sm:text-[13px]">
            {article.title}
          </span>

          <ArrowRight
            size={15}
            className="shrink-0 text-[#176ac8]"
          />
        </Link>
      ))}
    </div>
  );
}

/* =========================================================
   ARTICLE SOURCES
========================================================= */

function ArticleSources() {
  return (
    <div className="!my-4 space-y-2">
      {sources.map((source) => (
        <a
          key={source.url}
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="!flex items-center gap-2 rounded-lg border border-[#dce5ed] bg-[#f5f8fc] px-3 py-2.5 !no-underline transition hover:bg-blue-50"
        >
          <FileText
            size={17}
            className="shrink-0 text-[#176ac8]"
          />

          <span className="min-w-0 flex-1 text-[11px] font-bold leading-6 text-[#176ac8] sm:text-[12px]">
            {source.title}
          </span>

          <ExternalLink
            size={15}
            className="shrink-0 text-slate-500"
          />
        </a>
      ))}
    </div>
  );
}

/* =========================================================
   FAQ STRUCTURED DATA
========================================================= */

function FAQStructuredData() {
  const structuredData = {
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
          structuredData
        ).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function StocksVsCFDsPage() {
  const brokers = await getStockBrokers();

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
            The main{" "}
            <Strong>
              difference between buying real
              stocks and trading CFDs
            </Strong>{" "}
            is ownership. Buying real shares
            provides an ownership interest in
            a company, while trading stock CFDs
            provides exposure to changes in
            share prices without ownership of
            the underlying shares.
          </Paragraph>

          <Paragraph>
            Popular companies such as Apple,
            Microsoft and Tesla may appear
            on both investment platforms and
            forex trading platforms. However,
            an identical stock symbol does
            not mean the financial product
            or the investor's legal rights
            are the same.
          </Paragraph>

          <Paragraph>
            This guide explains how real stocks
            and contracts for difference work,
            compares ownership, dividends,
            leverage, trading fees and risks,
            and provides a practical profit
            and loss example to help beginners
            understand the differences.
          </Paragraph>
        </>
      }
    >

      {/* =====================================================
          SECTION 1
          MAIN DIFFERENCE
      ===================================================== */}

      <ArticleSection
        id="main-difference"
        title="What Is the Difference Between Stocks and CFDs?"
      >
        <Paragraph>
          Buying a real stock involves acquiring
          a security that represents an ownership
          interest in a publicly traded company.
          The value of the investment changes
          according to the company's share
          price, business performance and
          broader market conditions.
        </Paragraph>

        <Paragraph>
          A contract for difference, commonly
          known as a CFD, is a financial derivative
          whose value references an underlying
          asset. In stock CFD trading, the
          underlying reference is the price
          of a company's shares.
        </Paragraph>

        <MainDifferenceCards />

        <Paragraph>
          For example, an investor who purchases
          real Apple shares obtains an ownership
          interest under the applicable share
          class and custody arrangements.
          A trader who opens a CFD position
          on Apple instead enters a contract
          linked to its share price without
          becoming a shareholder through
          that contract.
        </Paragraph>

        <Note title="The Same Share Price, but a Different Financial Product">
          Stock investors and CFD traders may
          follow the same company, chart and
          underlying share price. However,
          their legal rights, trading costs
          and financial risks can differ
          substantially.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
          REAL STOCK OWNERSHIP
      ===================================================== */}

      <ArticleSection
        id="real-stocks"
        title="How Does Buying Real Stocks Work?"
      >
        <Paragraph>
          Real stocks are securities representing
          ownership interests in a company.
          When purchasing fully paid shares
          through a cash investment account,
          the investor generally pays the full
          purchase value plus any applicable
          transaction charges.
        </Paragraph>

        <Paragraph>
          If the share price increases after
          purchase, the market value of the
          investment increases. If the price
          falls, its market value decreases.
          A gain or loss on the sale is
          realised when the investor sells
          the shares.
        </Paragraph>

        <ShareholderRights />

        <SubHeading>
          Are Shares Registered in the Investor's Name?
        </SubHeading>

        <Paragraph>
          Share registration depends on the
          market, broker and securities custody
          arrangements. Shares may be registered
          directly in an investor's name or
          held through a nominee or intermediary
          on behalf of the beneficial owner.
        </Paragraph>

        <Paragraph>
          Holding shares through a nominee
          does not automatically turn them
          into CFDs. However, investors should
          understand their ownership rights,
          share transfer procedures and the
          treatment of their assets if the
          broker or custodian becomes insolvent.
        </Paragraph>

        <SubHeading>
          Do All Stocks Pay Dividends?
        </SubHeading>

        <Paragraph>
          No. Companies may distribute part
          of their earnings to eligible
          shareholders, but dividend payments
          are not guaranteed. Some businesses
          retain earnings to finance their
          operations, expansion or future
          growth.
        </Paragraph>

        <Paragraph>
          Rights can also differ between
          ordinary shares, preferred shares
          and fractional share arrangements.
          An investor should not assume that
          all share products provide identical
          voting or transfer rights.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
          STOCK CFDs
      ===================================================== */}

      <ArticleSection
        id="stock-cfds"
        title="How Do Stock CFDs Work?"
      >
        <Paragraph>
          Stock CFD trading is based on the
          difference between the opening
          and closing price of a position.
          Gross profit or loss depends on
          the direction of the trade, contract
          size and price movement. Applicable
          fees and financing costs affect
          the final result.
        </Paragraph>

        <Paragraph>
          CFDs may allow traders to open long
          positions to gain exposure to rising
          prices or short positions to gain
          exposure to falling prices, without
          owning the underlying shares.
        </Paragraph>

        <TradingDirections />

        <SubHeading>
          How Does Leverage Work in Stock CFD Trading?
        </SubHeading>

        <Paragraph>
          Leverage allows traders to control
          a market position with a smaller
          initial margin than the position's
          total notional value. For example,
          leverage of 1:5 corresponds to a
          theoretical initial margin requirement
          of 20% of the position's value.
        </Paragraph>

        <Paragraph>
          A smaller margin requirement does
          not mean a smaller market risk.
          Profit and loss are calculated using
          the full position exposure, which
          may result in losses exceeding
          the initial margin.
        </Paragraph>

        <Paragraph>
          For a more detailed explanation,
          see our guide to the{" "}
          <InternalLink href={LINKS.leverage}>
            risks of high leverage trading
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          What Happens When a Company Pays a Dividend?
        </SubHeading>

        <Paragraph>
          CFD traders do not receive dividends
          in their capacity as shareholders.
          However, providers may apply
          dividend-related cash adjustments
          when the underlying share trades
          ex-dividend.
        </Paragraph>

        <Paragraph>
          Depending on the provider's terms,
          a long position may receive a
          cash adjustment, while a short
          position may be subject to a
          corresponding deduction. The
          amount and treatment can vary
          by market, contract and provider.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
          COMPARISON
      ===================================================== */}

      <ArticleSection
        id="comparison"
        title="Real Stocks vs CFDs: Full Comparison"
      >
        <Paragraph>
          Comparing real shares and stock CFDs
          involves more than the amount of
          capital needed to open a position.
          Ownership rights, financing, execution,
          holding costs and margin requirements
          are also important differences.
        </Paragraph>

        <ComparisonTable />

        <SubHeading>
          Can a Broker Offer Both Real Stocks and CFDs?
        </SubHeading>

        <Paragraph>
          Yes. Some multi-asset investment
          platforms provide access to both
          real shares and stock CFDs. Other
          online trading providers specialise
          primarily in derivatives, including
          forex and share CFDs.
        </Paragraph>

        <Paragraph>
          Product availability may also differ
          between legal entities operating under
          the same brand. International clients
          should therefore check the exact
          account provider, their country of
          residence and the financial product
          available to them.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
          PRACTICAL EXAMPLE
      ===================================================== */}

      <ArticleSection
        id="practical-example"
        title="Stock vs CFD Trading: Practical Profit and Loss Example"
      >
        <Paragraph>
          To illustrate the effect of leverage,
          assume a company's shares are trading
          at $100 each. Both a stock investor
          and a CFD trader want exposure to
          ten shares, representing a total
          market position of $1,000.
        </Paragraph>

        <Paragraph>
          The real stock investor requires
          $1,000 before fees when purchasing
          through a cash account. The CFD
          trader using illustrative leverage
          of 1:5 requires an initial margin
          of $200 for the same market exposure.
        </Paragraph>

        <PracticalExample />

        <SubHeading>
          How Is Profit or Loss Calculated?
        </SubHeading>

        <div className="!my-4 rounded-xl border border-blue-100 bg-[#edf4fb] p-3 text-center sm:p-5">
          <div className="text-[12px] font-bold text-[#102747] sm:text-sm">
            Gross Profit or Loss Formula
            for a Long Position
          </div>

          <div className="mt-2 text-[12px] font-black leading-7 text-[#176ac8] sm:text-[17px]">
            Price Difference × Equivalent Share Quantity
          </div>

          <div
            dir="ltr"
            className="mt-3 rounded-lg bg-white px-2 py-3 font-mono text-[16px] font-bold text-[#102747] sm:text-[22px]"
          >
            ($105 - $100) × 10 = $50
          </div>
        </div>

        <Paragraph>
          The gross profit or loss is the
          same for both positions because
          their total market exposure is
          identical. However, a $50 result
          represents 5% of the fully paid
          stock investment and 25% of the
          CFD position's initial margin,
          before trading costs.
        </Paragraph>

        <Note title="Initial Margin Is Not the Maximum Potential Loss">
          The $200 margin in this example
          is the initial amount required
          to open the hypothetical CFD
          position. It does not necessarily
          represent the maximum loss.
          Account equity, margin requirements
          and close-out rules determine
          whether the position can remain open.
        </Note>

        <Paragraph>
          Learn more about the relationship
          between account equity, floating
          profit and loss, and available
          margin in our guide to{" "}
          <InternalLink href={LINKS.margin}>
            the difference between balance
            and free margin
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
          TRADING COSTS
      ===================================================== */}

      <ArticleSection
        id="trading-costs"
        title="Trading Fees: Real Shares vs Stock CFDs"
      >
        <Paragraph>
          The cost of purchasing real stocks
          can differ from the cost of trading
          stock CFDs. The difference becomes
          particularly relevant when positions
          are held for longer periods or
          when trading involves frequent
          transactions.
        </Paragraph>

        <TradingCostsTable />

        <SubHeading>
          Stock Trading Commissions and Spreads
        </SubHeading>

        <Paragraph>
          Stockbrokers may charge commissions
          when investors buy or sell shares.
          These charges may take the form
          of a fixed transaction fee or a
          percentage of the trade value.
          Some platforms offer commission-free
          trading on selected real stock
          products while applying other charges.
        </Paragraph>

        <Paragraph>
          Stock CFD costs may include the
          bid-ask spread, trading commissions
          or both, depending on the provider,
          account and contract specifications.
        </Paragraph>

        <Paragraph>
          For more information about how
          pricing models affect trading costs,
          read our guide to{" "}
          <InternalLink href={LINKS.fixedVariableSpread}>
            fixed and variable spreads
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          Overnight Financing and Long-Term Holding Costs
        </SubHeading>

        <Paragraph>
          Investors holding fully paid real
          shares in a cash account do not
          normally pay daily financing charges
          simply for keeping the shares.
          Custody, account or other service
          fees may still apply. Financing
          charges can arise when shares
          are purchased with borrowed funds.
        </Paragraph>

        <Paragraph>
          Stock CFD providers may apply overnight
          financing to positions held beyond
          a specified time. These charges
          can depend on the total position
          value, applicable financing rate
          and whether the trade is long
          or short.
        </Paragraph>

        <Paragraph>
          Financing mechanisms differ across
          markets and financial instruments.
          Our guide to{" "}
          <InternalLink href={LINKS.swap}>
            forex swap fees and their calculation
          </InternalLink>{" "}
          explains the broader concept of
          overnight trading costs.
        </Paragraph>

        <Note title="Commission-Free Does Not Mean Cost-Free">
          Even where a broker charges no
          direct trading commission, currency
          conversion, spreads, financing,
          custody fees, taxes and other
          applicable charges can affect
          the total cost.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
          RISK COMPARISON
      ===================================================== */}

      <ArticleSection
        id="risks"
        title="Are CFDs Riskier Than Buying Real Stocks?"
      >
        <Paragraph>
          Both real stock investment and stock
          CFD trading involve financial risk.
          However, leveraged CFDs introduce
          additional risks associated with
          margin requirements, forced position
          closure, execution and the contractual
          relationship with the CFD provider.
        </Paragraph>

        <RiskCards />

        <SubHeading>
          Can Investors Lose All Their Money in Real Stocks?
        </SubHeading>

        <Paragraph>
          Yes. A company's shares may lose
          considerable value due to financial
          difficulties, declining business
          performance or insolvency.
          Shareholders may lose their entire
          investment in a company.
        </Paragraph>

        <Paragraph>
          When fully paid shares are purchased
          without borrowing, losses from the
          stock's price falling to zero are
          generally limited to the amount
          invested in those shares, excluding
          other costs and obligations.
        </Paragraph>

        <SubHeading>
          Can CFD Losses Exceed the Initial Margin?
        </SubHeading>

        <Paragraph>
          CFD losses can exceed the initial
          margin because profit and loss
          are based on the full market
          exposure of the position rather
          than the margin used to open it.
        </Paragraph>

        <Paragraph>
          Negative balance protection may
          limit eligible retail clients'
          losses to the funds in their CFD
          trading account under certain
          regulatory frameworks. However,
          protections vary by jurisdiction,
          account classification and the
          broker's legal entity.
        </Paragraph>

        <Paragraph>
          It is therefore important to understand
          the applicable regulatory protections.
          Our guide to{" "}
          <InternalLink href={LINKS.clientFunds}>
            how forex brokers protect client funds
          </InternalLink>{" "}
          explains common safeguarding arrangements
          and their limitations.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
          IDENTIFYING REAL STOCKS AND CFDs
      ===================================================== */}

      <ArticleSection
        id="identify-product"
        title="How to Tell Whether You Are Buying Real Stocks or CFDs"
      >
        <Paragraph>
          Stock symbols such as AAPL, MSFT
          and TSLA appear on many international
          investment and trading platforms.
          However, a familiar stock symbol
          does not establish whether the
          instrument provides share ownership
          or contractual price exposure.
        </Paragraph>

        <ProductChecklist />

        <SubHeading>
          Does 1:1 Leverage Mean You Own the Stock?
        </SubHeading>

        <Paragraph>
          Not necessarily. Some brokers
          may offer unleveraged CFD positions
          where the amount required to open
          a trade is equal to its market
          exposure. The instrument may
          still be a derivative contract
          rather than a real share.
        </Paragraph>

        <SubHeading>
          Are Stocks on MT4 and MT5 Real Shares?
        </SubHeading>

        <Paragraph>
          Many forex brokers offer stock
          trading through MetaTrader 4 and
          MetaTrader 5 using contracts
          for difference.
        </Paragraph>

        <Paragraph>
          However, MetaTrader 5 can support
          different instruments and exchange
          connections depending on the
          broker's setup. The platform
          name alone does not determine
          the type of ownership.
        </Paragraph>

        <Paragraph>
          Product descriptions, instrument
          specifications and client agreements
          should establish the nature of
          the investment or trading product.
          You can also follow our guide to{" "}
          <InternalLink href={LINKS.verifyLicense}>
            verifying a forex broker's licence
          </InternalLink>{" "}
          to understand how to check the
          relevant legal entity.
        </Paragraph>

        <Note title="An Important Question Before Opening an Account">
          Ask the broker whether placing
          a buy order results in ownership
          of a real share held on your
          behalf or creates a CFD position
          linked to its market price.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
          STOCK TRADING BROKERS
      ===================================================== */}

      <ArticleSection
        id="stock-brokers"
        title="Stock Trading and Stock CFD Brokers"
      >
        <Paragraph>
          Online brokers provide different
          ways to access US, European,
          Asian and other international
          stock markets. These services
          may include real share ownership,
          share CFD trading or both, depending
          on the legal entity, account and
          client's country of residence.
        </Paragraph>

        <Paragraph>
          The Broker Alarab guide to the{" "}
          <InternalLink href={LINKS.stocks}>
            best stock trading brokers
          </InternalLink>{" "}
          provides information about brokers
          supporting stock products, including
          their regulations, platforms,
          available accounts and overall
          ratings.
        </Paragraph>

        <BrokerShowcase brokers={brokers} />

        <SubHeading>
          What Should You Compare When Choosing a Stock Broker?
        </SubHeading>

        <Paragraph>
          Relevant comparison criteria include
          the type of stock product, regulatory
          authorisation, trading fees, available
          exchanges, custody arrangements
          or contract execution, margin
          requirements and funding conditions.
        </Paragraph>

        <Paragraph>
          International investors should also
          review product restrictions in
          their country of residence, as
          real share dealing and CFD trading
          may be subject to different local
          requirements.
        </Paragraph>

        <Paragraph>
          It is also important to distinguish
          individual company shares from
          stock index products, which track
          the performance of a group of
          companies rather than a single
          business.
        </Paragraph>

        <SubHeading>
          Related Stock and Index Trading Guides
        </SubHeading>

        <RelatedArticles />
      </ArticleSection>

      {/* =====================================================
          SECTION 10
          FREQUENTLY ASKED QUESTIONS
      ===================================================== */}

      <ArticleSection
        id="faq"
        title="Frequently Asked Questions About Stocks and CFDs"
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

        <SubHeading>
          Final Thoughts
        </SubHeading>

        <Paragraph>
          The fundamental difference between
          real stocks and CFDs is ownership.
          Real shares represent an interest
          in a company, subject to the
          applicable ownership and custody
          arrangements. Stock CFDs instead
          provide contractual exposure to
          changes in share prices.
        </Paragraph>

        <Paragraph>
          The products also differ in shareholder
          rights, holding costs, leverage
          and financial risk. Understanding
          these distinctions is essential
          before using an online broker
          to access global stock markets.
        </Paragraph>

        <SubHeading>
          Educational References
        </SubHeading>

        <ArticleSources />

        <Note title="Trading Risk Disclosure">
          Broker Alarab provides educational
          information and broker comparisons,
          not personalised investment
          recommendations. Investing in stocks
          involves the risk of capital loss.
          CFDs are complex financial instruments
          that introduce additional leverage,
          margin and execution risks. Product
          availability and regulatory protections
          vary by jurisdiction and legal entity.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}