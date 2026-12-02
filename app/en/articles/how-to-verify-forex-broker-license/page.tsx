import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ShieldCheck,
  ShieldAlert,
  Search,
  Landmark,
  Globe2,
  FileCheck2,
  Fingerprint,
  Building2,
  AlertTriangle,
  ArrowRight,
  ExternalLink,
  Scale,
  ClipboardCheck,
  Link2,
  CalendarDays,
  BookOpen,
  CircleHelp,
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
   ENGLISH ARTICLE — VERIFY FOREX BROKER LICENCE
========================================================= */

const SLUG = "how-to-verify-forex-broker-license";

const HERO_IMAGE =
  "/articles/how-to-verify-forex-broker-license.webp";

const CATEGORY = "Trading Guides";

const CATEGORY_HREF = "/en/learn-trading";

const ARTICLE = {
  title:
    "How to Verify a Forex Broker's Licence",

  seoTitle:
    "How to Check and Verify a Forex Broker's Licence",

  titleMain:
    "How to Verify a",

  titleHighlight:
    "Forex Broker's Licence",

  description:
    "Learn how to verify a forex broker's licence using official regulatory registers, licence numbers and legal entities, with practical CySEC and FSA examples and guidance on identifying cloned and fraudulent brokers.",

  subcategory:
    "Trading Guides",

  articleType:
    "Broker Licence Verification Guide",

  breadcrumb:
    "How to Verify a Forex Broker's Licence",

  author:
    "Broker Alarab Editorial Team",

  published:
    "2026-12-01",

  modified:
    "2026-12-01",

  heroAlt:
    "Verifying a forex broker licence through official financial regulatory registers, licence numbers and legal entity information",

  heroCaption:
    "A practical guide to checking forex broker regulation and financial authorisation before opening a trading account.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  licenses:
    "/en/licenses",

  licenseSearch:
    "/en/licenses#license-search",

  brokers:
    "/en/brokers",

  bestBrokers:
    "/en/best-brokers",

  compare:
    "/en/compare",

  compareAccounts:
    "/en/compare-accounts",

  chooseBroker:
    "/en/articles/how-to-choose-forex-broker",

  scamBrokers:
    "/en/articles/how-to-detect-scam-brokers",

  contact:
    "/en/contact",
};

/* =========================================================
   OFFICIAL SOURCES — MAXIMUM FIVE
========================================================= */

