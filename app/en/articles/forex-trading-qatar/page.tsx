import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ShieldCheck,
  Building2,
  Landmark,
  Globe2,
  CreditCard,
  Wallet,
  UserRound,
  BadgeCheck,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Search,
  Layers3,
  Coins,
  TrendingUp,
  Clock3,
  ArrowLeftRight,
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

export const dynamic = "force-dynamic";

/* =========================================================
   BROKER ALARAB
   ENGLISH ARTICLE — FOREX TRADING IN QATAR
========================================================= */

const SLUG = "forex-trading-qatar";

const HERO_IMAGE =
  "/articles/forex-trading-qatar.webp";

const CATEGORY = "Trading Guides";

const CATEGORY_HREF = "/en/learn-trading";

const ARTICLE = {
  title:
    "Forex Trading in Qatar – Account Opening Guide",

  seoTitle:
    "Forex Trading in Qatar: How to Open a Trading Account",

  titleMain:
    "Forex Trading in Qatar",

  titleHighlight:
    "– Account Opening Guide",

  description:
    "Learn how to open a forex trading account in Qatar as a citizen or expat, including Qatar ID requirements, financial regulation, QAR deposits, trading platforms and broker selection.",

  subcategory:
    "Trading Guides",

  articleType:
    "Country Trading Guide",

  breadcrumb:
    "Forex Trading in Qatar",

  author:
    "Broker Alarab Editorial Team",

  published:
    "2026-12-06",

  modified:
    "2026-12-06",

  heroAlt:
    "Forex trading in Qatar and opening a trading account for citizens and expatriates with Qatari riyals, trading platforms and the Doha skyline",

  heroCaption:
    "Broker Alarab's guide to forex trading and opening trading accounts for citizens and expatriates living in Qatar.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  qatarBrokers:
    "/en/best-brokers/qatar",

  brokers:
    "/en/brokers",

  compare:
    "/en/compare",

  compareAccounts:
    "/en/compare-accounts",

  bestBrokers:
    "/en/best-brokers",

  lowestSpread:
    "/en/lowest-spread-brokers",

  licenses:
    "/en/licenses",

  licenseSearch:
    "/en/licenses#license-search",

  tools:
    "/en/tools",

  marketHours:
    "/en/tools/market-hours",

  gold:
    "/en/best-brokers/gold",

  standard:
    "/en/best-brokers/accounts/standard",

  cent:
    "/en/best-brokers/accounts/cent",

  raw:
    "/en/best-brokers/accounts/raw-spread",

  verifyLicense:
    "/en/articles/how-to-verify-forex-broker-license",

  scamBrokers:
    "/en/articles/how-to-detect-scam-brokers",

  withdrawals:
    "/en/articles/how-to-withdraw-money-from-trading-account",

  standardRaw:
    "/en/articles/standard-vs-raw-spread",

  goldBeginners:
    "/en/articles/gold-trading-for-beginners",
};

/* =========================================================
   OFFICIAL SOURCES — MAXIMUM FIVE
========================================================= */

const sources = [
  {
    title:
      "Qatar Central Bank – Monetary Policy and Exchange Rate",

    url:
      "https://www.qcb.gov.qa/",
  },
  {
    title:
      "Qatar Financial Markets Authority – Licensed Financial Services Companies",

    url:
      "https://www.qfma.org.qa/English/LicensedCompanies/FinancialServicesCompanies/Pages/default.aspx",
  },
  {
    title:
      "Qatar Financial Centre Regulatory Authority – Authorised Firms Register",

    url:
      "https://www.qfcra.com/public_registers/search-authorised-firms/",
  },
  {
    title:
      "Qatar Financial Markets Authority – Licensing Framework",

    url:
      "https://www.qfma.org.qa/English/Licensing/Pages/default.aspx",
  },
  {
    title:
      "Qatar Financial Centre Regulatory Authority – Consumer Alerts",

    url:
      "https://qfcra.com/consumer-alert-bulletin/",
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
    "Forex Trading in Qatar",
    "Qatar Forex Brokers",
    "Trading Accounts",
    "Forex Trading for Expats",
    "Qatar ID",
    "Qatari Riyal",
    "Financial Regulation in Qatar",
  ],

  keywords: [
    "forex trading in Qatar",
    "how to open a forex account in Qatar",
    "open a trading account in Qatar",
    "forex trading account Qatar",
    "forex trading for expats in Qatar",
    "forex trading for Qatar residents",
    "forex trading in Doha",
    "how to start forex trading in Qatar",
    "is forex trading legal in Qatar",
    "is forex trading allowed in Qatar",
    "forex regulation in Qatar",
    "regulated forex brokers in Qatar",
    "forex brokers for Qatar residents",
    "trading account requirements Qatar",
    "forex account with Qatar ID",
    "QID forex trading account",
    "QAR trading account",
    "forex minimum deposit Qatar",
    "Islamic forex trading account Qatar",
    "forex trading platforms in Qatar",
    "forex deposits and withdrawals Qatar",
    "gold trading in Qatar",
    "currency trading in Qatar",
    "online trading account Qatar",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Forex Trading",
    },
    {
  "@type": "Thing",
  name: "Qatar",
},
    {
      "@type": "Thing",
      name: "Trading Accounts",
    },
    {
      "@type": "Thing",
      name: "Financial Regulation in Qatar",
    },
    {
      "@type": "Thing",
      name: "Qatari Riyal",
    },
  ],

  sources,
};

const baseMetadata =
  createArticleMetadata(ARTICLE_SEO);

export const metadata = {
  ...baseMetadata,

  openGraph: {
    ...baseMetadata.openGraph,
    locale: "en_QA",
  },
};

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "forex-in-qatar",
    label: "Forex Trading in Qatar",
  },
  {
    id: "qatar-regulation",
    label: "Forex Regulation and Legal Requirements",
  },
  {
    id: "qatar-brokers",
    label: "Choosing a Forex Broker in Qatar",
  },
  {
    id: "account-requirements",
    label: "Account Requirements for Citizens and Expats",
  },
  {
    id: "registration-steps",
    label: "How to Open a Forex Trading Account",
  },
  {
    id: "qar-usd",
    label: "QAR vs USD Trading Accounts",
  },
  {
    id: "payments",
    label: "Deposits, Withdrawals and Minimum Deposits",
  },
  {
    id: "account-types",
    label: "Choosing a Trading Account Type",
  },
  {
    id: "qatar-stocks-vs-forex",
    label: "Qatar Stock Exchange vs Forex Trading",
  },
  {
    id: "broker-comparison",
    label: "Comparing Forex Brokers in Qatar",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
  {
    id: "sources",
    label: "Official Sources",
  },
];

/* =========================================================
   SUPABASE — QATAR BROKER RANKINGS
========================================================= */

