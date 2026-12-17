import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  ArrowLeftRight,
  Wallet,
  Calculator,
  BarChart3,
  TrendingUp,
  TrendingDown,
  ShieldCheck,
  AlertTriangle,
  ExternalLink,
  Building2,
  Star,
  Info,
  Layers3,
  Monitor,
  CircleDollarSign,
  BookOpen,
  Gauge,
  LockKeyhole,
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
   FOREX ACCOUNT BALANCE VS FREE MARGIN
   ENGLISH ARTICLE
========================================================= */

export const revalidate = 3600;

const SLUG = "forex-balance-vs-free-margin";

const HERO_IMAGE =
  "/articles/forex-balance-vs-free-margin.webp";

const CATEGORY = "Trading Guides";

const CATEGORY_HREF =
  "/en/articles/category/trading-guides";

const ARTICLE = {
  title:
    "Forex Account Balance vs Free Margin",

  seoTitle:
    "Forex Account Balance vs Free Margin",

  shortTitle:
    "Forex Balance vs Free Margin",

  titleMain:
    "Forex Account Balance",

  titleHighlight:
    "vs Free Margin",

  description:
    "Learn the difference between forex account balance, equity, used margin and free margin, how to calculate margin level, and how floating profits and losses affect your trading account.",

  subcategory: CATEGORY,

  articleType:
    "Forex Account and Margin Management Guide",

  breadcrumb:
    "Balance vs Free Margin",

  author:
    "Broker Alarab Editorial Team",

  published:
    "2026-12-16",

  modified:
    "2026-12-16",

  heroAlt:
    "Forex account balance, equity, used margin, free margin and margin level explained",

  heroCaption:
    "Account balance reflects recorded financial transactions, while free margin changes according to account equity and applicable margin requirements.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers:
    "/en/brokers",

  compareAccounts:
    "/en/compare-accounts",

  licenses:
    "/en/licenses",

  marginCalculator:
    "/en/tools/margin-calculator",

  leverageCalculator:
    "/en/tools/leverage-calculator",

  profitCalculator:
    "/en/tools/profit-calculator",

  leverageRisk:
    "/en/articles/high-leverage-trading-risks",

  startingCapital:
    "/en/articles/how-much-money-to-start-forex-trading",

  platforms:
    "/en/articles/mt4-vs-mt5",

  standardVsRaw:
    "/en/articles/standard-vs-raw-spread",

  clientFunds:
    "/en/articles/how-forex-brokers-protect-client-funds",

  withdrawal:
    "/en/articles/how-to-withdraw-money-from-trading-account",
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
    "Forex Account Balance",
    "Free Margin",
    "Used Margin",
    "Account Equity",
    "Margin Level",
    "Forex Trading",
  ],

  keywords: [
    "forex account balance vs free margin",
    "difference between balance and free margin",
    "what is free margin in forex",
    "what is used margin in forex",
    "how to calculate free margin",
    "how to calculate margin level",
    "balance vs equity forex",
    "equity vs free margin",
    "account equity in forex trading",
    "free margin in MT4",
    "free margin in MT5",
    "what is margin level in forex",
    "what happens when free margin is zero",
    "negative free margin forex",
    "margin call vs stop out",
    "forex margin requirements",
    "can I withdraw free margin",
    "forex account balance explained",
    "margin management in forex",
    "floating profit and loss forex",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Forex Account Balance",
    },
    {
      "@type": "Thing",
      name: "Trading Account Equity",
    },
    {
      "@type": "Thing",
      name: "Free Margin",
    },
    {
      "@type": "Thing",
      name: "Used Margin",
    },
    {
      "@type": "Thing",
      name: "Margin Level",
    },
    {
      "@type": "Thing",
      name: "Forex Risk Management",
    },
  ],
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "balance-vs-free-margin",
    label: "Forex Account Balance vs Free Margin",
  },
  {
    id: "account-balance",
    label: "What Is Account Balance in Forex?",
  },
  {
    id: "account-equity",
    label: "What Is Account Equity?",
  },
  {
    id: "used-vs-free-margin",
    label: "Used Margin vs Free Margin",
  },
  {
    id: "margin-level",
    label: "What Is Margin Level and How Is It Calculated?",
  },
  {
    id: "practical-examples",
    label: "Practical Balance and Margin Examples",
  },
  {
    id: "zero-free-margin",
    label: "What Happens When Free Margin Reaches Zero?",
  },
  {
    id: "margin-management",
    label: "Managing Margin and Choosing a Trading Account",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
];

/* =========================================================
   SELECTED COMMERCIAL BROKERS
========================================================= */