const sources = [
  {
    title:
      "Financial Conduct Authority — Checking Financial Authorisation",

    url:
      "https://www.fca.org.uk/consumers/how-check-firm-individual-authorised",
  },
  {
    title:
      "Cyprus Securities and Exchange Commission — Investment Firms",

    url:
      "https://www.cysec.gov.cy/en-GB/entities/investment-firms/cypriot/",
  },
  {
    title:
      "Financial Services Authority Seychelles — Regulated Entities",

    url:
      "https://fsaseychelles.sc/regulated-entities/capital-markets",
  },
  {
    title:
      "Australian Securities and Investments Commission — Professional Registers",

    url:
      "https://www.asic.gov.au/online-services/search-asic-s-registers/professional-registers/",
  },
  {
    title:
      "Financial Conduct Authority — Clone Firms and Individuals",

    url:
      "https://www.fca.org.uk/consumers/clone-firms-individuals",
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
    "Forex Broker Regulation",
    "Broker Licence Verification",
    "Regulated Forex Brokers",
    "Financial Regulators",
    "Investor Protection",
    "Forex Trading Scams",
  ],

  keywords: [
    "how to verify a forex broker licence",
    "how to check forex broker regulation",
    "forex broker license verification",
    "check forex broker license number",
    "how to check if a forex broker is regulated",
    "forex broker regulatory register",
    "forex broker licence check",
    "verify regulated forex brokers",
    "CySEC broker licence verification",
    "FSA Seychelles broker verification",
    "FCA broker licence check",
    "ASIC regulated broker verification",
    "how to identify fake forex broker licences",
    "forex broker legal entity verification",
    "check financial services licence",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Financial Regulation",
    },
    {
      "@type": "Thing",
      name: "Forex Broker Licence Verification",
    },
    {
      "@type": "Thing",
      name: "Investor Protection",
    },
    {
      "@type": "Thing",
      name: "Financial Services Registers",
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
    id: "quick-answer",
    label: "Verify a Broker in 5 Steps",
  },
  {
    id: "broker-alarab-search",
    label: "Forex Broker Licence Search",
  },
  {
    id: "financial-regulators",
    label: "Major Financial Regulators",
  },
  {
    id: "cysec-verification",
    label: "How to Verify a CySEC Licence",
  },
  {
    id: "license-details",
    label: "Understanding Licence Information",
  },
  {
    id: "legal-entity",
    label: "Broker Brands and Legal Entities",
  },
  {
    id: "fsa-verification",
    label: "How to Verify an FSA Licence",
  },
  {
    id: "missing-broker",
    label: "What If the Broker Is Not Listed?",
  },
  {
    id: "fake-licenses",
    label: "Identifying Fake and Cloned Licences",
  },
  {
    id: "investor-protection",
    label: "Regulation and Investor Protection",
  },
  {
    id: "checklist",
    label: "Broker Verification Checklist",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
  {
    id: "conclusion",
    label: "Broker Alarab's Conclusion",
  },
  {
    id: "sources",
    label: "Official Sources",
  },
];

/* =========================================================
   SUPABASE TYPES
========================================================= */

type License = {
  id: number;

  broker_id: number;

  regulator_code: string;

  regulator_name_ar: string;

  regulator_name_en?: string | null;

  country_ar: string;

  country_en?: string | null;

  country_code: string;

  license_number: string | null;

  entity_name_ar?: string | null;

  entity_name_en?: string | null;

  status_code: string;

  verification_url_ar?: string | null;

  verification_url_en?: string | null;

  last_verified?: string | null;

  is_active: boolean;
};

type Broker = {
  id: number;

  name: string;

  name_en?: string | null;

  slug: string | null;

  logo: string | null;

  rating?: number | null;

  real_account_url?: string | null;
};

type Regulator = {
  id: number;

  slug: string;

  code: string;

  short_name: string;

  name_ar: string;

  name_en: string;

  country_ar: string | null;

  country_en: string | null;

  country_code: string | null;

  website_url: string | null;

  register_url: string | null;

  is_active: boolean;
};

type BrokerLicenseGroup = {
  broker: Broker;

  licenses: License[];
};

type ArticleData = {
  regulators: Regulator[];

  licenses: License[];

  brokers: Broker[];
};

/* =========================================================
   LOAD EXISTING SUPABASE DATA
========================================================= */

async function getArticleData(): Promise<ArticleData> {

  try {

    const supabase = await createClient();

    const [
      licensesResult,
      brokersResult,
      regulatorsResult,
    ] = await Promise.all([

      supabase
        .from("broker_licenses")
        .select("*")
        .eq("is_active", true)
        .order("broker_id", {
          ascending: true,
        }),

      supabase
        .from("brokers")
        .select(
          "id,name,name_en,slug,logo,rating,real_account_url"
        )
        .eq("publication_status", "published"),

      supabase
        .from("regulators")
        .select(
          "id,slug,code,short_name,name_ar,name_en,country_ar,country_en,country_code,website_url,register_url,is_active"
        )
        .eq("is_active", true)
        .order("sort_order", {
          ascending: true,
        }),

    ]);

    if (licensesResult.error) {

      console.error(
        "[English Licence Article] Licences:",
        licensesResult.error.message
      );

    }

    if (brokersResult.error) {

      console.error(
        "[English Licence Article] Brokers:",
        brokersResult.error.message
      );

    }

    if (regulatorsResult.error) {

      console.error(
        "[English Licence Article] Regulators:",
        regulatorsResult.error.message
      );

    }

    const brokers =
      (brokersResult.data || []) as Broker[];

    const brokerIds = new Set(
      brokers.map((broker) => broker.id)
    );

    const licenses =
      ((licensesResult.data || []) as License[])
        .filter((license) =>
          brokerIds.has(license.broker_id)
        );

    const regulators =
      (regulatorsResult.data || []) as Regulator[];

    return {
      regulators,
      licenses,
      brokers,
    };

  } catch (error) {

    console.error(
      "[English Licence Article] Request failed:",
      error
    );

    return {
      regulators: [],
      licenses: [],
      brokers: [],
    };

  }
}

/* =========================================================
   FULL REVIEW BROKERS
========================================================= */

async function getFullReviewBrokerIds(
  brokerIds: number[]
): Promise<Set<number>> {

  if (!brokerIds.length) {
    return new Set<number>();
  }

  try {

    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select("id")
      .in("id", brokerIds)
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {

      console.error(
        "[English Licence Article] Full reviews:",
        error.message
      );

      return new Set<number>();

    }

    return new Set(
      (data || []).map((broker) =>
        Number(broker.id)
      )
    );

  } catch (error) {

    console.error(error);

    return new Set<number>();

  }
}

/* =========================================================
   DATA HELPERS
========================================================= */

function cleanText(value?: string | null) {

  return (value || "")
    .trim()
    .toLowerCase();

}

function isActiveLicence(license: License) {

  return (
    license.is_active === true &&
    cleanText(license.status_code) === "active"
  );

}

function safeExternalUrl(value?: string | null) {

  if (!value) return null;

  try {

    const url = new URL(value);

    return (
      url.protocol === "https:" ||
      url.protocol === "http:"
    )
      ? url.toString()
      : null;

  } catch {

    return null;

  }
}

function formatVerifiedDate(value?: string | null) {

  if (!value) {
    return "Not specified";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Not specified";
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);

}

function getBrokerName(broker: Broker) {

  return (
    broker.name_en ||
    broker.name ||
    broker.slug ||
    "Forex Broker"
  );

}

function getLegalEntity(license: License) {

  return (
    license.entity_name_en ||
    license.entity_name_ar ||
    "Consult the official register"
  );

}

function getCountryName(
  countryEn?: string | null,
  countryCode?: string | null
) {

  if (countryEn?.trim()) {
    return countryEn.trim();
  }

  const code =
    countryCode?.trim().toUpperCase();

  if (code && /^[A-Z]{2}$/.test(code)) {

    try {

      return (
        new Intl.DisplayNames(
          ["en"],
          { type: "region" }
        ).of(code) || code
      );

    } catch {

      return code;

    }

  }

  return "Not specified";

}

function getRegulator(
  regulators: Regulator[],
  code: string
) {

  return regulators.find(
    (regulator) =>
      cleanText(regulator.code) ===
      cleanText(code)
  );

}

function getRegulatedBrokers({
  licenses,
  brokers,
  regulatorCode,
  eligibleIds,
  excludedIds = new Set<number>(),
}: {
  licenses: License[];

  brokers: Broker[];

  regulatorCode: string;

  eligibleIds: Set<number>;

  excludedIds?: Set<number>;
}): BrokerLicenseGroup[] {

  const filteredLicenses = licenses.filter(
    (license) =>
      cleanText(license.regulator_code) ===
        cleanText(regulatorCode) &&
      isActiveLicence(license) &&
      Boolean(license.license_number?.trim()) &&
      eligibleIds.has(license.broker_id) &&
      !excludedIds.has(license.broker_id)
  );

  const brokerMap = new Map(
    brokers.map((broker) => [
      broker.id,
      broker,
    ])
  );

  const groups = new Map<
    number,
    BrokerLicenseGroup
  >();

  filteredLicenses.forEach((license) => {

    const broker =
      brokerMap.get(license.broker_id);

    if (!broker || !broker.slug) {
      return;
    }

    const existing =
      groups.get(broker.id);

    if (existing) {

      existing.licenses.push(license);

      return;

    }

    groups.set(broker.id, {
      broker,
      licenses: [license],
    });

  });

  return Array.from(groups.values())
    .map((group) => ({
      ...group,

      licenses: group.licenses.sort(
        (a, b) => {

          const dateA = a.last_verified
            ? new Date(a.last_verified).getTime()
            : 0;

          const dateB = b.last_verified
            ? new Date(b.last_verified).getTime()
            : 0;

          return (
            (Number.isFinite(dateB) ? dateB : 0) -
            (Number.isFinite(dateA) ? dateA : 0)
          );

        }
      ),
    }))
    .sort((a, b) => {

      const ratingA =
        Number(a.broker.rating ?? 0);

      const ratingB =
        Number(b.broker.rating ?? 0);

      return (
        ratingB - ratingA ||
        a.broker.id - b.broker.id
      );

    })
    .slice(0, 3);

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
   CENTERED RESPONSIVE DATA TABLE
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

      <div className="w-full overflow-hidden rounded-[14px] border border-slate-200 bg-white">

        <table
          dir="ltr"
          className="!m-0 !w-full !min-w-0 table-fixed border-collapse !text-center text-[11px] sm:text-[13px]"
        >

          <thead>

            <tr className="border-b border-slate-200 bg-[#edf4fc]">

              {headers.map((header, index) => (

                <th
                  key={index}
                  scope="col"
                  className="break-words px-2 py-3 !text-center align-middle font-black leading-6 text-[#173c68] sm:px-4 sm:py-3.5"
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
                    className={`break-words px-2 py-3 !text-center align-middle leading-6 sm:px-4 sm:py-3.5 sm:leading-7 ${
                      cellIndex === 0
                        ? "font-bold text-[#102747]"
                        : "font-medium text-slate-600"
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

        <figcaption className="mt-2 !text-center text-[10px] leading-6 text-slate-500 sm:text-[12px]">

          {caption}

        </figcaption>

      )}

    </figure>

  );
}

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
   FIVE LICENCE VERIFICATION STEPS
========================================================= */

const verificationSteps = [
  {
    title:
      "Identify the Legal Entity",

    description:
      "Find the exact company name in the client agreement rather than relying solely on the broker's trading brand.",

    icon: Building2,
  },
  {
    title:
      "Find the Regulator and Licence Number",

    description:
      "Identify the financial regulator and licence number disclosed in the broker's legal documentation.",

    icon: Fingerprint,
  },
  {
    title:
      "Search the Official Register",

    description:
      "Use the regulator's official website to locate the company and verify its financial authorisation.",

    icon: Search,
  },
  {
    title:
      "Check Status and Permissions",

    description:
      "Confirm the licence status, permitted financial activities and eligibility to provide services to you.",

    icon: ClipboardCheck,
  },
  {
    title:
      "Match Website and Contact Details",

    description:
      "Compare the broker's website domain and contact information with the available official records.",

    icon: ShieldCheck,
  },
];

function VerificationSteps() {

  return (

    <div className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] p-4 sm:p-5">

        <ShieldCheck
          size={30}
          className="shrink-0 text-[#86c1ff]"
        />

        <div>

          <h3 className="!m-0 text-[17px] font-black !text-white sm:text-[22px]">

            Five Steps to Verify a Forex Broker

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 !text-slate-300 sm:text-[12px]">

            Complete these checks before submitting documents or depositing funds.

          </p>

        </div>

      </div>

      <div className="space-y-2.5 bg-[#f5f8fc] p-3 sm:p-5">

        {verificationSteps.map((step, index) => {

          const Icon = step.icon;

          return (

            <div
              key={step.title}
              className="flex min-w-0 items-start gap-3 rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
            >

              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] text-[#176ac8]">

                <Icon size={22} />

              </span>

              <div className="min-w-0 flex-1">

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">

                  <span className="text-[10px] font-black text-[#176ac8]">

                    Step {String(index + 1).padStart(2, "0")}

                  </span>

                  <h3 className="!m-0 text-[14px] font-black leading-7 text-[#102747] sm:text-[16px]">

                    {step.title}

                  </h3>

                </div>

                <p className="!mb-0 mt-2 text-[11px] leading-6 text-slate-600 sm:text-[13px]">

                  {step.description}

                </p>

              </div>

            </div>

          );
        })}

      </div>

    </div>

  );
}

/* =========================================================
   LICENCE SEARCH PROMOTION
   Dynamic database statistics
========================================================= */

function LicenceSearchCard({
  licenses,
  regulators,
}: {
  licenses: License[];

  regulators: Regulator[];
}) {

  const brokerCount = new Set(
    licenses.map((license) =>
      license.broker_id
    )
  ).size;

  const hasStats =
    licenses.length > 0 &&
    regulators.length > 0;

  return (

    <aside className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="bg-[#102747] p-5 text-center sm:p-6">

        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-300/20 bg-white/10 text-[#86c1ff]">

          <Search size={30} />

        </div>

        <h3 className="!mb-0 mt-3 text-[19px] font-black !text-white sm:text-[25px]">

          Verify a Forex Broker's Licence

        </h3>

        <p className="!mb-0 mt-2 text-[11px] leading-6 !text-slate-300 sm:text-[13px]">

          Broker Alarab's Forex Broker Licence Search Engine

        </p>

      </div>

      <div className="bg-[#f5f8fc] p-3 sm:p-5">

        {hasStats && (

          <div className="mb-3 grid grid-cols-3 gap-2 sm:mb-5 sm:gap-3">

            {[
              {
                label: "Forex Brokers",

                value: brokerCount,
              },
              {
                label: "Listed Licences",

                value: licenses.length,
              },
              {
                label: "Regulators",

                value: regulators.length,
              },
            ].map((item) => (

              <div
                key={item.label}
                className="rounded-xl border border-[#dce6ef] bg-white px-2 py-3 text-center sm:py-4"
              >

                <div className="text-[24px] font-black leading-none text-[#176ac8] sm:text-[34px]">

                  {item.value}

                </div>

                <div className="mt-2 text-[10px] font-bold leading-6 text-slate-500 sm:text-[12px]">

                  {item.label}

                </div>

              </div>

            ))}

          </div>

        )}

        <div className="grid grid-cols-2 gap-2 sm:gap-3">

          {[
            {
              title:
                "Search by Broker Name",

              icon: Search,
            },
            {
              title:
                "Search by Licence Number",

              icon: Fingerprint,
            },
            {
              title:
                "Search by Regulator",

              icon: Landmark,
            },
            {
              title:
                "Search by Country",

              icon: Globe2,
            },
          ].map((item) => {

            const Icon = item.icon;

            return (

              <Link
                key={item.title}
                href={LINKS.licenseSearch}
                className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-[#dce6ef] bg-white p-2.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:gap-3 sm:p-4"
              >

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-11 sm:w-11">

                  <Icon size={20} />

                </span>

                <span className="text-[11px] font-black leading-6 text-[#102747] sm:text-[13px]">

                  {item.title}

                </span>

              </Link>

            );
          })}

        </div>

        <form
          action="/en/licenses#license-search"
          method="GET"
          className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-[1fr_150px]"
        >

          <input
            name="q"
            type="search"
            aria-label="Forex broker name or licence number"
            placeholder="Enter broker name or licence number"
            className="h-12 min-w-0 rounded-xl border border-[#dce6ef] bg-white px-4 text-[12px] font-bold text-[#102747] outline-none focus:border-blue-400 sm:text-[13px]"
          />

          <button
            type="submit"
            className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#176ac8] px-4 text-[13px] font-black text-white transition hover:bg-[#1058a9]"
          >

            <Search size={17} />

            Verify Now

          </button>

        </form>

      </div>

      <div className="border-t border-[#dce6ef] px-4 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        Our database is a research resource and does not replace
        verification through the financial regulator's official register.

      </div>

    </aside>

  );
}

/* =========================================================
   REGULATOR DIRECTORY
   Real regulator slugs from Supabase
========================================================= */

const preferredRegulators = [
  "FCA",
  "CySEC",
  "ASIC",
  "DFSA",
  "FSA",
  "FSCA",
  "JSC",
  "SCB",
];

function RegulatorDirectory({
  regulators,
  licenses,
}: {
  regulators: Regulator[];

  licenses: License[];
}) {

  const selectedRegulators =
    preferredRegulators
      .map((code) =>
        getRegulator(regulators, code)
      )
      .filter(
        (regulator): regulator is Regulator =>
          Boolean(regulator?.slug)
      );

  if (!selectedRegulators.length) {

    return (

      <Link
        href={LINKS.licenses}
        className="!my-5 flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#176ac8] px-4 text-[13px] font-black !text-white !no-underline"
      >

        Explore the Financial Regulator Directory

        <ArrowRight size={16} />

      </Link>

    );

  }

  return (

    <aside className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#edf4fc] p-4 sm:p-5">

        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">

          <Landmark size={24} />

        </span>

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[16px] font-black leading-7 text-[#102747] sm:text-[21px]">

            Major Financial Regulators

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">

            Select a regulator to explore its listed forex brokers and licence information.

          </p>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-2 p-3 sm:gap-3 sm:p-4 lg:grid-cols-4">

        {selectedRegulators.map((regulator) => {

          const count = new Set(
            licenses
              .filter(
                (license) =>
                  cleanText(license.regulator_code) ===
                    cleanText(regulator.code) &&
                  isActiveLicence(license)
              )
              .map((license) =>
                license.broker_id
              )
          ).size;

          const countryCode =
            regulator.country_code
              ?.trim()
              .toLowerCase();

          const countryName =
            getCountryName(
              regulator.country_en,
              regulator.country_code
            );

          return (

            <Link
              key={regulator.id}
              href={`/en/licenses/${regulator.slug}`}
              className="group flex min-w-0 flex-col items-center rounded-xl border border-[#dce6ef] bg-white p-3 text-center !no-underline transition hover:border-blue-400 hover:bg-[#f0f6ff] hover:shadow-sm sm:p-4"
            >

              {countryCode &&
                /^[a-z]{2}$/.test(countryCode) ? (

                  <img
                    src={`https://flagcdn.com/${countryCode}.svg`}
                    alt={`${countryName} flag`}
                    width={45}
                    height={30}
                    loading="lazy"
                    className="!m-0 !h-[27px] !w-[42px] rounded border border-slate-100 object-contain shadow-sm sm:!h-[32px] sm:!w-[48px]"
                  />

                ) : (

                  <Landmark
                    size={27}
                    className="text-[#176ac8]"
                  />

                )}

              <div className="mt-2 text-[18px] font-black text-[#176ac8] sm:text-[21px]">

                {regulator.code}

              </div>

              <div className="mt-1 text-[11px] font-black leading-6 text-[#102747] sm:text-[12px]">

                {countryName !== "Not specified"
                  ? countryName
                  : regulator.name_en}

              </div>

              {licenses.length > 0 && (

                <div className="mt-2 rounded-md bg-[#edf4fc] px-2 py-1 text-[10px] font-bold text-[#176ac8]">

                  {count} Listed {count === 1 ? "Broker" : "Brokers"}

                </div>

              )}

              <span className="mt-auto pt-3 text-[10px] font-bold text-[#176ac8]">

                View Regulation Details →

              </span>

            </Link>

          );
        })}

      </div>

      <div className="px-3 pb-3 sm:px-4 sm:pb-4">

        <Link
          href={LINKS.licenses}
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#176ac8] px-3 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:text-[13px]"
        >

          Explore All Forex Broker Regulators

          <ArrowRight size={16} />

        </Link>

      </div>

    </aside>

  );
}

