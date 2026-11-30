import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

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

/* =========================================================
   BROKER ALARAB
   ENGLISH ARTICLE — FOREX LEGALITY IN SAUDI ARABIA
========================================================= */

const SLUG = "is-forex-trading-legal-in-saudi-arabia";

const HERO_IMAGE =
  "/articles/is-forex-trading-legal-in-saudi-arabia.webp";

const CATEGORY = "Trading Guides";

const CATEGORY_HREF =
  "/en/articles/category/forex-trading-guides-by-country";

const ARTICLE = {
  title:
    "Is Forex Trading Legal in Saudi Arabia? Regulations and Licensing Guide",

  seoTitle:
    "Is Forex Trading Legal in Saudi Arabia?",

  shortTitle:
    "Is Forex Trading Legal in Saudi Arabia?",

  description:
    "Learn about the legal status of forex trading in Saudi Arabia, the roles of CMA and SAMA, international broker licences, and how to verify forex brokers.",

  heroDescription:
    "A practical guide to the regulatory framework for forex trading in Saudi Arabia, international forex brokers, financial licences, and the essential checks traders should complete before opening an account.",

  category: CATEGORY,

  subcategory: CATEGORY,

  author: "Broker Alarab Editorial Team",

  published: "2026-11-29",

  modified: "2026-11-29",

  heroAlt:
    "Forex trading legality in Saudi Arabia and the financial regulations and licensing requirements applicable to international forex brokers",

  heroCaption:
    "Broker Alarab's guide to understanding forex trading regulations and financial licensing in Saudi Arabia.",
};

/* =========================================================
   SEO METADATA
========================================================= */

const ARTICLE_KEYWORDS = [
  "is forex trading legal in Saudi Arabia",
  "is forex trading allowed in Saudi Arabia",
  "is forex trading banned in Saudi Arabia",
  "forex trading Saudi Arabia",
  "Saudi Arabia forex regulations",
  "forex trading laws Saudi Arabia",
  "forex brokers Saudi Arabia",
  "regulated forex brokers Saudi Arabia",
  "Saudi Arabia forex broker licence",
  "international forex brokers Saudi Arabia",
  "Saudi Central Bank forex regulations",
  "SAMA forex trading",
  "CMA Saudi Arabia forex",
  "forex trading for Saudi residents",
  "is CFD trading legal in Saudi Arabia",
  "foreign forex brokers Saudi Arabia",
  "how to verify a forex broker licence",
  "forex broker regulation Saudi Arabia",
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

  tags: ARTICLE_KEYWORDS,
  keywords: ARTICLE_KEYWORDS,

  about: [
    {
      "@type": "Thing",
      name: "Foreign Exchange Trading",
    },
    {
      "@type": "Thing",
      name: "Saudi Arabian Financial Regulation",
    },
    {
      "@type": "Organization",
      name: "Saudi Central Bank",
      url: "https://www.sama.gov.sa",
    },
    {
      "@type": "Organization",
      name: "Capital Market Authority Saudi Arabia",
      url: "https://cma.gov.sa",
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
    id: "forex-legality",
    label: "Is Forex Trading Legal in Saudi Arabia?",
  },
  {
    id: "regulation",
    label: "How Is Forex Trading Regulated?",
  },
  {
    id: "international-brokers",
    label: "Trading With International Forex Brokers",
  },
  {
    id: "local-international-licenses",
    label: "Saudi vs International Financial Licences",
  },
  {
    id: "choose-broker",
    label: "How to Choose a Reliable Forex Broker",
  },
  {
    id: "broker-examples",
    label: "Examples of International Forex Brokers",
  },
  {
    id: "verify-license",
    label: "How to Verify a Forex Broker Licence",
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
    id: "sources",
    label: "Official Sources",
  },
];

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  saudiBrokers:
    "/en/best-brokers/saudi-arabia",

  saudiOpenAccount:
    "/en/articles/open-forex-account-saudi-arabia",

  licenses:
    "/en/licenses#license-search",

  brokers:
    "/en/brokers",

  compare:
    "/en/compare",

  scamBrokers:
    "/en/articles/how-to-detect-scam-brokers",

  fca:
    "/en/licenses/fca",

  asic:
    "/en/licenses/asic",

  cysec:
    "/en/licenses/cysec",

  sca:
    "/en/licenses/sca",
};

/* =========================================================
   OFFICIAL REGULATORY LINKS
========================================================= */

const OFFICIAL = {
  cma:
    "https://cma.gov.sa/en",

  sama:
    "https://www.sama.gov.sa/en-US/",

  samaCircular:
    "https://rulebook.sama.gov.sa/ar/شركات-تجارة-العملات-forex-غير-المقيمة-في-المملكة",

  samaInstructions:
    "https://rulebook.sama.gov.sa/ar/مزاولة-شركات-تجارة-العملات-غير-المقيمة-أعمال-مصرفية-في-المملكة-دون-ترخيص",

  cmaWarning:
    "https://cma.gov.sa/MediaCenter/PR/Pages/FOREX.aspx",

  cmaUnauthorized:
    "https://cma.gov.sa/Awareness/Pages/ForexN.aspx",
};

/* =========================================================
   FEATURED BROKERS
========================================================= */

const BROKER_SLUGS = [
  "capital-com",
  "xs",
  "oneroyal",
];

type ArticleBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | null;
};

