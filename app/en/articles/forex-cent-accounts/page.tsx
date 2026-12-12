import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  ArrowLeftRight,
  ExternalLink,
  Calculator,
  Wallet,
  Coins,
  DollarSign,
  TrendingUp,
  TrendingDown,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Info,
  Scale,
  Target,
  Activity,
  BarChart3,
  BookOpen,
  Layers3,
  Monitor,
  Clock3,
  Settings2,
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

import CentAccountCalculator from "./CentAccountCalculator";

/* =========================================================
   BROKER ALARAB
   ENGLISH ARTICLE — FOREX CENT ACCOUNTS
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "forex-cent-accounts";

const HERO_IMAGE =
  "/articles/forex-cent-accounts.webp";

const CATEGORY = "Trading Guides";

const CATEGORY_HREF = "/en/articles";

/* =========================================================
   ARTICLE INFORMATION
========================================================= */

const ARTICLE = {
  title:
    "Forex Cent Accounts: Pros and Cons",

  seoTitle:
    "Forex Cent Accounts: Pros and Cons",

  shortTitle:
    "Forex Cent Accounts",

  titleMain:
    "Forex Cent Accounts:",

  titleHighlight:
    "Pros and Cons",

  description:
    "Learn how forex cent accounts work, calculate cent lot sizes and pip values, compare Cent, Micro and Standard accounts, and explore their advantages, risks and trading costs.",

  subcategory:
    "Trading Guides",

  articleType:
    "Forex Trading Account Guide",

  breadcrumb:
    "Forex Cent Accounts",

  author:
    "Broker Alarab Editorial Team",

  published:
    "2026-12-11",

  modified:
    "2026-12-11",

  heroAlt:
    "Forex cent account guide showing US cents, dollar balances, forex lot sizes and small trading account advantages and disadvantages",

  heroCaption:
    "Forex cent accounts allow traders to use real money with smaller contract sizes, but they do not eliminate leverage or market risks.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  centAccounts:
    "/en/best-brokers/accounts/cent",

  standardAccounts:
    "/en/best-brokers/accounts/standard",

  brokers:
    "/en/brokers",

  compare:
    "/en/compare",

  compareAccounts:
    "/en/compare-accounts",

  bestBrokers:
    "/en/best-brokers",

  licenses:
    "/en/licenses",

  tools:
    "/en/tools",

  lotCalculator:
    "/en/tools/lot-size-calculator",

  leverageCalculator:
    "/en/tools/leverage-calculator",

  lotGuide:
    "/en/learn-trading/lot",

  leverageGuide:
    "/en/learn-trading/leverage",

  economicCalendar:
    "/en/tools/economic-calendar",

  marketHours:
    "/en/tools/market-hours",

  learnTrading:
    "/en/learn-trading",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const RESEARCH = {
  exness:
    "https://get.exness.help/hc/en-us/articles/17537782786588-Standard-Cent-account",

  exnessDeposit:
    "https://get.exness.help/hc/en-us/articles/360011554840-What-is-the-minimum-amount-needed-to-start-trading",

  xs:
    "https://www.xs.com/en/accounts/account-types/preferred/cent-account/",

  hfm:
    "https://www.hfm.com/int/en/trading-accounts/cent-account",

  ultima:
    "https://www.ultimamarkets.com/account-types/",

  equiti:
    "https://www.equiti.com/sc-en/accounts/",

  equitiHelp:
    "https://equitigroup2.my.site.com/equitiseychelleshelpcenter/s/article/What-are-the-difference-between-the-accounts-1749143597467?language=en_US",
};

const sources = [
  {
    title:
      "Exness Help Center – Standard Cent Account Specifications",
    url: RESEARCH.exness,
  },
  {
    title:
      "Exness Help Center – Minimum Deposit and Trading Requirements",
    url: RESEARCH.exnessDeposit,
  },
  {
    title:
      "XS – Official Cent Account Specifications",
    url: RESEARCH.xs,
  },
  {
    title:
      "HFM – Cent Account and Contract Specifications",
    url: RESEARCH.hfm,
  },
  {
    title:
      "Ultima Markets – Trading Account Types and Cent Account Specifications",
    url: RESEARCH.ultima,
  },
  {
    title:
      "Equiti – Trading Account Types and Micro Accounts",
    url: RESEARCH.equiti,
  },
  {
    title:
      "Equiti Help Center – Differences Between Trading Accounts",
    url: RESEARCH.equitiHelp,
  },
];

/* =========================================================
   BROKER SELECTION
========================================================= */

const BROKER_GROUP_ONE = [
  {
    name: "Exness",

    aliases: ["exness"],

    account: "Standard Cent",

    currency: "USC",

    description:
      "A cent-denominated live account designed for smaller trading volumes, with account balances displayed in US cents.",

    source: RESEARCH.exness,

    type: "cent",
  },
  {
    name: "XS",

    aliases: [
      "xs",
      "xs-com",
      "xscom",
    ],

    account: "Cent",

    currency: "USC",

    description:
      "A dedicated cent account that differs from the broker's separately available Micro account.",

    source: RESEARCH.xs,

    type: "cent",
  },
  {
    name: "HFM",

    aliases: [
      "hfm",
      "hotforex",
      "hf-markets",
      "hfmarkets",
    ],

    account: "Cent",

    currency: "USC",

    description:
      "A cent account with a published forex contract size of 1,000 currency units per lot.",

    source: RESEARCH.hfm,

    type: "cent",
  },
] as const;

const BROKER_GROUP_TWO = [
  {
    name: "Ultima Markets",

    aliases: [
      "ultima-markets",
      "ultimamarkets",
      "ultima",
    ],

    account: "ECN Cent",

    currency: "USC",

    description:
      "A cent-denominated account with a spread and commission-based pricing structure, subject to the applicable account specifications.",

    source: RESEARCH.ultima,

    type: "cent",
  },
  {
    name: "Equiti",

    aliases: [
      "equiti",
      "equiti-group",
      "equitigroup",
    ],

    account: "Micro",

    currency: "USD",

    description:
      "A Micro account available in selected markets, presented as a small-account alternative rather than a cent-denominated account.",

    source: RESEARCH.equiti,

    type: "micro",
  },
] as const;

/* =========================================================
   BROKER TYPES
========================================================= */

type Broker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

type BrokerSelection = {
  name: string;
  aliases: readonly string[];
  account: string;
  currency: string;
  description: string;
  source: string;
  type: "cent" | "micro";
};

type PreparedBroker = Broker & {
  displayName: string;
  account: string;
  currency: string;
  description: string;
  source: string;
  type: "cent" | "micro";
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

function selectBrokerGroup(
  brokers: Broker[],
  group: readonly BrokerSelection[]
): PreparedBroker[] {
  return group
    .map((item) => {
      const broker = brokers.find(
        (broker) => {
          const slug =
            normalizeName(broker.slug);

          const name =
            normalizeName(broker.name);

          const nameEn =
            normalizeName(broker.name_en);

          const selectedName =
            normalizeName(item.name);

          return (
            Boolean(broker.slug) &&
            (
              item.aliases.some(
                (alias) =>
                  normalizeName(alias) === slug
              ) ||
              name === selectedName ||
              nameEn === selectedName
            )
          );
        }
      );

      if (!broker) {
        return null;
      }

      return {
        ...broker,

        displayName: item.name,

        account: item.account,

        currency: item.currency,

        description: item.description,

        source: item.source,

        type: item.type,
      };
    })
    .filter(
      (broker): broker is PreparedBroker =>
        broker !== null
    );
}

/* =========================================================
   SINGLE SUPABASE REQUEST
========================================================= */

async function getBrokerGroups(): Promise<{
  firstGroup: PreparedBroker[];
  secondGroup: PreparedBroker[];
}> {
  try {
    const supabase =
      await createClient();

    const { data, error } =
      await supabase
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
        "[Forex Cent Accounts EN]",
        error.message
      );

      return {
        firstGroup: [],
        secondGroup: [],
      };
    }

    const brokers =
      (data ?? []) as Broker[];

    const firstGroup =
      selectBrokerGroup(
        brokers,
        BROKER_GROUP_ONE
      );

    const usedSlugs = new Set(
      firstGroup.map(
        (broker) => broker.slug
      )
    );

    const secondGroup =
      selectBrokerGroup(
        brokers,
        BROKER_GROUP_TWO
      ).filter(
        (broker) =>
          !usedSlugs.has(broker.slug)
      );

    return {
      firstGroup,
      secondGroup,
    };
  } catch (error) {
    console.error(
      "[Forex Cent Accounts EN]",
      error
    );

    return {
      firstGroup: [],
      secondGroup: [],
    };
  }
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "What is a cent account in forex trading?",

    answer:
      "A forex cent account is a live trading account in which balances, profits and losses are displayed in cents rather than full currency units. A USD 10 deposit appears as 1,000 USC in a US cent-denominated account. Cent accounts also commonly support smaller contract sizes than conventional standard accounts.",
  },
  {
    question:
      "How much is 1,000 cents in a forex account?",

    answer:
      "A balance of 1,000 US cents equals 10 US dollars. Similarly, 10,000 USC equals USD 100. Divide the cent balance by 100 to calculate its dollar equivalent, excluding any applicable fees or currency conversion costs.",
  },
  {
    question:
      "What is one lot in a forex cent account?",

    answer:
      "Many forex cent accounts use a contract size of 1,000 base currency units per cent lot. This equals 0.01 standard lots when the standard contract size is 100,000 units. However, contract specifications vary between brokers and trading instruments.",
  },
  {
    question:
      "How much is one pip worth in a cent account?",

    answer:
      "For EUR/USD, assuming a contract size of 1,000 units per cent lot, one pip is worth USD 0.10 or 10 USC at a position size of one cent lot. At 0.10 cent lots, one pip is worth USD 0.01. Actual pip values depend on contract size, currency pair and account currency.",
  },
  {
    question:
      "What is the difference between a cent account and a micro account?",

    answer:
      "A cent account normally displays balances in cents, while a Micro account may display balances in full US dollars or another currency. Micro accounts generally provide access to smaller trading volumes, but the name does not guarantee cent denomination or a specific contract size.",
  },
  {
    question:
      "Are forex cent accounts suitable for beginners?",

    answer:
      "Cent accounts may allow beginners to experience live trading with smaller position sizes after learning on a demo account. However, leveraged forex trading involves financial risk, and a cent account does not prevent losses or guarantee trading success.",
  },
  {
    question:
      "Can I trade gold on a cent account?",

    answer:
      "Some forex brokers offer gold trading on their cent accounts. Availability depends on the broker, trading platform and regulated entity. Traders must check the actual gold contract size and minimum trading volume because forex pip-value formulas do not automatically apply to gold.",
  },
  {
    question:
      "Can I withdraw profits from a forex cent account?",

    answer:
      "Cent accounts use real money, so available funds can generally be withdrawn subject to broker conditions, verification requirements and payment rules. A profit of 500 USC is equivalent to USD 5 before applicable withdrawal fees or currency conversion costs.",
  },
  {
    question:
      "What are the disadvantages of forex cent accounts?",

    answer:
      "Potential disadvantages include limited trading instruments, different spreads or commissions, broker-specific execution conditions and confusion between cents and dollars. Small account balances can also encourage excessive leverage or overtrading.",
  },
  {
    question:
      "Which forex brokers offer cent accounts?",

    answer:
      "Exness, XS, HFM and Ultima Markets publish specifications for cent-denominated accounts. Availability varies according to country and regulated entity. Equiti also offers a Micro account in selected markets, which is a small-account alternative rather than a true cent-denominated account.",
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
    "Forex Cent Accounts",
    "Forex Trading Accounts",
    "Micro Accounts",
    "Forex Lot Size",
    "Pip Value",
    "Risk Management",
    "Forex Education",
    "Small Trading Accounts",
  ],

  keywords: [
    "forex cent accounts",
    "forex cent account",
    "what is a cent account in forex",
    "cent account pros and cons",
    "cent account advantages and disadvantages",
    "how does a forex cent account work",
    "cent account lot size",
    "cent account pip value",
    "cent account calculator",
    "forex cent account calculator",
    "cent account profit calculator",
    "cent account vs standard account",
    "cent account vs micro account",
    "cent account vs demo account",
    "forex cent account for beginners",
    "how to calculate cent lot size",
    "how to calculate profit in cent account",
    "1000 cents to dollars",
    "10000 USC to USD",
    "USC forex account",
    "gold trading cent account",
    "forex cent account brokers",
    "small forex trading account",
    "cent lot trading",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Forex Cent Accounts",
    },
    {
      "@type": "Thing",
      name: "Foreign Exchange Market",
    },
    {
      "@type": "Thing",
      name: "Forex Micro Accounts",
    },
    {
      "@type": "Thing",
      name: "Forex Lot Size",
    },
    {
      "@type": "Thing",
      name: "Pip Value",
    },
    {
      "@type": "Thing",
      name: "Trading Risk Management",
    },
    {
      "@type": "Thing",
      name: "Financial Leverage",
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
    id: "what-is-cent-account",
    label: "What Is a Forex Cent Account?",
  },
  {
    id: "how-cent-accounts-work",
    label: "How Do Cent Accounts Work?",
  },
  {
    id: "cent-balance",
    label: "Converting Cents to US Dollars",
  },
  {
    id: "cent-lot-size",
    label: "Cent Lot Size and Pip Value",
  },
  {
    id: "cent-brokers",
    label: "Forex Brokers Offering Cent Accounts",
  },
  {
    id: "cent-account-benefits",
    label: "Advantages of Cent Accounts",
  },
  {
    id: "cent-account-disadvantages",
    label: "Disadvantages of Cent Accounts",
  },
  {
    id: "account-types-comparison",
    label: "Cent vs Micro vs Standard vs Demo",
  },
  {
    id: "cent-profit-loss",
    label: "Profit, Loss and Cent Account Calculator",
  },
  {
    id: "gold-cent-account",
    label: "Trading Gold on a Cent Account",
  },
  {
    id: "scalping-and-ea",
    label: "Scalping and Automated Trading",
  },
  {
    id: "cent-account-deposit",
    label: "Minimum Deposit and Trading Capital",
  },
  {
    id: "cent-account-risk",
    label: "Leverage and Risk Management",
  },
  {
    id: "compare-cent-brokers",
    label: "How to Compare Cent Account Brokers",
  },
  {
    id: "moving-to-standard",
    label: "Moving to a Standard Account",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
  {
    id: "conclusion",
    label: "Conclusion",
  },
  {
    id: "sources",
    label: "Sources and References",
  },
];