/* =========================================================
   BROKER LICENCE SHOWCASE
   Three brokers per regulator
========================================================= */

function BrokerLicenceShowcase({
  regulator,
  groups,
}: {
  regulator?: Regulator;

  groups: BrokerLicenseGroup[];
}) {

  if (!regulator) {
    return null;
  }

  const regulatorHref =
    `/en/licenses/${regulator.slug}`;

  const countryCode =
    regulator.country_code
      ?.trim()
      .toLowerCase();

  const countryName =
    getCountryName(
      regulator.country_en,
      regulator.country_code
    );

  return (

    <aside className="!my-7 overflow-hidden rounded-[17px] border border-[#d9e5f3] bg-[#f5f8fc]">

      <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#edf4fc] p-4 sm:p-5">

        {countryCode &&
          /^[a-z]{2}$/.test(countryCode) ? (

            <img
              src={`https://flagcdn.com/${countryCode}.svg`}
              alt={`${countryName} flag`}
              width={48}
              height={32}
              className="!m-0 !h-[30px] !w-[46px] shrink-0 rounded object-contain"
            />

          ) : (

            <ShieldCheck
              size={28}
              className="shrink-0 text-[#176ac8]"
            />

          )}

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[16px] font-black leading-7 text-[#102747] sm:text-[21px]">

            Forex Brokers Holding a {regulator.code} Licence

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

            Examples from Broker Alarab's database,
            including licence numbers and regulated legal entities.

          </p>

        </div>

      </div>

      {groups.length > 0 && (

        <div
          className={`grid grid-cols-1 items-stretch gap-3 p-3 sm:p-4 ${
            groups.length === 3
              ? "lg:grid-cols-3"
              : groups.length === 2
                ? "sm:grid-cols-2"
                : "sm:grid-cols-1"
          }`}
        >

          {groups.map(({ broker, licenses }) => {

            const license = licenses[0];

            if (!license || !broker.slug) {
              return null;
            }

            const name =
              getBrokerName(broker);

            const reviewUrl =
              `/en/brokers/${broker.slug}`;

            const accountUrl =
              safeExternalUrl(
                broker.real_account_url
              );

            const verificationUrl =
              safeExternalUrl(
                license.verification_url_en
              ) ||
              safeExternalUrl(
                license.verification_url_ar
              ) ||
              safeExternalUrl(
                regulator.register_url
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
                key={broker.id}
                className="flex min-w-0 flex-col rounded-[14px] border border-slate-200 bg-white p-3 shadow-sm sm:p-4"
              >

                {/* BROKER LOGO AND RATING */}

                <div className="flex items-center gap-3 lg:flex-col lg:items-stretch">

                  <Link
                    href={reviewUrl}
                    className="flex h-[80px] min-w-0 flex-1 items-center justify-center overflow-hidden lg:h-[100px] lg:w-full lg:flex-none"
                  >

                    {broker.logo ? (

                      <img
                        src={broker.logo}
                        alt={`${name} logo`}
                        loading="lazy"
                        className="!m-0 !block !h-[60px] !w-[155px] !max-w-full !rounded-none object-contain scale-[1.6] lg:!h-[75px] lg:!w-[175px]"
                      />

                    ) : (

                      <span className="text-center text-[18px] font-black text-[#102747]">

                        {name}

                      </span>

                    )}

                  </Link>

                  <div className="flex min-h-[64px] w-[86px] shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] p-2 text-center lg:w-full">

                    <div className="flex items-center gap-1 text-[24px] font-black leading-none text-[#176ac8]">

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

                {/* BROKER NAME */}

                <Link
                  href={reviewUrl}
                  className="mt-3 block text-center text-[15px] font-black text-[#102747] !no-underline hover:text-[#176ac8]"
                >

                  {name}

                </Link>

                {/* LICENCE NUMBER AND STATUS */}

                <div className="mt-3 grid grid-cols-2 gap-2">

                  <div className="rounded-lg border border-blue-100 bg-[#f5f8fc] p-2.5 text-center">

                    <div className="text-[10px] font-bold text-slate-500">

                      Licence Number

                    </div>

                    <div className="mt-1 break-all text-[15px] font-black text-[#176ac8]">

                      {license.license_number || "—"}

                    </div>

                  </div>

                  <div className="rounded-lg border border-emerald-100 bg-emerald-50/60 p-2.5 text-center">

                    <div className="text-[10px] font-bold text-slate-500">

                      Recorded Status

                    </div>

                    <div className="mt-1 flex items-center justify-center gap-1.5 text-[13px] font-black text-emerald-700">

                      <span className="h-2 w-2 rounded-full bg-emerald-500" />

                      Active

                    </div>

                  </div>

                </div>

                {/* LEGAL ENTITY */}

                <div className="mt-2 rounded-lg border border-slate-100 bg-[#f8fafc] p-3 text-center">

                  <div className="text-[10px] font-bold text-slate-500">

                    Regulated Legal Entity

                  </div>

                  <div
                    dir="auto"
                    className="mt-1 break-words text-[12px] font-black leading-6 text-[#102747]"
                  >

                    {getLegalEntity(license)}

                  </div>

                </div>

                {/* REGULATOR VERIFICATION */}

                <div className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center">

                  {verificationUrl && (

                    <a
                      href={verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[11px] font-black text-[#176ac8] hover:underline"
                    >

                      Verify on Official Register

                      <ExternalLink size={12} />

                    </a>

                  )}

                </div>

                <div className="mt-2 flex items-center justify-center gap-1.5 text-center text-[10px] leading-5 text-slate-500">

                  <CalendarDays
                    size={12}
                    className="shrink-0"
                  />

                  Last verified: {formatVerifiedDate(license.last_verified)}

                </div>

                {/* BROKER ACTION BUTTONS */}

                <div
                  className={`mt-auto grid gap-2 pt-4 ${
                    accountUrl
                      ? "grid-cols-2"
                      : "grid-cols-1"
                  }`}
                >

                  <Link
                    href={reviewUrl}
                    className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50"
                  >

                    Read Review

                  </Link>

                  {accountUrl && (

                    <a
                      href={accountUrl}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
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

      )}

      {groups.length === 0 && (

        <div className="px-4 py-5 text-center text-[12px] leading-7 text-slate-600">

          Visit the dedicated regulator page to explore
          the available broker and licence information.

        </div>

      )}

      <div className="px-3 pb-3 sm:px-4 sm:pb-4">

        <Link
          href={`${regulatorHref}#regulated-brokers`}
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-3 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:text-[13px]"
        >

          View All {regulator.code} Regulated Forex Brokers

          <ArrowRight size={16} />

        </Link>

      </div>

      <div className="border-t border-[#dce6ef] px-4 py-3 text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        Brokers are presented as examples and ordered by
        Broker Alarab's ratings. Licence status reflects
        the latest records available in our database.
        Verify the current status and legal entity through
        the official register before registering. The account
        opening link does not guarantee registration under
        the licence displayed. Broker Alarab may receive
        compensation through referral links.

      </div>

    </aside>

  );
}

/* =========================================================
   LEGAL ENTITY EXAMPLE
   Real licence data of a multi-entity broker
========================================================= */

function getMultiEntityExample(
  brokers: Broker[],
  licenses: License[],
  eligibleIds: Set<number>
) {

  const preferredBroker =
    brokers.find(
      (broker) =>
        broker.slug === "ic-markets" &&
        eligibleIds.has(broker.id)
    );

  const candidates = [
    ...(preferredBroker ? [preferredBroker] : []),

    ...brokers
      .filter(
        (broker) =>
          Boolean(broker.slug) &&
          eligibleIds.has(broker.id) &&
          broker.id !== preferredBroker?.id
      )
      .sort(
        (a, b) =>
          Number(b.rating ?? 0) -
          Number(a.rating ?? 0)
      ),
  ];

  for (const broker of candidates) {

    const brokerLicences =
      licenses.filter(
        (license) =>
          license.broker_id === broker.id &&
          isActiveLicence(license) &&
          Boolean(license.license_number) &&
          Boolean(
            license.entity_name_en ||
            license.entity_name_ar
          )
      );

    const uniqueLicences = Array.from(
      new Map(
        brokerLicences.map((license) => [
          cleanText(license.regulator_code),
          license,
        ])
      ).values()
    );

    const distinctEntities = new Set(
      uniqueLicences.map((license) =>
        cleanText(getLegalEntity(license))
      )
    );

    if (
      uniqueLicences.length >= 3 &&
      distinctEntities.size >= 2
    ) {

      return {
        broker,

        licenses:
          uniqueLicences.slice(0, 4),
      };

    }

  }

  return null;

}

function LegalEntityExample({
  example,
  regulators,
}: {
  example: ReturnType<
    typeof getMultiEntityExample
  >;

  regulators: Regulator[];
}) {

  if (!example) {

    return (

      <Note title="A Broker's Brand Is Not Its Legal Entity">

        An international brokerage group may operate
        several legal entities under different regulatory
        frameworks. Your regulatory protections depend
        on the entity responsible for your account and
        its authorised financial activities.

      </Note>

    );

  }

  const { broker, licenses } = example;

  const name =
    getBrokerName(broker);

  return (

    <figure className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="bg-[#102747] p-4 text-center sm:p-5">

        <h3 className="!m-0 text-[17px] font-black !text-white sm:text-[22px]">

          One Broker Brand, Multiple Legal Entities

        </h3>

        <p className="!mb-0 mt-2 text-[11px] leading-6 !text-slate-300">

          An example based on Broker Alarab's recorded licence information

        </p>

      </div>

      <div className="bg-[#f5f8fc] p-3 sm:p-5">

        <div className="mx-auto max-w-[270px] rounded-xl border border-[#dce6ef] bg-white p-3 text-center">

          {broker.logo && (

            <div className="flex h-[70px] items-center justify-center overflow-hidden">

              <img
                src={broker.logo}
                alt={`${name} logo`}
                loading="lazy"
                className="!m-0 !h-[50px] !w-[150px] object-contain scale-[1.5]"
              />

            </div>

          )}

          <Link
            href={`/en/brokers/${broker.slug}`}
            className="text-[17px] font-black text-[#176ac8] hover:underline"
          >

            {name}

          </Link>

          <div className="mt-1 text-[11px] font-bold text-slate-500">

            Trading Brand

          </div>

        </div>

        <div className="mx-auto h-7 w-px bg-blue-300" />

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">

          {licenses.map((license) => {

            const regulator =
              getRegulator(
                regulators,
                license.regulator_code
              );

            return (

              <div
                key={license.id}
                className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-3 text-center"
              >

                <div className="text-[18px] font-black text-[#176ac8]">

                  {regulator?.slug ? (

                    <Link
                      href={`/en/licenses/${regulator.slug}`}
                      className="hover:underline"
                    >

                      {license.regulator_code}

                    </Link>

                  ) : (

                    license.regulator_code

                  )}

                </div>

                <div className="mt-1 text-[11px] font-bold text-slate-500">

                  {getCountryName(
                    license.country_en ||
                      regulator?.country_en,
                    license.country_code ||
                      regulator?.country_code
                  )}

                </div>

                <div
                  dir="auto"
                  className="mt-2 break-words text-[12px] font-black leading-6 text-[#102747]"
                >

                  {getLegalEntity(license)}

                </div>

                <div className="mt-2 rounded-lg bg-[#edf4fc] px-2 py-2 text-[13px] font-black text-[#176ac8]">

                  {license.license_number}

                </div>

              </div>

            );
          })}

        </div>

      </div>

      <figcaption className="border-t border-[#dce6ef] px-4 py-3 text-center text-[11px] leading-6 text-slate-500">

        Regulatory protections do not automatically transfer
        between legal entities operating under the same brand.
        Displayed records are not confirmation of live regulatory status.

      </figcaption>

    </figure>

  );
}

/* =========================================================
   WARNING SIGNS
========================================================= */

const warningSigns = [
  {
    title:
      "Valid Licence Number, Different Website",

    description:
      "Fraudulent websites may use a genuine firm's licence number while operating through an unrelated domain.",

    icon: Link2,
  },
  {
    title:
      "Company Registration Instead of Regulation",

    description:
      "A certificate of incorporation does not necessarily authorise a company to provide financial trading services.",

    icon: FileCheck2,
  },
  {
    title:
      "Expired or Revoked Authorisation",

    description:
      "An old licence certificate does not establish that a firm remains authorised to conduct financial activities.",

    icon: CalendarDays,
  },
  {
    title:
      "Different Legal Entity",

    description:
      "The advertised licence may belong to a company other than the one identified in your client agreement.",

    icon: Building2,
  },
  {
    title:
      "Unofficial Regulatory Website",

    description:
      "Locate the financial regulator independently instead of trusting an unfamiliar verification link supplied by the broker.",

    icon: Globe2,
  },
  {
    title:
      "Pressure to Deposit Funds",

    description:
      "Be cautious if a representative pressures you to deposit before allowing sufficient time to review regulation and account agreements.",

    icon: ShieldAlert,
  },
];

function WarningSigns() {

  return (

    <div className="!my-7 overflow-hidden rounded-[17px] border border-red-100 bg-white">

      <div className="flex items-center gap-3 border-b border-red-100 bg-red-50 p-4 sm:p-5">

        <AlertTriangle
          size={27}
          className="shrink-0 text-red-600"
        />

        <h3 className="!m-0 text-[16px] font-black text-[#102747] sm:text-[21px]">

          Six Warning Signs That Require Further Verification

        </h3>

      </div>

      <div className="grid grid-cols-1 gap-2.5 bg-[#fffafa] p-3 sm:grid-cols-2 sm:p-4">

        {warningSigns.map((item) => {

          const Icon = item.icon;

          return (

            <div
              key={item.title}
              className="min-w-0 rounded-xl border border-red-100 bg-white p-3.5"
            >

              <div className="flex items-center gap-2.5">

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">

                  <Icon size={20} />

                </span>

                <h3 className="!m-0 text-[13px] font-black leading-6 text-[#102747] sm:text-[15px]">

                  {item.title}

                </h3>

              </div>

              <p className="!mb-0 mt-2.5 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

                {item.description}

              </p>

            </div>

          );
        })}

      </div>

    </div>

  );
}

/* =========================================================
   INTERACTIVE HTML CHECKLIST
   No Client Component required
========================================================= */

const checklistItems = [
  "I identified the company's full legal name in the client agreement.",

  "I matched the licence number with the official regulatory register.",

  "I confirmed that the current financial authorisation is active.",

  "I reviewed permissions for the financial products I intend to trade.",

  "I confirmed that the company is eligible to provide services to me.",

  "I checked the website domain and available official contact details.",

  "I identified the applicable client money and complaints arrangements.",

  "I reviewed the account agreement, deposit and withdrawal conditions.",
];

function VerificationChecklist() {

  return (

    <aside className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] p-4 sm:p-5">

        <ClipboardCheck
          size={29}
          className="shrink-0 text-[#86c1ff]"
        />

        <div>

          <h3 className="!m-0 text-[17px] font-black !text-white sm:text-[22px]">

            Forex Broker Verification Checklist

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 !text-slate-300">

            Tick each item after completing the corresponding verification step.

          </p>

        </div>

      </div>

      <div className="space-y-2 bg-[#f5f8fc] p-3 sm:p-5">

        {checklistItems.map((item, index) => (

          <label
            key={item}
            htmlFor={`licence-check-en-${index}`}
            className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#dce6ef] bg-white p-3 transition hover:border-blue-300 sm:p-4"
          >

            <input
              id={`licence-check-en-${index}`}
              type="checkbox"
              className="peer mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[#176ac8]"
            />

            <span className="text-[12px] font-bold leading-7 text-[#102747] peer-checked:text-slate-400 peer-checked:line-through sm:text-[13px]">

              {item}

            </span>

          </label>

        ))}

      </div>

      <div className="border-t border-[#dce6ef] px-4 py-3 text-center text-[11px] leading-6 text-slate-500">

        Completing this checklist does not guarantee broker
        safety or constitute a recommendation to open an account.
        Selections are not stored after reloading the page.

      </div>

    </aside>

  );
}

/* =========================================================
   FINAL INTERNAL LINKS
========================================================= */

function RelatedTools() {

  const items = [
    {
      title:
        "Forex Broker Licence Search",

      href: LINKS.licenseSearch,

      icon: Search,
    },
    {
      title:
        "Financial Regulator Directory",

      href: LINKS.licenses,

      icon: Landmark,
    },
    {
      title:
        "Forex Broker Reviews",

      href: LINKS.brokers,

      icon: BookOpen,
    },
    {
      title:
        "Compare Forex Brokers",

      href: LINKS.compare,

      icon: Scale,
    },
  ];

  return (

    <div className="!my-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">

      {items.map((item) => {

        const Icon = item.icon;

        return (

          <Link
            key={item.href}
            href={item.href}
            className="group flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50"
          >

            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-white text-[#176ac8]">

              <Icon size={22} />

            </span>

            <span className="min-w-0 flex-1 text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">

              {item.title}

            </span>

            <ArrowRight
              size={16}
              className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-[#176ac8]"
            />

          </Link>

        );
      })}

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
          className={`group flex items-center gap-2.5 py-2.5 !no-underline ${
            index !== sources.length - 1
              ? "border-b border-slate-200"
              : ""
          }`}
        >

          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#e7effb] text-[10px] font-black text-[#176ac8]">

            {String(index + 1).padStart(2, "0")}

          </span>

          <span className="min-w-0 flex-1 text-[11px] font-bold leading-6 text-[#176ac8] group-hover:underline sm:text-[12px]">

            {source.title}

          </span>

          <ExternalLink
            size={13}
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
      "How can I check if a forex broker is regulated?",

    answer:
      "Identify the broker's full legal name, financial regulator and licence number. Search the regulator's official register and confirm the current authorisation status, permitted activities and the identity of the company responsible for your trading account.",
  },
  {
    question:
      "How do I verify a forex broker using its licence number?",

    answer:
      "Enter the licence number in Broker Alarab's licence search engine, then verify the result directly through the relevant regulator. If the number is not listed in our database, search the official register of the authority that issued the licence.",
  },
  {
    question:
      "Is a forex broker unregulated if it is not listed on Broker Alarab?",

    answer:
      "Not necessarily. Broker Alarab maintains a directory of selected forex brokers and financial licences, rather than a comprehensive register of every financial institution worldwide. The relevant financial regulator remains the primary source for confirming authorisation.",
  },
  {
    question:
      "Can a fraudulent broker use another company's licence number?",

    answer:
      "Yes. Fraudulent operators may impersonate authorised financial institutions by copying their company names and licence numbers. Always compare the legal entity, website domain and available contact information against official regulatory records.",
  },
  {
    question:
      "What is the difference between company registration and financial regulation?",

    answer:
      "Company registration establishes that a business is incorporated under the applicable legal framework. Financial authorisation determines which regulated activities the company is permitted to undertake. Incorporation alone does not necessarily authorise forex or CFD brokerage services.",
  },
  {
    question:
      "Do all regulated forex brokers offer the same investor protection?",

    answer:
      "No. Capital requirements, client money safeguards, compensation arrangements and complaints procedures differ between jurisdictions. Applicable protections depend on the legal entity, regulatory permissions, financial product and client classification.",
  },
  {
    question:
      "Does forex broker regulation guarantee that my money is safe?",

    answer:
      "No. Financial regulation does not guarantee profits, prevent every form of misconduct or ensure recovery of all funds. Certain investor protection schemes may apply to eligible claims, but they generally do not reimburse ordinary trading losses.",
  },
];

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function VerifyForexBrokerLicensePageEN() {

  const {
    regulators,
    licenses,
    brokers,
  } = await getArticleData();

  const eligibleIds =
    await getFullReviewBrokerIds(
      brokers.map((broker) =>
        broker.id
      )
    );

  const cysecRegulator =
    getRegulator(regulators, "CySEC");

  const fsaRegulator =
    regulators.find(
      (regulator) =>
        cleanText(regulator.code) === "fsa" &&
        cleanText(regulator.country_code) === "sc"
    ) ||
    regulators.find(
      (regulator) =>
        cleanText(regulator.code) === "fsa" &&
        (
          cleanText(regulator.country_en).includes("seychelles") ||
          Boolean(
            regulator.country_ar?.includes("سيشل")
          )
        )
    );

  const cysecGroups =
    cysecRegulator
      ? getRegulatedBrokers({
          licenses,
          brokers,
          regulatorCode: cysecRegulator.code,
          eligibleIds,
        })
      : [];

  const excludedIds = new Set(
    cysecGroups.map(
      (group) => group.broker.id
    )
  );

  const fsaGroups =
    fsaRegulator
      ? getRegulatedBrokers({
          licenses: licenses.filter(
            (license) =>
              cleanText(license.country_code) === "sc" ||
              cleanText(license.country_en).includes("seychelles") ||
              license.country_ar?.includes("سيشل")
          ),
          brokers,
          regulatorCode: fsaRegulator.code,
          eligibleIds,
          excludedIds,
        })
      : [];

  const entityExample =
    getMultiEntityExample(
      brokers,
      licenses,
      eligibleIds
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

            Verifying a forex broker's licence
            is one of the most important checks
            to complete before opening a trading
            account or depositing money.

            A regulatory logo or licence number
            displayed on a broker's website
            does not establish that your account
            will be covered by that authorisation.

          </Paragraph>

          <Paragraph>

            International brokerage groups often
            operate through multiple legal entities
            across different regulatory jurisdictions.

            Fraudulent websites may also impersonate
            genuine financial institutions using
            copied licence numbers and company names.

            Effective verification therefore requires
            checking the legal entity, licence status,
            regulatory permissions and official
            company information.

          </Paragraph>

          <Paragraph>

            This{" "}

            <Strong>Broker Alarab</Strong>

            {" "}guide explains how to verify a
            forex broker's regulation through
            official registers, research financial
            licence numbers using our broker database
            and identify misleading or fraudulent
            regulatory claims before opening an account.

          </Paragraph>

        </>

      }

    >

      {/* =====================================================
          QUICK VERIFICATION STEPS
      ====================================================== */}

      <ArticleSection
        id="quick-answer"
        eyebrow="Step-by-Step Verification"
        title="How to Verify a Forex Broker's Licence in 5 Steps"
      >

        <Paragraph>

          To check whether a forex broker is
          regulated, obtain its exact legal name,
          licence number and financial regulator.

          Search the regulator's official register
          and confirm that the company is authorised
          to provide the financial services you
          intend to use.

          Complete the following five checks
          before proceeding with registration.

        </Paragraph>

        <VerificationSteps />

        <Note title="Do Not Rely Solely on a Licence Certificate">

          A displayed licence certificate may
          be outdated, belong to another legal
          entity or have been copied from a
          legitimate financial institution.

          The relevant financial regulator's
          official register is the primary
          reference for checking current
          financial authorisation.

        </Note>

      </ArticleSection>

      {/* =====================================================
          BROKER ALARAB LICENCE SEARCH
      ====================================================== */}

      <ArticleSection
        id="broker-alarab-search"
        eyebrow="Forex Broker Regulation Search"
        title="How to Check a Forex Broker's Licence with Broker Alarab"
      >

        <Paragraph>

          Broker Alarab provides a dedicated{" "}

          <InternalLink href={LINKS.licenseSearch}>

            forex broker licence search engine

          </InternalLink>

          {" "}that allows traders to research
          regulatory information, licence numbers
          and legal entities associated with
          brokers listed in our database.

          You can search by broker name or licence
          number and filter the results by financial
          regulator or country.

        </Paragraph>

        <LicenceSearchCard
          licenses={licenses}
          regulators={regulators}
        />

        <SubHeading>

          How to Use the Licence Search Results

        </SubHeading>

        <ArticleList
          items={[
            "Enter the forex broker's name or financial licence number.",
            "Select a regulator or country if you want to narrow the results.",
            "Expand the matching broker's regulatory information.",
            "Review the legal entity, licence number and recorded licence status.",
            "Follow the official verification link where available.",
          ]}
        />

        <Paragraph>

          A single forex broker may appear with
          several financial licences.

          Rather than relying on the first
          result, identify the legal entity
          corresponding to your own trading
          account agreement.

          An active status displayed in Broker
          Alarab's database reflects the latest
          recorded information available to us,
          not a real-time confirmation from
          the financial regulator.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          FINANCIAL REGULATORS
      ====================================================== */}

      <ArticleSection
        id="financial-regulators"
        eyebrow="Financial Regulator Directory"
        title="Where Can You Verify Forex Broker Regulation?"
      >

        <Paragraph>

          The correct verification register
          depends on the financial authority
          that issued the licence.

          For example, if a broker claims
          authorisation from the United
          Kingdom's Financial Conduct Authority,
          the relevant FCA register should
          be consulted rather than a register
          belonging to another jurisdiction.

          Broker Alarab's regulator directory
          provides access to dedicated regulatory
          guides, listed brokers and available
          official verification resources.

        </Paragraph>

        <RegulatorDirectory
          regulators={regulators}
          licenses={licenses}
        />

        <SubHeading>

          Do All Financial Regulators Authorise the Same Activities?

        </SubHeading>

        <Paragraph>

          No. Financial authorities supervise
          different types of institutions
          and financial services according
          to their respective legal frameworks.

          Permission to provide investment
          advice, introduce customers or
          manage assets does not necessarily
          include permission to operate a
          retail forex or CFD brokerage.

          Finding a company's name in a
          regulatory register is therefore
          only part of the verification process.

          You must also review the specific
          financial activities that the
          company is permitted to undertake.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          CYSEC VERIFICATION
      ====================================================== */}

      <ArticleSection
        id="cysec-verification"
        eyebrow="Practical Example — Cyprus"
        title="How to Verify a CySEC Forex Broker Licence"
      >

        <Paragraph>

          The Cyprus Securities and Exchange
          Commission, commonly known as CySEC,
          supervises investment firms operating
          within its regulatory jurisdiction.

          Traders researching a CySEC-regulated
          forex broker should identify the
          licensed investment firm's legal
          name and licence number.

          The broker's commercial brand may
          differ from the company name appearing
          in the official register.

        </Paragraph>

        <div className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white">

          <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#edf4fc] p-4">

            <img
              src="https://flagcdn.com/cy.svg"
              alt="Cyprus flag"
              width={46}
              height={30}
              className="!m-0 !h-[30px] !w-[46px] shrink-0 rounded object-contain"
            />

            <h3 className="!m-0 text-[15px] font-black text-[#102747] sm:text-[19px]">

              How to Check a CySEC Licence

            </h3>

          </div>

          <div className="space-y-3 p-4">

            {[
              "Visit the official CySEC register of Cyprus investment firms.",
              "Search for the licensed company's legal name or licence number.",
              "Open the company record and review its regulatory status.",
              "Check permitted financial activities and approved website domains where listed.",
              "Confirm that the registered company matches your client agreement.",
            ].map((item, index) => (

              <div
                key={item}
                className="flex items-start gap-3"
              >

                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[11px] font-black text-[#176ac8]">

                  {index + 1}

                </span>

                <span className="text-[12px] font-medium leading-7 text-slate-600 sm:text-[13px]">

                  {item}

                </span>

              </div>

            ))}

            <a
              href={
                safeExternalUrl(
                  cysecRegulator?.register_url
                ) ||
                sources[1].url
              }
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-blue-200 bg-[#edf4fc] px-3 text-center text-[12px] font-black !text-[#176ac8] !no-underline hover:bg-blue-100"
            >

              Official CySEC Investment Firms Register

              <ExternalLink size={14} />

            </a>

          </div>

        </div>

        <BrokerLicenceShowcase
          regulator={cysecRegulator}
          groups={cysecGroups}
        />

        <Paragraph>

          {cysecRegulator && (

            <>

              You can explore additional brokers
              and their associated legal entities
              in our{" "}

              <InternalLink
                href={`/en/licenses/${cysecRegulator.slug}`}
              >

                CySEC regulated forex brokers directory

              </InternalLink>

              {" "}for further research.

            </>

          )}

          {" "}Remember that a brokerage group's
          CySEC licence does not automatically
          mean that every international client
          will be registered with its Cyprus entity.

          The applicable authorisation depends
          on the company accepting your account
          and the regulatory framework under
          which it provides services.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          READING LICENCE INFORMATION
      ====================================================== */}

      <ArticleSection
        id="license-details"
        eyebrow="Understanding Regulatory Records"
        title="How to Read a Forex Broker's Licence Information"
      >

        <Paragraph>

          Official financial registers may
          contain several types of information
          about authorised institutions.

          Each field serves a different purpose
          when determining whether a company
          is correctly identified and permitted
          to provide the financial service
          you are researching.

          The licence number alone is not sufficient.

        </Paragraph>

        <DataTable
          headers={[
            "Regulatory Information",
            "What to Verify",
          ]}
          rows={[
            [
              "Legal Entity Name",
              "Matches the company identified in your client agreement.",
            ],
            [
              "Licence Number",
              "Matches the number recorded by the financial regulator.",
            ],
            [
              "Licence Status",
              "The authorisation remains valid and appropriate for the intended activity.",
            ],
            [
              "Permitted Activities",
              "The firm is authorised to provide the relevant forex, CFD or investment services.",
            ],
            [
              "Client Classification",
              "The firm may serve the relevant category of client, including retail clients where applicable.",
            ],
            [
              "Website Domain",
              "The broker's website matches the authorised domain where such information is published.",
            ],
            [
              "Contact Information",
              "Available official contact details correspond to the financial institution.",
            ],
            [
              "Regulatory Restrictions",
              "No relevant restrictions or regulatory actions prevent the intended service.",
            ],
          ]}
        />

        <SubHeading>

          What Does a Financial Licence Status Mean?

        </SubHeading>

        <DataTable
          headers={[
            "Possible Status",
            "General Meaning",
          ]}
          rows={[
            [
              <Value>Active</Value>,
              "Authorisation remains in effect, subject to its permissions and conditions.",
            ],
            [
              <Value>Suspended</Value>,
              "Some or all authorised activities may be temporarily suspended.",
            ],
            [
              <Value>Revoked</Value>,
              "Authorisation has been removed by the relevant financial authority.",
            ],
            [
              <Value>Withdrawn</Value>,
              "Authorisation has ended or been surrendered under the applicable regulatory procedure.",
            ],
            [
              <Value>Restricted</Value>,
              "Specific limitations may apply and should be reviewed before using the service.",
            ],
          ]}
          caption="Status terminology and its legal implications vary between financial regulators and jurisdictions."
        />

        <Paragraph>

          If an institution's financial
          authorisation has been suspended,
          revoked or restricted in a way
          that affects the intended service,
          do not rely on previously published
          marketing information.

          Consult the financial regulator's
          current records and official notices
          before proceeding.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          LEGAL ENTITY
      ====================================================== */}

      <ArticleSection
        id="legal-entity"
        eyebrow="Trading Brands and Legal Entities"
        title="Why Do International Forex Brokers Hold Multiple Licences?"
      >

        <Paragraph>

          International forex brokers frequently
          operate under a single commercial
          brand while maintaining separate
          legal entities across several
          regulatory jurisdictions.

          Each entity may have its own financial
          authorisation, customer eligibility
          requirements and contractual conditions.

          The important question is therefore
          not simply whether the broker is
          regulated, but which regulated entity
          will be responsible for your account.

        </Paragraph>

        <LegalEntityExample
          example={entityExample}
          regulators={regulators}
        />

        <SubHeading>

          Where Can You Find Your Broker's Legal Entity?

        </SubHeading>

        <ArticleList
          items={[
            "The client agreement presented during account registration.",
            "The trading account's applicable terms and conditions.",
            "Financial product and risk disclosure documents.",
            "Legal information displayed for your country of residence.",
            "Official account opening confirmation from the broker.",
          ]}
        />

        <Note title="A Broker's Strongest Licence May Not Cover Your Account">

          If an international brokerage group
          holds financial authorisation in the
          United Kingdom and another jurisdiction,
          clients registered with the overseas
          entity should not automatically assume
          that they qualify for the regulatory
          protections applicable to its UK entity.

          Confirm the relevant company and
          regulatory framework in your account
          agreement before depositing money.

        </Note>

        <Paragraph>

          Account eligibility can also vary
          according to your country of residence.

          The availability of a broker's
          international website does not
          establish that all of its financial
          products are authorised or available
          in your jurisdiction.

          For broader research, consult our{" "}

          <InternalLink href={LINKS.bestBrokers}>

            forex broker directories

          </InternalLink>

          {" "}and use the{" "}

          <InternalLink href={LINKS.compareAccounts}>

            trading account comparison tool

          </InternalLink>

          {" "}to compare account specifications
          after confirming the relevant legal
          entity and financial authorisation.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          FSA SEYCHELLES VERIFICATION
      ====================================================== */}

      <ArticleSection
        id="fsa-verification"
        eyebrow="Practical Example — Seychelles"
        title="How to Verify an FSA Seychelles Forex Broker Licence"
      >

        <Paragraph>

          The Seychelles Financial Services
          Authority regulates activities
          falling within its statutory
          financial services responsibilities.

          A number of international forex
          brokerage groups operate through
          entities holding financial licences
          in Seychelles.

          The FSA publishes information about
          regulated entities in its capital
          markets sector.

          When researching a Seychelles-regulated
          broker, verify the company's legal
          name and relevant authorised activities
          rather than relying on the FSA abbreviation.

        </Paragraph>

        <Note title="FSA Does Not Always Refer to the Same Financial Regulator">

          Financial authorities in different
          countries may use similar abbreviations.

          Identify the regulator's full name,
          jurisdiction and official website
          before attempting to verify a
          financial licence.

        </Note>

        <ArticleList
          items={[
            "Visit the Seychelles FSA's official capital markets regulated entities directory.",
            "Locate the broker's legal entity within the relevant financial activity category.",
            "Compare the available official information with the company's regulatory disclosures.",
            "Review permitted activities and any relevant restrictions or regulatory warnings.",
            "Confirm that the registered entity matches the company named in your client agreement.",
          ]}
        />

        <a
          href={
            safeExternalUrl(
              fsaRegulator?.register_url
            ) ||
            sources[2].url
          }
          target="_blank"
          rel="noopener noreferrer"
          className="!my-5 flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-blue-200 bg-[#edf4fc] px-3 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-100 sm:text-[13px]"
        >

          Official Seychelles FSA Regulated Entities Directory

          <ExternalLink size={15} />

        </a>

        <BrokerLicenceShowcase
          regulator={fsaRegulator}
          groups={fsaGroups}
        />

        <Paragraph>

          Two forex brokers holding authorisation
          from the same financial regulator do
          not necessarily offer identical account
          conditions or client money arrangements.

          Review each legal entity independently
          and compare its contractual terms,
          trading costs, funding methods and
          withdrawal policies.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          BROKER NOT FOUND
      ====================================================== */}

      <ArticleSection
        id="missing-broker"
        eyebrow="Understanding Search Results"
        title="What If a Forex Broker Is Not Listed in Our Database?"
      >

        <Paragraph>

          You may search Broker Alarab's
          regulatory directory and find
          that a particular forex broker
          or financial institution is
          not currently listed.

          Our database covers selected
          brokers and regulators, rather
          than every authorised financial
          institution worldwide.

          A missing broker is not automatically
          unregulated or fraudulent.

          The appropriate next step is to
          search the financial authority's
          official register directly.

        </Paragraph>

        <DataTable
          headers={[
            "Search Result",
            "Recommended Verification Step",
          ]}
          rows={[
            [
              "Broker Not Listed",
              "Search the official register of the regulator identified by the broker.",
            ],
            [
              "Company Name Does Not Match",
              "Search using the full legal entity name rather than the commercial brand.",
            ],
            [
              "Licence Number Not Found",
              "Check the number, regulator and jurisdiction for accuracy.",
            ],
            [
              "Regulatory Status Is Unclear",
              "Contact the regulator using independently obtained official contact information.",
            ],
            [
              "Broker Appears on a Warning List",
              "Review the official warning and avoid transferring funds until the situation is clarified.",
            ],
          ]}
        />

        <div className="!my-6 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 sm:p-5">

          <div className="flex items-center gap-3">

            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">

              <CircleHelp size={24} />

            </span>

            <div className="min-w-0 flex-1">

              <h3 className="!m-0 text-[15px] font-black leading-7 text-[#102747] sm:text-[18px]">

                Cannot Find the Broker You Are Looking For?

              </h3>

              <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

                Suggest a broker for inclusion in our directory
                or contact Broker Alarab regarding the available
                financial licence information.

              </p>

            </div>

          </div>

          <Link
            href={LINKS.contact}
            className="mt-4 flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[#176ac8] px-3 text-center text-[12px] font-black !text-white !no-underline hover:bg-[#1058a9]"
          >

            Contact Broker Alarab

            <ArrowRight size={15} />

          </Link>

        </div>

      </ArticleSection>

      {/* =====================================================
          FAKE AND CLONED LICENCES
      ====================================================== */}

      <ArticleSection
        id="fake-licenses"
        eyebrow="Fraud Prevention"
        title="How to Identify Fake Forex Broker Licences and Clone Firms"
      >

        <Paragraph>

          One of the most misleading forms
          of financial fraud involves using
          genuine regulatory information
          belonging to an authorised firm.

          These fraudulent operators are often
          referred to as clone firms.

          They may copy a legitimate company's
          name, licence number, address or
          regulatory documentation to create
          the appearance of financial authorisation.

          Consequently, finding a valid licence
          number in an official register does
          not necessarily establish that the
          website or representative contacting
          you belongs to the authorised firm.

        </Paragraph>

        <WarningSigns />

        <SubHeading>

          Example of a Cloned Forex Broker Licence

        </SubHeading>

        <Paragraph>

          Consider a website that claims
          to hold a financial licence
          and displays a valid licence number.

          You search the financial regulator's
          register and locate the genuine
          company associated with that number.

          However, the website domain used
          by the business contacting you
          differs from the official domain
          associated with the authorised firm.

          In this situation, the licence
          number alone is insufficient.

          Contact the genuine financial
          institution through independently
          verified contact information before
          submitting personal information
          or transferring funds.

        </Paragraph>

        <DataTable
          headers={[
            "Verification Factor",
            "Genuine Firm",
            "Potential Clone",
          ]}
          rows={[
            [
              "Licence Number",
              "Valid number.",
              "May copy the same number.",
            ],
            [
              "Website",
              "Verified official domain.",
              "Different or lookalike domain.",
            ],
            [
              "Contact Details",
              "Official company information.",
              "Alternative contact details.",
            ],
            [
              "Client Agreement",
              "Identifiable licensed legal entity.",
              "Unclear or inconsistent legal entity.",
            ],
          ]}
          caption="A hypothetical example illustrating how financial licence impersonation can occur, rather than describing a specific company."
        />

        <Paragraph>

          Further warning signs and fraud
          prevention methods are covered
          in our guide on{" "}

          <InternalLink href={LINKS.scamBrokers}>

            how to spot a scam forex broker

          </InternalLink>

          {" "}which explains additional
          checks traders can complete
          before depositing money.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          INVESTOR PROTECTION
      ====================================================== */}

      <ArticleSection
        id="investor-protection"
        eyebrow="Understanding Regulatory Protection"
        title="Does Forex Broker Regulation Guarantee the Safety of Your Funds?"
      >

        <Paragraph>

          Financial authorisation is an
          important consideration when
          evaluating a forex broker, but
          it does not eliminate financial
          risk or guarantee recovery of
          every amount deposited.

          Client protections differ according
          to the financial authority,
          legal entity, product and
          classification of the customer.

          Understanding these differences
          is particularly important when
          comparing international brokers
          operating under multiple licences.

        </Paragraph>

        <DataTable
          headers={[
            "Protection Mechanism",
            "What It Generally Means",
          ]}
          rows={[
            [
              "Segregated Client Funds",
              "Arrangements for separating client money from the company's own funds under applicable rules.",
            ],
            [
              "Negative Balance Protection",
              "May limit eligible clients' liability beyond their account funds, subject to applicable conditions.",
            ],
            [
              "Investor Compensation",
              "May provide limited compensation for eligible claims under a relevant compensation scheme.",
            ],
            [
              "Capital Requirements",
              "Financial requirements imposed on authorised institutions according to their regulated activities.",
            ],
            [
              "Complaints and Dispute Resolution",
              "Available mechanisms for addressing financial complaints and disputes within the relevant jurisdiction.",
            ],
          ]}
        />

        <Note title="Investor Compensation Does Not Cover Ordinary Trading Losses">

          Certain compensation arrangements
          may apply when an eligible financial
          institution fails to meet particular
          obligations.

          These arrangements do not generally
          reimburse losses resulting from
          unsuccessful trades or ordinary
          financial market movements.

        </Note>

        <Paragraph>

          After confirming a broker's regulatory
          status, traders should also examine
          account pricing, commissions, spreads,
          platforms and withdrawal arrangements.

          Our guide on{" "}

          <InternalLink href={LINKS.chooseBroker}>

            how to choose the best forex broker

          </InternalLink>

          {" "}explains these additional
          considerations.

          You can also use our{" "}

          <InternalLink href={LINKS.compare}>

            forex broker comparison tool

          </InternalLink>

          {" "}to evaluate the differences
          between individual providers.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          INTERACTIVE CHECKLIST
      ====================================================== */}

      <ArticleSection
        id="checklist"
        eyebrow="Before Depositing Funds"
        title="Final Forex Broker Licence Verification Checklist"
      >

        <Paragraph>

          Use the following interactive
          checklist when researching a
          financial broker.

          If you cannot confirm an essential
          regulatory detail, continue your
          research before submitting personal
          documents or funding a trading account.

        </Paragraph>

        <VerificationChecklist />

      </ArticleSection>

      {/* =====================================================
          FREQUENTLY ASKED QUESTIONS
      ====================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Questions and Answers"
        title="Frequently Asked Questions About Forex Broker Licence Verification"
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
          CONCLUSION
      ====================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="Broker Alarab's Conclusion"
        title="What Is the Correct Way to Verify a Forex Broker?"
      >

        <Paragraph>

          Reliable forex broker verification
          begins with identifying the exact
          legal entity that will provide
          your trading account.

          The next step is to match the
          company's licence number, current
          authorisation status and permitted
          activities against the financial
          regulator's official register.

        </Paragraph>

        <Paragraph>

          Broker Alarab's financial licence
          directory provides a convenient
          starting point for researching
          regulated forex brokers and their
          associated legal entities.

          However, official financial registers
          remain the primary reference for
          verifying current authorisation.

          Neither the number of licences held
          by a brokerage group nor its overall
          broker rating guarantees the safety
          of client funds.

        </Paragraph>

        <Paragraph>

          Complete these regulatory checks
          before opening a live account
          or transferring money.

          Once the relevant authorisation
          has been confirmed, compare trading
          conditions, account specifications
          and the available financial services.

        </Paragraph>

        <RelatedTools />

      </ArticleSection>

      {/* =====================================================
          OFFICIAL SOURCES
      ====================================================== */}

      <ArticleSection
        id="sources"
        eyebrow="References"
        title="Official Sources"
      >

        <ArticleSources />

        <div className="!mt-5 rounded-xl border border-slate-200 bg-[#f8fafc] p-3.5 sm:p-4">

          <p className="!mb-0 text-[11px] leading-7 text-slate-500 sm:text-[12px]">

            <strong className="text-[#102747]">

              Risk Disclaimer:

            </strong>

            {" "}This guide is provided for educational
            and informational purposes only and does
            not constitute legal or investment advice.

            Displayed financial licence information
            reflects records and verification dates
            available in Broker Alarab's database.

            Regulatory status and financial permissions
            may change over time.

            Always consult the relevant official
            financial register for current information.

            Forex and CFD trading involves significant
            financial risk, particularly when using
            leverage.

            Broker Alarab may receive compensation
            through certain commercial referral links.

          </p>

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