import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  ArrowLeftRight,
  Wallet,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  CircleDollarSign,
  Calculator,
  Clock3,
  Scale,
  Globe2,
  Coins,
  Info,
  ExternalLink,
  ClipboardCheck,
  Layers3,
  TrendingUp,
  FileCheck2,
  Percent,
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
   ISLAMIC TRADING ACCOUNTS
   ENGLISH ARTICLE
========================================================= */

export const revalidate = 3600;

const SLUG = "islamic-trading-accounts";

const CATEGORY = "Trading Guides";

const CATEGORY_HREF =
  "/en/articles/category/trading-guides";

const HERO_IMAGE =
  "/articles/islamic-trading-accounts.webp";

const ARTICLE = {
  title:
    "Islamic Trading Accounts – Requirements and Fees",

  seoTitle:
    "Islamic Trading Accounts – Requirements and Fees",

  shortTitle:
    "Islamic Trading Accounts",

  description:
    "Learn how Islamic trading accounts work, including swap-free forex trading, eligibility requirements, administrative fees, account restrictions and trading costs.",

  subcategory: CATEGORY,

  author: "Broker Alarab Research Team",

  published: "2026-12-20",

  modified: "2026-12-20",

  heroAlt:
    "Islamic forex trading accounts without overnight swap charges, including eligibility requirements and trading fees",

  heroCaption:
    "Many forex brokers offer swap-free trading accounts to eligible clients, subject to country, instrument and account-specific conditions.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  swapFees:
    "/en/articles/forex-swap-fees-calculation",

  spread:
    "/en/learn-trading/spread",

  spreadTypes:
    "/en/articles/fixed-vs-variable-spread",

  leverage:
    "/en/articles/high-leverage-trading-risks",

  chooseBroker:
    "/en/articles/how-to-choose-forex-broker",

  license:
    "/en/articles/how-to-verify-forex-broker-license",

  clientFunds:
    "/en/articles/how-forex-brokers-protect-client-funds",

  indonesiaBrokers:
    "/en/best-brokers/indonesia",

  malaysiaBrokers:
    "/en/best-brokers/malaysia",

  southAfricaBrokers:
    "/en/best-brokers/south-africa",

  compare:
    "/en/compare",
};

/* =========================================================
   OFFICIAL BROKER POLICIES
========================================================= */

const RESEARCH = {
  exness: {
    title: "Exness – Swap-Free Status",
    url:
      "https://get.exness.help/hc/en-us/articles/18055079599132-Swap-free-status-Islamic-countries",
  },

  xs: {
    title: "XS – Swap-Free Accounts",
    url:
      "https://www.xs.com/en/accounts/swap-rates/swap-free-accounts/",
  },

  equiti: {
    title: "Equiti – Swap-Free Account Conditions",
    url:
      "https://www.equiti.com/uae-en/frequently-asked-questions/",
  },
};

const sources = Object.values(RESEARCH);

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

  tags: [
    "Islamic Trading Accounts",
    "Swap-Free Accounts",
    "Forex Trading",
    "Trading Accounts",
    "Overnight Financing",
    "Trading Fees",
  ],

  keywords: [
    "Islamic trading account",
    "Islamic forex account",
    "swap-free trading account",
    "swap-free forex account",
    "Islamic account requirements",
    "Islamic account fees",
    "Islamic vs standard account",
    "forex trading without swaps",
    "forex brokers with Islamic accounts",
    "Islamic trading account Malaysia",
    "Islamic forex account Indonesia",
    "swap-free account Malaysia",
    "swap-free account Indonesia",
    "Islamic trading account Singapore",
    "Islamic trading account South Africa",
    "swap-free gold trading",
    "Islamic account administration fees",
    "Islamic account MT4",
    "Islamic account MT5",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Islamic Trading Account",
    },
    {
      "@type": "Thing",
      name: "Swap-Free Forex Account",
    },
    {
      "@type": "Thing",
      name: "Overnight Financing",
    },
    {
      "@type": "Thing",
      name: "Foreign Exchange Market",
    },
    {
      "@type": "Thing",
      name: "Trading Fees",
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
    id: "what-is-islamic-account",
    label: "What Is an Islamic Trading Account?",
  },
  {
    id: "islamic-account-requirements",
    label: "Islamic Account Eligibility and Requirements",
  },
  {
    id: "islamic-vs-standard",
    label: "Islamic vs Standard Trading Accounts",
  },
  {
    id: "islamic-account-fees",
    label: "Islamic Trading Account Fees",
  },
  {
    id: "trading-cost-example",
    label: "Trading Cost Calculation Example",
  },
  {
    id: "supported-instruments",
    label: "Eligible Financial Instruments",
  },
  {
    id: "advantages-disadvantages",
    label: "Advantages and Limitations",
  },
  {
    id: "islamic-account-brokers",
    label: "Brokers Offering Islamic Accounts",
  },
  {
    id: "islamic-account-sharia",
    label: "Are Swap-Free Accounts Sharia-Compliant?",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
];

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
      className="font-bold !text-[#176ac8] underline decoration-blue-200 underline-offset-4 transition hover:!text-[#1058a9]"
    >
      {children}
    </Link>
  );
}

function Panel({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="!my-5 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white sm:!my-7">

      <div className="flex items-center gap-2.5 bg-[#102747] px-3 py-3 sm:px-5 sm:py-4">

        {icon && (
          <span className="shrink-0 text-[#dfb65a]">
            {icon}
          </span>
        )}

        <h3 className="!m-0 text-[14px] font-black leading-6 !text-white sm:text-[18px]">
          {title}
        </h3>

      </div>

      <div className="bg-[#f5f8fc] p-2.5 sm:p-4">
        {children}
      </div>

    </div>
  );
}

function CountryFlag({
  country,
  name,
}: {
  country: string;
  name: string;
}) {
  return (
    <img
      src={`https://flagcdn.com/w80/${country}.png`}
      alt={`${name} flag`}
      loading="lazy"
      width={36}
      height={25}
      className="!m-0 !h-[19px] !w-[28px] shrink-0 rounded-[3px] border border-slate-200 object-cover sm:!h-[25px] sm:!w-[36px]"
    />
  );
}

/* =========================================================
   QUICK SUMMARY
========================================================= */