/* =========================================================
   SHARED UI HELPERS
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

function ExternalSource({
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
      className="inline-flex items-center gap-1 font-bold !text-[#176ac8] !no-underline hover:!underline"
    >
      {children}

      <ExternalLink
        size={12}
        className="shrink-0"
      />

    </a>
  );
}

function Value({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      dir="ltr"
      className={`inline-block whitespace-nowrap font-black tabular-nums ${className}`}
    >
      {children}
    </span>
  );
}

function SourceCaption({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="mt-3 flex items-start gap-2 text-[10px] !leading-5 text-slate-500 sm:text-[12px]">

      <Info
        size={15}
        className="mt-0.5 shrink-0 text-[#176ac8]"
      />

      <div className="min-w-0 flex-1">
        {children}
      </div>

    </div>
  );
}

/* =========================================================
   SHARED PANEL
========================================================= */

function Panel({
  title,
  subtitle,
  icon: Icon = Wallet,
  children,
}: {
  title: string;
  subtitle?: string;
  icon?: typeof Wallet;
  children: ReactNode;
}) {
  return (
    <div className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <Icon
          size={27}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0">

          <div className="text-[15px] font-black !leading-7 !text-white sm:text-[20px]">
            {title}
          </div>

          {subtitle && (
            <div className="mt-1 text-[10px] leading-5 text-slate-300 sm:text-[12px]">
              {subtitle}
            </div>
          )}

        </div>

      </div>

      {children}

    </div>
  );
}

/* =========================================================
   CENT ACCOUNT QUICK SUMMARY
========================================================= */

function CentAccountSummary() {
  const items = [
    {
      title: "Account Currency",

      value: "USC",

      description:
        "US cents instead of full US dollars",

      icon: Coins,
    },
    {
      title: "Monetary Value",

      value: "100 USC = $1",

      description:
        "A larger displayed balance does not increase capital",

      icon: DollarSign,
    },
    {
      title: "Common Contract Size",

      value: "1,000",

      description:
        "Base currency units per cent lot",

      icon: Layers3,
    },
    {
      title: "Account Type",

      value: "Live Account",

      description:
        "Real funds and actual trading profits or losses",

      icon: Wallet,
    },
  ];

  return (
    <Panel
      title="Forex Cent Accounts at a Glance"
      subtitle="The key characteristics of cent-denominated trading accounts"
      icon={Wallet}
    >

      <div className="grid grid-cols-2 gap-2 bg-[#f5f8fc] p-3 sm:gap-4 sm:p-4">

        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-5"
            >

              <div className="flex items-center gap-2 sm:gap-3">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] sm:h-11 sm:w-11">

                  <Icon
                    size={23}
                    className="text-[#176ac8]"
                  />

                </div>

                <div className="min-w-0 text-[11px] font-black text-[#102747] sm:text-[15px]">
                  {item.title}
                </div>

              </div>

              <div className="mt-4 text-center text-[18px] font-black leading-8 text-[#176ac8] sm:text-[27px]">
                {item.value}
              </div>

              <div className="mt-2 flex-1 text-center text-[10px] leading-5 text-slate-500 sm:text-[12px]">
                {item.description}
              </div>

            </div>
          );
        })}

      </div>

      <div className="border-t border-[#dce6ef] bg-white px-3 pb-3 sm:px-4">

        <SourceCaption>
          Contract specifications vary by broker
          and financial instrument. The 1,000-unit
          contract size is a common example,
          not a universal industry requirement.
        </SourceCaption>

      </div>

    </Panel>
  );
}

/* =========================================================
   BALANCE VISUAL COMPARISON
========================================================= */

function BalanceComparison() {
  return (
    <Panel
      title="What Happens When You Deposit $50?"
      subtitle="The same capital displayed in two different units"
      icon={ArrowLeftRight}
    >

      <div className="grid grid-cols-2 gap-2 bg-[#f5f8fc] p-3 sm:gap-4 sm:p-5">

        <div className="rounded-xl border border-[#dce6ef] bg-white p-3 text-center sm:p-5">

          <div className="text-[12px] font-black text-[#102747] sm:text-[16px]">
            Standard Account
          </div>

          <div className="mt-1 text-[11px] text-slate-500">
            Dollar Balance
          </div>

          <Value className="mt-5 text-[32px] text-[#176ac8] sm:text-[48px]">
            $50
          </Value>

          <div className="mt-2 text-[11px] font-bold text-slate-500">
            USD
          </div>

          <div className="mt-4 rounded-lg bg-[#edf4fc] px-2 py-3 text-[11px] font-bold text-[#176ac8] sm:text-[13px]">
            Actual Value: $50
          </div>

        </div>

        <div className="rounded-xl border border-[#c9e6da] bg-white p-3 text-center sm:p-5">

          <div className="text-[12px] font-black text-[#102747] sm:text-[16px]">
            Cent Account
          </div>

          <div className="mt-1 text-[11px] text-slate-500">
            Cent Balance
          </div>

          <Value className="mt-5 text-[32px] text-[#14876b] sm:text-[48px]">
            5,000
          </Value>

          <div className="mt-2 text-[11px] font-bold text-slate-500">
            USC
          </div>

          <div className="mt-4 rounded-lg bg-[#edf8f4] px-2 py-3 text-[11px] font-bold text-[#14876b] sm:text-[13px]">
            Actual Value: $50
          </div>

        </div>

      </div>

      <div className="flex items-center justify-center gap-2 border-t border-[#dce6ef] bg-white px-3 py-4 text-center">

        <CheckCircle2
          size={21}
          className="shrink-0 text-[#14876b]"
        />

        <span className="text-[12px] font-black text-[#102747] sm:text-[15px]">
          Both accounts contain exactly the same monetary value
        </span>

      </div>

    </Panel>
  );
}

/* =========================================================
   HOW CENT ACCOUNTS WORK
========================================================= */

