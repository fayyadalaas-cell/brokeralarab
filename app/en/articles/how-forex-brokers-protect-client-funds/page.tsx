import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ShieldCheck,
  ShieldAlert,
  Landmark,
  Wallet,
  Building2,
  LockKeyhole,
  Scale,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ArrowDown,
  ExternalLink,
  CreditCard,
  FileText,
  Search,
  Star,
  Info,
  BookOpen,
  Layers3,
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
   HOW FOREX BROKERS PROTECT CLIENT FUNDS
   ENGLISH ARTICLE
========================================================= */

export const revalidate = 3600;

const SLUG = "how-forex-brokers-protect-client-funds";

const HERO_IMAGE =
  "/articles/how-forex-brokers-protect-client-funds.webp";

const CATEGORY = "Trading Guides";

const CATEGORY_HREF =
  "/en/articles/category/trading-guides";

const ARTICLE = {
  title:
    "How Do Forex Brokers Protect Client Funds?",

  seoTitle:
    "How Forex Brokers Protect Client Funds",

  shortTitle:
    "Forex Broker Client Fund Protection",

  titleMain:
    "How Do Forex Brokers",

  titleHighlight:
    "Protect Client Funds?",

  description:
    "Learn how forex brokers protect client funds through segregated accounts, negative balance protection, investor compensation schemes and financial regulation.",

  subcategory: CATEGORY,

  articleType:
    "Client Fund Protection Guide",

  breadcrumb:
    "Client Fund Protection",

  author:
    "Broker Alarab Editorial Team",

  published:
    "2026-12-16",

  modified:
    "2026-12-16",

  heroAlt:
    "Forex broker client fund protection, segregated accounts, financial security and investor compensation mechanisms",

  heroCaption:
    "Forex brokers use financial, regulatory and technical safeguards to protect client funds. The available protection depends on the legal entity and applicable regulations.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers: "/en/brokers",

  licenses: "/en/licenses",

  compare: "/en/compare",

  compareAccounts: "/en/compare-accounts",

  bestBrokers: "/en/best-brokers",

  chooseBroker:
    "/en/articles/how-to-choose-forex-broker",

  verifyLicense:
    "/en/articles/how-to-verify-forex-broker-license",

  scamBrokers:
    "/en/articles/how-to-detect-scam-brokers",

  complaint:
    "/en/articles/how-to-file-forex-broker-complaint",

  leverageRisk:
    "/en/articles/high-leverage-trading-risks",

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
    "Client Fund Protection",
    "Forex Brokers",
    "Segregated Accounts",
    "Negative Balance Protection",
    "Investor Compensation",
    "Forex Regulation",
  ],

  keywords: [
    "how forex brokers protect client funds",
    "forex broker client fund protection",
    "segregated accounts forex brokers",
    "segregated client funds",
    "negative balance protection forex",
    "forex investor compensation scheme",
    "forex broker insolvency",
    "what happens if a forex broker goes bankrupt",
    "are forex trading funds safe",
    "forex broker fund security",
    "client money protection",
    "forex broker insurance",
    "regulated forex brokers",
    "forex broker payment security",
    "forex investor protection",
    "CFD client fund protection",
    "how to protect money in forex trading accounts",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Client Fund Protection",
    },
    {
      "@type": "Thing",
      name: "Segregated Client Funds",
    },
    {
      "@type": "Thing",
      name: "Negative Balance Protection",
    },
    {
      "@type": "Thing",
      name: "Investor Compensation Schemes",
    },
    {
      "@type": "Thing",
      name: "Forex Broker Regulation",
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
    id: "client-funds-protection",
    label: "How Do Forex Brokers Protect Client Funds?",
  },
  {
    id: "segregated-client-funds",
    label: "Segregated Client Funds",
  },
  {
    id: "negative-balance-protection",
    label: "Negative Balance Protection",
  },
  {
    id: "investor-compensation",
    label: "Investor Compensation Schemes",
  },
  {
    id: "financial-regulation",
    label: "The Role of Financial Regulators",
  },
  {
    id: "payment-account-security",
    label: "Payment and Trading Account Security",
  },
  {
    id: "broker-bankruptcy",
    label: "What Happens If a Forex Broker Goes Bankrupt?",
  },
  {
    id: "broker-protection-comparison",
    label: "Client Fund Protection at Selected Brokers",
  },
  {
    id: "check-your-funds-protection",
    label: "How to Check Fund Protection Before Depositing",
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

    features: [
      "Segregated client funds",
      "Negative balance protection",
    ],

    description:
      "Exness states that client funds are held separately from its corporate funds, with regular balance reconciliation and negative balance protection subject to applicable account and entity conditions.",
  },
  {
    name: "IC Markets",

    nameEn: "IC Markets",

    aliases: [
      "icmarkets",
      "ic-markets",
      "ic-markets-global",
    ],

    features: [
      "Segregated client accounts",
      "Entity-specific protection",
    ],

    description:
      "Several IC Markets entities provide for segregated client accounts in their legal agreements. Negative balance protection and compensation rights depend on the contracting entity and client classification.",
  },
  {
    name: "XS",

    nameEn: "XS",

    aliases: [
      "xs",
      "xs-com",
      "xs-group",
    ],

    features: [
      "Segregated client funds",
      "Conditional insurance coverage",
    ],

    description:
      "XS advertises client fund segregation and an additional civil liability insurance programme, subject to policy coverage, eligibility and exclusions. This does not guarantee the recovery of trading balances.",
  },
];

