
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  ArrowLeftRight,
  ExternalLink,
  Wallet,
  ShieldCheck,
  BookOpen,
  Coins,
  BarChart3,
  CheckCircle2,
  Info,
  AlertTriangle,
  Layers3,
  Globe2,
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
   ENGLISH ARTICLE — FOREX STARTING CAPITAL
========================================================= */

export const revalidate = 3600;

const SLUG = "how-much-money-to-start-forex-trading";

const HERO_IMAGE =
  "/articles/how-much-money-to-start-forex-trading.webp";

const CATEGORY = "Trading Guides";
const CATEGORY_HREF = "/en/learn-trading";

const ARTICLE = {
  title: "How Much Money Do You Need to Start Forex Trading?",

  seoTitle:
    "How Much Money Do You Need to Start Forex Trading?",

  titleMain: "How Much Money Do You Need",

  titleHighlight: "to Start Forex Trading?",

  description:
    "Find out how much money you need to start forex trading, whether $10, $50 or $100 is enough, and compare broker minimum deposits, account types, leverage and trading risks.",

  subcategory: "Trading Guides",

  articleType: "Forex Trading Guide for Beginners",

  breadcrumb: "Forex Starting Capital",

  author: "Broker Alarab Editorial Team",

  published: "2026-12-08",

  modified: "2026-12-08",

  heroAlt:
    "Forex trading starting capital, minimum broker deposits, account types and financial risk management",

  heroCaption:
    "A practical guide to understanding forex starting capital, minimum deposits, margin requirements and trading risk before opening a live account.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers: "/en/brokers",
  compare: "/en/compare",
  compareAccounts: "/en/compare-accounts",
  lowestSpread: "/en/lowest-spread-brokers",
  bestBrokers: "/en/best-brokers",
  licenses: "/en/licenses",
  tools: "/en/tools",
  learnTrading: "/en/learn-trading",

  standardRaw:
    "/en/articles/standard-vs-raw-spread",

  goldProfit:
    "/en/articles/gold-trading-profit-loss-calculation",

  goldBeginners:
    "/en/articles/gold-trading-for-beginners",

  mt4Mt5:
    "/en/articles/mt4-vs-mt5",

  marketHours:
    "/en/tools/market-hours",
};

/* =========================================================
   SELECTED BROKERS
========================================================= */

const SELECTED_BROKERS = [
  {
    name: "Exness",
    aliases: ["exness"],
  },
  {
    name: "XS",
    aliases: ["xs", "xs-com", "xscom"],
  },
  {
    name: "Ultima Markets",
    aliases: [
      "ultima",
      "ultima-markets",
      "ultimamarkets",
    ],
  },
  {
    name: "Equiti",
    aliases: ["equiti", "equiti-group"],
  },
  {
    name: "Capital.com",
    aliases: [
      "capital",
      "capital-com",
      "capital.com",
      "capitalcom",
    ],
  },
];

/* =========================================================
   TYPES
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

type AccountData = {
  id: number;
  broker_id: number;
  account_name: string | null;
  min_deposit: string | number | null;
};

type PreparedAccount = AccountData & {
  deposit: number | null;
};

type PreparedBroker = BrokerData & {
  displayName: string;
  accounts: PreparedAccount[];
  lowestAccount: PreparedAccount | null;
  lowestDeposit: number | null;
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

function parseDeposit(
  value: string | number | null
): number | null {
  if (value === null || value === undefined) {
    return null;
  }

  if (typeof value === "number") {
    return Number.isFinite(value) && value >= 0
      ? value
      : null;
  }

  const text = value.trim();

  if (!text) return null;

  const normalized = text.toLowerCase();

  if (
    /^(no minimum deposit|no minimum|no minimum required|بدون حد أدنى|لا يوجد حد أدنى)$/.test(
      normalized
    )
  ) {
    return 0;
  }

  /*
    Accept numeric values and explicit USD amounts.
    Do not convert foreign currencies into USD.
    Do not interpret ranges or conditional amounts
    as confirmed fixed minimum deposits.
  */

  const cleaned = text
    .replace(/,/g, "")
    .replace(/\bUSD\b/gi, "")
    .replace(/\bUS\$/gi, "")
    .replace(/\$/g, "")
    .trim();

  if (!/^\d+(\.\d+)?$/.test(cleaned)) {
    return null;
  }

  const amount = Number(cleaned);

  return Number.isFinite(amount) && amount >= 0
    ? amount
    : null;
}

