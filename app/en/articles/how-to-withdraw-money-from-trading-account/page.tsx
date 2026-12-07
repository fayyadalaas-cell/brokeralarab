import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  ExternalLink,
  Wallet,
  CreditCard,
  Landmark,
  Smartphone,
  Clock3,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  CircleDollarSign,
  Calculator,
  FileText,
  Headphones,
  Search,
  AlertTriangle,
  ArrowLeftRight,
} from "lucide-react";

import ArticleLayout from "@/app/components/editorial/ArticleLayout";

import {
  ArticleSection,
  SubHeading,
  Paragraph,
  Strong,
  ArticleList,
  Note,
  FAQItem,
} from "@/app/components/editorial/ArticleComponents";

import {
  createArticleMetadata,
  ArticleStructuredData,
  type ArticleSEOConfig,
} from "@/app/components/editorial/ArticleSEO";

export const dynamic = "force-dynamic";

/* =========================================================
   BROKER ALARAB
   ENGLISH ARTICLE — TRADING ACCOUNT WITHDRAWALS
========================================================= */

const SLUG =
  "how-to-withdraw-money-from-trading-account";

const HERO_IMAGE =
  "/articles/how-to-withdraw-money-from-trading-account.webp";

const CATEGORY = "Trading Guides";

const CATEGORY_HREF = "/en/learn-trading";

const ARTICLE = {
  title:
    "How to Withdraw Money from a Trading Account",

  seoTitle:
    "How to Withdraw Money from a Trading Account – Forex Guide",

  titleMain:
    "How to Withdraw Money",

  titleHighlight:
    "from a Trading Account",

  description:
    "Learn how to withdraw money and profits from a forex trading account, compare withdrawal methods, understand processing times and fees, and resolve rejected or delayed withdrawal requests.",

  subcategory:
    "Trading Guides",

  articleType:
    "Forex Deposit and Withdrawal Guide",

  breadcrumb:
    "Trading Account Withdrawals",

  author:
    "Broker Alarab Editorial Team",

  published:
    "2026-12-06",

  modified:
    "2026-12-06",

  heroAlt:
    "Withdrawing money and trading profits from a forex broker account using bank transfers, payment cards and electronic wallets",

  heroCaption:
    "Trading account withdrawal procedures depend on the broker, payment method, account conditions and country of residence.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers:
    "/en/brokers",

  compare:
    "/en/compare",

  compareAccounts:
    "/en/compare-accounts",

  licenses:
    "/en/licenses",

  licenseSearch:
    "/en/licenses#license-search",

  verifyLicense:
    "/en/articles/how-to-verify-forex-broker-license",

  chooseBroker:
    "/en/articles/how-to-choose-forex-broker",

  learnTrading:
    "/en/learn-trading",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const sources = [
  {
    title:
      "Exness – General Withdrawal Rules",

    url:
      "https://get.exness.help/hc/en-us/articles/19602193444124-General-withdrawal-rules",
  },
  {
    title:
      "Exness – How to Withdraw from a Trading Account",

    url:
      "https://get.exness.help/hc/en-us/articles/16380545437724-How-to-withdraw-from-a-trading-account",
  },
  {
    title:
      "Pepperstone – Trading Account Withdrawals",

    url:
      "https://pepperstone.com/en/trading/withdrawals",
  },
  {
    title:
      "CFTC – Forex Trading Risk and Fraud Awareness",

    url:
      "https://www.cftc.gov/PressRoom/PressReleases/8566-22",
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
    "Trading Account Withdrawals",
    "Forex Withdrawals",
    "Trading Profits",
    "Forex Brokers",
    "Payment Methods",
    "Withdrawal Problems",
  ],

  keywords: [
    "how to withdraw money from a trading account",
    "how to withdraw money from forex trading",
    "how to withdraw forex profits",
    "forex broker withdrawals",
    "forex withdrawal methods",
    "trading account withdrawal fees",
    "forex withdrawal processing time",
    "how long does a forex withdrawal take",
    "forex withdrawal rejected",
    "forex broker not processing withdrawal",
    "forex broker refusing withdrawal",
    "how to withdraw money from MT4",
    "how to withdraw money from MT5",
    "MetaTrader withdrawal",
    "withdraw money with open trades",
    "free margin and withdrawals",
    "forex withdrawal to bank account",
    "forex broker withdrawal problems",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Trading Account Withdrawals",
    },
    {
      "@type": "Thing",
      name: "Forex Brokers",
    },
    {
      "@type": "Thing",
      name: "Payment Methods",
    },
    {
      "@type": "Thing",
      name: "Trading Account Free Margin",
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
    id: "withdrawal-steps",
    label: "How to Withdraw Money from a Trading Account",
  },
  {
    id: "withdrawal-methods",
    label: "Forex Withdrawal Methods",
  },
  {
    id: "withdrawal-time-fees",
    label: "Withdrawal Processing Times and Fees",
  },
  {
    id: "withdrawal-amount",
    label: "How Much Money Can You Withdraw?",
  },
  {
    id: "withdrawal-rejection",
    label: "Rejected or Delayed Withdrawals",
  },
  {
    id: "withdrawal-complaints",
    label: "What to Do If a Broker Refuses a Withdrawal",
  },
  {
    id: "choosing-broker",
    label: "Comparing Broker Withdrawal Conditions",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
  {
    id: "sources",
    label: "Sources",
  },
];

/* =========================================================
   SUPABASE — FEATURED BROKERS
========================================================= */

const FIRST_BROKER_GROUP = [
  "exness",
  "oneroyal",
  "xs",
];

const SECOND_BROKER_GROUP = [
  "ic-markets",
  "pepperstone",
  "equiti",
];

const ALL_BROKER_SLUGS = [
  ...FIRST_BROKER_GROUP,
  ...SECOND_BROKER_GROUP,
];

type Broker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | null;
  real_account_url: string | null;
};

async function getBrokers(): Promise<Broker[]> {

  try {

    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(
        "slug,name,name_en,logo,rating,real_account_url"
      )
      .in("slug", ALL_BROKER_SLUGS)
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {

      console.error(
        "[Trading Withdrawals EN Article] Brokers:",
        error.message
      );

      return [];
    }

    return (data ?? []) as Broker[];

  } catch (error) {

    console.error(
      "[Trading Withdrawals EN Article] Request failed:",
      error
    );

    return [];

  }
}

function selectBrokers(
  brokers: Broker[],
  slugs: string[]
): Broker[] {

  return slugs
    .map((slug) =>
      brokers.find(
        (broker) => broker.slug === slug
      )
    )
    .filter(
      (broker): broker is Broker =>
        Boolean(broker)
    );
}

/* =========================================================
   DATA HELPERS
========================================================= */

function safeExternalUrl(
  value?: string | null
): string | null {

  if (!value) return null;

  try {

    const url = new URL(value);

    return url.protocol === "https:" ||
      url.protocol === "http:"
      ? url.toString()
      : null;

  } catch {

    return null;

  }
}

function formatUSD(
  value: number
): string {

  return new Intl.NumberFormat(
    "en-US",
    {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
      minimumFractionDigits: 0,
    }
  ).format(value);
}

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
      className="font-bold text-[#176ac8] transition hover:text-[#1058a9] hover:underline"
    >

      {children}

    </Link>

  );
}

