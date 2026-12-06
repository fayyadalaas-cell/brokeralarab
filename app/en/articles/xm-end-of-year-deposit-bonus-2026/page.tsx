import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  ExternalLink,
  Gift,
  CalendarDays,
  Wallet,
  Users,
  Percent,
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
  Calculator,
  Clock3,
  Layers3,
} from "lucide-react";

import ArticleLayout from "@/app/components/editorial/ArticleLayout";

import {
  ArticleSection,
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
   ENGLISH BROKER NEWS — XM DEPOSIT BONUS
========================================================= */

const SLUG = "xm-end-of-year-deposit-bonus-2026";

const HERO_IMAGE =
  "/articles/xm-end-of-year-deposit-bonus-2026.webp";

const CATEGORY = "Forex Broker News";

const CATEGORY_HREF = "/en/articles";

const ARTICLE = {
  title:
    "XM Launches 100% Deposit Bonus up to $500",

  seoTitle:
    "XM Deposit Bonus 2026: 100% Bonus up to $500",

  titleMain:
    "XM Launches 100% Deposit Bonus",

  titleHighlight:
    "up to $500",

  description:
    "XM has announced a 100% deposit bonus of up to $500 for eligible new clients until January 4, 2027. Explore the promotion dates, bonus calculation, account types, eligibility and withdrawal conditions.",

  subcategory:
    "Forex Broker News",

  articleType:
    "Forex Broker News & Promotions",

  breadcrumb:
    "XM Deposit Bonus 2026",

  author:
    "Broker Alarab Editorial Team",

  published:
    "2026-12-05",

  modified:
    "2026-12-05",

  heroAlt:
    "XM end-of-year 2026 promotion offering a 100% deposit bonus of up to 500 US dollars to eligible new clients",

  heroCaption:
    "XM announced a limited-time end-of-year deposit bonus for eligible new clients.",
};

/* =========================================================
   INTERNAL AND OFFICIAL LINKS
========================================================= */

const LINKS = {
  broker:
    "/en/brokers/xm",

  brokers:
    "/en/brokers",

  compareAccounts:
    "/en/compare-accounts",

  licenses:
    "/en/licenses",

  officialPromotions:
    "https://www.xm.com/promotions",
};

/* =========================================================
   PROMOTION CONFIGURATION
========================================================= */

const PROMOTION = {
  percentage: 100,

  maximumBonus: 500,

  startDate: "2026-12-01",

  endDate: "2027-01-04",

  startLabel: "December 1, 2026",

  endLabel: "January 4, 2027",
};

function isPromotionExpired(): boolean {

  // Editorial date-based status.
  // The broker's exact closing timezone is not specified.

  const today = new Date()
    .toISOString()
    .slice(0, 10);

  return today > PROMOTION.endDate;
}

/* =========================================================
   OFFICIAL SOURCE
========================================================= */

const sources = [
  {
    title:
      "XM Official Website – Promotions and Bonuses",

    url:
      LINKS.officialPromotions,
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
    "XM",
    "Forex Broker News",
    "XM Deposit Bonus",
    "Forex Broker Promotions",
    "Trading Bonuses",
  ],

  keywords: [
    "XM deposit bonus 2026",
    "XM 100% deposit bonus",
    "XM 500 dollar bonus",
    "XM end of year bonus 2026",
    "XM deposit bonus January 2027",
    "XM bonus for new clients",
    "XM bonus eligibility",
    "XM bonus terms and conditions",
    "XM bonus withdrawal conditions",
    "XM eligible account types",
    "XM deposit bonus calculation",
    "XM promotion 2026",
    "XM trading accounts",
    "XM broker review",
  ],

  about: [
    {
      "@type": "Organization",
      name: "XM",
      url: "https://www.xm.com",
    },
    {
      "@type": "Thing",
      name: "Forex Deposit Bonus",
    },
    {
      "@type": "Thing",
      name: "XM End of Year Promotion",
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
    id: "promotion-details",
    label: "XM Deposit Bonus Details",
  },
  {
    id: "bonus-calculation",
    label: "How the XM Deposit Bonus Is Calculated",
  },
  {
    id: "eligible-accounts",
    label: "Eligible Clients and Account Types",
  },
  {
    id: "how-to-claim",
    label: "How to Check Bonus Eligibility",
  },
  {
    id: "withdrawal-conditions",
    label: "XM Bonus Withdrawal Conditions",
  },
  {
    id: "xm-review",
    label: "XM Broker Review and Trading Accounts",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
  {
    id: "sources",
    label: "Official Source",
  },
];

/* =========================================================
   SUPABASE — XM BROKER DATA
========================================================= */

type Broker = {
  id: number;

  slug: string;

  name: string | null;

  name_en: string | null;

  logo: string | null;

  rating: number | null;

  real_account_url: string | null;
};

async function getXMBroker(): Promise<Broker | null> {

  try {

    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(
        "id,slug,name,name_en,logo,rating,real_account_url"
      )
      .eq("slug", "xm")
      .eq("publication_status", "published")
      .eq("is_full_review", true)
      .maybeSingle();

    if (error) {

      console.error(
        "[XM Bonus English Article] Broker:",
        error.message
      );

      return null;
    }

    return data as Broker | null;

  } catch (error) {

    console.error(
      "[XM Bonus English Article] Request failed:",
      error
    );

    return null;
  }
}

/* =========================================================
   DATA HELPERS
========================================================= */

function safeExternalUrl(
  value?: string | null
) {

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

function calculateBonus(
  deposit: number
): number {

  return Math.min(
    Math.max(deposit, 0) *
      (PROMOTION.percentage / 100),
    PROMOTION.maximumBonus
  );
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
   PROMOTION STATUS
========================================================= */

function PromotionStatus({
  expired,
}: {
  expired: boolean;
}) {

  if (expired) {

    return (

      <aside className="!my-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 sm:p-5">

        <AlertCircle
          size={23}
          className="mt-1 shrink-0 text-amber-600"
        />

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[15px] font-black leading-7 text-amber-900">

            The Announced Promotion Period Has Ended

          </h3>

          <p className="!mb-0 mt-1.5 text-[12px] leading-7 text-amber-800 sm:text-[13px]">

            The announced registration period for XM's
            end-of-year deposit bonus ended on January 4,
            2027. This article remains available for
            historical reference. Visit the official
            XM website for currently available promotions.

          </p>

        </div>

      </aside>

    );
  }

  return (

    <div className="!my-5 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3">

      <span className="h-2 w-2 shrink-0 rounded-full bg-[#176ac8]" />

      <span className="text-[12px] font-black text-[#176ac8] sm:text-[13px]">

        Within the Announced Promotion Period

      </span>

      <span className="flex items-center gap-1.5 text-[11px] font-medium text-slate-600 sm:text-[12px]">

        <Clock3 size={14} />

        Until January 4, 2027

      </span>

    </div>

  );
}

/* =========================================================
   PROMOTION SUMMARY CARD
========================================================= */

function PromotionOverview({
  broker,
  expired,
}: {
  broker: Broker | null;
  expired: boolean;
}) {

  const items = [
    {
      title: "Promotion Start",

      value: PROMOTION.startLabel,

      icon: CalendarDays,
    },
    {
      title: "Registration Deadline",

      value: PROMOTION.endLabel,

      icon: CalendarDays,
    },
    {
      title: "Eligible Clients",

      value: "Eligible New Clients",

      icon: Users,
    },
    {
      title: "Bonus Type",

      value: "Deposit Bonus",

      icon: Wallet,
    },
  ];

  return (

    <figure
      dir="ltr"
      className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 bg-[#102747] p-4 sm:p-5">

        {/* CLICKABLE BROKER LOGO */}

        <Link
          href={LINKS.broker}
          target="_blank"
          rel="noopener noreferrer"
          title="Read the XM broker review on Broker Alarab"
          aria-label="Read the XM broker review in a new tab"
          className="group flex h-[58px] w-[95px] shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white !no-underline transition hover:bg-blue-50 hover:ring-2 hover:ring-blue-300 sm:h-[65px] sm:w-[115px]"
        >

          {broker?.logo ? (

            <img
              src={broker.logo}
              alt="XM broker logo"
              className="!m-0 !h-[45px] !w-[85px] !max-w-none !rounded-none object-contain scale-[2] transition-transform duration-200 group-hover:scale-[2.15] sm:!w-[100px]"
            />

          ) : (

            <span className="text-[28px] font-black text-[#102747]">

              XM

            </span>

          )}

        </Link>

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[16px] font-black leading-7 !text-white sm:text-[22px]">

            XM End-of-Year Promotion

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 !text-slate-300 sm:text-[12px]">

            2026 Deposit Bonus for Eligible New Clients

          </p>

        </div>

        <Gift
          size={30}
          className="hidden shrink-0 text-blue-200 sm:block"
        />

      </div>

      <div className="grid grid-cols-2 gap-3 bg-[#f5f8fc] p-3 sm:p-5">

        <div className="rounded-xl border border-blue-100 bg-white p-4 text-center sm:p-5">

          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#176ac8]">

            <Percent size={23} />

          </div>

          <div className="mt-2 text-[11px] font-bold text-slate-500 sm:text-[12px]">

            Deposit Bonus Rate

          </div>

          <div className="mt-2 text-[36px] font-black leading-none text-[#176ac8] sm:text-[48px]">

            100%

          </div>

        </div>

        <div className="rounded-xl border border-blue-100 bg-white p-4 text-center sm:p-5">

          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#176ac8]">

            <Gift size={23} />

          </div>

          <div className="mt-2 text-[11px] font-bold text-slate-500 sm:text-[12px]">

            Maximum Bonus

          </div>

          <div className="mt-2 text-[36px] font-black leading-none text-[#176ac8] sm:text-[48px]">

            $500

          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-px border-y border-[#dce6ef] bg-slate-200">

        {items.map((item) => {

          const Icon = item.icon;

          return (

            <div
              key={item.title}
              className="flex items-center gap-2.5 bg-white p-3 sm:gap-3 sm:p-4"
            >

              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-10 sm:w-10">

                <Icon size={19} />

              </span>

              <div className="min-w-0 flex-1">

                <div className="text-[10px] font-bold leading-5 text-slate-500 sm:text-[11px]">

                  {item.title}

                </div>

                <div className="mt-0.5 text-[11px] font-black leading-6 text-[#102747] sm:text-[13px]">

                  {item.value}

                </div>

              </div>

            </div>

          );

        })}

      </div>

      <figcaption className="bg-[#f8fafc] px-4 py-3 !text-left text-[11px] leading-6 text-slate-500">

        {expired
          ? "Promotion details as announced by XM before the registration period ended."
          : "The promotion is subject to eligibility, country of residence, legal entity and account type. Bonus credit should not be treated as guaranteed withdrawable cash."}

      </figcaption>

    </figure>

  );
}

/* =========================================================
   RESPONSIVE BONUS TABLE
========================================================= */

function BonusTable() {

  const deposits = [
    50,
    100,
    200,
    300,
    500,
    1000,
  ];

  return (

    <figure className="!my-6 mx-auto w-full min-w-0">

      <div className="overflow-hidden rounded-[14px] border border-slate-200 bg-white">

        <table
          dir="ltr"
          className="!m-0 !w-full !min-w-0 table-fixed border-collapse !text-center text-[11px] sm:text-[13px]"
        >

          <thead>

            <tr className="border-b border-slate-200 bg-[#edf4fc]">

              {[
                "Deposit Amount",
                "Bonus Credit",
                "Illustrative Trading Funds",
              ].map((header) => (

                <th
                  key={header}
                  scope="col"
                  className="break-words px-2 py-3 !text-center align-middle font-black leading-6 text-[#173c68] sm:px-4 sm:py-3.5"
                >

                  {header}

                </th>

              ))}

            </tr>

          </thead>

          <tbody>

            {deposits.map((deposit) => {

              const bonus =
                calculateBonus(deposit);

              return (

                <tr
                  key={deposit}
                  className="border-b border-slate-100 last:border-b-0 odd:bg-white even:bg-[#f5f8fb]"
                >

                  <td className="px-2 py-3 !text-center font-bold tabular-nums text-[#102747] sm:px-4">

                    <bdi dir="ltr">

                      {formatUSD(deposit)}

                    </bdi>

                  </td>

                  <td className="px-2 py-3 !text-center font-black tabular-nums text-[#176ac8] sm:px-4">

                    <bdi dir="ltr">

                      +{formatUSD(bonus)}

                    </bdi>

                  </td>

                  <td className="px-2 py-3 !text-center font-black tabular-nums text-[#102747] sm:px-4">

                    <bdi dir="ltr">

                      {formatUSD(deposit + bonus)}

                    </bdi>

                  </td>

                </tr>

              );

            })}

          </tbody>

        </table>

      </div>

      <figcaption className="mt-2 !text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        Illustrative calculations assuming all promotion
        requirements are met. Examples exclude any additional
        welcome bonus and do not represent withdrawable cash.

      </figcaption>

    </figure>

  );
}

/* =========================================================
   BONUS CALCULATION EXAMPLE
========================================================= */

function BonusCalculationCard() {

  const deposit = 250;

  const bonus =
    calculateBonus(deposit);

  const total =
    deposit + bonus;

  return (

    <figure
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-[#f5f8fc]"
    >

      <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#edf4fc] p-4">

        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">

          <Calculator size={24} />

        </span>

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[15px] font-black leading-7 text-[#102747] sm:text-[19px]">

            XM Deposit Bonus Calculation Example

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">

            Example based on an eligible $250 deposit

          </p>

        </div>

      </div>

      <div className="grid grid-cols-3 gap-2 p-3 sm:gap-3 sm:p-5">

        {[
          {
            label: "Your Deposit",

            value: formatUSD(deposit),

            color: "text-[#102747]",
          },
          {
            label: "Illustrative Bonus",

            value: `+${formatUSD(bonus)}`,

            color: "text-[#176ac8]",
          },
          {
            label: "Total Trading Funds",

            value: formatUSD(total),

            color: "text-[#102747]",
          },
        ].map((item) => (

          <div
            key={item.label}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-2.5 text-center sm:p-4"
          >

            <div className="text-[10px] font-bold leading-5 text-slate-500 sm:text-[12px]">

              {item.label}

            </div>

            <div
              dir="ltr"
              className={`mt-2 text-[23px] font-black leading-tight sm:text-[32px] ${item.color}`}
            >

              {item.value}

            </div>

          </div>

        ))}

      </div>

      <div className="px-4 pb-4 sm:px-5 sm:pb-5">

        <div
          dir="ltr"
          className="flex h-4 overflow-hidden rounded-full bg-slate-200"
        >

          <div
            style={{
              width: `${(deposit / total) * 100}%`,
            }}
            className="bg-[#102747]"
          />

          <div
            style={{
              width: `${(bonus / total) * 100}%`,
            }}
            className="bg-[#176ac8]"
          />

        </div>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">

          <div className="flex items-center gap-1.5">

            <span className="h-3 w-3 rounded-sm bg-[#102747]" />

            <span className="text-[11px] font-bold text-slate-600">

              Deposited Funds

            </span>

          </div>

          <div className="flex items-center gap-1.5">

            <span className="h-3 w-3 rounded-sm bg-[#176ac8]" />

            <span className="text-[11px] font-bold text-slate-600">

              Trading Bonus Credit

            </span>

          </div>

        </div>

      </div>

      <figcaption className="border-t border-[#dce6ef] bg-white px-4 py-3 !text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        Bonus credit may increase available trading margin,
        but it does not prevent the loss of deposited funds.

      </figcaption>

    </figure>

  );
}

/* =========================================================
   ELIGIBILITY SUMMARY
========================================================= */

function EligibilityCard() {

  const confirmed = [
    "Register as a new client during the announced promotion period.",
    "Meet the specific eligibility requirements of the campaign.",
    "The promotion must be available through the legal entity providing the trading account.",
  ];

  return (

    <div
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#edf4fc] p-4">

        <ShieldCheck
          size={23}
          className="shrink-0 text-[#176ac8]"
        />

        <h3 className="!m-0 text-[15px] font-black leading-7 text-[#102747] sm:text-[18px]">

          Announced Eligibility Requirements

        </h3>

      </div>

      <div className="divide-y divide-slate-100 px-4">

        {confirmed.map((item) => (

          <div
            key={item}
            className="flex items-start gap-2.5 py-3"
          >

            <CheckCircle2
              size={18}
              className="mt-1 shrink-0 text-[#176ac8]"
            />

            <span className="text-[12px] font-medium leading-7 text-slate-700 sm:text-[13px]">

              {item}

            </span>

          </div>

        ))}

      </div>

      <div className="flex items-start gap-2.5 border-t border-amber-200 bg-amber-50 p-4">

        <AlertCircle
          size={19}
          className="mt-1 shrink-0 text-amber-600"
        />

        <p className="!m-0 text-[11px] leading-7 text-amber-800 sm:text-[12px]">

          The promotion excludes accounts registered
          under XM's European entity. Other jurisdictions
          may also be excluded. International clients
          should confirm availability and eligibility
          in their country of residence before depositing
          funds.

        </p>

      </div>

    </div>

  );
}

/* =========================================================
   XM ACCOUNT TYPES
========================================================= */

const accountTypes = [
  {
    name: "Micro",

    href: "/en/brokers/xm/accounts/micro",

    description:
      "A trading account based on smaller contract sizes compared with standard contracts.",
  },
  {
    name: "Standard",

    href: "/en/brokers/xm/accounts/standard",

    description:
      "A trading account based on standard contract specifications.",
  },
  {
    name: "Ultra Low",

    href: "/en/brokers/xm/accounts/ultra-low",

    description:
      "An account offering different pricing and spread conditions from conventional account types.",
  },
  {
    name: "Zero",

    href: "/en/brokers/xm/accounts/zero",

    description:
      "An account based on a pricing model that may include separate trading commissions.",
  },
];

function XMAccountsCard({
  broker,
  expired,
}: {
  broker: Broker | null;
  expired: boolean;
}) {

  const accountUrl = safeExternalUrl(
    broker?.real_account_url
  );

  return (

    <aside
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-[#f5f8fc]"
    >

      {/* HEADER */}

      <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#edf4fc] p-4">

        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">

          <Layers3 size={23} />

        </span>

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[15px] font-black leading-7 text-[#102747] sm:text-[19px]">

            XM Trading Account Types

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">

            Select an account to explore its specifications,
            trading costs and conditions.

          </p>

        </div>

      </div>

      {/* CLICKABLE ACCOUNT CARDS */}

      <div className="grid grid-cols-1 items-stretch gap-3 p-3 sm:grid-cols-2 sm:p-4">

        {accountTypes.map((account) => (

          <Link
            key={account.name}
            href={account.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View XM ${account.name} account details in a new tab`}
            className="group flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-4 !no-underline transition-all duration-200 hover:border-blue-300 hover:bg-blue-50/50 hover:shadow-sm"
          >

            <div className="flex items-center gap-2.5">

              <span className="h-2 w-2 shrink-0 rounded-full bg-[#176ac8]" />

              <h3
                dir="ltr"
                className="!m-0 flex-1 !text-left text-[16px] font-black text-[#102747] group-hover:text-[#176ac8] sm:text-[18px]"
              >

                {account.name}

              </h3>

              <ExternalLink
                size={17}
                className="shrink-0 text-slate-400 transition group-hover:text-[#176ac8]"
              />

            </div>

            <p className="!mb-0 mt-2 !text-left text-[11px] leading-7 text-slate-600 sm:text-[12px]">

              {account.description}

            </p>

            <div className="mt-auto pt-3">

              <div className="flex items-center justify-between border-t border-slate-100 pt-3">

                <span className="text-[11px] font-black text-[#176ac8] sm:text-[12px]">

                  View Account Details

                </span>

                <ArrowRight
                  size={16}
                  className="shrink-0 text-[#176ac8] transition-transform group-hover:translate-x-1"
                />

              </div>

            </div>

          </Link>

        ))}

      </div>

      {/* ACTION BUTTONS */}

      <div
        className={`grid gap-2 px-3 pb-3 sm:px-4 sm:pb-4 ${
          accountUrl && !expired
            ? "grid-cols-1 sm:grid-cols-2"
            : "grid-cols-1"
        }`}
      >

        <Link
          href={LINKS.broker}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-3 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:text-[13px]"
        >

          Read XM Broker Review

          <ArrowRight size={15} />

        </Link>

        {accountUrl && !expired && (

          <a
            href={accountUrl}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-3 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:text-[13px]"
          >

            Open an XM Account

            <ArrowRight size={15} />

          </a>

        )}

      </div>

      {/* DISCLOSURE */}

      <div className="border-t border-[#dce6ef] bg-white px-4 py-3 text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        The displayed account types are not a confirmed
        list of accounts eligible for the deposit bonus.
        Account availability and trading conditions vary
        by country of residence and legal entity.
        Broker Alarab may receive compensation through
        commercial referral links.

      </div>

    </aside>

  );
}

/* =========================================================
   XM BROKER REVIEW CARD
========================================================= */

function XMBrokerCard({
  broker,
  expired,
}: {
  broker: Broker | null;
  expired: boolean;
}) {

  const name =
    broker?.name_en ||
    "XM";

  const rating =
    Number(broker?.rating);

  const ratingText =
    broker?.rating != null &&
    Number.isFinite(rating)
      ? rating.toFixed(2)
      : "—";

  const accountUrl =
    safeExternalUrl(
      broker?.real_account_url
    );

  return (

    <aside
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[16px] border border-[#d9e5f3] bg-white"
    >

      {/* CARD HEADER */}

      <div className="border-b border-[#dce6ef] bg-[#edf4fc] px-4 py-3.5 sm:px-5">

        <h3 className="!m-0 text-[16px] font-black leading-7 text-[#102747] sm:text-[19px]">

          XM Broker Review on Broker Alarab

        </h3>

      </div>

      <div className="p-3.5 sm:p-5">

        {/* LOGO — COMPANY NAME — RATING */}

        <div className="flex min-w-0 items-center gap-3 sm:gap-5">

          <Link
            href={LINKS.broker}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Read the XM broker review in a new tab"
            className="flex h-[70px] w-[85px] shrink-0 items-center justify-center overflow-hidden sm:h-[90px] sm:w-[180px]"
          >

            {broker?.logo ? (

              <img
                src={broker.logo}
                alt={`${name} broker logo`}
                loading="lazy"
                className="!m-0 !block !h-[55px] !w-[90px] !max-w-full !rounded-none object-contain scale-[1.6] sm:!h-[80px] sm:!w-[160px]"
              />

            ) : (

              <span
                dir="ltr"
                className="text-[28px] font-black text-[#102747]"
              >

                {name}

              </span>

            )}

          </Link>

          {/* COMPANY NAME */}

          <div className="min-w-0 flex-1 border-l border-slate-200 pl-3 sm:pl-5">

            <Link
              href={LINKS.broker}
              className="block text-[17px] font-black leading-7 text-[#102747] !no-underline hover:text-[#176ac8] sm:text-[24px]"
            >

              {name}

            </Link>

            <div className="mt-1 text-[10px] font-medium leading-6 text-slate-500 sm:text-[13px]">

              Forex and CFD Broker

            </div>

          </div>

          {/* BROKER RATING */}

          <div className="flex min-h-[85px] w-[85px] shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] px-2 py-3 text-center sm:min-h-[95px] sm:w-[130px]">

            <div className="text-[9px] font-bold text-slate-500 sm:text-[11px]">

              Broker Alarab Rating

            </div>

            <div
              dir="ltr"
              className="mt-1.5 flex items-center justify-center gap-1 text-[25px] font-black leading-none text-[#176ac8] sm:text-[35px]"
            >

              {ratingText}

              <span className="text-[14px] text-amber-500 sm:text-[18px]">

                ★

              </span>

            </div>

            <div className="mt-1.5 text-[10px] font-bold text-slate-500">

              Out of 5

            </div>

          </div>

        </div>

        {/* COMPANY INFORMATION */}

        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4 sm:gap-3">

          {[
            {
              label: "Established",
              value: "2009",
            },
            {
              label: "Trading Platforms",
              value: "MT4 / MT5",
            },
            {
              label: "Financial Instruments",
              value: "1,400+",
            },
          ].map((item) => (

            <div
              key={item.label}
              className="min-w-0 rounded-lg bg-[#f5f8fc] px-2 py-3 text-center sm:py-3.5"
            >

              <div className="text-[9px] font-bold leading-5 text-slate-500 sm:text-[11px]">

                {item.label}

              </div>

              <div
                dir="ltr"
                className="mt-1 text-[12px] font-black leading-6 text-[#102747] sm:text-[15px]"
              >

                {item.value}

              </div>

            </div>

          ))}

        </div>

        {/* ACTION BUTTONS */}

        <div
          className={`mt-4 grid gap-2.5 ${
            accountUrl && !expired
              ? "grid-cols-2"
              : "grid-cols-1"
          }`}
        >

          <Link
            href={LINKS.broker}
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:text-[13px]"
          >

            Read XM Review

            <ArrowRight size={15} />

          </Link>

          {accountUrl && !expired && (

            <a
              href={accountUrl}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-2 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:text-[13px]"
            >

              Open Account

              <ArrowRight size={15} />

            </a>

          )}

        </div>

      </div>

      {/* RISK AND AFFILIATE DISCLOSURE */}

      <div className="border-t border-[#dce6ef] bg-[#f5f8fc] px-4 py-3 text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        Opening an account does not guarantee bonus eligibility.
        Confirm the applicable promotion terms before depositing.
        Broker Alarab may receive compensation through referral
        links. Leveraged trading involves a risk of capital loss.

      </div>

    </aside>

  );
}

/* =========================================================
   HOW TO CHECK PROMOTION ELIGIBILITY
========================================================= */

const registrationSteps = [
  {
    number: "01",

    title: "Check Promotion Availability",

    description:
      "Review the end-of-year campaign terms and confirm that the promotion is available in your country of residence.",
  },
  {
    number: "02",

    title: "New Client Registration",

    description:
      "Registration must fall within the period specified in the company's promotion announcement.",
  },
  {
    number: "03",

    title: "Account Verification and Eligibility",

    description:
      "Complete any required account verification procedures and confirm that the account qualifies for the promotion.",
  },
  {
    number: "04",

    title: "Review Deposit and Bonus Conditions",

    description:
      "Confirm the qualifying minimum deposit, bonus allocation process and withdrawal conditions before depositing funds.",
  },
];

function RegistrationSteps() {

  return (

    <div
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-[#f8fafc]"
    >

      {registrationSteps.map((step, index) => (

        <div
          key={step.number}
          className={`flex items-start gap-3 p-4 ${
            index !== registrationSteps.length - 1
              ? "border-b border-[#dce6ef]"
              : ""
          }`}
        >

          <span
            dir="ltr"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[14px] font-black text-[#176ac8]"
          >

            {step.number}

          </span>

          <div className="min-w-0 flex-1">

            <h3 className="!m-0 text-[14px] font-black leading-7 text-[#102747] sm:text-[16px]">

              {step.title}

            </h3>

            <p className="!mb-0 mt-1 text-[11px] leading-7 text-slate-600 sm:text-[13px]">

              {step.description}

            </p>

          </div>

        </div>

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
      "What is the XM 100% deposit bonus in 2026?",

    answer:
      "XM announced a limited-time promotion offering eligible new clients a 100% deposit bonus of up to $500. Eligible clients may also qualify for the standard welcome bonus afterwards, subject to the applicable promotion requirements.",
  },
  {
    question:
      "When does the XM $500 deposit bonus expire?",

    answer:
      "The announced registration period runs from December 1, 2026, until January 4, 2027. Clients should confirm the exact closing time and any additional qualification deadlines directly with XM.",
  },
  {
    question:
      "How much bonus credit could a $500 XM deposit receive?",

    answer:
      "Under the announced bonus percentage and maximum limit, an eligible $500 deposit could theoretically receive $500 in bonus credit, bringing the combined deposited funds and bonus credit to $1,000. This does not mean that the entire amount is available for cash withdrawal.",
  },
  {
    question:
      "Can I withdraw the XM deposit bonus?",

    answer:
      "The deposit bonus is intended to support available trading margin and should not be treated as directly withdrawable cash. Withdrawal conditions, profit withdrawals and bonus cancellation rules depend on the applicable campaign and account terms.",
  },
  {
    question:
      "Is the XM deposit bonus available in every country?",

    answer:
      "No. Availability depends on the client's country of residence, the applicable XM legal entity and the promotion eligibility requirements. Accounts registered under XM's European entity are excluded, and additional geographic or account restrictions may apply.",
  },
];

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function XMDepositBonusArticlePageEN() {

  const broker =
    await getXMBroker();

  const expired =
    isPromotionExpired();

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

            On December 2, 2026,{" "}

            <InternalLink href={LINKS.broker}>

              XM

            </InternalLink>

            {" "}announced an end-of-year promotion offering{" "}

            <Strong>

              a 100% deposit bonus of up to $500

            </Strong>

            {" "}to eligible new clients registering
            between December 1, 2026, and January 4,
            2027.

          </Paragraph>

          <Paragraph>

            According to the company's announcement,
            the campaign bonus comes before its
            standard welcome bonus, which eligible
            clients may subsequently receive under
            the applicable terms and conditions.

          </Paragraph>

        </>

      }

    >

      <PromotionStatus
        expired={expired}
      />

      {/* =====================================================
          PROMOTION DETAILS
      ====================================================== */}

      <ArticleSection
        id="promotion-details"
        eyebrow="XM News and Promotions"
        title="XM 100% Deposit Bonus: Promotion Details"
      >

        <Paragraph>

          The promotion is aimed at eligible new clients
          registering during the announced campaign period.

          Qualifying deposits may receive bonus credit
          equal to 100% of the eligible deposit amount,
          up to a maximum of $500.

          The bonus is intended to support available
          trading margin, subject to the promotion terms.

        </Paragraph>

        <PromotionOverview
          broker={broker}
          expired={expired}
        />

        <Paragraph>

          XM introduced the campaign during the
          year-end trading period and highlighted
          its offering of more than 1,400 financial
          instruments through its trading services.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          BONUS CALCULATION
      ====================================================== */}

      <ArticleSection
        id="bonus-calculation"
        eyebrow="Deposit Bonus Calculation"
        title="How Does the XM 100% Deposit Bonus Work?"
      >

        <Paragraph>

          Assuming all promotion requirements are met,
          the bonus credit matches the eligible deposit
          amount until the $500 maximum is reached.

          The following examples illustrate how the
          announced bonus percentage and maximum
          limit affect the calculation.

        </Paragraph>

        <BonusTable />

        <BonusCalculationCard />

        <Note title="Trading Bonus Credit Is Different from Withdrawable Cash">

          An increase in available trading funds
          through bonus credit does not necessarily
          increase withdrawable cash by the same amount.

          The bonus also does not guarantee protection
          against trading losses.

        </Note>

      </ArticleSection>

      {/* =====================================================
          ELIGIBLE ACCOUNTS
      ====================================================== */}

      <ArticleSection
        id="eligible-accounts"
        eyebrow="Eligibility and Trading Accounts"
        title="Which XM Accounts Are Eligible for the Deposit Bonus?"
      >

        <Paragraph>

          XM account types and available promotions
          vary depending on the client's country of
          residence and the legal entity providing
          the trading services.

          The general campaign announcement did not
          specify a complete list of eligible
          countries and account types.

        </Paragraph>

        <EligibilityCard />

        <XMAccountsCard
          broker={broker}
          expired={expired}
        />

        <Paragraph>

          Account specifications, spreads, commissions
          and trading conditions can be researched
          through our detailed{" "}

          <InternalLink href={LINKS.broker}>

            XM broker review

          </InternalLink>

          {" "}or by using Broker Alarab's{" "}

          <InternalLink href={LINKS.compareAccounts}>

            forex trading account comparison tool

          </InternalLink>

          .

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          HOW TO CLAIM
      ====================================================== */}

      <ArticleSection
        id="how-to-claim"
        eyebrow="Registration and Qualification"
        title="How to Check Eligibility for the XM Deposit Bonus"
      >

        {expired ? (

          <Paragraph>

            The announced registration period for
            this campaign has ended.

            The following steps describe the eligibility
            checks relevant to the original promotion.
            Refer to the official XM website for
            information about newer campaigns and
            their applicable conditions.

          </Paragraph>

        ) : (

          <Paragraph>

            New clients interested in the promotion
            should confirm its availability and review
            the applicable conditions before depositing
            funds.

            The following checks can help establish
            whether the promotion is available for
            a particular account.

          </Paragraph>

        )}

        <RegistrationSteps />

      </ArticleSection>

      {/* =====================================================
          BONUS WITHDRAWAL CONDITIONS
      ====================================================== */}

      <ArticleSection
        id="withdrawal-conditions"
        eyebrow="Bonus Withdrawal Rules"
        title="Can the XM $500 Deposit Bonus Be Withdrawn?"
      >

        <Paragraph>

          The deposit bonus is intended to provide
          additional trading margin rather than
          directly withdrawable cash.

          Rules governing withdrawals, trading
          profits and the effect of withdrawals on
          bonus credit depend on the terms of the
          specific campaign and eligible account.

        </Paragraph>

        <Paragraph>

          Important promotion conditions to verify include:

        </Paragraph>

        <ArticleList
          items={[
            "The minimum deposit required to qualify for the bonus.",
            "Eligible account types and countries of residence.",
            "The effect of withdrawing funds on remaining bonus credit.",
            "Profit withdrawal requirements and bonus cancellation rules.",
          ]}
        />

      </ArticleSection>

      {/* =====================================================
          XM BROKER REVIEW
      ====================================================== */}

      <ArticleSection
        id="xm-review"
        eyebrow="Forex Broker Reviews"
        title="About XM and the Broker Alarab Review"
      >

        <Paragraph>

          Established in 2009, XM provides forex
          and CFD trading services through the
          MetaTrader 4 and MetaTrader 5 platforms,
          alongside a range of trading accounts
          and financial instruments.

          Broker Alarab's XM review covers the
          company's regulation, account types,
          trading costs, platforms and available
          deposit and withdrawal methods.

        </Paragraph>

        <XMBrokerCard
          broker={broker}
          expired={expired}
        />

        <Paragraph>

          Promotional bonuses should not be the
          sole consideration when evaluating a broker.

          Regulatory oversight, the relevant legal
          entity, trading costs and client money
          arrangements remain important factors
          when comparing international forex brokers.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          FREQUENTLY ASKED QUESTIONS
      ====================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Questions and Answers"
        title="Frequently Asked Questions About the XM Deposit Bonus"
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
          SINGLE OFFICIAL SOURCE
      ====================================================== */}

      <ArticleSection
        id="sources"
        eyebrow="Source"
        title="Official Source"
      >

        <div className="!my-4 rounded-xl border border-slate-200 bg-[#f8fafc] p-3.5 sm:p-4">

          <a
            href={LINKS.officialPromotions}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 !no-underline"
          >

            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-white text-[#176ac8]">

              <ExternalLink size={18} />

            </span>

            <div className="min-w-0 flex-1">

              <div className="text-[12px] font-black leading-6 text-[#176ac8] group-hover:underline sm:text-[13px]">

                XM Official Website

              </div>

              <div
                dir="ltr"
                className="mt-0.5 text-left text-[10px] text-slate-500 sm:text-[11px]"
              >

                xm.com/promotions

              </div>

            </div>

            <ArrowRight
              size={16}
              className="shrink-0 text-[#176ac8]"
            />

          </a>

        </div>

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

              {" "}This article is provided for news
              and informational purposes only and does
              not constitute investment advice or a
              recommendation to trade or open an account.

              The promotion is subject to the company's
              terms, regulatory requirements and
              geographic restrictions.

              Promotion conditions may change or expire
              in accordance with the applicable terms.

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