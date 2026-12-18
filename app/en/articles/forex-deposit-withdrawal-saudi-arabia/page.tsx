import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  ArrowLeftRight,
  ArrowDownLeft,
  ArrowUpRight,
  CreditCard,
  Landmark,
  Wallet,
  Smartphone,
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  Clock3,
  CircleDollarSign,
  Calculator,
  CheckCircle2,
  ExternalLink,
  Globe2,
  FileText,
  LockKeyhole,
  BookOpen,
  Info,
  Building2,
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
   FOREX DEPOSIT AND WITHDRAWAL IN SAUDI ARABIA
   ENGLISH ARTICLE
========================================================= */

export const revalidate = 3600;

const SLUG = "forex-deposit-withdrawal-saudi-arabia";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const CATEGORY = "Trading Guides";

const CATEGORY_HREF = "/en/learn-trading";

const ARTICLE = {
  title: "Forex Deposit and Withdrawal Methods in Saudi Arabia",

  seoTitle: "Forex Deposits and Withdrawals in Saudi Arabia",

  shortTitle: "Forex Payments in Saudi Arabia",

  titleMain: "Forex Deposit and Withdrawal Methods",

  titleHighlight: "in Saudi Arabia",

  description:
    "Explore forex deposit and withdrawal methods in Saudi Arabia, including bank transfers, mada, Visa, Mastercard and Apple Pay. Compare broker funding conditions, fees and SAR currency conversion costs.",

  subcategory: CATEGORY,

  articleType: "Saudi Arabia Forex Payment Guide",

  breadcrumb: "Forex Payments in Saudi Arabia",

  author: "Broker Alarab Editorial Team",

  published: "2026-12-17",

  modified: "2026-12-17",

  heroAlt:
    "Forex deposit and withdrawal methods in Saudi Arabia using bank transfers, payment cards and Saudi riyals",

  heroCaption:
    "Forex funding options and withdrawal conditions in Saudi Arabia depend on the broker, payment provider, legal entity and account currency.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  saudiBrokers:
    "/best-brokers/saudi-arabia",

  openAccount:
    "/en/articles/open-forex-account-saudi-arabia",

  goldTrading:
    "/en/articles/gold-trading-in-saudi-arabia",

  startingCapital:
    "/en/articles/how-much-money-to-start-forex-trading",

  verifyLicense:
    "/en/articles/how-to-verify-forex-broker-license",

  detectScams:
    "/en/articles/how-to-detect-scam-brokers",

  complaints:
    "/en/articles/how-to-file-forex-broker-complaint",

  recoverMoney:
    "/en/articles/how-to-recover-money-from-forex-scams",

  clientFunds:
    "/en/articles/how-forex-brokers-protect-client-funds",

  brokers: "/en/brokers",

  licenses: "/en/licenses",

  compareAccounts: "/en/compare-accounts",
};

const SOURCES = {
  sama:
    "https://www.sama.gov.sa/ar-sa/MediaCenter/News/Pages/news-557.aspx",

  cma: "https://cma.org.sa/en",

  exness:
    "https://get.exness.help/hc/en-us/articles/10888943315228-Payment-method-information",

  xs:
    "https://www.xs.com/en/accounts/funding-methods/",

  xsWithdrawals:
    "https://www.xs.com/en/accounts/funding-methods/withdrawals/",

  equiti:
    "https://www.equiti.com/uae-en/deposits-withdrawals/",

  ultima:
    "https://www.ultimamarkets.com/pdf/UM_AML_POLICY.pdf",
};

/* =========================================================
   SELECTED BROKERS
========================================================= */

const SELECTED_BROKERS = [
  {
    name: "Exness",
    nameEn: "Exness",
    aliases: ["exness"],

    description:
      "Available funding methods, limits, fees and processing times are displayed in the Personal Area according to the account's registered region.",

    methods: "Regional availability",

    minimum: "Account and method dependent",

    fees: "Payment method dependent",

    withdrawal: "Method dependent",

    source: SOURCES.exness,
  },
  {
    name: "XS",
    nameEn: "XS",
    aliases: ["xs", "xs-com", "xs.com"],

    description:
      "Publishes funding schedules covering bank transfers, payment cards and selected electronic wallets.",

    methods: "Cards, banks, wallets*",

    minimum: "Method dependent",

    fees: "Generally no internal fees*",

    withdrawal: "Published method schedule",

    source: SOURCES.xs,
  },
  {
    name: "Equiti",
    nameEn: "Equiti",
    aliases: ["equiti", "equiti-group"],

    description:
      "The group offers banking and digital payment solutions, with currencies and conditions varying by legal entity.",

    methods: "Cards, banks, digital payments*",

    minimum: "Account and method dependent",

    fees: "Entity and method dependent",

    withdrawal: "Provider dependent",

    source: SOURCES.equiti,
  },
  {
    name: "Ultima Markets",
    nameEn: "Ultima Markets",
    aliases: [
      "ultima-markets",
      "ultimamarkets",
      "ultima",
    ],

    description:
      "Published funding policies emphasize matching trading account ownership with the ownership of the payment method.",

    methods: "Banking and electronic options*",

    minimum: "Account and method dependent",

    fees: "Check client portal",

    withdrawal: "Payment method dependent",

    source: SOURCES.ultima,
  },
];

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
  description: string;
  methods: string;
  minimum: string;
  fees: string;
  withdrawal: string;
  source: string;
};

