import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ShieldCheck,
  ShieldAlert,
  Landmark,
  Building2,
  Scale,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  ArrowRight,
  Search,
  FileText,
  Wallet,
  Globe2,
  Info,
  BadgeCheck,
  BookOpen,
  CircleDollarSign,
  MapPin,
  ChevronRight,
  Gavel,
  Users,
  ClipboardCheck,
  Banknote,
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
   UAE FOREX TRADING LEGALITY
   ENGLISH ARTICLE
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "is-forex-trading-legal-in-uae";

const HERO_IMAGE =
  "/articles/is-forex-trading-legal-in-uae.webp";

const CATEGORY = "Trading Guides";

const CATEGORY_HREF = "/en/articles";

/* =========================================================
   ARTICLE INFORMATION
========================================================= */

const ARTICLE = {
  title:
    "Is Forex Trading Legal in the UAE? Regulations and Requirements",

  seoTitle:
    "Is Forex Trading Legal in the UAE?",

  titleMain:
    "Is Forex Trading Legal in the UAE?",

  titleHighlight:
    "Regulations and Requirements",

  description:
    "Learn whether forex trading is legal in the UAE, how CMA, DFSA and FSRA regulate brokers, which license categories apply and how to verify regulated trading firms.",

  subcategory: CATEGORY,

  articleType:
    "Forex Trading and Regulation Guide",

  breadcrumb:
    "Forex Trading Legality in the UAE",

  author:
    "Broker Alarab Editorial Team",

  published:
    "2026-12-14",

  modified:
    "2026-12-14",

  heroAlt:
    "Forex trading legality in the United Arab Emirates, financial regulation and UAE forex broker licensing",

  heroCaption:
    "A guide to the UAE forex trading regulatory framework, financial license categories and investor protection requirements.",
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

  bestBrokers:
    "/en/best-brokers",

  uaeBrokers:
    "/en/best-brokers/uae",

  licenses:
    "/en/licenses",

  licenseSearch:
    "/en/licenses#license-search",

  cma:
    "/en/licenses/sca",

  dfsa:
    "/en/licenses/dfsa",

  fsra:
    "/en/licenses/adgm-fsra",

  openAccountUAE:
    "/en/articles/open-forex-account-uae",

  saudiLegality:
    "/en/articles/is-forex-trading-legal-in-saudi-arabia",

  verifyLicense:
    "/en/articles/how-to-verify-forex-broker-license",

  scamBrokers:
    "/en/articles/how-to-detect-scam-brokers",

  chooseBroker:
    "/en/articles/how-to-choose-forex-broker",

  learnTrading:
    "/en/learn-trading",

  marketHours:
    "/en/tools/market-hours",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const OFFICIAL = {
  cma:
    "https://www.uaecma.gov.ae/",

  tax:
    "https://tax.gov.ae/en/taxes/corporate.tax/corporate.tax.topics/basis.of.taxation.natural.person.aspx",
};

const sources = [
  {
    title: "UAE Capital Market Authority (CMA)",
    url: OFFICIAL.cma,
  },
  {
    title: "UAE Federal Tax Authority (FTA)",
    url: OFFICIAL.tax,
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
    "Forex Trading",
    "UAE Forex Regulation",
    "Forex Broker Licenses",
    "Dubai Forex Trading",
    "Abu Dhabi Forex Trading",
    "CMA",
    "DFSA",
    "ADGM FSRA",
    "Investor Protection",
  ],

  keywords: [
    "is forex trading legal in the UAE",
    "is forex trading legal in Dubai",
    "forex trading legality UAE",
    "UAE forex trading regulations",
    "Dubai forex trading laws",
    "regulated forex brokers in UAE",
    "UAE licensed forex brokers",
    "CMA regulated forex brokers",
    "SCA regulated forex brokers",
    "UAE CMA license",
    "CMA Category 5 license",
    "DFSA regulated forex brokers",
    "ADGM FSRA forex brokers",
    "forex trading in Abu Dhabi",
    "forex trading tax in UAE",
    "forex trading tax in Dubai",
    "is CFD trading legal in UAE",
    "forex trading for UAE residents",
    "forex trading for expats in Dubai",
    "how to verify forex broker license in UAE",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Forex Trading",
    },
    {
      "@type": "Thing",
      name: "UAE Financial Regulation",
    },
    {
      "@type": "Thing",
      name: "UAE Capital Market Authority",
    },
    {
      "@type": "Thing",
      name: "Dubai Financial Services Authority",
    },
    {
      "@type": "Thing",
      name: "Financial Services Regulatory Authority",
    },
    {
      "@type": "Thing",
      name: "Contracts for Difference",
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
    id: "forex-legality",
    label: "Is Forex Trading Legal in the UAE?",
  },
  {
    id: "uae-forex-laws",
    label: "UAE Forex Trading Laws and Regulations",
  },
  {
    id: "uae-regulators",
    label: "Financial Regulators in the UAE",
  },
  {
    id: "license-categories",
    label: "UAE Financial License Categories",
  },
  {
    id: "cma-brokers",
    label: "Forex Brokers Holding CMA Licenses",
  },
  {
    id: "international-brokers",
    label: "Trading with International Forex Brokers",
  },
  {
    id: "client-protection",
    label: "Client Fund Protection in the UAE",
  },
  {
    id: "verify-broker",
    label: "How to Verify a UAE Forex Broker",
  },
  {
    id: "forex-tax",
    label: "Is Forex Trading Taxable in the UAE?",
  },
  {
    id: "complaints",
    label: "How to File a Broker Complaint",
  },
  {
    id: "conclusion",
    label: "Conclusion",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
  {
    id: "official-sources",
    label: "Official Sources",
  },
];

/* =========================================================
   BROKER TYPES
========================================================= */

type BrokerRow = {
  id: number;
  slug: string;
  name: string;
  name_en: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

type BrokerLicenseRow = {
  id: number;
  broker_id: number;
  regulator_code: string;
  license_number: string | null;
  entity_name_en: string | null;
  entity_name_ar: string | null;
  country_code: string | null;
  status_code: string | null;
  last_verified: string | null;
};

type BrokerCardData = {
  broker: BrokerRow;
  licenses: BrokerLicenseRow[];
};

/* =========================================================
   BROKER EDITORIAL DATA
========================================================= */

const BROKER_SLUGS = [
  "capital-com",
  "xs",
  "activtrade",
  "multibank",
];

const BROKER_INFORMATION: Record<
  string,
  {
    name: string;
    description: string;
    scope: string;
  }
> = {
  "capital-com": {
    name: "Capital.com",

    description:
      "An international trading provider offering access to multiple financial markets through a group that includes a licensed legal entity in the United Arab Emirates.",

    scope:
      "Verify the authorized financial activities of the UAE entity and confirm that the company named in your client agreement matches the relevant licensed entity.",
  },

  xs: {
    name: "XS",

    description:
      "An international brokerage group with a regulated presence in the United Arab Emirates through its local financial consultation entity.",

    scope:
      "A local financial consultation license does not automatically mean that trade execution or client fund custody is provided under the UAE license.",
  },

  activtrade: {
    name: "ActivTrades",

    description:
      "An international brokerage group that has obtained a Category 5 license from the UAE Capital Market Authority as part of its regional regulatory expansion.",

    scope:
      "Category 5 covers specified consultation, arrangement, introduction or promotion activities according to the permissions granted. It does not by itself authorize forex or CFD trade execution.",
  },

  multibank: {
    name: "MultiBank Group",

    description:
      "An international financial brokerage group with a presence in the United Arab Emirates and a local entity listed in the Broker Alarab regulatory database.",

    scope:
      "Confirm the current license details and authorized financial activities of the UAE entity before determining which regulator will supervise your trading account.",
  },
};

/* =========================================================
   FETCH BROKERS AND UAE LICENSES
========================================================= */

async function getUAEBrokers(): Promise<
  BrokerCardData[]
> {
  try {
    const supabase = await createClient();

    const {
      data: brokerData,
      error: brokerError,
    } = await supabase
      .from("brokers")
      .select(`
        id,
        slug,
        name,
        name_en,
        logo,
        rating,
        real_account_url
      `)
      .in("slug", BROKER_SLUGS)
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (brokerError || !brokerData?.length) {
      if (brokerError) {
        console.error(
          "[UAE Forex Legality EN] Broker query:",
          brokerError.message
        );
      }

      return [];
    }

    const brokers =
      brokerData as BrokerRow[];

    const brokerIds = brokers.map(
      (broker) => broker.id
    );

    const {
      data: licenseData,
      error: licenseError,
    } = await supabase
      .from("broker_licenses")
      .select(`
        id,
        broker_id,
        regulator_code,
        license_number,
        entity_name_en,
        entity_name_ar,
        country_code,
        status_code,
        last_verified
      `)
      .in("broker_id", brokerIds)
      .in("regulator_code", ["CMA", "SCA"])
      .eq("country_code", "AE")
      .eq("is_active", true)
      .eq("status_code", "active");

    if (licenseError) {
      console.error(
        "[UAE Forex Legality EN] License query:",
        licenseError.message
      );

      return [];
    }

    const licenses =
      (licenseData || []) as BrokerLicenseRow[];

    return BROKER_SLUGS.flatMap((slug) => {
      const broker = brokers.find(
        (item) => item.slug === slug
      );

      if (!broker) return [];

      const brokerLicenses = licenses.filter(
        (license) =>
          license.broker_id === broker.id
      );

      if (!brokerLicenses.length) return [];

      return [
        {
          broker,
          licenses: brokerLicenses,
        },
      ];
    });
  } catch (error) {
    console.error(
      "[UAE Forex Legality EN]",
      error
    );

    return [];
  }
}

/* =========================================================
   REGULATORS DATA
========================================================= */

const REGULATORS = [
  {
    code: "CMA",

    name:
      "Capital Market Authority",

    english:
      "Formerly Securities and Commodities Authority (SCA)",

    jurisdiction:
      "Federal regulatory jurisdiction",

    location:
      "United Arab Emirates",

    description:
      "The UAE federal financial regulator responsible for capital market activities within its jurisdiction, succeeding the former Securities and Commodities Authority.",

    href:
      LINKS.cma,

    icon:
      Landmark,
  },

  {
    code: "DFSA",

    name:
      "Dubai Financial Services Authority",

    english:
      "Dubai International Financial Centre",

    jurisdiction:
      "Dubai International Financial Centre (DIFC)",

    location:
      "Dubai",

    description:
      "Regulates financial services conducted in or from the DIFC, according to the financial permissions and restrictions applicable to each authorized firm.",

    href:
      LINKS.dfsa,

    icon:
      Building2,
  },

  {
    code: "FSRA",

    name:
      "Financial Services Regulatory Authority",

    english:
      "Abu Dhabi Global Market",

    jurisdiction:
      "Abu Dhabi Global Market (ADGM)",

    location:
      "Abu Dhabi",

    description:
      "Supervises regulated financial activities within ADGM and grants Financial Services Permissions to eligible institutions operating within its jurisdiction.",

    href:
      LINKS.fsra,

    icon:
      ShieldCheck,
  },
];

/* =========================================================
   FINANCIAL ACTIVITY COMPARISON
========================================================= */

const ACTIVITY_TYPES = [
  {
    activity:
      "Currency Exchange",

    description:
      "Exchanging UAE dirhams for US dollars, euros or other currencies through a licensed bank or exchange provider.",

    requirement:
      "Appropriate banking or exchange authorization",

    note:
      "Different from speculative currency trading.",
  },

  {
    activity:
      "Forex and CFD Trading",

    description:
      "Speculating on currency price movements through a trading account, potentially using leverage.",

    requirement:
      "Financial permission covering the product and relevant brokerage or execution activity",

    note:
      "Verify the broker, entity and permission scope.",
  },

  {
    activity:
      "Financial Introduction and Promotion",

    description:
      "Introducing clients to financial service providers or promoting specified financial products and services.",

    requirement:
      "Authorization covering introduction or promotion",

    note:
      "Does not automatically authorize trade execution.",
  },

  {
    activity:
      "Investment Management",

    description:
      "Managing investments, portfolios or financial assets on behalf of other people.",

    requirement:
      "Appropriate investment management permission",

    note:
      "Different from trading personal funds.",
  },
];

/* =========================================================
   LICENSE SCOPE DATA
========================================================= */

const LICENSE_TYPES = [
  {
    title:
      "Brokerage and Execution",

    description:
      "Providing brokerage services or executing transactions in financial products covered by the firm's regulatory permissions.",

    permission:
      "Subject to authorized activities",

    icon:
      CircleDollarSign,
  },

  {
    title:
      "Arrangement and Introduction",

    description:
      "Arranging financial transactions or introducing clients to authorized financial service providers within the approved scope.",

    permission:
      "Limited financial permissions",

    icon:
      Users,
  },

  {
    title:
      "Financial Consultation",

    description:
      "Providing financial consultation services according to the activities and restrictions specified in the license.",

    permission:
      "Not equivalent to execution",

    icon:
      FileText,
  },

  {
    title:
      "Financial Promotion",

    description:
      "Promoting financial services or products within the requirements and restrictions imposed by the relevant regulator.",

    permission:
      "Not automatic brokerage authorization",

    icon:
      Globe2,
  },
];

/* =========================================================
   CLIENT PROTECTION DATA
========================================================= */

const PROTECTION_ITEMS = [
  {
    title:
      "Segregation of Client Funds",

    description:
      "Determine how client money is held and separated from the firm's operating funds where applicable regulatory requirements apply.",

    icon:
      Wallet,
  },

  {
    title:
      "Negative Balance Protection",

    description:
      "Check whether negative balance protection applies to your account classification, financial product and contracting legal entity.",

    icon:
      ShieldCheck,
  },

  {
    title:
      "Leverage Requirements",

    description:
      "Review applicable leverage limits, margin requirements and liquidation rules based on your account type and regulator.",

    icon:
      Scale,
  },

  {
    title:
      "Complaint Handling",

    description:
      "Confirm that the financial firm has appropriate complaint procedures and identify the authority responsible for regulatory oversight.",

    icon:
      ClipboardCheck,
  },

  {
    title:
      "Risk Disclosure",

    description:
      "Read product risk warnings, trading costs and execution terms before accepting the broker's client agreement.",

    icon:
      Info,
  },

  {
    title:
      "Identity Verification",

    description:
      "Understand the broker's identity, residency and source-of-funds requirements under applicable compliance procedures.",

    icon:
      LockKeyhole,
  },
];

/* =========================================================
   VERIFICATION STEPS
========================================================= */

const VERIFICATION_STEPS = [
  {
    title:
      "Identify the Financial Regulator",

    description:
      "Determine whether the entity is authorized by CMA, DFSA or FSRA rather than relying on a general claim of UAE regulation.",
  },

  {
    title:
      "Search the Official Register",

    description:
      "Look up the full legal company name or license number in the relevant regulator's official public register.",
  },

  {
    title:
      "Review the License Category",

    description:
      "Determine whether the authorization covers brokerage and execution or is limited to consultation, introduction or promotion.",
  },

  {
    title:
      "Check the Client Agreement",

    description:
      "Confirm that the legal entity named in the account agreement matches the authorized company you have verified.",
  },

  {
    title:
      "Review Client Protection Terms",

    description:
      "Check client money arrangements, leverage, withdrawal conditions and complaint procedures before depositing funds.",
  },

  {
    title:
      "Check for Impersonation",

    description:
      "Compare website domains and official contact details to avoid clone firms using the identity of an authorized broker.",
  },
];

/* =========================================================
   FAQ DATA
========================================================= */

const FAQs = [
  {
    question:
      "Is forex trading legal in the UAE?",

    answer:
      "Yes. Forex trading can be conducted within the applicable legal and regulatory framework in the UAE. Traders should verify that the company providing the service holds appropriate regulatory permissions and is authorized to provide the relevant financial service.",
  },

  {
    question:
      "Is forex trading legal in Dubai?",

    answer:
      "Forex trading services can be provided legally in Dubai under the applicable regulatory framework. Depending on the entity and its activities, financial services may fall within the jurisdiction of the UAE CMA or the Dubai Financial Services Authority within the DIFC.",
  },

  {
    question:
      "Can UAE expatriates trade forex?",

    answer:
      "Expatriates living in the UAE may be eligible to open personal forex trading accounts, subject to the broker's onboarding requirements, applicable regulations, nationality and residency restrictions. Eligibility should be confirmed with the relevant authorized entity.",
  },

  {
    question:
      "Do individual forex traders need a license in the UAE?",

    answer:
      "Trading personal funds is different from providing financial services, operating a brokerage or managing other people's money. Licensing requirements depend on the nature of the activity and individual circumstances. Personal trading does not authorize the provision of regulated services to others.",
  },

  {
    question:
      "What is the difference between CMA and SCA in the UAE?",

    answer:
      "The Capital Market Authority succeeded the Securities and Commodities Authority under the UAE capital market legislative reforms effective in January 2026. Historical licenses and documentation may still refer to the former SCA name.",
  },

  {
    question:
      "Does every CMA license authorize forex trading?",

    answer:
      "No. Authorized activities depend on the license category and specific permissions. Some financial firms may be authorized for consultation, arrangement, introduction or promotion without being authorized to execute forex or CFD transactions.",
  },

  {
    question:
      "What is a CMA Category 5 license?",

    answer:
      "A Category 5 license covers specified financial activities such as arrangement, consultation, introduction or promotion according to the permissions granted. It is not by itself authorization to execute forex or CFD trades or hold trading funds.",
  },

  {
    question:
      "Is the UAE CMA the same as Saudi Arabia's CMA?",

    answer:
      "No. Both regulators use the abbreviation CMA, but they are separate financial authorities operating under different national regulatory frameworks.",
  },

  {
    question:
      "Can UAE residents trade with international forex brokers?",

    answer:
      "An international financial license does not automatically authorize a broker to provide every financial service within the UAE. Residents should verify the contracting entity's eligibility to serve them and the regulatory permissions applicable to their accounts.",
  },

  {
    question:
      "Is forex trading taxable in Dubai and the UAE?",

    answer:
      "Qualifying personal investment income is excluded from business activities for UAE corporate tax purposes applicable to natural persons. Different rules may apply where trading constitutes a business activity or where the individual has tax obligations in another jurisdiction.",
  },

  {
    question:
      "Does UAE forex regulation guarantee client funds?",

    answer:
      "No. Financial regulation does not guarantee profits, eliminate trading risk or automatically compensate every investor. Protection depends on the legal entity, regulatory permissions, account classification and applicable rules.",
  },

  {
    question:
      "How can I verify a UAE forex broker license?",

    answer:
      "Search the relevant regulator's official register using the company's legal name or license number. Confirm its regulatory status, authorized activities and contact information, then compare these details with your client agreement.",
  },

  {
    question:
      "Where can I complain about a forex broker in the UAE?",

    answer:
      "Start by submitting a written complaint through the broker's official complaints procedure. If necessary, contact the regulator responsible for the contracting entity according to its jurisdiction and complaint handling rules.",
  },
];

/* =========================================================
   SHARED ARTICLE UI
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
      className="font-bold text-brand-600 underline decoration-brand-200 underline-offset-4 transition hover:text-brand-700"
    >
      {children}
    </Link>
  );
}

function OfficialLink({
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
      className="inline-flex flex-wrap items-center gap-1.5 font-bold text-brand-600 underline underline-offset-4 hover:text-brand-700"
    >
      {children}

      <ExternalLink
        className="h-3.5 w-3.5 shrink-0"
        aria-hidden="true"
      />
    </a>
  );
}

function SectionBox({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`my-6 overflow-hidden rounded-2xl border border-slate-200 bg-white md:rounded-3xl ${className}`}
    >
      {children}
    </div>
  );
}

function VisualHeader({
  title,
  description,
  icon,
}: {
  title: string;
  description?: string;
  icon?: ReactNode;
}) {
  return (
    <div className="border-b border-slate-200 bg-gradient-to-r from-brand-50 via-white to-slate-50 px-4 py-4 md:px-6 md:py-5">
      <div className="flex items-center gap-3">
        {icon && (
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-600 shadow-sm">
            {icon}
          </div>
        )}

        <div className="min-w-0">
          <h3 className="text-base font-black leading-7 text-slate-950 md:text-xl">
            {title}
          </h3>

          {description && (
            <p className="mt-1 text-xs leading-6 text-slate-500 md:text-sm">
              {description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   LEGAL SUMMARY
========================================================= */

function LegalSummary() {
  const items = [
    {
      title: "Personal Trading",
      description:
        "Different from providing brokerage services or managing other people's funds.",
      icon: CheckCircle2,
    },
    {
      title: "Broker Authorization",
      description:
        "Must cover the financial activities provided to the client.",
      icon: ShieldCheck,
    },
    {
      title: "Legal Entity",
      description:
        "Determines the regulatory framework applicable to your trading account.",
      icon: Building2,
    },
  ];

  return (
    <SectionBox>
      <div className="border-b border-emerald-100 bg-emerald-50 px-4 py-4 md:px-6 md:py-5">
        <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wide text-emerald-700">
          <CheckCircle2 className="h-4 w-4 shrink-0" />

          Quick Answer
        </div>

        <h3 className="mt-2 text-lg font-black leading-8 text-slate-950 md:text-2xl">
          Forex trading is permitted within
          the applicable regulatory framework
        </h3>

        <p className="mt-2 text-sm leading-7 text-slate-700">
          The UAE does not have a single
          financial license covering every
          brokerage activity. Traders must
          verify the authorized activities
          and the legal entity providing
          their financial services.
        </p>
      </div>

      <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="min-w-0 p-4 md:p-5"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon className="h-5 w-5" />
                </div>

                <h4 className="min-w-0 text-sm font-black leading-6 text-slate-950 md:text-base">
                  {item.title}
                </h4>
              </div>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </SectionBox>
  );
}

/* =========================================================
   FINANCIAL ACTIVITY TABLE
========================================================= */

function FinancialActivityTable() {
  return (
    <SectionBox>
      <VisualHeader
        title="Understanding Different Financial Activities"
        description="The required regulatory permission depends on the nature of the service."
        icon={<Scale className="h-5 w-5" />}
      />

      {/* Desktop */}

      <div className="hidden md:block">
        <table className="w-full table-fixed text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="w-[22%] px-4 py-4">
                Activity
              </th>

              <th className="w-[38%] px-4 py-4">
                Nature of Service
              </th>

              <th className="w-[40%] px-4 py-4">
                Regulatory Requirements
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {ACTIVITY_TYPES.map((item) => (
              <tr
                key={item.activity}
                className="align-top"
              >
                <td className="px-4 py-4 font-black text-slate-950">
                  {item.activity}
                </td>

                <td className="px-4 py-4 leading-7 text-slate-600">
                  {item.description}
                </td>

                <td className="px-4 py-4">
                  <div className="font-bold leading-7 text-brand-700">
                    {item.requirement}
                  </div>

                  <div className="mt-1 text-xs leading-6 text-slate-500">
                    {item.note}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile */}

      <div className="divide-y divide-slate-200 md:hidden">
        {ACTIVITY_TYPES.map((item) => (
          <div
            key={item.activity}
            className="p-4"
          >
            <h4 className="font-black leading-7 text-slate-950">
              {item.activity}
            </h4>

            <p className="mt-1.5 text-sm leading-7 text-slate-600">
              {item.description}
            </p>

            <div className="mt-3 rounded-xl bg-brand-50 px-3 py-2.5">
              <div className="text-[11px] font-black text-slate-500">
                Regulatory Requirement
              </div>

              <div className="mt-1 text-sm font-bold leading-6 text-brand-700">
                {item.requirement}
              </div>
            </div>

            <p className="mt-2 text-xs leading-6 text-slate-500">
              {item.note}
            </p>
          </div>
        ))}
      </div>
    </SectionBox>
  );
}

/* =========================================================
   REGULATORY TIMELINE
========================================================= */

function RegulatoryTimeline() {
  return (
    <SectionBox>
      <VisualHeader
        title="From SCA to CMA"
        description="The evolution of the UAE federal capital market framework."
        icon={<Landmark className="h-5 w-5" />}
      />

      <div className="p-4 md:p-6">
        <div className="grid items-center gap-3 md:grid-cols-[1fr_60px_1fr]">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center">
            <div className="text-xs font-bold text-slate-500">
              Former Authority
            </div>

            <div className="mt-2 text-4xl font-black text-slate-500">
              SCA
            </div>

            <div className="mt-2 text-sm font-bold leading-7 text-slate-700">
              Securities and Commodities Authority
            </div>
          </div>

          <div className="flex justify-center">
            <ArrowRight className="h-6 w-6 rotate-90 text-brand-500 md:rotate-0" />
          </div>

          <Link
            href={LINKS.cma}
            className="rounded-2xl border border-brand-200 bg-brand-50 p-5 text-center transition hover:border-brand-400"
          >
            <div className="text-xs font-black text-brand-600">
              Current Authority
            </div>

            <div className="mt-2 text-4xl font-black text-brand-700">
              CMA
            </div>

            <div className="mt-2 text-sm font-bold leading-7 text-slate-950">
              Capital Market Authority
            </div>
          </Link>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 p-4">
            <div className="text-sm font-black text-brand-600">
              Federal Decree-Law No. 32 of 2025
            </div>

            <p className="mt-2 text-sm leading-7 text-slate-600">
              Establishes the legal framework
              and responsibilities of the
              Capital Market Authority.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 p-4">
            <div className="text-sm font-black text-brand-600">
              Federal Decree-Law No. 33 of 2025
            </div>

            <p className="mt-2 text-sm leading-7 text-slate-600">
              Addresses capital market regulation
              and the financial activities
              within its scope.
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-xl bg-slate-50 px-4 py-3 text-center text-sm font-bold leading-7 text-slate-600">
          The new legislative framework
          took effect on January 1, 2026.
        </div>
      </div>
    </SectionBox>
  );
}

/* =========================================================
   UAE REGULATOR CARDS
========================================================= */

function RegulatorCards() {
  return (
    <div className="my-6 grid gap-4 lg:grid-cols-3">
      {REGULATORS.map((regulator) => {
        const Icon = regulator.icon;

        return (
          <div
            key={regulator.code}
            className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm"
          >
            <div className="border-b border-brand-100 bg-gradient-to-r from-brand-50 to-white p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="text-2xl font-black tracking-tight text-brand-700">
                  {regulator.code}
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-100 bg-white text-brand-600">
                  <Icon className="h-6 w-6" />
                </div>
              </div>

              <h3 className="mt-3 text-base font-black leading-7 text-slate-950">
                {regulator.name}
              </h3>

              <p className="mt-1 text-[11px] leading-5 text-slate-500">
                {regulator.english}
              </p>
            </div>

            <div className="flex flex-1 flex-col p-4">
              <div className="flex items-center gap-1.5 text-xs font-bold text-brand-600">
                <MapPin className="h-4 w-4 shrink-0" />

                {regulator.location}
              </div>

              <div className="mt-3 rounded-xl bg-slate-50 p-3 text-sm font-bold leading-6 text-slate-700">
                {regulator.jurisdiction}
              </div>

              <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                {regulator.description}
              </p>

              <Link
                href={regulator.href}
                className="mt-4 flex min-h-11 items-center justify-center gap-2 rounded-xl border border-brand-100 bg-white px-3 py-2.5 text-sm font-black text-brand-600 transition hover:bg-brand-50"
              >
                License Details

                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   REGULATOR COMPARISON
========================================================= */

function RegulatorComparison() {
  const comparison = [
    {
      label: "Jurisdiction",
      cma: "Federal",
      dfsa: "DIFC",
      fsra: "ADGM",
    },

    {
      label: "Financial Services",
      cma: "By license",
      dfsa: "By permission",
      fsra: "By permission",
    },

    {
      label: "Public Register",
      cma: "Available",
      dfsa: "Available",
      fsra: "Available",
    },

    {
      label: "Retail Clients",
      cma: "By approval",
      dfsa: "By approval",
      fsra: "By approval",
    },

    {
      label: "Client Protection",
      cma: "By applicable rules",
      dfsa: "By applicable rules",
      fsra: "By applicable rules",
    },
  ];

  return (
    <SectionBox>
      <VisualHeader
        title="UAE Financial Regulator Comparison"
        icon={<Scale className="h-5 w-5" />}
      />

      <div className="hidden md:block">
        <table className="w-full table-fixed text-center text-sm">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className="w-[28%] px-3 py-4 text-left">
                Comparison
              </th>

              <th className="px-3 py-4 text-brand-700">
                CMA
              </th>

              <th className="px-3 py-4 text-brand-700">
                DFSA
              </th>

              <th className="px-3 py-4 text-brand-700">
                FSRA
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {comparison.map((row) => (
              <tr key={row.label}>
                <td className="px-3 py-4 text-left font-bold text-slate-950">
                  {row.label}
                </td>

                <td className="px-3 py-4 leading-6 text-slate-600">
                  {row.cma}
                </td>

                <td className="px-3 py-4 leading-6 text-slate-600">
                  {row.dfsa}
                </td>

                <td className="px-3 py-4 leading-6 text-slate-600">
                  {row.fsra}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Compact mobile comparison */}

      <div className="divide-y divide-slate-200 md:hidden">
        {comparison.map((row) => (
          <div
            key={row.label}
            className="px-3 py-3"
          >
            <div className="mb-2 text-sm font-black text-slate-950">
              {row.label}
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              {[
                ["CMA", row.cma],
                ["DFSA", row.dfsa],
                ["FSRA", row.fsra],
              ].map(([code, value]) => (
                <div
                  key={code}
                  className="min-w-0 rounded-lg bg-slate-50 px-1.5 py-2 text-center"
                >
                  <div className="text-xs font-black text-brand-700">
                    {code}
                  </div>

                  <div className="mt-1 break-words text-[11px] font-bold leading-5 text-slate-600">
                    {value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-6 text-slate-500">
        This comparison summarizes the
        regulators' jurisdictions. It does
        not imply that their licenses,
        financial permissions or client
        protection rules are identical.
      </div>
    </SectionBox>
  );
}

/* =========================================================
   LICENSE CATEGORY CARDS
========================================================= */

function LicenseCategoryCards() {
  return (
    <div className="my-6 grid gap-3 sm:grid-cols-2">
      {LICENSE_TYPES.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="rounded-2xl border border-slate-200 bg-white p-4 md:p-5"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Icon className="h-5 w-5" />
              </div>

              <h3 className="font-black leading-7 text-slate-950">
                {item.title}
              </h3>
            </div>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              {item.description}
            </p>

            <div className="mt-3 inline-flex rounded-lg bg-slate-50 px-3 py-1.5 text-xs font-black text-slate-600">
              {item.permission}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   CATEGORY 5 EXPLANATION
========================================================= */

function CategoryFiveBox() {
  return (
    <SectionBox className="border-amber-200">
      <div className="border-b border-amber-100 bg-amber-50 p-4 md:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-amber-700">
            <Info className="h-6 w-6" />
          </div>

          <div>
            <div className="text-xs font-black text-amber-700">
              Important Regulatory Distinction
            </div>

            <h3 className="mt-1 text-lg font-black leading-7 text-slate-950">
              What Does a Category 5 License Mean?
            </h3>
          </div>
        </div>
      </div>

      <div className="grid gap-4 p-4 md:grid-cols-2 md:p-5">
        <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-4">
          <h4 className="flex items-center gap-2 text-sm font-black text-emerald-800">
            <CheckCircle2 className="h-4 w-4 shrink-0" />

            May Cover, Subject to Approval
          </h4>

          <div className="mt-3 space-y-3">
            {[
              "Financial consultation",
              "Arrangement of financial activities",
              "Introduction to service providers",
              "Financial promotion",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-2 text-sm leading-6 text-slate-700"
              >
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />

                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-4">
          <h4 className="flex items-center gap-2 text-sm font-black text-amber-800">
            <AlertTriangle className="h-4 w-4 shrink-0" />

            Does Not Automatically Authorize
          </h4>

          <div className="mt-3 space-y-3">
            {[
              "Forex trade execution",
              "CFD brokerage services",
              "Custody of trading funds",
              "Investment portfolio management",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-2 text-sm leading-6 text-slate-700"
              >
                <Info className="mt-1 h-4 w-4 shrink-0 text-amber-600" />

                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-amber-100 bg-white px-4 py-3 text-xs leading-6 text-slate-600 md:px-5">
        Always review the specific activities
        authorized in the official register.
        A brokerage group may operate other
        entities holding different financial
        permissions outside the UAE.
      </div>
    </SectionBox>
  );
}

/* =========================================================
   BROKER LOGO
   LARGE MOBILE LOGO
========================================================= */

function BrokerLogo({
  broker,
}: {
  broker: BrokerRow;
}) {
  const displayName =
    broker.name_en ||
    broker.name ||
    broker.slug;

  const logoScale: Record<string, string> = {
    "capital-com": "scale-[1.8]",
    xs: "scale-[1.8]",
    activtrade: "scale-[1.8]",
    multibank: "scale-[2.0]",
  };

  const scaleClass =
    logoScale[broker.slug] || "scale-[1.8]";

  return (
    <div className="flex h-[96px] w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-100 bg-white md:h-[105px]">
      {broker.logo ? (
        <div className="flex h-[82px] w-[240px] max-w-[90%] items-center justify-center md:h-[90px] md:w-[270px]">
          <img
            src={broker.logo}
            alt={`${displayName} broker logo`}
            loading="lazy"
            decoding="async"
            width={270}
            height={90}
            className={`block h-full w-full max-w-none object-contain ${scaleClass}`}
          />
        </div>
      ) : (
        <span className="px-4 text-center text-2xl font-black text-slate-900 md:text-3xl">
          {displayName}
        </span>
      )}
    </div>
  );
}

/* =========================================================
   LICENSE NUMBER FORMAT
========================================================= */

function formatLicenseNumber(
  value: string | null
) {
  if (!value) {
    return "Check official register";
  }

  const normalized = value.trim();

  const unavailable = [
    "غير محدد",
    "غير متاح",
    "غير متاح علنًا",
    "غير متاح علناً",
    "n/a",
    "not available",
    "not specified",
    "not publicly available",
    "-",
  ];

  if (
    unavailable.includes(
      normalized.toLowerCase()
    )
  ) {
    return "Check official register";
  }

  return normalized;
}

/* =========================================================
   UAE BROKER CARD
========================================================= */

function UAEForexBrokerCard({
  item,
}: {
  item: BrokerCardData;
}) {
  const { broker, licenses } = item;

  const editorial =
    BROKER_INFORMATION[broker.slug];

  const rating = Number(broker.rating);

  const hasRating =
    Number.isFinite(rating) &&
    rating > 0;

  const displayName =
    broker.name_en ||
    broker.name ||
    broker.slug;

  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm md:rounded-3xl">
      <div className="border-b border-slate-100 bg-gradient-to-b from-slate-50 to-white p-3.5 md:p-4">
        <Link
          href={`/en/brokers/${broker.slug}`}
          aria-label={`${displayName} broker review`}
        >
          <BrokerLogo broker={broker} />
        </Link>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <Link
            href={LINKS.cma}
            className="inline-flex items-center gap-1.5 rounded-full border border-brand-100 bg-brand-50 px-3 py-1.5 text-xs font-black text-brand-700 hover:border-brand-300"
          >
            <ShieldCheck className="h-3.5 w-3.5" />

            CMA
          </Link>

          {hasRating && (
            <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-100 bg-amber-50 px-3 py-1.5 text-xs font-black text-amber-800">
              <span>★</span>

              <span>
                {rating.toFixed(2)} / 5
              </span>
            </div>
          )}

          <div className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600">
            UAE
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 md:p-5">
        <h3 className="sr-only">
          {editorial?.name || displayName}
        </h3>

        <p className="text-sm leading-7 text-slate-600">
          {editorial?.description ||
            "An international trading company listed in the Broker Alarab broker and regulatory directory."}
        </p>

        <div className="mt-4 space-y-3">
          {licenses.map((license) => (
            <div
              key={license.id}
              className="overflow-hidden rounded-xl border border-slate-200"
            >
              <div className="grid grid-cols-2 divide-x divide-slate-200 bg-slate-50">
                <div className="min-w-0 p-2.5 text-center">
                  <div className="text-[11px] font-bold text-slate-500">
                    Regulator
                  </div>

                  <div className="mt-1 text-sm font-black text-brand-700">
                    CMA
                  </div>
                </div>

                <div className="min-w-0 p-2.5 text-center">
                  <div className="text-[11px] font-bold text-slate-500">
                    License Number
                  </div>

                  <div className="mt-1 break-words text-xs font-black leading-6 text-slate-950">
                    {formatLicenseNumber(
                      license.license_number
                    )}
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-200 px-3 py-3">
                <div className="text-[11px] font-black text-slate-500">
                  Legal Entity
                </div>

                <div className="mt-1 break-words text-xs font-semibold leading-6 text-slate-700">
                  {license.entity_name_en ||
                    license.entity_name_ar ||
                    "Check official register"}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-amber-100 bg-amber-50/70 p-3">
          <div className="flex items-center gap-1.5 text-xs font-black text-amber-800">
            <Info className="h-4 w-4 shrink-0" />

            License Scope
          </div>

          <p className="mt-1.5 text-xs leading-6 text-slate-700">
            {editorial?.scope ||
              "Verify the authorized financial activities before opening an account."}
          </p>
        </div>

        <div className="mt-auto pt-4">
  <div
    className={
      broker.real_account_url
        ? "grid grid-cols-2 gap-2.5"
        : "grid grid-cols-1"
    }
  >
    <Link
      href={`/en/brokers/${broker.slug}`}
      className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-brand-200 bg-white px-3 py-3 text-center text-sm font-black text-brand-600 transition hover:bg-brand-50"
    >
      Read Review
    </Link>

    {broker.real_account_url && (
      <a
        href={broker.real_account_url}
        target="_blank"
        rel="noopener noreferrer sponsored nofollow"
        className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-brand-600 px-3 py-3 text-center text-sm font-black text-white transition hover:bg-brand-700"
      >
        Open Account

        <ExternalLink className="h-4 w-4 shrink-0" />
      </a>
    )}
  </div>
</div>
      </div>
    </article>
  );
}

/* =========================================================
   FOUR BROKER GRID
========================================================= */

function UAEForexBrokers({
  brokers,
}: {
  brokers: BrokerCardData[];
}) {
  if (!brokers.length) {
    return (
      <SectionBox>
        <div className="p-5 text-center">
          <ShieldCheck className="mx-auto h-8 w-8 text-brand-600" />

          <h3 className="mt-3 font-black text-slate-950">
            Brokers Holding UAE Licenses
          </h3>

          <p className="mt-2 text-sm leading-7 text-slate-600">
            Explore the CMA regulatory guide
            to review the companies and
            financial licenses listed in
            our broker directory.
          </p>

          <Link
            href={LINKS.cma}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-black text-white"
          >
            View Licensed Companies

            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </SectionBox>
    );
  }

  return (
    <div className="my-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-black text-slate-950">
          <BadgeCheck className="h-5 w-5 shrink-0 text-brand-600" />

          Brokers Holding UAE Licenses
        </div>

        <div className="rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-black text-brand-700">
          {brokers.length}{" "}
          {brokers.length === 1
            ? "Broker"
            : "Brokers"}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
        {brokers.map((item) => (
          <UAEForexBrokerCard
            key={item.broker.id}
            item={item}
          />
        ))}
      </div>

      <div className="mt-4 rounded-xl bg-slate-50 px-4 py-3 text-xs leading-6 text-slate-500">
        These cards display broker and
        license information available in
        the Broker Alarab database.
        Inclusion does not constitute an
        investment recommendation or confirm
        that every service and trading account
        is covered by the UAE license.
        Broker Alarab may receive compensation
        through certain account-opening links.
      </div>
    </div>
  );
}

/* =========================================================
   UAE BROKER DIRECTORY CTA
========================================================= */

function UAETradingCTA() {
  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-brand-100 bg-gradient-to-r from-brand-50 via-white to-slate-50 md:rounded-3xl">
      <div className="p-4 md:flex md:items-center md:gap-6 md:p-6">
        <div className="mx-auto flex h-[76px] w-[112px] shrink-0 items-center justify-center rounded-2xl border border-slate-100 bg-white p-3 shadow-sm md:mx-0">
          <svg
            viewBox="0 0 120 60"
            role="img"
            aria-label="United Arab Emirates flag"
            className="h-auto w-full overflow-hidden rounded-md"
          >
            <rect
              width="120"
              height="20"
              fill="#00732F"
            />

            <rect
              y="20"
              width="120"
              height="20"
              fill="#FFFFFF"
            />

            <rect
              y="40"
              width="120"
              height="20"
              fill="#000000"
            />

            <rect
              width="30"
              height="60"
              fill="#FF0000"
            />
          </svg>
        </div>

        <div className="mt-4 flex-1 text-center md:mt-0 md:text-left">
          <div className="text-xs font-black text-brand-600">
            Broker Alarab Directory
          </div>

          <h3 className="mt-1 text-lg font-black leading-8 text-slate-950 md:text-xl">
            Compare Forex Brokers in the UAE
          </h3>

          <p className="mt-2 text-sm leading-7 text-slate-600">
            Explore broker reviews, regulatory
            licenses, account types and trading
            conditions before choosing a
            financial service provider.
          </p>

          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <Link
              href={LINKS.uaeBrokers}
              className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-600 px-3 py-3 text-center text-xs font-black text-white md:text-sm"
            >
              UAE Forex Brokers

              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>

            <Link
              href={LINKS.compare}
              className="flex min-h-11 items-center justify-center rounded-xl border border-brand-100 bg-white px-3 py-3 text-center text-xs font-black text-brand-600 md:text-sm"
            >
              Compare Brokers
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   CLIENT PROTECTION GRID
========================================================= */

function ClientProtectionGrid() {
  return (
    <div className="my-6 grid gap-3 sm:grid-cols-2">
      {PROTECTION_ITEMS.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="rounded-2xl border border-slate-200 bg-white p-4"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Icon className="h-5 w-5" />
              </div>

              <h3 className="font-black leading-7 text-slate-950">
                {item.title}
              </h3>
            </div>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              {item.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   VERIFICATION STEPS
========================================================= */

function VerificationSteps() {
  return (
    <SectionBox>
      <VisualHeader
        title="6 Steps to Verify a UAE Forex Broker"
        icon={<Search className="h-5 w-5" />}
      />

      <div className="divide-y divide-slate-100">
        {VERIFICATION_STEPS.map(
          (item, index) => (
            <div
              key={item.title}
              className="flex items-start gap-3 p-4 md:gap-4 md:px-6 md:py-5"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-sm font-black text-brand-700 md:h-11 md:w-11">
                {String(index + 1).padStart(
                  2,
                  "0"
                )}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-black leading-7 text-slate-950">
                  {item.title}
                </h3>

                <p className="mt-1 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
              </div>
            </div>
          )
        )}
      </div>

      <div className="border-t border-slate-200 bg-slate-50 p-4">
        <Link
          href={LINKS.licenseSearch}
          className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-3 text-center text-sm font-black text-white"
        >
          <Search className="h-4 w-4 shrink-0" />

          Verify a Broker License
        </Link>
      </div>
    </SectionBox>
  );
}

/* =========================================================
   TAX COMPARISON
========================================================= */

function TaxComparison() {
  return (
    <SectionBox>
      <VisualHeader
        title="Personal Investment vs. Business Activity"
        icon={<Banknote className="h-5 w-5" />}
      />

      <div className="grid gap-3 p-4 md:grid-cols-2 md:p-5">
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4">
          <div className="flex items-center gap-2 text-sm font-black text-emerald-800">
            <CheckCircle2 className="h-4 w-4 shrink-0" />

            Personal Investment
          </div>

          <p className="mt-3 text-sm leading-7 text-slate-700">
            Qualifying personal investment
            income may be excluded from the
            corporate tax business activities
            of a natural person when the
            applicable conditions are met.
          </p>
        </div>

        <div className="rounded-2xl border border-brand-100 bg-brand-50/60 p-4">
          <div className="flex items-center gap-2 text-sm font-black text-brand-700">
            <Building2 className="h-4 w-4 shrink-0" />

            Business Activity
          </div>

          <p className="mt-3 text-sm leading-7 text-slate-700">
            A natural person conducting
            business or business activities
            in the UAE may become subject to
            corporate tax requirements when
            the applicable legal thresholds
            are exceeded.
          </p>
        </div>
      </div>

      <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-6 text-slate-600">
        Tax treatment depends on the nature
        of the activity and individual
        circumstances, rather than solely
        on the amount of trading profits.
      </div>
    </SectionBox>
  );
}

/* =========================================================
   COMPLAINTS FLOW
========================================================= */

function ComplaintsFlow() {
  const steps = [
    {
      number: "01",
      title: "Keep Documentation",
      description:
        "Client agreements, transaction records, withdrawal requests and correspondence.",
    },
    {
      number: "02",
      title: "Contact the Broker",
      description:
        "Submit a formal complaint and retain the written response and complaint reference.",
    },
    {
      number: "03",
      title: "Contact the Relevant Authority",
      description:
        "Identify the regulator responsible for the contracting entity and financial service.",
    },
  ];

  return (
    <SectionBox>
      <VisualHeader
        title="Initial Broker Complaint Process"
        icon={<Gavel className="h-5 w-5" />}
      />

      <div className="grid grid-cols-1 gap-3 p-3 md:grid-cols-3 md:p-4">
        {steps.map((step) => (
          <div
            key={step.number}
            className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 p-3.5 md:p-4"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-100 bg-brand-50 text-base font-black text-brand-700">
                {step.number}
              </div>

              <h3 className="min-w-0 text-sm font-black leading-6 text-slate-950 md:text-base">
                {step.title}
              </h3>
            </div>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              {step.description}
            </p>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 p-4">
        <div className="mb-3 text-xs font-black text-slate-500">
          Regulatory Authority Guides
        </div>

        <div className="grid grid-cols-3 gap-2">
          {REGULATORS.map((regulator) => (
            <Link
              key={regulator.code}
              href={regulator.href}
              className="flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-brand-100 bg-brand-50 px-2 text-xs font-black text-brand-700 transition hover:border-brand-300 md:text-sm"
            >
              {regulator.code}

              <ChevronRight className="h-3.5 w-3.5 shrink-0" />
            </Link>
          ))}
        </div>
      </div>
    </SectionBox>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

function RelatedArticles() {
  const related = [
    {
      title:
        "How to Open a Forex Account in the UAE",

      description:
        "Account-opening requirements, documents and regulatory considerations.",

      href:
        LINKS.openAccountUAE,

      icon:
        FileText,
    },

    {
      title:
        "Is Forex Trading Legal in Saudi Arabia?",

      description:
        "Explore the regulatory framework for forex trading in Saudi Arabia.",

      href:
        LINKS.saudiLegality,

      icon:
        Scale,
    },

    {
      title:
        "How to Verify a Forex Broker License",

      description:
        "A practical guide to checking licenses and official regulatory registers.",

      href:
        LINKS.verifyLicense,

      icon:
        ShieldCheck,
    },

    {
      title:
        "How to Identify Scam Forex Brokers",

      description:
        "Recognize common warning signs and fraudulent regulatory claims.",

      href:
        LINKS.scamBrokers,

      icon:
        ShieldAlert,
    },
  ];

  return (
    <SectionBox>
      <VisualHeader
        title="Related Trading and Regulation Guides"
        icon={<BookOpen className="h-5 w-5" />}
      />

      <div className="grid gap-3 p-3 sm:grid-cols-2 md:p-4">
        {related.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-start gap-3 rounded-xl border border-slate-200 p-3 transition hover:border-brand-200 hover:bg-brand-50/30"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                <Icon className="h-4 w-4" />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-black leading-7 text-slate-950 group-hover:text-brand-600">
                  {item.title}
                </h3>

                <p className="mt-1 text-xs leading-6 text-slate-500">
                  {item.description}
                </p>
              </div>

              <ChevronRight className="mt-2 h-4 w-4 shrink-0 text-brand-500" />
            </Link>
          );
        })}
      </div>
    </SectionBox>
  );
}

/* =========================================================
   FAQ STRUCTURED DATA
========================================================= */

function FAQStructuredData() {
  const schema = {
    "@context":
      "https://schema.org",

    "@type":
      "FAQPage",

    mainEntity: FAQs.map((faq) => ({
      "@type":
        "Question",

      name:
        faq.question,

      acceptedAnswer: {
        "@type":
          "Answer",

        text:
          faq.answer,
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

export default async function
  UAEForexLegalityPage() {

  const brokers =
    await getUAEBrokers();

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
            The United Arab Emirates has
            become an important international
            financial center, attracting
            global brokerage groups,
            investment institutions and
            financial technology companies.
            Dubai and Abu Dhabi host
            financial firms operating under
            several distinct regulatory
            frameworks.
          </Paragraph>

          <Paragraph>
            For UAE residents, expatriates
            and international investors,
            an important question is:
            {" "}
            <Strong>
              Is forex trading legal in
              the UAE?
            </Strong>
            {" "}
            What licenses must brokers hold,
            and how can traders determine
            whether their accounts are
            covered by local regulation?
          </Paragraph>

          <Paragraph>
            Forex trading can be conducted
            within the applicable legal
            framework, but the regulatory
            status of a broker depends on
            its legal entity, financial
            permissions and the activities
            it is authorized to provide.
          </Paragraph>

          <Paragraph>
            This Broker Alarab guide examines
            the UAE's financial regulatory
            structure, the transition from
            SCA to CMA, different financial
            license categories, regulated
            brokerage entities, investor
            protection and the taxation of
            personal investment income.
          </Paragraph>
        </>
      }
    >

      {/* =====================================================
          SECTION 1
          FOREX LEGALITY
      ===================================================== */}

      <ArticleSection
        id="forex-legality"
        eyebrow="Legal Status"
        title="Is Forex Trading Legal in the UAE?"
      >
        <Paragraph>
          Yes. Forex trading can be conducted
          legally in the United Arab Emirates
          within the applicable regulatory
          framework. The country has
          established financial authorities
          that supervise authorized financial
          institutions and activities within
          their respective jurisdictions.
        </Paragraph>

        <Paragraph>
          However, trading currencies for
          personal investment purposes
          is different from operating a
          brokerage, holding client money,
          managing investments on behalf
          of others or promoting regulated
          financial products.
        </Paragraph>

        <LegalSummary />

        <SubHeading>
          Currency Exchange vs. Forex and CFD Trading
        </SubHeading>

        <Paragraph>
          Exchanging UAE dirhams for US
          dollars through a licensed bank
          or exchange company is not the
          same financial activity as opening
          a leveraged EUR/USD position
          through an online trading platform.
        </Paragraph>

        <Paragraph>
          Retail forex products may involve
          leveraged derivatives or contracts
          for difference rather than the
          physical delivery of currencies.
          The regulatory permissions
          required to offer these products
          depend on their structure and
          the financial services provided.
        </Paragraph>

        <FinancialActivityTable />

        <SubHeading>
          Can Foreign Residents and Expatriates Trade Forex?
        </SubHeading>

        <Paragraph>
          Foreign residents and expatriates
          living in Dubai, Abu Dhabi and
          other emirates may be eligible to
          open forex trading accounts,
          subject to applicable regulations
          and the financial institution's
          onboarding requirements.
        </Paragraph>

        <Paragraph>
          Nationality, residency status,
          identity verification, source
          of funds and country-specific
          service restrictions may affect
          account eligibility.
          Traders should confirm these
          requirements before depositing
          money.
        </Paragraph>

        <Note title="Legal Trading Does Not Guarantee Profitability">
          A financial product may be offered
          within an authorized regulatory
          framework while still carrying
          substantial market risk.
          Leveraged forex and CFD trading
          can result in significant losses.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
          UAE FOREX LAWS
      ===================================================== */}

      <ArticleSection
        id="uae-forex-laws"
        eyebrow="Financial Legislation"
        title="UAE Forex Trading Laws and Regulations"
      >
        <Paragraph>
          The UAE modernized its federal
          capital market regulatory
          framework through Federal
          Decree-Law No. 32 of 2025
          regarding the Capital Market
          Authority and Federal Decree-Law
          No. 33 of 2025 regarding capital
          market regulation.
        </Paragraph>

        <Paragraph>
          These legislative reforms are
          particularly relevant to financial
          institutions, investment service
          providers and brokerage groups
          operating within the scope of
          the federal regulatory framework.
        </Paragraph>

        <RegulatoryTimeline />

        <SubHeading>
          What Is the Difference Between CMA and SCA?
        </SubHeading>

        <Paragraph>
          SCA refers to the Securities
          and Commodities Authority,
          the former federal capital market
          regulator. The Capital Market
          Authority, known as CMA, succeeded
          the SCA under the legislative
          framework effective in 2026.
        </Paragraph>

        <Paragraph>
          As a result, traders may encounter
          both abbreviations when reviewing
          broker websites, regulatory
          disclosures and historical
          financial licenses.
        </Paragraph>

        <Paragraph>
          Our
          {" "}
          <InternalLink href={LINKS.cma}>
            UAE CMA license guide
          </InternalLink>
          {" "}
          explains the current regulatory
          authority and displays companies
          holding relevant UAE licenses
          in the Broker Alarab database.
        </Paragraph>

        <Note title="UAE CMA Is Different from Saudi CMA">
          The UAE Capital Market Authority
          and the Saudi Arabian Capital
          Market Authority use the same
          abbreviation, but they are
          separate financial regulators
          operating under different
          national legal frameworks.
        </Note>

        <Paragraph>
          For current official legislation,
          regulatory publications and
          licensing information, refer to
          the
          {" "}
          <OfficialLink href={OFFICIAL.cma}>
            UAE Capital Market Authority
          </OfficialLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
          UAE FINANCIAL REGULATORS
      ===================================================== */}

      <ArticleSection
        id="uae-regulators"
        eyebrow="Financial Regulation"
        title="Who Regulates Forex Brokers in the UAE?"
      >
        <Paragraph>
          One of the distinguishing features
          of the UAE financial system is
          the presence of multiple regulatory
          jurisdictions.
          The federal capital market
          framework operates alongside
          specialized financial regulatory
          frameworks within the Dubai
          International Financial Centre
          and Abu Dhabi Global Market.
        </Paragraph>

        <Paragraph>
          Understanding these jurisdictions
          is important when comparing forex
          and CFD brokers operating in
          the United Arab Emirates.
        </Paragraph>

        <RegulatorCards />

        <SubHeading>
          CMA vs. DFSA vs. ADGM FSRA
        </SubHeading>

        <RegulatorComparison />

        <Paragraph>
          A financial firm licensed by the
          UAE Capital Market Authority is
          not automatically licensed by
          the Dubai Financial Services
          Authority or the Financial
          Services Regulatory Authority
          in Abu Dhabi Global Market.
        </Paragraph>

        <Paragraph>
          Each regulator operates within
          its own jurisdiction and applies
          requirements according to the
          financial activities authorized.
          An international brokerage group
          may therefore maintain several
          separately regulated legal
          entities.
        </Paragraph>

        <SubHeading>
          What Is the Role of the UAE Central Bank?
        </SubHeading>

        <Paragraph>
          The Central Bank of the United
          Arab Emirates supervises banks,
          exchange businesses and other
          financial institutions and
          activities within its regulatory
          jurisdiction.
        </Paragraph>

        <Paragraph>
          Authorization to provide currency
          exchange or banking services
          should not be confused with
          permission to provide leveraged
          forex trading, financial
          derivatives or investment
          brokerage services.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
          LICENSE CATEGORIES
      ===================================================== */}

      <ArticleSection
        id="license-categories"
        eyebrow="Financial License Categories"
        title="Do All UAE Forex Broker Licenses Provide the Same Permissions?"
      >
        <Paragraph>
          No. Financial authorization
          should be evaluated according
          to the activities that the
          licensed entity is permitted
          to conduct.
          Appearing in an official regulatory
          register does not automatically
          authorize a company to offer
          every financial product or service.
        </Paragraph>

        <Paragraph>
          One company may be authorized
          to execute financial transactions,
          while another may only hold
          permissions covering introduction,
          arrangement, financial consultation
          or promotion.
        </Paragraph>

        <LicenseCategoryCards />

        <SubHeading>
          Brokerage Licenses vs. Introduction and Promotion Licenses
        </SubHeading>

        <Paragraph>
          The financial entity responsible
          for executing a client's trades
          may differ from the entity that
          introduced the client to the
          brokerage group or promoted
          its services locally.
        </Paragraph>

        <Paragraph>
          For example, a global brokerage
          group may operate an authorized
          financial consultation or
          introduction office in Dubai,
          while the client's trading
          agreement identifies a different
          international company as the
          actual trading service provider.
        </Paragraph>

        <CategoryFiveBox />

        <SubHeading>
          Is a UAE Commercial License Sufficient for Forex Brokerage?
        </SubHeading>

        <Paragraph>
          No. Commercial registration
          establishes a business entity,
          but it does not automatically
          authorize regulated financial
          services.
        </Paragraph>

        <Paragraph>
          This distinction is particularly
          important when reviewing companies
          registered in financial centers
          such as the DIFC or ADGM.
          Commercial incorporation and
          financial regulatory authorization
          serve different purposes.
        </Paragraph>

        <Paragraph>
          Investors should therefore review
          the relevant regulatory register
          and determine whether the firm's
          approved activities cover the
          specific service being offered.
        </Paragraph>

        <Note title="Check Authorized Activities, Not Just the Regulator">
          Two companies supervised by the
          same financial authority may hold
          substantially different financial
          permissions. The license category,
          approved activities and contracting
          entity are essential when evaluating
          regulatory coverage.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
          CMA BROKERS
      ===================================================== */}

      <ArticleSection
        id="cma-brokers"
        eyebrow="UAE Licensed Financial Firms"
        title="Forex Brokers Holding CMA Licenses in the UAE"
      >
        <Paragraph>
          Several international forex
          and CFD brokerage groups
          maintain licensed entities
          in the United Arab Emirates.
          Their UAE regulatory permissions
          may cover different financial
          activities and service categories.
        </Paragraph>

        <Paragraph>
          The following companies are
          included in the Broker Alarab
          regulatory database and have
          UAE license records associated
          with CMA or the former SCA
          framework.
          The cards identify their legal
          entities, license numbers where
          available, and important
          considerations regarding the
          scope of their permissions.
        </Paragraph>

        <UAEForexBrokers brokers={brokers} />

        <Paragraph>
          ActivTrades, for example, holds
          a UAE Category 5 license.
          This type of license relates
          to specified activities such
          as financial consultation,
          arrangement, introduction and
          promotion, depending on the
          permissions granted.
        </Paragraph>

        <Paragraph>
          It should not be treated as
          automatically equivalent to a
          financial authorization covering
          forex or CFD execution.
          Traders must identify the
          legal entity responsible for
          their actual trading account.
        </Paragraph>

        <div className="my-5 rounded-2xl border border-brand-100 bg-brand-50 p-4 md:p-5">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-brand-600" />

            <div className="min-w-0">
              <h3 className="font-black leading-7 text-slate-950">
                Explore the Complete CMA License Directory
              </h3>

              <p className="mt-2 text-sm leading-7 text-slate-600">
                Review licensed legal
                entities, license numbers
                and available official
                verification links through
                our UAE Capital Market
                Authority regulatory guide.
              </p>

              <Link
                href={LINKS.cma}
                className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-black text-brand-600 shadow-sm"
              >
                CMA License Guide

                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <UAETradingCTA />
      </ArticleSection>

      {/* =====================================================
          SECTION 6
          INTERNATIONAL BROKERS
      ===================================================== */}

      <ArticleSection
        id="international-brokers"
        eyebrow="International Financial Services"
        title="Can UAE Residents Trade with International Forex Brokers?"
      >
        <Paragraph>
          International forex brokers
          commonly operate through
          multiple legal entities.
          A brokerage group may hold
          financial licenses in the
          United Kingdom, Australia,
          Cyprus, Mauritius or other
          jurisdictions.
        </Paragraph>

        <Paragraph>
          However, a financial license
          issued outside the UAE does
          not automatically authorize
          the company to provide every
          regulated service within
          the United Arab Emirates.
        </Paragraph>

        <Paragraph>
          UAE residents should determine
          whether the relevant company
          is eligible to provide the
          financial service to them
          and identify the regulator
          that will supervise their
          individual account.
        </Paragraph>

        <SectionBox>
          <VisualHeader
            title="How Brokerage Groups Use Different Legal Entities"
            icon={<Globe2 className="h-5 w-5" />}
          />

          <div className="p-4 md:p-6">
            <div className="mx-auto max-w-sm rounded-xl border border-brand-100 bg-brand-50 p-4 text-center">
              <div className="text-sm font-black text-brand-700">
                International Brokerage Group
              </div>

              <p className="mt-1 text-xs text-slate-500">
                One Global Brand
              </p>
            </div>

            <div className="mx-auto h-6 w-px bg-slate-300" />

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
                <Landmark className="mx-auto h-6 w-6 text-brand-600" />

                <h3 className="mt-2 text-sm font-black leading-6 text-slate-950">
                  UAE Entity
                </h3>

                <p className="mt-2 text-xs leading-6 text-slate-600">
                  May provide authorized
                  local introduction or
                  promotion services.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
                <Globe2 className="mx-auto h-6 w-6 text-brand-600" />

                <h3 className="mt-2 text-sm font-black leading-6 text-slate-950">
                  International Entity
                </h3>

                <p className="mt-2 text-xs leading-6 text-slate-600">
                  May be responsible for
                  the trading account
                  and trade execution.
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-amber-50 p-3 text-center text-xs font-bold leading-6 text-amber-900">
              Your regulatory coverage
              depends on the contracting
              entity and the financial
              services it provides.
            </div>
          </div>
        </SectionBox>

        <SubHeading>
          International Traders Relocating to Dubai
        </SubHeading>

        <Paragraph>
          Investors relocating to the UAE
          from the United Kingdom,
          European Union, India, Singapore,
          Malaysia or other countries
          should not assume that their
          existing trading account will
          automatically move under UAE
          financial regulation.
        </Paragraph>

        <Paragraph>
          A broker may require clients
          to update their residency
          information, complete additional
          identity checks or transfer
          their accounts to another
          eligible legal entity.
        </Paragraph>

        <Paragraph>
          These changes may affect
          available trading products,
          leverage, client protection,
          complaint procedures and
          account terms.
        </Paragraph>

        <Paragraph>
          Our guide on
          {" "}
          <InternalLink href={LINKS.openAccountUAE}>
            how to open a forex trading account in the UAE
          </InternalLink>
          {" "}
          provides additional information
          about account registration
          and regulatory considerations.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
          CLIENT PROTECTION
      ===================================================== */}

      <ArticleSection
        id="client-protection"
        eyebrow="Investor Protection"
        title="How Are Forex Traders Protected in the UAE?"
      >
        <Paragraph>
          Financial regulation establishes
          requirements relating to the
          operation of authorized financial
          institutions, including applicable
          governance, compliance, disclosure
          and client protection obligations.
        </Paragraph>

        <Paragraph>
          However, protection is not
          identical across every regulator,
          financial activity, account type
          or brokerage entity.
          Traders should review the rules
          applicable to their individual
          accounts rather than relying
          solely on the broker's brand
          or regulatory logos.
        </Paragraph>

        <ClientProtectionGrid />

        <SubHeading>
          Are Forex Trading Funds Guaranteed in the UAE?
        </SubHeading>

        <Paragraph>
          Traders should not assume that
          a universal investor compensation
          scheme guarantees every forex
          trading account in the UAE.
        </Paragraph>

        <Paragraph>
          Available protections and
          potential claims against a
          financial institution depend
          on the relevant legal entity,
          applicable regulatory rules,
          financial permissions and
          arrangements for holding
          client money.
        </Paragraph>

        <Paragraph>
          Investor compensation related
          to certain institutional failures
          is also different from
          compensation for normal trading
          losses.
          Financial regulation does not
          guarantee the profitability of
          forex or CFD trading.
        </Paragraph>

        <Note title="Understand Leverage Before Opening an Account">
          Leverage can amplify both gains
          and losses.
          Review margin requirements,
          liquidation procedures and
          any applicable negative balance
          protection before trading
          leveraged financial products.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
          VERIFY BROKER
      ===================================================== */}

      <ArticleSection
        id="verify-broker"
        eyebrow="Regulatory Verification"
        title="How to Verify a Forex Broker License in the UAE"
      >
        <Paragraph>
          Verifying a financial license
          is an essential step before
          depositing money with a forex
          broker.
          Unauthorized firms may imitate
          established brokerage brands
          or display license numbers
          belonging to unrelated companies.
        </Paragraph>

        <VerificationSteps />

        <SubHeading>
          Common Warning Signs of Unauthorized Brokers
        </SubHeading>

        <div className="my-5 rounded-2xl border border-amber-200 bg-amber-50/60 p-4 md:p-5">
          <div className="space-y-3">
            {[
              "Claiming UAE regulation without identifying the regulator or legal entity.",
              "Using the name or license number of an authorized firm with different website and contact details.",
              "Presenting a commercial registration as a financial brokerage license.",
              "Failing to disclose the company responsible for trade execution and client funds.",
              "Promising guaranteed profits or fixed returns from forex trading.",
              "Requesting payments to personal bank accounts that do not match the company's official payment details.",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 text-sm leading-7 text-slate-700"
              >
                <AlertTriangle className="mt-1 h-4 w-4 shrink-0 text-amber-600" />

                {item}
              </div>
            ))}
          </div>
        </div>

        <Paragraph>
          A broker's website should
          clearly identify the legal
          entity providing the financial
          service, its regulatory
          authorization and the terms
          governing the client's account.
        </Paragraph>

        <Paragraph>
          For additional guidance, read
          our
          {" "}
          <InternalLink href={LINKS.verifyLicense}>
            guide to verifying forex broker licenses
          </InternalLink>
          {" "}
          and our article explaining
          {" "}
          <InternalLink href={LINKS.scamBrokers}>
            how to identify scam forex brokers
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
          UAE FOREX TAX
      ===================================================== */}

      <ArticleSection
        id="forex-tax"
        eyebrow="Taxation and Personal Investment"
        title="Is Forex Trading Taxable in Dubai and the UAE?"
      >
        <Paragraph>
          The tax treatment of forex
          trading is an important
          consideration for UAE residents,
          expatriates and international
          investors planning to relocate
          to Dubai or Abu Dhabi.
        </Paragraph>

        <Paragraph>
          Under the UAE corporate tax
          framework applicable to natural
          persons, qualifying personal
          investment income is excluded
          from activities treated as
          business or business activities.
        </Paragraph>

        <Paragraph>
          However, the distinction
          between personal investment
          and a business activity depends
          on the facts and circumstances
          of the individual's activities.
        </Paragraph>

        <TaxComparison />

        <SubHeading>
          Understanding the AED 1 Million Business Turnover Threshold
        </SubHeading>

        <Paragraph>
          A natural person conducting
          business or business activities
          in the UAE may fall within the
          corporate tax framework when
          total turnover from those
          activities exceeds AED 1 million
          during a Gregorian calendar
          year, subject to the applicable
          rules and exclusions.
        </Paragraph>

        <div className="my-6 overflow-hidden rounded-2xl border border-brand-100 bg-white">
          <div className="border-b border-brand-100 bg-brand-50 px-4 py-5 text-center md:p-6">
            <div className="text-xs font-black uppercase tracking-wide text-brand-700">
              Business Turnover Threshold
            </div>

            <div className="mt-2 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">
              AED 1,000,000
            </div>

            <p className="mt-2 text-sm leading-7 text-slate-600">
              Applicable business turnover,
              not a universal forex profit
              taxation threshold.
            </p>
          </div>

          <div className="p-4 md:p-5">
            <p className="text-sm leading-7 text-slate-600">
              The threshold should not be
              interpreted as a rule that
              automatically imposes tax
              on all personal forex profits
              once they exceed AED 1 million.
              Qualifying personal investment
              income and taxable business
              income must be distinguished.
            </p>
          </div>
        </div>

        <SubHeading>
          Tax Considerations for Expatriate Traders
        </SubHeading>

        <Paragraph>
          Living in the UAE does not
          necessarily eliminate tax
          obligations in other countries.
          Individuals may remain subject
          to tax requirements elsewhere
          depending on their tax residency,
          citizenship where relevant,
          business structure and other
          legal circumstances.
        </Paragraph>

        <Paragraph>
          International traders should
          therefore evaluate their
          personal tax position rather
          than assume that relocating
          to Dubai automatically makes
          every form of trading income
          tax-free.
        </Paragraph>

        <Paragraph>
          Further information about the
          corporate taxation of natural
          persons is available through the
          {" "}
          <OfficialLink href={OFFICIAL.tax}>
            UAE Federal Tax Authority
          </OfficialLink>
          .
        </Paragraph>

        <Note title="Tax Information Disclaimer">
          This guide provides general
          information rather than
          personalized tax advice.
          Traders with business activities,
          cross-border income or complex
          residency arrangements should
          consult a qualified tax professional.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
          COMPLAINTS
      ===================================================== */}

      <ArticleSection
        id="complaints"
        eyebrow="Trader Rights and Complaints"
        title="How to File a Complaint Against a Forex Broker in the UAE"
      >
        <Paragraph>
          If a trader experiences problems
          involving withdrawals, transaction
          execution, account administration
          or the handling of client funds,
          the first step is to identify
          the financial entity responsible
          for the account.
        </Paragraph>

        <ComplaintsFlow />

        <Paragraph>
          Depending on the contracting
          company and financial services
          provided, the relevant regulatory
          authority may be the CMA,
          DFSA or ADGM FSRA.
        </Paragraph>

        <Paragraph>
          If the trading account is held
          by an international entity
          outside the UAE, different
          complaint handling procedures,
          regulatory authorities and
          dispute resolution mechanisms
          may apply.
        </Paragraph>

        <Paragraph>
          Financial regulators may also
          distinguish between regulatory
          complaints, contractual disputes
          and claims requiring separate
          legal proceedings.
          Traders should review the
          appropriate process before
          submitting a complaint.
        </Paragraph>

        <Paragraph>
          Where fraud or impersonation
          is suspected, preserve
          transaction records and
          correspondence, report the
          incident to the appropriate
          authorities and avoid paying
          additional fees to individuals
          claiming they can recover
          lost funds.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
          CONCLUSION
      ===================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="Final Overview"
        title="Conclusion: Is Forex Trading Legal in the UAE?"
      >
        <Paragraph>
          Forex trading can be conducted
          within the legal and regulatory
          framework of the United Arab
          Emirates.
          The country has developed
          several financial regulatory
          jurisdictions, including the
          federal CMA framework, the
          DFSA within Dubai International
          Financial Centre and the FSRA
          within Abu Dhabi Global Market.
        </Paragraph>

        <Paragraph>
          The presence of a UAE financial
          license can provide useful
          information about a company's
          regulatory status, but the
          license category and authorized
          activities must be reviewed
          independently.
        </Paragraph>

        <Paragraph>
          In particular, licenses
          covering introduction,
          arrangement, promotion or
          consultation should not be
          confused with financial
          permissions authorizing
          brokerage and trade execution.
        </Paragraph>

        <div className="my-6 rounded-2xl border border-brand-100 bg-gradient-to-r from-brand-50 to-white p-4 md:p-6">
          <h3 className="flex items-center gap-2 font-black leading-7 text-slate-950">
            <ClipboardCheck className="h-5 w-5 shrink-0 text-brand-600" />

            Before Opening a Forex Account in the UAE
          </h3>

          <div className="mt-4 space-y-3">
            {[
              "Identify the financial regulator responsible for the broker.",
              "Verify the license category and authorized financial activities.",
              "Match the legal entity with the client agreement.",
              "Review client fund protection, withdrawal conditions and leverage.",
              "Compare trading costs and understand the financial risks.",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 text-sm leading-7 text-slate-700"
              >
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-brand-600" />

                {item}
              </div>
            ))}
          </div>
        </div>

        <Paragraph>
          Broker Alarab provides financial
          regulator guides, broker reviews,
          license verification resources
          and comparison tools to help
          traders understand regulatory
          differences and account
          conditions before making
          financial decisions.
        </Paragraph>

        <RelatedArticles />
      </ArticleSection>

      {/* =====================================================
          SECTION 12
          FAQ
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="FAQs About Forex Trading Legality in the UAE"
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
          SECTION 13
          OFFICIAL SOURCES
      ===================================================== */}

      <ArticleSection
        id="official-sources"
        eyebrow="Regulatory References"
        title="Official Sources"
      >
        <Paragraph>
          This guide draws on the
          UAE capital market regulatory
          framework, official taxation
          guidance and the broker
          licensing information available
          within the Broker Alarab
          database.
        </Paragraph>

        <div className="my-5 space-y-3">
          {sources.map((source, index) => (
            <a
              key={source.url}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-brand-200 hover:bg-brand-50/30"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-sm font-black text-brand-600">
                {String(index + 1).padStart(
                  2,
                  "0"
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="text-sm font-black leading-7 text-slate-950 group-hover:text-brand-600">
                  {source.title}
                </div>

                <div className="text-xs text-slate-500">
                  Official Government Source
                </div>
              </div>

              <ExternalLink className="h-4 w-4 shrink-0 text-brand-600" />
            </a>
          ))}
        </div>

        <div className="my-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <h3 className="flex items-center gap-2 text-sm font-black text-slate-950">
            <Info className="h-4 w-4 shrink-0 text-slate-500" />

            Disclaimer
          </h3>

          <p className="mt-2 text-xs leading-7 text-slate-600">
            This article is provided for
            educational and informational
            purposes only and does not
            constitute legal, tax or
            investment advice.
            Regulations, financial licenses
            and authorized activities may
            change.
            Readers should consult official
            regulatory sources and qualified
            professionals where appropriate.
            Forex and CFD trading involves
            substantial financial risk
            and may result in the loss
            of invested capital.
          </p>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}