function formatDeposit(value: number | null) {
  if (value === null) {
    return "Account Dependent";
  }

  return `$${value.toLocaleString("en-US", {
    maximumFractionDigits: 2,
  })}`;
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

function isRealAccount(account: AccountData) {
  const name = (account.account_name || "")
    .trim()
    .toLowerCase();

  if (!name) return false;

  return !/demo|practice|virtual|تجريبي|افتراضي/.test(
    name
  );
}

function hasValidReferral(broker: PreparedBroker) {
  return Boolean(
    broker.slug &&
    broker.real_account_url?.trim()
  );
}

/* =========================================================
   FETCH BROKERS AND ACCOUNT DATA
========================================================= */

async function getSelectedBrokers():
  Promise<PreparedBroker[]> {
  const supabase = await createClient();

  const brokersResult = await supabase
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

  if (brokersResult.error) {
    console.error(
      "Forex capital article EN: brokers query failed",
      brokersResult.error.message
    );

    return [];
  }

  const brokers =
    (brokersResult.data || []) as BrokerData[];

  const selected = SELECTED_BROKERS.map(
    (item) => {
      const broker = brokers.find((broker) => {
        const slug = normalizeName(broker.slug);

        const nameEn = normalizeName(
          broker.name_en
        );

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

      if (!broker) return null;

      return {
        ...broker,
        displayName: item.name,
      };
    }
  ).filter(
    (broker): broker is NonNullable<typeof broker> =>
      broker !== null
  );

  if (!selected.length) return [];

  const brokerIds = selected.map(
    (broker) => broker.id
  );

  const accountsResult = await supabase
    .from("broker_accounts")
    .select(`
      id,
      broker_id,
      account_name,
      min_deposit
    `)
    .in("broker_id", brokerIds);

  if (accountsResult.error) {
    console.error(
      "Forex capital article EN: accounts query failed",
      accountsResult.error.message
    );
  }

  const accounts =
    (accountsResult.data || []) as AccountData[];

  return selected.map((broker) => {
    const brokerAccounts = accounts
      .filter(
        (account) =>
          String(account.broker_id) ===
            String(broker.id) &&
          isRealAccount(account)
      )
      .map((account) => ({
        ...account,
        deposit: parseDeposit(
          account.min_deposit
        ),
      }))
      .sort((a, b) => {
        if (
          a.deposit === null &&
          b.deposit === null
        ) {
          return 0;
        }

        if (a.deposit === null) return 1;
        if (b.deposit === null) return -1;

        return a.deposit - b.deposit;
      });

    const lowestAccount =
      brokerAccounts.find(
        (account) => account.deposit !== null
      ) || null;

    return {
      ...broker,
      accounts: brokerAccounts,
      lowestAccount,
      lowestDeposit:
        lowestAccount?.deposit ?? null,
    };
  });
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "How much money do you need to start forex trading?",

    answer:
      "There is no universal minimum amount required to start forex trading. The amount depends on the broker's minimum deposit, position size, margin requirements, stop-loss distance and acceptable risk. A broker's minimum deposit may be considerably lower than the capital required to manage a particular trade.",
  },
  {
    question:
      "Can you start forex trading with $10?",

    answer:
      "Some forex accounts may accept deposits of $10 or less. However, whether you can open a trade depends on minimum position sizes, contract specifications and margin requirements. Such a small balance may provide very limited room for adverse price movements and trading costs.",
  },
  {
    question:
      "Is $50 enough to start forex trading?",

    answer:
      "A $50 deposit may meet the funding requirements of certain brokers and account types. Some accounts may also allow relatively small positions. However, the balance provides limited capacity to absorb losses and is not necessarily suitable for every trader.",
  },
  {
    question:
      "Can you trade forex with $100?",

    answer:
      "Trading forex with $100 may be possible if the broker's deposit and margin requirements permit it. With a standard EUR/USD contract, a 0.01-lot position losing 30 pips would result in an estimated $3 loss before costs, equivalent to 3% of a $100 account balance.",
  },
  {
    question:
      "What is the difference between a minimum deposit and trading capital?",

    answer:
      "A minimum deposit is the amount a broker requires to fund a trading account. Trading capital is the balance available to meet margin requirements, absorb market movements and potential losses, and cover trading costs.",
  },
  {
    question:
      "How much is 0.01 lot in forex?",

    answer:
      "Under standard forex contract specifications of 100,000 units per lot, 0.01 lot represents 1,000 units of the base currency. Actual exposure may differ when a broker uses alternative contract sizes or lot specifications.",
  },
  {
    question:
      "Are cent accounts suitable for small trading balances?",

    answer:
      "Some cent accounts allow smaller actual trading exposures than conventional standard accounts. However, traders should verify contract sizes, lot units and minimum position sizes. Displaying an account balance in cents does not automatically reduce trading risk.",
  },
  {
    question:
      "Can you trade forex without depositing money?",

    answer:
      "A demo account allows you to practise forex trading using virtual funds without making a real deposit. Live trading requires appropriate account funding under the broker's conditions. Demo account results do not guarantee similar results in live trading.",
  },
  {
    question:
      "Does leverage reduce the amount of money needed to trade forex?",

    answer:
      "Leverage reduces the margin required to open a position of a specified size. It does not reduce the loss caused by a price movement when position size remains unchanged. Higher leverage may increase risk if it encourages traders to open larger positions.",
  },
  {
    question:
      "How much money do you need to start trading gold?",

    answer:
      "The amount depends on gold contract specifications, minimum position size, margin requirements and stop-loss distance. If one standard gold lot represents 100 ounces, a 0.01-lot position represents one ounce. A $10 gold price movement would therefore produce a $10 gain or loss before costs.",
  },
  {
    question:
      "Is a forex broker with a lower minimum deposit always better?",

    answer:
      "No. Traders should also compare regulatory authorisation, spreads, commissions, minimum position sizes, contract specifications, withdrawal policies and the legal entity responsible for their account.",
  },
  {
    question:
      "Can you earn a stable monthly income from a small forex account?",

    answer:
      "Forex trading does not guarantee a stable monthly income, regardless of account size. Leveraged trading carries substantial financial risk and may result in the loss of all funds allocated to trading.",
  },
];

/* =========================================================
   SEO CONFIGURATION
========================================================= */

const sources = [
  {
    title: "MetaTrader 5 – Trading Specifications",
    url: "https://www.metatrader5.com/en/terminal/help",
  },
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
    "Forex Trading",
    "Forex Starting Capital",
    "Minimum Deposit",
    "Forex Trading Accounts",
    "Forex for Beginners",
    "Forex Risk Management",
    "Trading Leverage",
    "Forex Margin",
  ],

  keywords: [
    "how much money do you need to start forex trading",
    "how much money to start forex trading",
    "minimum capital for forex trading",
    "minimum deposit forex brokers",
    "forex trading starting capital",
    "can you start forex trading with 10 dollars",
    "can you trade forex with 50 dollars",
    "can you trade forex with 100 dollars",
    "forex trading with small capital",
    "forex trading with a small account",
    "minimum amount to trade forex",
    "how much capital do forex traders need",
    "forex accounts for beginners",
    "low minimum deposit forex brokers",
    "forex cent accounts",
    "standard vs cent forex account",
    "forex account minimum deposit comparison",
    "Exness minimum deposit",
    "XS minimum deposit",
    "Ultima Markets minimum deposit",
    "Equiti minimum deposit",
    "Capital.com minimum deposit",
    "forex lot size and capital",
    "forex leverage and margin requirements",
    "forex risk management for beginners",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Foreign Exchange Trading",
    },
    {
      "@type": "Thing",
      name: "Trading Capital",
    },
    {
      "@type": "Thing",
      name: "Forex Trading Accounts",
    },
    {
      "@type": "Thing",
      name: "Financial Risk Management",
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
    id: "forex-starting-capital",
    label: "How Much Money Do You Need to Start Forex?",
  },
  {
    id: "broker-minimum-deposit",
    label: "Forex Broker Minimum Deposits",
  },
  {
    id: "small-capital",
    label: "Trading Forex With $10, $50 or $100",
  },
  {
    id: "deposit-vs-capital",
    label: "Minimum Deposit vs Trading Capital",
  },
  {
    id: "forex-account-types",
    label: "Forex Account Types and Starting Capital",
  },
  {
    id: "account-deposit-comparison",
    label: "Compare Trading Account Deposits",
  },
  {
    id: "trading-with-100-dollars",
    label: "Trading Forex With $100: Practical Example",
  },
  {
    id: "leverage-and-margin",
    label: "How Leverage and Margin Affect Capital",
  },
  {
    id: "forex-vs-gold-capital",
    label: "Capital Requirements for Forex vs Gold",
  },
  {
    id: "trading-costs",
    label: "Trading Costs and Small Account Balances",
  },
  {
    id: "choose-forex-broker",
    label: "How to Choose a Forex Broker",
  },
  {
    id: "open-forex-account",
    label: "How to Open a Forex Trading Account",
  },
  {
    id: "beginner-mistakes",
    label: "Common Capital Management Mistakes",
  },
  {
    id: "forex-capital-faq",
    label: "Frequently Asked Questions",
  },
  {
    id: "conclusion",
    label: "Conclusion",
  },
];

/* =========================================================
   INTERNAL ARTICLE LINK
========================================================= */

function InternalLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="font-bold !text-[#176ac8] !no-underline hover:!underline"
    >
      {children}
    </Link>
  );
}

/* =========================================================
   BROKER LOGO
   FINAL RESPONSIVE VERSION
========================================================= */

function BrokerLogo({
  broker,
  compact = false,
}: {
  broker: PreparedBroker;
  compact?: boolean;
}) {
  return (
    <Link
      href={`/en/brokers/${broker.slug}`}
      aria-label={`${broker.displayName} broker review`}
      className="!flex w-full items-center justify-center !no-underline"
    >
      {broker.logo ? (
        <img
          src={broker.logo}
          alt={`${broker.displayName} logo`}
          loading="lazy"
          className={
            compact
              ? "!m-0 !h-[65px] !w-[145px] !max-w-none !max-h-none !rounded-none object-contain sm:!h-[55px] sm:!w-[160px]"
              : "!m-0 !h-[55px] !w-[140px] !max-w-full !rounded-none object-contain md:!h-[75px] md:!w-[220px]"
          }
        />
      ) : (
        <span
          dir="ltr"
          className="text-[13px] font-black text-[#102747] sm:text-[16px]"
        >
          {broker.displayName}
        </span>
      )}
    </Link>
  );
}

/* =========================================================
   BROKER CTA BUTTONS
========================================================= */

function BrokerActions({
  broker,
}: {
  broker: PreparedBroker;
}) {
  return (
    <div className="grid w-full grid-cols-2 gap-2">

      <Link
        href={`/en/brokers/${broker.slug}`}
        className="!inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[11px] font-bold !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:min-h-[40px] sm:text-[13px]"
      >
        Broker Review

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
          className="!inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-[#14876b] px-2 text-center text-[11px] font-bold !text-white !no-underline transition hover:bg-[#10735b] sm:min-h-[40px] sm:text-[13px]"
        >
          Open Account

          <ExternalLink
            size={13}
            className="shrink-0"
          />
        </a>
      ) : (
        <span className="inline-flex min-h-[38px] items-center justify-center rounded-lg bg-slate-100 px-2 text-center text-[10px] font-bold text-slate-500 sm:text-[12px]">
          Link Unavailable
        </span>
      )}

    </div>
  );
}

/* =========================================================
   COMMERCIAL DISCLOSURE
========================================================= */

function BrokerDisclosure() {
  return (
    <div className="flex items-start gap-2 border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 text-[10px] leading-6 text-slate-500 sm:px-4 sm:text-[11px]">

      <Info
        size={15}
        className="mt-1 shrink-0 text-[#176ac8]"
      />

      <span>
        Brokers are displayed in no particular
        ranking order. Deposit information is based
        on account data recorded by Broker Alarab
        and may vary depending on the country of
        residence, regulatory entity and payment
        method. A lower minimum deposit does not
        imply lower trading risk. Broker Alarab
        may receive compensation through certain
        commercial referral links.
      </span>

    </div>
  );
}

/* =========================================================
   COMPARISON CTA
========================================================= */

function ComparisonLinks() {
  return (
    <div className="grid grid-cols-2 gap-2 border-t border-[#dce6ef] bg-[#edf4fc] p-3 sm:gap-3">

      <Link
        href={LINKS.compareAccounts}
        className="!flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-2 text-center text-[11px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[13px]"
      >
        <ArrowLeftRight
          size={16}
          className="shrink-0"
        />

        Compare Trading Accounts
      </Link>

      <Link
        href={LINKS.compare}
        className="!flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-2 text-center text-[11px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[13px]"
      >
        Compare Forex Brokers

        <ArrowRight
          size={16}
          className="shrink-0"
        />
      </Link>

    </div>
  );
}