/* =========================================================
   WITHDRAWAL STEPS
========================================================= */

const withdrawalSteps = [
  {
    title: "Log In to Your Broker Account",

    description:
      "Access your client area through the broker's official website or mobile application. Avoid login links received from unknown sources.",

    icon: Smartphone,
  },
  {
    title: "Select Your Trading Account",

    description:
      "Navigate to the withdrawal section and select the trading account or wallet from which you wish to withdraw funds.",

    icon: Wallet,
  },
  {
    title: "Choose a Withdrawal Method",

    description:
      "Select an eligible payment method and check whether deposited funds must be returned to the original funding source.",

    icon: CreditCard,
  },
  {
    title: "Enter the Withdrawal Amount",

    description:
      "Enter the amount and review your withdrawable balance, transaction limits, applicable fees and currency conversion costs.",

    icon: CircleDollarSign,
  },
  {
    title: "Confirm the Withdrawal Request",

    description:
      "Review the transaction details, complete any required security verification and retain the withdrawal reference number.",

    icon: ShieldCheck,
  },
  {
    title: "Track and Receive Your Funds",

    description:
      "Monitor the withdrawal status in your transaction history and confirm that the funds reach your bank account or selected payment method.",

    icon: CheckCircle2,
  },
];

function WithdrawalSteps() {

  return (

    <div
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#edf4fc] p-4 sm:p-5">

        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">

          <Wallet size={24} />

        </span>

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[16px] font-black leading-7 text-[#102747] sm:text-[21px]">

            How to Withdraw Funds in 6 Steps

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">

            From accessing your broker account to receiving your funds

          </p>

        </div>

      </div>

      <div className="divide-y divide-[#e5edf5]">

        {withdrawalSteps.map((step, index) => {

          const Icon = step.icon;

          return (

            <div
              key={step.title}
              className="flex items-start gap-3 p-4 odd:bg-white even:bg-[#f8fafc] sm:gap-4 sm:p-5"
            >

              <span
                dir="ltr"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#176ac8] text-[13px] font-black text-white sm:h-10 sm:w-10"
              >

                {String(index + 1).padStart(2, "0")}

              </span>

              <div className="min-w-0 flex-1">

                <h3 className="!m-0 text-[14px] font-black leading-7 text-[#102747] sm:text-[16px]">

                  {step.title}

                </h3>

                <p className="!mb-0 mt-1 text-[11px] leading-7 text-slate-600 sm:text-[13px]">

                  {step.description}

                </p>

              </div>

              <Icon
                size={23}
                className="mt-1 hidden shrink-0 text-[#176ac8] sm:block"
              />

            </div>

          );

        })}

      </div>

    </div>

  );
}

/* =========================================================
   PAYMENT METHODS
========================================================= */

const paymentMethods = [
  {
    title: "Bank Transfer",

    subtitle: "Local and International Transfers",

    description:
      "Withdraw funds to a bank account registered in the trading account holder's name. Bank charges and intermediary bank fees may apply.",

    condition:
      "Bank details must be accurate and match the verified account holder.",

    icon: Landmark,
  },
  {
    title: "Debit and Credit Cards",

    subtitle: "Visa and Mastercard",

    description:
      "Brokers may return deposited funds to the original payment card, while trading profits may be subject to separate withdrawal arrangements.",

    condition:
      "Availability depends on the broker, card network and issuing bank.",

    icon: CreditCard,
  },
  {
    title: "Electronic Wallets",

    subtitle: "E-Wallet Payments",

    description:
      "Some forex brokers support withdrawals to eligible electronic wallets, depending on the client's jurisdiction and the broker's legal entity.",

    condition:
      "The wallet must be eligible and registered in the client's name.",

    icon: Wallet,
  },
  {
    title: "Local Payment Methods",

    subtitle: "Regional Payment Solutions",

    description:
      "Some brokers provide domestic payment services and local bank transfer solutions designed for particular countries or regions.",

    condition:
      "A method available for deposits may not support withdrawals.",

    icon: Smartphone,
  },
];

function PaymentMethods() {

  return (

    <div
      dir="ltr"
      className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2"
    >

      {paymentMethods.map((item) => {

        const Icon = item.icon;

        return (

          <div
            key={item.title}
            className="flex min-w-0 flex-col rounded-[14px] border border-[#dce6ef] bg-white p-4 sm:p-5"
          >

            <div className="flex items-center gap-3">

              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] text-[#176ac8]">

                <Icon size={25} />

              </span>

              <div className="min-w-0 flex-1">

                <h3 className="!m-0 text-[15px] font-black leading-7 text-[#102747] sm:text-[18px]">

                  {item.title}

                </h3>

                <div className="mt-0.5 text-[10px] font-medium text-slate-500 sm:text-[11px]">

                  {item.subtitle}

                </div>

              </div>

            </div>

            <p className="!mb-0 mt-3 text-[12px] leading-7 text-slate-600 sm:text-[13px]">

              {item.description}

            </p>

            <div className="mt-auto pt-4">

              <div className="flex items-start gap-2 rounded-lg bg-[#f5f8fc] p-3">

                <CheckCircle2
                  size={17}
                  className="mt-1 shrink-0 text-[#176ac8]"
                />

                <span className="text-[10px] font-medium leading-6 text-slate-600 sm:text-[11px]">

                  {item.condition}

                </span>

              </div>

            </div>

          </div>

        );

      })}

    </div>

  );
}

/* =========================================================
   RESPONSIVE DATA TABLE
========================================================= */

function DataTable({
  headers,
  rows,
  caption,
}: {
  headers: string[];
  rows: ReactNode[][];
  caption?: string;
}) {

  return (

    <figure className="!my-6 mx-auto w-full min-w-0">

      <div className="overflow-hidden rounded-[14px] border border-slate-200 bg-white">

        <table
          dir="ltr"
          className="!m-0 !w-full !min-w-0 table-fixed border-collapse text-[11px] sm:text-[13px]"
        >

          <thead>

            <tr className="border-b border-slate-200 bg-[#edf4fc]">

              {headers.map((header, index) => (

                <th
                  key={index}
                  scope="col"
                  className={`break-words px-3 py-3 align-middle font-black leading-6 text-[#173c68] sm:px-5 sm:py-3.5 ${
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
                className="border-b border-slate-100 last:border-b-0 odd:bg-white even:bg-[#f5f8fb]"
              >

                {row.map((cell, cellIndex) => (

                  <td
                    key={cellIndex}
                    className={`break-words px-3 py-3 align-middle leading-7 sm:px-5 sm:py-4 ${
                      cellIndex === 0
                        ? "!text-left font-bold text-[#102747]"
                        : "!text-center font-medium text-slate-600"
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

      {caption && (

        <figcaption className="mt-2 !text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">

          {caption}

        </figcaption>

      )}

    </figure>

  );
}

/* =========================================================
   WITHDRAWAL PROCESSING STAGES
========================================================= */

function WithdrawalTimeline() {

  const stages = [
    {
      title: "Request Submitted",

      description: "Withdrawal request received",

      icon: FileText,
    },
    {
      title: "Verification",

      description: "Transaction reviewed",

      icon: Search,
    },
    {
      title: "Payment Sent",

      description: "Funds released by broker",

      icon: ArrowLeftRight,
    },
    {
      title: "Funds Received",

      description: "Money reaches your account",

      icon: Wallet,
    },
  ];

  return (

    <figure
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#edf4fc] p-4">

        <Clock3
          size={24}
          className="shrink-0 text-[#176ac8]"
        />

        <h3 className="!m-0 text-[16px] font-black text-[#102747] sm:text-[19px]">

          Withdrawal Processing Stages

        </h3>

      </div>

      <div className="grid grid-cols-2 gap-3 bg-[#f5f8fc] p-3 sm:grid-cols-4 sm:p-5">

        {stages.map((stage, index) => {

          const Icon = stage.icon;

          return (

            <div
              key={stage.title}
              className="relative min-w-0 rounded-xl border border-[#dce6ef] bg-white p-3 text-center sm:p-4"
            >

              <span
                dir="ltr"
                className="absolute left-2 top-2 text-[10px] font-black text-slate-400"
              >

                0{index + 1}

              </span>

              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#176ac8]">

                <Icon size={23} />

              </div>

              <div className="mt-3 text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">

                {stage.title}

              </div>

              <div className="mt-1 text-[10px] leading-6 text-slate-500 sm:text-[11px]">

                {stage.description}

              </div>

            </div>

          );

        })}

      </div>

      <figcaption className="border-t border-[#dce6ef] bg-white px-4 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        A completed withdrawal request does not necessarily
        mean the funds have already reached your bank
        account or payment provider.

      </figcaption>

    </figure>

  );
}

/* =========================================================
   WITHDRAWAL AMOUNT AND FREE MARGIN
========================================================= */

function AvailableWithdrawalExample() {

  const balance = 1000;

  const floatingProfitLoss = -100;

  const equity =
    balance + floatingProfitLoss;

  const usedMargin = 200;

  const freeMargin =
    equity - usedMargin;

  const metrics = [
    {
      label: "Account Balance",

      subtitle: "Balance",

      value: formatUSD(balance),

      color: "text-[#102747]",
    },
    {
      label: "Floating Loss",

      subtitle: "Unrealised P/L",

      value: formatUSD(floatingProfitLoss),

      color: "text-red-600",
    },
    {
      label: "Account Equity",

      subtitle: "Equity",

      value: formatUSD(equity),

      color: "text-[#102747]",
    },
    {
      label: "Used Margin",

      subtitle: "Required Margin",

      value: formatUSD(usedMargin),

      color: "text-[#102747]",
    },
  ];

  return (

    <figure
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 bg-[#102747] p-4 sm:p-5">

        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-200">

          <Calculator size={24} />

        </span>

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[16px] font-black leading-7 !text-white sm:text-[21px]">

            Trading Account Withdrawal Example

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 !text-slate-300 sm:text-[12px]">

            Illustrative margin calculation with open positions

          </p>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-3 bg-[#f5f8fc] p-3 sm:grid-cols-4 sm:p-5">

        {metrics.map((item) => (

          <div
            key={item.label}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-3 text-center sm:p-4"
          >

            <div className="text-[11px] font-bold leading-6 text-slate-600 sm:text-[12px]">

              {item.label}

            </div>

            <div className="text-[9px] font-medium text-slate-400 sm:text-[10px]">

              {item.subtitle}

            </div>

            <div
              dir="ltr"
              className={`mt-3 text-[24px] font-black tabular-nums sm:text-[30px] ${item.color}`}
            >

              {item.value}

            </div>

          </div>

        ))}

      </div>

      <div className="border-t border-[#dce6ef] p-4 sm:p-5">

        <div className="rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center">

          <div className="text-[12px] font-bold text-slate-600">

            Illustrative Free Margin

          </div>

          <div
            dir="ltr"
            className="mt-2 text-[38px] font-black leading-none text-[#176ac8] sm:text-[48px]"
          >

            {formatUSD(freeMargin)}

          </div>

          <div
            dir="ltr"
            className="mt-3 text-[12px] font-bold text-[#102747] sm:text-[15px]"
          >

            {formatUSD(equity)} - {formatUSD(usedMargin)} = {formatUSD(freeMargin)}

          </div>

        </div>

        <div
          dir="ltr"
          className="mt-4 flex h-4 overflow-hidden rounded-full bg-slate-200"
        >

          <div
            style={{
              width: `${(usedMargin / equity) * 100}%`,
            }}
            className="bg-amber-400"
          />

          <div
            style={{
              width: `${(freeMargin / equity) * 100}%`,
            }}
            className="bg-[#176ac8]"
          />

        </div>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">

          <div className="flex items-center gap-2">

            <span className="h-3 w-3 rounded-sm bg-[#176ac8]" />

            <span className="text-[11px] font-bold text-slate-600">

              Free Margin

            </span>

          </div>

          <div className="flex items-center gap-2">

            <span className="h-3 w-3 rounded-sm bg-amber-400" />

            <span className="text-[11px] font-bold text-slate-600">

              Used Margin

            </span>

          </div>

        </div>

      </div>

      <div className="flex items-start gap-2.5 border-t border-amber-200 bg-amber-50 px-4 py-3">

        <AlertCircle
          size={19}
          className="mt-1 shrink-0 text-amber-600"
        />

        <p className="!m-0 text-[11px] leading-7 text-amber-800 sm:text-[12px]">

          Free margin is not necessarily equal to your
          withdrawable balance. Additional broker restrictions
          may apply. Withdrawing funds while positions remain
          open can increase the risk of a margin call or
          automatic position closure.

          This example is illustrative and does not recommend
          withdrawing the entire available free margin.

        </p>

      </div>

    </figure>

  );
}

/* =========================================================
   WITHDRAWAL PROBLEMS
========================================================= */

const withdrawalProblems = [
  {
    reason: "Incomplete Identity Verification",

    solution:
      "Complete the required verification procedures through the broker's official channels.",
  },
  {
    reason: "Insufficient Withdrawable Funds",

    solution:
      "Review your available balance, free margin and the impact of open positions.",
  },
  {
    reason: "Payment Account Name Mismatch",

    solution:
      "Use an eligible payment method registered in the verified trading account holder's name.",
  },
  {
    reason: "Ineligible Withdrawal Method",

    solution:
      "Check the original funding method requirements and available profit withdrawal options.",
  },
  {
    reason: "Withdrawal Limits",

    solution:
      "Review the minimum and maximum transaction limits for the selected payment method.",
  },
  {
    reason: "Bonus or Promotional Restrictions",

    solution:
      "Review the promotion terms and the effect of withdrawals on bonus credit and account equity.",
  },
  {
    reason: "Bank or Payment Provider Delays",

    solution:
      "Request the payment reference and follow up with the broker and payment provider.",
  },
];

function WithdrawalProblemsTable() {

  return (

    <DataTable
      headers={[
        "Reason for Rejection or Delay",
        "What You Can Do",
      ]}
      rows={withdrawalProblems.map((item) => [
        item.reason,
        item.solution,
      ])}
      caption="Withdrawal restrictions and procedures depend on the broker, legal entity, account conditions and payment method."
    />

  );
}

/* =========================================================
   WITHDRAWAL COMPLAINTS
========================================================= */

const complaintSteps = [
  {
    title: "Document the Withdrawal Request",

    description:
      "Keep the transaction reference, withdrawal amount, request date, deposit receipts and all relevant communications with the broker.",

    icon: FileText,
  },
  {
    title: "Contact Customer Support",

    description:
      "Request a written explanation of the rejection or delay and ask for the expected resolution timeframe.",

    icon: Headphones,
  },
  {
    title: "Submit a Formal Complaint",

    description:
      "If the issue remains unresolved, follow the broker's official complaint procedure described in your client agreement.",

    icon: AlertCircle,
  },
  {
    title: "Contact the Relevant Regulator",

    description:
      "Identify the legal entity responsible for your trading account and review the applicable regulatory complaint or dispute resolution process.",

    icon: Landmark,
  },
];

function ComplaintSteps() {

  return (

    <div
      dir="ltr"
      className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2"
    >

      {complaintSteps.map((item, index) => {

        const Icon = item.icon;

        return (

          <div
            key={item.title}
            className="rounded-[14px] border border-[#dce6ef] bg-[#f5f8fc] p-4 sm:p-5"
          >

            <div className="flex items-center gap-3">

              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">

                <Icon size={23} />

              </span>

              <h3 className="!m-0 min-w-0 flex-1 text-[14px] font-black leading-7 text-[#102747] sm:text-[16px]">

                {item.title}

              </h3>

              <span
                dir="ltr"
                className="text-[12px] font-black text-slate-400"
              >

                0{index + 1}

              </span>

            </div>

            <p className="!mb-0 mt-3 text-[11px] leading-7 text-slate-600 sm:text-[13px]">

              {item.description}

            </p>

          </div>

        );

      })}

    </div>

  );
}

/* =========================================================
   FRAUD WARNING
========================================================= */

function FraudWarning() {

  const warningSigns = [
    "Requests to make another deposit to unlock your existing funds.",
    "Unverified tax or administrative fee demands payable to personal bank accounts or unknown wallets.",
    "Repeated withdrawal refusals without a written explanation or formal complaint procedure.",
    "Requests for passwords, security verification codes or remote access to your device.",
  ];

  return (

    <aside
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[15px] border border-red-200 bg-red-50"
    >

      <div className="flex items-center gap-3 border-b border-red-200 p-4 sm:p-5">

        <AlertTriangle
          size={25}
          className="shrink-0 text-red-600"
        />

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[16px] font-black leading-7 text-red-900 sm:text-[19px]">

            Watch Out for Forex Withdrawal Scams

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 text-red-700">

            These demands and behaviours may indicate fraudulent activity.

          </p>

        </div>

      </div>

      <div className="divide-y divide-red-100 px-4 sm:px-5">

        {warningSigns.map((item) => (

          <div
            key={item}
            className="flex items-start gap-2.5 py-3"
          >

            <AlertCircle
              size={17}
              className="mt-1 shrink-0 text-red-600"
            />

            <span className="text-[12px] leading-7 text-red-900 sm:text-[13px]">

              {item}

            </span>

          </div>

        ))}

      </div>

      <div className="border-t border-red-200 bg-white/60 px-4 py-3 sm:px-5">

        <p className="!m-0 text-[11px] font-medium leading-7 text-red-800 sm:text-[12px]">

          Do not send additional money solely because
          someone promises to release your existing funds.

          Verify the broker's identity and regulatory
          status independently. If you suspect fraud,
          contact your bank or payment provider promptly.

          Be cautious of recovery services that promise
          to retrieve lost funds in exchange for upfront fees.

        </p>

      </div>

    </aside>

  );
}

/* =========================================================
   LICENSE VERIFICATION CARD
========================================================= */

function LicenseVerificationCard() {

  return (

    <aside
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-[#f5f8fc]"
    >

      <div className="flex items-center gap-3 p-4 sm:p-5">

        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8] sm:h-14 sm:w-14">

          <ShieldCheck size={28} />

        </span>

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[16px] font-black leading-7 text-[#102747] sm:text-[21px]">

            Verify Your Forex Broker's Licence

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-7 text-slate-600 sm:text-[13px]">

            Identify the broker's legal entity, regulator
            and licence number before depositing funds
            or escalating a withdrawal complaint.

          </p>

        </div>

      </div>

      <div className="grid grid-cols-1 gap-2 px-4 pb-4 sm:grid-cols-2 sm:px-5 sm:pb-5">

        <Link
          href={LINKS.verifyLicense}
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-3 text-center text-[12px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50"
        >

          How to Verify a Broker's Licence

          <ArrowRight size={16} />

        </Link>

        <Link
          href={LINKS.licenseSearch}
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-3 text-center text-[12px] font-black !text-white !no-underline hover:bg-[#1058a9]"
        >

          Search Broker Licences

          <Search size={16} />

        </Link>

      </div>

    </aside>

  );
}

/* =========================================================
   BROKER SHOWCASE
   SHARED DESIGN FOR BOTH BROKER GROUPS
========================================================= */

function BrokerShowcase({
  brokers,
  title,
  description,
}: {
  brokers: Broker[];
  title: string;
  description: string;
}) {

  if (!brokers.length) {

    return null;

  }

  return (

    <aside
      dir="ltr"
      className="!my-7 overflow-hidden rounded-[17px] border border-[#d9e5f3] bg-[#f5f8fc]"
    >

      <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#edf4fc] p-4 sm:p-5">

        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">

          <ArrowLeftRight size={24} />

        </span>

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[16px] font-black leading-7 text-[#102747] sm:text-[21px]">

            {title}

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

            {description}

          </p>

        </div>

      </div>

      <div
        className={`grid grid-cols-1 items-stretch gap-3 p-3 sm:p-4 ${
          brokers.length === 3
            ? "lg:grid-cols-3"
            : brokers.length === 2
              ? "sm:grid-cols-2"
              : "grid-cols-1"
        }`}
      >

        {brokers.map((broker) => {

          const name =
            broker.name_en ||
            broker.name ||
            broker.slug;

          const reviewUrl =
            `/en/brokers/${broker.slug}`;

          const accountUrl =
            safeExternalUrl(
              broker.real_account_url
            );

          const rating =
            Number(broker.rating);

          const ratingText =
            broker.rating != null &&
            Number.isFinite(rating)
              ? rating.toFixed(2)
              : "—";

          return (

            <div
              key={broker.slug}
              className="flex min-w-0 flex-col rounded-[14px] border border-slate-200 bg-white p-3 shadow-sm sm:p-4"
            >

              <div className="flex items-center gap-3 lg:flex-col lg:items-stretch">

                <Link
                  href={reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Read the ${name} broker review in a new tab`}
                  className="group flex h-[80px] min-w-0 flex-1 items-center justify-center overflow-hidden lg:h-[100px] lg:w-full lg:flex-none"
                >

                  {broker.logo ? (

                    <img
                      src={broker.logo}
                      alt={`${name} broker logo`}
                      loading="lazy"
                      className="!m-0 !block !h-[60px] !w-[155px] !max-w-full !rounded-none object-contain scale-[1.6] transition-transform duration-200 group-hover:scale-[1.7] lg:!h-[75px] lg:!w-[175px]"
                    />

                  ) : (

                    <span
                      dir="ltr"
                      className="text-center text-[18px] font-black text-[#102747]"
                    >

                      {name}

                    </span>

                  )}

                </Link>

                <div className="flex min-h-[65px] w-[86px] shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] p-2 text-center lg:w-full">

                  <div
                    dir="ltr"
                    className="flex items-center justify-center gap-1 text-[24px] font-black leading-none text-[#176ac8]"
                  >

                    {ratingText}

                    <span className="text-[15px] text-amber-500">

                      ★

                    </span>

                  </div>

                  <div className="mt-2 text-[10px] font-bold leading-5 text-slate-500">

                    Broker Alarab Rating

                  </div>

                </div>

              </div>

              <Link
                href={reviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="mt-3 block text-center text-[16px] font-black text-[#102747] !no-underline hover:text-[#176ac8]"
              >

                {name}

              </Link>

              <div className="mt-2 text-center text-[11px] leading-6 text-slate-500">

                Review fees, accounts and payment methods

              </div>

              <div
                className={`mt-auto grid gap-2 pt-4 ${
                  accountUrl
                    ? "grid-cols-2"
                    : "grid-cols-1"
                }`}
              >

                <Link
                  href={reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-center rounded-lg border border-blue-200 bg-white px-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50"
                >

                  Read Review

                </Link>

                {accountUrl && (

                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
                  >

                    Open Account

                    <ArrowRight size={14} />

                  </a>

                )}

              </div>

            </div>

          );

        })}

      </div>

      <div className="grid grid-cols-1 gap-2 px-3 pb-3 sm:grid-cols-2 sm:px-4 sm:pb-4">

        <Link
          href={LINKS.compare}
          className="flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-3 text-center text-[12px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50"
        >

          Compare Forex Brokers

          <ArrowRight size={15} />

        </Link>

        <Link
          href={LINKS.compareAccounts}
          className="flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-3 text-center text-[12px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50"
        >

          Compare Trading Accounts

          <ArrowRight size={15} />

        </Link>

      </div>

      <div className="border-t border-[#dce6ef] px-4 py-3 text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        The displayed brokers are examples for comparison,
        not a ranking of the fastest withdrawal brokers.

        Account eligibility, payment methods, transaction
        fees and processing times vary by country of
        residence, account and legal entity.

        Broker Alarab may receive compensation through
        commercial referral links.

      </div>

    </aside>

  );
}

/* =========================================================
   BROKER SELECTION CHECKLIST
========================================================= */

const brokerChecklist = [
  {
    title: "Regulation and Legal Entity",

    description:
      "Verify the specific legal entity responsible for your account rather than relying solely on the broker's brand name.",

    icon: ShieldCheck,
  },
  {
    title: "Deposit and Withdrawal Methods",

    description:
      "Confirm which payment methods are available in your country and whether they support deposit refunds and profit withdrawals.",

    icon: CreditCard,
  },
  {
    title: "Withdrawal Processing Times",

    description:
      "Review the expected timeframe for each payment method and distinguish broker processing from the actual receipt of funds.",

    icon: Clock3,
  },
  {
    title: "Fees and Currency Conversion",

    description:
      "Check broker charges, bank fees, payment provider charges and currency conversion costs.",

    icon: CircleDollarSign,
  },
  {
    title: "Customer Support and Complaints",

    description:
      "Identify the available support channels and official procedures for resolving payment disputes.",

    icon: Headphones,
  },
  {
    title: "Account and Bonus Conditions",

    description:
      "Review any restrictions that may affect your withdrawable balance, account equity or promotional bonus credit.",

    icon: FileText,
  },
];

function BrokerSelectionChecklist() {

  return (

    <div
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#edf4fc] p-4 sm:p-5">

        <CheckCircle2
          size={24}
          className="shrink-0 text-[#176ac8]"
        />

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[16px] font-black text-[#102747] sm:text-[20px]">

            Forex Broker Withdrawal Checklist

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">

            Review these conditions before funding a trading account.

          </p>

        </div>

      </div>

      <div className="divide-y divide-slate-100 px-4 sm:px-5">

        {brokerChecklist.map((item) => {

          const Icon = item.icon;

          return (

            <label
              key={item.title}
              className="flex cursor-pointer items-start gap-3 py-4"
            >

              <input
                type="checkbox"
                className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#176ac8]"
                aria-label={item.title}
              />

              <div className="min-w-0 flex-1">

                <div className="text-[13px] font-black leading-6 text-[#102747] sm:text-[15px]">

                  {item.title}

                </div>

                <div className="mt-1 text-[11px] leading-7 text-slate-600 sm:text-[12px]">

                  {item.description}

                </div>

              </div>

              <Icon
                size={22}
                className="mt-1 hidden shrink-0 text-[#176ac8] sm:block"
              />

            </label>

          );

        })}

      </div>

    </div>

  );
}

/* =========================================================
   COMPACT OFFICIAL SOURCES
========================================================= */

function ArticleSources() {

  return (

    <div className="!my-4 rounded-xl border border-slate-200 bg-[#f8fafc] px-3 sm:px-4">

      {sources.map((source, index) => (

        <a
          key={source.url}
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`group flex items-center gap-2.5 py-3 !no-underline ${
            index !== sources.length - 1
              ? "border-b border-slate-200"
              : ""
          }`}
        >

          <span
            dir="ltr"
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#e7effb] text-[10px] font-black text-[#176ac8]"
          >

            {String(index + 1).padStart(2, "0")}

          </span>

          <span className="min-w-0 flex-1 text-[11px] font-bold leading-6 text-[#176ac8] group-hover:underline sm:text-[12px]">

            {source.title}

          </span>

          <ExternalLink
            size={14}
            className="shrink-0 text-slate-400"
          />

        </a>

      ))}

    </div>

  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "How do I withdraw money from my forex trading account?",

    answer:
      "Log in to your broker's client area, navigate to the withdrawal section, select your trading account and an eligible payment method, enter the amount and confirm the request. Monitor the transaction until the funds reach your selected payment account.",
  },
  {
    question:
      "How long does a forex withdrawal take?",

    answer:
      "Forex withdrawal times vary depending on the broker, payment method, verification requirements, banking hours and payment provider. A broker may complete its internal processing before the funds reach your bank account or electronic wallet.",
  },
  {
    question:
      "Can I withdraw forex trading profits at any time?",

    answer:
      "Withdrawal requests can generally be submitted when funds are eligible for withdrawal under the broker's account conditions. Open positions, margin requirements, promotional restrictions, payment limits and verification procedures may affect the withdrawable amount.",
  },
  {
    question:
      "How do I withdraw money from MT4 or MT5?",

    answer:
      "MetaTrader 4 and MetaTrader 5 are primarily trading platforms. Withdrawals are usually managed through your broker's official client portal or mobile application. Some brokers provide integrated payment functions that connect MetaTrader users to their payment services.",
  },
  {
    question:
      "Can I withdraw money while forex trades are open?",

    answer:
      "Some brokers permit withdrawals while positions remain open, subject to margin requirements and account restrictions. However, withdrawing funds reduces account equity and free margin, potentially increasing the risk of a margin call or automatic position closure.",
  },
  {
    question:
      "What should I do if my forex broker refuses a withdrawal?",

    answer:
      "Request a written explanation, retain transaction records and use the broker's formal complaint procedure. If the issue remains unresolved, identify the relevant legal entity and regulatory or dispute resolution authority. If fraud is suspected, contact your bank or payment provider promptly and do not send additional funds to unlock your balance.",
  },
  {
    question:
      "Do forex brokers charge withdrawal fees?",

    answer:
      "Withdrawal charges depend on the broker, payment method and country of residence. Even when a broker does not charge a withdrawal fee, banks and payment providers may apply their own charges or currency conversion costs.",
  },
];

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function TradingAccountWithdrawalPageEN() {

  const brokers =
    await getBrokers();

  const firstGroup =
    selectBrokers(
      brokers,
      FIRST_BROKER_GROUP
    );

  const secondGroup =
    selectBrokers(
      brokers,
      SECOND_BROKER_GROUP
    );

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
        <ArticleStructuredData
          config={ARTICLE_SEO}
        />
      }

      introduction={

        <>

          <Paragraph>

            Withdrawing money from a trading account
            is an essential part of managing a forex
            account.

            Whether you are withdrawing trading profits
            or returning unused deposited funds,
            understanding the broker's payment procedures
            can help you avoid unnecessary delays
            and unexpected charges.

          </Paragraph>

          <Paragraph>

            This{" "}

            <Strong>Broker Alarab</Strong>

            {" "}guide explains how to withdraw money
            from a forex trading account, the available
            payment methods, withdrawal fees and processing
            times, and what to do when a broker delays
            or rejects a withdrawal request.

          </Paragraph>

        </>

      }

    >

      {/* =====================================================
          WITHDRAWAL STEPS
      ====================================================== */}

      <ArticleSection
        id="withdrawal-steps"
        eyebrow="Forex Deposit and Withdrawal Guide"
        title="How to Withdraw Money from a Trading Account: Step by Step"
      >

        <Paragraph>

          Forex withdrawals are generally processed
          through the broker's client portal rather
          than directly through the trading terminal.

          Many brokers also provide mobile applications
          for managing trading accounts, deposits
          and withdrawals.

        </Paragraph>

        <WithdrawalSteps />

        <Note title="Can You Withdraw Money Directly from MetaTrader?">

          MetaTrader 4 and MetaTrader 5 are primarily
          designed for placing trades and managing
          trading positions.

          Withdrawals are usually handled through
          the broker's official website or application,
          although some brokers offer integrated
          payment services within the trading platform.

        </Note>

      </ArticleSection>

      {/* =====================================================
          PAYMENT METHODS
      ====================================================== */}

      <ArticleSection
        id="withdrawal-methods"
        eyebrow="Forex Broker Payment Methods"
        title="What Are the Available Forex Withdrawal Methods?"
      >

        <Paragraph>

          International forex brokers may offer several
          withdrawal methods, including bank transfers,
          debit and credit cards, electronic wallets
          and regional payment solutions.

          Availability depends on the client's country
          of residence, the broker's legal entity
          and the selected account.

          A payment method supported for deposits
          is not necessarily available for withdrawing
          trading profits.

        </Paragraph>

        <PaymentMethods />

        <SubHeading>

          Do You Have to Withdraw Using the Same Method as Your Deposit?

        </SubHeading>

        <Paragraph>

          Some forex brokers require deposited funds
          to be returned to the original payment source
          as part of their payment verification and
          anti-money laundering procedures.

          Trading profits, or amounts exceeding the
          original deposits, may be withdrawn using
          another eligible payment method, depending
          on the broker's withdrawal policy.

        </Paragraph>

        <Paragraph>

          Before depositing funds, check whether
          your preferred payment method supports both
          returning deposited capital and withdrawing
          realised trading profits.

        </Paragraph>

        <BrokerShowcase
          brokers={firstGroup}
          title="Explore Forex Broker Payment Conditions"
          description="Review broker accounts, payment methods, trading costs and withdrawal policies before funding an account."
        />

      </ArticleSection>

      {/* =====================================================
          WITHDRAWAL TIME AND FEES
      ====================================================== */}

      <ArticleSection
        id="withdrawal-time-fees"
        eyebrow="Withdrawal Processing and Transaction Costs"
        title="How Long Does It Take to Withdraw Money from Forex?"
      >

        <Paragraph>

          Forex withdrawal processing times vary
          depending on the broker, payment method
          and any additional verification requirements.

          Some requests may be processed electronically
          within a short period, while others require
          manual review or additional banking days
          before the funds reach the recipient.

        </Paragraph>

        <WithdrawalTimeline />

        <DataTable
          headers={[
            "Withdrawal Method",
            "Factors Affecting Processing Time",
          ]}
          rows={[
            [
              "Bank Transfer",
              "Banking days, intermediary banks and international transfer procedures.",
            ],
            [
              "Debit and Credit Cards",
              "Broker processing, card network requirements and the issuing bank.",
            ],
            [
              "Electronic Wallets",
              "Service availability, transaction verification and payment provider policies.",
            ],
            [
              "Local Payment Methods",
              "Domestic payment network rules, banking hours and broker procedures.",
            ],
          ]}
          caption="There is no universal withdrawal timeframe. Check the estimated processing time displayed by your broker before submitting a request."
        />

        <SubHeading>

          Are There Fees for Withdrawing Forex Profits?

        </SubHeading>

        <Paragraph>

          Some brokers do not impose their own
          withdrawal fees, but this does not necessarily
          mean the entire transaction is free.

          Banks, intermediary institutions and payment
          providers may apply separate charges.

          Currency conversion costs may also apply
          when your trading account currency differs
          from the currency of the receiving account.

        </Paragraph>

        <ArticleList
          items={[
            "Withdrawal fees charged directly by the forex broker, if applicable.",
            "Bank transfer and intermediary bank charges.",
            "Electronic wallet or payment provider fees.",
            "Currency conversion charges and exchange rate differences.",
          ]}
        />

      </ArticleSection>

      {/* =====================================================
          AVAILABLE WITHDRAWAL AMOUNT
      ====================================================== */}

      <ArticleSection
        id="withdrawal-amount"
        eyebrow="Account Balance, Equity and Free Margin"
        title="How Much Money Can You Withdraw from a Trading Account?"
      >

        <Paragraph>

          Your trading account balance is not always
          equal to the amount available for withdrawal.

          Open positions, unrealised profits or losses,
          used margin, promotional credit and account
          restrictions can affect the amount a broker
          permits you to withdraw.

        </Paragraph>

        <Paragraph>

          Free margin represents the difference between
          account equity and the margin currently
          required to maintain open positions.

          Some brokers use free margin as one of the
          factors when determining the permitted
          withdrawal amount.

          Consider the following example, based on
          a trading account with a $1,000 balance
          and open positions.

        </Paragraph>

        <AvailableWithdrawalExample />

        <Note title="Withdrawing Funds While Trades Are Open">

          Withdrawing money from a trading account
          with open positions reduces account equity
          and available free margin.

          This may increase the likelihood of a
          margin call or automatic position closure.

          Always check your broker's withdrawable
          balance and the potential impact on open
          positions before confirming a withdrawal.

        </Note>

      </ArticleSection>

      {/* =====================================================
          WITHDRAWAL REJECTION
      ====================================================== */}

      <ArticleSection
        id="withdrawal-rejection"
        eyebrow="Forex Withdrawal Problems"
        title="Why Is My Forex Withdrawal Rejected or Delayed?"
      >

        <Paragraph>

          A withdrawal request may be rejected or
          delayed because of incomplete identity
          verification, payment method restrictions,
          insufficient withdrawable funds or incorrect
          transaction details.

          A rejected transaction does not automatically
          indicate fraud, but traders should obtain
          a clear explanation and understand what
          is required to resolve the issue.

        </Paragraph>

        <WithdrawalProblemsTable />

        <SubHeading>

          Pending, Rejected and Completed Withdrawal Statuses

        </SubHeading>

        <DataTable
          headers={[
            "Withdrawal Status",
            "What It Means",
          ]}
          rows={[
            [
              <span
                key="pending"
                className="font-black text-amber-600"
              >
                Pending
              </span>,
              "The broker or payment provider has not yet completed processing the request.",
            ],
            [
              <span
                key="rejected"
                className="font-black text-red-600"
              >
                Rejected
              </span>,
              "The transaction was not processed. Review the stated reason or contact customer support.",
            ],
            [
              <span
                key="completed"
                className="font-black text-emerald-600"
              >
                Completed
              </span>,
              "The broker has completed its processing, but the payment may still be in transit.",
            ],
          ]}
          caption="Withdrawal status labels and their exact meanings may vary between forex brokers."
        />

      </ArticleSection>

      {/* =====================================================
          WITHDRAWAL COMPLAINTS AND FRAUD
      ====================================================== */}

      <ArticleSection
        id="withdrawal-complaints"
        eyebrow="Trader Protection and Payment Disputes"
        title="What to Do If a Forex Broker Refuses to Process Your Withdrawal"
      >

        <Paragraph>

          If your withdrawal exceeds the stated
          processing timeframe or is repeatedly
          rejected without a clear explanation,
          document the issue and contact the broker
          through its official support channels.

          Where necessary, submit a formal complaint
          and investigate the applicable regulatory
          or dispute resolution procedures.

        </Paragraph>

        <ComplaintSteps />

        <FraudWarning />

        <Paragraph>

          International brokerage groups may operate
          through several separately regulated
          legal entities.

          The relevant complaint authority is normally
          determined by the specific company named
          in your client agreement rather than the
          broker's international brand name.

          Regulatory complaint procedures and investor
          protection arrangements differ by jurisdiction,
          and submitting a complaint does not guarantee
          the recovery of funds.

        </Paragraph>

        <LicenseVerificationCard />

      </ArticleSection>

      {/* =====================================================
          CHOOSING A FOREX BROKER
      ====================================================== */}

      <ArticleSection
        id="choosing-broker"
        eyebrow="Comparing International Forex Brokers"
        title="How to Compare Forex Broker Withdrawal Conditions"
      >

        <Paragraph>

          Withdrawal policies should be reviewed
          before funding a trading account rather
          than after a payment problem occurs.

          Advertising claims such as instant
          withdrawals or zero withdrawal fees do
          not necessarily apply to every account,
          payment method or country of residence.

        </Paragraph>

        <BrokerSelectionChecklist />

        <BrokerShowcase
          brokers={secondGroup}
          title="Compare Forex Brokers and Payment Policies"
          description="Explore broker reviews, account specifications, regulatory information and payment conditions."
        />

        <Paragraph>

          For a broader understanding of broker
          comparison criteria, explore our guide on{" "}

          <InternalLink href={LINKS.chooseBroker}>

            how to choose a forex broker

          </InternalLink>

          {" "}or browse our detailed{" "}

          <InternalLink href={LINKS.brokers}>

            forex broker reviews

          </InternalLink>

          {" "}to research available account types,
          trading conditions and regulatory information.

        </Paragraph>

        <Note title="Broker Alarab's Conclusion">

          Withdrawal speed is only one aspect of
          evaluating a forex broker.

          Regulatory oversight, the relevant legal
          entity, transparent payment policies,
          trading costs and client money arrangements
          are also important considerations.

          Review the applicable conditions before
          depositing funds. A high broker rating
          does not guarantee that future withdrawal
          requests will be free from delays or disputes.

        </Note>

      </ArticleSection>

      {/* =====================================================
          FREQUENTLY ASKED QUESTIONS
      ====================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Questions and Answers"
        title="Frequently Asked Questions About Forex Withdrawals"
      >

        <div className="!my-5 space-y-2.5">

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
          OFFICIAL SOURCES
      ====================================================== */}

      <ArticleSection
        id="sources"
        eyebrow="References"
        title="Sources"
      >

        <ArticleSources />

        <div className="!mt-5 rounded-xl border border-slate-200 bg-[#f8fafc] p-3.5 sm:p-4">

          <div className="flex items-start gap-2.5">

            <ShieldCheck
              size={18}
              className="mt-1 shrink-0 text-slate-500"
            />

            <p className="!mb-0 text-[11px] leading-7 text-slate-500 sm:text-[12px]">

              <strong className="text-[#102747]">

                Risk Disclaimer:

              </strong>

              {" "}This article is provided for educational
              and informational purposes only and does
              not constitute investment advice or a
              recommendation to trade or open an account.

              Deposit and withdrawal conditions,
              transaction fees and processing times vary
              according to the broker, legal entity,
              payment method and country of residence.

              Leveraged forex and CFD trading involves
              significant financial risk and may result
              in the loss of invested capital.

              Broker Alarab may receive compensation
              through certain commercial referral links.

            </p>

          </div>

        </div>

      </ArticleSection>

      {/* =====================================================
          RELATED ARTICLES
          Automatically rendered by ArticleLayout
      ====================================================== */}

    </ArticleLayout>

  );

}

/* ================= END ARTICLE ================= */