function AccountSummary() {
  const items = [
    {
      title: "Overnight Financing",

      value: "Swap-Free",

      description:
        "No traditional swaps on eligible positions.",

      icon: <Clock3 size={23} />,

      color:
        "border-emerald-200 bg-emerald-50 text-emerald-700",
    },
    {
      title: "Spreads and Commissions",

      value: "Account-Based",

      description:
        "Standard execution costs may still apply.",

      icon: <Percent size={23} />,

      color:
        "border-blue-200 bg-blue-50 text-[#176ac8]",
    },
    {
      title: "Account Eligibility",

      value: "Country-Specific",

      description:
        "Subject to broker and regional conditions.",

      icon: <Globe2 size={23} />,

      color:
        "border-amber-200 bg-amber-50 text-amber-700",
    },
  ];

  return (
    <Panel
      title="Islamic Trading Accounts at a Glance"
      icon={<Wallet size={22} />}
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">

        {items.map((item) => (
          <div
            key={item.title}
            className={`rounded-xl border p-3 sm:p-4 ${item.color}`}
          >

            <div className="flex items-center gap-2.5">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white sm:h-12 sm:w-12">
                {item.icon}
              </div>

              <div className="min-w-0">

                <div className="text-[10px] font-bold sm:text-[12px]">
                  {item.title}
                </div>

                <div className="mt-0.5 text-[15px] font-black sm:text-[18px]">
                  {item.value}
                </div>

              </div>

            </div>

            <div className="mt-2 text-[11px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
              {item.description}
            </div>

          </div>
        ))}

      </div>
    </Panel>
  );
}

/* =========================================================
   INTERNATIONAL MARKETS
========================================================= */

const internationalCountries = [
  {
    name: "Indonesia",
    country: "id",
  },
  {
    name: "Malaysia",
    country: "my",
  },
  {
    name: "Thailand",
    country: "th",
  },
  {
    name: "Vietnam",
    country: "vn",
  },
  {
    name: "Philippines",
    country: "ph",
  },
  {
    name: "Singapore",
    country: "sg",
  },
  {
    name: "United Kingdom",
    country: "gb",
  },
  {
    name: "Australia",
    country: "au",
  },
  {
    name: "South Africa",
    country: "za",
  },
  {
    name: "Kenya",
    country: "ke",
  },
  {
    name: "Nigeria",
    country: "ng",
  },
  {
    name: "Ghana",
    country: "gh",
  },
];

function InternationalEligibility() {
  return (
    <Panel
      title="Swap-Free Account Eligibility Across International Markets"
      icon={<Globe2 size={22} />}
    >

      <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4 sm:gap-2 xl:grid-cols-6">

        {internationalCountries.map((country) => (

          <div
            key={country.country}
            className="flex min-w-0 items-center justify-center gap-1.5 rounded-lg border border-[#dce6ef] bg-white px-1.5 py-2.5 sm:gap-2 sm:px-3 sm:py-3"
          >

            <CountryFlag
              country={country.country}
              name={country.name}
            />

            <span className="min-w-0 text-[9px] font-black leading-4 text-[#102747] sm:text-[12px] sm:leading-5">
              {country.name}
            </span>

          </div>

        ))}

      </div>

      <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-[11px]">

        These are the international markets covered
        by Broker Alarab, not a confirmed list of
        swap-free countries. Availability depends
        on the broker, local regulations, client
        eligibility and the contracting legal entity.

      </div>

    </Panel>
  );
}

/* =========================================================
   ACCOUNT OPENING STEPS
========================================================= */