type QatarBroker = {
  id: number;

  name: string | null;

  name_en: string | null;

  slug: string | null;

  logo: string | null;

  rating: number | null;

  is_full_review: boolean | null;

  publication_status: string | null;

  min_deposit: number | null;

  platforms: string | string[] | null;
};

type QatarRanking = {
  id: number;

  rank_position: number;

  country_rating: number | null;

  brokers:
    | QatarBroker
    | QatarBroker[]
    | null;
};

function normalizeBroker(
  value:
    | QatarBroker
    | QatarBroker[]
    | null
): QatarBroker | null {

  if (!value) return null;

  return Array.isArray(value)
    ? value[0] ?? null
    : value;
}

async function getQatarBrokers(): Promise<QatarRanking[]> {

  try {

    const supabase = await createClient();

    const {
      data: country,
      error: countryError,
    } = await supabase
      .from("country_pages")
      .select("id")
      .eq("slug", "qatar")
      .eq("ar_enabled", true)
      .maybeSingle();

    if (countryError || !country) {

      console.error(
        "[Qatar English Article] Country:",
        countryError?.message
      );

      return [];
    }

    const { data, error } = await supabase
      .from("country_broker_rankings")
      .select(`
        id,
        rank_position,
        country_rating,
        brokers (
          id,
          name,
          name_en,
          slug,
          logo,
          rating,
          is_full_review,
          publication_status,
          min_deposit,
          platforms
        )
      `)
      .eq("country_id", country.id)
      .order("rank_position", {
        ascending: true,
      });

    if (error) {

      console.error(
        "[Qatar English Article] Rankings:",
        error.message
      );

      return [];
    }

    const rankings =
      (data ?? []) as QatarRanking[];

    const seen = new Set<number>();

    return rankings
      .filter((row) => {

        const broker =
          normalizeBroker(row.brokers);

        if (
          !broker ||
          !broker.slug ||
          broker.is_full_review !== true ||
          broker.publication_status !== "published" ||
          seen.has(broker.id)
        ) {

          return false;

        }

        seen.add(broker.id);

        return true;

      })
      .slice(0, 5);

  } catch (error) {

    console.error(
      "[Qatar English Article] Request failed:",
      error
    );

    return [];

  }
}

/* =========================================================
   INTERNAL LINK COMPONENT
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

        <figcaption className="mt-2 !text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">

          {caption}

        </figcaption>

      )}

    </figure>

  );
}

/* =========================================================
   QATAR QUICK OVERVIEW
========================================================= */

const qatarOverview = [
  {
    title: "Local Currency",

    value: "QAR",

    description: "Qatari Riyal",

    icon: Coins,
  },
  {
    title: "Official Exchange Rate",

    value: "3.64",

    description: "QAR per US dollar",

    icon: ArrowLeftRight,
  },
  {
    title: "Identification",

    value: "QID",

    description: "Qatar ID",

    icon: CreditCard,
  },
  {
    title: "Local Time Zone",

    value: "UTC+3",

    description: "Doha local time",

    icon: Clock3,
  },
];