/* =========================================================
   BROKER TYPES AND DATA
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
  features: string[];
  description: string;
};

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
        "Client funds EN broker query:",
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

        return (
          Boolean(broker.slug) &&
          (
            item.aliases.some(
              (alias) =>
                normalizeName(alias) === slug
            ) ||
            nameEn ===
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
        features: item.features,
        description: item.description,
      };
    }).filter(
      (broker): broker is PreparedBroker =>
        broker !== null
    );
  } catch (error) {
    console.error(
      "Client funds EN broker data:",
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
   COMPACT RESPONSIVE TABLE
========================================================= */

type TableRow = {
  label: string;
  values: [ReactNode, ReactNode];
};

function CompactTable({
  headers,
  rows,
}: {
  headers: [string, string, string];
  rows: TableRow[];
}) {
  return (
    <div
      dir="ltr"
      className="w-full overflow-hidden"
    >
      <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">
        <colgroup>
          <col className="w-[30%]" />
          <col className="w-[35%]" />
          <col className="w-[35%]" />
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
                className="break-words border-b border-slate-100 px-1.5 py-3 text-left text-[10px] font-black leading-4 text-[#102747] sm:px-3 sm:text-[13px] sm:leading-5"
              >
                {row.label}
              </th>

              {row.values.map((value, i) => (
                <td
                  key={i}
                  className="break-words border-b border-slate-100 px-1.5 py-3 text-center text-[10px] leading-4 text-slate-600 sm:px-3 sm:text-[12px] sm:leading-6"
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
   FUND PROTECTION FEATURES
========================================================= */

const protectionFeatures = [
  {
    title: "Fund Segregation",
    description:
      "Keeping client funds separate from corporate operating funds.",
    icon: Landmark,
  },
  {
    title: "Negative Balance Protection",
    description:
      "Limiting certain trading-related liabilities for eligible accounts.",
    icon: ShieldCheck,
  },
  {
    title: "Financial Regulation",
    description:
      "Capital requirements, oversight and regulatory obligations.",
    icon: Scale,
  },
  {
    title: "Investor Compensation",
    description:
      "Coverage of eligible claims following broker failure.",
    icon: Wallet,
  },
  {
    title: "Payment Security",
    description:
      "Identity verification and secure payment procedures.",
    icon: CreditCard,
  },
  {
    title: "Account Security",
    description:
      "Protection of login credentials and account transactions.",
    icon: LockKeyhole,
  },
];

function ProtectionFeatures() {
  return (
    <Panel
      title="Key Client Fund Protection Measures"
      icon={<ShieldCheck size={25} />}
    >
      <div className="grid grid-cols-2 gap-2.5 bg-[#f3f7fb] p-2.5 sm:grid-cols-3 sm:gap-3 sm:p-4">
        {protectionFeatures.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
            >
              <div className="flex items-start gap-1.5 sm:items-center sm:gap-2">
                <Icon
                  size={21}
                  className="shrink-0 text-[#176ac8]"
                />

                <div className="text-[11px] font-black leading-4 text-[#102747] sm:text-[13px] sm:leading-5">
                  {item.title}
                </div>
              </div>

              <div className="mt-2 text-[10px] leading-4 text-slate-600 sm:text-[12px] sm:leading-6">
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
   SEGREGATED FUNDS DIAGRAM
========================================================= */

function SegregatedFundsDiagram() {
  return (
    <Panel
      title="How Client Fund Segregation Works"
      icon={<Layers3 size={25} />}
      footer="Segregated accounts may hold funds belonging to multiple clients, with accounting records identifying individual client entitlements."
    >
      <div className="bg-[#f3f7fb] p-3 sm:p-5">
        <div className="mx-auto flex max-w-[290px] items-center justify-center gap-2 rounded-xl bg-[#102747] px-3 py-3 text-center text-[12px] font-black !text-white sm:text-[14px]">
          <Building2 size={22} />

          Forex Broker
        </div>

        <div className="flex h-9 items-center justify-center text-[#176ac8]">
          <ArrowDown size={25} />
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-center sm:p-5">
            <ShieldCheck
              size={29}
              className="mx-auto text-[#14876b] sm:h-9 sm:w-9"
            />

            <div className="mt-2 text-[12px] font-black leading-5 text-[#14876b] sm:text-[15px]">
              Client Funds
            </div>

            <div className="mt-1.5 text-[10px] leading-5 text-slate-600 sm:text-[12px]">
              Client deposits and entitlements
            </div>
          </div>

          <div className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-center sm:p-5">
            <Building2
              size={29}
              className="mx-auto text-[#176ac8] sm:h-9 sm:w-9"
            />

            <div className="mt-2 text-[12px] font-black leading-5 text-[#176ac8] sm:text-[15px]">
              Corporate Funds
            </div>

            <div className="mt-1.5 text-[10px] leading-5 text-slate-600 sm:text-[12px]">
              Capital and operating expenses
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   NEGATIVE BALANCE EXAMPLE
========================================================= */

function NegativeBalanceExample() {
  return (
    <Panel
      title="Negative Balance Protection Example"
      icon={<ShieldCheck size={25} />}
      footer="Hypothetical example involving an eligible account. Actual outcomes depend on the client agreement and applicable regulatory protections."
    >
      <div className="grid grid-cols-3 gap-2 bg-[#f3f7fb] p-3 sm:gap-3 sm:p-4">
        {[
          {
            label: "Account Balance",
            value: "$500",
            color: "text-[#176ac8]",
          },
          {
            label: "Trading Loss",
            value: "-$650",
            color: "text-red-600",
          },
          {
            label: "Negative Balance",
            value: "-$150",
            color: "text-red-600",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="min-w-0 rounded-xl border border-slate-200 bg-white p-2.5 text-center sm:p-4"
          >
            <div className="flex min-h-[32px] items-center justify-center text-[10px] font-bold leading-4 text-slate-500 sm:min-h-0 sm:text-[12px]">
              {item.label}
            </div>

            <div
              dir="ltr"
              className={`mt-2 text-[20px] font-black sm:text-[32px] ${item.color}`}
            >
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <CompactTable
        headers={[
          "Outcome",
          "With Protection",
          "Without Protection",
        ]}
        rows={[
          {
            label: "Capital Lost",
            values: [
              "$500",
              "$500",
            ],
          },
          {
            label: "Additional Liability",
            values: [
              <b
                key="protected"
                dir="ltr"
                className="text-[#14876b]"
              >
                $0
              </b>,
              <b
                key="unprotected"
                dir="ltr"
                className="text-red-600"
              >
                $150
              </b>,
            ],
          },
          {
            label: "Final Balance",
            values: [
              <b
                key="zero"
                dir="ltr"
                className="text-[#14876b]"
              >
                $0
              </b>,
              <b
                key="negative"
                dir="ltr"
                className="text-red-600"
              >
                -$150
              </b>,
            ],
          },
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   COMPENSATION EXAMPLE
========================================================= */

function CompensationExample() {
  return (
    <Panel
      title="Investor Compensation Example"
      icon={<Landmark size={25} />}
      footer="Simplified illustration of the UK FSCS investment protection framework, assuming a fully eligible claim and no recovery from other sources."
    >
      <div className="bg-[#f3f7fb] p-3 sm:p-4">
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4">
          <div className="flex min-w-0 items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://flagcdn.com/w80/gb.png"
              alt="United Kingdom flag"
              width={40}
              height={30}
              loading="lazy"
              className="h-7 w-10 shrink-0 rounded object-cover sm:h-9 sm:w-12"
            />

            <div>
              <div className="text-[12px] font-black text-[#102747] sm:text-[15px]">
                United Kingdom
              </div>

              <div
                dir="ltr"
                className="text-[11px] text-slate-500"
              >
                FSCS
              </div>
            </div>
          </div>

          <div className="shrink-0 text-center">
            <div className="text-[9px] text-slate-500 sm:text-[11px]">
              Eligible Claim Limit
            </div>

            <div
              dir="ltr"
              className="text-[22px] font-black text-[#14876b] sm:text-[30px]"
            >
              £85,000
            </div>
          </div>
        </div>
      </div>

      <CompactTable
        headers={[
          "Eligible Claim",
          "Potential Compensation",
          "Uncovered Amount",
        ]}
        rows={[
          {
            label: "£20,000",
            values: ["£20,000", "£0"],
          },
          {
            label: "£60,000",
            values: ["£60,000", "£0"],
          },
          {
            label: "£100,000",
            values: [
              <b
                key="covered"
                className="text-[#14876b]"
              >
                £85,000
              </b>,
              <b
                key="uncovered"
                className="text-red-600"
              >
                £15,000
              </b>,
            ],
          },
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   PAYMENT AND ACCOUNT SECURITY
========================================================= */

const securityFeatures = [
  {
    title: "Identity Verification",
    description:
      "Confirming client identity and reducing impersonation risks.",
    icon: FileText,
  },
  {
    title: "Two-Factor Authentication",
    description:
      "Additional security for account access and transactions.",
    icon: LockKeyhole,
  },
  {
    title: "Withdrawal Controls",
    description:
      "Verification of beneficiaries and payment ownership.",
    icon: Wallet,
  },
  {
    title: "Data Encryption",
    description:
      "Protecting sensitive information during transmission and processing.",
    icon: ShieldCheck,
  },
];

function PaymentSecurityGrid() {
  return (
    <Panel
      title="Account and Payment Security Measures"
      icon={<LockKeyhole size={24} />}
    >
      <div className="grid grid-cols-2 gap-2.5 bg-[#f3f7fb] p-3 sm:gap-3 sm:p-4">
        {securityFeatures.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
            >
              <div className="flex items-start gap-2 sm:items-center">
                <Icon
                  size={21}
                  className="shrink-0 text-[#176ac8]"
                />

                <div className="text-[11px] font-black leading-4 text-[#102747] sm:text-[13px] sm:leading-5">
                  {item.title}
                </div>
              </div>

              <div className="mt-1.5 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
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
   BANKRUPTCY SCENARIOS
========================================================= */

function BankruptcyScenarios() {
  return (
    <Panel
      title="Client Funds During Broker Insolvency"
      icon={<Building2 size={25} />}
      footer="Recovery rights depend on applicable insolvency laws, the nature and availability of client assets, and the relevant administration or liquidation procedures."
    >
      <CompactTable
        headers={[
          "Broker Situation",
          "Potential Protection",
          "Remaining Risks",
        ]}
        rows={[
          {
            label: "Segregated Funds",
            values: [
              "Possible recovery",
              "Delays or shortfalls",
            ],
          },
          {
            label: "Compensation Scheme",
            values: [
              "Eligible claims",
              "Coverage limits",
            ],
          },
          {
            label: "Additional Insurance",
            values: [
              "Specified insured risks",
              "Policy exclusions",
            ],
          },
          {
            label: "Unregulated Broker",
            values: [
              "Limited safeguards",
              "Difficult recovery",
            ],
          },
        ]}
      />
    </Panel>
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
          className="block h-full w-full max-w-[210px] object-contain"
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
      <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#f3f7fb] p-4">
        <InternalLink href={LINKS.brokers}>
          Explore forex broker reviews and protection policies
        </InternalLink>
      </div>
    );
  }

  return (
    <Panel
      title="Client Fund Protection at Selected Brokers"
      icon={<ShieldCheck size={25} />}
      footer="Commercial considerations influence this broker selection. Broker Alarab may receive compensation for certain referrals. Protection varies by legal entity and account type. Inclusion does not guarantee fund safety or trading results."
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

            <div className="mt-3 space-y-1.5">
              {broker.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[11px] font-bold leading-5 text-[#14876b]"
                >
                  <CheckCircle2
                    size={15}
                    className="shrink-0"
                  />

                  {feature}
                </div>
              ))}
            </div>

            <div className="mt-2.5 flex-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              {broker.description}
            </div>

            <div className="mt-auto grid grid-cols-2 gap-2 pt-3">
              <Link
                href={`/en/brokers/${broker.slug}`}
                className="!flex min-h-[42px] min-w-0 items-center justify-center gap-1 rounded-lg border border-[#176ac8] px-1.5 py-2 text-center text-[11px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50"
              >
                Review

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
   BEFORE DEPOSIT CHECKLIST
========================================================= */

const checklist = [
  {
    title: "Identify the Legal Entity",
    description:
      "Read the legal company name in your account agreement.",
  },
  {
    title: "Verify the Broker's Licence",
    description:
      "Match the legal entity and licence number with the official register.",
  },
  {
    title: "Review Fund Segregation",
    description:
      "Check how client money is held and how it may be used.",
  },
  {
    title: "Check Negative Balance Protection",
    description:
      "Confirm eligibility, scope and applicable exclusions.",
  },
  {
    title: "Review Compensation and Insurance",
    description:
      "Check whether your entity and account are eligible for coverage.",
  },
  {
    title: "Understand Withdrawal Conditions",
    description:
      "Review payment methods, fees and verification requirements.",
  },
];

function BeforeDepositChecklist() {
  return (
    <Panel
      title="Before Depositing: Fund Protection Checklist"
      icon={<Search size={24} />}
    >
      <div className="divide-y divide-slate-100 px-3 sm:px-4">
        {checklist.map((item) => (
          <div
            key={item.title}
            className="flex items-start gap-2.5 py-3 sm:gap-3 sm:py-4"
          >
            <CheckCircle2
              size={21}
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
   REGULATION CTA
========================================================= */

function RegulationCTA() {
  return (
    <div className="!my-5 rounded-2xl bg-[#102747] p-4 sm:p-5">
      <div className="flex items-center gap-2.5">
        <ShieldCheck
          size={28}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="text-[14px] font-black leading-6 !text-white sm:text-[17px]">
          Verify Your Forex Broker's Licence
        </div>
      </div>

      <div className="mt-2 text-[11px] leading-6 !text-slate-300 sm:text-[13px]">
        Explore financial regulators and broker
        licensing information, then verify the
        relevant legal entity directly with the
        appropriate regulatory authority.
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <Link
          href={LINKS.licenses}
          className="!flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 py-2 text-center text-[11px] font-black !text-white !no-underline sm:text-[13px]"
        >
          Broker Licences

          <ArrowRight
            size={14}
            className="shrink-0"
          />
        </Link>

        <Link
          href={LINKS.verifyLicense}
          className="!flex min-h-[44px] items-center justify-center rounded-lg border border-white/25 px-2 py-2 text-center text-[11px] font-black !text-white !no-underline hover:bg-white/10 sm:text-[13px]"
        >
          Verification Guide
        </Link>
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
        "How to Choose the Best Forex Broker",
      href: LINKS.chooseBroker,
      icon: Building2,
    },
    {
      title:
        "How to Identify Forex Broker Scams",
      href: LINKS.scamBrokers,
      icon: ShieldAlert,
    },
    {
      title:
        "The Risks of High-Leverage Trading",
      href: LINKS.leverageRisk,
      icon: AlertTriangle,
    },
    {
      title:
        "How to File a Forex Broker Complaint",
      href: LINKS.complaint,
      icon: Scale,
    },
  ];

  return (
    <Panel
      title="More Guides to Protect Your Trading Funds"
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
   OFFICIAL SOURCES
========================================================= */

function ArticleReferences() {
  const sources = [
    {
      name:
        "Financial Conduct Authority (FCA)",

      description:
        "Regulatory requirements for the segregation of client money from a financial firm's own funds.",

      url:
        "https://handbook.fca.org.uk/handbook/cass7/cass7s20",
    },
    {
      name:
        "Financial Services Compensation Scheme (FSCS)",

      description:
        "Eligibility requirements and compensation limits for qualifying investment claims.",

      url:
        "https://www.fscs.org.uk/what-we-cover/investments/",
    },
  ];

  return (
    <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 sm:p-4">
      <div className="mb-3 flex items-center gap-2 text-[13px] font-black text-[#102747] sm:text-[15px]">
        <Info
          size={19}
          className="text-[#176ac8]"
        />

        Regulatory Sources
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
      "Are my funds safe with a regulated forex broker?",

    answer:
      "Financial regulation can provide safeguards for client funds, but a licence does not guarantee complete fund safety. Protection depends on the regulator, contracting legal entity, account type and the broker's compliance with applicable requirements.",
  },
  {
    question:
      "What are segregated client funds in forex trading?",

    answer:
      "Segregated client funds are funds held separately from a broker's own corporate money in accordance with applicable rules and agreements. Segregation aims to reduce the risk of client money being used to finance the broker's operating expenses and other corporate obligations.",
  },
  {
    question:
      "Can I lose more money than I deposit with a forex broker?",

    answer:
      "Yes, where negative balance protection does not apply, extreme market movements can create losses exceeding the available account balance. Eligible accounts with negative balance protection may have the resulting negative balance adjusted according to the applicable protection framework.",
  },
  {
    question:
      "What happens to my money if a forex broker goes bankrupt?",

    answer:
      "Recovery depends on how the funds were held, applicable insolvency laws, available client assets and any relevant compensation or insurance arrangements. The recovery process may take time, and segregated accounts do not guarantee full repayment.",
  },
  {
    question:
      "Do investor compensation schemes cover forex trading losses?",

    answer:
      "Investor compensation schemes generally do not cover losses caused by market movements or unsuccessful trading decisions. They may cover specific eligible claims when a financial firm participating in the scheme cannot return money or assets owed to clients.",
  },
  {
    question:
      "Do all clients of a forex broker receive the same protection?",

    answer:
      "No. International forex brokers often operate through multiple legal entities under different regulatory frameworks. The protection available to each client depends on the contracting entity, place of residence, account type and client classification.",
  },
  {
    question:
      "How can I check whether my trading funds are insured?",

    answer:
      "Request written information about the insurance provider, covered legal entity, eligible beneficiaries, insured risks, compensation limits and policy exclusions. An advertised insurance amount does not automatically mean that every client can claim that amount individually.",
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

export default async function ClientFundsProtectionPage() {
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
            When traders deposit money with a
            forex broker, they are exposed to
            more than the financial risks of
            market movements. They also face
            risks associated with the broker
            itself, including financial failure,
            mismanagement of client money and
            difficulties withdrawing funds.
          </Paragraph>

          <Paragraph>
            Forex brokers use a range of
            financial, regulatory and technical
            safeguards designed to protect
            client money. These include segregated
            accounts, negative balance protection,
            secure payment procedures and, in
            certain jurisdictions, investor
            compensation schemes.
          </Paragraph>

          <Paragraph>
            In this Broker Alarab guide, we
            explain{" "}
            <Strong>
              how forex brokers protect client funds
            </Strong>
            , how the different protection
            mechanisms work, what may happen if
            a broker becomes insolvent and how
            international traders can evaluate
            the protection available to their
            accounts before depositing money.
          </Paragraph>
        </>
      }
    >

      {/* =================================================
          SECTION 01
      ================================================= */}

      <ArticleSection
        id="client-funds-protection"
        eyebrow="Investor Protection"
        title="How Do Forex Brokers Protect Client Funds?"
      >
        <Paragraph>
          Client fund protection in forex and
          CFD trading relies on several
          complementary safeguards designed
          to reduce financial, operational
          and fraud-related risks, as well
          as certain liabilities associated
          with leveraged trading.
        </Paragraph>

        <ProtectionFeatures />

        <Paragraph>
          These safeguards serve different
          purposes. Segregated accounts are
          intended to separate client money
          from a broker's operating funds,
          while negative balance protection
          addresses certain liabilities that
          may arise from trading losses.
        </Paragraph>

        <Paragraph>
          Investor compensation schemes
          and private insurance arrangements
          may provide additional protection
          in specific circumstances, subject
          to coverage limits, eligibility
          requirements and exclusions.
        </Paragraph>

        <Note title="Fund Protection Does Not Guarantee Your Capital">
          Traders can lose their entire
          trading balance as a result of market
          movements, even when using a regulated
          broker that implements multiple client
          fund protection measures.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 02
      ================================================= */}

      <ArticleSection
        id="segregated-client-funds"
        eyebrow="Segregated Accounts"
        title="What Are Segregated Client Funds?"
      >
        <Paragraph>
          Client fund segregation, commonly
          referred to as{" "}
          <Strong>Segregated Accounts</Strong>
          , is one of the main safeguards used
          by financial institutions operating
          under applicable client money rules.
        </Paragraph>

        <Paragraph>
          The principle involves keeping client
          money separate from the corporate
          funds used by a broker to finance
          salaries, office expenses, advertising
          and other business operations.
        </Paragraph>

        <SegregatedFundsDiagram />

        <SubHeading>
          Does Every Trader Have a Separate Bank Account?
        </SubHeading>

        <Paragraph>
          Not necessarily. A forex broker may
          hold funds belonging to multiple
          clients in a pooled or omnibus client
          money account, while maintaining
          individual accounting records of
          each client's balance and entitlements.
        </Paragraph>

        <Paragraph>
          Segregation helps distinguish client
          money from corporate assets and can
          make it easier to identify client
          entitlements if the broker experiences
          financial difficulties.
        </Paragraph>

        <SubHeading>
          Does Segregation Guarantee Full Fund Recovery?
        </SubHeading>

        <Paragraph>
          No. Risks may remain if a bank or
          custodian fails, accounting records
          are inaccurate, or the total amount
          of segregated money is insufficient
          to meet client entitlements.
        </Paragraph>

        <Paragraph>
          Segregation should therefore be
          understood as an important layer of
          protection rather than an unconditional
          guarantee of repayment.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 03
      ================================================= */}

      <ArticleSection
        id="negative-balance-protection"
        eyebrow="Trading Liability Protection"
        title="What Is Negative Balance Protection in Forex?"
      >
        <Paragraph>
          <Strong>
            Negative Balance Protection (NBP)
          </Strong>{" "}
          is a safeguard designed to limit
          a client's financial liability when
          trading losses cause the account
          balance to fall below zero, within
          the scope of the applicable protection.
        </Paragraph>

        <Paragraph>
          Negative balances can occur during
          exceptional market volatility,
          price gaps and significant slippage,
          when positions cannot be closed
          at the anticipated price.
        </Paragraph>

        <NegativeBalanceExample />

        <Paragraph>
          In this example, a trading account
          containing $500 experiences losses
          of $650. If the account and the
          circumstances qualify for full
          negative balance protection, the
          additional $150 liability may be
          removed and the balance restored
          to zero.
        </Paragraph>

        <SubHeading>
          Negative Balance Protection vs Stop-Loss Orders
        </SubHeading>

        <Paragraph>
          A stop-loss order attempts to close
          a position once a specified price
          level is reached. However, execution
          may occur at a different price
          during market gaps or liquidity
          shortages.
        </Paragraph>

        <Paragraph>
          Negative balance protection instead
          addresses the financial liability
          remaining on an eligible trading
          account after the relevant losses
          have been realised.
        </Paragraph>

        <WarningBox title="Protection Is Not a Reason to Increase Trading Risk">
          Negative balance protection does
          not prevent traders from losing
          their entire trading capital.
          It should never replace appropriate
          risk management or be used as a
          justification for excessive leverage.
          Read our guide to the{" "}
          <InternalLink href={LINKS.leverageRisk}>
            risks of high-leverage trading
          </InternalLink>
          .
        </WarningBox>
      </ArticleSection>

      {/* =================================================
          SECTION 04
      ================================================= */}

      <ArticleSection
        id="investor-compensation"
        eyebrow="Compensation and Insurance"
        title="Investor Compensation Schemes for Forex Traders"
      >
        <Paragraph>
          Some financial jurisdictions operate
          compensation schemes intended to
          protect eligible investors when a
          participating financial institution
          fails and cannot meet its obligations
          to clients.
        </Paragraph>

        <Paragraph>
          These schemes are not automatically
          available to every forex trader.
          Eligibility depends on the broker's
          legal entity, regulatory framework,
          financial activity and the nature
          of the client's claim.
        </Paragraph>

        <SubHeading>
          Example: The UK Financial Services Compensation Scheme
        </SubHeading>

        <Paragraph>
          The United Kingdom's{" "}
          <Strong>
            Financial Services Compensation Scheme (FSCS)
          </Strong>{" "}
          provides investment protection of
          up to £85,000 per eligible person,
          per firm, for qualifying claims
          involving firms that failed from
          April 2019 onwards.
        </Paragraph>

        <CompensationExample />

        <Paragraph>
          However, an international forex
          broker operating a UK-regulated
          entity does not automatically
          provide FSCS protection to every
          client worldwide.
        </Paragraph>

        <Paragraph>
          A trader may instead be registered
          under another entity belonging
          to the same group, with different
          compensation rights and regulatory
          safeguards.
        </Paragraph>

        <SubHeading>
          Investor Compensation vs Private Broker Insurance
        </SubHeading>

        <CompactTable
          headers={[
            "Comparison",
            "Compensation Scheme",
            "Private Insurance",
          ]}
          rows={[
            {
              label: "Source",
              values: [
                "Compensation framework",
                "Insurance policy",
              ],
            },
            {
              label: "Coverage Limit",
              values: [
                "Scheme rules",
                "Policy terms",
              ],
            },
            {
              label: "Eligibility",
              values: [
                "Eligible clients and claims",
                "Insured risks and beneficiaries",
              ],
            },
            {
              label: "Market Losses",
              values: [
                "Generally excluded",
                "Generally excluded",
              ],
            },
          ]}
        />

        <Note title="Check Advertised Insurance Limits Carefully">
          An advertised insurance amount may
          represent an aggregate policy limit
          or be subject to deductibles and
          exclusions. It does not necessarily
          mean that every individual trader
          can claim the full advertised amount.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 05
      ================================================= */}

      <ArticleSection
        id="financial-regulation"
        eyebrow="Forex Regulation"
        title="The Role of Financial Regulators in Protecting Client Funds"
      >
        <Paragraph>
          Financial regulators establish
          requirements governing how forex
          brokers operate, manage financial
          risks, hold client money and
          handle customer complaints.
        </Paragraph>

        <Paragraph>
          Depending on the regulatory framework,
          these requirements may include
          minimum capital levels, financial
          reporting, client money reconciliation,
          safeguarding arrangements and
          dispute resolution procedures.
        </Paragraph>

        <Panel
          title="Common Regulatory Safeguards"
          icon={<Scale size={24} />}
        >
          <CompactTable
            headers={[
              "Requirement",
              "Purpose",
              "Client Benefit",
            ]}
            rows={[
              {
                label: "Capital Requirements",
                values: [
                  "Financial resilience",
                  "Reduced failure risk",
                ],
              },
              {
                label: "Fund Segregation",
                values: [
                  "Separate client money",
                  "Reduced commingling",
                ],
              },
              {
                label: "Financial Audits",
                values: [
                  "Compliance reviews",
                  "Improved oversight",
                ],
              },
              {
                label: "Complaint Handling",
                values: [
                  "Dispute resolution",
                  "Formal complaint channels",
                ],
              },
            ]}
          />
        </Panel>

        <SubHeading>
          Why the Legal Entity Matters More Than the Brand
        </SubHeading>

        <Paragraph>
          International forex brokers may
          operate through several regulated
          companies. Clients in the United
          Kingdom, Australia, South Africa
          or Southeast Asia may be onboarded
          under different entities within
          the same brokerage group.
        </Paragraph>

        <Paragraph>
          As a result, two traders using the
          same broker brand and trading platform
          may receive significantly different
          levels of regulatory protection.
        </Paragraph>

        <Paragraph>
          A recognised regulator's logo on
          a broker's website is not enough.
          Traders should verify the exact legal
          entity named in their client agreement
          against the relevant official register.
        </Paragraph>

        <RegulationCTA />
      </ArticleSection>

      {/* =================================================
          SECTION 06
      ================================================= */}

      <ArticleSection
        id="payment-account-security"
        eyebrow="Financial and Digital Security"
        title="How Do Forex Brokers Secure Deposits and Withdrawals?"
      >
        <Paragraph>
          Protecting client funds involves
          more than the way money is held
          at financial institutions. It also
          includes securing trading accounts,
          payment transactions and sensitive
          personal information.
        </Paragraph>

        <PaymentSecurityGrid />

        <Paragraph>
          Brokers may request additional
          documents during withdrawals to
          verify payment ownership, confirm
          the client's identity or investigate
          unusual account activity.
        </Paragraph>

        <Paragraph>
          Additional verification does not
          necessarily indicate that a broker
          is experiencing financial problems.
          However, repeated unexplained delays
          or demands for extra payments to
          release existing funds should be
          investigated carefully.
        </Paragraph>

        <WarningBox title="Never Share Login Credentials or Verification Codes">
          Use the broker's official website
          and authorised applications. Do not
          give unknown individuals remote
          access to your devices, bank accounts
          or trading platforms. Avoid transferring
          money to personal accounts unrelated
          to the broker's legal entity.
        </WarningBox>

        <Paragraph>
          You can also read our guide on{" "}
          <InternalLink href={LINKS.withdrawal}>
            how to withdraw money from a trading account
          </InternalLink>{" "}
          to understand common withdrawal
          procedures and potential issues.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 07
      ================================================= */}

      <ArticleSection
        id="broker-bankruptcy"
        eyebrow="Broker Insolvency"
        title="What Happens to Your Money If a Forex Broker Goes Bankrupt?"
      >
        <Paragraph>
          Broker insolvency is a significant
          concern for traders, particularly
          those who maintain substantial
          balances in their trading accounts
          over extended periods.
        </Paragraph>

        <Paragraph>
          If a forex broker becomes insolvent,
          administrators or liquidators may
          be appointed to assess the firm's
          assets and obligations, identify
          client entitlements and determine
          how available funds should be
          distributed under applicable laws.
        </Paragraph>

        <BankruptcyScenarios />

        <SubHeading>
          Are Client Funds Returned Immediately?
        </SubHeading>

        <Paragraph>
          Not necessarily. Recovering client
          funds can take time because the
          appointed administrators may need
          to reconcile account records,
          establish outstanding positions
          and investigate any shortfalls
          or conflicting claims.
        </Paragraph>

        <Paragraph>
          Clients eligible for compensation
          or insurance may also need to
          submit separate claims and provide
          documentation demonstrating their
          eligibility.
        </Paragraph>

        <SubHeading>
          What Should Traders Do If a Broker Experiences Financial Difficulties?
        </SubHeading>

        <Paragraph>
          Keep copies of account statements,
          deposit and withdrawal confirmations,
          client agreements and official
          communications with the broker.
        </Paragraph>

        <Paragraph>
          Follow announcements from the
          relevant financial regulator and
          appointed administrators rather
          than relying on rumours, social
          media posts or unsolicited recovery
          service offers.
        </Paragraph>

        <Note title="If You Have a Financial Dispute With a Broker">
          Read our guide on{" "}
          <InternalLink href={LINKS.complaint}>
            how to file a forex broker complaint
          </InternalLink>{" "}
          to understand how to document your
          case and identify the relevant
          complaint or regulatory channels.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 08
      ================================================= */}

      <ArticleSection
        id="broker-protection-comparison"
        eyebrow="Forex Broker Comparison"
        title="Client Fund Protection at Selected Forex Brokers"
      >
        <Paragraph>
          When comparing forex brokers,
          traders often focus on spreads,
          commissions, leverage and execution
          quality. However, client fund
          protection should also form part
          of a comprehensive broker assessment.
        </Paragraph>

        <Paragraph>
          The following examples highlight
          three international brokers listed
          on Broker Alarab, together with
          selected safeguards described in
          their published policies or legal
          agreements.
        </Paragraph>

        <SelectedBrokers brokers={brokers} />

        <Paragraph>
          The availability and scope of
          these safeguards vary depending
          on the legal entity, country of
          residence, account type and applicable
          regulatory framework.
        </Paragraph>

        <Paragraph>
          Clients in markets such as Malaysia,
          Indonesia, Thailand, the Philippines
          and South Africa should confirm
          which entity will hold their accounts,
          rather than assuming that protections
          offered in another jurisdiction
          apply to them.
        </Paragraph>

        <Paragraph>
          Explore our{" "}
          <InternalLink href={LINKS.brokers}>
            forex broker reviews
          </InternalLink>{" "}
          to compare regulatory information,
          trading conditions and account
          options before making a decision
          about opening a live account.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 09
      ================================================= */}

      <ArticleSection
        id="check-your-funds-protection"
        eyebrow="Before Opening a Trading Account"
        title="How to Check Whether Your Trading Funds Are Protected"
      >
        <Paragraph>
          The best time to investigate client
          fund protection is before opening
          an account and depositing money,
          rather than after experiencing
          a withdrawal dispute or financial
          difficulties involving the broker.
        </Paragraph>

        <BeforeDepositChecklist />

        <SubHeading>
          Should You Keep All Your Available Capital in a Trading Account?
        </SubHeading>

        <Paragraph>
          A forex trading account is not
          necessarily a substitute for a
          conventional bank account. Funds
          held with brokers may not receive
          the same protections as ordinary
          bank deposits.
        </Paragraph>

        <Paragraph>
          Traders should consider how much
          money they actually need to keep
          in a trading account, together
          with their ability to tolerate
          losses, broker-related risks and
          essential financial commitments.
        </Paragraph>

        <SubHeading>
          Broker Alarab's Conclusion
        </SubHeading>

        <Paragraph>
          Client fund protection is not
          determined by a single feature.
          It involves multiple safeguards,
          starting with appropriate regulation
          and financial oversight, supported
          by segregated accounts, account
          security and negative balance
          protection where applicable.
        </Paragraph>

        <Paragraph>
          Additional compensation schemes
          or insurance arrangements may
          offer further protection in specific
          circumstances, but each has its
          own eligibility requirements and
          coverage limitations.
        </Paragraph>

        <Paragraph>
          Ultimately, identifying the legal
          entity responsible for your trading
          account and understanding its
          actual protection framework is
          more informative than relying
          exclusively on a broker's reputation
          or advertised insurance amounts.
        </Paragraph>

        <RelatedArticles />
      </ArticleSection>

      {/* =================================================
          SECTION 10
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Forex Broker Client Fund Protection FAQs"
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
              Forex and CFD trading involves
              substantial financial risk and
              may result in the loss of your
              entire trading capital. Client
              fund protection measures do not
              guarantee protection against
              trading losses or full fund
              recovery in every circumstance.
              This content is for educational
              and informational purposes only
              and does not constitute investment
              advice.
            </div>
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}