/* =========================================================
   FIRST BROKER SHOWCASE
   MINIMUM DEPOSIT COMPARISON
========================================================= */

function BrokerDepositShowcase({
  brokers,
}: {
  brokers: PreparedBroker[];
}) {
  if (!brokers.length) {
    return (
      <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-4 text-center">

        <p className="!m-0 text-[13px] text-slate-600">
          Explore our forex broker directory for
          account information and minimum deposit
          requirements.
        </p>

        <Link
          href={LINKS.brokers}
          className="mt-3 inline-flex items-center gap-2 text-[13px] font-bold !text-[#176ac8]"
        >
          View Forex Brokers
          <ArrowRight size={16} />
        </Link>

      </div>
    );
  }

  return (
    <aside
      dir="ltr"
      className="!my-6 w-full overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-3.5 sm:px-5">

        <Wallet
          size={22}
          className="shrink-0 text-[#e8bd64]"
        />

        <div>

          <div className="text-[14px] font-black !text-white sm:text-[17px]">
            Forex Broker Minimum Deposit Comparison
          </div>

          <div className="mt-1 text-[10px] text-slate-300 sm:text-[12px]">
            Based on trading account data recorded by Broker Alarab
          </div>

        </div>

      </div>

      {/* DESKTOP AND TABLET */}

      <div className="hidden md:block">

        <table className="!m-0 !w-full !min-w-0 !table-fixed border-collapse">

          <thead>

            <tr className="bg-[#183858]">

              {[
                "Forex Broker",
                "Lowest Deposit",
                "Broker Rating",
                "Account & Review",
              ].map((heading) => (
                <th
                  key={heading}
                  scope="col"
                  className="!w-1/4 !border-0 px-2 py-3 !text-center text-[13px] font-bold !text-white"
                >
                  {heading}
                </th>
              ))}

            </tr>

          </thead>

          <tbody>

            {brokers.map((broker, index) => (

              <tr
                key={broker.id}
                className={`border-b border-[#dce6ef] ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f5f8fc]"
                }`}
              >

                <td className="!border-0 px-3 py-3 !text-center align-middle">

                  <BrokerLogo broker={broker} />

                </td>

                <td className="!border-0 px-3 py-3 !text-center align-middle">

                  <div
                    dir="ltr"
                    className={`font-black text-[#102747] ${
                      broker.lowestDeposit === null
                        ? "text-[13px]"
                        : "text-[25px]"
                    }`}
                  >
                    {formatDeposit(
                      broker.lowestDeposit
                    )}
                  </div>

                  {broker.lowestAccount && (
                    <div
                      dir="ltr"
                      className="mt-1 text-[11px] font-medium text-slate-500"
                    >
                      {broker.lowestAccount.account_name}
                    </div>
                  )}

                </td>

                <td className="!border-0 px-3 py-3 !text-center align-middle">

                  <div
                    dir="ltr"
                    className="inline-flex items-center justify-center gap-1.5"
                  >

                    <span className="text-[25px] font-black text-[#176ac8]">
                      {formatRating(broker.rating)}
                    </span>

                    <span className="text-[17px] text-amber-500">
                      ★
                    </span>

                  </div>

                </td>

                <td className="!border-0 px-3 py-3 !text-center align-middle">

                  <div className="mx-auto max-w-[320px]">

                    <BrokerActions broker={broker} />

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* MOBILE CARDS */}

      <div className="divide-y divide-[#dce6ef] md:hidden">

        {brokers.map((broker, index) => (

          <div
            key={broker.id}
            className={`p-3 ${
              index % 2 === 0
                ? "bg-white"
                : "bg-[#f5f8fc]"
            }`}
          >

            <div className="grid grid-cols-3 items-center gap-2">

              <BrokerLogo
                broker={broker}
                compact
              />

              <div className="text-center">

                <div className="text-[10px] text-slate-500">
                  Lowest Deposit
                </div>

                <div
                  dir="ltr"
                  className={`mt-1 font-black text-[#102747] ${
                    broker.lowestDeposit === null
                      ? "text-[10px]"
                      : "text-[19px]"
                  }`}
                >
                  {formatDeposit(
                    broker.lowestDeposit
                  )}
                </div>

              </div>

              <div className="text-center">

                <div className="text-[10px] text-slate-500">
                  Rating
                </div>

                <div
                  dir="ltr"
                  className="mt-1 flex items-center justify-center gap-1"
                >

                  <span className="text-[19px] font-black text-[#176ac8]">
                    {formatRating(broker.rating)}
                  </span>

                  <span className="text-[12px] text-amber-500">
                    ★
                  </span>

                </div>

              </div>

            </div>

            {broker.lowestAccount && (

              <div
                dir="ltr"
                className="mb-2 mt-1 text-center text-[10px] text-slate-500"
              >
                {broker.lowestAccount.account_name}
              </div>

            )}

            <div className="mt-2">

              <BrokerActions broker={broker} />

            </div>

          </div>

        ))}

      </div>

      <ComparisonLinks />

      <BrokerDisclosure />

    </aside>
  );
}

/* =========================================================
   STARTING CAPITAL TABLE
========================================================= */

const CAPITAL_LEVELS = [
  {
    amount: "$10",
    account: "Cent / Micro",
    description:
      "An extremely limited balance that may not cover the required margin or trading costs.",
  },
  {
    amount: "$50",
    account: "Cent / Micro",
    description:
      "May allow small trading positions depending on contract specifications.",
  },
  {
    amount: "$100",
    account: "Cent / Standard",
    description:
      "Risk management flexibility remains limited when using standard contracts.",
  },
  {
    amount: "$250",
    account: "Standard",
    description:
      "Provides relatively greater flexibility at the same position size.",
  },
  {
    amount: "$500",
    account: "Standard / Raw",
    description:
      "Additional account types may become available depending on broker requirements.",
  },
  {
    amount: "$1,000",
    account: "Standard / Raw / Pro",
    description:
      "Potentially broader account choices and greater margin flexibility.",
  },
];

function StartingCapitalTable() {
  return (
    <div className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

      <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">

        <thead>

          <tr className="bg-[#102747]">

            <th className="w-[22%] !border-0 px-2 py-3 !text-center text-[11px] font-bold !text-white sm:text-[13px]">
              Starting Capital
            </th>

            <th className="w-[28%] !border-0 px-2 py-3 !text-center text-[11px] font-bold !text-white sm:text-[13px]">
              Possible Account
            </th>

            <th className="w-[50%] !border-0 px-2 py-3 !text-center text-[11px] font-bold !text-white sm:text-[13px]">
              Considerations
            </th>

          </tr>

        </thead>

        <tbody>

          {CAPITAL_LEVELS.map((row, index) => (

            <tr
              key={row.amount}
              className={`border-b border-[#dce6ef] ${
                index % 2
                  ? "bg-[#f5f8fc]"
                  : "bg-white"
              }`}
            >

              <td className="!border-0 px-2 py-3 !text-center">

                <span
                  dir="ltr"
                  className="inline-block text-[15px] font-black text-[#176ac8] sm:text-[21px]"
                >
                  {row.amount}
                </span>

              </td>

              <td
                dir="ltr"
                className="!border-0 px-2 py-3 !text-center text-[10px] font-bold leading-5 text-[#102747] sm:text-[13px]"
              >
                {row.account}
              </td>

              <td className="!border-0 px-2 py-3 !text-center align-middle text-[11px] leading-6 text-slate-600 sm:px-4 sm:text-[13px]">
                {row.description}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

      <div className="bg-[#f8fafc] p-3 text-[11px] leading-6 text-slate-500">
        These educational examples illustrate the
        relationship between account balances and
        possible account types. They are not deposit
        recommendations, and not every broker offers
        every account type.
      </div>

    </div>
  );
}

/* =========================================================
   ACCOUNT TYPE CARDS
   SINGLE-LINE HEADER
========================================================= */

const ACCOUNT_TYPES = [
  {
    name: "Cent",
    title: "Cent Account",
    description:
      "Account balances are typically displayed in cents, and smaller contract sizes may be available depending on the broker.",

    features: [
      "Balance displayed in smaller currency units",
      "May allow smaller actual trading exposure",
      "Contract specifications must be verified",
    ],
  },
  {
    name: "Standard",
    title: "Standard Account",
    description:
      "A common forex account type where trading costs may be incorporated into the spread, depending on account conditions.",

    features: [
      "Instrument-specific contract specifications",
      "Potentially simpler pricing structure",
      "Minimum deposits vary between brokers",
    ],
  },
  {
    name: "Raw Spread",
    title: "Raw Spread Account",
    description:
      "Typically offers spreads closer to underlying market prices, often with a separate trading commission.",

    features: [
      "Variable trading spreads",
      "Separate commissions may apply",
      "Total trading costs should be compared",
    ],
  },
];

function AccountTypeCards() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-3 md:grid-cols-3">

      {ACCOUNT_TYPES.map((account) => (

        <div
          key={account.name}
          className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
        >

          <div
            dir="ltr"
            className="flex items-center justify-between gap-2 bg-[#102747] px-4 py-4"
          >

            <div className="text-[17px] font-black text-[#e8bd64] sm:text-[20px]">
              {account.name}
            </div>

            <div
              dir="ltr"
              className="text-right text-[12px] font-bold !text-white sm:text-[13px]"
            >
              {account.title}
            </div>

          </div>

          <div className="p-4">

            <p className="!m-0 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {account.description}
            </p>

            <div className="mt-4 space-y-2.5">

              {account.features.map((feature) => (

                <div
                  key={feature}
                  className="flex items-start gap-2 text-[11px] font-medium leading-6 text-[#102747] sm:text-[12px]"
                >

                  <CheckCircle2
                    size={16}
                    className="mt-1 shrink-0 text-[#14876b]"
                  />

                  {feature}

                </div>

              ))}

            </div>

          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   SECOND BROKER SHOWCASE
   FINAL ACCOUNT COMPARISON CARDS
========================================================= */

function BrokerAccountComparison({
  brokers,
}: {
  brokers: PreparedBroker[];
}) {
  if (!brokers.length) return null;

  const maxAccounts = Math.max(
    1,
    ...brokers.map((broker) => broker.accounts.length)
  );

  return (
    <aside
      dir="ltr"
      className="!my-6 w-full overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
    >

      {/* HEADER */}

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <Layers3
          size={24}
          className="shrink-0 text-[#e8bd64]"
        />

        <div>

          <div className="text-[15px] font-black !text-white sm:text-[19px]">
            Compare Trading Account Deposits
          </div>

          <div className="mt-1 text-[11px] text-slate-300 sm:text-[13px]">
            Explore minimum deposit requirements
            for each broker and account type
          </div>

        </div>

      </div>

      {/* BROKER CARDS */}

      <div className="grid grid-cols-1 gap-3 bg-[#f5f8fc] p-3 sm:grid-cols-2 sm:p-4 lg:grid-cols-3 xl:grid-cols-5">

        {brokers.map((broker) => (

          <div
            key={broker.id}
            className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
          >

            {/* BROKER LOGO AND RATING */}

<div className="flex min-h-[110px] flex-col items-center justify-center border-b border-[#dce6ef] px-3 py-2 sm:min-h-[125px] sm:py-4">

  <Link
    href={`/en/brokers/${broker.slug}`}
    aria-label={`${broker.displayName} broker review`}
    className="!flex h-[80px] w-full items-center justify-center !no-underline sm:h-[65px] lg:!h-[90px]"
  >

    {broker.logo ? (

      <img
        src={broker.logo}
        alt={`${broker.displayName} logo`}
        loading="lazy"
        className="!m-0 !h-[80px] !w-[260px] !max-w-full !max-h-none !rounded-none object-contain sm:!h-[65px] sm:!w-[175px] lg:!h-[90px] lg:!w-[220px]"
      />

    ) : (

      <span
        dir="ltr"
        className="text-[17px] font-black text-[#102747]"
      >
        {broker.displayName}
      </span>

    )}

  </Link>

  <div
    dir="ltr"
    className="mt-2 flex items-center justify-center gap-1.5"
  >

    <span className="text-[23px] font-black text-[#176ac8]">
      {formatRating(broker.rating)}
    </span>

    <span className="text-[16px] text-amber-500">
      ★
    </span>

  </div>

</div>

            {/* ACCOUNT TABLE HEADER */}

            <div className="grid grid-cols-[1fr_95px] items-center border-b border-[#dce6ef] bg-[#edf4fc] px-2 py-3">

              <div className="text-center text-[11px] font-black text-[#102747] sm:text-[12px]">
                Account Type
              </div>

              <div className="text-center text-[11px] font-black text-[#102747] sm:text-[12px]">
                Min. Deposit
              </div>

            </div>

            {/* ALL TRADING ACCOUNTS */}

            <div
              className="flex-1"
              style={{
                minHeight: `${maxAccounts * 48}px`,
              }}
            >

              {broker.accounts.length ? (

                broker.accounts.map(
                  (account, index) => (

                    <div
                      key={account.id}
                      className={`grid min-h-[48px] grid-cols-[1fr_95px] items-center gap-1 border-b border-[#e4ebf2] px-2 py-2 ${
                        index % 2 === 0
                          ? "bg-white"
                          : "bg-[#f5f8fc]"
                      }`}
                    >

                      <div
                        dir="ltr"
                        className="break-words text-center text-[12px] font-bold leading-5 text-[#102747]"
                      >
                        {account.account_name}
                      </div>

                      <div
                        dir="ltr"
                        className="break-words text-center text-[15px] font-black leading-5 text-[#176ac8]"
                      >
                        {account.deposit !== null
                          ? formatDeposit(
                              account.deposit
                            )
                          : account.min_deposit ||
                            "Not Specified"}
                      </div>

                    </div>

                  )
                )

              ) : (

                <div className="p-4 text-center text-[12px] leading-6 text-slate-500">
                  Visit the broker review for
                  available account types and
                  minimum deposit requirements.
                </div>

              )}

            </div>

            {/* BROKER ACTIONS */}

            <div className="mt-auto space-y-2 border-t border-[#dce6ef] bg-white p-3">

              <Link
                href={`/en/brokers/${broker.slug}`}
                className="!flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg border border-[#176ac8] bg-white px-2 text-center text-[12px] font-bold !text-[#176ac8] !no-underline transition hover:bg-blue-50"
              >
                Broker Review

                <ArrowRight
                  size={15}
                  className="shrink-0"
                />
              </Link>

              {hasValidReferral(broker) ? (

                <a
                  href={`/go/${broker.slug}?type=real&source=${SLUG}`}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  aria-label={`Open an account with ${broker.displayName}`}
                  className="!flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-[#14876b] px-2 text-center text-[12px] font-bold !text-white !no-underline transition hover:bg-[#10735b]"
                >
                  Open Account

                  <ExternalLink
                    size={14}
                    className="shrink-0"
                  />

                </a>

              ) : (

                <span className="flex min-h-[40px] w-full items-center justify-center rounded-lg bg-slate-100 text-center text-[11px] font-bold text-slate-500">
                  Link Unavailable
                </span>

              )}

            </div>

          </div>

        ))}

      </div>

      <ComparisonLinks />

      <BrokerDisclosure />

    </aside>
  );
}

/* =========================================================
   RISK EXAMPLE TABLE
========================================================= */

function RiskExampleTable() {
  const rows = [
    { pips: 10, loss: 1 },
    { pips: 20, loss: 2 },
    { pips: 30, loss: 3 },
    { pips: 50, loss: 5 },
    { pips: 100, loss: 10 },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

      <div className="bg-[#102747] px-4 py-3.5">

        <div className="text-[14px] font-black !text-white">
          Example: A $100 Forex Trading Account
        </div>

        <div
          dir="ltr"
          className="mt-1 text-left text-[11px] text-slate-300"
        >
          EUR/USD — 0.01 Lot
        </div>

      </div>

      <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">

        <thead>

          <tr className="bg-[#edf4fc]">

            {[
              "Stop-Loss Distance",
              "Loss Before Costs",
              "Percentage of Balance",
            ].map((heading) => (

              <th
                key={heading}
                className="!border-0 p-2.5 !text-center text-[10px] font-bold text-[#102747] sm:text-[13px]"
              >
                {heading}
              </th>

            ))}

          </tr>

        </thead>

        <tbody>

          {rows.map((row, index) => (

            <tr
              key={row.pips}
              className={`border-b border-[#dce6ef] ${
                index % 2
                  ? "bg-[#f5f8fc]"
                  : "bg-white"
              }`}
            >

              <td
                dir="ltr"
                className="!border-0 p-3 !text-center text-[13px] font-bold text-[#102747] sm:text-[16px]"
              >
                {row.pips} Pips
              </td>

              <td
                dir="ltr"
                className="!border-0 p-3 !text-center text-[15px] font-black text-[#c34b45] sm:text-[19px]"
              >
                -${row.loss.toFixed(2)}
              </td>

              <td className="!border-0 p-3">

                <div
                  dir="ltr"
                  className="text-center text-[14px] font-black text-[#c34b45] sm:text-[19px]"
                >
                  {row.loss}%
                </div>

                <div
                  dir="ltr"
                  className="mx-auto mt-2 h-1.5 max-w-[140px] overflow-hidden rounded-full bg-slate-100"
                >

                  <div
                    className="h-full rounded-full bg-[#c34b45]"
                    style={{
                      width: `${row.loss}%`,
                    }}
                  />

                </div>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

      <div className="bg-[#f8fafc] p-3 text-[11px] leading-6 text-slate-500">
        This example assumes a USD-denominated
        account and a standard contract size of
        100,000 units. Figures exclude commissions,
        slippage and other trading costs.
      </div>

    </div>
  );
}

/* =========================================================
   MARGIN TABLE
========================================================= */

function MarginComparisonTable() {
  const rows = [
    { leverage: "1:30", margin: 1100 / 30 },
    { leverage: "1:50", margin: 1100 / 50 },
    { leverage: "1:100", margin: 1100 / 100 },
    { leverage: "1:200", margin: 1100 / 200 },
    { leverage: "1:500", margin: 1100 / 500 },
    { leverage: "1:1000", margin: 1100 / 1000 },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

      <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">

        <thead>

          <tr className="bg-[#102747]">

            <th className="!border-0 p-3 !text-center text-[11px] font-bold !text-white sm:text-[14px]">
              Leverage
            </th>

            <th className="!border-0 p-3 !text-center text-[11px] font-bold !text-white sm:text-[14px]">
              Theoretical Margin
            </th>

            <th className="!border-0 p-3 !text-center text-[11px] font-bold !text-white sm:text-[14px]">
              Pip Value
            </th>

          </tr>

        </thead>

        <tbody>

          {rows.map((row, index) => (

            <tr
              key={row.leverage}
              className={`border-b border-[#dce6ef] ${
                index % 2
                  ? "bg-[#f5f8fc]"
                  : "bg-white"
              }`}
            >

              <td
                dir="ltr"
                className="!border-0 p-3 !text-center text-[14px] font-bold text-[#102747] sm:text-[17px]"
              >
                {row.leverage}
              </td>

              <td
                dir="ltr"
                className="!border-0 p-3 !text-center text-[16px] font-black text-[#176ac8] sm:text-[20px]"
              >
                ${row.margin.toFixed(2)}
              </td>

              <td
                dir="ltr"
                className="!border-0 p-3 !text-center text-[13px] font-bold text-slate-600 sm:text-[16px]"
              >
                $0.10
              </td>

            </tr>

          ))}

        </tbody>

      </table>

      <div className="bg-[#f8fafc] p-3 text-[11px] leading-6 text-slate-500">
        A hypothetical EUR/USD example using an
        exchange rate of 1.1000, a position size of
        0.01 lot and standard contract specifications.
        Actual margin calculations and available
        leverage depend on the broker, regulatory
        entity and client classification.
      </div>

    </div>
  );
}

/* =========================================================
   GOLD VS FOREX TABLE
========================================================= */

function ForexGoldComparison() {
  const rows = [
    {
      label: "Trading Instrument",
      forex: "EUR/USD",
      gold: "XAU/USD",
    },
    {
      label: "Assumed Contract Size",
      forex: "100,000 Units",
      gold: "100 Ounces",
    },
    {
      label: "Position Size",
      forex: "0.01 Lot",
      gold: "0.01 Lot",
    },
    {
      label: "Price Movement",
      forex: "10 Pips",
      gold: "$10",
    },
    {
      label: "Profit or Loss",
      forex: "$1",
      gold: "$10",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

      <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">

        <thead>

          <tr className="bg-[#102747]">

            <th className="w-[40%] !border-0 p-3 !text-center text-[11px] font-bold !text-white sm:text-[14px]">
              Comparison
            </th>

            <th className="w-[30%] !border-0 p-3 !text-center text-[11px] font-bold !text-white sm:text-[14px]">
              Forex
            </th>

            <th className="w-[30%] !border-0 p-3 !text-center text-[11px] font-bold !text-[#e8bd64] sm:text-[14px]">
              Gold
            </th>

          </tr>

        </thead>

        <tbody>

          {rows.map((row, index) => (

            <tr
              key={row.label}
              className={`border-b border-[#dce6ef] ${
                index % 2
                  ? "bg-[#f5f8fc]"
                  : "bg-white"
              }`}
            >

              <td className="!border-0 p-3 text-[11px] font-bold text-[#102747] sm:text-[13px]">
                {row.label}
              </td>

              <td className="!border-0 p-3 !text-center text-[12px] font-bold text-[#176ac8] sm:text-[15px]">
                {row.forex}
              </td>

              <td className="!border-0 p-3 !text-center text-[12px] font-black text-[#a87924] sm:text-[15px]">
                {row.gold}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

      <div className="bg-[#f8fafc] p-3 text-[11px] leading-6 text-slate-500">
        These are two different hypothetical price
        movements before trading costs. The comparison
        does not imply that gold is always riskier
        than forex. Risk depends on position size,
        volatility and contract specifications.
      </div>

    </div>
  );
}

/* =========================================================
   RELATED ARTICLE CARD
========================================================= */

function RelatedArticle({
  href,
  title,
  description,
  icon: Icon = BookOpen,
}: {
  href: string;
  title: string;
  description: string;
  icon?: typeof BookOpen;
}) {
  return (
    <Link
      href={href}
      className="!my-5 !flex items-center gap-3 rounded-xl border border-blue-100 bg-[#f5f8fc] p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:gap-4 sm:p-5"
    >

      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e5effb] text-[#176ac8] sm:h-14 sm:w-14">

        <Icon size={24} />

      </span>

      <div className="min-w-0 flex-1">

        <div className="mb-1 text-[10px] font-bold text-[#176ac8]">
          Related Trading Guide
        </div>

        <div className="text-[13px] font-black leading-6 !text-[#102747] sm:text-[16px]">
          {title}
        </div>

        <div className="mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">
          {description}
        </div>

      </div>

      <ArrowRight
        size={19}
        className="shrink-0 text-[#176ac8]"
      />

    </Link>
  );
}

/* =========================================================
   PLATFORM NAVIGATION CARDS
========================================================= */

const PLATFORM_SECTIONS = [
  {
    title: "Forex Broker Reviews",
    description:
      "Explore broker regulation, trading accounts, platforms and trading conditions.",
    href: LINKS.brokers,
    icon: ShieldCheck,
  },
  {
    title: "Compare Forex Brokers",
    description:
      "Compare broker features and trading conditions before opening an account.",
    href: LINKS.compare,
    icon: ArrowLeftRight,
  },
  {
    title: "Compare Trading Accounts",
    description:
      "Compare minimum deposits, spreads, commissions and account specifications.",
    href: LINKS.compareAccounts,
    icon: Layers3,
  },
  {
    title: "Lowest Spread Forex Brokers",
    description:
      "Explore trading costs across different forex brokers and account types.",
    href: LINKS.lowestSpread,
    icon: BarChart3,
  },
  {
    title: "Forex Broker Regulation",
    description:
      "Learn about financial regulators and how to verify broker licences.",
    href: LINKS.licenses,
    icon: ShieldCheck,
  },
  {
    title: "Trading Tools & Calculators",
    description:
      "Explore Broker Alarab's tools for understanding trading and financial markets.",
    href: LINKS.tools,
    icon: Coins,
  },
];

function PlatformNavigation() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {PLATFORM_SECTIONS.map((item) => {

        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            className="!flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-white p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:p-4"
          >

            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-12 sm:w-12">

              <Icon size={22} />

            </span>

            <div className="min-w-0 flex-1">

              <div className="text-[13px] font-black !text-[#102747] sm:text-[14px]">
                {item.title}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-500">
                {item.description}
              </div>

            </div>

            <ArrowRight
              size={16}
              className="shrink-0 text-[#176ac8]"
            />

          </Link>
        );
      })}

    </div>
  );
}

/* =========================================================
   ACCOUNT OPENING STEPS
========================================================= */

const OPENING_STEPS = [
  {
    title: "Determine How Much You Can Afford to Lose",

    description:
      "Keep trading funds separate from essential living expenses, financial obligations and emergency savings.",
  },
  {
    title: "Verify the Broker's Regulatory Authorisation",

    description:
      "Identify the legal entity responsible for your account and verify the financial regulator supervising that entity.",
  },
  {
    title: "Compare Available Trading Accounts",

    description:
      "Review minimum deposits, contract sizes, minimum positions, spreads and commissions.",
  },
  {
    title: "Practise With a Demo Account",

    description:
      "Learn how to execute orders, calculate margin and place stop-loss orders before using real funds.",
  },
  {
    title: "Complete Registration and Identity Verification",

    description:
      "If you decide to open a live account, complete the broker's registration and verification process according to applicable requirements.",
  },
  {
    title: "Review Funding and Withdrawal Conditions",

    description:
      "Check available payment methods, fees, supported currencies and minimum deposit and withdrawal amounts before transferring funds.",
  },
];

function AccountOpeningSteps() {
  return (
    <div className="!my-6 space-y-3">

      {OPENING_STEPS.map((step, index) => (

        <div
          key={step.title}
          className="flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-white p-4"
        >

          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#176ac8] text-[15px] font-black text-white">

            {index + 1}

          </span>

          <div className="min-w-0 flex-1">

            <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
              {step.title}
            </div>

            <div className="mt-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {step.description}
            </div>

          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   FINAL CTA
========================================================= */

function FinalCTA() {
  return (
    <div className="!my-6 overflow-hidden rounded-xl bg-[#102747] p-5 text-center sm:p-7">

      <Globe2
        size={30}
        className="mx-auto text-[#e8bd64]"
      />

      <div className="mt-3 text-[18px] font-black leading-8 !text-white sm:text-[23px]">
        Compare Forex Brokers Before Opening Your Account
      </div>

      <p className="!mb-0 !mt-2 text-[12px] leading-7 !text-slate-300 sm:text-[14px]">
        Explore minimum deposits, regulation,
        account specifications and trading costs
        before choosing a forex broker.
      </p>

      <div className="mx-auto mt-5 grid max-w-[650px] grid-cols-2 gap-3">

        <Link
          href={LINKS.brokers}
          className="!flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-3 text-center text-[12px] font-bold !text-white !no-underline hover:bg-[#1058a9] sm:text-[14px]"
        >
          Forex Broker Reviews

          <ArrowRight
            size={16}
            className="shrink-0"
          />
        </Link>

        <Link
          href={LINKS.compareAccounts}
          className="!flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-white px-3 text-center text-[12px] font-bold !text-[#102747] !no-underline hover:bg-blue-50 sm:text-[14px]"
        >
          Compare Trading Accounts

          <ArrowLeftRight
            size={16}
            className="shrink-0"
          />
        </Link>

      </div>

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
        __html: JSON.stringify(schema).replace(
          /</g,
          "\\u003c"
        ),
      }}
    />
  );
}

/* =========================================================
   ARTICLE PAGE
========================================================= */

export default async function ForexStartingCapitalPage() {
  const brokers = await getSelectedBrokers();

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
              How much money do you need to start
              forex trading?
            </Strong>{" "}
            Can you open a forex trading account
            with just $10, $50 or $100? These are
            among the most common questions asked
            by beginners considering entering the
            foreign exchange market.
          </Paragraph>

          <Paragraph>
            There is no universal minimum amount
            required to start trading forex.
            While some brokers accept relatively
            small deposits, other trading accounts
            require significantly higher initial
            funding. Being able to deposit a
            certain amount does not necessarily
            mean that it is sufficient to manage
            positions and trading risks.
          </Paragraph>

          <Paragraph>
            In this guide, Broker Alarab explains
            the relationship between forex
            starting capital, lot sizes, leverage
            and margin requirements. We also
            compare minimum deposits across selected{" "}
            <InternalLink href={LINKS.brokers}>
              forex brokers
            </InternalLink>
            {" "}using trading account information
            recorded in our database.
          </Paragraph>

        </>
      }
    >

      {/* SECTION 1 */}

      <ArticleSection
        id="forex-starting-capital"
        eyebrow="Forex Starting Capital"
        title="How Much Money Do You Need to Start Forex Trading?"
      >

        <Paragraph>
          Some forex brokers allow traders to
          fund accounts with relatively small
          amounts. However, the capital required
          to trade forex is not determined by
          minimum deposits alone. Traders must
          also consider position size, required
          margin and potential losses when market
          prices move against their positions.
        </Paragraph>

        <div className="!my-5 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 sm:p-5">

          <div className="flex items-center gap-2 text-[15px] font-black text-[#102747]">

            <Wallet
              size={22}
              className="shrink-0 text-[#176ac8]"
            />

            The Short Answer

          </div>

          <p className="!mb-0 !mt-2 text-[13px] leading-8 text-slate-700 sm:text-[14px]">

            A deposit of $10, $50 or $100 may
            be enough to fund certain forex
            accounts. However, determining
            how much trading capital you need
            requires an understanding of
            potential losses, margin requirements
            and contract specifications rather
            than relying on minimum deposits alone.

          </p>

        </div>

        <Paragraph>
          When account balances decrease while
          position sizes remain unchanged, gains
          and losses represent a larger percentage
          of the account. Consequently, a position
          that appears small in lot terms may
          represent substantial financial risk
          for a trader with limited capital.
        </Paragraph>

      </ArticleSection>

      {/* SECTION 2 */}

      <ArticleSection
        id="broker-minimum-deposit"
        eyebrow="Forex Broker Comparison"
        title="Forex Broker Minimum Deposit Requirements"
      >

        <Paragraph>
          Minimum deposit requirements vary
          between forex brokers, account types,
          countries and payment methods. The
          following comparison displays the
          lowest numerical deposit recorded
          across the selected brokers&apos; account
          data, together with access to broker
          reviews and account opening pages.
        </Paragraph>

        <BrokerDepositShowcase
          brokers={brokers}
        />

        <Paragraph>
          Minimum deposits should not be the
          only factor when choosing a forex
          broker. A company may offer multiple
          account types with different funding
          requirements. The minimum amount
          accepted through a bank transfer
          may also differ from the amount
          accepted through a debit card or
          electronic payment method.
        </Paragraph>

        <Paragraph>
          Use our{" "}
          <InternalLink href={LINKS.compare}>
            forex broker comparison
          </InternalLink>
          {" "}section to explore additional
          broker features and trading conditions
          before choosing a provider.
        </Paragraph>

      </ArticleSection>

      {/* SECTION 3 */}

      <ArticleSection
        id="small-capital"
        eyebrow="Forex Trading With Small Capital"
        title="Can You Start Forex Trading With $10, $50 or $100?"
      >

        <Paragraph>
          Certain forex accounts may accept
          relatively small deposits, but trading
          flexibility depends on account equity
          and contract specifications. The
          following table illustrates several
          hypothetical starting capital scenarios.
        </Paragraph>

        <StartingCapitalTable />

        <SubHeading>
          Starting Forex Trading With $10
        </SubHeading>

        <Paragraph>
          Some low-deposit trading accounts
          may accept $10 in initial funding.
          However, this balance may not be
          sufficient to cover the required
          margin or absorb even a relatively
          small adverse market movement.
          Minimum position sizes and contract
          specifications determine what is
          actually possible.
        </Paragraph>

        <SubHeading>
          Starting Forex Trading With $50
        </SubHeading>

        <Paragraph>
          A $50 account provides more room
          than a $10 account when position
          size remains unchanged. Nevertheless,
          it is still a limited trading balance.
          A $5 loss would represent 10% of
          the account before additional costs
          are considered.
        </Paragraph>

        <SubHeading>
          Starting Forex Trading With $100
        </SubHeading>

        <Paragraph>
          A $100 deposit may provide access
          to different forex account types,
          depending on the broker. However,
          being able to open an account with
          this amount does not make every
          position size appropriate. Traders
          still need to understand pip values,
          contract sizes and potential losses.
        </Paragraph>

        <Note title="Demo Accounts for Beginners">
          If your primary objective is to
          understand trading platforms and order
          execution, a demo account allows you
          to practise without putting real
          money at risk.
        </Note>

      </ArticleSection>

      {/* SECTION 4 */}

      <ArticleSection
        id="deposit-vs-capital"
        eyebrow="Essential Forex Concepts"
        title="Minimum Deposit vs Trading Capital: What Is the Difference?"
      >

        <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

          <div className="rounded-xl border border-[#dce6ef] bg-white p-4 sm:p-5">

            <Wallet
              size={25}
              className="text-[#176ac8]"
            />

            <div className="mt-3 text-[15px] font-black text-[#102747]">
              Minimum Deposit
            </div>

            <p className="!mb-0 !mt-2 text-[13px] leading-7 text-slate-600">
              The minimum amount a broker
              accepts to fund a particular
              account under its applicable
              conditions and available
              payment methods.
            </p>

          </div>

          <div className="rounded-xl border border-[#dce6ef] bg-white p-4 sm:p-5">

            <ShieldCheck
              size={25}
              className="text-[#14876b]"
            />

            <div className="mt-3 text-[15px] font-black text-[#102747]">
              Trading Capital
            </div>

            <p className="!mb-0 !mt-2 text-[13px] leading-7 text-slate-600">
              The balance available to meet
              margin requirements, cover
              trading costs and absorb
              potential losses, taking into
              account the trader&apos;s financial
              ability to withstand them.
            </p>

          </div>

        </div>

        <Paragraph>
          For example, if a broker accepts
          a minimum deposit of $10 but
          the position you intend to open
          requires $20 in margin, the
          minimum deposit will not be
          sufficient to execute that trade.
        </Paragraph>

        <Paragraph>
          Even when the available balance
          covers the required margin, very
          little free margin may remain.
          This can increase the likelihood
          of forced position closures
          when the market moves against
          open trades.
        </Paragraph>

      </ArticleSection>

      {/* SECTION 5 */}

      <ArticleSection
        id="forex-account-types"
        eyebrow="Forex Trading Account Types"
        title="Which Forex Account Types Can Accommodate Small Trading Balances?"
      >

        <Paragraph>
          The characteristics of a trading
          account cannot be determined from
          its name alone. A standard account
          at one broker may have different
          specifications from an account
          with the same name at another
          broker. Understanding these
          differences is essential when
          comparing account types.
        </Paragraph>

        <AccountTypeCards />

        <Paragraph>
          Some cent accounts may allow
          traders to use smaller actual
          position sizes. However, traders
          should verify what a lot represents
          on the account rather than
          relying solely on the balance
          being displayed in cents.
        </Paragraph>

        <Paragraph>
          When comparing standard and
          raw spread accounts, minimum
          trading sizes and total trading
          costs also matter. Lower quoted
          spreads do not necessarily
          result in lower overall costs
          when separate commissions apply.
        </Paragraph>

        <RelatedArticle
          href={LINKS.standardRaw}
          title="Standard vs Raw Spread Accounts"
          description="Understand the differences between standard and raw spread accounts, including spreads, commissions and overall trading costs."
          icon={Layers3}
        />

      </ArticleSection>

      {/* SECTION 6 */}

      <ArticleSection
        id="account-deposit-comparison"
        eyebrow="Trading Account Comparison"
        title="Compare Minimum Deposits by Forex Trading Account Type"
      >

        <Paragraph>
          Forex brokers may provide several
          account types with different funding
          requirements. Standard accounts,
          raw spread accounts and professional
          accounts may have different minimum
          deposits. Consequently, the lowest
          advertised broker deposit may be
          lower than the amount required for
          the specific account you want to use.
        </Paragraph>

        <BrokerAccountComparison
          brokers={brokers}
        />

        <Paragraph>
          This comparison displays the
          trading account information
          recorded in our database for
          each selected broker. Where
          a fixed numerical deposit
          requirement is unavailable,
          traders should consult the
          broker&apos;s current conditions
          for the specific account.
        </Paragraph>

        <Paragraph>
          For a more detailed comparison,
          visit our{" "}
          <InternalLink href={LINKS.compareAccounts}>
            trading account comparison
          </InternalLink>
          {" "}section to explore differences
          in account specifications,
          spreads and trading costs.
        </Paragraph>

      </ArticleSection>

      {/* SECTION 7 */}

      <ArticleSection
        id="trading-with-100-dollars"
        eyebrow="Practical Forex Trading Example"
        title="How Does Position Size Affect a $100 Forex Trading Account?"
      >

        <Paragraph>
          Suppose you have a forex trading
          account with a balance of $100
          and intend to open a 0.01-lot
          position on EUR/USD, the euro
          against the US dollar.
        </Paragraph>

        <Paragraph>
          With a standard contract size
          of 100,000 units, a 0.01-lot
          position represents 1,000 euros.
          Under these assumptions, the
          monetary value of one pip is
          approximately $0.10.
        </Paragraph>

        <RiskExampleTable />

        <Paragraph>
          A 30-pip loss in this example
          corresponds to $3 before trading
          costs, equivalent to 3% of
          a $100 account. If the account
          balance were $500 while the
          position remained unchanged,
          the same loss would represent
          0.6% of the balance.
        </Paragraph>

        <SubHeading>
          How to Estimate Forex Capital Based on Risk
        </SubHeading>

        <div className="!my-5 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center sm:p-6">

          <div className="text-[12px] font-bold text-[#102747]">
            Theoretical Trading Capital Formula
          </div>

          <div className="mt-3 text-[15px] font-black leading-8 text-[#176ac8] sm:text-[21px]">
            Estimated Loss ÷ Risk Percentage
            Expressed as a Decimal
          </div>

          <div
            dir="ltr"
            className="mt-4 rounded-lg bg-white p-3 text-[21px] font-black text-[#102747] sm:text-[27px]"
          >
            $3 ÷ 0.01 = $300
          </div>

          <div className="mt-3 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
            An educational example assuming
            a hypothetical risk level of 1%
            and an estimated loss of $3
            before trading costs.
          </div>

        </div>

        <Paragraph>
          This calculation is not a
          recommendation to deposit $300.
          It simply illustrates the
          theoretical account balance
          at which a $3 loss would
          represent 1% of the account.
          It does not incorporate free
          margin requirements, trading
          costs or execution conditions.
        </Paragraph>

      </ArticleSection>

      {/* SECTION 8 */}

      <ArticleSection
        id="leverage-and-margin"
        eyebrow="Forex Leverage and Margin"
        title="How Does Leverage Affect the Amount of Capital You Need?"
      >

        <Paragraph>
          Forex leverage allows traders
          to control a notional position
          value greater than the margin
          allocated to that position.
          Higher leverage generally
          reduces the theoretical margin
          required to open a position
          of the same size.
        </Paragraph>

        <Paragraph>
          For example, suppose a EUR/USD
          position has a notional value
          equivalent to $1,100. Its
          theoretical margin requirement
          would vary according to the
          applicable leverage ratio,
          as illustrated below.
        </Paragraph>

        <MarginComparisonTable />

        <Paragraph>
          Although margin requirements
          differ across these examples,
          pip value remains $0.10 when
          position size and contract
          specifications remain unchanged.
          Higher leverage therefore does
          not reduce the loss caused by
          an adverse price movement
          on the same position.
        </Paragraph>

        <Note title="Leverage Risk Warning">
          Higher leverage does not make
          forex trading with small capital
          safer. It can lead to substantial
          losses when used to increase
          position sizes. Maximum available
          leverage also varies by country,
          regulatory entity and client
          classification.
        </Note>

      </ArticleSection>

      {/* SECTION 9 */}

      <ArticleSection
        id="forex-vs-gold-capital"
        eyebrow="Forex vs Gold Trading"
        title="How Much Money Do You Need to Trade Gold Compared With Forex?"
      >

        <Paragraph>
          Calculating trading profits and
          losses on gold differs from
          currency pairs because of contract
          specifications and price movement
          units. Using a 0.01-lot position
          on two different instruments
          does not necessarily create
          equivalent financial exposure.
        </Paragraph>

        <ForexGoldComparison />

        <Paragraph>
          If a standard gold contract
          represents 100 troy ounces,
          a 0.01-lot position represents
          one ounce. In this example,
          a $10 movement in the price
          of gold results in a $10
          gain or loss before trading costs.
        </Paragraph>

        <Paragraph>
          A $10 loss represents 10%
          of a $100 trading account.
          This demonstrates why contract
          size and the monetary value
          of price movements are important
          when estimating the capital
          required to trade gold.
        </Paragraph>

        <RelatedArticle
          href={LINKS.goldProfit}
          title="How to Calculate Gold Trading Profit and Loss"
          description="Use our interactive XAUUSD calculator to understand gold lot sizes, price movements and estimated stop-loss risk."
          icon={Coins}
        />

        <Paragraph>
          You can also explore our{" "}
          <InternalLink href={LINKS.goldBeginners}>
            gold trading guide for beginners
          </InternalLink>
          {" "}to understand the characteristics
          of gold trading and how it differs
          from foreign exchange trading.
        </Paragraph>

      </ArticleSection>

      {/* SECTION 10 */}

      <ArticleSection
        id="trading-costs"
        eyebrow="Forex Trading Costs"
        title="How Do Trading Costs Affect Small Forex Accounts?"
      >

        <Paragraph>
          The financial outcome of a
          trade is not limited to gains
          or losses resulting from market
          movements. Trading costs can
          also reduce account balances,
          and their relative impact
          becomes greater when trading
          with limited capital.
        </Paragraph>

        <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

          {[
            {
              title: "Spread",

              description:
                "The difference between the buy and sell price of an instrument, which may vary with liquidity, market conditions and account type.",
            },
            {
              title: "Trading Commission",

              description:
                "A separate fee that may be charged when opening or closing a trading position, depending on the broker's pricing structure.",
            },
            {
              title: "Overnight Financing and Swaps",

              description:
                "Financing charges or credits associated with holding certain trading positions overnight, subject to account conditions.",
            },
            {
              title: "Funding and Currency Conversion Fees",

              description:
                "Potential deposit, withdrawal and currency conversion charges that depend on the broker and payment method.",
            },
          ].map((item) => (

            <div
              key={item.title}
              className="rounded-xl border border-[#dce6ef] bg-white p-4"
            >

              <div className="text-[14px] font-black text-[#102747]">
                {item.title}
              </div>

              <p className="!mb-0 !mt-2 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {item.description}
              </p>

            </div>

          ))}

        </div>

        <Paragraph>
          If a series of trades generates
          $5 in total trading costs,
          those costs represent 10%
          of a $50 account but only
          1% of a $500 account.
          Understanding total trading
          expenses is therefore particularly
          important when working with
          limited starting capital.
        </Paragraph>

        <RelatedArticle
          href={LINKS.lowestSpread}
          title="Compare the Lowest Spread Forex Brokers"
          description="Explore trading spreads and account specifications to compare costs across forex brokers."
          icon={BarChart3}
        />

      </ArticleSection>

      {/* SECTION 11 */}

      <ArticleSection
        id="choose-forex-broker"
        eyebrow="Choosing a Forex Broker"
        title="How to Choose a Forex Broker Based on Your Starting Capital"
      >

        <Paragraph>
          A lower minimum deposit does
          not automatically make a forex
          broker better or safer. Traders
          should evaluate several important
          factors before choosing a broker,
          regardless of how much money
          they intend to allocate to trading.
        </Paragraph>

        <SubHeading>
          Regulatory Authorisation and Legal Entity
        </SubHeading>

        <Paragraph>
          Identify the legal name of
          the company responsible for
          your trading account and verify
          its regulatory authorisation.
          The same broker brand may operate
          through several legal entities,
          with different regulatory protections
          and client eligibility requirements.
        </Paragraph>

        <Paragraph>
          Visit our{" "}
          <InternalLink href={LINKS.licenses}>
            forex broker regulation
          </InternalLink>
          {" "}section to learn about
          financial regulators and
          how to verify broker licences.
        </Paragraph>

        <SubHeading>
          Account Specifications and Minimum Trade Sizes
        </SubHeading>

        <Paragraph>
          Review contract sizes, minimum
          lot sizes, pip values, margin
          requirements and stop-out policies,
          in addition to minimum deposits.
          These specifications determine
          how much capital is required
          to maintain trading positions.
        </Paragraph>

        <SubHeading>
          Trading Platforms and Demo Accounts
        </SubHeading>

        <Paragraph>
          Understanding the available
          trading platforms and being
          able to practise order execution
          and risk management tools
          are important considerations
          before opening a live trading
          account.
        </Paragraph>

        <Paragraph>
          If you are unfamiliar with
          MetaTrader 4 and MetaTrader 5,
          read our{" "}
          <InternalLink href={LINKS.mt4Mt5}>
            MT4 vs MT5 comparison
          </InternalLink>
          {" "}to understand the
          differences between these
          trading platforms.
        </Paragraph>

        <PlatformNavigation />

      </ArticleSection>

      {/* SECTION 12 */}

      <ArticleSection
        id="open-forex-account"
        eyebrow="Opening a Forex Trading Account"
        title="How to Open a Forex Trading Account as a Beginner"
      >

        <Paragraph>
          Before depositing money into
          a live forex trading account,
          it is important to understand
          the broker&apos;s conditions, the
          financial instruments you intend
          to trade and whether the risks
          are compatible with your financial
          circumstances and experience.
        </Paragraph>

        <AccountOpeningSteps />

        <Paragraph>
          Eligibility to open a forex
          account depends on your country
          of residence, the broker&apos;s
          regulatory entity and its
          client acceptance policies.
          Available leverage, account types
          and financial protections may
          differ between jurisdictions.
        </Paragraph>

        <Paragraph>
          Explore our{" "}
          <InternalLink href={LINKS.bestBrokers}>
            best forex brokers
          </InternalLink>
          {" "}section and{" "}
          <InternalLink href={LINKS.learnTrading}>
            forex trading education
          </InternalLink>
          {" "}resources for additional
          information before deciding
          whether to open a live account.
        </Paragraph>

      </ArticleSection>

      {/* SECTION 13 */}

      <ArticleSection
        id="beginner-mistakes"
        eyebrow="Forex Capital Management"
        title="Common Mistakes to Avoid When Starting Forex Trading With Small Capital"
      >

        <div className="!my-6 space-y-3">

          {[
            {
              title: "Trading With Money Needed for Essential Expenses",

              description:
                "Using money allocated to rent, bills, living expenses or emergency savings can expose your financial circumstances to substantial risk.",
            },
            {
              title: "Using Leverage to Compensate for Insufficient Capital",

              description:
                "Lower margin requirements do not mean lower potential losses. Opening oversized positions may rapidly deplete an account balance.",
            },
            {
              title: "Ignoring Minimum Trading Position Sizes",

              description:
                "An account may accept a low deposit while its minimum position size remains inappropriate for the available balance.",
            },
            {
              title: "Underestimating Trading Costs",

              description:
                "Spreads, commissions and overnight financing charges may consume a significant portion of a small account balance.",
            },
            {
              title: "Expecting Fast or Consistent Trading Profits",

              description:
                "Forex trading offers no guaranteed daily or monthly returns. Attempting to achieve unrealistic targets may encourage excessive risk-taking.",
            },
            {
              title: "Trading Without Understanding Contract Specifications",

              description:
                "Understand pip values, contract sizes and margin requirements before opening positions, as lot units and account specifications can differ between brokers.",
            },
          ].map((item) => (

            <div
              key={item.title}
              className="flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-4"
            >

              <AlertTriangle
                size={21}
                className="mt-0.5 shrink-0 text-[#c18a32]"
              />

              <div className="min-w-0 flex-1">

                <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                  {item.title}
                </div>

                <div className="mt-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                  {item.description}
                </div>

              </div>

            </div>

          ))}

        </div>

        <Paragraph>
          Before trading, it is also
          useful to understand{" "}
          <InternalLink href={LINKS.marketHours}>
            forex market opening hours
          </InternalLink>
          {" "}and trading session overlaps,
          because liquidity, spreads and
          execution conditions can vary
          throughout the trading day.
        </Paragraph>

      </ArticleSection>

      {/* SECTION 14 */}

      <ArticleSection
        id="forex-capital-faq"
        eyebrow="Frequently Asked Questions"
        title="Forex Starting Capital: Frequently Asked Questions"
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

      {/* SECTION 15 */}

      <ArticleSection
        id="conclusion"
        eyebrow="Final Considerations"
        title="How Much Money Do You Actually Need to Start Forex Trading?"
      >

        <Paragraph>
          There is no single amount
          that can be considered appropriate
          starting capital for every
          forex trader. Some brokers
          may accept relatively small
          deposits, but minimum deposit
          requirements do not establish
          whether an account can absorb
          potential losses or meet margin
          requirements effectively.
        </Paragraph>

        <Paragraph>
          Estimating forex starting
          capital requires an understanding
          of contract sizes, minimum
          position sizes, pip values,
          leverage and trading costs.
          It also requires considering
          how much money an individual
          can afford to lose without
          compromising essential financial
          obligations.
        </Paragraph>

        <Paragraph>
          Before opening a forex trading
          account, use Broker Alarab&apos;s
          broker reviews, account comparisons
          and regulatory information.
          Always verify the broker&apos;s
          applicable conditions and the
          legal entity responsible for
          your trading account.
        </Paragraph>

        <FinalCTA />

        <div className="!my-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">

          <AlertTriangle
            size={21}
            className="mt-0.5 shrink-0 text-amber-600"
          />

          <div className="text-[12px] leading-7 text-amber-900 sm:text-[13px]">

            <strong>
              Risk Warning:
            </strong>{" "}

            Leveraged forex and CFD trading
            involves substantial financial
            risk and may result in the
            loss of all funds allocated
            to trading. The information
            and examples provided in this
            article are educational and
            do not constitute investment
            recommendations or guarantees
            of future returns. Trading
            conditions and regulatory
            protections vary by jurisdiction
            and broker.

          </div>

        </div>

      </ArticleSection>

    </ArticleLayout>
  );
}