function normalizeName(
  value: string | null | undefined
) {
  return (value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function hasValidReferral(broker: PreparedBroker) {
  if (!broker.slug || !broker.real_account_url?.trim()) {
    return false;
  }

  try {
    const url = new URL(broker.real_account_url);

    return (
      url.protocol === "https:" ||
      url.protocol === "http:"
    );
  } catch {
    return false;
  }
}

async function getSelectedBrokers(): Promise<PreparedBroker[]> {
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
        "Saudi funding article EN: broker query failed",
        result.error.message
      );

      return [];
    }

    const brokers = (result.data || []) as BrokerData[];

    return SELECTED_BROKERS.map((item) => {
      const broker = brokers.find((broker) => {
        const slug = normalizeName(broker.slug);

        const nameEn = normalizeName(broker.name_en);

        const name = normalizeName(broker.name);

        return (
          Boolean(broker.slug) &&
          (
            item.aliases.some(
              (alias) => normalizeName(alias) === slug
            ) ||
            nameEn === normalizeName(item.nameEn) ||
            name === normalizeName(item.nameEn)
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

        description: item.description,

        methods: item.methods,

        minimum: item.minimum,

        fees: item.fees,

        withdrawal: item.withdrawal,

        source: item.source,
      };
    }).filter(
      (broker): broker is PreparedBroker =>
        broker !== null
    );
  } catch (error) {
    console.error(
      "Saudi funding article EN: broker data error",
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
    "Forex Trading Saudi Arabia",
    "Deposits and Withdrawals",
    "Forex Payment Methods",
    "Saudi Riyal",
    "Bank Transfers",
    "Broker Funding",
  ],

  keywords: [
    "forex deposit and withdrawal methods Saudi Arabia",
    "forex deposits Saudi Arabia",
    "forex withdrawals Saudi Arabia",
    "forex payment methods Saudi Arabia",
    "forex brokers accepting mada",
    "forex brokers accepting Apple Pay Saudi Arabia",
    "forex deposit Saudi riyal",
    "SAR forex account funding",
    "withdraw forex profits to Saudi bank account",
    "forex broker bank transfer Saudi Arabia",
    "forex deposit withdrawal fees",
    "forex withdrawal processing time",
    "forex broker minimum withdrawal",
    "forex broker minimum deposit Saudi Arabia",
    "forex card deposit declined Saudi Arabia",
    "Exness deposit withdrawal Saudi Arabia",
    "XS deposit withdrawal Saudi Arabia",
    "Equiti funding methods",
    "Ultima Markets deposit withdrawal",
    "SAR to USD forex deposit conversion",
    "forex funding methods comparison",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Forex Broker Deposits and Withdrawals",
    },
    {
      "@type": "Thing",
      name: "Forex Trading in Saudi Arabia",
    },
    {
      "@type": "Thing",
      name: "Saudi Riyal",
    },
    {
      "@type": "Thing",
      name: "Bank Transfers",
    },
    {
      "@type": "Thing",
      name: "Electronic Payment Methods",
    },
  ],
};

export const metadata = createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "saudi-forex-payment-methods",
    label: "Forex Payment Methods in Saudi Arabia",
  },
  {
    id: "saudi-bank-transfers",
    label: "Deposits and Withdrawals via Saudi Banks",
  },
  {
    id: "mada-visa-mastercard-apple-pay",
    label: "mada, Visa, Mastercard and Apple Pay",
  },
  {
    id: "electronic-wallets",
    label: "E-Wallets and Alternative Payment Methods",
  },
  {
    id: "payment-method-comparison",
    label: "Comparing Payment Fees and Processing Times",
  },
  {
    id: "saudi-riyal-currency-conversion",
    label: "SAR Deposits and Currency Conversion",
  },
  {
    id: "broker-funding-comparison",
    label: "Forex Broker Funding Comparison",
  },
  {
    id: "deposit-withdrawal-problems",
    label: "Deposit Rejections and Withdrawal Delays",
  },
  {
    id: "protect-trading-funds",
    label: "Protecting Your Trading Funds",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
];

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
      <div className="flex items-center gap-3 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <div className="shrink-0 text-[#e8bd64]">
          {icon}
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-[13px] font-black leading-6 !text-white sm:text-[17px]">
            {title}
          </div>

          {subtitle && (
            <div className="mt-1 text-[10px] leading-5 !text-slate-300 sm:text-[12px]">
              {subtitle}
            </div>
          )}
        </div>
      </div>

      {children}

      {footer && (
        <div className="border-t border-slate-200 bg-[#f8fafc] px-3 py-2.5 text-[11px] leading-6 text-slate-600 sm:px-4 sm:text-[12px]">
          {footer}
        </div>
      )}
    </div>
  );
}

function SaudiFlag() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="https://flagcdn.com/w80/sa.png"
      alt="Saudi Arabia flag"
      width={42}
      height={28}
      loading="lazy"
      decoding="async"
      className="!m-0 h-7 w-[42px] shrink-0 rounded-sm object-contain"
    />
  );
}

/* =========================================================
   SAUDI PAYMENT METHODS OVERVIEW
========================================================= */