function AccountOpeningSteps() {
  const steps = [
    {
      title: "Register an Account",

      description:
        "Complete registration with a broker that provides swap-free trading options.",
    },
    {
      title: "Verify Residency",

      description:
        "Complete identity and address verification according to the broker's requirements.",
    },
    {
      title: "Activate Swap-Free Status",

      description:
        "Confirm automatic activation or request the feature through customer support.",
    },
    {
      title: "Review Trading Terms",

      description:
        "Check eligible instruments, grace periods and potential administrative charges.",
    },
  ];

  return (
    <Panel
      title="How to Activate an Islamic Trading Account"
      icon={<ClipboardCheck size={22} />}
    >

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3">

        {steps.map((step, index) => (

          <div
            key={step.title}
            className="rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
          >

            <div className="flex items-center gap-2">

              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#176ac8] text-[12px] font-black text-white sm:h-9 sm:w-9">
                {index + 1}
              </div>

              <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
                {step.title}
              </div>

            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
              {step.description}
            </div>

          </div>

        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   ISLAMIC VS STANDARD ACCOUNT
========================================================= */

const comparisonRows = [
  {
    feature: "Overnight Swaps",

    standard: "Debit or credit",

    islamic: "Exempt subject to terms",
  },
  {
    feature: "Spreads",

    standard: "Account-based",

    islamic: "Account-based",
  },
  {
    feature: "Trading Commission",

    standard: "Account-based",

    islamic: "Account-based",
  },
  {
    feature: "Admin Fees",

    standard: "Broker-specific",

    islamic: "May replace swaps",
  },
  {
    feature: "Holding Period",

    standard: "Contract conditions",

    islamic: "Possible grace periods",
  },
  {
    feature: "Leverage",

    standard: "Entity and account-based",

    islamic: "Entity and account-based",
  },
  {
    feature: "Instruments",

    standard: "Broker-specific",

    islamic: "Possible exclusions",
  },
  {
    feature: "Eligibility",

    standard: "General requirements",

    islamic: "Country and broker-specific",
  },
];

function AccountComparison() {
  return (
    <Panel
      title="Islamic Account vs Regular Trading Account"
      icon={<ArrowLeftRight size={22} />}
    >

      <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

        <table
          dir="ltr"
          className="!m-0 w-full table-fixed border-collapse"
        >

          <thead>

            <tr className="bg-[#e8f1fa] text-[#102747]">

              <th className="w-[29%] px-2 py-3 text-left text-[10px] font-black sm:px-4 sm:text-[13px]">
                Feature
              </th>

              <th className="w-[35.5%] px-1.5 py-3 text-center text-[10px] font-black sm:px-4 sm:text-[13px]">
                Standard Account
              </th>

              <th className="w-[35.5%] bg-emerald-100/60 px-1.5 py-3 text-center text-[10px] font-black text-emerald-800 sm:px-4 sm:text-[13px]">
                Islamic Account
              </th>

            </tr>

          </thead>

          <tbody>

            {comparisonRows.map((row, index) => (

              <tr
                key={row.feature}
                className={`border-t border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f7f9fc]"
                }`}
              >

                <td className="px-2 py-2.5 text-left text-[10px] font-black leading-5 text-[#102747] sm:px-4 sm:py-4 sm:text-[13px]">
                  {row.feature}
                </td>

                <td className="px-1.5 py-2.5 text-center text-[10px] leading-5 text-slate-600 sm:px-4 sm:py-4 sm:text-[12px]">
                  {row.standard}
                </td>

                <td className="bg-emerald-50/50 px-1.5 py-2.5 text-center text-[10px] font-bold leading-5 text-emerald-800 sm:px-4 sm:py-4 sm:text-[12px]">
                  {row.islamic}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-[11px]">

        This comparison illustrates general differences.
        Actual trading conditions may vary between
        brokers, instruments and account types.

      </div>

    </Panel>
  );
}

/* =========================================================
   SWAP-FREE ACCOUNT MODELS
========================================================= */

function SwapFreeModels() {
  const models = [
    {
      title: "No Swap or Replacement Fee",

      description:
        "No overnight swaps or replacement holding charges on eligible positions during the applicable exemption period.",

      icon: <CheckCircle2 size={24} />,

      color:
        "border-emerald-200 bg-emerald-50 text-emerald-700",
    },
    {
      title: "Limited Grace Period",

      description:
        "Positions remain swap-free for a specified period, after which overnight charges may apply.",

      icon: <Clock3 size={24} />,

      color:
        "border-blue-200 bg-blue-50 text-[#176ac8]",
    },
    {
      title: "Administrative Fee Model",

      description:
        "Traditional swaps are removed, but administrative or holding charges may apply under the account terms.",

      icon: <FileCheck2 size={24} />,

      color:
        "border-amber-200 bg-amber-50 text-amber-700",
    },
  ];

  return (
    <Panel
      title="Common Swap-Free Account Pricing Models"
      icon={<Layers3 size={22} />}
    >

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">

        {models.map((model) => (

          <div
            key={model.title}
            className={`rounded-xl border p-3 sm:p-4 ${model.color}`}
          >

            <div className="flex items-center gap-2.5">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white sm:h-12 sm:w-12">
                {model.icon}
              </div>

              <div className="text-[13px] font-black leading-6 sm:text-[15px]">
                {model.title}
              </div>

            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              {model.description}
            </div>

          </div>

        ))}

      </div>

    </Panel>
  );
}

function TradingFeeCards() {
  const fees = [
    {
      title: "Spreads",

      description:
        "The difference between the bid and ask prices when executing a trade.",

      icon: <ArrowLeftRight size={21} />,
    },
    {
      title: "Trading Commissions",

      description:
        "Separate execution fees that may apply when opening or closing positions.",

      icon: <CircleDollarSign size={21} />,
    },
    {
      title: "Administrative Fees",

      description:
        "Potential charges based on instrument type or position holding duration.",

      icon: <FileCheck2 size={21} />,
    },
    {
      title: "Other Charges",

      description:
        "Currency conversion, funding or withdrawal charges where applicable.",

      icon: <Wallet size={21} />,
    },
  ];

  return (
    <Panel
      title="Potential Islamic Account Trading Costs"
      icon={<Coins size={22} />}
    >

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3">

        {fees.map((fee) => (

          <div
            key={fee.title}
            className="rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
          >

            <div className="flex items-center gap-2">

              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#176ac8] sm:h-10 sm:w-10">
                {fee.icon}
              </span>

              <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
                {fee.title}
              </div>

            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
              {fee.description}
            </div>

          </div>

        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   HYPOTHETICAL TRADING COST EXAMPLE
========================================================= */

function CostExample() {
  const examples = [
    {
      title: "Regular Account",

      spread: "$10",

      overnight: "$15",

      total: "$25",

      description:
        "Negative swap of $3 per rollover unit.",

      className:
        "border-slate-200 bg-white text-[#102747]",
    },
    {
      title: "Fully Exempt Account",

      spread: "$10",

      overnight: "$0",

      total: "$10",

      description:
        "No swap or replacement fee during the example period.",

      className:
        "border-emerald-200 bg-emerald-50/70 text-emerald-700",
    },
    {
      title: "Admin Fee Account",

      spread: "$10",

      overnight: "$8",

      total: "$18",

      description:
        "First 3 units exempt, followed by $4 per remaining unit.",

      className:
        "border-amber-200 bg-amber-50/70 text-amber-700",
    },
  ];

  return (
    <Panel
      title="Hypothetical Position Holding Cost Comparison"
      icon={<Calculator size={22} />}
    >

      <div
        dir="ltr"
        className="mb-3 grid grid-cols-3 gap-2 rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
      >

        <div className="text-center">

          <div className="text-[10px] text-slate-500 sm:text-[12px]">
            Currency Pair
          </div>

          <div className="mt-1 text-[13px] font-black text-[#102747] sm:text-[18px]">
            EUR/USD
          </div>

        </div>

        <div className="border-x border-slate-100 text-center">

          <div className="text-[10px] text-slate-500 sm:text-[12px]">
            Position Size
          </div>

          <div className="mt-1 text-[13px] font-black text-[#102747] sm:text-[18px]">
            1 Lot
          </div>

        </div>

        <div className="text-center">

          <div className="text-[10px] text-slate-500 sm:text-[12px]">
            Rollover Units
          </div>

          <div className="mt-1 text-[13px] font-black text-[#102747] sm:text-[18px]">
            5
          </div>

        </div>

      </div>

      <div
        dir="ltr"
        className="grid grid-cols-3 gap-1.5 sm:gap-3"
      >

        {examples.map((example) => (

          <div
            key={example.title}
            className={`flex min-w-0 flex-col rounded-xl border p-2 sm:p-4 ${example.className}`}
          >

            <div className="flex min-h-[42px] items-center justify-center text-center text-[10px] font-black leading-5 sm:min-h-[30px] sm:text-[15px]">
              {example.title}
            </div>

            <div className="mt-2 space-y-2 sm:mt-4">

              <div className="rounded-lg bg-white px-1.5 py-2 text-center sm:flex sm:items-center sm:justify-between sm:px-3">

                <div className="text-[9px] text-slate-500 sm:text-[12px]">
                  Spread
                </div>

                <bdi
                  dir="ltr"
                  className="text-[13px] font-black sm:text-[17px]"
                >
                  {example.spread}
                </bdi>

              </div>

              <div className="rounded-lg bg-white px-1.5 py-2 text-center sm:flex sm:items-center sm:justify-between sm:px-3">

                <div className="text-[9px] text-slate-500 sm:text-[12px]">
                  Holding
                </div>

                <bdi
                  dir="ltr"
                  className="text-[13px] font-black sm:text-[17px]"
                >
                  {example.overnight}
                </bdi>

              </div>

            </div>

            <div className="mt-2 rounded-lg bg-white p-2 text-center sm:mt-4 sm:p-3">

              <div className="text-[9px] font-bold sm:text-[12px]">
                Total Cost
              </div>

              <div
                dir="ltr"
                className="mt-1 text-[21px] font-black sm:text-[30px]"
              >
                {example.total}
              </div>

            </div>

            <div className="mt-3 hidden text-center text-[11px] leading-6 text-slate-600 sm:block">
              {example.description}
            </div>

          </div>

        ))}

      </div>

      <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-[11px]">

        All figures are hypothetical and do not
        represent actual broker pricing. The example
        assumes an unchanged spread cost, no separate
        execution commission and five rollover units
        without weekend multipliers or additional fees.
        Actual costs depend on contract specifications
        and broker conditions.

      </div>

    </Panel>
  );
}

/* =========================================================
   FINANCIAL INSTRUMENTS
========================================================= */

const instruments = [
  {
    name: "Major Forex Pairs",

    symbol: "EUR/USD",

    description:
      "Covered by many swap-free programmes.",
  },
  {
    name: "Gold and Metals",

    symbol: "XAU/USD",

    description:
      "Eligibility depends on instrument terms.",
  },
  {
    name: "Oil and Energy",

    symbol: "USOIL",

    description:
      "Conditions depend on contract type.",
  },
  {
    name: "Global Indices",

    symbol: "US500",

    description:
      "Holding charges may differ by broker.",
  },
  {
    name: "Share CFDs",

    symbol: "Stock CFDs",

    description:
      "May be excluded from exemptions.",
  },
  {
    name: "Cryptocurrencies",

    symbol: "BTC/USD",

    description:
      "May have specific grace periods.",
  },
];

function EligibleInstruments() {
  return (
    <Panel
      title="Financial Instruments and Swap-Free Eligibility"
      icon={<TrendingUp size={22} />}
    >

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">

        {instruments.map((instrument) => (

          <div
            key={instrument.symbol}
            className="rounded-xl border border-[#dce6ef] bg-white p-2.5 text-center sm:p-4"
          >

            <div
              dir="ltr"
              className="rounded-lg bg-[#edf4fc] px-1.5 py-2 text-[12px] font-black text-[#176ac8] sm:text-[16px]"
            >
              {instrument.symbol}
            </div>

            <div className="mt-2 text-[10px] font-black leading-5 text-[#102747] sm:text-[12px]">
              {instrument.name}
            </div>

            <div className="mt-1 text-[10px] leading-5 text-slate-600 sm:text-[11px]">
              {instrument.description}
            </div>

          </div>

        ))}

      </div>

      <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-[11px]">

        An instrument being available in a trading
        account does not automatically mean it is
        eligible for swap-free treatment. These
        examples do not constitute an assessment
        of religious compliance.

      </div>

    </Panel>
  );
}

/* =========================================================
   ADVANTAGES AND LIMITATIONS
========================================================= */

function ProsAndCons() {
  const advantages = [
    "No traditional overnight swaps on eligible positions.",
    "Neither paying nor receiving swaps during the exemption period.",
    "Access to supported trading platforms and account types.",
    "Potential reduction in certain position holding costs.",
  ];

  const limitations = [
    "Administrative or replacement holding charges may apply.",
    "Some financial instruments may be excluded.",
    "Eligibility varies by country and regulatory entity.",
    "Swap-free status does not remove leverage or market risk.",
  ];

  return (
    <div className="!my-5 grid grid-cols-1 gap-3 sm:grid-cols-2">

      <div className="overflow-hidden rounded-xl border border-emerald-200 bg-emerald-50/50">

        <div className="flex items-center gap-2 bg-emerald-100/70 px-3 py-3 font-black text-emerald-800 sm:px-4">

          <CheckCircle2
            size={21}
            className="shrink-0"
          />

          <span className="text-[14px] sm:text-[17px]">
            Account Advantages
          </span>

        </div>

        <div className="space-y-3 p-3 sm:p-4">

          {advantages.map((item) => (

            <div
              key={item}
              className="flex items-start gap-2.5"
            >

              <CheckCircle2
                size={17}
                className="mt-0.5 shrink-0 text-emerald-600"
              />

              <span className="text-[12px] leading-6 text-slate-700 sm:text-[13px]">
                {item}
              </span>

            </div>

          ))}

        </div>

      </div>

      <div className="overflow-hidden rounded-xl border border-amber-200 bg-amber-50/50">

        <div className="flex items-center gap-2 bg-amber-100/70 px-3 py-3 font-black text-amber-800 sm:px-4">

          <AlertTriangle
            size={21}
            className="shrink-0"
          />

          <span className="text-[14px] sm:text-[17px]">
            Potential Limitations
          </span>

        </div>

        <div className="space-y-3 p-3 sm:p-4">

          {limitations.map((item) => (

            <div
              key={item}
              className="flex items-start gap-2.5"
            >

              <Info
                size={17}
                className="mt-0.5 shrink-0 text-amber-600"
              />

              <span className="text-[12px] leading-6 text-slate-700 sm:text-[13px]">
                {item}
              </span>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   BROKER DATA
========================================================= */

const BROKER_SLUGS = [
  "exness",
  "xs",
  "equiti",
];

type ArticleBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | null;
  real_account_url: string | null;
};

const brokerDescriptions: Record<string, string> = {
  exness:
    "Provides automatic swap-free status to eligible clients registered from listed Islamic countries, subject to its account policies.",

  xs:
    "Offers swap-free trading arrangements to eligible clients, with exemption periods that may vary between financial instruments.",

  equiti:
    "Offers swap-free account options on selected instruments, subject to regional availability, account conditions and applicable charges.",
};

const brokerPolicies: Record<string, string> = {
  exness: RESEARCH.exness.url,
  xs: RESEARCH.xs.url,
  equiti: RESEARCH.equiti.url,
};

async function getArticleBrokers(): Promise<ArticleBroker[]> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(
        "slug, name, name_en, logo, rating, real_account_url"
      )
      .in("slug", BROKER_SLUGS)
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {
      console.error(
        "Islamic account brokers EN:",
        error.message
      );

      return [];
    }

    const brokers = (data ?? []) as ArticleBroker[];

    return BROKER_SLUGS
      .map((slug) =>
        brokers.find(
          (broker) => broker.slug === slug
        )
      )
      .filter(
        (broker): broker is ArticleBroker =>
          broker !== undefined
      );

  } catch (error) {
    console.error(
      "Islamic account broker request failed:",
      error
    );

    return [];
  }
}

function getSafeAccountUrl(
  url: string | null
) {
  if (!url) return null;

  try {
    const parsed = new URL(url);

    return parsed.protocol === "https:"
      ? parsed.href
      : null;

  } catch {
    return null;
  }
}

/* =========================================================
   BROKER SHOWCASE
========================================================= */

function IslamicBrokerShowcase({
  brokers,
}: {
  brokers: ArticleBroker[];
}) {
  if (!brokers.length) return null;

  return (
    <aside className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="bg-gradient-to-r from-[#102747] to-[#284666] p-4 sm:p-6">

        <div className="flex items-center gap-3">

          <ShieldCheck
            size={25}
            className="shrink-0 text-[#dfb65a]"
          />

          <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[23px]">
            Forex Brokers Offering Islamic Accounts
          </h3>

        </div>

        <p className="!mb-0 !mt-2 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">

          Explore swap-free trading options,
          account eligibility and applicable
          trading conditions.

        </p>

      </div>

      <div className="grid grid-cols-1 gap-2 bg-[#f5f8fc] p-2 sm:grid-cols-3 sm:gap-3 sm:p-4">

        {brokers.map((broker) => {

          const name =
            broker.name_en ||
            broker.name ||
            broker.slug;

          const accountUrl =
            getSafeAccountUrl(
              broker.real_account_url
            );

          return (
            <div
              key={broker.slug}
              className="flex min-w-0 flex-col rounded-[13px] border border-[#dce6ef] bg-white p-2.5 shadow-sm sm:p-4"
            >

              <div className="flex min-w-0 items-center justify-between gap-2 sm:flex-col">

                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className="flex h-[65px] min-w-0 flex-1 items-center justify-center overflow-hidden sm:h-[105px] sm:w-full sm:flex-none lg:h-[120px]"
                >

                  {broker.logo ? (

                    <img
                      src={broker.logo}
                      alt={`${name} broker logo`}
                      loading="lazy"
                      className="!m-0 !block !h-[65px] !w-[155px] !max-w-full !rounded-none object-contain sm:!h-full sm:!w-full"
                      style={{
                        transform:
                          broker.slug === "exness"
                            ? "scale(0.95)"
                            : "scale(1.4)",
                      }}
                    />

                  ) : (

                    <span
                      dir="ltr"
                      className="text-center text-[19px] font-black text-[#102747]"
                    >
                      {name}
                    </span>

                  )}

                </Link>

                <div className="flex h-[46px] w-[80px] shrink-0 items-center justify-center gap-1 rounded-lg border border-blue-100 bg-[#edf4fc] sm:h-[55px] sm:w-full">

                  <span className="text-[17px] text-amber-500">
                    ★
                  </span>

                  <span
                    dir="ltr"
                    className="text-[19px] font-black text-[#176ac8] sm:text-[24px]"
                  >
                    {broker.rating !== null
                      ? Number(
                          broker.rating
                        ).toFixed(2)
                      : "—"}
                  </span>

                  <span
                    dir="ltr"
                    className="text-[10px] text-slate-500"
                  >
                    / 5
                  </span>

                </div>

              </div>

              <div
                dir="ltr"
                className="mt-3 hidden text-center text-[16px] font-black text-[#102747] sm:block"
              >
                {name}
              </div>

              <p className="!my-3 hidden flex-1 text-center text-[11px] leading-6 text-slate-600 sm:block sm:text-[12px]">
                {brokerDescriptions[broker.slug]}
              </p>

              <div className="mb-2 text-center">

                <a
                  href={brokerPolicies[broker.slug]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 text-[10px] font-bold !text-[#176ac8] !no-underline hover:underline sm:text-[11px]"
                >
                  Swap-Free Account Terms

                  <ExternalLink size={12} />

                </a>

              </div>

              <div className="mt-1 grid grid-cols-2 gap-2 sm:mt-auto sm:grid-cols-1">

                {accountUrl && (

                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored nofollow"
                    className="flex min-h-[39px] items-center justify-center rounded-lg bg-[#176ac8] px-2 py-2 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
                  >
                    Open Account
                  </a>

                )}

                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className={`flex min-h-[39px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-2 py-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 ${
                    !accountUrl
                      ? "col-span-2 sm:col-span-1"
                      : ""
                  }`}
                >
                  Broker Review
                </Link>

              </div>

            </div>
          );
        })}

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] p-3 text-[10px] leading-6 text-slate-500 sm:px-5 sm:text-[11px]">

        The brokers shown are selected from the
        Broker Alarab directory and are not a
        ranking of the best Islamic forex brokers.
        Broker Alarab may receive compensation
        through referral links. Account availability,
        swap-free conditions and regulatory protections
        vary by country and contracting entity.

      </div>

    </aside>
  );
}

/* =========================================================
   PRE-OPENING CHECKLIST
========================================================= */

function AccountChecklist() {
  const items = [
    "Is swap-free status available in my country of residence?",
    "Which financial instruments qualify for the exemption?",
    "Does the account have a limited grace period?",
    "Are administrative or holding charges applied instead?",
    "Do spreads and commissions differ from regular accounts?",
    "Can the broker revoke or change the exemption status?",
  ];

  return (
    <Panel
      title="Questions to Check Before Opening an Islamic Account"
      icon={<ClipboardCheck size={22} />}
    >

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">

        {items.map((item) => (

          <div
            key={item}
            className="flex items-start gap-2 rounded-lg border border-[#dce6ef] bg-white px-3 py-2.5 sm:py-3"
          >

            <CheckCircle2
              size={18}
              className="mt-0.5 shrink-0 text-[#176ac8]"
            />

            <span className="text-[11px] font-bold leading-6 text-[#102747] sm:text-[13px]">
              {item}
            </span>

          </div>

        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   COUNTRY BROKER GUIDES
========================================================= */

function CountryBrokerGuides() {
  const countries = [
    {
      name: "Indonesia",
      country: "id",
      href: LINKS.indonesiaBrokers,
    },
    {
      name: "Malaysia",
      country: "my",
      href: LINKS.malaysiaBrokers,
    },
    {
      name: "South Africa",
      country: "za",
      href: LINKS.southAfricaBrokers,
    },
  ];

  return (
    <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-3 sm:p-4">

      <div className="mb-3 flex items-center gap-2">

        <Globe2
          size={21}
          className="shrink-0 text-[#176ac8]"
        />

        <div className="text-[13px] font-black text-[#102747] sm:text-[16px]">
          Forex Broker Guides by Country
        </div>

      </div>

      <div className="grid grid-cols-3 gap-2 sm:gap-3">

        {countries.map((country) => (

          <Link
            key={country.country}
            href={country.href}
            className="group flex min-w-0 flex-col items-center justify-center gap-2 rounded-lg border border-[#dce6ef] bg-white px-2 py-3 !no-underline transition hover:border-blue-300 sm:flex-row sm:justify-between sm:px-4"
          >

            <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">

              <CountryFlag
                country={country.country}
                name={country.name}
              />

              <span className="text-[10px] font-black leading-4 text-[#102747] sm:text-[14px] sm:leading-5">
                {country.name}
              </span>

            </div>

            <ArrowRight
              size={17}
              className="hidden shrink-0 text-[#176ac8] sm:block"
            />

          </Link>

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
      "What is an Islamic trading account?",

    answer:
      "An Islamic trading account is an account or account feature designed to remove traditional overnight swap charges on eligible trading positions. Exemption periods, supported instruments and additional fees depend on the broker's terms.",
  },
  {
    question:
      "Are Islamic trading accounts completely free?",

    answer:
      "No. A swap-free account removes eligible overnight swap charges, but spreads, trading commissions, administrative fees and other account costs may still apply.",
  },
  {
    question:
      "Can I open an Islamic forex account in Malaysia or Indonesia?",

    answer:
      "Some international forex brokers provide swap-free arrangements to eligible clients in Malaysia and Indonesia. Availability depends on the broker, local regulatory requirements, country of residence and contracting entity. Eligibility in one country does not automatically apply to another.",
  },
  {
    question:
      "Are Islamic accounts available on MT4 and MT5?",

    answer:
      "Some forex brokers support Islamic accounts on MetaTrader 4, MetaTrader 5 and other trading platforms. Availability depends on the specific account and broker.",
  },
  {
    question:
      "Can I trade gold using a swap-free account?",

    answer:
      "Some brokers include gold among their swap-free instruments. However, instrument exclusions, grace periods or alternative charges may apply. Swap-free status alone does not determine whether a gold transaction is Sharia-compliant.",
  },
  {
    question:
      "Can I convert a regular forex account into an Islamic account?",

    answer:
      "Some brokers allow existing accounts to be converted through the client portal or customer support. Others automatically apply swap-free status based on residency and account eligibility.",
  },
  {
    question:
      "Can Islamic accounts charge fees after several days?",

    answer:
      "Yes. Depending on the pricing model, a broker may apply administrative fees or resume overnight charges after an instrument's specified grace period. Always check the relevant contract specifications.",
  },
  {
    question:
      "Does a swap-free account make forex trading halal?",

    answer:
      "Removing traditional swaps addresses one aspect of overnight financing, but it does not establish that every transaction is permissible under Islamic law. Contract structure, ownership, settlement, leverage and other fees may also require independent assessment.",
  },
];

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function IslamicTradingAccountsENPage() {

  const brokers = await getArticleBrokers();

  return (
    <ArticleLayout

      language="en"

      slug={SLUG}

      title={ARTICLE.title}

      description={ARTICLE.description}

      category={CATEGORY}

      categoryHref={CATEGORY_HREF}

      subcategory={ARTICLE.subcategory}

      articleType="Trading Account Guide"

      breadcrumbTitle={ARTICLE.shortTitle}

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

            Many international forex brokers
            provide Islamic trading accounts
            to eligible clients who wish to
            avoid traditional overnight interest
            and swap charges on their trading
            positions.

            These arrangements are commonly
            referred to as{" "}

            <Strong>swap-free accounts</Strong>

            .

          </Paragraph>

          <Paragraph>

            Islamic forex accounts are particularly
            relevant to Muslim traders in markets
            such as Indonesia and Malaysia, as
            well as eligible clients in other
            regions where brokers provide
            swap-free trading conditions.

            However, account eligibility and
            available financial instruments
            vary considerably between brokers.

          </Paragraph>

          <Paragraph>

            This Broker Alarab guide explains how
            Islamic trading accounts work, their
            eligibility requirements, how
            administrative fees and grace periods
            affect trading costs, and the key
            differences between swap-free and
            regular forex accounts.

          </Paragraph>

        </>
      }

    >

      {/* ===================================================
          01. WHAT IS AN ISLAMIC ACCOUNT?
      ==================================================== */}

      <ArticleSection
        id="what-is-islamic-account"
        eyebrow="Trading Account Types"
        title="What Is an Islamic Trading Account?"
      >

        <Paragraph>

          An{" "}

          <Strong>Islamic trading account</Strong>

          {" "}is a trading account or account
          feature that removes traditional
          overnight swap charges from eligible
          positions held beyond a broker's
          daily rollover time.

          It is commonly provided to clients
          seeking to avoid interest-related
          overnight financing transactions.

        </Paragraph>

        <AccountSummary />

        <Paragraph>

          In a regular retail forex account,
          positions that remain open beyond
          the daily rollover time may generate
          an overnight financing debit or credit.

          These adjustments, commonly known
          as swaps, reflect factors such as
          interest rates, trade direction,
          contract specifications and broker pricing.

        </Paragraph>

        <Paragraph>

          In an Islamic account, eligible positions
          do not receive or incur traditional
          swaps during the applicable exemption
          period.

          Trading spreads, execution commissions
          and other account conditions may
          continue to apply.

        </Paragraph>

        <Note title="An Islamic account is not necessarily a separate account type">

          Some brokers provide swap-free status as
          an additional feature on existing Standard,
          Raw Spread or Professional accounts.

          Traders may continue using supported
          platforms such as MetaTrader 4 or
          MetaTrader 5 without changing their
          underlying account pricing model.

        </Note>

        <Paragraph>

          For a detailed explanation of
          overnight financing calculations,
          see our guide to{" "}

          <InternalLink href={LINKS.swapFees}>
            forex swap fees and how they are calculated
          </InternalLink>

          .

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          02. ACCOUNT ELIGIBILITY AND REQUIREMENTS
      ==================================================== */}

      <ArticleSection
        id="islamic-account-requirements"
        eyebrow="Account Eligibility"
        title="Islamic Trading Account Requirements"
      >

        <Paragraph>

          Eligibility for an Islamic trading
          account depends on the broker's
          internal policies, country of residence
          and the legal entity through which
          the client registers.

          Some brokers automatically provide
          swap-free accounts to clients from
          listed Islamic countries, while
          others require an application or
          additional eligibility checks.

        </Paragraph>

        <InternationalEligibility />

        <SubHeading>
          Islamic trading accounts in Indonesia and Malaysia
        </SubHeading>

        <Paragraph>

          Indonesia and Malaysia are important
          markets for traders seeking Islamic
          financial arrangements.

          International forex brokers may offer
          swap-free account programmes in these
          markets, but eligibility must be
          confirmed separately for each country.

        </Paragraph>

        <Paragraph>

          For example, Indonesia is included
          in the list of countries eligible
          for automatic swap-free status under
          Exness's published Islamic-country policy.

          Clients in Malaysia and other markets
          should check the relevant local
          conditions rather than assuming
          the same policy applies to them.

        </Paragraph>

        <SubHeading>
          How do you open a swap-free forex account?
        </SubHeading>

        <Paragraph>

          Islamic account registration generally
          follows the standard account-opening
          process, including identity verification,
          residency checks and any additional
          requirements specified by the broker.

        </Paragraph>

        <AccountOpeningSteps />

        <SubHeading>
          Are swap-free accounts available outside Islamic countries?
        </SubHeading>

        <Paragraph>

          Some brokers also offer swap-free
          programmes to eligible clients
          outside Muslim-majority countries.

          Availability in markets such as the
          United Kingdom, Australia, Singapore
          or African countries depends on
          the broker's local legal entity and
          applicable account conditions.

          These programmes may use different
          instrument lists, holding periods
          or eligibility criteria.

        </Paragraph>

        <Note title="Confirm swap-free status before trading">

          A broker advertising Islamic accounts
          does not necessarily provide them
          to every client.

          Check whether the feature is active
          on your own account and review the
          applicable instrument specifications
          and local eligibility conditions.

        </Note>

      </ArticleSection>

      {/* ===================================================
          03. ISLAMIC VS STANDARD ACCOUNT
      ==================================================== */}

      <ArticleSection
        id="islamic-vs-standard"
        eyebrow="Account Comparison"
        title="Islamic vs Standard Trading Accounts"
      >

        <Paragraph>

          The primary difference between an
          Islamic and regular trading account
          is how positions are treated when
          they remain open past the broker's
          daily rollover time.

          Other characteristics, including
          leverage, trading platforms, spreads
          and execution methods, may remain
          similar or vary according to the
          underlying account type.

        </Paragraph>

        <AccountComparison />

        <SubHeading>
          Do Islamic accounts have higher spreads?
        </SubHeading>

        <Paragraph>

          There is no universal rule requiring
          swap-free accounts to have wider
          spreads than regular trading accounts.

          Some brokers maintain the same
          spreads and commissions across both
          account arrangements, while others
          may apply different pricing conditions.

        </Paragraph>

        <Paragraph>

          Understanding how spreads contribute
          to execution costs is important when
          comparing account types.

          See our guides explaining{" "}

          <InternalLink href={LINKS.spread}>
            what a forex spread is
          </InternalLink>

          {" "}and the differences between{" "}

          <InternalLink href={LINKS.spreadTypes}>
            fixed and variable spreads
          </InternalLink>

          .

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          04. ISLAMIC ACCOUNT FEES
      ==================================================== */}

      <ArticleSection
        id="islamic-account-fees"
        eyebrow="Trading Costs"
        title="What Fees Apply to Islamic Trading Accounts?"
      >

        <Paragraph>

          A swap-free account is designed to
          remove traditional overnight swaps
          from eligible positions.

          It does not automatically remove
          all costs associated with trading
          forex, commodities, indices or
          other financial instruments.

          Brokers may use different pricing
          models to structure their Islamic
          account offerings.

        </Paragraph>

        <SwapFreeModels />

        <SubHeading>
          What trading costs can still apply?
        </SubHeading>

        <TradingFeeCards />

        <SubHeading>
          Are there swap-free accounts without administrative fees?
        </SubHeading>

        <Paragraph>

          Yes. Some brokers provide swap-free
          trading arrangements without
          replacement administration charges
          during the applicable exemption period.

          However, the duration of that
          exemption and the instruments included
          may differ substantially.

          Certain products may be exempt
          throughout the holding period,
          while other instruments are subject
          to time-based restrictions.

        </Paragraph>

        <Paragraph>

          This is why an account described
          as Islamic or swap-free should be
          evaluated using its actual trading
          conditions rather than its name alone.

        </Paragraph>

        <Note title="Check whether the broker applies a grace period">

          Depending on the account policy,
          administrative charges or traditional
          overnight fees may begin once the
          specified grace period has expired.

          These charges should be included
          when calculating the total cost
          of holding a position.

        </Note>

      </ArticleSection>

      {/* ===================================================
          05. TRADING COST EXAMPLE
      ==================================================== */}

      <ArticleSection
        id="trading-cost-example"
        eyebrow="Practical Example"
        title="Islamic Account Trading Cost Calculation Example"
      >

        <Paragraph>

          To illustrate how swap-free pricing
          may affect trading costs, consider
          a hypothetical one-standard-lot
          EUR/USD position with an initial
          spread cost of $10.

          Assume the position remains open
          across five rollover units.

          The total cost can vary depending
          on the account's overnight
          financing and administration model.

        </Paragraph>

        <CostExample />

        <Paragraph>

          In the first example, the regular
          account incurs $15 in negative
          overnight swaps in addition to its
          $10 spread cost.

          In the second example, the account
          remains exempt from both swaps
          and replacement holding charges
          throughout the illustrated period.

          The third account applies $8 in
          administrative charges after its
          initial exemption period.

        </Paragraph>

        <Paragraph>

          The comparison demonstrates why
          evaluating total trading costs is
          more informative than considering
          swap charges in isolation.

          It is also worth noting that
          regular accounts may sometimes
          receive positive swaps, whereas
          exempt positions in swap-free
          accounts do not receive these credits.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          06. SUPPORTED FINANCIAL INSTRUMENTS
      ==================================================== */}

      <ArticleSection
        id="supported-instruments"
        eyebrow="Financial Markets"
        title="Which Financial Instruments Are Swap-Free?"
      >

        <Paragraph>

          Islamic account programmes are
          not necessarily limited to forex
          currency pairs.

          Depending on the broker, swap-free
          treatment may also be available
          on precious metals, commodities,
          selected indices and other
          financial instruments.

          However, the list of eligible
          instruments varies considerably.

        </Paragraph>

        <EligibleInstruments />

        <SubHeading>
          Gold trading through Islamic accounts
        </SubHeading>

        <Paragraph>

          Gold is an important instrument
          for traders researching swap-free
          accounts, particularly those
          maintaining positions beyond
          a single trading day.

          Some brokers include XAU/USD in
          their swap-free programmes, while
          others apply instrument-specific
          holding periods or additional
          charges.

        </Paragraph>

        <Paragraph>

          It is also important to distinguish
          between leveraged gold CFDs and
          ownership of physical gold.

          These products differ in terms
          of ownership rights, contract
          structure, trading costs and
          risk exposure.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          07. ADVANTAGES AND LIMITATIONS
      ==================================================== */}

      <ArticleSection
        id="advantages-disadvantages"
        eyebrow="Account Features"
        title="Advantages and Limitations of Islamic Accounts"
      >

        <Paragraph>

          The main feature of an Islamic
          trading account is the removal
          of traditional overnight swaps
          on eligible positions.

          This makes swap-free arrangements
          relevant to traders seeking to
          avoid these interest-related
          financing adjustments.

          Nevertheless, the account's
          limitations and pricing structure
          remain important.

        </Paragraph>

        <ProsAndCons />

        <SubHeading>
          Do day traders need a swap-free account?
        </SubHeading>

        <Paragraph>

          Traders who open and close their
          positions before the broker's
          daily rollover time generally do
          not incur overnight swaps on
          those positions in regular accounts.

          The difference in overnight
          financing becomes more noticeable
          when positions remain open across
          one or more rollover periods.

        </Paragraph>

        <Note title="Swap-free status does not reduce market risk automatically">

          Removing overnight swaps does not
          eliminate price fluctuations, margin
          requirements or potential trading losses.

          Islamic accounts can still involve
          leveraged products and the risks
          discussed in our guide to{" "}

          <InternalLink href={LINKS.leverage}>
            high-leverage trading risks
          </InternalLink>

          .

        </Note>

      </ArticleSection>

      {/* ===================================================
          08. BROKERS OFFERING ISLAMIC ACCOUNTS
      ==================================================== */}

      <ArticleSection
        id="islamic-account-brokers"
        eyebrow="Forex Brokers"
        title="Forex Brokers That Offer Islamic Trading Accounts"
      >

        <Paragraph>

          Various international forex brokers
          offer Islamic accounts or swap-free
          arrangements to eligible clients.

          Their programmes can differ in
          terms of activation requirements,
          financial instruments, exemption
          periods and administrative charges.

          The following companies are covered
          in the Broker Alarab broker directory.

        </Paragraph>

        <IslamicBrokerShowcase brokers={brokers} />

        <SubHeading>
          How to evaluate a swap-free forex broker
        </SubHeading>

        <Paragraph>

          Swap-free status is only one aspect
          of a broker's trading conditions.

          Regulatory authorisation, the
          contracting legal entity, client
          fund protection and withdrawal
          policies remain important when
          assessing an account.

          For further information, see
          our guides on{" "}

          <InternalLink href={LINKS.license}>
            verifying a forex broker's licence
          </InternalLink>

          {" "}and{" "}

          <InternalLink href={LINKS.clientFunds}>
            how forex brokers protect client funds
          </InternalLink>

          .

        </Paragraph>

        <AccountChecklist />

        <CountryBrokerGuides />

        <Paragraph>

          You can also use the Broker Alarab{" "}

          <InternalLink href={LINKS.compare}>
            forex broker comparison tool
          </InternalLink>

          {" "}to explore differences in trading
          accounts, pricing, regulation,
          platforms and other account features.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          09. SHARIA AND SWAP-FREE ACCOUNTS
      ==================================================== */}

      <ArticleSection
        id="islamic-account-sharia"
        eyebrow="Islamic Finance Considerations"
        title="Are Islamic Trading Accounts Sharia-Compliant?"
      >

        <Paragraph>

          Forex brokers commonly use the
          term Islamic account to describe
          trading arrangements that remove
          traditional overnight interest
          and swap charges from eligible
          positions.

          These programmes are designed
          to accommodate clients who wish
          to avoid paying or receiving
          interest-related overnight
          financing adjustments.

        </Paragraph>

        <Paragraph>

          However, eliminating overnight
          swaps does not automatically
          establish that every transaction
          within the account complies with
          Islamic finance principles.

          Other considerations may include
          contractual structure, ownership,
          settlement, leverage, underlying
          assets and the nature of alternative
          administrative charges.

        </Paragraph>

        <div className="!my-5 flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50/70 p-3 sm:p-5">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#176ac8] sm:h-12 sm:w-12">

            <Scale size={24} />

          </div>

          <div className="min-w-0">

            <div className="text-[14px] font-black text-[#102747] sm:text-[17px]">
              Swap-Free Status and Religious Compliance
            </div>

            <div className="mt-1 text-[12px] leading-6 text-slate-700 sm:text-[13px]">

              Broker Alarab explains the financial
              and technical characteristics of
              Islamic trading accounts but does
              not provide religious rulings.

              The suitability of a particular
              transaction requires consideration
              of its specific contractual terms.
              Independent guidance from a qualified
              Islamic finance specialist may help
              clarify these considerations.

            </div>

          </div>

        </div>

        <Paragraph>

          An account being described as Islamic
          should not be interpreted as a guarantee
          of profitability, lower market risk
          or protection against trading losses.

          Trading outcomes continue to depend
          on financial market conditions,
          position exposure and execution costs.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          10. FREQUENTLY ASKED QUESTIONS
      ==================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Islamic Trading Account FAQs"
      >

        <div className="!my-5 rounded-[15px] border border-[#dce6ef] bg-[#fcfdff] p-3 sm:p-6">

          {FAQs.map((faq) => (

            <FAQItem
              key={faq.question}
              question={faq.question}
            >
              {faq.answer}
            </FAQItem>

          ))}

        </div>

        <div className="!mt-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/60 p-3 sm:p-4">

          <AlertTriangle
            size={21}
            className="mt-0.5 shrink-0 text-amber-700"
          />

          <div className="min-w-0">

            <div className="text-[13px] font-black text-[#102747] sm:text-[14px]">
              Trading Risk Disclosure
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

              Broker Alarab provides educational
              information and broker comparisons,
              not personalised investment advice
              or religious rulings.

              Islamic account conditions vary
              by broker, contracting legal entity
              and country of residence.

              Leveraged forex and CFD trading
              involves substantial risk and
              may result in the loss of
              invested capital.

            </div>

          </div>

        </div>

      </ArticleSection>

    </ArticleLayout>
  );
}