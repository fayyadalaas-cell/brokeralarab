import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Receipt,
  Calculator,
  DollarSign,
  ArrowLeftRight,
  ArrowRight,
  ExternalLink,
  Percent,
  Clock,
  Monitor,
  Info,
  ShieldCheck,
  CheckCircle2,
  BarChart3,
  Coins,
  Layers,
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
   BROKER ALARAB
   ENGLISH ARTICLE — TRADING COMMISSIONS
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "trading-commissions";

const HERO_IMAGE =
  "/articles/trading-commissions.webp";

const CATEGORY = "Trading Guides";

const CATEGORY_HREF = "/en/articles";

/* =========================================================
   ARTICLE INFORMATION
========================================================= */

const ARTICLE = {
  title:
    "Trading Commissions: How Are They Calculated?",

  seoTitle:
    "Trading Commissions: How to Calculate Them",

  titleMain:
    "Trading Commissions:",

  titleHighlight:
    "How Are They Calculated?",

  description:
    "Learn how trading commissions are calculated in forex, gold and stocks, compare broker commission rates, and understand how to check your actual trading fees.",

  subcategory:
    "Trading Accounts and Costs",

  articleType:
    "Trading Costs Guide",

  breadcrumb:
    "Trading Commissions Explained",

  author:
    "Broker Alarab Editorial Team",

  published:
    "2026-12-13",

  modified:
    "2026-12-13",

  heroAlt:
    "Trading commissions and transaction fee calculations for forex, gold and stock trading accounts",

  heroCaption:
    "Understanding commission structures helps traders evaluate transaction costs and compare brokerage accounts more accurately.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers: "/en/brokers",

  compare: "/en/compare",

  compareAccounts: "/en/compare-accounts",

  lowestSpread: "/en/lowest-spread-brokers",

  licenses: "/en/licenses",

  tools: "/en/tools",

  standardRaw:
    "/en/articles/standard-vs-raw-spread",

  platforms:
    "/en/articles/mt4-vs-mt5",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const RESEARCH = {
  exness:
    "https://get.exness.help/hc/en-us/articles/17537767270556-Raw-Spread-account",

  xs:
    "https://www.xs.com/en/accounts/account-types/professional/elite-account/",

  icmarkets:
    "https://cdn.icmarkets.com/uploads/FSA/Forex-Product-Specificiation-Sheet.pdf",

  pepperstone:
    "https://pepperstone.com/en/trading/costs-and-fees",

  tickmill:
    "https://www.tickmill.com/trading/raw-account",

  mt4:
    "https://www.metatrader4.com/en/trading-platform/help/overview/terminal/terminal_account_history",

  mt5:
    "https://www.metatrader5.com/en/terminal/help/trading/performing_deals",

  mt5History:
    "https://www.metatrader5.com/en/mobile-trading/iphone/help/history",
};

const sources = [
  {
    title:
      "Exness — Raw Spread Account Specifications",
    url: RESEARCH.exness,
  },
  {
    title:
      "XS — Elite Account Specifications and Commissions",
    url: RESEARCH.xs,
  },
  {
    title:
      "IC Markets Global — Forex Product Specifications",
    url: RESEARCH.icmarkets,
  },
  {
    title:
      "Pepperstone — Trading Costs and Fees",
    url: RESEARCH.pepperstone,
  },
  {
    title:
      "Tickmill — Raw Account Specifications",
    url: RESEARCH.tickmill,
  },
  {
    title:
      "MetaTrader 4 — Account History Documentation",
    url: RESEARCH.mt4,
  },
  {
    title:
      "MetaTrader 5 — Performing Deals",
    url: RESEARCH.mt5,
  },
  {
    title:
      "MetaTrader 5 — Trading History Documentation",
    url: RESEARCH.mt5History,
  },
];

/* =========================================================
   BROKER SELECTION
========================================================= */

const BROKER_SELECTION = [
  {
    name: "Exness",
    aliases: ["exness"],
  },
  {
    name: "XS",
    aliases: ["xs", "xs-com", "xscom"],
  },
  {
    name: "IC Markets",
    aliases: [
      "ic-markets",
      "icmarkets",
      "ic-markets-global",
    ],
  },
];

/* =========================================================
   TYPES
========================================================= */

type Broker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

type PreparedBroker = Broker & {
  displayName: string;
};

/* =========================================================
   BROKER HELPERS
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
  if (!broker.real_account_url) {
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

/* =========================================================
   FETCH BROKERS — SINGLE DATABASE REQUEST
========================================================= */

async function getBrokers(): Promise<PreparedBroker[]> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(`
        slug,
        name,
        name_en,
        logo,
        rating,
        real_account_url
      `)
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {
      console.error(
        "[Trading Commissions EN] Broker query:",
        error.message
      );

      return [];
    }

    const brokers = (data ?? []) as Broker[];

    const selected: PreparedBroker[] = [];

    for (const item of BROKER_SELECTION) {
      const broker = brokers.find((broker) => {
        const slug = normalizeName(broker.slug);
        const nameEn = normalizeName(broker.name_en);
        const name = normalizeName(broker.name);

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

      if (
        broker &&
        !selected.some(
          (existing) =>
            existing.slug === broker.slug
        )
      ) {
        selected.push({
          ...broker,
          displayName: item.name,
        });
      }
    }

    return selected;

  } catch (error) {

    console.error(
      "[Trading Commissions EN] Request:",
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
      "What are trading commissions?",

    answer:
      "Trading commissions are direct charges that a broker may apply when executing buy and sell transactions. They can be calculated per lot, share or contract, as a percentage of transaction value, or as a fixed charge per executed order.",
  },
  {
    question:
      "How much is the commission on one standard forex lot?",

    answer:
      "The commission depends on the broker, account type, instrument and platform. A rate of $3.50 per standard lot per side results in a $7 round-turn commission for opening and closing one lot, excluding spreads and other fees.",
  },
  {
    question:
      "What does round-turn commission mean?",

    answer:
      "Round-turn commission refers to the combined commission for opening and closing a position of the same size. A $7 round-turn rate should not be multiplied by two again when calculating the total commission on one lot.",
  },
  {
    question:
      "Does commission-free trading mean there are no trading costs?",

    answer:
      "No. Commission-free pricing means that a separate transaction commission is not charged under the relevant conditions. Traders may still incur spreads, overnight financing, currency conversion charges and other applicable fees.",
  },
  {
    question:
      "Are commissions charged on losing trades?",

    answer:
      "Yes. Transaction commissions are normally linked to trade execution rather than profitability. A broker may therefore charge the applicable commission regardless of whether a position generates a profit or a loss.",
  },
  {
    question:
      "Does leverage affect trading commissions?",

    answer:
      "Changing leverage alone does not necessarily change commission charges when the position size and pricing terms remain identical. However, using leverage to increase trading volume may increase both commissions and financial risk.",
  },
  {
    question:
      "How can I check the commission charged in MT4 or MT5?",

    answer:
      "Open Account History in MT4 or the History tab in MT5 and review the Commission field. In MT5, the Deals view can help identify fees associated with individual executions. Also check separate balance entries and your broker's account statement.",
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
    "Trading Commissions",
    "Forex Commissions",
    "Trading Costs",
    "Broker Fees",
    "Trading Accounts",
    "Round Turn Commission",
  ],

  keywords: [
    "what are trading commissions",
    "trading commissions explained",
    "how to calculate trading commissions",
    "forex commission calculation",
    "forex commission per lot",
    "forex commission per side",
    "round turn commission",
    "trading commission formula",
    "forex broker commission comparison",
    "gold trading commission",
    "stock trading commissions",
    "minimum trading commission",
    "commission vs spread",
    "MT4 commission fees",
    "MT5 commission fees",
    "raw spread account commission",
    "forex trading costs",
    "brokerage transaction fees",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Trading Commissions",
    },
    {
      "@type": "Thing",
      name: "Forex Trading",
    },
    {
      "@type": "Thing",
      name: "Transaction Costs",
    },
    {
      "@type": "Thing",
      name: "Stock Brokerage",
    },
    {
      "@type": "Thing",
      name: "Contracts for Difference",
    },
    {
      "@type": "Thing",
      name: "MetaTrader 4",
    },
    {
  "@type": "Thing",
  name: "MetaTrader 5",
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
    id: "what-are-commissions",
    label: "What Are Trading Commissions?",
  },
  {
    id: "commission-types",
    label: "Types of Trading Commissions",
  },
  {
    id: "commission-calculation",
    label: "How to Calculate Trading Commissions",
  },
  {
    id: "lot-commission",
    label: "Forex Commission by Lot Size",
  },
  {
    id: "broker-commissions",
    label: "Forex Broker Commission Comparison",
  },
  {
    id: "commission-deduction",
    label: "When Are Trading Commissions Charged?",
  },
  {
    id: "platform-commissions",
    label: "Checking Commissions in MT4 and MT5",
  },
  {
    id: "leverage-commissions",
    label: "Does Leverage Affect Commissions?",
  },
  {
    id: "trading-costs",
    label: "How to Compare Trading Costs",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
  {
    id: "conclusion",
    label: "Conclusion and Sources",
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
   EXTERNAL SOURCE LINK
========================================================= */

function SourceLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="!inline-flex items-center gap-1.5 font-bold !text-[#176ac8] !no-underline hover:!underline"
    >

      {children}

      <ExternalLink
        size={13}
        className="shrink-0"
      />

    </a>
  );
}

/* =========================================================
   NUMERICAL VALUE
========================================================= */

function Value({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <bdi
      dir="ltr"
      className="font-black tabular-nums text-[#176ac8]"
    >
      {children}
    </bdi>
  );
}

/* =========================================================
   RESPONSIVE DATA TABLE
========================================================= */

function DataTable({
  headers,
  rows,
  widths,
  caption,
}: {
  headers: string[];
  rows: ReactNode[][];
  widths?: string[];
  caption?: ReactNode;
}) {
  return (
    <figure
      dir="ltr"
      className="!my-6 w-full min-w-0"
    >

      <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

        {/* DESKTOP AND TABLET */}

        <div className="hidden sm:block">

          <table className="!m-0 !w-full !min-w-0 !table-fixed border-collapse !text-center">

            <thead>

              <tr className="bg-[#102747]">

                {headers.map((header, index) => (

                  <th
                    key={index}
                    scope="col"
                    style={{
                      width: widths?.[index],
                    }}
                    className="!border-0 break-words px-2 py-3.5 !text-center text-[12px] font-black !leading-5 !text-white lg:px-3 lg:text-[14px]"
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
                  className="border-b border-[#dce6ef] odd:bg-white even:bg-[#f5f8fc] last:border-b-0"
                >

                  {row.map((cell, cellIndex) => (

                    <td
                      key={cellIndex}
                      className={`!border-0 break-words px-2 py-3.5 !text-center align-middle text-[12px] !leading-6 lg:px-3 lg:text-[13px] ${
                        cellIndex === 0
                          ? "font-black text-[#102747]"
                          : "text-slate-600"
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

        {/* MOBILE CARDS */}

        <div className="divide-y divide-[#dce6ef] sm:hidden">

          <div className="bg-[#102747] px-3 py-3 text-center text-[13px] font-black !text-white">
            {headers[0]}
          </div>

          {rows.map((row, rowIndex) => (

            <div
              key={rowIndex}
              className={`p-3 ${
                rowIndex % 2
                  ? "bg-[#f5f8fc]"
                  : "bg-white"
              }`}
            >

              <div className="mb-2 text-[13px] font-black !leading-6 text-[#102747]">
                {row[0]}
              </div>

              <div
                className={`grid gap-2 ${
                  row.length === 2
                    ? "grid-cols-1"
                    : "grid-cols-2"
                }`}
              >

                {row.slice(1).map((cell, index) => (

                  <div
                    key={index}
                    className={`min-w-0 rounded-lg border border-[#dce6ef] bg-white p-2.5 ${
                      row.length > 2 &&
                      row.length % 2 === 0 &&
                      index === row.length - 2
                        ? "col-span-2"
                        : ""
                    }`}
                  >

                    <div className="mb-1 text-[10px] font-bold !leading-5 text-slate-500">
                      {headers[index + 1]}
                    </div>

                    <div className="break-words text-[12px] !leading-6 text-[#102747]">
                      {cell}
                    </div>

                  </div>

                ))}

              </div>

            </div>

          ))}

        </div>

        {caption && (

          <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 !text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">
            {caption}
          </figcaption>

        )}

      </div>

    </figure>
  );
}

/* =========================================================
   TRADING COMMISSIONS SUMMARY
========================================================= */

function CommissionSummary() {

  const items = [
  {
    title: "Per Side",
    subtitle: "Single Execution",
    value: "$3.50",
    description:
      "Commission for opening or closing one standard lot.",
    icon: Receipt,
  },
  {
    title: "Round Turn",
    subtitle: "Opening + Closing",
    value: "$7.00",
    description:
      "Total commission for opening and closing one standard lot.",
    icon: ArrowLeftRight,
  },
];

  return (
    <aside
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 bg-gradient-to-r from-[#102747] to-[#24486c] px-4 py-4 sm:px-5">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10">

          <Receipt
            size={26}
            className="text-[#e8bd64]"
          />

        </div>

        <div className="min-w-0 flex-1">

          <div className="text-[16px] font-black !leading-6 !text-white sm:text-[21px]">
            Trading Commissions at a Glance
          </div>

          <div className="mt-0.5 text-[10px] leading-5 text-slate-300 sm:text-[12px]">
            Standard-lot commission example
          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-3 bg-[#f5f8fc] p-3 sm:p-4">

        {items.map((item) => {

          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
            >

              <div className="flex min-h-[48px] min-w-0 items-center gap-2 sm:min-h-[52px] sm:gap-3">

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-11 sm:w-11">

                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" />

                </div>

                <div className="min-w-0 flex-1">

                  <div className="text-[13px] font-black !leading-5 text-[#102747] sm:text-[16px]">
                    {item.title}
                  </div>

                  <div className="text-[9px] font-semibold !leading-4 text-slate-500 sm:text-[11px]">
                    {item.subtitle}
                  </div>

                </div>

              </div>

              <div className="mt-3 text-center text-[27px] font-black !leading-none tabular-nums text-[#176ac8] sm:text-[38px]">
                {item.value}
              </div>

              <div className="mt-2 text-[11px] !leading-6 text-slate-600 sm:text-[13px]">
                {item.description}
              </div>

            </div>
          );
        })}

      </div>

      <div className="flex items-start gap-2 border-t border-[#dce6ef] bg-[#edf4fc] px-3 py-3 sm:px-4">

        <Info
          size={18}
          className="mt-1 shrink-0 text-[#176ac8]"
        />

        <div className="text-[11px] leading-6 text-slate-600 sm:text-[13px]">
          Illustrative pricing of $3.50 per standard
          lot per side. Figures exclude spreads,
          overnight financing and additional fees.
        </div>

      </div>

    </aside>
  );
}

/* =========================================================
   COMMISSION TYPES
========================================================= */

function CommissionTypes() {

  const items = [
    {
      title: "Per-Lot Commission",
      subtitle: "Volume-Based Pricing",
      description:
        "A charge based on the number of lots executed, commonly used in forex and certain CFD accounts.",
      example: "$3.50 / Lot",
      icon: Layers,
    },
    {
      title: "Percentage-Based Commission",
      subtitle: "Transaction Value",
      description:
        "A percentage of the executed transaction value, often used for shares, share CFDs and digital assets.",
      example: "0.10%",
      icon: Percent,
    },
    {
      title: "Per-Share Commission",
      subtitle: "Quantity-Based Pricing",
      description:
        "A specified charge for each share executed, sometimes subject to a minimum fee per order.",
      example: "$0.005 / Share",
      icon: BarChart3,
    },
    {
      title: "Fixed Commission",
      subtitle: "Flat Transaction Fee",
      description:
        "A fixed amount per executed order, subject to the broker's pricing conditions.",
      example: "$2 / Order",
      icon: Wallet,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

      {items.map((item) => {

        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-4"
          >

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">

                <Icon size={22} />

              </div>

              <div className="min-w-0 flex-1">

                <div className="text-[14px] font-black !leading-6 text-[#102747] sm:text-[16px]">
                  {item.title}
                </div>

                <div className="text-[10px] font-semibold !leading-5 text-[#176ac8] sm:text-[12px]">
                  {item.subtitle}
                </div>

              </div>

            </div>

            <div className="mt-3 flex-1 text-[12px] !leading-7 text-slate-600 sm:text-[13px]">
              {item.description}
            </div>

            <div className="mt-3 rounded-lg bg-[#f5f8fc] px-3 py-2 text-center text-[14px] font-black tabular-nums text-[#176ac8] sm:text-[16px]">
              {item.example}
            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   STATIC FORMULA BOX
========================================================= */

function FormulaBox({
  title,
  formula,
  example,
  result,
}: {
  title: string;
  formula: string;
  example: string;
  result: string;
}) {
  return (
    <div className="!my-4 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-2 bg-[#edf4fc] px-3 py-3 sm:px-4">

        <Calculator
          size={19}
          className="shrink-0 text-[#176ac8]"
        />

        <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
          {title}
        </div>

      </div>

      <div className="p-3 sm:p-4">

        <div className="text-center text-[12px] font-bold !leading-7 text-[#102747] sm:text-[15px]">
          {formula}
        </div>

        <div className="mt-3 flex flex-col items-center justify-between gap-2 rounded-lg bg-[#f5f8fc] px-3 py-3 sm:flex-row">

          <div className="min-w-0 break-words text-center text-[13px] font-semibold tabular-nums text-slate-600 sm:text-[15px]">
            {example}
          </div>

          <div className="shrink-0 text-[24px] font-black tabular-nums text-[#176ac8]">
            {result}
          </div>

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   LOT COMMISSION TABLE
========================================================= */

function LotCommissionTable() {

  const sizes = [
    0.01,
    0.10,
    0.50,
    1,
    2,
    5,
  ];

  return (
    <DataTable
      headers={[
        "Position Size",
        "Opening Fee",
        "Closing Fee",
        "Round-Turn Fee",
      ]}
      widths={[
        "25%",
        "25%",
        "25%",
        "25%",
      ]}
      rows={sizes.map((size) => {

        const side = size * 3.5;

        return [
          <bdi
            key="lot"
            dir="ltr"
            className="font-black tabular-nums"
          >
            {size.toFixed(2)} Lot
          </bdi>,

          <Value key="open">
            ${side.toFixed(3).replace(/0$/, "")}
          </Value>,

          <Value key="close">
            ${side.toFixed(3).replace(/0$/, "")}
          </Value>,

          <Value key="total">
            ${(size * 7).toFixed(2)}
          </Value>,
        ];
      })}
      caption="Illustrative calculations at $3.50 per standard lot per side, before any minimum commission or broker-specific rounding rules."
    />
  );
}
/* =========================================================
   VERIFIED BROKER COMMISSIONS
========================================================= */

const BROKER_COMMISSIONS = [
  {
    name: "Exness",
    slug: "exness",
    account: "Raw Spread",
    platform: "MT4 / MT5",
    side: "Up to $3.50",
    total: "Up to $7.00",
    source: RESEARCH.exness,
  },
  {
    name: "XS",
    slug: "xs",
    account: "Elite",
    platform: "MT4 / MT5",
    side: "$3.00*",
    total: "$6.00",
    source: RESEARCH.xs,
  },
  {
    name: "IC Markets Global",
    slug: "ic-markets",
    account: "Raw Spread",
    platform: "MT4",
    side: "$3.50*",
    total: "$7.00",
    source: RESEARCH.icmarkets,
  },
  {
    name: "Pepperstone",
    slug: "pepperstone",
    account: "Razor",
    platform: "Pepperstone Platform",
    side: "$3.50",
    total: "$7.00",
    source: RESEARCH.pepperstone,
  },
  {
    name: "Tickmill",
    slug: "tickmill",
    account: "Raw",
    platform: "Account dependent",
    side: "$3.00",
    total: "$6.00",
    source: RESEARCH.tickmill,
  },
];

function BrokerCommissionTable() {

  return (
    <DataTable
      headers={[
        "Broker",
        "Account & Platform",
        "Per Side",
        "Round Turn",
        "Source",
      ]}
      widths={[
        "22%",
        "26%",
        "17%",
        "17%",
        "18%",
      ]}
      rows={BROKER_COMMISSIONS.map((item) => [

        <Link
  key="name"
  href={`/en/brokers/${item.slug}`}
  aria-label={`Read ${item.name} broker review`}
  className="!inline-flex items-center gap-1.5 text-[17px] font-black !leading-7 !text-[#176ac8] !no-underline transition hover:!underline sm:text-[16px] lg:text-[17px]"
>
  {item.name}

  <ArrowRight
    size={15}
    className="shrink-0"
  />
</Link>,

        <div key="account">

          <div className="font-bold text-[#102747]">
            {item.account}
          </div>

          <div className="mt-1 text-[10px] leading-5 text-slate-500">
            {item.platform}
          </div>

        </div>,

        <span
          key="side"
          className="font-bold tabular-nums text-slate-600"
        >
          {item.side}
        </span>,

        <span
          key="total"
          className="font-black tabular-nums text-[#176ac8]"
        >
          {item.total}
        </span>,

        <SourceLink
          key="source"
          href={item.source}
        >
          Official Fees
        </SourceLink>,

      ])}
      caption={
        <>
          Published commission examples for selected
          forex accounts, based on USD pricing per
          standard lot. Sources reviewed on
          13 December 2026. Spreads and other
          charges are excluded.

          <span className="mt-1 block">
            * Mathematical equivalent of half the
            published round-turn commission, not
            necessarily the actual deduction timing.
            XS charges the full round-turn commission
            when the position is opened.
          </span>
        </>
      }
    />
  );
}

/* =========================================================
   COMPACT BROKER SHOWCASE
========================================================= */

function BrokerShowcase({
  brokers,
}: {
  brokers: PreparedBroker[];
}) {

  if (!brokers.length) {
    return null;
  }

  return (
    <aside
      dir="ltr"
      className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-[#f5f8fc]"
    >

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <ArrowLeftRight
          size={27}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-6 !text-white sm:text-[20px]">
            Compare Forex Trading Accounts
          </div>

          <div className="mt-1 text-[10px] leading-5 text-slate-300 sm:text-[12px]">
            Broker ratings, commissions and trading conditions
          </div>

        </div>

      </div>

      <div
        className={`grid grid-cols-1 items-stretch gap-3 p-3 sm:p-4 ${
          brokers.length === 3
            ? "lg:grid-cols-3"
            : brokers.length === 2
              ? "sm:grid-cols-2"
              : ""
        }`}
      >

        {brokers.map((broker) => (

          <div
            key={broker.slug}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >

            {/* LOGO AND RATING */}

            <div className="flex items-center gap-3 lg:flex-col lg:items-stretch">

              <Link
                href={`/en/brokers/${broker.slug}`}
                aria-label={`${broker.displayName} broker review`}
                className="!flex h-[95px] min-w-0 flex-1 items-center justify-center overflow-hidden !no-underline sm:!h-[100px] lg:!h-[90px] lg:w-full lg:flex-none"
              >

                {broker.logo ? (

                  <img
                    src={broker.logo}
                    alt={`${broker.displayName} logo`}
                    loading="lazy"
                    className="!m-0 !block !h-[95px] !w-[220px] !max-w-full !max-h-none !rounded-none object-contain sm:!h-[100px] sm:!w-[220px] lg:!h-[85px] lg:!w-[220px]"
                  />

                ) : (

                  <span className="text-center text-[16px] font-black text-[#102747]">
                    {broker.displayName}
                  </span>

                )}

              </Link>

              <div className="flex min-h-[62px] w-[85px] shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] p-2 text-center lg:w-full">

                <div className="flex items-center justify-center gap-1 text-[24px] font-black !leading-none text-[#176ac8]">

                  {formatRating(broker.rating)}

                  {formatRating(broker.rating) !== "—" && (

                    <span className="text-[15px] text-amber-500">
                      ★
                    </span>

                  )}

                </div>

                <div className="mt-1.5 text-[9px] font-bold !leading-4 text-slate-500 sm:text-[11px]">
                  Broker Alarab Rating
                </div>

              </div>

            </div>

            {/* BROKER NAME */}

            <Link
              href={`/en/brokers/${broker.slug}`}
              className="mt-3 hidden text-center text-[15px] font-black !text-[#102747] !no-underline hover:!text-[#176ac8] sm:block"
            >
              {broker.displayName}
            </Link>

            {/* REVIEW CRITERIA */}

            <div className="mt-3 flex-1 space-y-2 border-t border-[#e4ebf2] pt-3">

              {[
                "Commissions and trading costs",
                "Account types and platforms",
                "Licences and regulation",
              ].map((feature) => (

                <div
                  key={feature}
                  className="flex items-center gap-2 text-[11px] font-medium !leading-5 text-slate-600 sm:text-[12px]"
                >

                  <CheckCircle2
                    size={15}
                    className="shrink-0 text-[#176ac8]"
                  />

                  {feature}

                </div>

              ))}

            </div>

            {/* ACTIONS */}

            <div className="mt-auto grid grid-cols-2 gap-2 pt-4">

              <Link
                href={`/en/brokers/${broker.slug}`}
                className="!flex min-h-[42px] min-w-0 items-center justify-center gap-1 rounded-lg border border-[#176ac8] bg-white px-2 text-center text-[11px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[12px]"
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
                  className="!flex min-h-[42px] min-w-0 items-center justify-center gap-1 rounded-lg bg-[#14876b] px-2 text-center text-[11px] font-bold !text-white !no-underline hover:bg-[#10735b] sm:text-[12px]"
                >

                  Open Account

                  <ExternalLink
                    size={14}
                    className="shrink-0"
                  />

                </a>

              ) : (

                <span className="flex min-h-[42px] items-center justify-center rounded-lg bg-slate-100 px-2 text-center text-[10px] font-bold text-slate-500">
                  Link Unavailable
                </span>

              )}

            </div>

          </div>

        ))}

      </div>

      {/* COMPARISON LINKS */}

      <div className="grid grid-cols-2 gap-2 px-3 pb-3 sm:px-4 sm:pb-4">

        <Link
          href={LINKS.compare}
          className="!flex min-h-[43px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[10px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[13px]"
        >

          <ArrowLeftRight
            size={16}
            className="shrink-0"
          />

          Compare Brokers

        </Link>

        <Link
          href={LINKS.compareAccounts}
          className="!flex min-h-[43px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[10px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[13px]"
        >

          Compare Accounts

          <ArrowRight
            size={15}
            className="shrink-0"
          />

        </Link>

      </div>

      {/* DISCLOSURE */}

      <div className="flex items-start gap-2 border-t border-[#dce6ef] bg-white px-3 py-3 text-[10px] leading-6 text-slate-500 sm:px-4 sm:text-[11px]">

        <Info
          size={16}
          className="mt-1 shrink-0 text-[#176ac8]"
        />

        <span>
          Brokers are displayed in no preferential
          order. Broker Alarab may receive compensation
          from certain referral links. Products,
          account availability and trading conditions
          vary by jurisdiction and regulated entity.
          CFD trading involves a high risk of loss.
        </span>

      </div>

    </aside>
  );
}

/* =========================================================
   COMMISSION DEDUCTION TIMING
========================================================= */

function CommissionDeduction() {

  const items = [
    {
      title: "Charged on Each Execution",
      subtitle: "Per-Side Deduction",
      description:
        "Part of the commission is charged when the position opens, with the remaining amount charged when it closes.",
      opening: "$3.50",
      closing: "$3.50",
      total: "$7.00",
      icon: ArrowLeftRight,
    },
    {
      title: "Charged Entirely Upfront",
      subtitle: "Upfront Round Turn",
      description:
        "The combined opening and closing commission is deducted when the position is initially opened.",
      opening: "$7.00",
      closing: "$0.00",
      total: "$7.00",
      icon: Clock,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

      {items.map((item) => {

        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-4"
          >

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">

                <Icon size={22} />

              </div>

              <div className="min-w-0 flex-1">

                <div className="text-[14px] font-black !leading-6 text-[#102747] sm:text-[16px]">
                  {item.title}
                </div>

                <div className="text-[10px] text-[#176ac8] sm:text-[12px]">
                  {item.subtitle}
                </div>

              </div>

            </div>

            <div className="mt-3 flex-1 text-[12px] !leading-7 text-slate-600 sm:text-[13px]">
              {item.description}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">

              <div className="rounded-lg bg-[#f5f8fc] p-3 text-center">

                <div className="text-[10px] font-bold text-slate-500">
                  At Opening
                </div>

                <div className="mt-1 text-[22px] font-black tabular-nums text-[#102747]">
                  {item.opening}
                </div>

              </div>

              <div className="rounded-lg bg-[#f5f8fc] p-3 text-center">

                <div className="text-[10px] font-bold text-slate-500">
                  At Closing
                </div>

                <div className="mt-1 text-[22px] font-black tabular-nums text-[#102747]">
                  {item.closing}
                </div>

              </div>

            </div>

            <div className="mt-3 flex items-center justify-between gap-2 rounded-lg bg-[#edf4fc] px-3 py-2.5">

              <div className="text-[12px] font-black text-[#102747]">
                Total Commission
              </div>

              <div className="shrink-0 text-[21px] font-black tabular-nums text-[#176ac8]">
                {item.total}
              </div>

            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   METATRADER HISTORY GUIDE
========================================================= */

function PlatformHistoryGuide() {

  const platforms = [
    {
      name: "MetaTrader 4",
      steps: [
        "Open the Terminal window from the View menu or press Ctrl+T.",
        "Select Account History and choose the required date range.",
        "Check the Commission column and the detailed account statement.",
      ],
      source: RESEARCH.mt4,
    },
    {
      name: "MetaTrader 5",
      steps: [
        "Open the Toolbox window by pressing Ctrl+T.",
        "Select History and switch to the Deals view where available.",
        "Review Commission, Fee and any separate balance deductions.",
      ],
      source: RESEARCH.mt5,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

      {platforms.map((platform) => (

        <div
          key={platform.name}
          className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
        >

          <div className="flex items-center gap-3 bg-[#102747] px-4 py-3">

            <Monitor
              size={25}
              className="shrink-0 text-[#e8bd64]"
            />

            <div className="min-w-0 flex-1">

              <div className="text-[15px] font-black !text-white sm:text-[18px]">
                {platform.name}
              </div>

              <div className="text-[10px] text-slate-300">
                Reviewing Trading History
              </div>

            </div>

          </div>

          <div className="flex-1 space-y-3 p-4">

            {platform.steps.map((step, index) => (

              <div
                key={step}
                className="flex items-start gap-2.5"
              >

                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[12px] font-black text-[#176ac8]">
                  {index + 1}
                </div>

                <div className="text-[12px] !leading-7 text-slate-600 sm:text-[13px]">
                  {step}
                </div>

              </div>

            ))}

          </div>

          <div className="border-t border-[#dce6ef] bg-[#f5f8fc] px-3 py-3 text-center text-[11px]">

            <SourceLink href={platform.source}>
              Official Platform Documentation
            </SourceLink>

          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   LEVERAGE AND COMMISSION TABLE
========================================================= */

function LeverageCommissionTable() {

  const leverageValues = [
    10,
    50,
    100,
    500,
  ];

  return (
    <DataTable
      headers={[
        "Leverage",
        "Notional Value",
        "Required Margin",
        "Round-Turn Fee",
      ]}
      widths={[
        "23%",
        "27%",
        "27%",
        "23%",
      ]}
      rows={leverageValues.map((leverage) => [

        <bdi key="leverage" dir="ltr">
          1:{leverage}
        </bdi>,

        <Value key="notional">
          $100,000
        </Value>,

        <Value key="margin">
          ${(100000 / leverage).toLocaleString("en-US")}
        </Value>,

        <Value key="commission">
          $7.00
        </Value>,

      ])}
      caption="Illustrative example based on a $100,000 notional position, fixed margin assumptions and a $7 round-turn commission. Actual leverage limits and margin requirements vary by instrument and jurisdiction."
    />
  );
}

/* =========================================================
   COST REVIEW CHECKLIST
========================================================= */

function CostReviewChecklist() {

  const items = [
    {
      title: "Commission Structure",
      description:
        "Check whether fees are charged per lot, per share, per order or as a percentage of transaction value.",
      icon: Calculator,
    },
    {
      title: "Deduction Timing",
      description:
        "Identify whether commissions are deducted separately or charged in full at position opening.",
      icon: Clock,
    },
    {
      title: "Minimum Fees and Rounding",
      description:
        "Review minimum order charges and rounding rules, particularly when trading smaller volumes.",
      icon: Coins,
    },
    {
      title: "Total Transaction Costs",
      description:
        "Consider spreads, financing, execution costs and any additional transaction charges.",
      icon: Receipt,
    },
    {
      title: "Account Currency",
      description:
        "Commission rates may differ by account currency, trading platform and conversion policy.",
      icon: DollarSign,
    },
    {
      title: "Regulated Entity",
      description:
        "Verify the fee schedule of the legal entity providing your trading account.",
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

      {items.map((item) => {

        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-white p-3.5 sm:p-4"
          >

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">

              <Icon size={20} />

            </div>

            <div className="min-w-0 flex-1">

              <div className="text-[13px] font-black !leading-6 text-[#102747] sm:text-[15px]">
                {item.title}
              </div>

              <div className="mt-1 text-[11px] !leading-6 text-slate-600 sm:text-[13px]">
                {item.description}
              </div>

            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

function ArticleSources() {

  return (
    <div className="!my-5 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

      <div className="divide-y divide-[#dce6ef]">

        {sources.map((source, index) => (

          <div
            key={source.url}
            className="flex items-center gap-3 px-3 py-3 sm:px-4"
          >

            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[12px] font-black text-[#176ac8]">
              {index + 1}
            </div>

            <div className="min-w-0 flex-1 text-[12px] !leading-6 sm:text-[14px]">

              <SourceLink href={source.url}>
                {source.title}
              </SourceLink>

            </div>

          </div>

        ))}

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f5f8fc] px-3 py-3 text-center text-[11px] leading-6 text-slate-500">
        Sources reviewed on 13 December 2026.
        Published commission rates and account
        conditions may change after this date.
      </div>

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

export default async function TradingCommissionsPage() {

  const brokers = await getBrokers();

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
              Trading commissions
            </Strong>{" "}
            are direct transaction charges that
            brokers may apply when executing buy
            and sell orders. These fees can be
            calculated per lot, per share, per
            contract or as a percentage of the
            transaction value.
          </Paragraph>

          <Paragraph>
            A forex broker advertising a commission
            of $3.50 per lot may actually charge
            $7 for a completed trade if that rate
            applies separately to opening and
            closing the position.
          </Paragraph>

          <Paragraph>
            This guide explains how trading
            commissions work across different
            financial instruments, compares
            published forex broker fees and
            demonstrates how to identify the
            actual charges in your trading account.
          </Paragraph>

        </>
      }
    >

      {/* =====================================================
          SECTION 1
          WHAT ARE TRADING COMMISSIONS?
      ===================================================== */}

      <ArticleSection
        id="what-are-commissions"
        title="What Are Trading Commissions?"
      >

        <Paragraph>
          A trading commission is a direct fee
          associated with executing a financial
          transaction. Unlike investment performance,
          commission charges generally depend on
          the pricing structure and transaction size
          rather than whether the trade is profitable.
        </Paragraph>

        <CommissionSummary />

        <SubHeading>
          Commission vs Spread
        </SubHeading>

        <Paragraph>
          A commission is a separately calculated
          transaction charge, while the spread
          represents the difference between the
          bid and ask prices. Depending on the
          account, traders may pay both costs.
        </Paragraph>

        <Paragraph>
          For a more detailed comparison of these
          pricing structures, see our guide to{" "}
          <InternalLink href={LINKS.standardRaw}>
            Standard vs Raw Spread trading accounts
          </InternalLink>.
        </Paragraph>

        <Note title="Important Note">
          Commission-free trading does not
          necessarily mean cost-free trading.
          Spreads, financing charges, currency
          conversion and other applicable fees
          may still affect the total cost.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 2
          COMMISSION TYPES
      ===================================================== */}

      <ArticleSection
        id="commission-types"
        title="Types of Trading Commissions"
      >

        <Paragraph>
          Brokerage firms use several commission
          models depending on the asset class,
          execution method and account conditions.
          The following are four common structures
          encountered by retail traders.
        </Paragraph>

        <CommissionTypes />

        <SubHeading>
          Minimum Commission per Order
        </SubHeading>

        <Paragraph>
          Some stockbrokers impose a minimum
          commission even when the calculated
          transaction fee is below that amount.
          This can make smaller transactions
          proportionally more expensive.
        </Paragraph>

        <Paragraph>
          For example, purchasing 100 shares at
          a rate of $0.005 per share produces a
          calculated commission of $0.50. If the
          minimum commission is $1 per order,
          the actual transaction charge becomes $1.
        </Paragraph>

        <Note title="Important Note">
          The commission rates used in these
          calculation examples are hypothetical.
          They are not specific offers from the
          brokers listed later in this article.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 3
          COMMISSION CALCULATIONS
      ===================================================== */}

      <ArticleSection
        id="commission-calculation"
        title="How to Calculate Trading Commissions"
      >

        <Paragraph>
          The correct calculation depends on
          whether your broker charges by trading
          volume, transaction value or quantity.
          The following examples illustrate how
          these charges work in practice.
        </Paragraph>

        <SubHeading>
          Forex Commission Calculation
        </SubHeading>

        <Paragraph>
          Assume a trader opens a two-lot
          EUR/USD position with a commission
          of $3.50 per lot per side and later
          closes the entire position.
        </Paragraph>

        <FormulaBox
          title="Forex Commission Formula"
          formula="Round-turn commission = Lots × Commission per lot per side × 2"
          example="2 × $3.50 × 2"
          result="$14.00"
        />

        <Paragraph>
          If the broker instead quotes a
          $7 round-turn commission, simply
          multiply $7 by the number of lots.
          Multiplying by two again would
          incorrectly double the charge.
        </Paragraph>

        <SubHeading>
          Stock Trading Commission Calculation
        </SubHeading>

        <Paragraph>
          Suppose an investor purchases shares
          worth $5,000 with a transaction
          commission of 0.10%. The buying
          commission is $5. If those shares
          are subsequently sold for $5,200,
          the selling commission becomes $5.20.
        </Paragraph>

        <FormulaBox
          title="Percentage-Based Commission"
          formula="Commission = Transaction value × Commission rate ÷ 100"
          example="($5,000 × 0.10 ÷ 100) + ($5,200 × 0.10 ÷ 100)"
          result="$10.20"
        />

        <Paragraph>
          Unlike fixed per-lot pricing,
          percentage-based commissions can
          produce different opening and closing
          charges when the transaction value
          changes with the market price.
        </Paragraph>

        <SubHeading>
          Gold Trading Commission Calculation
        </SubHeading>

        <Paragraph>
          Consider a hypothetical XAU/USD
          trading account charging $3 per
          lot per side. Opening and closing
          a 0.50-lot position would generate
          a total commission of $3.
        </Paragraph>

        <FormulaBox
          title="Gold Commission Example"
          formula="Round-turn commission = Lots × Rate per side × 2"
          example="0.50 × $3.00 × 2"
          result="$3.00"
        />

        <Paragraph>
          Gold contract sizes and pricing
          specifications can differ between
          brokers. Always verify the instrument
          specification rather than assuming
          that every gold CFD uses identical
          contract and commission terms.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 4
          LOT COMMISSION TABLE
      ===================================================== */}

      <ArticleSection
        id="lot-commission"
        title="Forex Commission by Lot Size"
      >

        <Paragraph>
          Under a linear per-lot commission
          model, fees increase in proportion
          to position size. The following table
          uses an illustrative rate of
          $3.50 per standard lot per side.
        </Paragraph>

        <LotCommissionTable />

        <Paragraph>
          Actual charges for micro-lot trades
          may differ slightly because of minimum
          commission requirements, currency
          conversion or rounding rules.
        </Paragraph>

        <Paragraph>
          A trader completing 20 one-lot trades
          per month at $7 per completed trade
          would incur $140 in monthly commissions,
          equivalent to $1,680 annually if
          the same activity continued throughout
          the year.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 5
          BROKER COMMISSION COMPARISON
      ===================================================== */}

      <ArticleSection
        id="broker-commissions"
        title="Forex Broker Commission Comparison"
      >

        <Paragraph>
          Forex commission rates vary across
          account types, trading platforms and
          regulated brokerage entities. The
          following comparison uses published
          pricing for selected commission-based
          forex accounts.
        </Paragraph>

        <BrokerCommissionTable />

        <Paragraph>
          These figures compare direct commissions
          rather than total trading costs. An account
          charging $6 per round turn may still
          be more expensive than an account
          charging $7 if its effective spread
          or other applicable charges are higher.
        </Paragraph>

        <Paragraph>
          Traders in Malaysia, Indonesia,
          Thailand and other international
          markets should verify which regulated
          entity provides their account, whether
          the relevant account type is available
          locally, and which commission schedule
          applies to their account currency.
        </Paragraph>

        <Paragraph>
          Forex, CFDs and leveraged derivatives
          are subject to different restrictions
          across jurisdictions. US residents,
          for example, should distinguish
          regulated retail forex products from
          retail CFDs, which are generally
          unavailable to them through lawful
          domestic retail brokerage arrangements.
        </Paragraph>

        <BrokerShowcase brokers={brokers} />

        <Note title="Important Note">
          This comparison is provided for
          informational purposes. It is not
          a ranking of brokers or confirmation
          that every account is available
          in every jurisdiction.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 6
          COMMISSION DEDUCTION
      ===================================================== */}

      <ArticleSection
        id="commission-deduction"
        title="When Are Trading Commissions Charged?"
      >

        <Paragraph>
          A broker's commission calculation
          method and deduction timing are not
          necessarily the same. Some accounts
          charge commissions on each execution,
          while others deduct the full
          round-turn amount at position opening.
        </Paragraph>

        <CommissionDeduction />

        <Paragraph>
          Both illustrative structures produce
          the same $7 total commission, but
          the timing of the deduction differs.
          This distinction can explain why
          commission charges appear immediately
          after a position is opened.
        </Paragraph>

        <Paragraph>
          As a published example, the{" "}
          <SourceLink href={RESEARCH.xs}>
            XS Elite account specifications
          </SourceLink>{" "}
          describe a $6 round-turn commission
          that is deducted in full when
          the position opens.
        </Paragraph>

        <Paragraph>
          Partial closures, position additions
          and periodic commission settlements
          may require reviewing individual
          executions and balance entries to
          determine the complete amount charged.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 7
          METATRADER HISTORY
      ===================================================== */}

      <ArticleSection
        id="platform-commissions"
        title="How to Check Commissions in MT4 and MT5"
      >

        <Paragraph>
          Published pricing schedules explain
          how fees are intended to be calculated.
          Trading history and account statements
          show how those charges have actually
          been applied to your account.
        </Paragraph>

        <PlatformHistoryGuide />

        <Paragraph>
          In MetaTrader, Commission identifies
          transaction commissions, Swap generally
          relates to overnight financing, and
          Fee may identify an additional charge.
          Depending on the broker's configuration,
          commissions may also appear as separate
          balance operations.
        </Paragraph>

        <DataTable
          headers={[
            "Transaction Details",
            "Amount",
          ]}
          widths={[
            "65%",
            "35%",
          ]}
          rows={[
            [
              "Trading Profit Before Charges",
              <Value key="profit">$50.00</Value>,
            ],
            [
              "Trading Commission",
              <Value key="commission">-$7.00</Value>,
            ],
            [
              "Overnight Financing",
              <Value key="swap">-$2.00</Value>,
            ],
            [
              "Net Trading Profit",
              <Value key="net">$41.00</Value>,
            ],
          ]}
          caption="Illustrative example assuming the gross trading profit already reflects executed prices but excludes the separately listed commission and financing charges."
        />

        <Paragraph>
          For further information about
          trading platform features, see our{" "}
          <InternalLink href={LINKS.platforms}>
            MetaTrader 4 vs MetaTrader 5 comparison
          </InternalLink>.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 8
          LEVERAGE AND COMMISSIONS
      ===================================================== */}

      <ArticleSection
        id="leverage-commissions"
        title="Does Leverage Affect Trading Commissions?"
      >

        <Paragraph>
          Trading commissions are generally
          based on transaction volume or
          notional exposure rather than
          the margin deposited to open
          a leveraged position.
        </Paragraph>

        <Paragraph>
          In the following hypothetical
          example, changing leverage alters
          the required margin but does not
          change the commission because
          the position size remains constant.
        </Paragraph>

        <LeverageCommissionTable />

        <Paragraph>
          However, using additional leverage
          to increase position size can
          increase transaction commissions
          as well as potential losses.
          Higher leverage does not make
          a transaction inherently cheaper
          or less risky.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 9
          COMPARING TRADING COSTS
      ===================================================== */}

      <ArticleSection
        id="trading-costs"
        title="How to Compare Trading Costs Correctly"
      >

        <Paragraph>
          A meaningful comparison requires
          evaluating the complete fee structure
          rather than relying exclusively on
          an advertised commission rate.
        </Paragraph>

        <CostReviewChecklist />

        <SubHeading>
          Why Account Currency Matters
        </SubHeading>

        <Paragraph>
          International traders should pay
          particular attention to the currency
          used to quote and deduct commissions.
          A broker may advertise fees in US
          dollars while the trading account
          or payment method uses another currency.
        </Paragraph>

        <Paragraph>
          For traders funding accounts in
          Malaysian ringgit, Indonesian rupiah
          or Thai baht, applicable conversion
          charges may affect the overall
          cost of funding or withdrawing
          from a foreign-currency trading account.
          These charges are separate from
          trading commissions.
        </Paragraph>

        <Paragraph>
          Broker Alarab provides dedicated
          resources to{" "}
          <InternalLink href={LINKS.compareAccounts}>
            compare trading accounts
          </InternalLink>{" "}
          and review{" "}
          <InternalLink href={LINKS.lowestSpread}>
            low-spread forex brokers
          </InternalLink>.
          It is equally important to understand{" "}
          <InternalLink href={LINKS.licenses}>
            broker licences and regulatory oversight
          </InternalLink>{" "}
          when evaluating trading conditions.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 10
          FREQUENTLY ASKED QUESTIONS
      ===================================================== */}

      <ArticleSection
        id="faq"
        title="Trading Commissions: Frequently Asked Questions"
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

      {/* =====================================================
          SECTION 11
          CONCLUSION AND SOURCES
      ===================================================== */}

      <ArticleSection
        id="conclusion"
        title="Conclusion"
      >

        <Paragraph>
          Understanding trading commissions
          helps traders evaluate transaction
          costs more accurately. The key
          distinction is whether the advertised
          charge applies to one execution,
          a complete round turn or the
          underlying transaction value.
        </Paragraph>

        <Paragraph>
          Minimum fees, account currency,
          deduction timing and execution
          volume can all influence the actual
          amount charged. Reviewing your
          trading statement provides an
          additional way to confirm how
          the pricing structure operates.
        </Paragraph>

        <Paragraph>
          Ultimately, commission rates should
          be considered alongside spreads,
          execution conditions, regulatory
          protections and the financial risks
          associated with the trading product.
        </Paragraph>

        <SubHeading>
          Editorial Methodology and Sources
        </SubHeading>

        <Paragraph>
          This guide uses published brokerage
          account specifications, commission
          schedules and official MetaTrader
          documentation. Hypothetical calculation
          examples are distinguished from
          published broker pricing.
        </Paragraph>

        <ArticleSources />

        <Note title="Important Note">
          This article is provided for
          educational and informational purposes
          and does not constitute investment
          advice or a recommendation to trade.
          Trading commissions may vary by
          instrument, account, platform and
          regulated entity. Leveraged forex
          and CFD trading involves substantial
          financial risk and may result in
          capital losses.
        </Note>

      </ArticleSection>

    </ArticleLayout>
  );
}