async function getArticleBrokers(): Promise<ArticleBroker[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("brokers")
    .select(
      "slug, name, name_en, logo, rating"
    )
    .in("slug", BROKER_SLUGS)
    .eq("publication_status", "published")
    .eq("is_full_review", true);

  if (error) {
    console.error(
      "Saudi forex legality EN article brokers:",
      error.message
    );

    return [];
  }

  const brokers = (data ?? []) as ArticleBroker[];

  return BROKER_SLUGS
    .map((slug) =>
      brokers.find((broker) => broker.slug === slug)
    )
    .filter(
      (broker): broker is ArticleBroker =>
        broker !== undefined
    );
}

/* =========================================================
   INTERNAL ARTICLE LINK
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
      className="font-bold text-[#176ac8] transition hover:text-[#124c93] hover:underline"
    >
      {children}
    </Link>
  );
}

/* =========================================================
   OFFICIAL EXTERNAL LINK
========================================================= */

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
      className="font-bold text-[#176ac8] transition hover:underline"
    >
      {children}

      <span
        aria-hidden="true"
        className="ml-1 text-[11px]"
      >
        ↗
      </span>

    </a>
  );
}

/* =========================================================
   QUICK ANSWER
========================================================= */

function QuickAnswer() {
  return (
    <div className="!my-6 overflow-hidden rounded-[17px] border border-[#cedff5] bg-[#f4f8fd]">

      <div className="flex items-center gap-3 border-b border-blue-100 bg-[#edf4fc] px-4 py-4 sm:px-5">

        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#174c96] shadow-sm">

          <svg
            width="23"
            height="23"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 11v5M12 8h.01" />
          </svg>

        </span>

        <div>

          <span className="text-[10px] font-black text-brand-600">
            Quick Answer
          </span>

          <h3 className="mt-1 text-[16px] font-black leading-7 text-[#102747] sm:text-[19px]">
            What Should Forex Traders in Saudi Arabia Know?
          </h3>

        </div>

      </div>

      <div className="divide-y divide-blue-100 px-4 sm:px-5">

        {[
          {
            number: "01",
            title:
              "Personal Trading and Broker Licensing Are Different",

            text:
              "A distinction should be made between individuals trading for their own accounts and companies conducting regulated financial activities within Saudi Arabia.",
          },
          {
            number: "02",
            title: "International Financial Licences",

            text:
              "International forex brokers may hold licences from overseas regulators. However, a foreign licence does not automatically constitute Saudi regulatory authorisation.",
          },
          {
            number: "03",
            title: "Eligibility to Provide Financial Services",

            text:
              "Whether a broker can lawfully provide a particular service depends on its legal entity, regulatory status, financial products, and applicable Saudi requirements.",
          },
        ].map((item) => (

          <div
            key={item.number}
            className="flex items-start gap-3 py-4"
          >

            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-white text-[11px] font-black text-brand-600">
              {item.number}
            </span>

            <div>

              <h4 className="text-[13px] font-black leading-6 text-[#102747] sm:text-[14px]">
                {item.title}
              </h4>

              <p className="mt-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {item.text}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

/* =========================================================
   SAUDI REGULATORY AUTHORITIES
========================================================= */

function RegulatoryAuthorities() {
  const authorities = [
    {
      abbreviation: "CMA",

      name: "Capital Market Authority",

      location: "Saudi Arabia",

      description:
        "Regulates the Saudi capital market, securities activities, and capital market institutions operating within its regulatory jurisdiction.",

      href: OFFICIAL.cma,
    },
    {
      abbreviation: "SAMA",

      name: "Saudi Central Bank",

      location: "Saudi Arabia",

      description:
        "Supervises banking and financial sectors within its jurisdiction, including banks, money exchange activities, and payment systems.",

      href: OFFICIAL.sama,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {authorities.map((authority) => (

        <div
          key={authority.abbreviation}
          className="flex min-w-0 flex-col overflow-hidden rounded-[15px] border border-slate-200 bg-white shadow-sm"
        >

          <div className="border-b border-slate-200 bg-[#f2f7fd] px-4 py-5 text-center">

            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#174c96] shadow-sm">

              <svg
                width="27"
                height="27"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m3 9 9-6 9 6" />
                <path d="M4 10h16M3 21h18" />
                <path d="M6 10v8M10 10v8M14 10v8M18 10v8" />
                <path d="M5 18h14" />
              </svg>

            </span>

            <div className="mt-3 text-[25px] font-black text-[#174c96]">
              {authority.abbreviation}
            </div>

            <h3 className="mt-1 text-[15px] font-black text-[#102747]">
              {authority.name}
            </h3>

            <div className="mt-1 text-[10px] font-bold text-slate-500">
              {authority.location}
            </div>

          </div>

          <div className="flex flex-1 flex-col p-4">

            <p className="mb-4 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {authority.description}
            </p>

            <a
              href={authority.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-blue-100 bg-[#f2f7fd] px-3 text-center text-[12px] font-black text-brand-600 transition hover:bg-blue-100"
            >
              Official Website

              <span aria-hidden="true">↗</span>

            </a>

          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   SAMA CIRCULAR HIGHLIGHT
========================================================= */

function SamaCircular() {
  return (
    <div className="!my-6 overflow-hidden rounded-[16px] border border-[#d4e2f2] bg-white">

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-blue-100 bg-[#edf4fc] px-4 py-4 sm:px-5">

        <div>

          <span className="text-[10px] font-black text-brand-600">
            Official Regulatory Reference
          </span>

          <h3 className="mt-1 text-[15px] font-black leading-7 text-[#102747] sm:text-[17px]">
            Saudi Central Bank Circular
          </h3>

        </div>

        <span className="rounded-lg border border-blue-100 bg-white px-3 py-2 text-[11px] font-bold text-slate-600">
          December 18, 2019
        </span>

      </div>

      <div className="p-4 sm:p-5">

        <div className="mb-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">

          <div className="rounded-xl border border-slate-200 bg-[#f8fafc] p-3 text-center">

            <span className="text-[10px] font-bold text-slate-500">
              Circular Number
            </span>

            <div className="mt-2 text-[21px] font-black tabular-nums text-brand-600">
              41027772
            </div>

          </div>

          <div className="rounded-xl border border-slate-200 bg-[#f8fafc] p-3 text-center">

            <span className="text-[10px] font-bold text-slate-500">
              Circular Subject
            </span>

            <div className="mt-2 text-[13px] font-black leading-6 text-[#102747]">
              Non-Resident Forex Trading Companies
            </div>

          </div>

        </div>

        <p className="text-[12px] leading-7 text-slate-600 sm:text-[13px]">

          The circular addressed international investment
          companies conducting foreign exchange activities
          under overseas financial regulators.

          It included references to regulatory authorities
          whose official records could assist in identifying
          companies eligible for exclusion from blocking lists.

        </p>

        <div className="mt-4 rounded-xl border border-blue-100 bg-[#f3f7fd] p-3">

          <p className="text-[12px] leading-7 text-[#173c68]">

            <strong>What does this mean?</strong>

            {" "}

            The circular highlights the importance of
            verifying the regulatory status of international
            companies.

            It does not grant foreign brokers a Saudi
            financial licence or provide blanket permission
            to offer forex services within the Kingdom.

          </p>

        </div>

        <a
          href={OFFICIAL.samaCircular}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-brand-600 px-3 text-center text-[12px] font-black text-white transition hover:bg-brand-700"
        >
          Read the Official Circular

          <span aria-hidden="true">↗</span>

        </a>

        <p className="mt-2 text-center text-[10px] leading-5 text-slate-500">
          Original regulatory document available in Arabic.
        </p>

      </div>

    </div>
  );
}

/* =========================================================
   RESPONSIVE ARTICLE TABLE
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

      <div className="w-full overflow-x-auto rounded-[14px] border border-slate-200 bg-white">

        <table
          dir="ltr"
          className="!m-0 !min-w-0 w-full table-fixed border-collapse text-center text-[11px] sm:text-[13px]"
        >

          <thead>

            <tr className="border-b border-slate-200 bg-[#edf4fc]">

              {headers.map((header, index) => (

                <th
                  key={index}
                  scope="col"
                  className="break-words px-1.5 py-3 !text-center align-middle font-black leading-6 text-[#173c68] sm:px-4 sm:py-3.5"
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
                className="border-b border-slate-100 transition-colors last:border-b-0 odd:bg-white even:bg-[#f5f8fb] hover:bg-blue-50/60"
              >

                {row.map((cell, cellIndex) => (

                  <td
                    key={cellIndex}
                    className={`break-words px-1.5 py-3 !text-center align-middle leading-6 sm:px-4 sm:py-3.5 sm:leading-7 ${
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

        <figcaption className="mt-2 text-center text-[10px] leading-6 text-slate-500 sm:text-[12px]">
          {caption}
        </figcaption>

      )}

    </figure>
  );
}

/* =========================================================
   SAUDI BROKERS CTA
========================================================= */

function SaudiBrokersCTA() {
  return (
    <aside className="!my-6 overflow-hidden rounded-[17px] border border-[#d4e2f2] bg-[#f3f7fd]">

      <div className="p-4 sm:p-5">

        <div className="flex items-center gap-3">

          <div className="flex h-12 w-16 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm">

            <img
              src="https://flagcdn.com/sa.svg"
              alt="Flag of Saudi Arabia"
              width={48}
              height={32}
              loading="lazy"
              className="!m-0 !h-8 !w-12 rounded-sm object-contain"
            />

          </div>

          <div className="min-w-0">

            <span className="text-[10px] font-black text-brand-600">
              Broker Alarab Country Guide
            </span>

            <h3 className="mt-1 text-[16px] font-black leading-7 text-[#102747] sm:text-[19px]">
              Compare Forex Brokers in Saudi Arabia
            </h3>

          </div>

        </div>

        <p className="mt-3 text-[12px] leading-7 text-slate-600 sm:text-[13px]">

          Explore international forex broker reviews,
          compare financial licences, account specifications
          and trading conditions, and verify whether a broker
          is authorised to provide the relevant services
          in your jurisdiction.

        </p>

        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">

          <Link
            href={LINKS.saudiBrokers}
            className="flex min-h-[43px] items-center justify-center gap-2 rounded-lg bg-brand-600 px-3 py-2 text-center text-[12px] font-black text-white transition hover:bg-brand-700"
          >
            Forex Brokers in Saudi Arabia

            <span aria-hidden="true">→</span>

          </Link>

          <Link
            href={LINKS.compare}
            className="flex min-h-[43px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-3 py-2 text-center text-[12px] font-black text-[#173c68] transition hover:bg-blue-50"
          >
            Compare Forex Brokers

            <span aria-hidden="true">→</span>

          </Link>

        </div>

      </div>

      <div className="border-t border-blue-100 bg-white/60 px-4 py-2.5 text-[10px] leading-6 text-slate-500">

        Comparisons are provided for informational purposes.
        Inclusion does not establish Saudi regulatory approval
        or local authorisation.

      </div>

    </aside>
  );
}

/* =========================================================
   INTERNATIONAL BROKER CARDS
========================================================= */

function BrokerShowcase({
  brokers,
}: {
  brokers: ArticleBroker[];
}) {
  if (!brokers.length) return null;

  return (
    <aside className="!my-7 overflow-hidden rounded-[18px] border border-[#d9e5f3] bg-[#f5f8fc]">

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3.5">

        <h3 className="text-[15px] font-black leading-7 text-[#102747] sm:text-[18px]">
          International Forex Brokers: Reviews and Regulatory Information
        </h3>

        <span className="rounded-md bg-white px-2 py-1 text-[10px] font-bold text-slate-500">
          Broker Alarab Reviews
        </span>

      </div>

      <div className="grid grid-cols-1 items-stretch gap-2.5 p-3 sm:grid-cols-3">

        {brokers.map((broker) => {

          const name =
            broker.name_en ||
            broker.name ||
            broker.slug;

          return (

            <div
              key={broker.slug}
              className="flex min-w-0 flex-col rounded-[14px] border border-slate-200 bg-white p-3 shadow-sm"
            >

              <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-stretch">

                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className="flex h-[64px] min-w-0 flex-1 items-center justify-center overflow-hidden sm:h-[100px] sm:w-full sm:flex-none"
                >

                  {broker.logo ? (

                    <img
                      src={broker.logo}
                      alt={`${name} logo`}
                      loading="lazy"
                      className="!m-0 !h-[56px] !w-[150px] max-w-full object-contain sm:!h-[76px] sm:!w-[190px]"
                    />

                  ) : (

                    <span className="text-center text-[17px] font-black text-[#102747]">
                      {name}
                    </span>

                  )}

                </Link>

                <div className="shrink-0 rounded-xl border border-blue-100 bg-[#edf4fc] px-3 py-2 text-center sm:w-full">

                  <div className="text-[23px] font-black leading-none tabular-nums text-brand-600">

                    {broker.rating != null
                      ? Number(broker.rating).toFixed(2)
                      : "—"}

                  </div>

                  <div className="mt-1 text-[10px] font-bold text-slate-500">

                    <span className="text-amber-500">
                      ★
                    </span>

                    {" "}out of 5

                  </div>

                </div>

              </div>

              <div className="mt-2 text-center text-[14px] font-black text-[#102747]">
                {name}
              </div>

              <div className="mt-3 grid grid-cols-1 gap-1.5">

                <div className="rounded-lg border border-slate-200 bg-[#f8fafc] px-2 py-2 text-center text-[10px] font-bold text-slate-500">
                  International Forex and CFD Broker
                </div>

                <div className="rounded-lg border border-blue-100 bg-[#edf4fc] px-2 py-2 text-center text-[10px] font-bold text-brand-600">
                  Verify Legal Entity and Licences
                </div>

              </div>

              <div className="mt-auto pt-3">

                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className="flex min-h-[40px] items-center justify-center gap-2 rounded-[9px] bg-brand-600 px-3 text-center text-[12px] font-black text-white transition hover:bg-brand-700"
                >
                  Read Broker Review

                  <span aria-hidden="true">→</span>

                </Link>

              </div>

            </div>

          );
        })}

      </div>

      <div className="border-t border-slate-200 px-4 py-3 text-[10px] leading-6 text-slate-500">

        These companies are presented as international
        broker examples for research and comparison.
        Their inclusion does not establish that they hold
        a Saudi licence or are authorised to provide
        services within Saudi Arabia. Individual broker
        review pages may contain commercial referral links.

      </div>

    </aside>
  );
}

/* =========================================================
   BROKER SELECTION CHECKLIST
========================================================= */

function BrokerChecklist() {
  const items = [
    {
      title: "Regulatory Status",

      description:
        "Verify the broker's financial licences and any authorisations required to provide services in your country of residence.",
    },
    {
      title: "Legal Entity",

      description:
        "Identify the exact legal company with which you would enter into a client agreement.",
    },
    {
      title: "Client Fund Protection",

      description:
        "Review client money arrangements, complaint procedures, and available dispute resolution mechanisms.",
    },
    {
      title: "Trading Conditions",

      description:
        "Compare spreads, commissions, leverage, available instruments, and order execution conditions.",
    },
    {
      title: "Deposits and Withdrawals",

      description:
        "Review supported payment methods, transaction fees, withdrawal policies, and applicable banking restrictions.",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-2.5">

      {items.map((item, index) => (

        <div
          key={item.title}
          className="flex items-start gap-3 rounded-[12px] border border-slate-200 bg-[#f8fafc] p-3 sm:p-4"
        >

          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fd] text-[12px] font-black text-brand-600">
            {String(index + 1).padStart(2, "0")}
          </span>

          <div>

            <h3 className="text-[13px] font-black leading-6 text-[#102747] sm:text-[14px]">
              {item.title}
            </h3>

            <p className="mt-1 text-[12px] leading-7 text-slate-600">
              {item.description}
            </p>

          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   LICENSE SEARCH CTA
========================================================= */

function LicenseSearchCTA() {
  return (
    <aside className="!my-7 rounded-[17px] border border-blue-100 bg-[#f0f6ff] p-4 sm:p-6">

      <div className="flex items-start gap-3">

        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#174c96] shadow-sm">

          <svg
            width="27"
            height="27"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
            <path d="m9 12 2 2 4-4" />
          </svg>

        </span>

        <div>

          <span className="text-[10px] font-black text-brand-600">
            Free Tool by Broker Alarab
          </span>

          <h3 className="mt-1 text-[16px] font-black leading-7 text-[#102747] sm:text-[20px]">
            Verify Forex Broker Licences
          </h3>

          <p className="mt-2 text-[12px] leading-7 text-slate-600 sm:text-[13px]">

            Search for a forex broker, explore its
            regulatory information, and access official
            financial authority registers to verify the
            status and scope of its licences.

          </p>

        </div>

      </div>

      <Link
        href={LINKS.licenses}
        className="mt-4 flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-brand-600 px-3 text-center text-[12px] font-black text-white transition hover:bg-brand-700 sm:text-[13px]"
      >
        Search Forex Broker Licences

        <span aria-hidden="true">→</span>

      </Link>

      <p className="mt-3 text-center text-[10px] leading-6 text-slate-500">

        Broker Alarab's regulatory information is a
        supplementary research resource and does not
        replace verification through official registers.

      </p>

    </aside>
  );
}

/* =========================================================
   RELATED ARTICLE LINKS
========================================================= */

function RelatedArticleLinks() {
  const articles = [
    {
      title:
        "How to Open a Forex Account in Saudi Arabia",

      href: LINKS.saudiOpenAccount,

      image:
        "/articles/open-forex-account-saudi-arabia.webp",
    },
    {
      title:
        "How to Identify a Scam Forex Broker",

      href: LINKS.scamBrokers,

      image:
        "/articles/how-to-detect-scam-brokers.webp",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-2 sm:grid-cols-2">

      {articles.map((article) => (

        <Link
          key={article.href}
          href={article.href}
          className="group flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-[#fbfdff] p-2.5 transition hover:border-brand-300 hover:bg-blue-50/40"
        >

          <div className="h-[65px] w-[95px] shrink-0 overflow-hidden rounded-lg border border-slate-100 bg-[#edf4fc]">

            <img
              src={article.image}
              alt=""
              loading="lazy"
              width={190}
              height={130}
              className="!m-0 !h-full !w-full object-cover"
            />

          </div>

          <div className="min-w-0 flex-1">

            <span className="text-[10px] font-bold text-brand-600">
              Trading Guides
            </span>

            <h4 className="mt-1 text-[12px] font-black leading-6 text-[#102747] group-hover:text-brand-600">
              {article.title}
            </h4>

          </div>

          <span
            aria-hidden="true"
            className="shrink-0 text-brand-600"
          >
            →
          </span>

        </Link>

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
      "Is forex trading banned in Saudi Arabia?",

    answer:
      "The regulatory position cannot accurately be reduced to a blanket statement that all forex trading is either permitted or prohibited. Saudi authorities regulate financial service providers and warn against unauthorised forex activities. Traders should verify the broker's regulatory status, the nature of the financial product, and the applicable Saudi requirements.",
  },
  {
    question:
      "Can Saudi residents open accounts with international forex brokers?",

    answer:
      "Some international forex brokers may accept applications from Saudi residents. However, the ability to register online does not establish that a broker is authorised to provide the relevant services within Saudi Arabia. The applicable legal entity, licences, and regulatory requirements should be verified.",
  },
  {
    question:
      "Does an FCA or ASIC licence count as a Saudi financial licence?",

    answer:
      "No. An FCA or ASIC licence relates to a specific legal entity and its authorised activities within the relevant regulatory framework. It does not automatically provide Saudi regulatory authorisation.",
  },
  {
    question:
      "Who regulates financial trading in Saudi Arabia?",

    answer:
      "The Capital Market Authority regulates securities activities and capital market institutions within its jurisdiction. The Saudi Central Bank supervises banking and other financial sectors falling within its responsibilities. Saudi authorities also cooperate in addressing unauthorised forex activities.",
  },
  {
    question:
      "Can I deposit funds with an international forex broker from Saudi Arabia?",

    answer:
      "Deposit availability depends on the bank, payment provider, recipient company, and applicable regulatory requirements. Certain transfers may be declined or reviewed. Successful payment processing does not establish that a broker holds local financial authorisation.",
  },
  {
    question:
      "How can I determine whether a forex broker is reliable?",

    answer:
      "Check the broker's full legal name, licence number, authorised activities, and website details against the regulator's official register. Also review eligibility to provide services in Saudi Arabia, client fund arrangements, withdrawal policies, and complaint procedures.",
  },
];

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const sources = [
  {
    name: "Saudi Central Bank — SAMA",

    title:
      "Non-Resident Foreign Exchange Trading Companies",

    description:
      "Circular No. 41027772, dated December 18, 2019, concerning international forex companies regulated overseas and the review of blocking lists.",

    url: OFFICIAL.samaCircular,
  },
  {
    name: "Saudi Central Bank — SAMA",

    title:
      "Unlicensed Banking Activities by Non-Resident Forex Companies",

    description:
      "Regulatory instructions concerning unauthorised financial activities and related banking transactions.",

    url: OFFICIAL.samaInstructions,
  },
  {
    name: "Capital Market Authority — CMA",

    title:
      "Public Awareness and Warnings Against Unauthorised Forex Activities",

    description:
      "Official regulatory information highlighting the importance of financial licensing and authorisation requirements.",

    url: OFFICIAL.cmaWarning,
  },
  {
    name: "Capital Market Authority — CMA",

    title:
      "Unauthorised Companies and Financial Activities",

    description:
      "Official warning information concerning companies and websites not authorised to conduct relevant securities activities in Saudi Arabia.",

    url: OFFICIAL.cmaUnauthorized,
  },
];

function ArticleSources() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-2">

      {sources.map((source, index) => (

        <a
          key={source.url}
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-w-0 items-start gap-3 rounded-[12px] border border-slate-200 bg-[#fbfdff] p-3 transition hover:border-blue-300 hover:bg-blue-50/40 sm:p-4"
        >

          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-[#edf4fc] text-[11px] font-black text-brand-600">
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="min-w-0 flex-1">

            <div className="text-[11px] font-black leading-6 text-brand-600 sm:text-[12px]">
              {source.name}
            </div>

            <div className="mt-1 text-[12px] font-black leading-6 text-[#102747] sm:text-[13px]">
              {source.title}
            </div>

            <p className="mt-1 text-[11px] leading-6 text-slate-500">
              {source.description}
            </p>

          </div>

          <span
            aria-hidden="true"
            className="shrink-0 text-brand-600"
          >
            ↗
          </span>

        </a>

      ))}

    </div>
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function ForexLegalitySaudiArabiaPageEN() {
  const brokers = await getArticleBrokers();

  return (

    <ArticleLayout

      language="en"

      slug={SLUG}

      title={ARTICLE.title}

      description={ARTICLE.heroDescription}

      category={CATEGORY}

      categoryHref={CATEGORY_HREF}

      subcategory={ARTICLE.subcategory}

      articleType="Trading Guide"

      breadcrumbTitle={ARTICLE.shortTitle}

      author={ARTICLE.author}

      published={ARTICLE.published}

      modified={ARTICLE.modified}

      heroImage={HERO_IMAGE}

      heroImageAlt={ARTICLE.heroAlt}

      heroImageCaption={ARTICLE.heroCaption}

      contents={contents}

      structuredData={
        <ArticleStructuredData config={ARTICLE_SEO} />
      }

      introduction={

        <>

          <Paragraph>

            Foreign exchange trading has attracted
            considerable interest among individuals
            residing in Saudi Arabia, particularly
            with the development of online trading
            platforms and international financial
            brokerage services.

          </Paragraph>

          <Paragraph>

            One of the most common questions raised
            by both Saudi nationals and expatriates
            living in the Kingdom is:

            {" "}

            <Strong>
              Is forex trading legal in Saudi Arabia?
            </Strong>

            {" "}

            Can residents trade with international
            forex brokers regulated outside the country?

          </Paragraph>

          <Paragraph>

            Answering these questions requires an
            understanding of the distinction between
            personal trading activities and the
            provision of regulated financial services,
            as well as the difference between domestic
            and international financial licences.

          </Paragraph>

          <Paragraph>

            This Broker Alarab guide examines the
            Saudi regulatory framework, explains the
            role of local financial authorities,
            and outlines the checks individuals
            should complete when evaluating a
            forex broker.

          </Paragraph>

        </>

      }

    >

      {/* =====================================================
          01. FOREX LEGALITY
      ====================================================== */}

      <ArticleSection

        id="forex-legality"

        eyebrow="Legal and Regulatory Status"

        title="Is Forex Trading Legal in Saudi Arabia?"

      >

        <Paragraph>

          The legal and regulatory status of forex
          trading in Saudi Arabia cannot accurately
          be reduced to an unconditional yes or no.

          The applicable requirements depend on
          the nature of the activity, the financial
          product involved, and the authorisation
          of the company providing the service.

        </Paragraph>

        <Paragraph>

          Conventional currency exchange through
          licensed banks or money exchange businesses
          is different from speculative leveraged
          forex trading or contracts for difference
          offered through international platforms.

        </Paragraph>

        <Paragraph>

          Official Saudi regulatory warnings focus
          on unauthorised forex activities and
          businesses providing or promoting financial
          services without the necessary approvals.

          These warnings should not be interpreted
          as establishing a blanket legal conclusion
          about every form of individual currency
          trading.

        </Paragraph>

        <QuickAnswer />

        <Paragraph>

          The central question is therefore not
          simply whether an international platform
          can be accessed from Saudi Arabia.

          Traders should establish whether the
          relevant financial service may lawfully
          be provided and identify the legal entity
          responsible for their trading account.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          02. SAUDI FINANCIAL REGULATION
      ====================================================== */}

      <ArticleSection

        id="regulation"

        eyebrow="Financial Regulatory Authorities"

        title="How Is Forex Trading Regulated in Saudi Arabia?"

      >

        <Paragraph>

          Saudi Arabia's financial sector is
          supervised by several government
          authorities, each responsible for
          different regulated activities.

          Two important authorities relevant
          to understanding the financial
          regulatory framework are the Capital
          Market Authority and the Saudi
          Central Bank.

        </Paragraph>

        <RegulatoryAuthorities />

        <Paragraph>

          Saudi authorities work to protect
          market participants, address financial
          fraud, and raise awareness about
          unauthorised investment activities
          and misleading financial promotions.

        </Paragraph>

        <Paragraph>

          Individuals researching forex trading
          in Saudi Arabia can consult official
          publications from the

          {" "}

          <OfficialLink href={OFFICIAL.cmaWarning}>

            Capital Market Authority

          </OfficialLink>

          {" "}

          and review relevant Saudi Central Bank
          instructions concerning non-resident
          financial companies.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          03. INTERNATIONAL FOREX BROKERS
      ====================================================== */}

      <ArticleSection

        id="international-brokers"

        eyebrow="International Forex Trading"

        title="Can Saudi Residents Trade With International Forex Brokers?"

      >

        <Paragraph>

          Many international forex and CFD brokers
          operate through multiple legal entities
          regulated in different jurisdictions.

          Some of these companies may accept
          registration applications from Saudi
          nationals and expatriates residing
          in the Kingdom.

        </Paragraph>

        <Paragraph>

          An important official document concerning
          this subject is the Saudi Central Bank's
          December 2019 circular addressing
          non-resident foreign exchange trading
          companies.

        </Paragraph>

        <SamaCircular />

        <Paragraph>

          The circular recognises the existence
          of international forex companies
          registered with overseas financial
          regulators and identifies regulatory
          references that can assist in reviewing
          blocking lists.

        </Paragraph>

        <Paragraph>

          Nevertheless, international financial
          regulation must be distinguished from
          permission to conduct financial activities
          within Saudi Arabia.

          A broker accepting applications from
          Saudi residents does not, by itself,
          demonstrate that all of its services
          are authorised under applicable Saudi
          requirements.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          04. LOCAL VS INTERNATIONAL LICENSES
      ====================================================== */}

      <ArticleSection

        id="local-international-licenses"

        eyebrow="Financial Licensing"

        title="What Is the Difference Between Saudi and International Financial Licences?"

      >

        <Paragraph>

          International forex brokers may hold
          financial licences issued by regulators
          in the United Kingdom, Australia,
          Cyprus, the United Arab Emirates,
          and other jurisdictions.

          These licences provide important
          information about a company's
          regulatory framework, but each
          licence has a defined legal scope.

        </Paragraph>

        <DataTable
          headers={[
            "Regulator",
            "Jurisdiction",
            "Regulatory Scope",
          ]}
          rows={[
            [
              <span className="font-black text-[#173c68]">
                CMA
              </span>,
              "Saudi Arabia",
              "Domestic Capital Market Regulation",
            ],
            [
              <span className="font-black text-[#173c68]">
                SAMA
              </span>,
              "Saudi Arabia",
              "Domestic Banking and Financial Supervision",
            ],
            [
              <InternalLink href={LINKS.fca}>
                FCA
              </InternalLink>,
              "United Kingdom",
              "UK Financial Services Regulation",
            ],
            [
              <InternalLink href={LINKS.asic}>
                ASIC
              </InternalLink>,
              "Australia",
              "Australian Financial Services Regulation",
            ],
            [
              <InternalLink href={LINKS.sca}>
                SCA
              </InternalLink>,
              "United Arab Emirates",
              "Securities Regulation Within Its Jurisdiction",
            ],
            [
              <InternalLink href={LINKS.cysec}>
                CySEC
              </InternalLink>,
              "Cyprus",
              "Cypriot Financial Services Regulation",
            ],
          ]}
          caption="General overview of regulatory jurisdictions. Foreign financial licences do not automatically constitute Saudi authorisation."
        />

        <Paragraph>

          International brokerage groups frequently
          operate through several separately
          regulated subsidiaries.

          The licence prominently advertised on
          a broker's website may not necessarily
          apply to the particular entity serving
          a customer residing in Saudi Arabia.

        </Paragraph>

        <Note title="Verify the Licence Applicable to Your Account">

          Always identify the legal entity named
          in the client agreement and verify
          its licence, authorised activities,
          and eligibility to provide the relevant
          financial services.

        </Note>

      </ArticleSection>

      {/* =====================================================
          05. CHOOSING A FOREX BROKER
      ====================================================== */}

      <ArticleSection

        id="choose-broker"

        eyebrow="Broker Selection"

        title="How to Choose a Reliable Forex Broker in Saudi Arabia"

      >

        <Paragraph>

          Choosing a forex broker should involve
          more than comparing advertised spreads,
          brand recognition, trading platforms,
          or promotional offers.

          Regulatory standing, financial
          arrangements, and operational
          conditions are important factors
          when evaluating a brokerage company.

        </Paragraph>

        <BrokerChecklist />

        <Paragraph>

          Traders should also review account
          verification procedures, transaction
          requirements, and withdrawal policies.

          Our dedicated guide on

          {" "}

          <InternalLink href={LINKS.saudiOpenAccount}>

            how to open a forex account in Saudi Arabia

          </InternalLink>

          {" "}

          examines these practical considerations
          in greater detail.

        </Paragraph>

        <SaudiBrokersCTA />

      </ArticleSection>

      {/* =====================================================
          06. INTERNATIONAL BROKER EXAMPLES
      ====================================================== */}

      <ArticleSection

        id="broker-examples"

        eyebrow="International Broker Reviews"

        title="Examples of International Forex and CFD Brokers"

      >

        <Paragraph>

          Researching international brokerage
          companies can help traders understand
          differences in regulatory structures,
          account specifications, financial
          instruments, and trading conditions.

        </Paragraph>

        <Paragraph>

          Capital.com, XS, and OneRoyal are among
          the international brokerage brands
          covered by Broker Alarab's broker
          review section.

          Each company has a dedicated review
          containing information about its
          regulatory structure, trading services,
          and available account features.

        </Paragraph>

        <BrokerShowcase brokers={brokers} />

        <Paragraph>

          A broker's editorial rating or international
          regulatory status should not be treated as
          evidence of Saudi regulatory approval.

          Reviewing a company and verifying its
          eligibility to provide financial services
          in Saudi Arabia are separate steps.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          07. VERIFY BROKER LICENSE
      ====================================================== */}

      <ArticleSection

        id="verify-license"

        eyebrow="Financial Licence Verification"

        title="How to Verify a Forex Broker's Regulatory Licence"

      >

        <Paragraph>

          Many international financial regulators
          maintain publicly accessible registers
          that allow individuals to verify the
          regulatory status of financial service
          providers.

          The following checks can help establish
          whether a company's advertised regulatory
          information is accurate.

        </Paragraph>

        <ArticleList
          items={[
            "Identify the full legal name of the company providing the trading service.",
            "Locate its financial licence number and issuing regulator.",
            "Search for the company in the regulator's official register.",
            "Match the company's registered name, website, and licence details.",
            "Review the current licence status and authorised financial activities.",
            "Verify the requirements applicable to providing the service in Saudi Arabia.",
          ]}
        />

        <LicenseSearchCTA />

        <Paragraph>

          Traders can also consult the

          {" "}

          <OfficialLink href={OFFICIAL.cmaUnauthorized}>

            official warnings concerning unauthorised companies

          </OfficialLink>

          {" "}

          published by Saudi Arabia's Capital
          Market Authority.

          The absence of a company from a warning
          list does not automatically establish
          that the company is authorised.

        </Paragraph>

        <Paragraph>

          Particular caution should be exercised
          when dealing with companies promising
          guaranteed profits, presenting unverifiable
          licences, or requesting payments to
          unrelated personal bank accounts.

          For additional information, explore our
          guide on

          {" "}

          <InternalLink href={LINKS.scamBrokers}>

            how to identify a scam forex broker

          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          08. CONCLUSION
      ====================================================== */}

      <ArticleSection

        id="conclusion"

        eyebrow="Broker Alarab Conclusion"

        title="Conclusion: Is Forex Trading Allowed in Saudi Arabia?"

      >

        <Paragraph>

          Understanding forex trading in Saudi
          Arabia requires distinguishing between
          individual trading activities and
          regulated financial brokerage services,
          as well as between domestic and
          international financial licences.

        </Paragraph>

        <Paragraph>

          International forex brokers may operate
          under recognised overseas regulatory
          frameworks.

          However, foreign financial licences
          do not automatically grant permission
          to conduct regulated financial activities
          within Saudi Arabia.

        </Paragraph>

        <Paragraph>

          Individuals considering forex trading
          should understand the financial product,
          verify the broker's legal entity and
          regulatory status, and establish which
          requirements apply before making
          financial commitments.

        </Paragraph>

        <div className="!my-6 rounded-[15px] border border-blue-100 bg-[#f0f6ff] p-4 sm:p-5">

          <h3 className="mb-3 text-[15px] font-black text-[#102747]">
            Key Takeaways
          </h3>

          <ArticleList
            items={[
              "An international financial licence is not equivalent to a Saudi financial licence.",
              "Verify the legal entity responsible for providing the trading service.",
              "Use official regulatory registers and government publications.",
              "Evaluate trading conditions alongside financial risks and regulatory requirements.",
            ]}
          />

        </div>

        <SubHeading>

          Related Forex Trading Guides

        </SubHeading>

        <RelatedArticleLinks />

      </ArticleSection>

      {/* =====================================================
          09. FREQUENTLY ASKED QUESTIONS
      ====================================================== */}

      <ArticleSection

        id="faq"

        eyebrow="Frequently Asked Questions"

        title="Frequently Asked Questions About Forex Trading in Saudi Arabia"

      >

        <div className="!my-6 rounded-[16px] border border-slate-200 bg-[#fcfdff] p-3 sm:p-6">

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
          10. OFFICIAL SOURCES
      ====================================================== */}

      <ArticleSection

        id="sources"

        eyebrow="Sources and Editorial Transparency"

        title="Official Sources and Regulatory References"

      >

        <Paragraph>

          This guide was prepared by the Broker
          Alarab editorial team using regulatory
          instructions and public information
          issued by Saudi financial authorities.

          Its purpose is to explain the differences
          between domestic and international
          financial licensing and provide readers
          with a clearer understanding of the
          relevant regulatory framework.

        </Paragraph>

        <ArticleSources />

        <div className="!mt-6 rounded-[13px] border border-amber-100 bg-amber-50/60 p-4 sm:p-5">

          <p className="text-[12px] leading-7 text-slate-600 sm:text-[13px]">

            <strong className="text-[#102747]">
              Legal and Risk Disclosure:
            </strong>

            {" "}

            This article is provided for educational
            and informational purposes only and
            does not constitute legal advice,
            investment advice, or an invitation
            to use a particular financial service
            provider.

            Financial regulations and regulatory
            requirements may change over time.
            Readers should consult the relevant
            authorities or a qualified legal
            professional regarding individual
            circumstances.

            Leveraged forex and CFD trading involves
            significant financial risk and may
            result in substantial losses.

          </p>

        </div>

      </ArticleSection>

    </ArticleLayout>

  );
}

/* ================= END ARTICLE ================= */