const SELECTED_BROKERS = [
  {
    name: "Exness",

    nameEn: "Exness",

    aliases: ["exness"],

    platforms: "MT4 / MT5",

    accounts: "Standard / Professional",

    description:
      "Exness offers standard and professional account options, allowing traders to monitor account balance, equity and margin through its available trading platforms.",
  },
  {
    name: "Equiti",

    nameEn: "Equiti",

    aliases: [
      "equiti",
      "equiti-group",
      "equitigroup",
    ],

    platforms: "MT4 / MT5",

    accounts: "Standard / Premier",

    description:
      "Equiti provides different trading account options and MetaTrader platforms. Margin requirements and leverage conditions vary by legal entity, account and financial instrument.",
  },
  {
    name: "Ultima Markets",

    nameEn: "Ultima Markets",

    aliases: [
      "ultima",
      "ultimamarkets",
      "ultima-markets",
    ],

    platforms: "MT4 / MT5",

    accounts: "Standard / ECN",

    description:
      "Ultima Markets offers Standard and ECN accounts among its available options, with trading conditions and margin requirements depending on account and instrument specifications.",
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
  displayNameEn: string;
  platforms: string;
  accounts: string;
  description: string;
};

/* =========================================================
   BROKER DATA HELPERS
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
        "Balance margin EN broker query:",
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
            nameEn ===
              normalizeName(item.nameEn) ||
            name ===
              normalizeName(item.nameEn)
          )
        );
      });

      if (!broker) {
        return null;
      }

      return {
        ...broker,

        displayName: item.name,

        displayNameEn: item.nameEn,

        platforms: item.platforms,

        accounts: item.accounts,

        description: item.description,
      };
    }).filter(
      (broker): broker is PreparedBroker =>
        broker !== null
    );
  } catch (error) {
    console.error(
      "Balance margin EN broker data:",
      error
    );

    return [];
  }
}

/* =========================================================
   SHARED COMPONENTS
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
      className="font-bold !text-[#176ac8] !no-underline hover:underline"
    >
      {children}
    </Link>
  );
}

function Panel({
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
    <div className="!my-5 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3 sm:px-5 sm:py-4">
        <div className="shrink-0 text-[#e8bd64]">
          {icon}
        </div>

        <div className="min-w-0 flex-1 text-[13px] font-black leading-6 !text-white sm:text-[17px]">
          {title}
        </div>
      </div>

      {children}

      {footer && (
        <div className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-2.5 text-[11px] leading-6 text-slate-600 sm:px-4 sm:text-[12px]">
          {footer}
        </div>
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
      <div className="flex items-center gap-2 text-[13px] font-black text-amber-900 sm:text-[15px]">
        <AlertTriangle
          size={21}
          className="shrink-0"
        />

        {title}
      </div>

      <div className="mt-2 text-[12px] leading-6 text-amber-900 sm:text-[13px] sm:leading-7">
        {children}
      </div>
    </div>
  );
}

/* =========================================================
   RESPONSIVE TABLE
========================================================= */

type TableRow = {
  label: string;
  values: ReactNode[];
};

function CompactTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: TableRow[];
}) {
  const firstWidth =
    headers.length === 4 ? 31 : 34;

  const otherWidth =
    (100 - firstWidth) / (headers.length - 1);

  return (
    <div
      dir="ltr"
      className="w-full overflow-hidden"
    >
      <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">
        <colgroup>
          <col
            style={{
              width: `${firstWidth}%`,
            }}
          />

          {headers.slice(1).map((_, index) => (
            <col
              key={index}
              style={{
                width: `${otherWidth}%`,
              }}
            />
          ))}
        </colgroup>

        <thead>
          <tr className="bg-[#edf3f9]">
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="break-words border-b border-[#dce6ef] px-1.5 py-2.5 text-center text-[10px] font-black leading-4 text-[#102747] sm:px-3 sm:py-3 sm:text-[12px] sm:leading-5"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, index) => (
            <tr
              key={row.label}
              className={
                index % 2 === 0
                  ? "bg-white"
                  : "bg-[#f8fafc]"
              }
            >
              <th
                scope="row"
                className="break-words border-b border-slate-100 px-1.5 py-2.5 text-left text-[10px] font-black leading-4 text-[#102747] sm:px-3 sm:py-3 sm:text-[13px] sm:leading-5"
              >
                {row.label}
              </th>

              {row.values.map((value, i) => (
                <td
                  key={i}
                  className="break-words border-b border-slate-100 px-1 py-2.5 text-center text-[11px] leading-5 text-slate-600 sm:px-3 sm:py-3 sm:text-[12px] sm:leading-6"
                >
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* =========================================================
   ACCOUNT METRICS OVERVIEW
========================================================= */

const accountMetrics = [
  {
    title: "Account Balance",

    term: "Balance",

    description:
      "The recorded account amount excluding the floating results of open positions.",

    icon: Wallet,

    color: "text-[#176ac8]",

    background: "bg-blue-50",

    border: "border-blue-200",
  },
  {
    title: "Account Equity",

    term: "Equity",

    description:
      "The current net account value, including floating profits and losses.",

    icon: CircleDollarSign,

    color: "text-[#14876b]",

    background: "bg-emerald-50",

    border: "border-emerald-200",
  },
  {
    title: "Used Margin",

    term: "Margin",

    description:
      "Funds required to support positions and orders under applicable margin rules.",

    icon: LockKeyhole,

    color: "text-amber-700",

    background: "bg-amber-50",

    border: "border-amber-200",
  },
  {
    title: "Free Margin",

    term: "Free Margin",

    description:
      "The portion of account equity not allocated to margin requirements.",

    icon: Layers3,

    color: "text-[#176ac8]",

    background: "bg-blue-50",

    border: "border-blue-200",
  },
  {
    title: "Floating Profit / Loss",

    term: "Floating P/L",

    description:
      "The changing financial result of open trading positions.",

    icon: BarChart3,

    color: "text-slate-700",

    background: "bg-slate-50",

    border: "border-slate-200",
  },
  {
    title: "Margin Level",

    term: "Margin Level",

    description:
      "The percentage ratio of account equity to used margin.",

    icon: Gauge,

    color: "text-[#14876b]",

    background: "bg-emerald-50",

    border: "border-emerald-200",
  },
];

function AccountMetricsOverview() {
  return (
    <Panel
      title="Key Forex Trading Account Metrics"
      icon={<Monitor size={25} />}
    >
      <div className="grid grid-cols-2 gap-2.5 bg-[#f3f7fb] p-3 sm:grid-cols-3 sm:gap-3 sm:p-4">
        {accountMetrics.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.term}
              className={`min-w-0 rounded-xl border p-3 sm:p-4 ${item.background} ${item.border}`}
            >
              <div className="flex min-h-[30px] items-center gap-2 sm:min-h-0">
                <Icon
                  size={22}
                  className={`shrink-0 ${item.color}`}
                />

                <div className="text-[11px] font-black leading-4 text-[#102747] sm:text-[14px] sm:leading-5">
                  {item.title}
                </div>
              </div>

              <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
                {item.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   ACCOUNT DASHBOARD EXAMPLE
========================================================= */

function AccountDashboard() {
  const metrics = [
    {
      label: "Account Balance",

      term: "Balance",

      value: "$1,000",

      color: "!text-white",
    },
    {
      label: "Account Equity",

      term: "Equity",

      value: "$900",

      color: "!text-white",
    },
    {
      label: "Used Margin",

      term: "Margin",

      value: "$200",

      color: "text-[#e8bd64]",
    },
    {
      label: "Free Margin",

      term: "Available Margin",

      value: "$700",

      color: "text-emerald-400",
    },
    {
      label: "Floating Loss",

      term: "Floating P/L",

      value: "-$100",

      color: "text-red-400",
    },
    {
      label: "Margin Level",

      term: "Equity / Margin",

      value: "450%",

      color: "text-emerald-400",
    },
  ];

  return (
    <Panel
      title="Forex Trading Account Dashboard Example"
      icon={<Monitor size={25} />}
      footer="Illustrative trading account data, not an actual platform screenshot. The example assumes no account credit or additional financial adjustments."
    >
      <div className="bg-[#f3f7fb] p-3 sm:p-4">
        <div className="overflow-hidden rounded-xl border border-[#294361] bg-[#102747]">
          <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3 py-3 sm:px-4">
            <div className="flex items-center gap-2 text-[12px] font-black !text-white sm:text-[14px]">
              <Monitor
                size={21}
                className="shrink-0 text-[#e8bd64]"
              />

              Trading Account Summary
            </div>

            <span
              dir="ltr"
              className="rounded-md bg-white/10 px-2 py-1 text-[10px] font-bold !text-slate-200"
            >
              USD
            </span>
          </div>

          <div className="grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-3">
            {metrics.map((item) => (
              <div
                key={item.term}
                className="min-w-0 bg-[#102747] p-3 text-center sm:p-5"
              >
                <div className="text-[11px] font-black leading-5 !text-slate-200 sm:text-[13px]">
                  {item.label}
                </div>

                <div
                  dir="ltr"
                  className="mt-0.5 text-[9px] !text-slate-400 sm:text-[11px]"
                >
                  {item.term}
                </div>

                <div
                  dir="ltr"
                  className={`mt-2 text-[25px] font-black leading-none sm:text-[32px] ${item.color}`}
                >
                  {item.value}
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
   FORMULA BOX
========================================================= */

function FormulaBox({
  title,
  formula,
  example,
}: {
  title: string;
  formula: string;
  example?: string;
}) {
  return (
    <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#f3f7fb] p-3.5 text-center sm:p-5">
      <div className="flex items-center justify-center gap-2 text-[12px] font-black text-[#102747] sm:text-[15px]">
        <Calculator
          size={20}
          className="shrink-0 text-[#176ac8]"
        />

        {title}
      </div>

      <div
        dir="ltr"
        className="mt-3 break-words text-[12px] font-black leading-6 text-[#176ac8] sm:text-[17px]"
      >
        {formula}
      </div>

      {example && (
        <div
          dir="ltr"
          className="mt-3 rounded-lg border border-[#dce6ef] bg-white px-2 py-3 text-[20px] font-black leading-7 text-[#102747] sm:text-[27px]"
        >
          {example}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   BALANCE AND EQUITY EXAMPLE
========================================================= */

function BalanceEquityExample() {
  return (
    <Panel
      title="How Opening and Closing Trades Affect Balance"
      icon={<ArrowLeftRight size={25} />}
      footer="The example assumes a floating profit of $100, followed by closing the position at the same profit without additional fees."
    >
      <div className="grid grid-cols-2 gap-2.5 bg-[#f3f7fb] p-3 sm:gap-4 sm:p-4">
        <div className="rounded-xl border border-blue-200 bg-white p-3 text-center sm:p-5">
          <div className="text-[12px] font-black text-[#176ac8] sm:text-[15px]">
            Before Closing
          </div>

          <div className="mt-3 text-[10px] text-slate-500 sm:text-[12px]">
            Account Balance
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[27px] font-black text-[#102747] sm:text-[36px]"
          >
            $1,000
          </div>

          <div className="mt-3 rounded-lg bg-emerald-50 px-2 py-2 text-[11px] font-black text-[#14876b] sm:text-[13px]">
            Floating Profit{" "}
            <span dir="ltr">+$100</span>
          </div>
        </div>

        <div className="rounded-xl border border-emerald-200 bg-white p-3 text-center sm:p-5">
          <div className="text-[12px] font-black text-[#14876b] sm:text-[15px]">
            After Closing
          </div>

          <div className="mt-3 text-[10px] text-slate-500 sm:text-[12px]">
            Account Balance
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[27px] font-black text-[#14876b] sm:text-[36px]"
          >
            $1,100
          </div>

          <div className="mt-3 rounded-lg bg-emerald-50 px-2 py-2 text-[11px] font-black text-[#14876b] sm:text-[13px]">
            Realised Profit{" "}
            <span dir="ltr">+$100</span>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   MARGIN ALLOCATION DIAGRAM
========================================================= */

function MarginAllocation() {
  return (
    <Panel
      title="How Account Equity Is Allocated"
      icon={<Layers3 size={25} />}
      footer="Hypothetical example with $1,000 in account equity and $200 in used margin."
    >
      <div className="bg-[#f3f7fb] p-3 sm:p-5">
        <div className="rounded-xl border border-[#dce6ef] bg-white p-3.5 sm:p-5">
          <div className="text-center">
            <div className="text-[11px] font-bold text-slate-500 sm:text-[13px]">
              Total Account Equity
            </div>

            <div
              dir="ltr"
              className="mt-1 text-[32px] font-black text-[#102747] sm:text-[42px]"
            >
              $1,000
            </div>
          </div>

          <div
            dir="ltr"
            className="mt-4 flex h-11 overflow-hidden rounded-lg sm:h-14"
          >
            <div className="flex h-full w-1/5 items-center justify-center bg-[#d79b31] text-[11px] font-black !text-white sm:text-[14px]">
              20%
            </div>

            <div className="flex h-full w-4/5 items-center justify-center bg-[#14876b] text-[13px] font-black !text-white sm:text-[16px]">
              80%
            </div>
          </div>

          <div
            dir="ltr"
            className="mt-3 grid grid-cols-2 gap-3"
          >
            <div className="rounded-lg border border-amber-100 bg-amber-50 p-3 text-center">
              <div className="text-[10px] font-black text-amber-800 sm:text-[13px]">
                Used Margin
              </div>

              <div
                dir="ltr"
                className="mt-1 text-[24px] font-black text-amber-700 sm:text-[30px]"
              >
                $200
              </div>
            </div>

            <div className="rounded-lg border border-emerald-100 bg-emerald-50 p-3 text-center">
              <div className="text-[10px] font-black text-[#14876b] sm:text-[13px]">
                Free Margin
              </div>

              <div
                dir="ltr"
                className="mt-1 text-[24px] font-black text-[#14876b] sm:text-[30px]"
              >
                $800
              </div>
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   LEVERAGE AND MARGIN EXAMPLE
========================================================= */

function LeverageMarginComparison() {
  return (
    <Panel
      title="How Leverage Affects Required Margin"
      icon={<Calculator size={25} />}
      footer="Example involving a position with a $10,000 notional value, assuming the notional value remains constant and a simplified leverage-based margin calculation applies."
    >
      <CompactTable
        headers={[
          "Leverage",
          "Position Value",
          "Required Margin",
        ]}
        rows={[
          {
            label: "1:10",

            values: [
              "$10,000",
              "$1,000",
            ],
          },
          {
            label: "1:20",

            values: [
              "$10,000",
              "$500",
            ],
          },
          {
            label: "1:50",

            values: [
              "$10,000",
              "$200",
            ],
          },
          {
            label: "1:100",

            values: [
              "$10,000",
              "$100",
            ],
          },
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   MARGIN LEVEL EXAMPLE
========================================================= */

const marginLevelScenarios = [
  {
    equity: "$1,000",

    margin: "$200",

    level: "500%",

    width: "100%",

    color: "bg-[#14876b]",
  },
  {
    equity: "$600",

    margin: "$200",

    level: "300%",

    width: "60%",

    color: "bg-[#176ac8]",
  },
  {
    equity: "$300",

    margin: "$200",

    level: "150%",

    width: "30%",

    color: "bg-[#d79b31]",
  },
  {
    equity: "$200",

    margin: "$200",

    level: "100%",

    width: "20%",

    color: "bg-red-500",
  },
];

function MarginLevelExample() {
  return (
    <Panel
      title="How Falling Equity Affects Margin Level"
      icon={<Gauge size={25} />}
      footer="These percentages are mathematical examples, not universal safety or margin call thresholds. Actual stop-out levels vary according to broker and account conditions."
    >
      <div className="space-y-3 bg-[#f3f7fb] p-3 sm:space-y-4 sm:p-5">
        {marginLevelScenarios.map((item) => (
          <div
            key={item.level}
            className="rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >
            <div className="mb-2.5 grid grid-cols-3 items-center gap-2">
              <div>
                <div className="text-[10px] text-slate-500 sm:text-[12px]">
                  Equity
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-left text-[15px] font-black text-[#102747] sm:text-[20px]"
                >
                  {item.equity}
                </div>
              </div>

              <div className="text-center">
                <div className="text-[10px] text-slate-500 sm:text-[12px]">
                  Used Margin
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[15px] font-black text-[#102747] sm:text-[20px]"
                >
                  {item.margin}
                </div>
              </div>

              <div className="text-right">
                <div className="text-[10px] text-slate-500 sm:text-[12px]">
                  Margin Level
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[20px] font-black text-[#102747] sm:text-[25px]"
                >
                  {item.level}
                </div>
              </div>
            </div>

            <div
              dir="ltr"
              className="h-2.5 overflow-hidden rounded-full bg-slate-100 sm:h-3"
            >
              <div
                className={`h-full rounded-full ${item.color}`}
                style={{ width: item.width }}
              />
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   PROFIT AND LOSS SCENARIOS
========================================================= */

function AccountScenarios() {
  return (
    <Panel
      title="Account Metrics Before and After Opening a Trade"
      icon={<BarChart3 size={25} />}
      footer="Hypothetical examples for a USD-denominated account without account credit or additional fees. Required margin is assumed to remain at $200 for the open position."
    >
      <CompactTable
        headers={[
          "Account Metric",
          "No Trades",
          "Profit",
          "Loss",
        ]}
        rows={[
          {
            label: "Balance",

            values: [
              "$1,000",
              "$1,000",
              "$1,000",
            ],
          },
          {
            label: "Floating P/L",

            values: [
              "$0",

              <b
                key="profit"
                dir="ltr"
                className="text-[#14876b]"
              >
                +$100
              </b>,

              <b
                key="loss"
                dir="ltr"
                className="text-red-600"
              >
                -$200
              </b>,
            ],
          },
          {
            label: "Equity",

            values: [
              "$1,000",
              "$1,100",
              "$800",
            ],
          },
          {
            label: "Used Margin",

            values: [
              "$0",
              "$200",
              "$200",
            ],
          },
          {
            label: "Free Margin",

            values: [
              <b
                key="a"
                dir="ltr"
                className="text-[#176ac8]"
              >
                $1,000
              </b>,

              <b
                key="b"
                dir="ltr"
                className="text-[#14876b]"
              >
                $900
              </b>,

              <b
                key="c"
                dir="ltr"
                className="text-red-600"
              >
                $600
              </b>,
            ],
          },
          {
            label: "Margin Level",

            values: [
              "—",
              "550%",
              "400%",
            ],
          },
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   PROFIT AND LOSS AFTER CLOSING
========================================================= */

function ClosedTradeComparison() {
  return (
    <div className="!my-5 grid grid-cols-2 gap-2.5 sm:gap-4">
      <div className="min-w-0 rounded-xl border border-emerald-200 bg-emerald-50 p-3 sm:p-4">
        <div className="flex items-center gap-2 text-[12px] font-black text-[#14876b] sm:text-[15px]">
          <TrendingUp
            size={21}
            className="shrink-0"
          />

          Closing a Winning Trade
        </div>

        <div className="mt-3 text-center">
          <div className="text-[10px] text-slate-500 sm:text-[12px]">
            New Balance
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[28px] font-black text-[#14876b] sm:text-[36px]"
          >
            $1,100
          </div>
        </div>

        <div className="mt-3 space-y-2 border-t border-emerald-200 pt-2.5 text-[10px] leading-5 text-slate-600 sm:text-[12px]">
          <div className="flex items-center justify-between gap-1">
            <span>Equity</span>

            <b dir="ltr">$1,100</b>
          </div>

          <div className="flex items-center justify-between gap-1">
            <span>Used Margin</span>

            <b dir="ltr">$0</b>
          </div>

          <div className="flex items-center justify-between gap-1">
            <span>Free Margin</span>

            <b
              dir="ltr"
              className="text-[#14876b]"
            >
              $1,100
            </b>
          </div>
        </div>
      </div>

      <div className="min-w-0 rounded-xl border border-red-200 bg-red-50 p-3 sm:p-4">
        <div className="flex items-center gap-2 text-[12px] font-black text-red-600 sm:text-[15px]">
          <TrendingDown
            size={21}
            className="shrink-0"
          />

          Closing a Losing Trade
        </div>

        <div className="mt-3 text-center">
          <div className="text-[10px] text-slate-500 sm:text-[12px]">
            New Balance
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[28px] font-black text-red-600 sm:text-[36px]"
          >
            $800
          </div>
        </div>

        <div className="mt-3 space-y-2 border-t border-red-200 pt-2.5 text-[10px] leading-5 text-slate-600 sm:text-[12px]">
          <div className="flex items-center justify-between gap-1">
            <span>Equity</span>

            <b dir="ltr">$800</b>
          </div>

          <div className="flex items-center justify-between gap-1">
            <span>Used Margin</span>

            <b dir="ltr">$0</b>
          </div>

          <div className="flex items-center justify-between gap-1">
            <span>Free Margin</span>

            <b
              dir="ltr"
              className="text-red-600"
            >
              $800
            </b>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   ZERO FREE MARGIN EXAMPLE
========================================================= */

function ZeroMarginExample() {
  return (
    <Panel
      title="Example of Free Margin Reaching Zero"
      icon={<AlertTriangle size={25} />}
      footer="The example assumes the position remains open without an earlier stop-out. Actual liquidation thresholds depend on the broker's account conditions and applicable regulation."
    >
      <div className="grid grid-cols-2 gap-2.5 bg-[#f3f7fb] p-3 sm:grid-cols-4 sm:gap-3 sm:p-4">
        {[
          {
            label: "Account Balance",
            value: "$1,000",
            color: "text-[#102747]",
          },
          {
            label: "Floating Loss",
            value: "-$800",
            color: "text-red-600",
          },
          {
            label: "Account Equity",
            value: "$200",
            color: "text-amber-700",
          },
          {
            label: "Free Margin",
            value: "$0",
            color: "text-red-600",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-3 text-center sm:p-4"
          >
            <div className="text-[10px] font-bold leading-5 text-slate-500 sm:text-[12px]">
              {item.label}
            </div>

            <div
              dir="ltr"
              className={`mt-2 text-[24px] font-black sm:text-[28px] ${item.color}`}
            >
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 border-t border-slate-200">
        <div className="border-r border-slate-200 p-3 text-center sm:p-4">
          <div className="text-[11px] text-slate-500">
            Used Margin
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[22px] font-black text-[#102747] sm:text-[28px]"
          >
            $200
          </div>
        </div>

        <div className="p-3 text-center sm:p-4">
          <div className="text-[11px] text-slate-500">
            Margin Level
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[22px] font-black text-red-600 sm:text-[28px]"
          >
            100%
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   MARGIN CALL AND STOP OUT
========================================================= */

function MarginCallComparison() {
  return (
    <Panel
      title="Margin Call vs Stop Out"
      icon={<AlertTriangle size={25} />}
    >
      <div className="grid grid-cols-2 gap-2.5 bg-[#f3f7fb] p-3 sm:gap-4 sm:p-4">
        <div className="min-w-0 rounded-xl border border-amber-200 bg-amber-50 p-3 sm:p-4">
          <div className="flex items-center gap-2">
            <AlertTriangle
              size={22}
              className="shrink-0 text-amber-700"
            />

            <span
              dir="ltr"
              className="text-[14px] font-black text-amber-800 sm:text-[18px]"
            >
              Margin Call
            </span>
          </div>

          <div className="mt-2 text-[12px] font-black text-[#102747] sm:text-[14px]">
            Margin Warning
          </div>

          <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
            A warning condition or account
            restriction triggered when margin
            falls to a specified level.
          </div>
        </div>

        <div className="min-w-0 rounded-xl border border-red-200 bg-red-50 p-3 sm:p-4">
          <div className="flex items-center gap-2">
            <Layers3
              size={22}
              className="shrink-0 text-red-600"
            />

            <span
              dir="ltr"
              className="text-[14px] font-black text-red-600 sm:text-[18px]"
            >
              Stop Out
            </span>
          </div>

          <div className="mt-2 text-[12px] font-black text-[#102747] sm:text-[14px]">
            Forced Liquidation
          </div>

          <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
            Automatic closure of one or more
            positions according to the broker's
            applicable margin and liquidation
            rules.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   MARGIN MANAGEMENT CHECKLIST
========================================================= */

const managementTips = [
  {
    title: "Calculate Required Margin",

    description:
      "Check the position's notional value and applicable margin requirements before trading.",

    icon: Calculator,
  },
  {
    title: "Monitor Account Equity",

    description:
      "Track floating profits and losses rather than relying on account balance alone.",

    icon: Wallet,
  },
  {
    title: "Avoid Exhausting Free Margin",

    description:
      "Allow for market fluctuations and potential changes in margin requirements.",

    icon: ShieldCheck,
  },
  {
    title: "Review Stop-Out Conditions",

    description:
      "Understand the margin call and stop-out thresholds applicable to your account.",

    icon: Gauge,
  },
];

function MarginManagementTips() {
  return (
    <Panel
      title="Essential Forex Margin Management Principles"
      icon={<ShieldCheck size={25} />}
    >
      <div className="grid grid-cols-2 gap-2.5 bg-[#f3f7fb] p-3 sm:gap-3 sm:p-4">
        {managementTips.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
            >
              <div className="flex min-h-[36px] items-center gap-2 sm:min-h-0">
                <Icon
                  size={21}
                  className="shrink-0 text-[#176ac8]"
                />

                <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
                  {item.title}
                </div>
              </div>

              <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
                {item.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   MARGIN CALCULATOR CTA
========================================================= */

function MarginCalculatorCTA() {
  return (
    <div className="!my-5 rounded-2xl bg-[#102747] p-4 sm:p-5">
      <div className="flex items-center gap-2.5">
        <Calculator
          size={29}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="text-[14px] font-black leading-6 !text-white sm:text-[17px]">
          Calculate Required Margin Before Trading
        </div>
      </div>

      <div className="mt-2 text-[11px] leading-6 !text-slate-300 sm:text-[13px]">
        Use Broker Alarab's trading tools
        to estimate required margin and
        understand its relationship with
        position size and financial leverage.
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <Link
          href={LINKS.marginCalculator}
          className="!flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 py-2 text-center text-[11px] font-black !text-white !no-underline sm:text-[13px]"
        >
          Margin Calculator

          <ArrowRight
            size={14}
            className="shrink-0"
          />
        </Link>

        <Link
          href={LINKS.leverageCalculator}
          className="!flex min-h-[44px] items-center justify-center rounded-lg border border-white/25 px-2 py-2 text-center text-[11px] font-black !text-white !no-underline hover:bg-white/10 sm:text-[13px]"
        >
          Leverage Calculator
        </Link>
      </div>
    </div>
  );
}

/* =========================================================
   BROKER LOGO
========================================================= */

function BrokerLogo({
  broker,
}: {
  broker: PreparedBroker;
}) {
  return (
    <div className="flex h-[76px] w-full min-w-0 items-center justify-center overflow-hidden rounded-xl bg-white px-1 sm:h-[92px]">
      {broker.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={broker.logo}
          alt={`${broker.displayNameEn} logo`}
          loading="lazy"
          decoding="async"
          className="block h-full w-full max-w-[220px] object-contain"
        />
      ) : (
        <span
          dir="ltr"
          className="text-center text-lg font-black text-[#102747]"
        >
          {broker.displayNameEn}
        </span>
      )}
    </div>
  );
}

/* =========================================================
   COMMERCIAL BROKER PLACEMENT
========================================================= */

function SelectedBrokers({
  brokers,
}: {
  brokers: PreparedBroker[];
}) {
  if (brokers.length === 0) {
    return (
      <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-4">
        <InternalLink href={LINKS.brokers}>
          Explore forex brokers and trading accounts
        </InternalLink>
      </div>
    );
  }

  return (
    <Panel
      title="Forex Brokers Offering Multiple Account Options"
      icon={<Building2 size={25} />}
      footer="Commercial considerations influence this broker selection. Broker Alarab may receive compensation for certain referrals. Account availability, platforms and margin requirements vary by legal entity and country of residence."
    >
      <div className="grid grid-cols-1 items-stretch gap-3 bg-[#f3f7fb] p-3 md:grid-cols-2 lg:grid-cols-3">

        {brokers.map((broker) => (
          <div
            key={broker.id}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3"
          >
            <div className="flex min-w-0 items-center gap-2.5 lg:flex-col lg:gap-1">
              <div className="w-[53%] min-w-0 shrink-0 lg:w-full">
                <BrokerLogo broker={broker} />
              </div>

              <div className="min-w-0 flex-1 text-center">
                <div className="text-[10px] text-slate-500 sm:text-[11px]">
                  Broker Alarab Rating
                </div>

                <div className="mt-1.5 flex items-center justify-center gap-1.5">
                  <Star
                    size={19}
                    className="shrink-0 fill-[#e5aa37] text-[#e5aa37]"
                  />

                  <span
                    dir="ltr"
                    className="text-[27px] font-black leading-none text-[#102747]"
                  >
                    {formatRating(broker.rating)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-2.5 rounded-lg bg-[#102747] px-2 py-2 text-center">
              <div
                dir="ltr"
                className="text-[12px] font-black !text-white"
              >
                {broker.platforms}
              </div>
            </div>

            <div
              dir="ltr"
              className="mt-2 rounded-lg border border-emerald-100 bg-emerald-50 px-2 py-2 text-center text-[11px] font-black leading-5 text-[#14876b]"
            >
              {broker.accounts}
            </div>

            <div className="mt-2.5 flex-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              {broker.description}
            </div>

            <div className="mt-auto grid grid-cols-2 gap-2 pt-3">
              <Link
                href={`/en/brokers/${broker.slug}`}
                className="!flex min-h-[42px] min-w-0 items-center justify-center gap-1 rounded-lg border border-[#176ac8] px-1.5 py-2 text-center text-[11px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50"
              >
                Read Review

                <ArrowRight
                  size={13}
                  className="shrink-0"
                />
              </Link>

              {hasValidReferral(broker) ? (
                <a
                  href={`/go/${broker.slug}?type=real&source=${SLUG}`}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  aria-label={`Open an account with ${broker.displayName}`}
                  className="!flex min-h-[42px] min-w-0 items-center justify-center gap-1 rounded-lg bg-[#14876b] px-1.5 py-2 text-center text-[11px] font-black !text-white !no-underline hover:bg-[#10735b]"
                >
                  Open Account

                  <ExternalLink
                    size={13}
                    className="shrink-0"
                  />
                </a>
              ) : (
                <span className="flex min-h-[42px] items-center justify-center rounded-lg bg-slate-100 px-1 text-center text-[10px] font-bold text-slate-500">
                  Link Unavailable
                </span>
              )}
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
      title:
        "The Risks of High-Leverage Trading",

      href: LINKS.leverageRisk,

      icon: AlertTriangle,
    },
    {
      title:
        "How Much Money Do You Need to Start Forex Trading?",

      href: LINKS.startingCapital,

      icon: Wallet,
    },
    {
      title:
        "MT4 vs MT5: Key Differences",

      href: LINKS.platforms,

      icon: Monitor,
    },
    {
      title:
        "How Forex Brokers Protect Client Funds",

      href: LINKS.clientFunds,

      icon: ShieldCheck,
    },
  ];

  return (
    <Panel
      title="Related Forex Account Management Guides"
      icon={<BookOpen size={24} />}
    >
      <div className="grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-2 sm:p-4">
        {articles.map((article) => {
          const Icon = article.icon;

          return (
            <Link
              key={article.href}
              href={article.href}
              className="group !flex min-w-0 items-center gap-2.5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 !no-underline transition hover:border-[#176ac8] hover:bg-blue-50"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#176ac8]">
                <Icon size={19} />
              </div>

              <span className="min-w-0 flex-1 text-[11px] font-black leading-5 !text-[#102747] sm:text-[13px]">
                {article.title}
              </span>

              <ArrowRight
                size={15}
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
   TECHNICAL REFERENCES
========================================================= */

function ArticleReferences() {
  const sources = [
    {
      name:
        "MetaTrader 5 – Executing Trades",

      description:
        "Official definitions and formulas for account balance, equity, available margin and margin level.",

      url:
        "https://www.metatrader5.com/en/terminal/help/trading/performing_deals",
    },
    {
      name:
        "MetaTrader 5 – Margin Calculation",

      description:
        "Technical documentation explaining margin calculation methods and requirements for forex and other financial instruments.",

      url:
        "https://www.metatrader5.com/en/terminal/help/trading_advanced/margin_forex",
    },
  ];

  return (
    <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 sm:p-4">
      <div className="mb-3 flex items-center gap-2 text-[13px] font-black text-[#102747] sm:text-[15px]">
        <Info
          size={19}
          className="text-[#176ac8]"
        />

        Technical References
      </div>

      <div className="space-y-3">
        {sources.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="!flex min-w-0 items-start gap-2 !no-underline"
          >
            <ExternalLink
              size={15}
              className="mt-1 shrink-0 text-[#176ac8]"
            />

            <div className="min-w-0">
              <div className="text-[12px] font-black leading-6 text-[#176ac8]">
                {source.name}
              </div>

              <div className="text-[11px] leading-6 text-slate-600">
                {source.description}
              </div>
            </div>
          </a>
        ))}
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
      "What is the difference between account balance and free margin in forex?",

    answer:
      "Account balance represents the recorded amount in a trading account after deposits, withdrawals and realised financial results, excluding floating profits and losses. Free margin is generally calculated by subtracting used margin from account equity under the applicable account rules.",
  },
  {
    question:
      "How do you calculate free margin in forex?",

    answer:
      "Free margin is generally calculated as account equity minus used margin. For example, if equity is $1,000 and used margin is $200, free margin is $800, assuming the standard calculation method applies.",
  },
  {
    question:
      "Why is my free margin lower than my account balance?",

    answer:
      "Free margin may be lower than account balance because funds are allocated to margin requirements or because floating losses reduce account equity. Free margin can also exceed balance when eligible floating profits are greater than used margin.",
  },
  {
    question:
      "Can I withdraw my free margin from a forex trading account?",

    answer:
      "Not necessarily. Free margin reflects the funds available under trading margin requirements, while the withdrawable amount depends on the broker's withdrawal policies, realised profits, open positions, account credit and applicable margin restrictions.",
  },
  {
    question:
      "What happens when free margin reaches zero?",

    answer:
      "Under the standard calculation, zero free margin means account equity equals used margin. The broker may reject new positions requiring additional margin. However, existing positions are not necessarily closed immediately, because liquidation depends on applicable stop-out rules.",
  },
  {
    question:
      "Can free margin become negative in forex?",

    answer:
      "Yes. Free margin may become negative when account equity falls below used margin and positions remain open under the applicable account rules. The broker may impose restrictions or automatically close positions once the relevant stop-out threshold is reached.",
  },
  {
    question:
      "Is used margin released after closing a forex trade?",

    answer:
      "When a position is closed, its associated margin requirement is generally released, subject to remaining margin requirements. Account balance also changes according to realised trading results and applicable fees. Releasing margin does not reverse trading losses.",
  },
  {
    question:
      "What is a safe margin level in forex trading?",

    answer:
      "There is no universal margin level that guarantees trading account safety. Risk depends on position exposure, leverage, volatility, liquidity, stop-loss distance and margin requirements. Margin call and stop-out levels represent broker conditions rather than appropriate risk targets for every trader.",
  },
];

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
   MAIN ARTICLE PAGE
========================================================= */

export default async function ForexBalanceMarginPage() {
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
            When opening a forex trading
            account on platforms such as
            MetaTrader 4 or MetaTrader 5,
            traders encounter several
            important financial metrics,
            including account balance,
            equity, used margin, free
            margin and margin level.
          </Paragraph>

          <Paragraph>
            One common source of confusion
            is that account balance may
            remain unchanged while equity
            and free margin fluctuate
            continuously as market prices
            affect open trading positions.
          </Paragraph>

          <Paragraph>
            In this Broker Alarab guide,
            we explain the{" "}
            <Strong>
              difference between forex account balance and free margin
            </Strong>
            , how these values are calculated,
            how trading profits and losses
            affect your account, and what
            happens when available margin
            reaches zero.
          </Paragraph>
        </>
      }
    >

      {/* =================================================
          SECTION 01
      ================================================= */}

      <ArticleSection
        id="balance-vs-free-margin"
        eyebrow="Forex Account Metrics"
        title="What Is the Difference Between Balance and Free Margin in Forex?"
      >
        <Paragraph>
          Account balance represents the
          recorded amount in a trading
          account, excluding the floating
          profits and losses of open positions.
          Free margin represents the portion
          of account equity remaining after
          applicable margin requirements
          have been deducted.
        </Paragraph>

        <AccountMetricsOverview />

        <Paragraph>
          For example, if your account
          balance is $1,000 and you open
          a position requiring $200 in
          margin, your free margin becomes
          $800, assuming there are no
          floating profits, losses or
          additional financial adjustments.
        </Paragraph>

        <AccountDashboard />

        <Paragraph>
          In the illustrated account,
          the balance remains at $1,000.
          However, a floating loss of
          $100 reduces account equity
          to $900 and available margin
          to $700.
        </Paragraph>

        <Note title="Account Balance Does Not Reflect Your Entire Financial Position">
          A trading account can display a
          substantial balance while experiencing
          significant floating losses or
          reduced available margin.
          Equity and margin level are therefore
          important metrics to monitor whenever
          trading positions remain open.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 02
      ================================================= */}

      <ArticleSection
        id="account-balance"
        eyebrow="Account Balance"
        title="What Is Account Balance in Forex Trading?"
      >
        <Paragraph>
          <Strong>Account Balance</Strong>{" "}
          is the monetary amount recorded
          in a trading account after deposits,
          withdrawals, realised trading
          profits and losses, and charges
          recorded against the balance.
        </Paragraph>

        <Paragraph>
          Balance generally does not change
          solely because the value of an
          open position increases or decreases.
          Its financial result normally
          remains floating until the position
          is closed or a realised settlement
          is recorded.
        </Paragraph>

        <Paragraph>
          However, account balance may change
          because of separately recorded
          financial transactions or charges
          while other positions remain open.
        </Paragraph>

        <BalanceEquityExample />

        <Paragraph>
          The example demonstrates that
          a profit on an open position
          is not necessarily added directly
          to account balance, although it
          affects account equity.
          When the position is closed and
          its profit is realised, the
          amount is recorded in the balance
          according to applicable settlement
          procedures.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 03
      ================================================= */}

      <ArticleSection
        id="account-equity"
        eyebrow="Account Equity"
        title="What Is Equity in a Forex Trading Account?"
      >
        <Paragraph>
          <Strong>Account Equity</Strong>{" "}
          represents the current net value
          of a trading account after
          accounting for the financial
          results of open positions and
          other applicable account adjustments.
        </Paragraph>

        <FormulaBox
          title="Simplified Equity Formula"
          formula="Equity = Balance + Floating P/L"
          example="$1,000 - $100 = $900"
        />

        <Panel
          title="How Market Movements Affect Account Equity"
          icon={<BarChart3 size={25} />}
        >
          <CompactTable
            headers={[
              "Account Status",
              "Balance",
              "Equity",
            ]}
            rows={[
              {
                label: "No Open Trades",

                values: [
                  "$1,000",
                  "$1,000",
                ],
              },
              {
                label: "$250 Profit",

                values: [
                  "$1,000",

                  <b
                    key="profit"
                    dir="ltr"
                    className="text-[#14876b]"
                  >
                    $1,250
                  </b>,
                ],
              },
              {
                label: "$250 Loss",

                values: [
                  "$1,000",

                  <b
                    key="loss"
                    dir="ltr"
                    className="text-red-600"
                  >
                    $750
                  </b>,
                ],
              },
            ]}
          />
        </Panel>

        <Paragraph>
          Equity is used when calculating
          free margin and margin level,
          making it one of the most
          important figures to monitor
          during leveraged forex trading.
        </Paragraph>

        <Note title="The Equity Formula Is Simplified">
          Account credit, commissions,
          blocked amounts and other
          adjustments may also affect
          equity, depending on the broker's
          accounting procedures and trading
          platform conditions.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 04
      ================================================= */}

      <ArticleSection
        id="used-vs-free-margin"
        eyebrow="Used Margin and Free Margin"
        title="What Is the Difference Between Used Margin and Free Margin?"
      >
        <Paragraph>
          <Strong>Used Margin</Strong>{" "}
          is the amount required to support
          open positions and certain pending
          orders according to the applicable
          margin requirements of the
          financial instrument and account.
        </Paragraph>

        <Paragraph>
          <Strong>Free Margin</Strong>,
          also referred to as available
          margin, represents the portion
          of account equity that is not
          currently allocated to margin
          requirements and affects the
          ability to open additional positions.
        </Paragraph>

        <FormulaBox
          title="How to Calculate Free Margin"
          formula="Free Margin = Equity - Used Margin"
          example="$1,000 - $200 = $800"
        />

        <MarginAllocation />

        <SubHeading>
          How Does Leverage Affect Used Margin?
        </SubHeading>

        <Paragraph>
          Financial leverage influences
          the margin required to open a
          position. For forex accounts
          using leverage-based margin
          calculations, higher leverage
          generally reduces the margin
          required for the same notional
          position value.
        </Paragraph>

        <LeverageMarginComparison />

        <Paragraph>
          However, a lower margin requirement
          does not reduce the potential
          losses associated with the same
          position if the underlying
          market exposure remains unchanged.
        </Paragraph>

        <Paragraph>
          Use our{" "}
          <InternalLink href={LINKS.marginCalculator}>
            forex and gold margin calculator
          </InternalLink>{" "}
          to estimate required margin based
          on position size, market price
          and financial leverage.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 05
      ================================================= */}

      <ArticleSection
        id="margin-level"
        eyebrow="Margin Level"
        title="What Is Margin Level and How Is It Calculated?"
      >
        <Paragraph>
          <Strong>Margin Level</Strong>{" "}
          is the percentage ratio of
          account equity to used margin
          in a forex trading account.
          It provides information about
          the relationship between the
          current account value and its
          margin requirements.
        </Paragraph>

        <FormulaBox
          title="Forex Margin Level Formula"
          formula="Margin Level = (Equity / Used Margin) × 100"
          example="($900 / $200) × 100 = 450%"
        />

        <MarginLevelExample />

        <Paragraph>
          When floating losses reduce
          account equity while used margin
          remains constant, margin level
          decreases. It can also change
          when positions are opened or
          closed, or when margin requirements
          are adjusted.
        </Paragraph>

        <SubHeading>
          Why Is Margin Level Not Displayed When No Trades Are Open?
        </SubHeading>

        <Paragraph>
          When there is no used margin,
          the margin level formula involves
          division by zero. Trading platforms
          may therefore display a blank
          value, a dash or a default
          indicator rather than a meaningful
          calculated percentage.
        </Paragraph>

        <WarningBox title="A High Margin Level Does Not Guarantee Account Safety">
          There is no universal margin
          percentage that protects traders
          against financial losses.
          Margin level can change rapidly
          during volatile market conditions,
          particularly when large or highly
          leveraged positions are involved.
        </WarningBox>
      </ArticleSection>

      {/* =================================================
          SECTION 06
      ================================================= */}

      <ArticleSection
        id="practical-examples"
        eyebrow="Practical Forex Examples"
        title="Forex Account Balance and Free Margin: Practical Examples"
      >
        <Paragraph>
          To understand the relationship
          between different trading account
          metrics, consider a hypothetical
          forex account with an initial
          balance of $1,000 and a position
          requiring $200 in margin.
        </Paragraph>

        <AccountScenarios />

        <SubHeading>
          What Happens When the Position Is Closed?
        </SubHeading>

        <Paragraph>
          When a trading position is
          closed, its floating profit
          or loss becomes a realised
          financial result recorded in
          the account balance. The margin
          associated with that position
          is also released according to
          the remaining account requirements.
        </Paragraph>

        <ClosedTradeComparison />

        <Paragraph>
          If the winning position is
          closed at a profit of $100,
          the new balance becomes $1,100.
          If the losing position is
          closed at a loss of $200,
          the new balance becomes $800.
        </Paragraph>

        <Paragraph>
          If no other positions or orders
          require margin and there are
          no additional account adjustments,
          balance, equity and free margin
          become equal in both scenarios.
        </Paragraph>

        <Note title="Used Margin Is Not a Permanent Trading Charge">
          Used margin is the collateral
          required to support trading
          positions, rather than a trading
          commission. Releasing margin
          after closing a position does
          not eliminate realised profits,
          losses or applicable fees.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 07
      ================================================= */}

      <ArticleSection
        id="zero-free-margin"
        eyebrow="Margin Call and Stop Out"
        title="What Happens When Free Margin Reaches Zero?"
      >
        <Paragraph>
          Under the standard margin
          calculation, zero free margin
          means account equity equals
          used margin. When used margin
          is positive, this corresponds
          to a margin level of 100%.
        </Paragraph>

        <ZeroMarginExample />

        <Paragraph>
          In this situation, a trader
          may be unable to open new
          positions requiring additional
          margin. However, existing
          positions are not necessarily
          liquidated immediately solely
          because free margin has reached
          zero.
        </Paragraph>

        <MarginCallComparison />

        <Paragraph>
          For example, if an account
          has a specified stop-out level
          of 50% and used margin remains
          at $200, a reduction in account
          equity to $100 would produce
          a margin level of 50%.
        </Paragraph>

        <Paragraph>
          This is an illustrative example
          rather than a universal liquidation
          threshold. Brokers may apply
          different margin call and stop-out
          conditions depending on account
          type, legal entity and applicable
          regulatory requirements.
        </Paragraph>

        <SubHeading>
          Can Free Margin Become Negative?
        </SubHeading>

        <Paragraph>
          Yes. Free margin can become
          negative when account equity
          falls below used margin while
          positions remain open.
          Whether those positions continue
          to remain open depends on the
          applicable liquidation rules.
        </Paragraph>

        <WarningBox title="Negative Free Margin Is Not the Same as a Negative Balance">
          Free margin can be negative while
          account equity remains positive.
          A negative account balance is
          a different financial condition
          that may arise when realised
          losses exceed the recorded account
          funds.
          Read our guide to the{" "}
          <InternalLink href={LINKS.leverageRisk}>
            risks of high-leverage trading
          </InternalLink>
          .
        </WarningBox>
      </ArticleSection>

      {/* =================================================
          SECTION 08
      ================================================= */}

      <ArticleSection
        id="margin-management"
        eyebrow="Forex Account Management"
        title="How to Manage Margin and Choose a Forex Trading Account"
      >
        <Paragraph>
          Effective margin management
          begins with understanding the
          relationship between trading
          capital, notional position value
          and financial leverage.
          The maximum position size permitted
          by a broker should not be treated
          as an appropriate trading size.
        </Paragraph>

        <MarginManagementTips />

        <MarginCalculatorCTA />

        <SubHeading>
          Forex Brokers Offering Different Trading Account Options
        </SubHeading>

        <Paragraph>
          Margin requirements, available
          leverage and stop-out policies
          differ between forex brokers
          and their respective legal
          entities.
          The following examples highlight
          brokers offering multiple trading
          accounts and platform options.
        </Paragraph>

        <SelectedBrokers brokers={brokers} />

        <Paragraph>
          Account availability and margin
          conditions may differ for clients
          in markets including Indonesia,
          Malaysia, Thailand, Vietnam,
          Australia and South Africa.
          International traders should verify
          the terms of the specific legal
          entity responsible for their accounts.
        </Paragraph>

        <Paragraph>
          Use our{" "}
          <InternalLink href={LINKS.compareAccounts}>
            forex trading account comparison
          </InternalLink>{" "}
          to review account conditions,
          alongside financial licences,
          client fund protection policies,
          commissions and margin requirements
          before opening a live trading account.
        </Paragraph>

        <SubHeading>
          Is Free Margin the Amount Available for Withdrawal?
        </SubHeading>

        <Paragraph>
          Not necessarily.
          Account equity may include floating
          profits or account credit, and
          brokers may impose withdrawal
          restrictions in order to maintain
          required margin for open positions.
        </Paragraph>

        <Paragraph>
          Traders should check the actual
          withdrawable amount displayed
          in their client area and review
          our guide on{" "}
          <InternalLink href={LINKS.withdrawal}>
            how to withdraw money from a trading account
          </InternalLink>{" "}
          to understand applicable withdrawal
          procedures and restrictions.
        </Paragraph>

        <SubHeading>
          Broker Alarab's Conclusion
        </SubHeading>

        <Paragraph>
          Account balance represents recorded
          funds and realised financial
          transactions, while equity reflects
          the current net value of the
          account after accounting for
          open trading positions.
        </Paragraph>

        <Paragraph>
          Free margin reflects the equity
          remaining after applicable margin
          requirements are deducted, and
          margin level expresses the ratio
          of equity to used margin as
          a percentage.
        </Paragraph>

        <Paragraph>
          Understanding these account
          metrics provides a clearer view
          of your financial position and
          helps you avoid relying solely
          on account balance when assessing
          exposure and managing the risks
          of open forex positions.
        </Paragraph>

        <RelatedArticles />
      </ArticleSection>

      {/* =================================================
          SECTION 09
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Forex Account Balance and Free Margin FAQs"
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

        <ArticleReferences />

        <div className="!my-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 sm:p-4">
          <AlertTriangle
            size={22}
            className="mt-1 shrink-0 text-amber-700"
          />

          <div className="min-w-0">
            <div className="text-[13px] font-black leading-6 text-amber-900">
              Risk Disclosure
            </div>

            <div className="mt-1 text-[11px] leading-6 text-amber-900 sm:text-[12px]">
              Trading forex and CFDs using
              financial leverage involves
              substantial risk and may result
              in the loss of your entire
              trading capital.
              All numerical examples are
              intended for educational purposes
              and do not constitute trading
              recommendations or investment
              advice.
            </div>
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}