function CentAccountSteps() {
  const steps = [
    {
      number: "01",

      title: "Deposit Real Funds",

      description:
        "Fund the account according to the broker's available payment methods and deposit requirements.",

      icon: Wallet,
    },
    {
      number: "02",

      title: "Balance Conversion",

      description:
        "Each US dollar is displayed as 100 US cents when the account currency is USC.",

      icon: Coins,
    },
    {
      number: "03",

      title: "Select a Position Size",

      description:
        "Determine the trading volume using contract size, pip value, account equity and stop-loss distance.",

      icon: Layers3,
    },
    {
      number: "04",

      title: "Calculate Trading Results",

      description:
        "Trading profits and losses are recorded in cents according to the outcome and costs of each position.",

      icon: Activity,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {steps.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.number}
            className="rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-4"
          >

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#102747]">

                <Icon
                  size={23}
                  className="text-[#e8bd64]"
                />

              </div>

              <div className="min-w-0 flex-1">

                <div className="text-[14px] font-black text-[#102747] sm:text-[16px]">
                  {item.title}
                </div>

                <div className="mt-1 text-[10px] text-slate-500">
                  Step {item.number}
                </div>

              </div>

              <span className="text-[24px] font-black text-[#c4d5e6]">
                {item.number}
              </span>

            </div>

            <div className="mt-3 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {item.description}
            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   CENT CONVERSION TABLE
========================================================= */

const CONVERSION_AMOUNTS = [
  1,
  5,
  10,
  25,
  50,
  100,
  250,
  500,
  1000,
];

function CentConversionTable() {
  return (
    <Panel
      title="US Dollar to Cent Conversion Table"
      subtitle="USD to USC"
      icon={Calculator}
    >

      <table className="!m-0 w-full border-collapse text-center">

        <thead className="bg-[#edf4fc]">

          <tr>

            <th className="px-2 py-3 text-[12px] text-[#102747]">
              Deposit in USD
            </th>

            <th className="px-2 py-3 text-[12px] text-[#102747]">
              Cent Account Balance
            </th>

          </tr>

        </thead>

        <tbody>

          {CONVERSION_AMOUNTS.map(
            (amount, index) => (
              <tr
                key={amount}
                className={`border-t border-[#dce6ef] ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f5f8fc]"
                }`}
              >

                <td className="px-2 py-3">

                  <Value className="text-[15px] text-[#176ac8] sm:text-[18px]">
                    ${amount.toLocaleString("en-US")}
                  </Value>

                </td>

                <td className="px-2 py-3">

                  <Value className="text-[15px] text-[#14876b] sm:text-[18px]">
                    {(amount * 100).toLocaleString("en-US")} USC
                  </Value>

                </td>

              </tr>
            )
          )}

        </tbody>

      </table>

      <div className="grid grid-cols-1 gap-2 border-t border-[#dce6ef] bg-[#edf4fc] p-3 sm:grid-cols-2">

        <div className="rounded-lg bg-white p-3 text-center">

          <div className="text-[11px] font-bold text-slate-500">
            Dollars to Cents
          </div>

          <Value className="mt-2 text-[19px] text-[#176ac8]">
            USD × 100
          </Value>

        </div>

        <div className="rounded-lg bg-white p-3 text-center">

          <div className="text-[11px] font-bold text-slate-500">
            Cents to Dollars
          </div>

          <Value className="mt-2 text-[19px] text-[#14876b]">
            USC ÷ 100
          </Value>

        </div>

      </div>

    </Panel>
  );
}

/* =========================================================
   LOT SIZE COMPARISON
========================================================= */

const LOT_SIZES = [
  {
    volume: "1.00",
    standardUnits: 100000,
    centUnits: 1000,
    standardPip: 10,
    centPip: 0.1,
  },
  {
    volume: "0.50",
    standardUnits: 50000,
    centUnits: 500,
    standardPip: 5,
    centPip: 0.05,
  },
  {
    volume: "0.10",
    standardUnits: 10000,
    centUnits: 100,
    standardPip: 1,
    centPip: 0.01,
  },
  {
    volume: "0.01",
    standardUnits: 1000,
    centUnits: 10,
    standardPip: 0.1,
    centPip: 0.001,
  },
];

function LotSizeVisual() {
  return (
    <div className="!my-6 rounded-[17px] border border-[#dce6ef] bg-white p-3 sm:p-5">

      <div className="flex items-center gap-3">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc]">

          <Layers3
            size={25}
            className="text-[#176ac8]"
          />

        </div>

        <div>

          <div className="text-[15px] font-black text-[#102747] sm:text-[19px]">
            Standard Lot vs Cent Lot
          </div>

          <div className="mt-1 text-[10px] text-slate-500 sm:text-[12px]">
            Comparing underlying base currency units
          </div>

        </div>

      </div>

      <div className="mt-6 space-y-5">

        {[
          {
            name: "Standard Lot",

            label: "100,000 base currency units",

            value: "100,000",

            color: "#176ac8",

            width: "100%",
          },
          {
            name: "Mini Lot",

            label: "10,000 base currency units",

            value: "10,000",

            color: "#587fa9",

            width: "10%",
          },
          {
            name: "Cent Lot",

            label: "1,000 units in this example",

            value: "1,000",

            color: "#14876b",

            width: "1%",
          },
        ].map((item) => (
          <div key={item.name}>

            <div className="mb-2 flex items-center justify-between gap-3">

              <div>

                <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
                  {item.name}
                </div>

                <div className="mt-1 text-[10px] text-slate-500">
                  {item.label}
                </div>

              </div>

              <Value className="text-[20px] text-[#102747] sm:text-[26px]">
                {item.value}
              </Value>

            </div>

            <div className="h-6 overflow-hidden rounded-md bg-[#edf2f7] sm:h-9">

              <div
                className="h-full rounded-md"
                style={{
                  width: item.width,

                  backgroundColor:
                    item.color,
                }}
              />

            </div>

          </div>
        ))}

      </div>

      <div className="mt-5 flex items-center justify-between gap-3 rounded-xl bg-[#edf8f4] p-4">

        <div>

          <div className="text-[12px] font-black text-[#14876b] sm:text-[15px]">
            Cent Lot Relative to Standard Lot
          </div>

          <div className="mt-1 text-[10px] text-slate-500">
            Based on the illustrative contract specifications
          </div>

        </div>

        <Value className="text-[30px] text-[#14876b] sm:text-[38px]">
          1%
        </Value>

      </div>

      <SourceCaption>
        This comparison assumes a standard
        contract of 100,000 units and a cent
        contract of 1,000 units. See{" "}

        <ExternalSource href={RESEARCH.exness}>
          Exness
        </ExternalSource>

        {" "}and{" "}

        <ExternalSource href={RESEARCH.hfm}>
          HFM
        </ExternalSource>

        {" "}for examples of published
        cent account contract specifications.
      </SourceCaption>

    </div>
  );
}

/* =========================================================
   PIP VALUE TABLE
========================================================= */

function PipValueTable() {
  function formatPip(value: number) {
    return value < 0.01
      ? value.toFixed(3)
      : value.toFixed(2);
  }

  return (
    <Panel
      title="Cent Account Pip Value Comparison"
      subtitle="EUR/USD — monetary value per pip"
      icon={BarChart3}
    >

      <div className="hidden sm:block">

        <table className="!m-0 w-full border-collapse text-center">

          <thead className="bg-[#edf4fc]">

            <tr>

              {[
                "Platform Volume",
                "Standard Units",
                "Standard Pip Value",
                "Cent Units",
                "Cent Pip Value",
              ].map((heading) => (
                <th
                  key={heading}
                  className="px-2 py-3 text-[11px] text-[#102747]"
                >
                  {heading}
                </th>
              ))}

            </tr>

          </thead>

          <tbody>

            {LOT_SIZES.map((item, index) => (
              <tr
                key={item.volume}
                className={`border-t border-[#dce6ef] ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f5f8fc]"
                }`}
              >

                <td className="px-2 py-4">

                  <Value className="text-[14px] text-[#102747]">
                    {item.volume}
                  </Value>

                </td>

                <td className="px-2 py-4 text-[12px] font-bold text-slate-600">
                  {item.standardUnits.toLocaleString("en-US")}
                </td>

                <td className="px-2 py-4">

                  <Value className="text-[15px] text-[#176ac8]">
                    ${formatPip(item.standardPip)}
                  </Value>

                </td>

                <td className="px-2 py-4 text-[12px] font-bold text-slate-600">
                  {item.centUnits.toLocaleString("en-US")}
                </td>

                <td className="px-2 py-4">

                  <Value className="text-[15px] text-[#14876b]">
                    ${formatPip(item.centPip)}
                  </Value>

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

      <div className="space-y-3 bg-[#f5f8fc] p-3 sm:hidden">

        {LOT_SIZES.map((item) => (
          <div
            key={item.volume}
            className="overflow-hidden rounded-lg border border-[#dce6ef] bg-white"
          >

            <div className="flex items-center justify-between bg-[#edf4fc] px-3 py-2.5">

              <span className="text-[11px] font-black text-[#102747]">
                Trading Volume
              </span>

              <Value className="text-[15px] text-[#102747]">
                {item.volume} Lot
              </Value>

            </div>

            <div className="grid grid-cols-2 divide-x divide-[#dce6ef] p-3 text-center">

              <div className="min-w-0 px-1">

                <div className="text-[10px] font-bold text-slate-500">
                  Standard Account
                </div>

                <Value className="mt-2 text-[21px] text-[#176ac8]">
                  ${formatPip(item.standardPip)}
                </Value>

                <div className="mt-2 text-[10px] text-slate-500">
                  {item.standardUnits.toLocaleString("en-US")} units
                </div>

              </div>

              <div className="min-w-0 px-1">

                <div className="text-[10px] font-bold text-slate-500">
                  Cent Account
                </div>

                <Value className="mt-2 text-[21px] text-[#14876b]">
                  ${formatPip(item.centPip)}
                </Value>

                <div className="mt-2 text-[10px] text-slate-500">
                  {item.centUnits.toLocaleString("en-US")} units
                </div>

              </div>

            </div>

          </div>
        ))}

      </div>

      <div className="border-t border-[#dce6ef] bg-white px-3 pb-3">

        <SourceCaption>
          Values are expressed in US dollars
          per pip, assuming EUR/USD, a pip
          size of 0.0001, a standard contract
          of 100,000 units and a cent contract
          of 1,000 units.
        </SourceCaption>

      </div>

    </Panel>
  );
}

/* =========================================================
   BROKER SHOWCASE
========================================================= */

function BrokerShowcase({
  brokers,
  variant = "cent",
}: {
  brokers: PreparedBroker[];
  variant?: "cent" | "alternatives";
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

        <Wallet
          size={29}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-7 !text-white sm:text-[20px]">

            {variant === "cent"
              ? "Forex Brokers Offering Cent Accounts"
              : "Additional Cent and Small Trading Accounts"}

          </div>

          <div className="mt-1 text-[10px] leading-5 text-slate-300 sm:text-[12px]">

            {variant === "cent"
              ? "Explore account specifications, broker ratings and regulation"
              : "Compare ECN Cent and Micro account alternatives"}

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

            <div className="flex items-center gap-3 lg:flex-col lg:items-stretch">

              <Link
                href={`/en/brokers/${broker.slug}`}
                aria-label={`Read ${broker.displayName} review`}
                className="!flex h-[70px] min-w-0 flex-1 items-center justify-center overflow-hidden !no-underline lg:!h-[100px] lg:w-full lg:flex-none"
              >

                {broker.logo ? (
                  <img
                    src={broker.logo}
                    alt={`${broker.displayName} logo`}
                    loading="lazy"
                    className="!m-0 !block !h-[65px] !w-[155px] !max-w-full !max-h-none !rounded-none object-contain max-sm:scale-[1.55] sm:!h-[75px] sm:!w-[190px] lg:!h-[90px] lg:!w-[220px]"
                  />
                ) : (
                  <span className="text-center text-[16px] font-black text-[#102747]">
                    {broker.displayName}
                  </span>
                )}

              </Link>

              <div className="flex min-h-[65px] w-[87px] shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] p-2 text-center lg:w-full">

                <div className="flex items-center justify-center gap-1 text-[24px] font-black !leading-none text-[#176ac8]">

                  {formatRating(broker.rating)}

                  {formatRating(broker.rating) !==
                    "—" && (
                    <span className="text-[16px] text-amber-500">
                      ★
                    </span>
                  )}

                </div>

                <div className="mt-2 text-[9px] font-bold !leading-4 text-slate-500 sm:text-[11px]">
                  Broker Alarab Rating
                </div>

              </div>

            </div>

            <Link
              href={`/en/brokers/${broker.slug}`}
              className="mt-3 hidden text-center text-[15px] font-black !text-[#102747] !no-underline transition hover:!text-[#176ac8] sm:block"
            >
              {broker.displayName}
            </Link>

            <div className="mt-3 grid grid-cols-2 gap-2">

              <div className="min-w-0 rounded-lg bg-[#edf4fc] p-2.5 text-center">

                <div className="text-[10px] text-slate-500">
                  Account Type
                </div>

                <div className="mt-1 text-[12px] font-black leading-5 text-[#176ac8]">
                  {broker.account}
                </div>

              </div>

              <div className="rounded-lg bg-[#f5f8fc] p-2.5 text-center">

                <div className="text-[10px] text-slate-500">
                  Account Currency
                </div>

                <Value className="mt-1 text-[15px] text-[#102747]">
                  {broker.currency}
                </Value>

              </div>

            </div>

            <div className="mt-3 flex-1 text-[11px] !leading-6 text-slate-600 sm:text-[12px]">
              {broker.description}
            </div>

            {broker.type === "micro" && (
              <div className="mt-3 rounded-md bg-amber-50 px-2 py-2 text-[10px] leading-5 text-amber-800">
                Micro account, not a cent-denominated
                account. Regional availability applies.
              </div>
            )}

            <div className="mt-2">

              <ExternalSource href={broker.source}>
                Official Account Specifications
              </ExternalSource>

            </div>

            <div className="mt-auto grid grid-cols-2 gap-2 pt-4">

              <Link
                href={`/en/brokers/${broker.slug}`}
                className="!flex min-h-[42px] min-w-0 items-center justify-center gap-1.5 rounded-lg border border-[#176ac8] bg-white px-2 text-center text-[11px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[12px]"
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
                  className="!flex min-h-[42px] min-w-0 items-center justify-center gap-1.5 rounded-lg bg-[#14876b] px-2 text-center text-[11px] font-bold !text-white !no-underline hover:bg-[#10735b] sm:text-[12px]"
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

      <div className="grid grid-cols-2 gap-2 px-3 pb-3 sm:px-4 sm:pb-4">

        <Link
          href={LINKS.centAccounts}
          className="!flex min-h-[43px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[10px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[13px]"
        >

          <Wallet
            size={16}
            className="shrink-0"
          />

          Compare Cent Accounts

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

      <div className="flex items-start gap-2 border-t border-[#dce6ef] bg-white px-3 py-3 text-[10px] leading-6 text-slate-500 sm:px-4 sm:text-[11px]">

        <Info
          size={16}
          className="mt-1 shrink-0 text-[#176ac8]"
        />

        <span>
          Brokers are displayed for comparison
          purposes without preferential ranking.
          The displayed rating applies to the
          broker rather than the individual
          cent account. Broker Alarab may
          receive compensation through certain
          referral links. Account availability
          and trading conditions vary by country
          and regulated entity. These listings
          are not directed at US residents.
          Leveraged trading involves a high
          risk of financial loss.
        </span>

      </div>

    </aside>
  );
}

/* =========================================================
   CENT ACCOUNT BENEFITS
========================================================= */

const BENEFITS = [
  {
    icon: Wallet,

    title: "Smaller Capital Requirements",

    description:
      "Cent accounts may allow traders to experience live market conditions with smaller financial exposure, provided position sizes remain appropriate.",

    subtitle:
      "Greater flexibility for small accounts",
  },
  {
    icon: Target,

    title: "More Flexible Position Sizing",

    description:
      "Smaller contract sizes may provide more precise control over monetary exposure and pip values than some standard accounts.",

    subtitle:
      "Finer control over trading exposure",
  },
  {
    icon: Activity,

    title: "Live Strategy Testing",

    description:
      "Trading strategies can be observed under real execution conditions, including actual spreads, commissions and potential slippage.",

    subtitle:
      "Testing beyond simulated environments",
  },
  {
    icon: Monitor,

    title: "Trading Platform Experience",

    description:
      "Traders can become familiar with live order execution, position management and platform functionality using smaller contract sizes.",

    subtitle:
      "Practical platform experience",
  },
  {
    icon: Settings2,

    title: "Automated Trading Tests",

    description:
      "Where permitted, cent accounts can be used to evaluate Expert Advisors and automated strategies with smaller position sizes.",

    subtitle:
      "Expert Advisor and algorithm testing",
  },
  {
    icon: ShieldCheck,

    title: "Gradual Exposure to Live Markets",

    description:
      "A cent account may help traders understand the emotional and operational differences between simulated trading and trading real funds.",

    subtitle:
      "A potential bridge from demo trading",
  },
];

/* =========================================================
   CENT ACCOUNT DISADVANTAGES
========================================================= */

const DISADVANTAGES = [
  {
    icon: Scale,

    title: "Not Always the Lowest Trading Costs",

    description:
      "Spreads and commissions may differ from Standard or Raw Spread accounts. A smaller contract does not automatically provide better pricing.",

    subtitle:
      "Compare costs at equivalent exposure",
  },
  {
    icon: Layers3,

    title: "Limited Trading Instruments",

    description:
      "Some cent accounts focus on forex and metals, with fewer available indices, shares, commodities or other financial instruments.",

    subtitle:
      "Broker-specific market availability",
  },
  {
    icon: Coins,

    title: "Confusion Between Cents and Dollars",

    description:
      "A displayed balance of 10,000 USC may appear substantial, but its actual monetary value is only USD 100.",

    subtitle:
      "Account denomination matters",
  },
  {
    icon: AlertTriangle,

    title: "Risk of Excessive Leverage",

    description:
      "A larger displayed balance may encourage excessive position sizes, multiple simultaneous trades or unrealistic expectations.",

    subtitle:
      "Potential overtrading risk",
  },
  {
    icon: Settings2,

    title: "Different Contract Specifications",

    description:
      "Trading robots or strategies transferred from standard accounts may require changes to volume calculations and account-currency settings.",

    subtitle:
      "Verify contract and platform settings",
  },
  {
    icon: TrendingDown,

    title: "Small Absolute Profits",

    description:
      "When actual financial exposure is small, monetary profits and losses will generally remain small even when prices move substantially.",

    subtitle:
      "Exposure determines monetary results",
  },
];

function FeatureCards({
  variant,
}: {
  variant: "benefits" | "disadvantages";
}) {
  const positive =
    variant === "benefits";

  const items =
    positive
      ? BENEFITS
      : DISADVANTAGES;

  const color =
    positive
      ? "#14876b"
      : "#b94c4c";

  const background =
    positive
      ? "#f2faf6"
      : "#fdf5f5";

  const border =
    positive
      ? "#c9e6da"
      : "#eed1d1";

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {items.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex min-w-0 flex-col rounded-xl border p-4"
            style={{
              backgroundColor: background,

              borderColor: border,
            }}
          >

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white">

                <Icon
                  size={23}
                  style={{
                    color,
                  }}
                />

              </div>

              <div className="min-w-0">

                <div className="text-[13px] font-black leading-6 text-[#102747] sm:text-[16px]">
                  {item.title}
                </div>

                <div
                  className="mt-1 text-[10px] leading-5 sm:text-[11px]"
                  style={{
                    color,
                  }}
                >
                  {item.subtitle}
                </div>

              </div>

            </div>

            <div className="mt-3 flex-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {item.description}
            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   ACCOUNT TYPES COMPARISON
========================================================= */

const ACCOUNT_TYPES = [
  {
    name: "Cent",

    title: "Cent Account",

    currency: "Usually USC",

    funds: "Real money",

    contract: "Common example: 1,000 units",

    purpose:
      "Small live positions and strategy testing",

    risk: "Actual financial loss",

    color: "#14876b",

    icon: Coins,
  },
  {
    name: "Micro",

    title: "Micro Account",

    currency: "USD or other currencies",

    funds: "Real money",

    contract: "Varies by broker",

    purpose:
      "Access to smaller trading volumes",

    risk: "Actual financial loss",

    color: "#176ac8",

    icon: Layers3,
  },
  {
    name: "Standard",

    title: "Standard Account",

    currency: "USD or other currencies",

    funds: "Real money",

    contract: "Typically 100,000 units",

    purpose:
      "Standard contracts and fractional lots",

    risk: "Actual financial loss",

    color: "#102747",

    icon: BarChart3,
  },
  {
    name: "Demo",

    title: "Demo Account",

    currency: "Virtual balance",

    funds: "Simulated money",

    contract: "Depends on simulated account",

    purpose:
      "Learning and strategy testing without real funds",

    risk: "No direct loss of deposited capital",

    color: "#64748b",

    icon: Monitor,
  },
];

const ACCOUNT_FIELDS = [
  {
    key: "currency",
    label: "Account Currency",
  },
  {
    key: "funds",
    label: "Funds",
  },
  {
    key: "contract",
    label: "Contract Size",
  },
  {
    key: "purpose",
    label: "Common Use",
  },
  {
    key: "risk",
    label: "Financial Risk",
  },
] as const;

function AccountTypesComparison() {
  return (
    <div className="!my-6">

      <div className="hidden overflow-hidden rounded-xl border border-[#dce6ef] sm:block">

        <table className="!m-0 w-full table-fixed border-collapse text-center">

          <thead>

            <tr className="bg-[#102747]">

              <th className="w-[20%] px-2 py-4 text-[11px] !text-white">
                Feature
              </th>

              {ACCOUNT_TYPES.map((item) => (
                <th
                  key={item.name}
                  className="px-2 py-4 text-[12px] !text-white"
                >
                  {item.name}
                </th>
              ))}

            </tr>

          </thead>

          <tbody>

            {ACCOUNT_FIELDS.map((row, index) => (
              <tr
                key={row.key}
                className={`border-t border-[#dce6ef] ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f5f8fc]"
                }`}
              >

                <td className="px-2 py-4 text-[11px] font-black text-[#102747]">
                  {row.label}
                </td>

                {ACCOUNT_TYPES.map((item) => (
                  <td
                    key={item.name}
                    className="break-words px-2 py-4 text-[11px] leading-6 text-slate-600"
                  >
                    {item[row.key]}
                  </td>
                ))}

              </tr>
            ))}

          </tbody>

        </table>

      </div>

      <div className="grid grid-cols-1 gap-3 sm:hidden">

        {ACCOUNT_TYPES.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.name}
              className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
            >

              <div
                className="flex items-center gap-3 px-4 py-3"
                style={{
                  backgroundColor:
                    item.color,
                }}
              >

                <Icon
                  size={24}
                  className="shrink-0 text-white"
                />

                <div className="flex-1">

                  <div className="text-[14px] font-black !text-white">
                    {item.title}
                  </div>

                  <div className="mt-1 text-[10px] text-white/80">
                    Forex Trading Account
                  </div>

                </div>

              </div>

              <div className="divide-y divide-[#dce6ef] px-3">

                {ACCOUNT_FIELDS.map((field) => (
                  <div
                    key={field.key}
                    className="grid grid-cols-[95px_1fr] items-start gap-3 py-3"
                  >

                    <span className="text-[11px] font-bold text-[#102747]">
                      {field.label}
                    </span>

                    <span className="text-[11px] leading-6 text-slate-600">
                      {item[field.key]}
                    </span>

                  </div>
                ))}

              </div>

            </div>
          );
        })}

      </div>

      <SourceCaption>
        These are common account characteristics.
        Micro account specifications are not
        standardized across brokers. Standard
        accounts may also support fractional
        lots and relatively small positions.
      </SourceCaption>

    </div>
  );
}

/* =========================================================
   PROFIT AND LOSS EXAMPLE
========================================================= */

function ProfitLossExample() {
  const items = [
    {
      title: "Profitable Trade",

      movement: "+50 Pips",

      resultUSD: "+$0.50",

      resultUSC: "+50 USC",

      balance: "5,050 USC",

      color: "#14876b",

      background: "#edf8f4",

      icon: TrendingUp,
    },
    {
      title: "Losing Trade",

      movement: "-50 Pips",

      resultUSD: "-$0.50",

      resultUSC: "-50 USC",

      balance: "4,950 USC",

      color: "#b94c4c",

      background: "#fdf2f2",

      icon: TrendingDown,
    },
  ];

  return (
    <Panel
      title="Cent Account Profit and Loss Example"
      subtitle="Illustrative forex account with a $50 starting balance"
      icon={Calculator}
    >

      <div className="grid grid-cols-2 gap-2 bg-[#edf4fc] p-3 sm:grid-cols-4">

        {[
          ["Starting Balance", "5,000 USC"],
          ["Currency Pair", "EUR/USD"],
          ["Position Size", "0.10 Lot"],
          ["Pip Value", "$0.01"],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-lg bg-white p-3 text-center"
          >

            <div className="text-[10px] text-slate-500">
              {label}
            </div>

            <Value className="mt-1 text-[14px] text-[#102747] sm:text-[17px]">
              {value}
            </Value>

          </div>
        ))}

      </div>

      <div className="grid grid-cols-2 gap-2 bg-[#f5f8fc] p-3 sm:gap-4 sm:p-4">

        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="min-w-0 overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
            >

              <div
                className="flex items-center gap-2 p-3"
                style={{
                  backgroundColor:
                    item.background,
                }}
              >

                <Icon
                  size={23}
                  className="shrink-0"
                  style={{
                    color: item.color,
                  }}
                />

                <span
                  className="text-[12px] font-black sm:text-[15px]"
                  style={{
                    color: item.color,
                  }}
                >
                  {item.title}
                </span>

              </div>

              <div className="p-3 text-center sm:p-5">

                <div className="text-[10px] text-slate-500">
                  Favorable or adverse price movement
                </div>

                <Value className="mt-2 text-[15px] text-[#102747]">
                  {item.movement}
                </Value>

                <div
                  className="mt-4 text-[27px] font-black sm:text-[36px]"
                  style={{
                    color: item.color,
                  }}
                >
                  {item.resultUSD}
                </div>

                <Value className="mt-1 text-[14px] text-slate-500">
                  {item.resultUSC}
                </Value>

                <div className="mt-4 border-t border-[#dce6ef] pt-3">

                  <div className="text-[10px] text-slate-500">
                    Balance After Closing
                  </div>

                  <Value className="mt-2 text-[17px] text-[#102747] sm:text-[22px]">
                    {item.balance}
                  </Value>

                </div>

              </div>

            </div>
          );
        })}

      </div>

      <div className="border-t border-[#dce6ef] bg-white px-3 pb-3">

        <SourceCaption>
          These are two independent examples,
          each starting with USD 50.
          The assumed contract size is
          1,000 units per cent lot.
          Spread, commission, financing
          costs and slippage are excluded.
        </SourceCaption>

      </div>

    </Panel>
  );
}