function SaudiPaymentMethods() {
  const methods = [
    {
      icon: Landmark,
      title: "Bank Transfers",
      description: "From an account held in your name.",
      text: "text-[#176ac8]",
      background: "bg-blue-50 border-blue-100",
    },
    {
      icon: CreditCard,
      title: "Visa / Mastercard",
      description: "Eligible debit and credit cards.",
      text: "text-[#14876b]",
      background: "bg-emerald-50 border-emerald-100",
    },
    {
      icon: CreditCard,
      title: "mada",
      description: "Subject to card and gateway support.",
      text: "text-[#14876b]",
      background: "bg-emerald-50 border-emerald-100",
    },
    {
      icon: Smartphone,
      title: "Apple Pay",
      description: "Where supported by the broker and card.",
      text: "text-[#102747]",
      background: "bg-slate-50 border-slate-200",
    },
    {
      icon: Wallet,
      title: "E-Wallets",
      description: "Subject to regional availability.",
      text: "text-violet-700",
      background: "bg-violet-50 border-violet-100",
    },
    {
      icon: Globe2,
      title: "International Transfers",
      description: "Depending on the bank and currency.",
      text: "text-amber-700",
      background: "bg-amber-50 border-amber-100",
    },
  ];

  return (
    <Panel
      title="Forex Funding Methods to Check in Saudi Arabia"
      icon={<SaudiFlag />}
      footer={
        <>
          Listing a payment method does not confirm
          availability at every broker in Saudi Arabia.
          Check the legality of the service and the
          options supported by your account and bank.
        </>
      }
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:grid-cols-3 lg:grid-cols-6 sm:p-4">
        {methods.map((method) => {
          const Icon = method.icon;

          return (
            <div
              key={method.title}
              className={`min-w-0 rounded-xl border p-2.5 sm:p-3 ${method.background}`}
            >
              <div className="flex items-center gap-2">
                <Icon
                  size={22}
                  className={`shrink-0 ${method.text}`}
                />

                <div className="min-w-0 text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                  {method.title}
                </div>
              </div>

              <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
                {method.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   DEPOSIT AND WITHDRAWAL FLOW
========================================================= */

function MoneyTransferFlow() {
  const operations = [
    {
      title: "Depositing Funds",
      icon: ArrowDownLeft,
      color: "text-[#14876b]",
      background: "border-emerald-200 bg-emerald-50",
      steps: [
        "Your bank account or card",
        "Payment service provider",
        "Broker wallet or trading account",
      ],
    },
    {
      title: "Withdrawing Funds",
      icon: ArrowUpRight,
      color: "text-[#176ac8]",
      background: "border-blue-200 bg-blue-50",
      steps: [
        "Broker withdrawal request",
        "Review and payment processing",
        "Eligible payment method in your name",
      ],
    },
  ];

  return (
    <Panel
      title="How Does Money Move Between Your Bank and Broker?"
      icon={<ArrowLeftRight size={25} />}
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:gap-4 sm:p-4">
        {operations.map((operation) => {
          const Icon = operation.icon;

          return (
            <div
              key={operation.title}
              className={`min-w-0 rounded-xl border p-2.5 sm:p-4 ${operation.background}`}
            >
              <div className="flex items-center justify-center gap-2">
                <Icon
                  size={23}
                  className={`shrink-0 ${operation.color}`}
                />

                <div className={`text-[13px] font-black sm:text-[17px] ${operation.color}`}>
                  {operation.title}
                </div>
              </div>

              <div className="mt-3 space-y-2">
                {operation.steps.map((step, index) => (
                  <div key={step}>
                    <div className="rounded-lg border border-white bg-white p-2 text-center text-[10px] font-bold leading-5 text-[#102747] sm:p-3 sm:text-[12px]">
                      {step}
                    </div>

                    {index < operation.steps.length - 1 && (
                      <div className={`pt-1.5 text-center text-[17px] font-bold ${operation.color}`}>
                        ↓
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   BANK TRANSFER CHECKLIST
========================================================= */

function BankTransferChecklist() {
  const items = [
    {
      title: "Beneficiary Name",
      description:
        "Confirm the authorized legal entity or payment provider.",
    },
    {
      title: "Account Number or IBAN",
      description:
        "Use the banking instructions in the official client portal.",
    },
    {
      title: "SWIFT / BIC",
      description:
        "May be required for international bank transfers.",
    },
    {
      title: "Transfer Currency",
      description:
        "Check the currency accepted by the receiving bank.",
    },
    {
      title: "Payment Reference",
      description:
        "Include the required reference identifying your account.",
    },
    {
      title: "Transfer Receipt",
      description:
        "Keep the receipt for transaction tracking.",
    },
  ];

  return (
    <Panel
      title="What to Check Before Making a Bank Transfer"
      icon={<Landmark size={25} />}
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:grid-cols-3 sm:p-4">
        {items.map((item) => (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2
                size={18}
                className="shrink-0 text-[#14876b]"
              />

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
    </Panel>
  );
}

/* =========================================================
   CARDS AND DIGITAL PAYMENTS
========================================================= */

function CardPaymentMethods() {
  const methods = [
    {
      name: "Visa",
      color: "text-[#1434cb]",
      type: "Payment Cards",
      description:
        "Acceptance depends on the issuer, card and payment gateway.",
    },
    {
      name: "Mastercard",
      color: "text-[#e66b20]",
      type: "Payment Cards",
      description:
        "Check international and investment-related transaction restrictions.",
    },
    {
      name: "mada",
      color: "text-[#14876b]",
      type: "Saudi Payment Network",
      description:
        "Visa or Mastercard acceptance does not automatically mean mada support.",
    },
    {
      name: "Apple Pay",
      color: "text-[#102747]",
      type: "Linked Card Payments",
      description:
        "Requires compatible payment gateway and card support.",
    },
  ];

  return (
    <Panel
      title="Payment Cards and Digital Payment Options"
      icon={<CreditCard size={25} />}
      footer={
        <>
          Holding a particular card does not guarantee
          broker acceptance. Apple Pay deposit support
          does not necessarily mean withdrawals are
          available through the same service.
        </>
      }
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:grid-cols-4 sm:p-4">
        {methods.map((method) => (
          <div
            key={method.name}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >
            <div
              dir="ltr"
              className={`flex min-h-[45px] items-center justify-center text-center text-[19px] font-black sm:min-h-[60px] sm:text-[25px] ${method.color}`}
            >
              {method.name}
            </div>

            <div className="mt-2 text-center text-[10px] font-black leading-5 text-[#102747] sm:text-[12px]">
              {method.type}
            </div>

            <div className="mt-2 text-center text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
              {method.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   PAYMENT COMPARISON DATA
========================================================= */

const PAYMENT_COMPARISON = [
  {
    icon: Landmark,
    name: "Bank Transfer",
    deposit: "Bank dependent",
    withdrawal: "May take business days",
    costs: "Possible bank and FX fees",
  },
  {
    icon: CreditCard,
    name: "Visa / Mastercard",
    deposit: "May be processed quickly",
    withdrawal: "Issuer and return policy dependent",
    costs: "Possible card or FX fees",
  },
  {
    icon: CreditCard,
    name: "mada",
    deposit: "Subject to network support",
    withdrawal: "Not necessarily supported",
    costs: "Bank and provider dependent",
  },
  {
    icon: Smartphone,
    name: "Apple Pay",
    deposit: "May be processed quickly",
    withdrawal: "Depends on withdrawal method",
    costs: "Linked card dependent",
  },
  {
    icon: Wallet,
    name: "E-Wallets",
    deposit: "Wallet dependent",
    withdrawal: "Broker and wallet dependent",
    costs: "Wallet and FX fees",
  },
];

function PaymentComparisonTable() {
  return (
    <Panel
      title="Forex Payment Methods Comparison"
      subtitle="General characteristics, not guaranteed transaction times"
      icon={<ArrowLeftRight size={25} />}
      footer={
        <>
          Actual fees and processing times depend on the
          financial institution, broker, payment currency,
          submission time and verification requirements.
        </>
      }
    >
      <div className="hidden overflow-x-auto md:block">
        <table
          dir="ltr"
          className="!m-0 !w-full !min-w-0 table-fixed border-collapse"
        >
          <thead>
            <tr className="bg-[#edf3f9]">
              {[
                "Payment Method",
                "Deposits",
                "Withdrawals",
                "Potential Costs",
              ].map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="px-2 py-3 text-center text-[12px] font-black leading-6 text-[#102747]"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {PAYMENT_COMPARISON.map((item, index) => {
              const Icon = item.icon;

              return (
                <tr
                  key={item.name}
                  className={`border-b border-slate-100 ${
                    index % 2 === 0
                      ? "bg-white"
                      : "bg-[#f8fafc]"
                  }`}
                >
                  <th
                    scope="row"
                    className="px-3 py-3.5 text-left"
                  >
                    <div className="flex items-center gap-2">
                      <Icon
                        size={20}
                        className="shrink-0 text-[#176ac8]"
                      />

                      <span className="text-[12px] font-black leading-6 text-[#102747]">
                        {item.name}
                      </span>
                    </div>
                  </th>

                  <td className="px-2 py-3.5 text-center text-[12px] font-bold leading-6 text-[#14876b]">
                    {item.deposit}
                  </td>

                  <td className="px-2 py-3.5 text-center text-[12px] font-bold leading-6 text-[#176ac8]">
                    {item.withdrawal}
                  </td>

                  <td className="px-2 py-3.5 text-center text-[12px] leading-6 text-slate-600">
                    {item.costs}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="divide-y divide-slate-100 md:hidden">
        {PAYMENT_COMPARISON.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.name}
              className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center gap-2 p-3"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <Icon
                    size={18}
                    className="shrink-0 text-[#176ac8]"
                  />

                  <div className="text-[11px] font-black leading-5 text-[#102747]">
                    {item.name}
                  </div>
                </div>

                <div className="mt-1 text-[10px] leading-5 text-slate-500">
                  {item.costs}
                </div>
              </div>

              <div className="min-w-0 space-y-1">
                <div className="text-[10px] font-bold leading-5 text-[#14876b]">
                  Deposit: {item.deposit}
                </div>

                <div className="text-[10px] font-bold leading-5 text-[#176ac8]">
                  Withdrawal: {item.withdrawal}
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
   WITHDRAWAL PROCESSING VS ARRIVAL TIME
========================================================= */

function WithdrawalTimeline() {
  const items = [
    {
      icon: FileText,
      title: "Withdrawal Request",
      description:
        "Submit the request through the client portal.",
    },
    {
      icon: ShieldCheck,
      title: "Request Review",
      description:
        "Verification of account details and eligibility.",
    },
    {
      icon: ArrowLeftRight,
      title: "Funds Sent",
      description:
        "The payment is released to the provider.",
    },
    {
      icon: Landmark,
      title: "Funds Received",
      description:
        "The bank or wallet credits the payment.",
    },
  ];

  return (
    <Panel
      title="Withdrawal Processing Time vs. Fund Receipt"
      icon={<Clock3 size={25} />}
      footer={
        <>
          A completed withdrawal status at the broker
          does not necessarily mean the funds are
          already available in your bank account.
        </>
      }
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:grid-cols-4 sm:p-4">
        {items.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 text-center"
            >
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg bg-[#102747] text-[#e8bd64]">
                <Icon size={22} />
              </div>

              <div className="mt-2 text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                {index + 1}. {item.title}
              </div>

              <div className="mt-1 text-[10px] leading-5 text-slate-600 sm:text-[12px]">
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
   SAUDI RIYAL CONVERSION
========================================================= */

function RiyalConversionExamples() {
  const amounts = [
    {
      sar: "375",
      usd: "100.00",
    },
    {
      sar: "1,000",
      usd: "266.67",
    },
    {
      sar: "1,875",
      usd: "500.00",
    },
    {
      sar: "3,750",
      usd: "1,000.00",
    },
    {
      sar: "7,500",
      usd: "2,000.00",
    },
    {
      sar: "18,750",
      usd: "5,000.00",
    },
  ];

  return (
    <Panel
      title="Converting Saudi Riyal Deposits to US Dollars"
      subtitle="Calculated using the reference rate of SAR 3.75 per USD"
      icon={<Calculator size={25} />}
      footer={
        <>
          These are mathematical conversions before
          bank fees, payment charges or exchange-rate
          markups. The amount credited to your
          trading account may differ.
        </>
      }
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:grid-cols-3 lg:grid-cols-6 sm:p-4">
        {amounts.map((amount) => (
          <div
            key={amount.sar}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 text-center"
          >
            <div
              dir="ltr"
              className="text-[19px] font-black text-[#102747] sm:text-[23px]"
            >
              {amount.sar}
            </div>

            <div className="text-[10px] text-slate-500">
              Saudi Riyals
            </div>

            <div className="my-2 border-t border-slate-200" />

            <div
              dir="ltr"
              className="text-[18px] font-black text-[#14876b] sm:text-[21px]"
            >
              ${amount.usd}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function CurrencyConversionCostExample() {
  const examples = [
    {
      title: "Reference Exchange Rate",
      rate: "3.75",
      result: "$266.67",
      color: "text-[#14876b]",
      background: "border-emerald-200 bg-emerald-50",
    },
    {
      title: "Hypothetical Payment Rate",
      rate: "3.80",
      result: "$263.16",
      color: "text-amber-700",
      background: "border-amber-200 bg-amber-50",
    },
  ];

  return (
    <Panel
      title="How Currency Conversion Affects a Forex Deposit"
      subtitle="Hypothetical example using a SAR 1,000 deposit"
      icon={<CircleDollarSign size={25} />}
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:gap-4 sm:p-4">
        {examples.map((example) => (
          <div
            key={example.title}
            className={`min-w-0 rounded-xl border p-3 text-center sm:p-5 ${example.background}`}
          >
            <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[15px]">
              {example.title}
            </div>

            <div
              dir="ltr"
              className="mt-2 text-[15px] font-bold text-slate-600 sm:text-[18px]"
            >
              USD 1 = SAR {example.rate}
            </div>

            <div
              dir="ltr"
              className={`mt-2 text-[24px] font-black sm:text-[34px] ${example.color}`}
            >
              {example.result}
            </div>
          </div>
        ))}
      </div>

      <div className="mx-3 mb-3 flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-[#fffbeb] p-3 sm:mx-4 sm:mb-4 sm:p-4">
        <div>
          <div className="text-[12px] font-black text-[#102747] sm:text-[15px]">
            Exchange Rate Difference
          </div>

          <div className="mt-1 text-[10px] leading-5 text-slate-600 sm:text-[12px]">
            Before additional fixed fees
          </div>
        </div>

        <div
          dir="ltr"
          className="shrink-0 text-[23px] font-black text-amber-700 sm:text-[30px]"
        >
          $3.51
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   COMMERCIAL BROKER CARDS
========================================================= */

function BrokerFundingCards({
  brokers,
}: {
  brokers: PreparedBroker[];
}) {
  if (brokers.length === 0) {
    return null;
  }

  return (
    <Panel
      title="Compare Forex Broker Funding Conditions"
      subtitle="General broker information, not confirmation of Saudi account availability"
      icon={<Building2 size={25} />}
      footer={
        <>
          * Listed payment options appear in general
          funding information or policies for selected
          brokerage entities. Availability for Saudi
          accounts is not confirmed for every method.
          Check the applicable terms, legal entity and
          local eligibility. Buttons may contain
          commercial referral links.
        </>
      }
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 bg-[#f3f7fb] p-2.5 md:gap-3 md:p-4 xl:grid-cols-4">
        {brokers.map((broker) => (
          <div
            key={broker.id}
            className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
          >
            <div className="flex h-[75px] w-full items-center justify-center overflow-hidden rounded-lg bg-white px-1 sm:h-[100px]">
              {broker.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={broker.logo}
                  alt={`${broker.displayNameEn} logo`}
                  loading="lazy"
                  decoding="async"
                  className="!m-0 block h-full w-full max-w-[220px] object-contain"
                />
              ) : (
                <span
                  dir="ltr"
                  className="text-center text-[18px] font-black text-[#102747]"
                >
                  {broker.displayNameEn}
                </span>
              )}
            </div>

            <div className="hidden min-h-[72px] text-[12px] leading-6 text-slate-600 sm:block">
              {broker.description}
            </div>

            <div className="mt-2 flex-1 divide-y divide-slate-100 rounded-lg bg-[#f8fafc] px-2 sm:px-3">
              {[
                {
                  label: "Payment Methods",
                  value: broker.methods,
                },
                {
                  label: "Minimum Amount",
                  value: broker.minimum,
                },
                {
                  label: "Fees",
                  value: broker.fees,
                },
                {
                  label: "Withdrawal Time",
                  value: broker.withdrawal,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="py-2"
                >
                  <div className="text-[10px] font-bold leading-5 text-slate-500 sm:text-[11px]">
                    {item.label}
                  </div>

                  <div className="mt-0.5 text-[10px] font-black leading-5 text-[#102747] sm:text-[12px]">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            <a
              href={broker.source}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-1 text-[10px] font-bold text-[#176ac8] hover:underline sm:text-[11px]"
            >
              Official Funding Terms

              <ExternalLink
                size={12}
                className="shrink-0"
              />
            </a>

            <div className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              <Link
                href={`/en/brokers/${broker.slug}`}
                className="!flex min-h-[38px] items-center justify-center gap-1 rounded-lg border border-[#dce6ef] bg-white px-1.5 text-center text-[10px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:min-h-[44px] sm:text-[12px]"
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
                  aria-label={`Open an account with ${broker.displayNameEn} subject to eligibility`}
                  className="!flex min-h-[38px] items-center justify-center gap-1 rounded-lg bg-[#14876b] px-1.5 text-center text-[10px] font-black !text-white !no-underline hover:bg-[#10735b] sm:min-h-[44px] sm:text-[12px]"
                >
                  Open Account

                  <ExternalLink
                    size={13}
                    className="shrink-0"
                  />
                </a>
              ) : (
                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className="!flex min-h-[38px] items-center justify-center rounded-lg bg-[#176ac8] px-1.5 text-center text-[10px] font-black !text-white !no-underline sm:min-h-[44px] sm:text-[12px]"
                >
                  Account Details
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   XS PUBLISHED FUNDING EXAMPLE
========================================================= */

const XS_FUNDING_EXAMPLES = [
  {
    method: "Bank Transfer",
    deposit: "$300",
    withdrawal: "$250",
    duration: "1–7 business days",
  },
  {
    method: "Visa / Mastercard",
    deposit: "$20",
    withdrawal: "$5",
    duration: "7–10 business days",
  },
  {
    method: "Skrill",
    deposit: "$15",
    withdrawal: "$50",
    duration: "1 business day",
  },
  {
    method: "Neteller",
    deposit: "$15",
    withdrawal: "$15",
    duration: "Instant*",
  },
];

function PublishedFundingExample() {
  return (
    <Panel
      title="Example of Funding Limits at the Same Broker"
      subtitle="Based on the general funding schedules published by XS"
      icon={<CreditCard size={25} />}
      footer={
        <>
          These figures come from the general XS
          funding tables. Availability for Saudi
          accounts is not confirmed and may vary
          by entity and account. *Instant refers to
          the published processing classification,
          not guaranteed immediate receipt.
        </>
      }
    >
      <div className="overflow-hidden">
        <table
          dir="ltr"
          className="!m-0 !w-full !min-w-0 table-fixed border-collapse"
        >
          <thead>
            <tr className="bg-[#edf3f9]">
              <th
                scope="col"
                className="w-[31%] px-1.5 py-3 text-[10px] font-black text-[#102747] sm:text-[13px]"
              >
                Method
              </th>

              <th
                scope="col"
                className="w-[19%] px-1 py-3 text-[10px] font-black text-[#102747] sm:text-[13px]"
              >
                Min. Deposit
              </th>

              <th
                scope="col"
                className="w-[19%] px-1 py-3 text-[10px] font-black text-[#102747] sm:text-[13px]"
              >
                Min. Withdrawal
              </th>

              <th
                scope="col"
                className="w-[31%] px-1.5 py-3 text-[10px] font-black text-[#102747] sm:text-[13px]"
              >
                Withdrawal Time
              </th>
            </tr>
          </thead>

          <tbody>
            {XS_FUNDING_EXAMPLES.map((item, index) => (
              <tr
                key={item.method}
                className={`border-b border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f8fafc]"
                }`}
              >
                <th
                  scope="row"
                  className="px-1.5 py-3 text-center text-[10px] font-black leading-5 text-[#102747] sm:text-[12px]"
                >
                  {item.method}
                </th>

                <td
                  dir="ltr"
                  className="px-1 py-3 text-center text-[12px] font-black text-[#14876b] sm:text-[15px]"
                >
                  {item.deposit}
                </td>

                <td
                  dir="ltr"
                  className="px-1 py-3 text-center text-[12px] font-black text-[#176ac8] sm:text-[15px]"
                >
                  {item.withdrawal}
                </td>

                <td className="px-1.5 py-3 text-center text-[10px] font-bold leading-5 text-slate-600 sm:text-[12px]">
                  {item.duration}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-2 gap-2 p-3">
        <a
          href={SOURCES.xs}
          target="_blank"
          rel="noopener noreferrer"
          className="!flex items-center justify-center gap-1.5 rounded-lg border border-[#dce6ef] bg-[#f8fafc] p-2 text-[11px] font-bold !text-[#176ac8] !no-underline"
        >
          Deposit Schedule

          <ExternalLink size={13} />
        </a>

        <a
          href={SOURCES.xsWithdrawals}
          target="_blank"
          rel="noopener noreferrer"
          className="!flex items-center justify-center gap-1.5 rounded-lg border border-[#dce6ef] bg-[#f8fafc] p-2 text-[11px] font-bold !text-[#176ac8] !no-underline"
        >
          Withdrawal Schedule

          <ExternalLink size={13} />
        </a>
      </div>
    </Panel>
  );
}

/* =========================================================
   DEPOSIT AND WITHDRAWAL PROBLEMS
========================================================= */

function PaymentProblems() {
  const problems = [
    {
      icon: CreditCard,
      title: "Card Payment Declined",
      reason:
        "Bank restrictions or transaction limits may apply.",
      action:
        "Contact the issuing bank for clarification.",
    },
    {
      icon: FileText,
      title: "Incomplete Verification",
      reason:
        "Additional identity documents may be required.",
      action:
        "Complete verification through official channels.",
    },
    {
      icon: Wallet,
      title: "Account Name Mismatch",
      reason:
        "The payment method belongs to another person.",
      action:
        "Check account ownership requirements.",
    },
    {
      icon: Clock3,
      title: "Pending Transaction",
      reason:
        "Bank reviews, holidays or provider delays.",
      action:
        "Check the scheduled time and payment reference.",
    },
    {
      icon: LockKeyhole,
      title: "Source of Funds Review",
      reason:
        "Additional compliance checks may be required.",
      action:
        "Provide requested documents securely.",
    },
    {
      icon: CircleDollarSign,
      title: "Insufficient Withdrawable Funds",
      reason:
        "Part of the balance may support open positions or margin.",
      action:
        "Check available withdrawal funds and account terms.",
    },
  ];

  return (
    <Panel
      title="Common Deposit Rejections and Withdrawal Delays"
      icon={<AlertTriangle size={25} />}
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:grid-cols-3 sm:p-4">
        {problems.map((problem) => {
          const Icon = problem.icon;

          return (
            <div
              key={problem.title}
              className="min-w-0 rounded-xl border border-amber-200 bg-[#fffbeb] p-2.5 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <Icon
                  size={20}
                  className="shrink-0 text-amber-700"
                />

                <div className="min-w-0 text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
                  {problem.title}
                </div>
              </div>

              <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
                {problem.reason}
              </div>

              <div className="mt-2 border-t border-amber-200 pt-2 text-[10px] font-bold leading-5 text-[#102747] sm:text-[12px]">
                {problem.action}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   PAYMENT SAFETY CHECKLIST
========================================================= */

function PaymentSafetyChecklist() {
  const items = [
    {
      title: "Verify Local Authorization",
      description:
        "An international broker license does not automatically authorize services in Saudi Arabia.",
    },
    {
      title: "Use Your Own Payment Account",
      description:
        "Avoid using bank accounts or cards belonging to third parties.",
    },
    {
      title: "Check Beneficiary Details",
      description:
        "Never send deposits to personal accounts belonging to broker employees.",
    },
    {
      title: "Review Withdrawal Fees",
      description:
        "Check applicable transaction limits, fees and supported currencies.",
    },
    {
      title: "Keep Transaction Records",
      description:
        "Retain deposit receipts, withdrawal references and correspondence.",
    },
    {
      title: "Avoid Suspicious Release Fees",
      description:
        "Be cautious of alleged taxes or fees demanded to unlock funds.",
    },
  ];

  return (
    <Panel
      title="Six Rules for Protecting Your Trading Funds"
      icon={<ShieldCheck size={25} />}
    >
      <div className="grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-2 sm:p-4">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex min-w-0 items-start gap-2.5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3"
          >
            <CheckCircle2
              size={20}
              className="mt-0.5 shrink-0 text-[#14876b]"
            />

            <div className="min-w-0">
              <div className="text-[12px] font-black leading-5 text-[#102747] sm:text-[14px]">
                {item.title}
              </div>

              <div className="mt-1 text-[11px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
                {item.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   FRAUD WARNING
========================================================= */

function PaymentFraudWarning() {
  return (
    <div className="!my-6 overflow-hidden rounded-xl border border-red-200 bg-red-50">
      <div className="flex items-center gap-2.5 border-b border-red-200 p-3.5">
        <ShieldAlert
          size={23}
          className="shrink-0 text-red-700"
        />

        <div className="text-[13px] font-black text-red-800 sm:text-[16px]">
          Beware of These Suspicious Payment Requests
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 p-3.5 sm:grid-cols-4">
        {[
          "Transfers to employee bank accounts",
          "Taxes required to release funds",
          "Requests for banking verification codes",
          "Insurance payments before withdrawals",
        ].map((item) => (
          <div
            key={item}
            className="flex min-w-0 items-center gap-2 rounded-lg border border-red-100 bg-white p-2.5"
          >
            <AlertTriangle
              size={17}
              className="shrink-0 text-red-700"
            />

            <span className="text-[10px] font-bold leading-5 text-red-800 sm:text-[12px]">
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   SAUDI BROKERS CTA
========================================================= */

function SaudiBrokersCTA() {
  return (
    <div className="!my-6 rounded-2xl bg-gradient-to-r from-[#102747] via-[#173b60] to-[#165787] p-4 sm:p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10">
          <SaudiFlag />
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-[15px] font-black leading-7 !text-white sm:text-[21px]">
            Compare Forex Brokers in Saudi Arabia
          </div>

          <div className="mt-1 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">
            Explore brokerage entities, trading accounts
            and funding conditions before making
            your financial decision.
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <Link
          href={LINKS.saudiBrokers}
          hrefLang="ar"
          className="!flex min-h-[45px] items-center justify-center gap-1.5 rounded-lg bg-[#e8bd64] px-2 text-center text-[11px] font-black !text-[#102747] !no-underline hover:bg-[#f1ce83] sm:text-[13px]"
        >
          Saudi Brokers (Arabic)

          <ArrowRight
            size={16}
            className="shrink-0"
          />
        </Link>

        <Link
          href={LINKS.compareAccounts}
          className="!flex min-h-[45px] items-center justify-center gap-1.5 rounded-lg border border-white/30 bg-white/10 px-2 text-center text-[11px] font-black !text-white !no-underline hover:bg-white/20 sm:text-[13px]"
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
   RELATED SAUDI GUIDES
========================================================= */

function RelatedSaudiGuides() {
  const guides = [
    {
      icon: FileText,
      title: "Open a Forex Account in Saudi Arabia",
      href: LINKS.openAccount,
    },
    {
      icon: CircleDollarSign,
      title: "Gold Trading in Saudi Arabia",
      href: LINKS.goldTrading,
    },
    {
      icon: ShieldCheck,
      title: "How to Verify a Forex Broker License",
      href: LINKS.verifyLicense,
    },
    {
      icon: Wallet,
      title: "How to Recover Money from Forex Scams",
      href: LINKS.recoverMoney,
    },
  ];

  return (
    <Panel
      title="Related Trading and Investor Protection Guides"
      icon={<BookOpen size={25} />}
    >
      <div className="grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-2 sm:p-4">
        {guides.map((guide) => {
          const Icon = guide.icon;

          return (
            <Link
              key={guide.href}
              href={guide.href}
              className="!flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 !no-underline hover:border-blue-200 hover:bg-blue-50"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8]">
                <Icon size={20} />
              </div>

              <span className="min-w-0 flex-1 text-[12px] font-black leading-5 !text-[#102747] sm:text-[13px]">
                {guide.title}
              </span>

              <ArrowRight
                size={17}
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
   OFFICIAL REFERENCES
========================================================= */

function ArticleReferences() {
  const references = [
    {
      name: "Saudi Central Bank (SAMA)",
      title: "Saudi Riyal Exchange Rate Policy",
      href: SOURCES.sama,
    },
    {
      name: "Capital Market Authority (CMA)",
      title: "Financial Regulation and Investor Protection",
      href: SOURCES.cma,
    },
  ];

  return (
    <Panel
      title="Official References"
      icon={<BookOpen size={25} />}
      footer={
        <>
          Broker-specific information is based on the
          official funding pages and policies linked
          directly within the comparison.
        </>
      }
    >
      <div className="grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-2 sm:p-4">
        {references.map((reference) => (
          <a
            key={reference.name}
            href={reference.href}
            target="_blank"
            rel="noopener noreferrer"
            className="!flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 !no-underline hover:bg-blue-50"
          >
            <SaudiFlag />

            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
                {reference.name}
              </div>

              <div className="mt-1 text-[10px] leading-5 text-slate-600 sm:text-[12px]">
                {reference.title}
              </div>
            </div>

            <ExternalLink
              size={17}
              className="shrink-0 text-[#176ac8]"
            />
          </a>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   FAQ DATA
========================================================= */

const FAQs = [
  {
    question:
      "What forex deposit and withdrawal methods are available in Saudi Arabia?",

    answer:
      "Potential methods include bank transfers, debit and credit cards, electronic wallets and digital payment services. Actual availability depends on the broker, legal entity, payment provider, account region and applicable authorization requirements.",
  },
  {
    question:
      "Can I deposit money into a forex account using mada?",

    answer:
      "This depends on whether the broker's payment gateway supports mada or an international payment network associated with the card, as well as approval from the issuing bank. Visa or Mastercard acceptance alone does not establish direct mada support.",
  },
  {
    question:
      "Do forex brokers accept Apple Pay in Saudi Arabia?",

    answer:
      "Some international brokerage groups advertise Apple Pay support. However, availability for Saudi accounts depends on the legal entity, payment provider and linked card. Confirm the method in the official client portal.",
  },
  {
    question:
      "Can I deposit Saudi riyals into a forex trading account?",

    answer:
      "A broker or payment provider may accept deposits in Saudi riyals. However, the trading account may use USD or another base currency, meaning the payment could be converted before being credited.",
  },
  {
    question:
      "Can I withdraw forex profits to a Saudi bank account?",

    answer:
      "A withdrawal to a Saudi bank account may be possible if supported by both the broker and receiving bank and permitted under applicable rules. The bank account generally needs to belong to the trading account holder.",
  },
  {
    question:
      "How long do forex withdrawals take in Saudi Arabia?",

    answer:
      "Withdrawal times vary depending on the broker, payment method, bank and verification requirements. Broker processing time should be distinguished from the time required for funds to arrive in the receiving account.",
  },
  {
    question:
      "Do forex brokers charge deposit and withdrawal fees?",

    answer:
      "Some brokers advertise no internal fees for certain transactions. However, banks, card issuers and payment providers may apply processing fees, currency conversion costs or other charges.",
  },
  {
    question:
      "Why was my forex deposit declined by a Saudi bank?",

    answer:
      "Possible reasons include card limits, transaction restrictions, compliance requirements or insufficient funds. Contact the issuing bank to establish the reason rather than attempting to bypass banking or regulatory restrictions.",
  },
  {
    question:
      "Do forex withdrawals need to use the original deposit method?",

    answer:
      "Many brokers require deposits to be returned to their original funding source under applicable anti-money-laundering policies. Profits or additional amounts may need to be withdrawn through another eligible method in the client's name.",
  },
  {
    question:
      "Can I fund a forex account using someone else's bank account?",

    answer:
      "Many brokers reject third-party payments. Funding methods generally need to belong to the trading account holder and satisfy the broker's identity and ownership verification requirements.",
  },
  {
    question:
      "What should I do if a forex broker refuses my withdrawal?",

    answer:
      "Request a written explanation and check account conditions and available withdrawal funds. If the issue remains unresolved or signs of fraud appear, preserve the supporting evidence and contact your bank and the relevant authorities.",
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
   MAIN ARTICLE PAGE
========================================================= */

export default async function ForexDepositWithdrawalSaudiPage() {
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
          <ArticleStructuredData config={ARTICLE_SEO} />

          <FAQStructuredData />
        </>
      }
      introduction={
        <>
          <Paragraph>
            When comparing forex brokers in Saudi
            Arabia, trading spreads, commissions
            and platforms are only part of the
            decision. Deposit and withdrawal
            methods can also affect account
            management and overall trading costs.
          </Paragraph>

          <Paragraph>
            Available funding options, minimum
            transaction amounts, withdrawal
            conditions and currency conversion
            costs may differ considerably between
            financial service providers.
          </Paragraph>

          <Paragraph>
            This Broker Alarab guide explains{" "}
            <Strong>
              forex deposit and withdrawal methods
              in Saudi Arabia
            </Strong>
            , including bank transfers, mada,
            Visa, Mastercard, Apple Pay, funding
            fees, withdrawal delays and the
            conditions published by selected brokers.
          </Paragraph>

          <Note title="Verify local authorization before depositing">
            An international brokerage firm's
            acceptance of Saudi residents or
            advertisement of local payment options
            does not automatically establish that
            it is authorized to provide services
            in Saudi Arabia. Verify the legal
            entity and permitted activities with
            the relevant official authorities.
          </Note>
        </>
      }
    >

      {/* =================================================
          SECTION 01
      ================================================= */}

      <ArticleSection
        id="saudi-forex-payment-methods"
        eyebrow="Saudi Arabia Payment Methods"
        title="What Forex Deposit and Withdrawal Methods Are Available in Saudi Arabia?"
      >
        <Paragraph>
          Forex funding methods depend on the
          country where the account is registered,
          the brokerage entity and the payment
          service providers supporting the account.
        </Paragraph>

        <SaudiPaymentMethods />

        <Paragraph>
          It is important to distinguish between
          deposit and withdrawal availability.
          A broker's acceptance of a particular
          payment method does not necessarily mean
          that all funds or trading profits can be
          withdrawn through the same method.
        </Paragraph>

        <MoneyTransferFlow />

        <Paragraph>
          Before funding an account, confirm
          the applicable verification requirements
          and account conditions. Our guide to{" "}
          <InternalLink href={LINKS.openAccount}>
            opening a forex account in Saudi Arabia
          </InternalLink>
          {" "}explains the registration and
          account verification process.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 02
      ================================================= */}

      <ArticleSection
        id="saudi-bank-transfers"
        eyebrow="Bank Transfers"
        title="Forex Deposits and Withdrawals Through Saudi Banks"
      >
        <Paragraph>
          Some financial institutions offer
          trading account funding through bank
          transfers. These may involve domestic
          banking arrangements or international
          wire transfers, depending on the
          brokerage entity, payment provider
          and applicable banking restrictions.
        </Paragraph>

        <Paragraph>
          Before transferring funds, verify
          the beneficiary details directly
          through the broker's official
          client portal. Do not rely on
          private messages sent by someone
          claiming to represent the broker.
        </Paragraph>

        <BankTransferChecklist />

        <SubHeading>
          Can you withdraw forex profits to a Saudi bank account?
        </SubHeading>

        <Paragraph>
          Bank withdrawals to Saudi accounts
          may be available where supported by
          the brokerage entity and receiving
          financial institution and permitted
          under the applicable rules.
        </Paragraph>

        <Paragraph>
          The bank account generally needs to
          belong to the trading account holder.
          Additional verification or
          source-of-funds documentation may
          be required for certain transactions.
        </Paragraph>

        <SubHeading>
          Are forex bank transfers free?
        </SubHeading>

        <Paragraph>
          Even when a broker advertises
          fee-free deposits or withdrawals,
          sending banks, receiving banks
          and intermediary institutions may
          impose their own transaction or
          currency conversion charges.
        </Paragraph>

        <Note title="Avoid transfers to personal bank accounts">
          Use officially approved beneficiary details
          and never transfer trading deposits to a
          personal bank account belonging to an
          alleged account manager or broker employee.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 03
      ================================================= */}

      <ArticleSection
        id="mada-visa-mastercard-apple-pay"
        eyebrow="Cards and Digital Payments"
        title="Forex Deposits Through mada, Visa, Mastercard and Apple Pay"
      >
        <Paragraph>
          Payment cards are among the funding
          options advertised by many international
          forex brokers. Acceptance depends on
          the card issuer, payment network,
          brokerage entity and payment gateway.
        </Paragraph>

        <CardPaymentMethods />

        <SubHeading>
          Can you fund a forex account with a mada card?
        </SubHeading>

        <Paragraph>
          Availability depends on whether the
          broker's payment gateway directly
          supports mada or can process the
          card through an associated international
          payment network.
        </Paragraph>

        <Paragraph>
          The issuing Saudi bank must also
          permit the relevant transaction.
          Visa or Mastercard logos on a
          broker's website do not independently
          confirm direct mada support.
        </Paragraph>

        <SubHeading>
          Can forex withdrawals be made through Apple Pay?
        </SubHeading>

        <Paragraph>
          Apple Pay is a digital payment
          service linked to an eligible
          payment card. A broker may support
          deposits through Apple Pay without
          offering an independent Apple Pay
          withdrawal option.
        </Paragraph>

        <Paragraph>
          The return of original deposits may
          depend on the underlying card's
          payment rules, while additional
          withdrawable funds may require
          another eligible payment method.
        </Paragraph>

        <Note title="Do not bypass banking restrictions">
          If a Saudi bank declines a payment,
          contact the institution to understand
          the reason. Do not use alternative
          accounts or payment methods to
          circumvent banking or regulatory restrictions.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 04
      ================================================= */}

      <ArticleSection
        id="electronic-wallets"
        eyebrow="Electronic Wallets"
        title="Forex Deposits and Withdrawals Through E-Wallets"
      >
        <Paragraph>
          Some international brokers advertise
          electronic payment services such as
          Skrill, Neteller and other regional
          or digital funding providers.
        </Paragraph>

        <Paragraph>
          Availability varies according to
          the account's registered country,
          legal entity and payment provider.
          Before using an e-wallet, confirm
          that the service is available in
          Saudi Arabia and permits the
          intended type of financial transaction.
        </Paragraph>

        <SubHeading>
          Are e-wallets cheaper than bank transfers?
        </SubHeading>

        <Paragraph>
          Not necessarily. Electronic wallets
          may charge fees for account funding,
          exchanging currencies or withdrawing
          funds to a bank account.
        </Paragraph>

        <Paragraph>
          These costs can still apply when
          the forex broker does not charge
          an internal deposit or withdrawal fee.
        </Paragraph>

        <SubHeading>
          What about cryptocurrency deposits?
        </SubHeading>

        <Paragraph>
          Some international financial service
          providers advertise cryptocurrency-related
          funding options. Their availability and
          permissibility depend on the relevant
          jurisdiction, brokerage entity and
          payment provider.
        </Paragraph>

        <Paragraph>
          Cryptocurrency should not be used
          to circumvent banking restrictions.
          Completed blockchain transfers may
          also be particularly difficult
          to recover in cases of fraud.
        </Paragraph>

        <Paragraph>
          See our separate guide on{" "}
          <InternalLink href={LINKS.recoverMoney}>
            recovering money from forex trading scams
          </InternalLink>
          {" "}for more information about payment
          disputes and potential recovery options.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 05
      ================================================= */}

      <ArticleSection
        id="payment-method-comparison"
        eyebrow="Processing Times and Fees"
        title="Comparing Forex Deposit and Withdrawal Methods in Saudi Arabia"
      >
        <Paragraph>
          No single payment method is
          necessarily the fastest or least
          expensive in every situation.
          A method offering rapid deposits
          may have different requirements
          or longer withdrawal processing
          times.
        </Paragraph>

        <PaymentComparisonTable />

        <SubHeading>
          What is the difference between withdrawal processing and fund receipt?
        </SubHeading>

        <Paragraph>
          When a broker advertises a particular
          withdrawal processing time, it may
          refer to the period required to
          review and release the payment,
          rather than the time required for
          the funds to reach your bank.
        </Paragraph>

        <WithdrawalTimeline />

        <Paragraph>
          Compare both the broker processing
          time and the receiving institution's
          expected settlement or crediting
          period. Banking holidays, additional
          checks and payment provider procedures
          may affect the total time required.
        </Paragraph>

        <SubHeading>
          Which payment costs should you compare?
        </SubHeading>

        <Paragraph>
          Total funding costs may include
          broker deposit and withdrawal fees,
          bank charges, electronic wallet
          fees, exchange-rate markups and
          intermediary banking charges.
        </Paragraph>

        <Paragraph>
          The absence of a broker fee
          does not necessarily mean that
          an international transaction
          will be completely free.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 06
      ================================================= */}

      <ArticleSection
        id="saudi-riyal-currency-conversion"
        eyebrow="Saudi Riyal Funding"
        title="Forex Deposits in SAR and Currency Conversion Costs"
      >
        <Paragraph>
          Traders in Saudi Arabia may be
          able to fund an eligible trading
          account through a payment method
          denominated in Saudi riyals, even
          when the trading account itself
          uses USD or another base currency.
        </Paragraph>

        <Paragraph>
          The Saudi riyal is officially
          pegged to the US dollar at
          SAR 3.75 per USD. Actual payment
          conversion rates may nevertheless
          include bank charges or exchange-rate
          markups.
        </Paragraph>

        <RiyalConversionExamples />

        <SubHeading>
          Does accepting SAR mean the broker offers a SAR trading account?
        </SubHeading>

        <Paragraph>
          No. Payment currency and trading
          account base currency are different
          concepts. A broker may accept a
          payment in Saudi riyals and
          subsequently convert the funds
          into US dollars.
        </Paragraph>

        <CurrencyConversionCostExample />

        <Paragraph>
          In the hypothetical example above,
          changing the conversion rate from
          SAR 3.75 to SAR 3.80 per dollar
          reduces the amount received by
          approximately USD 3.51, even
          though the original deposit
          remains SAR 1,000.
        </Paragraph>

        <Paragraph>
          Currency conversion costs may
          also arise when withdrawing
          USD-denominated trading funds
          back into a Saudi riyal bank account.
        </Paragraph>

        <Paragraph>
          For more information about trading
          account funding and starting capital,
          see our guide to{" "}
          <InternalLink href={LINKS.startingCapital}>
            how much money you need to start forex trading
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 07
      ================================================= */}

      <ArticleSection
        id="broker-funding-comparison"
        eyebrow="Broker Funding Comparison"
        title="Comparing Forex Brokers for Deposits and Withdrawals in Saudi Arabia"
      >
        <Paragraph>
          The following international brokerage
          groups are reviewed on Broker Alarab.
          Their published funding policies provide
          a starting point for comparing payment
          methods, limits, fees and withdrawal
          processing requirements.
        </Paragraph>

        <Paragraph>
          This comparison does not establish
          local authorization or confirm that
          every listed payment method is available
          to Saudi residents. Verify account
          eligibility and the responsible legal
          entity before registration.
        </Paragraph>

        <BrokerFundingCards brokers={brokers} />

        <SubHeading>
          Why do minimum deposit and withdrawal amounts differ?
        </SubHeading>

        <Paragraph>
          A broker's minimum account funding
          requirement may be different from
          the minimum transaction amount
          accepted through a specific payment
          method.
        </Paragraph>

        <Paragraph>
          Withdrawal limits may also vary
          between payment methods offered
          by the same brokerage entity.
        </Paragraph>

        <PublishedFundingExample />

        <Paragraph>
          The general XS funding schedules
          demonstrate these differences.
          Although XS generally advertises
          no internal deposit and withdrawal
          fees, its policy identifies possible
          exceptions and notes that external
          payment providers may impose charges.
        </Paragraph>

        <Paragraph>
          Exness displays region-specific
          payment methods, transaction limits,
          fees and processing times through
          its Personal Area.
        </Paragraph>

        <Paragraph>
          Equiti's UAE entity publishes
          funding information that includes
          Saudi riyals among accepted
          currencies. This does not establish
          that identical conditions apply
          to every account registered in
          Saudi Arabia.
        </Paragraph>

        <Paragraph>
          Ultima Markets' published policies
          emphasize payment account ownership
          and returning funds in accordance with
          the applicable funding-source rules.
          Exact conditions should be confirmed
          with the entity responsible for the account.
        </Paragraph>

        <SaudiBrokersCTA />
      </ArticleSection>

      {/* =================================================
          SECTION 08
      ================================================= */}

      <ArticleSection
        id="deposit-withdrawal-problems"
        eyebrow="Payment Problems"
        title="Why Do Forex Deposits Fail or Withdrawals Get Delayed?"
      >
        <Paragraph>
          Forex deposits and withdrawals
          can be delayed or rejected because
          of banking requirements, compliance
          reviews, transaction limits or
          incomplete verification details.
        </Paragraph>

        <Paragraph>
          Not every payment delay necessarily
          indicates fraudulent conduct by
          the broker.
        </Paragraph>

        <PaymentProblems />

        <SubHeading>
          Can you withdraw your full account balance while positions are open?
        </SubHeading>

        <Paragraph>
          The balance displayed in a trading
          account may differ from the amount
          available for withdrawal, particularly
          when existing positions require
          part of the account equity to
          support margin requirements.
        </Paragraph>

        <Paragraph>
          Check the broker's available withdrawal
          balance and applicable account conditions.
          Removing funds may also affect the
          account's margin level and its ability
          to withstand adverse market movements.
        </Paragraph>

        <SubHeading>
          What if a withdrawal exceeds the advertised processing time?
        </SubHeading>

        <Paragraph>
          Request a written explanation of
          the transaction status, reasons
          for the delay and whether the
          funds have already been sent
          to the relevant payment provider.
        </Paragraph>

        <Paragraph>
          Keep your withdrawal reference,
          submission date and related
          correspondence. If the issue cannot
          be resolved, our guide to{" "}
          <InternalLink href={LINKS.complaints}>
            filing a complaint against a forex broker
          </InternalLink>
          {" "}explains potential escalation procedures.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 09
      ================================================= */}

      <ArticleSection
        id="protect-trading-funds"
        eyebrow="Financial Security"
        title="How to Protect Your Money When Depositing and Withdrawing Forex Funds"
      >
        <Paragraph>
          Convenient payment methods do not
          independently establish that a
          broker is trustworthy. A successful
          initial withdrawal also does not
          guarantee that all client funds
          are adequately protected.
        </Paragraph>

        <PaymentSafetyChecklist />

        <PaymentFraudWarning />

        <Paragraph>
          If a suspicious platform requests
          additional taxes, insurance charges
          or release fees before allowing
          a withdrawal, do not make another
          payment without independently
          verifying the request through
          appropriate official channels.
        </Paragraph>

        <Paragraph>
          For further information, read
          our guides on{" "}
          <InternalLink href={LINKS.detectScams}>
            detecting fraudulent forex brokers
          </InternalLink>
          {" "}and{" "}
          <InternalLink href={LINKS.clientFunds}>
            how forex brokers protect client funds
          </InternalLink>
          .
        </Paragraph>

        <RelatedSaudiGuides />

        <Note title="Verify the broker before transferring funds">
          Check the legality of the service,
          the responsible brokerage entity and
          withdrawal conditions before making
          any financial decision. Fast deposits
          and convenient payment methods are
          not substitutes for proper verification.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 10
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Forex Deposits and Withdrawals in Saudi Arabia: FAQs"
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

        <div className="!mt-6 flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 sm:p-4">
          <Info
            size={22}
            className="mt-0.5 shrink-0 text-[#176ac8]"
          />

          <div className="min-w-0">
            <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
              Important Payment Information
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              Broker Alarab provides educational
              information and broker comparisons.
              We do not process deposits, withdrawals
              or financial transfers. Available
              payment methods, fees and transaction
              limits may change according to
              financial institution policies and
              applicable regulations. Verify current
              terms and local authorization before
              conducting any financial transaction.
            </div>
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}