function QatarOverview() {

  return (

    <div
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white"
    >

      <div className="relative overflow-hidden bg-[#102747] p-4 sm:p-5">

        <div className="absolute inset-y-0 right-0 w-24 bg-[#8a1538]/40" />

        <div className="relative flex items-center gap-3">

          <img
            src="https://flagcdn.com/qa.svg"
            alt="Flag of Qatar"
            width={60}
            height={36}
            className="!m-0 !h-[31px] !w-[52px] shrink-0 rounded-md object-cover sm:!h-[37px] sm:!w-[62px]"
          />

          <div className="min-w-0 flex-1">

            <h3 className="!m-0 text-[17px] font-black leading-7 !text-white sm:text-[22px]">

              Forex Trading in Qatar

            </h3>

            <p className="!mb-0 mt-1 text-[11px] leading-6 !text-slate-300 sm:text-[12px]">

              Essential information for citizens and expatriates

            </p>

          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-2.5 bg-[#f5f8fc] p-3 sm:grid-cols-4 sm:p-4">

        {qatarOverview.map((item) => {

          const Icon = item.icon;

          return (

            <div
              key={item.title}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-3 text-center sm:p-4"
            >

              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">

                <Icon size={21} />

              </div>

              <div className="mt-3 text-[11px] font-bold leading-6 text-slate-500 sm:text-[12px]">

                {item.title}

              </div>

              <div
                dir="ltr"
                className="mt-1 text-[22px] font-black leading-none text-[#102747] sm:text-[28px]"
              >

                {item.value}

              </div>

              <div className="mt-2 text-[10px] leading-6 text-slate-500 sm:text-[11px]">

                {item.description}

              </div>

            </div>

          );

        })}

      </div>

    </div>

  );
}

/* =========================================================
   QATAR FINANCIAL REGULATORS
========================================================= */

const regulators = [
  {
    abbreviation: "QCB",

    title:
      "Qatar Central Bank",

    scope:
      "Banking and Financial Institutions",

    description:
      "Supervises banks and financial institutions within its regulatory jurisdiction. The relevant licence and permitted financial activities should be verified before using a financial service.",

    official:
      "https://www.qcb.gov.qa/",

    button:
      "Official Website",

    icon: Landmark,
  },
  {
    abbreviation: "QFMA",

    title:
      "Qatar Financial Markets Authority",

    scope:
      "Capital Markets and Securities Services",

    description:
      "Regulates securities markets and financial services within its jurisdiction and provides information about licensed firms and their permitted activities.",

    official:
      "https://www.qfma.org.qa/English/LicensedCompanies/FinancialServicesCompanies/Pages/default.aspx",

    button:
      "Licensed Companies",

    icon: Building2,
  },
  {
    abbreviation: "QFCRA",

    title:
      "Qatar Financial Centre Regulatory Authority",

    scope:
      "Financial Services in or from the QFC",

    description:
      "The independent regulator responsible for financial services within its Qatar Financial Centre jurisdiction. Its public register provides information about authorised firms and their regulatory status.",

    official:
      "https://www.qfcra.com/public_registers/search-authorised-firms/",

    button:
      "Public Register",

    icon: ShieldCheck,
  },
];

function QatarRegulatorCards() {

  return (

    <div
      dir="ltr"
      className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-3"
    >

      {regulators.map((regulator) => {

        const Icon = regulator.icon;

        return (

          <div
            key={regulator.abbreviation}
            className="flex min-w-0 flex-col overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white"
          >

            <div className="h-1 bg-[#8a1538]" />

            <div className="flex flex-1 flex-col p-3.5 sm:p-4">

              <div className="flex items-start gap-3">

                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">

                  <Icon size={23} />

                </span>

                <div className="min-w-0 flex-1">

                  <div className="text-[23px] font-black leading-7 text-[#176ac8]">

                    {regulator.abbreviation}

                  </div>

                  <h3 className="!m-0 text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">

                    {regulator.title}

                  </h3>

                </div>

              </div>

              <div className="mt-3 rounded-lg bg-[#f5f8fc] p-2.5 text-center text-[10px] font-bold leading-6 text-slate-600 sm:text-[11px]">

                {regulator.scope}

              </div>

              <p className="!mb-0 mt-3 flex-1 text-[11px] leading-7 text-slate-600 sm:text-[12px]">

                {regulator.description}

              </p>

              <a
                href={regulator.official}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-2 text-center text-[11px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
              >

                {regulator.button}

                <ExternalLink size={13} />

              </a>

            </div>

          </div>

        );

      })}

    </div>

  );
}

/* =========================================================
   LICENSE SEARCH CARD
========================================================= */

function LicenseSearchCard() {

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

            Search broker names, licence numbers and
            legal entities to identify the financial
            regulators responsible for their services.

          </p>

        </div>

      </div>

      <div className="grid grid-cols-1 gap-2 px-4 pb-4 sm:grid-cols-2 sm:px-5 sm:pb-5">

        <Link
          href={LINKS.verifyLicense}
          className="flex min-h-[43px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-3 text-center text-[12px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50"
        >

          Broker Licence Verification Guide

          <ArrowRight size={15} />

        </Link>

        <Link
          href={LINKS.licenseSearch}
          className="flex min-h-[43px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-3 text-center text-[12px] font-black !text-white !no-underline hover:bg-[#1058a9]"
        >

          Search Broker Licences

          <Search size={15} />

        </Link>

      </div>

    </aside>

  );
}

/* =========================================================
   QATAR BROKER SHOWCASE
   DYNAMIC COUNTRY RANKINGS
========================================================= */

function QatarBrokerShowcase({
  rankings,
  title,
  description,
  compact = false,
}: {
  rankings: QatarRanking[];
  title: string;
  description: string;
  compact?: boolean;
}) {

  if (!rankings.length) {

    return null;

  }

  return (

    <aside
      dir="ltr"
      className="!my-7 overflow-hidden rounded-[18px] border border-[#d9e5f3] bg-[#f5f8fc]"
    >

      {/* HEADER */}

      <div className="relative overflow-hidden border-b border-[#dce6ef] bg-[#edf4fc] p-4 sm:p-5">

        <div className="absolute inset-y-0 left-0 w-1 bg-[#8a1538]" />

        <div className="flex items-center gap-3">

          <img
            src="https://flagcdn.com/qa.svg"
            alt="Qatar flag"
            width={52}
            height={32}
            className="!m-0 !h-[30px] !w-[48px] shrink-0 rounded object-cover"
          />

          <div className="min-w-0 flex-1">

            <h3 className="!m-0 text-[16px] font-black leading-7 text-[#102747] sm:text-[21px]">

              {title}

            </h3>

            <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

              {description}

            </p>

          </div>

        </div>

      </div>

      {/* BROKER CARDS */}

      <div
        className={`grid grid-cols-1 items-stretch gap-3 p-3 sm:p-4 ${
          rankings.length === 3
            ? "sm:grid-cols-3"
            : rankings.length === 2
              ? "sm:grid-cols-2"
              : "grid-cols-1"
        }`}
      >

        {rankings.map((row) => {

          const broker =
            normalizeBroker(row.brokers);

          if (!broker || !broker.slug) {

            return null;

          }

          const name =
            broker.name_en ||
            broker.name ||
            broker.slug;

          const reviewUrl =
            `/en/brokers/${broker.slug}`;

          const rating =
            row.country_rating ?? broker.rating;

          const ratingText =
            rating !== null &&
            Number.isFinite(Number(rating))
              ? Number(rating).toFixed(2)
              : "—";

          const deposit =
            broker.min_deposit !== null &&
            Number.isFinite(
              Number(broker.min_deposit)
            )
              ? `$${Number(
                  broker.min_deposit
                ).toLocaleString("en-US")}`
              : "Not specified";

          const platforms =
            (
              Array.isArray(broker.platforms)
                ? broker.platforms
                : typeof broker.platforms === "string"
                  ? broker.platforms.split(/[|,]/)
                  : []
            )
              .map((item) => item.trim())
              .filter(Boolean)
              .slice(0, 2)
              .join(" • ") ||
            "See review";

          return (

            <div
              key={broker.id}
              className="group relative flex min-w-0 flex-col overflow-hidden rounded-[15px] border border-slate-200 bg-white p-3 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md sm:p-4"
            >

              {/* RANK POSITION */}

              <div className="flex items-center justify-between gap-2">

                <span className="rounded-md border border-[#8a1538]/15 bg-[#8a1538]/5 px-2 py-1 text-[10px] font-black text-[#8a1538]">

                  Rank #{row.rank_position}

                </span>

                <span className="text-[10px] font-medium text-slate-400">

                  Qatar Ranking

                </span>

              </div>

              {/* LOGO AND RATING */}

              <div
                className={`mt-3 flex items-center justify-between gap-3 ${
                  compact
                    ? "lg:flex-row"
                    : "sm:flex-col sm:items-stretch"
                }`}
              >

                <Link
                  href={reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Read the ${name} broker review`}
                  className={`flex min-w-0 flex-1 items-center justify-center overflow-hidden ${
                    compact
                      ? "h-[90px]"
                      : "h-[82px] sm:h-[105px] sm:w-full sm:flex-none"
                  }`}
                >

                  {broker.logo ? (

                    <img
                      src={broker.logo}
                      alt={`${name} broker logo`}
                      loading="lazy"
                      className="!m-0 !block !h-[65px] !w-[160px] !max-w-full !rounded-none object-contain scale-[1.6] transition-transform duration-200 group-hover:scale-[1.7] sm:!h-[80px] sm:!w-[185px]"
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

                <div
                  className={`flex min-h-[68px] w-[88px] shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] p-2 text-center ${
                    compact
                      ? ""
                      : "sm:w-full"
                  }`}
                >

                  <div
                    dir="ltr"
                    className="flex items-center justify-center gap-1 text-[25px] font-black leading-none text-[#176ac8] sm:text-[28px]"
                  >

                    {ratingText}

                    <span className="text-[17px] text-amber-500">

                      ★

                    </span>

                  </div>

                  <div className="mt-2 text-[10px] font-bold leading-5 text-slate-500">

                    {row.country_rating !== null
                      ? "Qatar Rating"
                      : "Overall Rating"}

                  </div>

                </div>

              </div>

              {/* BROKER NAME */}

              <Link
                href={reviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="mt-3 block text-center text-[16px] font-black text-[#102747] !no-underline transition hover:text-[#176ac8]"
              >

                {name}

              </Link>

              {/* ACCOUNT INFORMATION */}

              <div className="mt-3 grid grid-cols-2 gap-2">

                <div className="rounded-lg border border-slate-100 bg-[#f5f8fc] p-2.5 text-center">

                  <div className="text-[10px] font-bold leading-5 text-slate-500">

                    Listed Min. Deposit

                  </div>

                  <div
                    dir="ltr"
                    className="mt-1 text-[16px] font-black text-[#102747]"
                  >

                    {deposit}

                  </div>

                </div>

                <div className="rounded-lg border border-slate-100 bg-[#f5f8fc] p-2.5 text-center">

                  <div className="text-[10px] font-bold leading-5 text-slate-500">

                    Trading Platforms

                  </div>

                  <div
                    dir="ltr"
                    className="mt-1 break-words text-[11px] font-black leading-6 text-[#102747]"
                  >

                    {platforms}

                  </div>

                </div>

              </div>

              {/* CTA BUTTON */}

              <div className="mt-auto pt-3">

                <Link
                  href={reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-2 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
                >

                  Review & Account Conditions

                  <ArrowRight size={15} />

                </Link>

              </div>

            </div>

          );

        })}

      </div>

      {/* INTERNAL CTAS */}

      <div className="grid grid-cols-1 gap-2 px-3 pb-3 sm:grid-cols-2 sm:px-4 sm:pb-4">

        <Link
          href={LINKS.qatarBrokers}
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-3 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50"
        >

          Best Forex Brokers in Qatar

          <ArrowRight size={16} />

        </Link>

        <Link
          href={LINKS.compare}
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-3 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50"
        >

          Compare Forex Brokers

          <ArrowLeftRight size={16} />

        </Link>

      </div>

      {/* DISCLOSURE */}

      <div className="border-t border-[#dce6ef] px-4 py-3 text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        Brokers are displayed according to Broker Alarab's
        Qatar rankings, not an official list of locally
        authorised financial institutions.

        General account conditions, minimum deposits
        and trading platforms may differ according to
        the legal entity available to each client.

        Verify the provider's eligibility to offer services
        in Qatar before opening an account.

        Broker Alarab may receive compensation through
        certain commercial referral links.

      </div>

    </aside>

  );
}

/* =========================================================
   QATARI CITIZENS AND EXPAT RESIDENTS
========================================================= */

const residencyProfiles = [
  {
    title: "Qatari Citizens",

    subtitle: "Local Nationals",

    icon: CreditCard,

    items: [
      "A valid Qatar national ID card.",
      "Passport, if requested by the broker.",
      "Accepted proof of residential address.",
      "Employment, income and source-of-funds information.",
      "An eligible payment method in the account holder's name.",
    ],
  },
  {
    title: "Expats Living in Qatar",

    subtitle: "Foreign Residents",

    icon: Globe2,

    items: [
      "A valid Qatar ID (QID), where accepted.",
      "Passport issued by your country of nationality.",
      "Proof of Qatar residency or residential address.",
      "Nationality and tax residency information.",
      "Employment and source-of-funds information when required.",
    ],
  },
];

function ResidencyCards() {

  return (

    <div
      dir="ltr"
      className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2"
    >

      {residencyProfiles.map((profile) => {

        const Icon = profile.icon;

        return (

          <div
            key={profile.title}
            className="flex flex-col overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white"
          >

            <div className="flex items-center gap-3 border-b border-blue-100 bg-[#edf4fc] p-4">

              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">

                <Icon size={24} />

              </span>

              <div className="min-w-0 flex-1">

                <h3 className="!m-0 text-[15px] font-black leading-7 text-[#102747] sm:text-[17px]">

                  {profile.title}

                </h3>

                <div className="text-[10px] text-slate-500">

                  {profile.subtitle}

                </div>

              </div>

            </div>

            <div className="flex-1 space-y-3 p-4">

              {profile.items.map((item) => (

                <div
                  key={item}
                  className="flex items-start gap-2.5"
                >

                  <CheckCircle2
                    size={17}
                    className="mt-1 shrink-0 text-[#176ac8]"
                  />

                  <span className="text-[12px] font-medium leading-7 text-slate-600 sm:text-[13px]">

                    {item}

                  </span>

                </div>

              ))}

            </div>

          </div>

        );

      })}

    </div>

  );
}

/* =========================================================
   ACCOUNT OPENING STEPS
========================================================= */

const registrationSteps = [
  {
    title: "Choose a Financial Service Provider",

    description:
      "Verify the broker's legal entity, regulatory permissions, authorised financial activities and eligibility to provide services to Qatar residents.",

    icon: ShieldCheck,
  },
  {
    title: "Complete Your Personal Information",

    description:
      "Enter accurate personal details, select Qatar as your country of residence if you live there, and provide your actual nationality.",

    icon: UserRound,
  },
  {
    title: "Verify Your Identity and Residency",

    description:
      "Submit your Qatar ID, passport and accepted proof of address according to the broker's documentation requirements.",

    icon: CreditCard,
  },
  {
    title: "Select a Trading Account",

    description:
      "Compare account types, trading platforms, base currencies, spreads, commissions and applicable leverage conditions.",

    icon: Layers3,
  },
  {
    title: "Review Funding and Withdrawal Conditions",

    description:
      "Complete the applicable verification and suitability requirements, and review payment methods, fees and withdrawal rules before funding the account.",

    icon: Wallet,
  },
];

function RegistrationSteps() {

  return (

    <div
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 bg-[#102747] p-4 sm:p-5">

        <BadgeCheck
          size={29}
          className="shrink-0 text-[#86c1ff]"
        />

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[17px] font-black leading-7 !text-white sm:text-[22px]">

            Open a Trading Account in Qatar in 5 Steps

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 !text-slate-300">

            From verifying the broker to reviewing account conditions

          </p>

        </div>

      </div>

      <div className="divide-y divide-[#e5edf5]">

        {registrationSteps.map((step, index) => {

          const Icon = step.icon;

          return (

            <div
              key={step.title}
              className="flex items-start gap-3 p-4 odd:bg-white even:bg-[#f5f8fc] sm:gap-4 sm:p-5"
            >

              <div
                dir="ltr"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#176ac8] text-[14px] font-black text-white"
              >

                {String(index + 1).padStart(2, "0")}

              </div>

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
   QATARI RIYAL AND US DOLLAR
========================================================= */

const QAR_PER_USD = 3.64;

const depositExamples = [
  50,
  100,
  250,
  500,
  1000,
  5000,
];

function CurrencyComparison() {

  return (

    <figure
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white"
    >

      <div className="border-b border-[#dce6ef] bg-[#f5f8fc] p-4 text-center sm:p-5">

        <h3 className="!m-0 text-[17px] font-black text-[#102747] sm:text-[22px]">

          Qatari Riyal vs US Dollar

        </h3>

        <p className="!mb-0 mt-2 text-[11px] leading-6 text-slate-500 sm:text-[12px]">

          Official exchange rate peg under Qatar Central Bank's monetary policy

        </p>

      </div>

      <div className="grid grid-cols-2 gap-3 p-3 sm:p-5">

        <div className="rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center">

          <img
            src="https://flagcdn.com/us.svg"
            alt="United States flag"
            width={52}
            height={33}
            className="!m-0 mx-auto !inline-block !h-[30px] !w-[48px] rounded object-cover"
          />

          <div className="mt-3 text-[11px] font-bold text-slate-500 sm:text-[12px]">

            US Dollar

          </div>

          <div
            dir="ltr"
            className="mt-2 text-[34px] font-black leading-none text-[#176ac8] sm:text-[46px]"
          >

            $1

          </div>

          <div className="mt-3 text-[11px] font-black text-[#102747]">

            USD

          </div>

        </div>

        <div className="rounded-xl border border-[#8a1538]/15 bg-[#8a1538]/5 p-4 text-center">

          <img
            src="https://flagcdn.com/qa.svg"
            alt="Qatar flag"
            width={52}
            height={33}
            className="!m-0 mx-auto !inline-block !h-[30px] !w-[48px] rounded object-cover"
          />

          <div className="mt-3 text-[11px] font-bold text-slate-500 sm:text-[12px]">

            Qatari Riyal

          </div>

          <div
            dir="ltr"
            className="mt-2 text-[34px] font-black leading-none text-[#8a1538] sm:text-[46px]"
          >

            3.64

          </div>

          <div className="mt-3 text-[11px] font-black text-[#8a1538]">

            QAR

          </div>

        </div>

      </div>

      <div className="px-3 pb-3 sm:px-5 sm:pb-5">

        <div className="overflow-hidden rounded-xl border border-slate-200">

          <table
            dir="ltr"
            className="!m-0 !w-full table-fixed border-collapse !text-center text-[12px] sm:text-[14px]"
          >

            <thead>

              <tr className="bg-[#102747]">

                <th
                  scope="col"
                  className="px-3 py-3 !text-center font-black !text-white"
                >

                  Amount in USD

                </th>

                <th
                  scope="col"
                  className="px-3 py-3 !text-center font-black !text-white"
                >

                  Equivalent in QAR

                </th>

              </tr>

            </thead>

            <tbody>

              {depositExamples.map((amount) => (

                <tr
                  key={amount}
                  className="border-b border-slate-100 last:border-b-0 odd:bg-white even:bg-[#f5f8fc]"
                >

                  <td
                    dir="ltr"
                    className="px-3 py-3 !text-center font-black text-[#176ac8]"
                  >

                    ${amount.toLocaleString("en-US")}

                  </td>

                  <td
                    dir="ltr"
                    className="px-3 py-3 !text-center font-black text-[#8a1538]"
                  >

                    {(amount * QAR_PER_USD).toLocaleString(
                      "en-US",
                      {
                        maximumFractionDigits: 2,
                      }
                    )}

                    {" "}QAR

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

      <figcaption className="border-t border-slate-200 bg-[#f8fafc] px-4 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        Illustrative currency conversions based on the official
        exchange rate peg. Bank charges, payment provider fees
        and currency conversion costs are not included.

        These amounts are not recommended trading deposits.

      </figcaption>

    </figure>

  );
}

/* =========================================================
   PAYMENT METHODS
========================================================= */

const paymentMethods = [
  {
    title: "Bank Transfers",

    description:
      "Local or international bank transfers may be available depending on the financial institution and broker. Transfer charges and intermediary bank fees may apply.",

    icon: Landmark,
  },
  {
    title: "Debit and Credit Cards",

    description:
      "Some brokers may accept Visa or Mastercard payments, subject to the issuing bank's policies and availability under the relevant legal entity.",

    icon: CreditCard,
  },
  {
    title: "Electronic Wallets",

    description:
      "Supported electronic wallets vary according to the broker and country of residence. Deposit and withdrawal options may not be identical.",

    icon: Wallet,
  },
  {
    title: "Currency Conversion",

    description:
      "When funding a USD trading account using a QAR payment method, check the applicable exchange rate and any additional conversion charges.",

    icon: ArrowLeftRight,
  },
];

function PaymentCards() {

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
            className="rounded-[14px] border border-[#dce6ef] bg-white p-4"
          >

            <div className="flex items-center gap-3">

              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">

                <Icon size={24} />

              </span>

              <h3 className="!m-0 text-[14px] font-black leading-7 text-[#102747] sm:text-[16px]">

                {item.title}

              </h3>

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
   ACCOUNT TYPES
========================================================= */

const accountOptions = [
  {
    title: "Standard Account",

    abbreviation: "STD",

    description:
      "Generally uses a spread-based pricing model. Review commissions, execution conditions and any additional trading charges.",

    href: LINKS.standard,

    button: "Explore Standard Accounts",
  },
  {
    title: "Raw Spread Account",

    abbreviation: "RAW",

    description:
      "May offer narrower spreads alongside a separate commission. Compare the total transaction cost rather than the advertised spread alone.",

    href: LINKS.raw,

    button: "Explore Raw Spread Accounts",
  },
  {
    title: "Cent Account",

    abbreviation: "CENT",

    description:
      "May provide greater flexibility in position sizing, depending on the broker's contract specifications. Leverage and trading risks still apply.",

    href: LINKS.cent,

    button: "Explore Cent Accounts",
  },
  {
    title: "Islamic Trading Account",

    abbreviation: "ISL",

    description:
      "Some brokers provide accounts without conventional overnight swap charges, subject to eligibility, alternative administrative fees and instrument restrictions.",

    href: LINKS.compareAccounts,

    button: "Compare Account Conditions",
  },
];

function AccountOptions() {

  return (

    <div
      dir="ltr"
      className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2"
    >

      {accountOptions.map((account) => (

        <div
          key={account.abbreviation}
          className="flex min-w-0 flex-col rounded-[14px] border border-[#dce6ef] bg-[#f7faff] p-4"
        >

          <div className="flex items-center gap-3">

            <span
              dir="ltr"
              className="flex h-11 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[11px] font-black text-[#176ac8]"
            >

              {account.abbreviation}

            </span>

            <h3 className="!m-0 text-[14px] font-black leading-7 text-[#102747] sm:text-[16px]">

              {account.title}

            </h3>

          </div>

          <p className="!mb-0 mt-3 flex-1 text-[11px] leading-7 text-slate-600 sm:text-[12px]">

            {account.description}

          </p>

          <Link
            href={account.href}
            className="mt-3 flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-blue-100 bg-white px-2 text-center text-[11px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:text-[12px]"
          >

            {account.button}

            <ArrowRight size={14} />

          </Link>

        </div>

      ))}

    </div>

  );
}

/* =========================================================
   RELATED TOOLS AND COMPARISON CARDS
========================================================= */

const actionItems = [
  {
    title: "Compare Trading Accounts",

    description:
      "Compare account spreads, commissions, trading platforms and minimum deposit requirements.",

    href: LINKS.compareAccounts,

    icon: Layers3,
  },
  {
    title: "Lowest Spread Forex Brokers",

    description:
      "Explore available spread data and compare forex trading costs.",

    href: LINKS.lowestSpread,

    icon: TrendingUp,
  },
  {
    title: "Forex Market Trading Hours",

    description:
      "View global trading sessions according to your local time zone.",

    href: LINKS.marketHours,

    icon: Clock3,
  },
  {
    title: "Gold Trading Brokers",

    description:
      "Explore brokers and account conditions for trading gold and related instruments.",

    href: LINKS.gold,

    icon: Coins,
  },
];

function ActionCards() {

  return (

    <div
      dir="ltr"
      className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2"
    >

      {actionItems.map((item) => {

        const Icon = item.icon;

        return (

          <Link
            key={item.href}
            href={item.href}
            className="group flex min-w-0 items-center gap-3 rounded-[14px] border border-[#dce6ef] bg-[#f7faff] p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:p-4"
          >

            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">

              <Icon size={23} />

            </span>

            <div className="min-w-0 flex-1">

              <h3 className="!m-0 text-[13px] font-black leading-6 text-[#102747] sm:text-[15px]">

                {item.title}

              </h3>

              <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">

                {item.description}

              </p>

            </div>

            <ArrowRight
              size={17}
              className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-[#176ac8]"
            />

          </Link>

        );

      })}

    </div>

  );
}

/* =========================================================
   SECURITY CHECKLIST
========================================================= */

const securityChecklist = [
  "Verify the broker's legal name and financial licence number.",
  "Check permitted activities and eligibility to provide services in Qatar.",
  "Identify the legal entity responsible for holding client funds.",
  "Confirm suitable deposit and withdrawal methods before funding.",
  "Compare spreads, commissions and leverage conditions.",
  "Avoid providers promising guaranteed trading returns.",
];

function SecurityChecklist() {

  return (

    <div
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#edf4fc] p-4">

        <ShieldCheck
          size={25}
          className="shrink-0 text-[#176ac8]"
        />

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[16px] font-black leading-7 text-[#102747] sm:text-[20px]">

            Forex Trading Account Checklist

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500">

            Review these conditions before transferring funds to a broker.

          </p>

        </div>

      </div>

      <div className="divide-y divide-slate-100 px-4 sm:px-5">

        {securityChecklist.map((item) => (

          <label
            key={item}
            className="flex cursor-pointer items-start gap-3 py-3.5"
          >

            <input
              type="checkbox"
              aria-label={item}
              className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#176ac8]"
            />

            <span className="min-w-0 flex-1 text-[12px] font-medium leading-7 text-slate-700 sm:text-[13px]">

              {item}

            </span>

          </label>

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
      "Is forex trading legal in Qatar?",

    answer:
      "Financial services in Qatar are subject to regulatory frameworks that depend on the activity and legal entity involved. An overseas forex licence or the ability to register as a Qatar resident does not automatically establish local authorisation. Verify whether the financial institution is permitted to provide the relevant product or service to you.",
  },
  {
    question:
      "How do I open a forex trading account in Qatar?",

    answer:
      "Start by verifying the broker's regulatory status and eligibility to offer services. Complete the registration process using accurate personal and residency information, provide the required identification documents and review available account types, trading platforms and payment conditions before funding the account.",
  },
  {
    question:
      "Can expats living in Qatar open a forex trading account?",

    answer:
      "Expatriates may apply to eligible financial institutions that accept their nationality and country of residence. Account approval depends on applicable regulatory requirements, product eligibility and verification procedures. A Qatar ID, passport, proof of address and additional financial information may be requested.",
  },
  {
    question:
      "Can I open a forex trading account using my Qatar ID?",

    answer:
      "Some financial institutions may accept a valid Qatar ID (QID) as proof of identity. Additional documents, including a passport, proof of residency, address verification or source-of-funds information, may also be required. Documentation requirements vary according to the broker and its legal entity.",
  },
  {
    question:
      "What is the minimum deposit for forex trading in Qatar?",

    answer:
      "There is no universal minimum deposit applicable to every forex account in Qatar. The amount depends on the broker, account type, legal entity and payment method. For illustrative currency conversions, the Qatari riyal is pegged to the US dollar at QAR 3.64 per USD, before applicable transaction charges.",
  },
  {
    question:
      "Can I open a forex trading account in Qatari riyals?",

    answer:
      "This depends on the base account currencies offered by the broker's relevant legal entity. Depositing funds from a QAR bank account does not necessarily mean the trading account itself is denominated in Qatari riyals. The deposited funds may be converted into USD or another supported account currency.",
  },
  {
    question:
      "Are Islamic forex trading accounts available in Qatar?",

    answer:
      "Some eligible forex brokers offer swap-free accounts under specific conditions. Check the available instruments, eligibility rules, holding periods and alternative administrative charges. An Islamic or swap-free account label does not by itself establish that every transaction complies with Islamic finance principles.",
  },
  {
    question:
      "Is an international forex broker licence sufficient for trading in Qatar?",

    answer:
      "An international financial licence alone does not establish that a broker is authorised to offer financial services in Qatar. Verify the legal entity named in your client agreement, its regulatory permissions, the product offered and the relevant complaint or dispute resolution arrangements.",
  },
];

/* =========================================================
   OFFICIAL SOURCES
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
   MAIN ARTICLE PAGE
========================================================= */

export default async function ForexTradingQatarPageEN() {

  const brokers =
    await getQatarBrokers();

  const primaryBrokers =
    brokers.slice(0, 3);

  const secondaryBrokers =
    brokers.slice(3, 5);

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

            Forex trading in Qatar attracts both
            Qatari citizens and expatriates interested
            in global currency markets, gold and
            other financial instruments.

            Whether you live in Doha or elsewhere
            in Qatar, opening a trading account
            involves understanding the applicable
            financial regulations, broker eligibility
            and account requirements.

          </Paragraph>

          <Paragraph>

            This{" "}

            <Strong>Broker Alarab</Strong>

            {" "}guide explains how to open a forex
            trading account in Qatar, including
            identification documents, Qatar ID
            verification, regulatory authorities,
            QAR funding arrangements and how
            to compare forex brokers and trading
            account conditions.

          </Paragraph>

        </>

      }

    >

      {/* =====================================================
          FOREX TRADING IN QATAR
      ====================================================== */}

      <ArticleSection
        id="forex-in-qatar"
        eyebrow="Qatar Forex Trading Guide"
        title="How to Start Forex Trading in Qatar"
      >

        <Paragraph>

          The foreign exchange market allows
          participants to trade global currencies
          such as the US dollar, euro and British
          pound.

          Some brokerage platforms also provide
          access to gold, oil, stock indices and
          other instruments through contracts
          for difference (CFDs).

          These products differ from directly
          purchasing and owning financial assets.

        </Paragraph>

        <QatarOverview />

        <Paragraph>

          Before opening an account, Qatar residents
          should verify whether the financial
          institution is eligible to offer the
          relevant services and review the account
          conditions, fees and associated trading risks.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          QATAR FINANCIAL REGULATION
      ====================================================== */}

      <ArticleSection
        id="qatar-regulation"
        eyebrow="Financial Regulation and Broker Licensing"
        title="Is Forex Trading Legal in Qatar?"
      >

        <Paragraph>

          Financial services in Qatar operate
          under regulatory frameworks that vary
          according to the financial activity
          and the legal entity providing the service.

          A broker's international registration
          or acceptance of Qatar residents during
          online registration does not automatically
          establish authorisation to offer financial
          products within Qatar.

        </Paragraph>

        <SubHeading>

          Who Regulates Financial Services in Qatar?

        </SubHeading>

        <QatarRegulatorCards />

        <SubHeading>

          Qatar Financial Licences vs International Forex Licences

        </SubHeading>

        <DataTable
          headers={[
            "Type of Authorisation",
            "What You Should Verify",
          ]}
          rows={[
            [
              "Local Financial Licence",
              "The relevant regulator, permitted financial activities and authorised products.",
            ],
            [
              "International Financial Licence",
              "The broker's legal entity and eligibility to provide services to Qatar residents.",
            ],
            [
              "Marketing or Client Introduction",
              "The identity of the institution responsible for executing transactions and holding client funds.",
            ],
            [
              "Commercial Registration",
              "A commercial registration alone does not establish authorisation to provide regulated brokerage services.",
            ],
          ]}
          caption="Verify the specific regulatory permissions rather than relying only on the name of a regulator or the existence of a licence."
        />

        <Note title="International Regulation Is Not the Same as Local Authorisation">

          A brokerage group may operate through
          several internationally regulated
          legal entities.

          Your account may be assigned to a
          different entity from the one advertised
          on the broker's website.

          Check the company named in your client
          agreement, its permitted activities
          and the relevant financial regulator.

        </Note>

        <LicenseSearchCard />

      </ArticleSection>

      {/* =====================================================
          PRIMARY QATAR BROKER GROUP
      ====================================================== */}

      <ArticleSection
        id="qatar-brokers"
        eyebrow="Forex Brokers and Trading Accounts"
        title="How to Choose a Forex Broker in Qatar"
      >

        <Paragraph>

          When comparing forex brokers in Qatar,
          consider financial regulation, trading
          costs, account types, available platforms,
          minimum deposits and withdrawal conditions.

          Broker Alarab provides detailed broker
          reviews and comparison tools to help
          traders research these factors before
          selecting a financial service provider.

        </Paragraph>

        <QatarBrokerShowcase
          rankings={primaryBrokers}
          title="Forex Brokers in Our Qatar Rankings"
          description="Explore highly ranked brokers in our Qatar directory and compare account conditions, platforms and trading costs."
        />

        {primaryBrokers.length === 0 && (

          <Paragraph>

            Explore our{" "}

            <InternalLink href={LINKS.qatarBrokers}>

              Qatar forex broker rankings

            </InternalLink>

            {" "}to research available broker
            reviews, trading account conditions
            and regulatory information.

          </Paragraph>

        )}

        <Paragraph>

          Inclusion in our Qatar rankings does
          not establish that a broker holds a
          local Qatar financial licence or is
          eligible to serve every resident.

          Always verify the applicable legal
          entity, product availability and account
          eligibility before registering.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          QATAR CITIZENS AND EXPAT RESIDENTS
      ====================================================== */}

      <ArticleSection
        id="account-requirements"
        eyebrow="Identity Verification and Qatar Residency"
        title="Forex Trading Account Requirements for Qatar Citizens and Expats"
      >

        <Paragraph>

          Forex account opening requirements
          vary according to the financial
          institution, nationality, country
          of residence and type of account.

          Brokers may request identification,
          residential address documents and
          information about employment, income,
          financial experience and source of funds.

        </Paragraph>

        <ResidencyCards />

        <SubHeading>

          Can You Open a Forex Account with a Qatar ID?

        </SubHeading>

        <Paragraph>

          A Qatar ID, commonly referred to as
          a QID, may be accepted as an identity
          verification document by some financial
          institutions.

          Depending on the broker's requirements,
          you may also need to submit a passport,
          evidence of Qatar residency or an
          accepted proof of residential address.

        </Paragraph>

        <Note title="Nationality and Country of Residence Are Different">

          If you are an expatriate living in Qatar,
          provide your actual nationality and select
          Qatar as your country of residence.

          Do not use an incorrect address or
          country of residence to bypass the
          financial institution's geographical
          restrictions or eligibility requirements.

        </Note>

      </ArticleSection>

      {/* =====================================================
          ACCOUNT OPENING STEPS
      ====================================================== */}

      <ArticleSection
        id="registration-steps"
        eyebrow="Registration and Account Verification"
        title="How to Open a Forex Trading Account in Qatar"
      >

        <Paragraph>

          After verifying the financial institution
          and its regulatory permissions, account
          applications are generally completed
          through the broker's official website
          or mobile application.

          Documentation and verification requirements
          may differ between financial institutions.

        </Paragraph>

        <RegistrationSteps />

        <Paragraph>

          Completing online registration or identity
          verification does not necessarily mean
          that every eligibility requirement has
          been satisfied.

          Review your client agreement, trading
          account terms and applicable restrictions
          before depositing funds or trading.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          QATAR CURRENCY
      ====================================================== */}

      <ArticleSection
        id="qar-usd"
        eyebrow="Qatari Riyal and US Dollar"
        title="Can You Open a Forex Trading Account in Qatari Riyals?"
      >

        <Paragraph>

          The US dollar is one of the commonly
          offered base currencies for international
          forex trading accounts.

          Under Qatar Central Bank's exchange rate
          policy, the Qatari riyal is pegged to
          the US dollar at{" "}

          <Strong>

            QAR 3.64 per USD.

          </Strong>

        </Paragraph>

        <CurrencyComparison />

        <SubHeading>

          Deposit Currency vs Trading Account Base Currency

        </SubHeading>

        <Paragraph>

          When you fund a USD-denominated trading
          account from a bank account or payment
          card denominated in Qatari riyals,
          your funds may be converted into USD
          during the payment process.

          This does not mean that the trading
          account itself supports QAR as its
          base currency.

          Check the available account currencies
          and any currency conversion costs
          charged by the broker or payment provider.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          DEPOSITS AND WITHDRAWALS
      ====================================================== */}

      <ArticleSection
        id="payments"
        eyebrow="Funding Your Trading Account"
        title="Forex Deposits and Withdrawals in Qatar"
      >

        <Paragraph>

          Forex payment methods available to
          Qatar residents vary depending on the
          broker, legal entity and payment
          service providers.

          Some transactions may also be subject
          to restrictions imposed by the bank
          or card issuer.

        </Paragraph>

        <PaymentCards />

        <SubHeading>

          What Is the Minimum Deposit for Forex Trading in Qatar?

        </SubHeading>

        <Paragraph>

          There is no universal minimum deposit
          for forex trading accounts in Qatar.

          Deposit requirements vary according to
          the broker, account type, payment method
          and the relevant legal entity.

          A broker's minimum deposit should not
          be interpreted as an appropriate or
          recommended amount of trading capital.

        </Paragraph>

        <Paragraph>

          Before funding an account, review how
          deposited funds and trading profits
          can be withdrawn.

          Our guide on{" "}

          <InternalLink href={LINKS.withdrawals}>

            how to withdraw money from a trading account

          </InternalLink>

          {" "}explains withdrawal procedures,
          processing times, fees and common
          reasons for rejected withdrawal requests.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          TRADING ACCOUNT TYPES
      ====================================================== */}

      <ArticleSection
        id="account-types"
        eyebrow="Forex Account Types and Trading Platforms"
        title="Which Forex Trading Account Types Are Available to Qatar Residents?"
      >

        <Paragraph>

          International forex brokers offer
          different account structures based
          on pricing models, contract sizes,
          minimum deposits and leverage conditions.

          Account names and specifications vary
          between providers, and availability
          depends on the relevant legal entity.

        </Paragraph>

        <AccountOptions />

        <SubHeading>

          Islamic Forex Trading Accounts in Qatar

        </SubHeading>

        <Paragraph>

          Some forex brokers offer accounts
          without conventional overnight swap
          charges, commonly described as Islamic
          or swap-free trading accounts.

          Review eligibility, supported instruments,
          holding periods and any alternative
          administrative fees.

          A swap-free account label does not
          establish that every transaction complies
          with Islamic finance principles.

        </Paragraph>

        <Paragraph>

          Learn more about forex pricing models
          in our{" "}

          <InternalLink href={LINKS.standardRaw}>

            Standard vs Raw Spread account guide

          </InternalLink>

          {" "}or use our{" "}

          <InternalLink href={LINKS.compareAccounts}>

            trading account comparison tool

          </InternalLink>

          {" "}to explore differences in account
          costs and trading conditions.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          QATAR STOCK EXCHANGE VS FOREX
      ====================================================== */}

      <ArticleSection
        id="qatar-stocks-vs-forex"
        eyebrow="Local and International Financial Markets"
        title="Qatar Stock Exchange vs Forex Trading: What Is the Difference?"
      >

        <Paragraph>

          Investing in listed shares on the
          Qatar Stock Exchange differs from
          trading international currencies and
          CFDs in terms of asset ownership,
          product structure, execution and risk.

        </Paragraph>

        <DataTable
          headers={[
            "Comparison",
            "Qatar Stock Exchange",
            "Forex and CFDs",
          ]}
          rows={[
            [
              "Financial Assets",
              "Listed Qatari company shares",
              "Currencies, commodities, indices and other instruments",
            ],
            [
              "Asset Ownership",
              "Direct ownership when purchasing shares",
              "No ownership of the underlying asset in CFDs",
            ],
            [
              "Trading Currency",
              "Generally QAR",
              "Depends on the account and financial instrument",
            ],
            [
              "Trading Hours",
              "Local exchange trading sessions",
              "Depends on the market and instrument",
            ],
            [
              "Leverage",
              "Subject to the applicable service and regulations",
              "Depends on the broker, product and regulatory framework",
            ],
            [
              "Main Risks",
              "Share price volatility and company-specific risks",
              "Market volatility and leveraged trading risks",
            ],
          ]}
          caption="A general comparison of direct equity investment and forex or CFD trading. It is not a recommendation to choose either market."
        />

        <Paragraph>

          Traders in Qatar may also be interested
          in global commodities such as gold
          and crude oil.

          Our{" "}

          <InternalLink href={LINKS.goldBeginners}>

            gold trading guide for beginners

          </InternalLink>

          {" "}explains the different ways gold
          can be traded and the associated
          financial risks.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECONDARY BROKER GROUP AND COMPARISONS
      ====================================================== */}

      <ArticleSection
        id="broker-comparison"
        eyebrow="Forex Broker and Account Comparisons"
        title="Comparing Forex Brokers and Trading Accounts in Qatar"
      >

        <Paragraph>

          Choosing a forex broker involves more
          than finding the lowest advertised
          spread or minimum deposit.

          Financial regulation, the responsible
          legal entity, trading costs, withdrawal
          conditions and client money arrangements
          are also important considerations.

        </Paragraph>

        <QatarBrokerShowcase
          rankings={secondaryBrokers}
          title="Additional Forex Brokers to Compare"
          description="Explore more brokers from our Qatar rankings and review their account specifications and trading conditions."
          compact={true}
        />

        <SecurityChecklist />

        <ActionCards />

        <Note title="Broker Alarab's Conclusion">

          Whether you are a Qatari citizen or
          an expatriate living in Qatar, start
          by verifying the financial institution's
          regulatory permissions and eligibility
          to offer the relevant services.

          Compare account types, trading costs,
          platforms and payment conditions before
          deciding whether to fund an account.

          Do not rely solely on broker ratings,
          promotional offers or advertising claims
          when selecting a financial service provider.

        </Note>

        <Paragraph>

          For further research, explore our{" "}

          <InternalLink href={LINKS.qatarBrokers}>

            best forex brokers in Qatar

          </InternalLink>

          {" "}directory and detailed account
          comparisons.

          You can also read our guide on{" "}

          <InternalLink href={LINKS.scamBrokers}>

            how to identify forex broker scams

          </InternalLink>

          {" "}before transferring funds to
          a financial institution.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          FREQUENTLY ASKED QUESTIONS
      ====================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Questions and Answers"
        title="Frequently Asked Questions About Forex Trading in Qatar"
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
        eyebrow="Official References"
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

              {" "}This article is provided for
              educational and informational purposes
              only and does not constitute financial
              or legal advice or a recommendation
              to open a trading account.

              Account eligibility, financial products,
              fees and trading conditions vary
              according to the country of residence,
              broker and relevant legal entity.

              Leveraged forex and CFD trading involves
              significant financial risk and may
              result in the loss of invested capital.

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