/* =========================================================
   GOLD CONTRACT EXAMPLE
========================================================= */

function GoldContractExample() {
  return (
    <Panel
      title="Illustrative Gold Trading Example"
      subtitle="XAU/USD — hypothetical one-ounce contract"
      icon={Coins}
    >

      <div className="grid grid-cols-2 gap-2 bg-[#f5f8fc] p-3 sm:gap-3 sm:p-4">

        {[
          {
            label: "Assumed Contract Size",
            value: "1 oz",
          },
          {
            label: "Trading Volume",
            value: "0.10 Lot",
          },
          {
            label: "Actual Gold Exposure",
            value: "0.10 oz",
          },
          {
            label: "Gold Price Movement",
            value: "$10",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-[#dce6ef] bg-white p-3 text-center"
          >

            <div className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
              {item.label}
            </div>

            <Value className="mt-2 text-[22px] text-[#102747] sm:text-[28px]">
              {item.value}
            </Value>

          </div>
        ))}

      </div>

      <div className="grid grid-cols-2 gap-3 border-t border-[#dce6ef] bg-white p-3 sm:p-4">

        <div className="rounded-lg bg-[#edf8f4] p-3 text-center">

          <div className="text-[11px] font-bold text-[#14876b]">
            Favorable Movement
          </div>

          <Value className="mt-2 text-[27px] text-[#14876b]">
            +$1.00
          </Value>

          <div className="mt-1 text-[11px] text-slate-500">
            +100 USC
          </div>

        </div>

        <div className="rounded-lg bg-[#fdf2f2] p-3 text-center">

          <div className="text-[11px] font-bold text-[#b94c4c]">
            Adverse Movement
          </div>

          <Value className="mt-2 text-[27px] text-[#b94c4c]">
            -$1.00
          </Value>

          <div className="mt-1 text-[11px] text-slate-500">
            -100 USC
          </div>

        </div>

      </div>

      <div className="border-t border-[#dce6ef] bg-white px-3 pb-3">

        <SourceCaption>
          This hypothetical example illustrates
          the relationship between gold exposure
          and price movement. Actual XAU/USD
          contract sizes vary by broker.
          Trading costs are excluded.
        </SourceCaption>

      </div>

    </Panel>
  );
}

/* =========================================================
   DEPOSIT AND RISK TABLE
========================================================= */

const DEPOSIT_EXAMPLES = [
  10,
  25,
  50,
  100,
  250,
];

function DepositRiskTable() {
  return (
    <Panel
      title="Trading Capital and Financial Risk"
      subtitle="Illustrative calculations using a hypothetical 1% risk amount"
      icon={Wallet}
    >

      <table className="!m-0 w-full border-collapse text-center">

        <thead className="bg-[#edf4fc]">

          <tr>

            <th className="px-2 py-3 text-[10px] text-[#102747] sm:text-[12px]">
              USD Deposit
            </th>

            <th className="px-2 py-3 text-[10px] text-[#102747] sm:text-[12px]">
              USC Balance
            </th>

            <th className="px-2 py-3 text-[10px] text-[#102747] sm:text-[12px]">
              1% Risk Amount
            </th>

          </tr>

        </thead>

        <tbody>

          {DEPOSIT_EXAMPLES.map(
            (amount, index) => (
              <tr
                key={amount}
                className={`border-t border-[#dce6ef] ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f5f8fc]"
                }`}
              >

                <td className="px-2 py-4">

                  <Value className="text-[14px] text-[#102747] sm:text-[17px]">
                    ${amount}
                  </Value>

                </td>

                <td className="px-2 py-4">

                  <Value className="text-[12px] text-[#176ac8] sm:text-[16px]">
                    {(amount * 100).toLocaleString("en-US")} USC
                  </Value>

                </td>

                <td className="px-2 py-4">

                  <Value className="text-[14px] text-[#b94c4c] sm:text-[17px]">
                    ${(amount * 0.01).toFixed(2)}
                  </Value>

                  <div className="mt-1 text-[9px] text-slate-500">
                    {amount} USC
                  </div>

                </td>

              </tr>
            )
          )}

        </tbody>

      </table>

      <div className="border-t border-[#dce6ef] bg-white px-3 pb-3">

        <SourceCaption>
          The 1% figure is an educational
          assumption, not a personal risk
          recommendation or guaranteed loss
          limit. Deposit amounts are examples,
          not recommended minimum investments.
        </SourceCaption>

      </div>

    </Panel>
  );
}

/* =========================================================
   LEVERAGE EXPLANATION
========================================================= */

function LeverageExample() {
  const exposure = 110;

  const examples = [
    {
      leverage: "1:10",
      margin: exposure / 10,
    },
    {
      leverage: "1:30",
      margin: exposure / 30,
    },
    {
      leverage: "1:100",
      margin: exposure / 100,
    },
    {
      leverage: "1:500",
      margin: exposure / 500,
    },
  ];

  return (
    <Panel
      title="How Leverage Affects Required Margin"
      subtitle="Identical position exposure using different leverage ratios"
      icon={Scale}
    >

      <div className="grid grid-cols-1 gap-2 bg-[#edf4fc] p-3 sm:grid-cols-3">

        {[
          ["Position Size", "0.10 Cent Lot"],
          ["Assumed EUR/USD Price", "1.1000"],
          ["Notional Exposure", "$110"],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-lg bg-white p-3 text-center"
          >

            <div className="text-[10px] text-slate-500">
              {label}
            </div>

            <Value className="mt-2 text-[15px] text-[#102747] sm:text-[19px]">
              {value}
            </Value>

          </div>
        ))}

      </div>

      {examples.map((item, index) => (
        <div
          key={item.leverage}
          className={`grid grid-cols-2 items-center gap-3 border-t border-[#dce6ef] p-4 ${
            index % 2 === 0
              ? "bg-white"
              : "bg-[#f5f8fc]"
          }`}
        >

          <div>

            <div className="text-[10px] text-slate-500">
              Leverage Ratio
            </div>

            <Value className="mt-1 text-[23px] text-[#102747]">
              {item.leverage}
            </Value>

          </div>

          <div className="text-right">

            <div className="text-[10px] text-slate-500">
              Theoretical Required Margin
            </div>

            <Value className="mt-1 text-[23px] text-[#176ac8]">
              ${item.margin.toFixed(2)}
            </Value>

          </div>

        </div>
      ))}

      <div className="flex items-start gap-3 border-t border-[#dce6ef] bg-amber-50 p-4">

        <AlertTriangle
          size={21}
          className="mt-1 shrink-0 text-amber-700"
        />

        <div className="text-[11px] leading-6 text-amber-900 sm:text-[13px]">

          <strong>
            Important:
          </strong>

          {" "}Lower margin requirements do
          not reduce pip value or the monetary
          loss resulting from a price movement
          when position size remains unchanged.
          The leverage ratios above are
          mathematical examples and may not
          be available in your jurisdiction.

        </div>

      </div>

    </Panel>
  );
}

/* =========================================================
   CENT ACCOUNT COMPARISON CTA
========================================================= */

function CentAccountsCTA() {
  return (
    <div className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-[#f5f8fc]">

      <div className="bg-[#102747] p-4 sm:p-6">

        <div className="flex items-center gap-3">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 sm:h-14 sm:w-14">

            <Wallet
              size={29}
              className="text-[#e8bd64]"
            />

          </div>

          <div className="min-w-0">

            <div className="text-[16px] font-black !leading-7 !text-white sm:text-[22px]">
              Best Forex Brokers with Cent Accounts
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-300 sm:text-[13px]">
              Dedicated comparison of small forex trading accounts
            </div>

          </div>

        </div>

        <div className="mt-4 text-[12px] leading-7 text-slate-200 sm:text-[14px]">
          Explore Broker Alarab's dedicated
          cent and micro account comparison.
          Review published account conditions,
          trading costs, deposit requirements,
          broker ratings and regulatory information.
        </div>

      </div>

      <div className="grid grid-cols-2 gap-2 p-3 sm:gap-3 sm:p-4">

        {[
          "Compare Spreads and Commissions",
          "Review Deposit Requirements",
          "Compare Trading Account Types",
          "Explore Ratings and Regulation",
        ].map((item) => (
          <div
            key={item}
            className="flex items-center gap-2 rounded-lg border border-[#dce6ef] bg-white p-3"
          >

            <CheckCircle2
              size={17}
              className="shrink-0 text-[#14876b]"
            />

            <span className="text-[10px] font-bold leading-5 text-[#102747] sm:text-[12px]">
              {item}
            </span>

          </div>
        ))}

      </div>

      <div className="px-3 pb-4 sm:px-4">

        <Link
          href={LINKS.centAccounts}
          className="!flex min-h-[48px] items-center justify-center gap-3 rounded-xl bg-[#176ac8] px-3 py-3 text-center text-[13px] font-black !text-white !no-underline transition hover:bg-[#1259a9] sm:text-[15px]"
        >

          Compare Forex Cent Accounts

          <ArrowRight
            size={19}
            className="shrink-0"
          />

        </Link>

      </div>

    </div>
  );
}

/* =========================================================
   ACCOUNT SELECTION CHECKLIST
========================================================= */

const SELECTION_FACTORS = [
  {
    title: "Account Currency",

    description:
      "Check whether balances are displayed in USC, USD or another currency. Do not rely exclusively on the account name.",
  },
  {
    title: "Contract Size",

    description:
      "Determine the underlying currency units or asset quantity represented by one lot for each trading instrument.",
  },
  {
    title: "Minimum Trading Volume",

    description:
      "Check the minimum available position size and volume increment to understand the actual exposure permitted by the account.",
  },
  {
    title: "Spreads and Commissions",

    description:
      "Review typical spreads, commission currency and whether commissions are charged per side or per round trip.",
  },
  {
    title: "Regulation and Legal Entity",

    description:
      "Identify the legal entity providing the account, its regulatory authorization and the protections applicable to your jurisdiction.",
  },
  {
    title: "Markets and Trading Platforms",

    description:
      "Check the available currency pairs, metals and other instruments, together with platform and automated trading support.",
  },
  {
    title: "Swap-Free Account Conditions",

    description:
      "Review eligibility, instrument coverage, holding-period restrictions and any alternative administration charges.",
  },
  {
    title: "Deposits and Withdrawals",

    description:
      "Compare payment methods, minimum transaction amounts, currency conversion costs and withdrawal conditions.",
  },
];

function SelectionChecklist() {
  return (
    <Panel
      title="Cent Account Selection Checklist"
      subtitle="Eight important factors when comparing forex trading accounts"
      icon={ShieldCheck}
    >

      {SELECTION_FACTORS.map(
        (item, index) => (
          <div
            key={item.title}
            className={`flex items-start gap-3 border-t border-[#dce6ef] p-3 sm:p-4 ${
              index % 2 === 0
                ? "bg-white"
                : "bg-[#f5f8fc]"
            }`}
          >

            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc]">

              <span className="text-[12px] font-black text-[#176ac8]">
                {String(index + 1).padStart(2, "0")}
              </span>

            </div>

            <div className="min-w-0 flex-1">

              <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                {item.title}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
                {item.description}
              </div>

            </div>

          </div>
        )
      )}

    </Panel>
  );
}

/* =========================================================
   REGIONAL PAYMENT AND CURRENCY CONSIDERATIONS
========================================================= */

const REGIONAL_MARKETS = [
  {
    code: "my",

    country: "Malaysia",

    currency: "MYR",

    description:
      "Review currency conversion costs between Malaysian ringgit and the underlying USD-denominated trading balance.",
  },
  {
    code: "id",

    country: "Indonesia",

    currency: "IDR",

    description:
      "Confirm available payment channels, exchange-rate conversion costs and the legal entity providing the trading account.",
  },
  {
    code: "th",

    country: "Thailand",

    currency: "THB",

    description:
      "Compare deposit and withdrawal conditions when funding a USD or USC account from a Thai baht payment source.",
  },
  {
    code: "sg",

    country: "Singapore",

    currency: "SGD",

    description:
      "Verify applicable regulatory authorization, account eligibility and currency conversion terms before using offshore services.",
  },
  {
    code: "in",

    country: "India",

    currency: "INR",

    description:
      "Check local restrictions on foreign exchange trading and overseas remittances before considering account funding.",
  },
  {
    code: "us",

    country: "United States",

    currency: "USD",

    description:
      "Confirm eligibility under applicable US forex regulations. International retail CFD and offshore cent account offerings should not be assumed to be available.",
  },
];

function RegionalMarketsTable() {
  return (
    <Panel
      title="Cent Accounts and Local Currency Considerations"
      subtitle="International funding, currency conversion and account eligibility"
      icon={DollarSign}
    >

      {REGIONAL_MARKETS.map(
        (item, index) => (
          <div
            key={item.code}
            className={`grid grid-cols-1 gap-3 border-t border-[#dce6ef] p-4 sm:grid-cols-[150px_1fr] sm:items-center ${
              index % 2 === 0
                ? "bg-white"
                : "bg-[#f5f8fc]"
            }`}
          >

            <div className="flex items-center gap-3">

              <img
                src={`https://flagcdn.com/${item.code}.svg`}
                alt={`${item.country} flag`}
                width={32}
                height={22}
                loading="lazy"
                className="!m-0 !h-[22px] !w-[32px] shrink-0 !rounded-[3px] object-contain"
              />

              <div>

                <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
                  {item.country}
                </div>

                <div className="mt-1 text-[10px] font-bold text-[#176ac8]">
                  {item.currency}
                </div>

              </div>

            </div>

            <div className="text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              {item.description}
            </div>

          </div>
        )
      )}

      <div className="border-t border-[#dce6ef] bg-white px-3 pb-3">

        <SourceCaption>
          This section describes general
          funding and account eligibility
          considerations. It does not
          establish broker availability
          or legal authorization in any
          particular country.
        </SourceCaption>

      </div>

    </Panel>
  );
}

/* =========================================================
   TRADING TOOLS SHOWCASE
========================================================= */

function TradingToolsShowcase() {
  const tools = [
    {
      title: "Forex Lot Size Calculator",

      subtitle:
        "Position sizing",

      description:
        "Explore position size calculations using account balance, risk amount and stop-loss distance. Adjust for the actual cent account contract size.",

      href: LINKS.lotCalculator,

      icon: Calculator,
    },
    {
      title: "Leverage Calculator",

      subtitle:
        "Margin and notional exposure",

      description:
        "Understand the relationship between trading exposure, leverage and theoretical margin requirements.",

      href: LINKS.leverageCalculator,

      icon: Scale,
    },
    {
      title: "Compare Trading Accounts",

      subtitle:
        "Account specifications and costs",

      description:
        "Compare published trading account conditions and explore differences between available account types.",

      href: LINKS.compareAccounts,

      icon: ArrowLeftRight,
    },
    {
      title: "Broker License Verification",

      subtitle:
        "Financial regulation",

      description:
        "Explore financial regulators and learn how to verify broker licenses and the legal entities providing trading services.",

      href: LINKS.licenses,

      icon: ShieldCheck,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {tools.map((tool) => {
        const Icon = tool.icon;

        return (
          <div
            key={tool.href}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-4"
          >

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#102747]">

                <Icon
                  size={24}
                  className="text-[#e8bd64]"
                />

              </div>

              <div className="min-w-0">

                <div className="text-[14px] font-black text-[#102747] sm:text-[16px]">
                  {tool.title}
                </div>

                <div className="mt-1 text-[10px] text-slate-500 sm:text-[11px]">
                  {tool.subtitle}
                </div>

              </div>

            </div>

            <div className="my-3 flex-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {tool.description}
            </div>

            <Link
              href={tool.href}
              className="!flex min-h-[43px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-3 text-center text-[12px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-50"
            >

              Explore Resource

              <ArrowRight
                size={16}
                className="shrink-0"
              />

            </Link>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   TRANSITION TO STANDARD ACCOUNT
========================================================= */

function AccountTransition() {
  const stages = [
    {
      number: "01",

      title: "Demo Account",

      name: "Demo",

      description:
        "Learn platform functionality, understand order types and test the basic rules of a trading strategy using simulated funds.",

      icon: Monitor,

      color: "#64748b",
    },
    {
      number: "02",

      title: "Cent Account",

      name: "Cent",

      description:
        "Experience actual execution, trading costs and the behavioral differences associated with real funds and smaller positions.",

      icon: Coins,

      color: "#14876b",
    },
    {
      number: "03",

      title: "Standard Account",

      name: "Standard",

      description:
        "Reassess account specifications, trading costs and contract sizes if a different account structure becomes necessary.",

      icon: BarChart3,

      color: "#176ac8",
    },
  ];

  return (
    <div className="!my-6">

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

        {stages.map((stage) => {
          const Icon = stage.icon;

          return (
            <div
              key={stage.number}
              className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
            >

              <div
                className="flex items-center gap-3 p-3"
                style={{
                  backgroundColor:
                    stage.color,
                }}
              >

                <Icon
                  size={25}
                  className="shrink-0 text-white"
                />

                <div>

                  <div className="text-[13px] font-black !text-white">
                    {stage.title}
                  </div>

                  <div className="mt-1 text-[10px] text-white/80">
                    {stage.name}
                  </div>

                </div>

              </div>

              <div className="flex-1 p-4 text-[12px] leading-7 text-slate-600">
                {stage.description}
              </div>

              <div className="border-t border-[#dce6ef] bg-[#f5f8fc] px-4 py-3 text-[11px] font-black text-[#102747]">
                Stage {stage.number}
              </div>

            </div>
          );
        })}

      </div>

      <SourceCaption>
        This is a possible educational
        progression, not a required sequence.
        There is no obligation to increase
        account size or financial exposure
        when the existing account meets
        the trader's needs.
      </SourceCaption>

    </div>
  );
}

/* =========================================================
   SOURCES AND REFERENCES
========================================================= */

function ArticleSources() {
  return (
    <div className="!my-5 overflow-hidden rounded-xl border border-[#dce6ef] bg-[#f8fafc]">

      {sources.map((source, index) => (
        <a
          key={source.url}
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`group !flex items-center gap-3 px-3 py-3.5 !no-underline transition hover:bg-blue-50 sm:px-4 ${
            index !== sources.length - 1
              ? "border-b border-[#dce6ef]"
              : ""
          }`}
        >

          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#e7effb] text-[11px] font-black text-[#176ac8]">
            {String(index + 1).padStart(2, "0")}
          </span>

          <span className="min-w-0 flex-1 text-[11px] font-bold leading-6 !text-[#176ac8] group-hover:underline sm:text-[13px]">
            {source.title}
          </span>

          <ExternalLink
            size={15}
            className="shrink-0 text-slate-400"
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
        __html:
          JSON.stringify(schema).replace(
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

export default async function ForexCentAccountsPage() {
  const {
    firstGroup,
    secondGroup,
  } = await getBrokerGroups();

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
              What is a cent account in forex,
              and how does it differ from a
              standard trading account?
            </Strong>{" "}
            A forex cent account is a live
            trading account that displays
            balances, profits and losses
            in cents rather than full
            currency units. It also
            commonly supports smaller
            contract sizes than conventional
            standard accounts.
          </Paragraph>

          <Paragraph>
            For example, depositing $50
            into a US cent-denominated
            account produces a displayed
            balance of 5,000 USC.
            Despite the larger number,
            the actual monetary value
            remains exactly $50.
            The potential advantage comes
            from smaller trading exposure,
            not from an increase in capital.
          </Paragraph>

          <Paragraph>
            This guide examines how forex
            cent accounts work, their
            advantages and disadvantages,
            cent lot sizes, pip values,
            trading costs and risk management.
            It also includes an interactive
            cent account calculator and
            a comparison of Cent, Micro,
            Standard and Demo accounts.
          </Paragraph>

        </>
      }
    >

      {/* =====================================================
          SECTION 1 — CENT ACCOUNT DEFINITION
      ===================================================== */}

      <ArticleSection
        id="what-is-cent-account"
        eyebrow="Understanding Forex Trading Accounts"
        title="What Is a Forex Cent Account?"
      >

        <Paragraph>
          A cent account is a type of
          live forex trading account
          offered by certain international
          brokers. Its distinguishing
          features commonly include
          cent-denominated balances
          and access to smaller
          underlying trading positions.
        </Paragraph>

        <CentAccountSummary />

        <Paragraph>
          The account currency USC
          represents US cents, with
          100 cents equal to one
          US dollar. Deposits, account
          equity, profits and losses
          are generally displayed
          using the same denomination.
        </Paragraph>

        <Paragraph>
          Cent accounts are frequently
          associated with beginner
          traders and small trading
          balances. However, experienced
          traders may also use them
          to test automated systems,
          evaluate broker execution
          or explore new strategies
          without using larger
          contract sizes.
        </Paragraph>

        <BalanceComparison />

        <Note title="A Cent Account Is Not a Demo Account">

          Cent accounts use real funds.
          Trading profits and losses
          have actual financial
          consequences. Traders may
          lose their entire balance,
          and losses can exceed
          deposited capital in some
          circumstances where appropriate
          negative balance protection
          is unavailable.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 2 — HOW CENT ACCOUNTS WORK
      ===================================================== */}

      <ArticleSection
        id="how-cent-accounts-work"
        eyebrow="Cent Account Trading Mechanics"
        title="How Does a Forex Cent Account Work?"
      >

        <Paragraph>
          A forex cent account generally
          operates in the same way
          as other live trading accounts.
          Traders can place market and
          pending orders, monitor open
          positions and use stop-loss
          or take-profit instructions,
          subject to the broker's
          trading conditions.
        </Paragraph>

        <CentAccountSteps />

        <Paragraph>
          The difference becomes visible
          when funds are deposited and
          trading results are recorded.
          A $20 deposit appears as
          2,000 USC. If a closed trade
          produces a net profit of
          150 USC, the monetary profit
          equals $1.50 and the new
          balance is 2,150 USC,
          equivalent to $21.50.
        </Paragraph>

        <Paragraph>
          Conversely, if the balance
          falls from 2,000 USC to
          1,800 USC, the account
          has experienced a $2 loss.
          The underlying percentage
          loss remains 10%, regardless
          of whether the account is
          displayed in dollars or cents.
        </Paragraph>

        <Paragraph>
          This distinction is essential
          when assessing trading performance.
          A profit displayed as hundreds
          or thousands of cents may
          represent only a few dollars
          in actual financial terms.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 3 — CENT BALANCE CONVERSION
      ===================================================== */}

      <ArticleSection
        id="cent-balance"
        eyebrow="Understanding USD and USC"
        title="How to Convert a Cent Account Balance to Dollars"
      >

        <Paragraph>
          Converting a US cent-denominated
          forex account into its dollar
          equivalent is straightforward.
          Divide the displayed USC
          balance by 100. To calculate
          the USC equivalent of a
          dollar deposit, multiply
          the deposit by 100.
        </Paragraph>

        <CentConversionTable />

        <SubHeading>
          How Much Is 10,000 USC in Dollars?
        </SubHeading>

        <Paragraph>
          A forex balance of 10,000 USC
          equals $100. A trading profit
          of 2,000 USC equals $20,
          while a loss of 500 USC
          represents a $5 loss.
          These calculations assume
          US cent denomination and
          exclude external payment
          or conversion fees.
        </Paragraph>

        <SubHeading>
          Can You Withdraw Profits from a Cent Account?
        </SubHeading>

        <Paragraph>
          Because cent accounts use real
          funds, available balances can
          generally be withdrawn according
          to the broker's payment policies,
          verification requirements and
          applicable withdrawal limits.
        </Paragraph>

        <Paragraph>
          However, the displayed account
          balance is not necessarily
          identical to the amount
          available for withdrawal.
          Open positions, margin
          requirements, unrealized losses
          and account-specific restrictions
          can affect the available amount.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 4 — CENT LOT AND PIP VALUE
      ===================================================== */}

      <ArticleSection
        id="cent-lot-size"
        eyebrow="Forex Contract Sizes and Pip Calculations"
        title="How to Calculate Cent Lot Size and Pip Value"
      >

        <Paragraph>
          Understanding contract size
          is essential when comparing
          forex cent accounts.
          The displayed lot size
          indicates a multiple of
          the underlying contract,
          but the number of currency
          units represented by that
          contract can vary between
          account types.
        </Paragraph>

        <Paragraph>
          A standard forex lot commonly
          represents 100,000 units
          of the base currency.
          Many cent accounts instead
          use a 1,000-unit contract
          per cent lot.
          Under these specifications,
          one cent lot is equivalent
          to 0.01 standard lots
          in actual market exposure.
        </Paragraph>

        <LotSizeVisual />

        <SubHeading>
          What Is 0.01 Lot in a Cent Account?
        </SubHeading>

        <Paragraph>
          If a broker uses a contract
          size of 1,000 currency units
          per cent lot, trading 0.01
          cent lots represents exposure
          to 10 base currency units.
        </Paragraph>

        <Paragraph>
          On a conventional standard
          account with a 100,000-unit
          contract, the same displayed
          trading volume of 0.01 lots
          represents 1,000 units.
          Consequently, identical lot
          numbers do not necessarily
          indicate identical market
          exposure.
        </Paragraph>

        <PipValueTable />

        <SubHeading>
          Cent Account Pip Value Formula
        </SubHeading>

        <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-4 sm:p-5">

          <div className="flex items-center gap-3">

            <Calculator
              size={24}
              className="shrink-0 text-[#176ac8]"
            />

            <div className="text-[14px] font-black text-[#102747]">
              EUR/USD Pip Value in US Dollars
            </div>

          </div>

          <div className="mt-4 rounded-lg border border-[#dce6ef] bg-white px-3 py-4 text-center text-[13px] font-black leading-8 text-[#176ac8] sm:text-[19px]">
            Lot × Contract Size × 0.0001
          </div>

          <div className="mt-3 text-[11px] leading-7 text-slate-600 sm:text-[13px]">
            Example: A position of 0.10 cent
            lots with a 1,000-unit contract
            produces a pip value of $0.01,
            equivalent to one US cent per pip.
          </div>

        </div>

        <Paragraph>
          Traders can explore our{" "}

          <InternalLink href={LINKS.lotGuide}>
            forex lot size guide
          </InternalLink>

          {" "}and{" "}

          <InternalLink href={LINKS.lotCalculator}>
            Forex Lot Size Calculator
          </InternalLink>

          {" "}for additional position-sizing
          concepts. Standard lot calculations
          must be converted appropriately
          when a cent account uses a
          different contract size.
        </Paragraph>

        <Note title="Pips and Platform Points Are Different">

          On currency pairs quoted to
          five decimal places, the smallest
          displayed price increment may
          represent one-tenth of a pip.
          Japanese yen pairs, precious
          metals and other instruments
          can have different price
          increment conventions.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 5 — CENT BROKERS
      ===================================================== */}

      <ArticleSection
        id="cent-brokers"
        eyebrow="Forex Brokers and Account Availability"
        title="Forex Brokers Offering Cent Accounts"
      >

        <Paragraph>
          Several international forex
          brokers publish specifications
          for cent-denominated trading
          accounts. Although these
          accounts share similar
          characteristics, their spreads,
          contract sizes, trading
          platforms, minimum volumes
          and available instruments
          may differ.
        </Paragraph>

        <BrokerShowcase
          brokers={firstGroup}
          variant="cent"
        />

        <Paragraph>
          Exness, XS and HFM provide
          examples of dedicated
          cent-denominated accounts.
          Account availability remains
          dependent on the broker's
          legal entity, the client's
          country of residence and
          applicable regulatory conditions.
        </Paragraph>

        <CentAccountsCTA />

        <Paragraph>
          Our dedicated guide to the{" "}

          <InternalLink href={LINKS.centAccounts}>
            best forex brokers with cent accounts
          </InternalLink>

          {" "}provides an account comparison.
          This educational article focuses
          instead on understanding
          cent account mechanics,
          financial exposure and
          practical trading calculations.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 6 — ADVANTAGES
      ===================================================== */}

      <ArticleSection
        id="cent-account-benefits"
        eyebrow="Benefits of Smaller Trading Accounts"
        title="What Are the Advantages of Forex Cent Accounts?"
      >

        <Paragraph>
          The primary advantage of a
          forex cent account is the
          potential ability to trade
          smaller underlying positions.
          This may be useful for
          evaluating real market
          conditions when the minimum
          position size of a conventional
          account would produce excessive
          exposure relative to available
          capital.
        </Paragraph>

        <FeatureCards variant="benefits" />

        <SubHeading>
          Are Cent Accounts Useful for Learning Forex?
        </SubHeading>

        <Paragraph>
          Demo accounts allow traders
          to understand platform
          functionality and test ideas
          without exposing real funds.
          However, simulated trading
          cannot fully reproduce all
          aspects of live market
          execution or the emotional
          consequences of losing money.
        </Paragraph>

        <Paragraph>
          A cent account may help
          illustrate these differences
          while allowing smaller
          monetary exposure.
          It is not a guarantee
          that a strategy will remain
          profitable or that the trader
          should subsequently increase
          financial risk.
        </Paragraph>

        <SubHeading>
          Testing a Trading Strategy with Smaller Positions
        </SubHeading>

        <Paragraph>
          Strategy testing on a live
          account can provide information
          about transaction costs,
          order execution and practical
          trading restrictions.
          Nevertheless, performance
          observed on one account type
          may not transfer directly
          to another account with
          different execution or
          pricing conditions.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 7 — DISADVANTAGES
      ===================================================== */}

      <ArticleSection
        id="cent-account-disadvantages"
        eyebrow="Limitations and Trading Risks"
        title="What Are the Disadvantages of Forex Cent Accounts?"
      >

        <Paragraph>
          Cent accounts can be flexible
          for smaller trading positions,
          but they also have limitations.
          Depending on the broker,
          traders may encounter fewer
          financial instruments, different
          trading costs or contract
          specifications that complicate
          strategy transfers between
          account types.
        </Paragraph>

        <FeatureCards variant="disadvantages" />

        <SubHeading>
          Are Cent Accounts Cheaper Than Standard Accounts?
        </SubHeading>

        <Paragraph>
          Not necessarily. Smaller
          absolute transaction costs
          may simply reflect smaller
          underlying market exposure.
          A trade costing only a few
          cents does not automatically
          have a more competitive
          spread than a larger trade
          on another account.
        </Paragraph>

        <Paragraph>
          Meaningful cost comparisons
          require equivalent underlying
          exposure, comparable trading
          instruments and an assessment
          of spreads, commissions,
          overnight financing and
          potential execution differences.
        </Paragraph>

        <Note title="Small Accounts Can Still Carry High Risk">

          Losing $1 on a $10 account
          represents a 10% reduction
          in capital. The fact that
          losses appear small in
          dollar terms does not mean
          the percentage risk is low.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 8 — ACCOUNT TYPES
      ===================================================== */}

      <ArticleSection
        id="account-types-comparison"
        eyebrow="Forex Trading Account Comparison"
        title="Cent vs Micro vs Standard vs Demo Accounts"
      >

        <Paragraph>
          Forex brokers offer several
          account structures designed
          around different trading
          volumes, pricing arrangements
          and platform features.
          However, account names
          are not standardized across
          the international brokerage
          industry.
        </Paragraph>

        <AccountTypesComparison />

        <SubHeading>
          Cent Account vs Micro Account
        </SubHeading>

        <Paragraph>
          A cent account generally
          uses cents as its displayed
          account currency.
          A Micro account may instead
          maintain a balance in full
          US dollars while permitting
          smaller trading volumes.
        </Paragraph>

        <Paragraph>
          This means a Micro account
          should not automatically
          be classified as a cent
          account. Traders must
          establish the actual account
          currency, contract size
          and minimum position volume
          before comparing the two.
        </Paragraph>

        <SubHeading>
          Cent Account vs Standard Account
        </SubHeading>

        <Paragraph>
          A Standard account commonly
          uses a forex contract size
          of 100,000 units, while
          certain cent accounts
          use a 1,000-unit contract.
          Nevertheless, standard
          accounts may permit
          fractional lots, which
          can also provide access
          to smaller positions.
        </Paragraph>

        <Paragraph>
          The meaningful comparison
          is therefore based on
          actual underlying exposure
          and trading costs rather
          than the displayed number
          of lots alone.
        </Paragraph>

        <Paragraph>
          Additional information is
          available in our{" "}

          <InternalLink href={LINKS.standardAccounts}>
            Standard forex account comparison
          </InternalLink>

          {" "}for readers researching
          alternative trading account
          structures.
        </Paragraph>

        <SubHeading>
          Cent Account vs Demo Account
        </SubHeading>

        <Paragraph>
          Demo trading uses simulated
          funds and does not directly
          expose deposited capital
          to market losses.
          A cent account uses real
          funds and may involve
          actual trading expenses,
          slippage and financial losses.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 9 — PROFIT AND LOSS
      ===================================================== */}

      <ArticleSection
        id="cent-profit-loss"
        eyebrow="Practical Forex Calculations"
        title="How to Calculate Profit and Loss in a Cent Account"
      >

        <Paragraph>
          Forex trading profits and
          losses depend on the
          underlying position size,
          the amount of favorable
          or adverse price movement
          and the applicable trading
          costs.
          The displayed USC balance
          does not change the economic
          value of these results.
        </Paragraph>

        <Paragraph>
          For EUR/USD, a simplified
          gross profit or loss
          calculation multiplies the
          number of pips moved by
          the monetary value of
          one pip.
        </Paragraph>

        <ProfitLossExample />

        <SubHeading>
          Forex Cent Account Calculator
        </SubHeading>

        <Paragraph>
          The interactive calculator
          below allows you to explore
          how deposit amounts, contract
          sizes, trading volumes and
          favorable or adverse price
          movements affect theoretical
          trading results.
        </Paragraph>

        <Paragraph>
          It is designed for EUR/USD
          and supports a configurable
          contract size, helping readers
          understand differences between
          cent-denominated and standard
          contract calculations.
        </Paragraph>

        <CentAccountCalculator />

        <Paragraph>
          The calculator displays
          the starting balance in
          dollars and cents,
          theoretical pip values,
          gross profit or loss,
          underlying base currency
          units, standard lot equivalents
          and the resulting percentage
          change in capital.
        </Paragraph>

        <Note title="Cent Account Calculator Limitations">

          The calculator does not include
          spreads, commissions, overnight
          financing, slippage, margin
          calls or stop-out mechanisms.
          Actual trading results may
          differ materially from the
          illustrated calculations.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 10 — GOLD TRADING
      ===================================================== */}

      <ArticleSection
        id="gold-cent-account"
        eyebrow="Precious Metals and Small Trading Accounts"
        title="Can You Trade Gold on a Forex Cent Account?"
      >

        <Paragraph>
          Some forex brokers make
          gold trading available
          through their cent account
          offerings. However, the
          contract specifications for
          XAU/USD may differ from
          conventional forex currency
          pair specifications.
        </Paragraph>

        <Paragraph>
          Before calculating gold
          trading exposure, it is
          essential to establish
          the number of troy ounces
          represented by one lot,
          the minimum position size,
          the tick value and the
          account's settlement currency.
        </Paragraph>

        <GoldContractExample />

        <Paragraph>
          In the hypothetical example
          above, one lot represents
          one troy ounce of gold.
          A position of 0.10 lots
          therefore represents 0.10
          ounces of exposure.
          A $10 price movement per
          ounce produces a gross
          monetary result of $1,
          depending on position direction.
        </Paragraph>

        <Paragraph>
          Gold can experience substantial
          price movements around
          inflation reports, employment
          data and central bank announcements.
          The{" "}

          <InternalLink href={LINKS.economicCalendar}>
            Economic Calendar
          </InternalLink>

          {" "}can help traders monitor
          available scheduled events
          that may influence gold
          and currency markets.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 11 — SCALPING AND EA
      ===================================================== */}

      <ArticleSection
        id="scalping-and-ea"
        eyebrow="Trading Strategies and Execution"
        title="Are Cent Accounts Suitable for Scalping and Automated Trading?"
      >

        <Paragraph>
          Some cent accounts can
          be used to evaluate
          short-term trading strategies
          or automated trading systems,
          provided the broker permits
          the relevant trading activity
          and supports the required
          platform functionality.
        </Paragraph>

        <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

          {[
            {
              icon: Clock3,

              title: "Scalping",

              subtitle:
                "Short-Term Trading",

              points: [
                "Review typical and actual spreads.",
                "Monitor execution quality and slippage.",
                "Check restrictions on short-duration positions.",
                "Assess repeated transaction costs.",
              ],
            },
            {
              icon: Settings2,

              title: "Automated Trading",

              subtitle:
                "Expert Advisors and Algorithms",

              points: [
                "Confirm automated trading is permitted.",
                "Adjust contract-size and lot calculations.",
                "Check the account currency and balance logic.",
                "Evaluate cumulative exposure across open positions.",
              ],
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
              >

                <div className="flex items-center gap-3 bg-[#102747] p-4">

                  <Icon
                    size={25}
                    className="shrink-0 text-[#e8bd64]"
                  />

                  <div>

                    <div className="text-[15px] font-black !text-white">
                      {item.title}
                    </div>

                    <div className="mt-1 text-[10px] text-slate-300">
                      {item.subtitle}
                    </div>

                  </div>

                </div>

                <div className="space-y-3 p-4">

                  {item.points.map((point) => (
                    <div
                      key={point}
                      className="flex items-start gap-2"
                    >

                      <CheckCircle2
                        size={16}
                        className="mt-1 shrink-0 text-[#176ac8]"
                      />

                      <span className="text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                        {point}
                      </span>

                    </div>
                  ))}

                </div>

              </div>
            );
          })}

        </div>

        <Paragraph>
          Automated systems that assume
          a specific contract size or
          USD account currency may
          produce unexpected position
          sizes when transferred to a
          cent-denominated account.
          All volume and account balance
          calculations must be reviewed.
        </Paragraph>

        <Paragraph>
          Strategies that increase
          position sizes after losses
          or maintain multiple simultaneous
          positions may accumulate
          substantial financial exposure,
          even when operating on
          a small cent account.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 12 — INITIAL CAPITAL
      ===================================================== */}

      <ArticleSection
        id="cent-account-deposit"
        eyebrow="Minimum Deposits and Trading Capital"
        title="How Much Money Do You Need for a Forex Cent Account?"
      >

        <Paragraph>
          There is no universal minimum
          deposit for forex cent accounts.
          Funding requirements depend
          on the broker, account
          structure, regulated entity,
          payment method and the
          client's country of residence.
        </Paragraph>

        <Paragraph>
          A broker's minimum deposit
          requirement should not be
          confused with the capital
          required to support a
          particular trading strategy.
          Position sizes, margin
          requirements, price volatility
          and transaction costs all
          influence whether a given
          balance can support the
          intended exposure.
        </Paragraph>

        <DepositRiskTable />

        <SubHeading>
          Can You Trade Forex with a $10 Cent Account?
        </SubHeading>

        <Paragraph>
          Some brokers may permit
          deposits of $10 or less,
          depending on their funding
          requirements.
          However, a small initial
          deposit does not automatically
          mean the account can support
          a particular trading strategy.
        </Paragraph>

        <Paragraph>
          A $1 loss on a $10
          balance represents 10%
          of available capital.
          Even relatively small
          spreads or payment fees
          can become significant
          when measured against a
          very small account balance.
        </Paragraph>

        <Note title="Minimum Deposit Does Not Define Suitability">

          Account suitability depends
          on actual contract sizes,
          trading costs, minimum volume,
          required margin and financial
          circumstances. A deposit
          threshold alone cannot
          establish an appropriate
          trading balance.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 13 — LEVERAGE AND RISK
      ===================================================== */}

      <ArticleSection
        id="cent-account-risk"
        eyebrow="Forex Exposure and Risk Management"
        title="Leverage and Risk Management in Cent Accounts"
      >

        <Paragraph>
          Financial leverage allows
          traders to control a
          notional position larger
          than the amount reserved
          as margin.
          Higher available leverage
          can make it possible
          to open larger positions
          relative to account capital,
          potentially increasing
          financial risk.
        </Paragraph>

        <Paragraph>
          Changing the leverage ratio
          does not independently change
          pip value when the underlying
          trading position remains
          identical.
          Its direct effect is on
          the theoretical margin
          required to maintain
          that position.
        </Paragraph>

        <LeverageExample />

        <SubHeading>
          Cent Account Risk Calculation Example
        </SubHeading>

        <Paragraph>
          Consider a hypothetical
          $50 cent account with
          an illustrative risk
          allowance of 1% per
          position.
          The corresponding monetary
          amount is $0.50.
        </Paragraph>

        <Panel
          title="Calculating Position Size from a Risk Amount"
          subtitle="EUR/USD — illustrative cent account calculation"
          icon={Target}
        >

          <div className="grid grid-cols-2 gap-2 bg-[#f5f8fc] p-3 sm:gap-3 sm:p-4">

            {[
              ["Account Balance", "$50"],
              ["Illustrative Risk", "1%"],
              ["Risk Amount", "$0.50"],
              ["Stop-Loss Distance", "50 Pips"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-lg border border-[#dce6ef] bg-white p-3 text-center"
              >

                <div className="text-[11px] text-slate-500">
                  {label}
                </div>

                <Value className="mt-2 text-[23px] text-[#102747] sm:text-[28px]">
                  {value}
                </Value>

              </div>
            ))}

          </div>

          <div className="bg-white px-3 py-4 sm:px-4">

            <div className="rounded-lg bg-[#edf4fc] p-4 text-center text-[18px] font-black text-[#176ac8] sm:text-[24px]">
              0.50 ÷ (50 × 0.10) = 0.10
            </div>

            <div className="mt-4 text-center">

              <div className="text-[11px] font-bold text-slate-500">
                Theoretical Position Size
              </div>

              <Value className="mt-2 text-[36px] text-[#14876b]">
                0.10
              </Value>

              <div className="mt-1 text-[12px] text-slate-500">
                Cent Lot
              </div>

            </div>

            <SourceCaption>
              Assumes a 1,000-unit cent
              contract and a pip value
              of $0.10 per full cent
              lot. Trading costs and
              potential stop-loss slippage
              are excluded.
            </SourceCaption>

          </div>

        </Panel>

        <Paragraph>
          Actual trading losses can
          exceed theoretical calculations
          because of price gaps,
          slippage, fees or other
          execution conditions.
          A conventional stop-loss
          order is not an unconditional
          guarantee of the final
          execution price.
        </Paragraph>

        <TradingToolsShowcase />

      </ArticleSection>

      {/* =====================================================
          SECTION 14 — BROKER COMPARISON
      ===================================================== */}

      <ArticleSection
        id="compare-cent-brokers"
        eyebrow="Comparing Forex Trading Accounts"
        title="How to Compare Forex Cent Account Brokers"
      >

        <Paragraph>
          Comparing cent account
          brokers involves more
          than identifying a low
          minimum deposit or a
          large advertised leverage
          ratio.
          Account specifications,
          underlying exposure,
          transaction costs and
          applicable regulatory
          protections are equally
          important considerations.
        </Paragraph>

        <SelectionChecklist />

        <SubHeading>
          ECN Cent and Micro Account Alternatives
        </SubHeading>

        <Paragraph>
          Cent-denominated accounts
          may use spread-only
          pricing or separate
          commission structures.
          Micro accounts can
          provide another small-volume
          alternative without
          necessarily using cents
          as the account currency.
        </Paragraph>

        <BrokerShowcase
          brokers={secondGroup}
          variant="alternatives"
        />

        <Paragraph>
          Ultima Markets publishes
          information about cent
          account structures, including
          ECN Cent pricing.
          When a commission is
          expressed as 5 USC,
          its equivalent is $0.05,
          not $5.
          Traders must also establish
          whether the charge applies
          per lot, per side or
          per round trip.
        </Paragraph>

        <Paragraph>
          Equiti's Micro account
          is presented as an
          alternative small trading
          account available in
          selected markets.
          It should not be confused
          with a true USC-denominated
          cent account.
        </Paragraph>

        <SubHeading>
          Cent Accounts in International Forex Markets
        </SubHeading>

        <Paragraph>
          International forex traders
          may fund accounts using
          local currencies while
          maintaining a USD or
          USC trading balance.
          This can introduce currency
          conversion costs, exchange-rate
          differences and country-specific
          eligibility considerations.
        </Paragraph>

        <RegionalMarketsTable />

        <Paragraph>
          For traders researching
          accounts in Malaysia,
          Indonesia, Thailand or
          other international markets,
          the advertised account
          conditions should be
          checked against the
          specific legal entity
          providing the service.
        </Paragraph>

        <Paragraph>
          Our{" "}

          <InternalLink href={LINKS.licenses}>
            forex broker license verification resources
          </InternalLink>

          {" "}and{" "}

          <InternalLink href={LINKS.compare}>
            broker comparison
          </InternalLink>

          {" "}pages provide additional
          information about broker
          services and regulatory
          frameworks.
        </Paragraph>

        <CentAccountsCTA />

      </ArticleSection>

      {/* =====================================================
          SECTION 15 — TRANSITION TO STANDARD
      ===================================================== */}

      <ArticleSection
        id="moving-to-standard"
        eyebrow="Understanding Account Transitions"
        title="When Should You Move from a Cent Account to a Standard Account?"
      >

        <Paragraph>
          There is no mandatory
          point at which a forex
          trader must move from
          a cent account to a
          Standard account.
          Different account structures
          provide different contract
          specifications, costs and
          trading features.
        </Paragraph>

        <AccountTransition />

        <Paragraph>
          Before changing account
          types, traders should
          understand how minimum
          position sizes, pip values,
          commission structures
          and margin requirements
          will change.
          A strategy configured
          for one account may
          require substantially
          different settings on
          another.
        </Paragraph>

        <Paragraph>
          Cent accounts can remain
          useful for experienced
          traders evaluating new
          systems or execution
          conditions.
          Their use does not
          necessarily indicate
          a lack of experience.
        </Paragraph>

        <Note title="Increasing Account Size Is Not a Requirement">

          Short-term profitability alone
          does not establish readiness
          for greater financial exposure.
          Performance assessment should
          consider transaction costs,
          drawdown, consistency and
          the risks associated with
          the trading strategy.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 16 — FAQ
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Forex Cent Accounts: Frequently Asked Questions"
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
          SECTION 17 — CONCLUSION
      ===================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="Forex Cent Account Summary"
        title="Conclusion: Are Forex Cent Accounts Worth Using?"
      >

        <Paragraph>
          Forex cent accounts can
          provide access to live
          trading with smaller
          underlying contract sizes.
          They may be useful for
          understanding monetary
          exposure, testing trading
          strategies and evaluating
          the differences between
          simulated and live execution.
        </Paragraph>

        <Panel
          title="Key Facts About Forex Cent Accounts"
          icon={CheckCircle2}
        >

          <div className="space-y-3 bg-[#f5f8fc] p-4">

            {[
              "100 US cents equal one US dollar.",
              "Contract sizes vary by broker and instrument.",
              "Micro accounts are not necessarily cent accounts.",
              "Leverage does not reduce pip value at identical exposure.",
              "Smaller account balances do not eliminate financial risk.",
              "Trading costs and regulatory protections must be compared.",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-lg border border-[#dce6ef] bg-white p-3"
              >

                <CheckCircle2
                  size={19}
                  className="mt-0.5 shrink-0 text-[#14876b]"
                />

                <span className="text-[12px] font-bold leading-6 text-[#102747] sm:text-[13px]">
                  {item}
                </span>

              </div>
            ))}

          </div>

        </Panel>

        <Paragraph>
          The suitability of a cent
          account depends on its
          actual trading specifications,
          minimum underlying exposure,
          transaction costs and the
          purpose for which it is
          being used.
          A larger displayed number
          of cents does not increase
          purchasing power or protect
          the account from market
          losses.
        </Paragraph>

        <Paragraph>
          Readers researching available
          account structures can explore
          our dedicated comparison of{" "}

          <InternalLink href={LINKS.centAccounts}>
            the best forex brokers with cent accounts
          </InternalLink>

          {" "}and consult the relevant
          broker's official documentation
          before making financial
          decisions.
        </Paragraph>

        <div className="!my-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">

          <AlertTriangle
            size={23}
            className="mt-1 shrink-0 text-amber-700"
          />

          <div className="min-w-0">

            <div className="text-[13px] font-black text-amber-900 sm:text-[15px]">
              Trading Risk Warning
            </div>

            <div className="mt-2 text-[11px] leading-7 text-amber-900 sm:text-[12px]">

              This article is provided for
              general educational and
              informational purposes.
              It does not constitute
              investment advice or a
              recommendation to open
              a trading account.
              Leveraged forex and CFD
              trading involves a high
              risk of financial loss.
              Losses may equal or, in
              certain circumstances,
              exceed deposited capital.
              Regulatory protections
              and account conditions
              vary by jurisdiction
              and legal entity.

            </div>

          </div>

        </div>

      </ArticleSection>

      {/* =====================================================
          SECTION 18 — SOURCES
      ===================================================== */}

      <ArticleSection
        id="sources"
        eyebrow="Official Broker Documentation"
        title="Forex Cent Account Sources and References"
      >

        <Paragraph>
          This article uses published
          broker documentation to
          describe cent and Micro
          account characteristics.
          Illustrative contract calculations,
          profit and loss examples
          and the interactive calculator
          use the mathematical assumptions
          explained throughout the guide.
        </Paragraph>

        <Paragraph>
          Account specifications may
          change and can differ between
          regulated entities. Readers
          should consult the current
          official documentation for
          the account applicable to
          their jurisdiction.
        </Paragraph>

        <ArticleSources />

        <div className="mt-5 flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-4">

          <BookOpen
            size={24}
            className="shrink-0 text-[#176ac8]"
          />

          <div className="min-w-0">

            <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
              Account Information Review Date
            </div>

            <div className="mt-1 text-[11px] text-slate-500 sm:text-[12px]">
              December 11, 2026 — Broker Alarab Editorial Team
            </div>

          </div>

        </div>

      </ArticleSection>

    </ArticleLayout>
  );
}