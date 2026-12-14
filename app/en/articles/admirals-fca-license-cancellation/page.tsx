
import Link from "next/link";
import Image from "next/image";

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
   FOREX BROKER NEWS
   ADMIRALS – FCA LICENCE CANCELLATION
========================================================= */

const SLUG = "admirals-fca-license-cancellation";

const CATEGORY = "Forex Broker News";

const CATEGORY_HREF = "/en/forex-broker-news";

const HERO_IMAGE =
  "/articles/admirals-fca-license-cancellation.webp";

const BROKER_HREF = "/en/brokers/admirals";

const FCA_URL =
  "https://register.fca.org.uk/s/firm?id=001b000000NMdhxAAD";

const ARTICLE = {
  title:
    "Admirals Seeks to Cancel FCA Licence and Exit UK Market",

  seoTitle:
    "Admirals Seeks to Cancel UK FCA Licence",

  description:
    "Admirals has applied to cancel its UK FCA licence. Explore the regulatory developments, global restructuring, financial results and potential implications for international clients.",

  shortTitle:
    "Admirals Seeks to Cancel FCA Licence",

  subcategory: CATEGORY,

  author: "Broker Alarab Editorial Team",

  published: "2026-12-14",

  modified: "2026-12-14",
};

/* =========================================================
   OFFICIAL SOURCE
========================================================= */

const sources = [
  {
    title:
      "FCA – Financial Services Register: Admiral Markets UK Ltd",

    url: FCA_URL,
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

  categoryHref: CATEGORY_HREF,

  categoryName: CATEGORY,

  author: ARTICLE.author,

  published: ARTICLE.published,

  modified: ARTICLE.modified,

  image: HERO_IMAGE,

  imageAlt:
    "Admirals applies to cancel its Financial Conduct Authority FCA licence and moves towards exiting the UK market",

  imageWidth: 1774,

  imageHeight: 887,

  hasTranslation: true,

  tags: [
    "Admirals",
    "Admiral Markets",
    "FCA",
    "UK Financial Regulation",
    "Broker Licensing",
    "Investor Protection",
    "Forex Broker News",
  ],

  keywords: [
    "Admirals FCA licence",
    "Admirals FCA license cancellation",
    "Admirals UK market exit",
    "Admirals broker news",
    "Admiral Markets UK Ltd",
    "Admirals regulatory status",
    "Admirals financial results",
    "Admirals restructuring",
    "Admirals UK licence",
    "Admirals broker review",
    "Admirals regulation",
    "Is Admirals regulated",
    "FCA broker licence cancellation",
    "Forex broker regulation news",
    "Admirals client protection",
  ],

  about: [
    {
      "@type": "Organization",
      name: "Admirals",
      url: "https://admirals.com",
    },
    {
      "@type": "Organization",
      name: "Financial Conduct Authority",
      url: "https://www.fca.org.uk",
    },
    {
      "@type": "Thing",
      name: "Financial Regulation",
    },
    {
      "@type": "Thing",
      name: "FCA Authorisation Cancellation",
    },
    {
      "@type": "Thing",
      name: "Investor Protection",
    },
    {
      "@type": "Thing",
      name: "Financial Services Compensation Scheme",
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
    id: "fca-cancellation",
    label: "Details of Admirals' FCA cancellation application",
  },
  {
    id: "regulatory-status",
    label: "Has Admirals lost its UK FCA licence?",
  },
  {
    id: "cancellation-process",
    label: "How does the FCA cancellation process work?",
  },
  {
    id: "global-restructuring",
    label: "Admirals' global regulatory restructuring",
  },
  {
    id: "financial-performance",
    label: "Admirals Group financial performance",
  },
  {
    id: "impact-on-clients",
    label: "Potential impact on international clients",
  },
  {
    id: "client-protection",
    label: "What happens to client protection?",
  },
  {
    id: "editorial-analysis",
    label: "Broker Alarab's analysis",
  },
  {
    id: "faq",
    label: "Frequently asked questions",
  },
  {
    id: "sources",
    label: "Official sources and verification",
  },
];

/* =========================================================
   REGULATORY KEY FACTS
========================================================= */

function RegulatoryKeyFacts() {
  const facts = [
    {
      label: "Regulatory Authority",
      value: "FCA",
      description: "United Kingdom",
    },
    {
      label: "Reference Number",
      value: "595450",
      description: "Firm Reference Number",
    },
    {
      label: "Authorised Since",
      value: "2013",
      description: "More than 13 years",
    },
    {
      label: "Regulatory Status",
      value: "Applied to Cancel",
      description: "Cancellation pending",
    },
  ];

  return (
    <div className="my-6 grid grid-cols-2 gap-3 lg:grid-cols-4">

      {facts.map((fact, index) => (

        <div
          key={fact.label}
          className="rounded-[15px] border border-[#dce6ef] bg-[#f7faff] px-3 py-5 text-center sm:px-4"
        >

          <div className="mb-3 text-[12px] font-bold text-[#64748b] sm:text-[13px]">
            {fact.label}
          </div>

          <div
            className={`font-black leading-tight ${
              index === 3
                ? "text-[17px] text-[#b45309] sm:text-[21px]"
                : "text-[21px] text-[#102747] sm:text-[27px]"
            }`}
          >
            {fact.value}
          </div>

          <div className="mt-2 text-[12px] font-medium leading-6 text-[#64748b] sm:text-[13px]">
            {fact.description}
          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   REGULATORY DETAILS TABLE
========================================================= */

const regulatoryDetails = [
  {
    label: "Broker",
    value: "Admirals",
  },
  {
    label: "Legal Entity",
    value: "Admiral Markets UK Ltd",
  },
  {
    label: "Jurisdiction",
    value: "United Kingdom",
  },
  {
    label: "Regulatory Authority",
    value: "Financial Conduct Authority (FCA)",
  },
  {
    label: "Firm Reference Number",
    value: "595450",
  },
  {
    label: "Year of Authorisation",
    value: "2013",
  },
  {
    label: "Regulatory Status",
    value: "Applied to Cancel",
  },
  {
    label: "Nature of Application",
    value: "Cancellation requested by the firm",
  },
  {
    label: "Final Cancellation Date",
    value: "Not specified in the reviewed register entry",
  },
  {
    label: "Last Verified",
    value: "13 December 2026",
  },
];

function RegulatoryDetailsTable() {
  return (
    <div className="my-6 overflow-hidden rounded-[16px] border border-[#dce6ef]">

      <table className="w-full table-fixed border-collapse">

        <thead className="bg-[#102747] text-white">

          <tr>

            <th className="w-[40%] px-3 py-4 text-center text-[13px] font-bold sm:px-5 sm:text-[15px]">
              Regulatory Information
            </th>

            <th className="px-3 py-4 text-center text-[13px] font-bold sm:px-5 sm:text-[15px]">
              Details
            </th>

          </tr>

        </thead>

        <tbody>

          {regulatoryDetails.map((item, index) => (

            <tr
              key={item.label}
              className={
                index % 2 === 0
                  ? "bg-white"
                  : "bg-[#f6f9fc]"
              }
            >

              <td className="break-words border-t border-[#e3eaf1] px-3 py-4 text-center text-[13px] font-bold leading-7 text-[#102747] sm:px-5 sm:text-[15px]">
                {item.label}
              </td>

              <td className="break-words border-t border-[#e3eaf1] px-3 py-4 text-center text-[13px] leading-7 text-[#475569] sm:px-5 sm:text-[15px]">
                {item.value}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

/* =========================================================
   REGULATORY PROCESS
========================================================= */

function CancellationProcess() {
  const steps = [
    {
      title: "Submission of Cancellation Application",

      description:
        "The legal entity submits a formal application to cancel its regulatory authorisation with the Financial Conduct Authority.",

      status: "Confirmed for Admirals",
    },
    {
      title: "Regulatory Review and Client Arrangements",

      description:
        "The regulator reviews the application, supporting documentation, outstanding obligations and arrangements for winding down regulated activities.",

      status: "Regulatory process",
    },
    {
      title: "Final Regulatory Decision",

      description:
        "If the application is approved, the FCA formally cancels the authorisation and updates the firm's status in its official register.",

      status: "Not yet confirmed",
    },
  ];

  return (
    <div className="my-6 space-y-3">

      {steps.map((step, index) => (

        <div
          key={step.title}
          className="flex items-start gap-3 rounded-[14px] border border-[#dce6ef] bg-[#f8fafc] p-4 sm:gap-4 sm:p-5"
        >

          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[15px] font-black ${
              index === 0
                ? "bg-[#176ac8] text-white"
                : "bg-[#e8eef5] text-[#64748b]"
            }`}
          >
            {index + 1}
          </div>

          <div className="min-w-0 flex-1">

            <div className="mb-1 flex flex-wrap items-center gap-2">

              <h3 className="text-[15px] font-bold text-[#102747] sm:text-[17px]">
                {step.title}
              </h3>

              <span
                className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                  index === 0
                    ? "bg-[#e5effc] text-[#176ac8]"
                    : "bg-[#edf1f5] text-[#64748b]"
                }`}
              >
                {step.status}
              </span>

            </div>

            <p className="text-[13px] leading-7 text-[#475569] sm:text-[15px]">
              {step.description}
            </p>

          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   GLOBAL RESTRUCTURING TIMELINE
========================================================= */

const restructuringEvents = [
  {
    date: "November 2025",

    country: "United Arab Emirates",

    entity: "Admirals MENA Limited",

    title:
      "Cancellation of Abu Dhabi Financial Services Permission",

    description:
      "Admirals Group announced that its Abu Dhabi entity had received approval from the Financial Services Regulatory Authority (FSRA) to cancel its permission to deal in investments as principal, effective 4 November 2025.",

    status: "Cancellation confirmed",
  },
  {
    date: "April 2026",

    country: "Estonia",

    entity: "Admiral Markets AS",

    title: "Withdrawal of Estonian Investment Firm Licence",

    description:
      "The Estonian Financial Supervision Authority decided to withdraw the investment firm's licence at the company's request on 27 April, with the decision taking effect on 28 April 2026.",

    status: "Cancellation confirmed",
  },
  {
    date: "November – December 2026",

    country: "United Kingdom",

    entity: "Admiral Markets UK Ltd",

    title: "Application to Cancel UK FCA Authorisation",

    description:
      "Reports of the cancellation application emerged in late November. The FCA register subsequently showed the firm's status as Applied to Cancel when reviewed on 13 December 2026.",

    status: "Cancellation requested",
  },
];

function RestructuringTimeline() {
  return (
    <div className="my-7 space-y-4">

      {restructuringEvents.map((event, index) => (

        <div
          key={event.entity}
          className="relative overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white"
        >

          <div
            className={`absolute inset-y-0 start-0 w-1 ${
              index === 2
                ? "bg-[#d97706]"
                : "bg-[#176ac8]"
            }`}
          />

          <div className="p-4 ps-5 sm:p-6">

            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">

              <span className="rounded-full bg-[#edf3fa] px-3 py-1.5 text-[12px] font-bold text-[#176ac8]">
                {event.date}
              </span>

              <span
                className={`rounded-full px-3 py-1.5 text-[11px] font-bold sm:text-[12px] ${
                  index === 2
                    ? "bg-[#fff3df] text-[#b45309]"
                    : "bg-[#edf3fa] text-[#475569]"
                }`}
              >
                {event.status}
              </span>

            </div>

            <div className="mb-1 text-[12px] font-bold text-[#64748b] sm:text-[13px]">
              {event.country}
            </div>

            <h3 className="mb-2 text-[17px] font-black leading-relaxed text-[#102747] sm:text-[20px]">
              {event.title}
            </h3>

            <div className="mb-3 text-[12px] font-semibold text-[#64748b] sm:text-[13px]">
              {event.entity}
            </div>

            <p className="text-[13px] leading-7 text-[#475569] sm:text-[15px] sm:leading-8">
              {event.description}
            </p>

          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   FINANCIAL PERFORMANCE
   ADMIRALS GROUP AS – CONSOLIDATED ANNUAL RESULTS
========================================================= */

const financialData = [
  {
    label: "Net Trading Income",
    previous: "38.4",
    current: "17.4",
  },
  {
    label: "Net Profit / Loss",
    previous: "-1.6",
    current: "-18.5",
  },
  {
    label: "Operating Expenses",
    previous: "42.4",
    current: "34.8",
  },
  {
    label: "Total Assets",
    previous: "79.8",
    current: "58.3",
  },
  {
    label: "Total Equity",
    previous: "69.3",
    current: "49.7",
  },
];

function FinancialHighlights() {
  return (
    <div className="my-6 grid grid-cols-2 gap-3">

      <div className="rounded-[16px] border border-[#dce6ef] bg-[#f7faff] p-4 text-center sm:p-6">

        <div className="mb-3 text-[12px] font-bold text-[#64748b] sm:text-[14px]">
          2025 Net Trading Income
        </div>

        <div className="text-[26px] font-black text-[#102747] sm:text-[36px]">
          €17.4M
        </div>

        <div className="mt-2 text-[12px] font-bold text-[#b91c1c] sm:text-[13px]">
          Down approximately 55%
        </div>

      </div>

      <div className="rounded-[16px] border border-[#f0d9d9] bg-[#fff8f8] p-4 text-center sm:p-6">

        <div className="mb-3 text-[12px] font-bold text-[#64748b] sm:text-[14px]">
          2025 Net Loss
        </div>

        <div className="text-[26px] font-black text-[#b91c1c] sm:text-[36px]">
          €18.5M
        </div>

        <div className="mt-2 text-[12px] font-medium text-[#64748b] sm:text-[13px]">
          Compared with €1.6M in 2024
        </div>

      </div>

    </div>
  );
}

function FinancialComparisonTable() {
  return (
    <div className="my-6 overflow-hidden rounded-[16px] border border-[#dce6ef]">

      <div className="border-b border-[#dce6ef] bg-[#f8fafc] px-4 py-4 text-center sm:px-5">

        <div className="text-[14px] font-bold text-[#102747] sm:text-[16px]">
          Annual Financial Results Comparison
        </div>

        <div className="mt-1 text-[12px] text-[#64748b]">
          Figures in millions of euros
        </div>

      </div>

      <table className="w-full table-fixed border-collapse text-center">

        <thead className="bg-[#102747] text-white">

          <tr>

            <th className="w-[46%] px-2 py-4 text-[12px] font-bold sm:px-4 sm:text-[15px]">
              Financial Indicator
            </th>

            <th className="px-2 py-4 text-[13px] font-bold sm:text-[15px]">
              2024
            </th>

            <th className="px-2 py-4 text-[13px] font-bold sm:text-[15px]">
              2025
            </th>

          </tr>

        </thead>

        <tbody>

          {financialData.map((item, index) => (

            <tr
              key={item.label}
              className={
                index % 2 === 0
                  ? "bg-white"
                  : "bg-[#f6f9fc]"
              }
            >

              <td className="break-words border-t border-[#e3eaf1] px-2 py-4 text-[12px] font-bold leading-6 text-[#102747] sm:px-4 sm:text-[14px]">
                {item.label}
              </td>

              <td className="border-t border-[#e3eaf1] px-2 py-4 text-[13px] font-semibold tabular-nums text-[#475569] sm:text-[15px]">
                {item.previous}
              </td>

              <td
                className={`border-t border-[#e3eaf1] px-2 py-4 text-[13px] font-bold tabular-nums sm:text-[15px] ${
                  index === 1
                    ? "text-[#b91c1c]"
                    : "text-[#102747]"
                }`}
              >
                {item.current}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

      <div className="border-t border-[#e3eaf1] bg-[#f8fafc] p-3 text-center text-[11px] leading-6 text-[#64748b] sm:text-[12px]">

        Source: Admirals Group AS audited annual
        financial report for 2025, published on
        30 April 2026.

      </div>

    </div>
  );
}

/* =========================================================
   CLIENT IMPACT
========================================================= */

function ClientImpactCards() {
  const items = [
    {
      title: "Clients of the UK Entity",

      description:
        "Customers should review official company notices regarding existing trading accounts, account balances, open positions and any deadlines associated with the winding down of regulated services.",
    },
    {
      title: "International Clients",

      description:
        "The potential impact depends primarily on the legal entity responsible for the account, rather than the client's nationality, country of residence or the broker's commercial brand alone.",
    },
    {
      title: "Accounts Held with Other Entities",

      description:
        "The UK cancellation application does not automatically cancel regulatory authorisations held by other companies within the Admirals group.",
    },
    {
      title: "Potential Account Transfers",

      description:
        "If clients are offered a transfer to another group entity, they should review the new client agreement, applicable regulation, protection arrangements and trading conditions before accepting.",
    },
  ];

  return (
    <div className="my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {items.map((item) => (

        <div
          key={item.title}
          className="rounded-[14px] border border-[#dce6ef] bg-[#f8fafc] p-4 sm:p-5"
        >

          <h3 className="mb-2 text-[15px] font-bold leading-7 text-[#102747] sm:text-[17px]">
            {item.title}
          </h3>

          <p className="text-[13px] leading-7 text-[#475569] sm:text-[15px]">
            {item.description}
          </p>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   RELATED BROKER REVIEW
========================================================= */

function BrokerReviewCard() {
  return (
    <div className="my-8 overflow-hidden rounded-[20px] border border-[#dce6ef] bg-gradient-to-br from-[#f0f6ff] to-white">

      <div className="h-1 bg-[#176ac8]" />

      <div className="p-5 sm:p-7">

        <div className="mb-5 flex flex-col items-center gap-5 text-center sm:flex-row sm:text-start">

          <div className="flex h-[100px] w-[180px] shrink-0 items-center justify-center rounded-[14px] border border-[#e3eaf1] bg-white p-3 sm:h-[100px] sm:w-[170px]">

            <Image
              src="/brokers/admiral.png"
              alt="Admirals broker logo"
              width={220}
              height={100}
              className="h-auto max-h-[76px] w-full object-contain"
            />

          </div>

          <div className="min-w-0">

            <div className="mb-2 text-[12px] font-bold text-[#176ac8] sm:text-[13px]">
              FOREX BROKER REVIEWS
            </div>

            <h3 className="text-[22px] font-black leading-relaxed text-[#102747] sm:text-[26px]">
              Admirals Broker Review
            </h3>

            <p className="mt-1 text-[13px] leading-7 text-[#64748b] sm:text-[14px]">
              Independent and comprehensive review by Broker Alarab
            </p>

          </div>

        </div>

        <p className="mb-5 text-[14px] leading-8 text-[#475569] sm:text-[16px]">

          Explore our comprehensive review of Admirals,
          including its regulatory licences, legal entities,
          trading accounts, fees, spreads, available trading
          platforms, and the key advantages and disadvantages
          traders should consider.

        </p>

        <div className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-4">

          {[
            "Licences & Regulation",
            "Trading Accounts",
            "Fees & Spreads",
            "Pros & Cons",
          ].map((item) => (

            <div
              key={item}
              className="rounded-[9px] border border-[#dce6ef] bg-white px-2 py-3 text-center text-[12px] font-bold leading-6 text-[#475569] sm:text-[13px]"
            >
              {item}
            </div>

          ))}

        </div>

        <Link
          href={BROKER_HREF}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-3 rounded-[10px] bg-[#176ac8] px-6 py-3 text-[14px] font-bold text-white transition-colors hover:bg-[#1058a9] sm:w-auto sm:text-[15px]"
        >

          Read Full Admirals Review

          <span aria-hidden="true">→</span>

        </Link>

      </div>

    </div>
  );
}

/* =========================================================
   CLIENT CHECKLIST
========================================================= */

function ClientChecklist() {
  const items = [
    {
      title: "Identify the Legal Entity",

      description:
        "Review your client agreement to identify the legal company responsible for providing your trading services.",
    },
    {
      title: "Verify the Current Regulatory Status",

      description:
        "Check the firm's reference number and current authorisation status directly with the relevant financial regulator.",
    },
    {
      title: "Review Account Notifications",

      description:
        "Monitor official communications concerning open positions, withdrawals and potential changes to trading services.",
    },
    {
      title: "Retain Account Documentation",

      description:
        "Keep copies of account statements, deposit and withdrawal records, client agreements and official correspondence.",
    },
    {
      title: "Understand Available Client Protection",

      description:
        "Identify the complaints procedures and compensation arrangements applicable to the legal entity responsible for your account.",
    },
  ];

  return (
    <div className="my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white">

      <div className="bg-[#102747] px-4 py-4 text-[14px] font-bold text-white sm:px-5 sm:text-[16px]">

        What Should Admirals Clients Verify?

      </div>

      {items.map((item, index) => (

        <div
          key={item.title}
          className={`flex items-start gap-3 px-4 py-4 sm:gap-4 sm:px-5 ${
            index !== items.length - 1
              ? "border-b border-[#e3eaf1]"
              : ""
          }`}
        >

          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf3fa] text-[13px] font-black text-[#176ac8]">
            {index + 1}
          </span>

          <div className="min-w-0">

            <h3 className="mb-1 text-[14px] font-bold text-[#102747] sm:text-[16px]">
              {item.title}
            </h3>

            <p className="text-[13px] leading-7 text-[#475569] sm:text-[14px]">
              {item.description}
            </p>

          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   OFFICIAL SOURCE
========================================================= */

function ArticleSources() {
  return (
    <div className="my-5 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-[#f8fafc]">

      <div className="flex items-start gap-3 p-4 sm:gap-4 sm:p-5">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-[#102747] text-[12px] font-black text-white">

          FCA

        </div>

        <div className="min-w-0">

          <div className="mb-1 text-[12px] font-bold text-[#176ac8]">

            Official Regulatory Source

          </div>

          <a
            href={FCA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="break-words text-[14px] font-bold leading-7 text-[#102747] transition-colors hover:text-[#176ac8] hover:underline sm:text-[16px]"
          >

            Financial Conduct Authority (FCA)

            <span className="ms-2" aria-hidden="true">
              ↗
            </span>

          </a>

          <p className="mt-2 text-[12px] leading-7 text-[#64748b] sm:text-[13px]">

            Official Financial Services Register entry
            for Admiral Markets UK Ltd, Firm Reference
            Number 595450, including the firm&apos;s
            regulatory status and associated notices.

          </p>

          <div className="mt-3 inline-flex rounded-full bg-[#edf3fa] px-3 py-1.5 text-[11px] font-bold text-[#176ac8] sm:text-[12px]">

            Last verified: 13 December 2026

          </div>

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   ARTICLE PAGE
========================================================= */

export default function AdmiralsFCACancellationPage() {
  return (
    <ArticleLayout

      language="en"

      slug={SLUG}

      title={ARTICLE.title}

      description={ARTICLE.description}

      category={CATEGORY}

      categoryHref={CATEGORY_HREF}

      subcategory={ARTICLE.subcategory}

      articleType="News & Analysis"

      breadcrumbTitle={ARTICLE.shortTitle}

      author={ARTICLE.author}

      published={ARTICLE.published}

      modified={ARTICLE.modified}

      heroImage={HERO_IMAGE}

      heroImageAlt={
        ARTICLE_SEO.imageAlt || ARTICLE.title
      }

      heroImageCaption="Illustrative image – Broker Alarab"

      contents={contents}

      structuredData={
        <ArticleStructuredData config={ARTICLE_SEO} />
      }

      introduction={
        <>

          <Paragraph>

            In a significant development for the
            global forex and CFD brokerage industry,{" "}

            <Link
              href={BROKER_HREF}
              className="font-bold text-[#176ac8] hover:underline"
            >
              Admirals
            </Link>

            {" "}has applied to cancel its UK entity&apos;s
            authorisation with the Financial Conduct
            Authority (FCA), more than 13 years after
            receiving its British regulatory licence.

          </Paragraph>

          <Paragraph>

            Reports of the cancellation application
            emerged in late November 2026. The FCA&apos;s
            Financial Services Register, reviewed on
            13 December, confirmed that the firm&apos;s
            regulatory status was Applied to Cancel.
            The final cancellation had not been
            confirmed as of that verification date.

          </Paragraph>

          <Paragraph>

            The development follows a series of
            regulatory changes involving Admirals
            entities in other jurisdictions, including
            the United Arab Emirates and Estonia,
            against the background of weaker financial
            results in 2025. What does the UK
            cancellation application mean for the
            broker, its international operations and
            existing clients?

          </Paragraph>

        </>
      }

    >

      {/* =====================================================
          SECTION 1 – FCA CANCELLATION
      ====================================================== */}

      <ArticleSection

        id="fca-cancellation"

        eyebrow="Financial Regulation"

        title="Details of Admirals' FCA Licence Cancellation Application"

      >

        <Paragraph>

          According to the official Financial
          Services Register,{" "}

          <Strong>Admiral Markets UK Ltd</Strong>,

          {" "}which holds Firm Reference Number{" "}

          <Strong>595450</Strong>,

          {" "}has submitted an application to cancel
          its regulatory authorisation in the
          United Kingdom.

        </Paragraph>

        <RegulatoryKeyFacts />

        <Paragraph>

          The British entity received its FCA
          authorisation in June 2013, establishing
          a long-standing regulatory presence in
          one of the world&apos;s most important
          financial markets.

        </Paragraph>

        <Paragraph>

          The development is particularly noteworthy
          because FCA regulation is an important
          consideration in the assessment of forex
          and CFD brokers. Its regulatory framework
          includes requirements concerning conduct,
          client money, financial resources and
          complaint handling, depending on the
          permissions held and activities undertaken.

        </Paragraph>

        <RegulatoryDetailsTable />

      </ArticleSection>

      {/* =====================================================
          SECTION 2 – REGULATORY STATUS
      ====================================================== */}

      <ArticleSection

        id="regulatory-status"

        eyebrow="Current Regulatory Status"

        title="Has Admirals Lost Its UK FCA Licence?"

      >

        <Paragraph>

          The status displayed in the FCA register
          does not indicate that Admirals has already
          lost its British authorisation. There is an
          important regulatory distinction between
          submitting a cancellation application and
          receiving a final decision from the regulator.

        </Paragraph>

        <div className="my-6 rounded-[16px] border border-[#ead8b7] bg-[#fffbf2] p-5 sm:p-6">

          <div className="mb-3 text-[12px] font-bold text-[#92702d] sm:text-[13px]">

            Status Displayed in the FCA Register

          </div>

          <div className="mb-3 text-[23px] font-black text-[#92400e] sm:text-[30px]">

            Applied to Cancel

          </div>

          <p className="text-[14px] leading-8 text-[#475569] sm:text-[16px]">

            The firm has requested the cancellation
            of its authorisation but remains subject
            to the FCA&apos;s standards when dealing
            with customers. Clients are advised to
            contact the company to understand how
            the application affects their existing
            business arrangements.

          </p>

        </div>

        <Paragraph>

          A cancellation application does not, by
          itself, establish that the company has
          committed a regulatory violation, faced
          enforcement action or discontinued all
          of its international brokerage operations.

        </Paragraph>

        <Note
          title="Cancellation Application Is Not an Enforcement Action"
          tone="blue"
        >

          A firm&apos;s application to cancel its
          authorisation is different from a licence
          being withdrawn through regulatory enforcement.
          The reviewed Admirals register entry does
          not establish the detailed reasons for
          the application or specify a final
          cancellation date.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 3 – CANCELLATION PROCESS
      ====================================================== */}

      <ArticleSection

        id="cancellation-process"

        eyebrow="Regulatory Procedures"

        title="How Does the FCA Licence Cancellation Process Work?"

      >

        <Paragraph>

          Under the FCA&apos;s general cancellation
          procedures, financial firms seeking to
          surrender their authorisation must submit
          an application and address the arrangements
          for ending regulated activities and
          managing outstanding obligations towards
          their customers.

        </Paragraph>

        <CancellationProcess />

        <Paragraph>

          The regulatory review may consider client
          communications, outstanding complaints,
          potential liabilities and financial
          obligations that could remain after a
          firm stops conducting regulated business.
          The FCA can refuse cancellation where the
          applicable statutory conditions are not met,
          including considerations relating to
          consumer protection.

        </Paragraph>

        <Paragraph>

          General FCA guidance provides for a
          decision within six months for complete
          applications, while incomplete applications
          may take up to 12 months. These general
          regulatory timeframes should not be
          interpreted as a confirmed cancellation
          schedule for Admirals.

        </Paragraph>

        <Paragraph>

          Traders can learn more about regulatory
          authorities and the importance of
          verifying a broker&apos;s authorisation
          through our{" "}

          <Link
            href="/en/licenses"
            className="font-bold text-[#176ac8] hover:underline"
          >
            Forex Broker Licences and Regulators
          </Link>

          {" "}section.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 4 – GLOBAL RESTRUCTURING
      ====================================================== */}

      <ArticleSection

        id="global-restructuring"

        eyebrow="Global Business Strategy"

        title="UK Licence Cancellation Follows Other Regulatory Changes"

      >

        <Paragraph>

          The UK cancellation application is not
          the first significant regulatory change
          involving Admirals Group in recent years.
          The company has previously taken steps
          to reorganise its international presence
          and reduce the number of certain regulated
          entities within its corporate structure.

        </Paragraph>

        <RestructuringTimeline />

        <SubHeading>

          Reorganisation of European Operations

        </SubHeading>

        <Paragraph>

          Following the withdrawal of the Estonian
          entity&apos;s investment firm licence, the
          Estonian Financial Supervision Authority
          explained in a statement dated 6 May 2026
          that investment services in Europe would
          continue under the same commercial brand
          through{" "}

          <Strong>Admirals Europe Ltd</Strong>,

          {" "}the group&apos;s Cyprus-based regulated
          entity.

        </Paragraph>

        <Paragraph>

          The development illustrates how
          international brokerage groups may
          reorganise their business activities
          across multiple legal entities without
          necessarily discontinuing all services
          offered under their commercial brands.

        </Paragraph>

        <Note
          title="Reasons Behind the UK Cancellation Application"
          tone="blue"
        >

          The UK development is consistent with
          previous regulatory restructuring within
          the group. However, the FCA register does
          not provide a detailed explanation of the
          British cancellation application, and
          the reasons for previous licence
          cancellations cannot automatically be
          attributed to the UK decision.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 5 – FINANCIAL PERFORMANCE
      ====================================================== */}

      <ArticleSection

        id="financial-performance"

        eyebrow="Corporate Financial Performance"

        title="Admirals Group Financial Results Ahead of the UK Licence Cancellation"

      >

        <Paragraph>

          The regulatory development follows a
          challenging financial year for Admirals
          Group AS, according to its audited annual
          financial results for 2025, published on
          30 April 2026.

        </Paragraph>

        <Paragraph>

          The group reported a net loss of
          €18.5 million in 2025, compared with a
          net loss of €1.6 million in the previous
          financial year. Net trading income
          declined from €38.4 million in 2024
          to €17.4 million in 2025.

        </Paragraph>

        <FinancialHighlights />

        <FinancialComparisonTable />

        <Paragraph>

          Although the group reduced its operating
          expenses during the same period, the
          decline in net trading income was
          substantially greater than the reduction
          in operating costs, contributing to weaker
          annual financial performance.

        </Paragraph>

        <Paragraph>

          These results provide useful context
          for understanding the importance of
          operational efficiency and restructuring.
          However, they represent consolidated
          group-level financial figures for 2025,
          rather than the standalone results of
          Admiral Markets UK Ltd.

        </Paragraph>

        <Paragraph>

          The financial results do not establish
          a direct causal relationship between the
          group&apos;s losses and its UK FCA
          cancellation application.

        </Paragraph>

        <Note
          title="Do Financial Losses Indicate Insolvency?"
          tone="blue"
        >

          Reporting an annual financial loss does
          not automatically mean that a brokerage
          company is insolvent or unable to return
          client funds. Assessing financial stability
          requires current information about liquidity,
          regulatory capital, liabilities and the
          financial position of the relevant legal
          entity.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 6 – IMPACT ON CLIENTS
      ====================================================== */}

      <ArticleSection

        id="impact-on-clients"

        eyebrow="Impact on International Traders"

        title="What Does the UK Licence Cancellation Mean for Admirals Clients?"

      >

        <Paragraph>

          For traders in the United Kingdom,
          Europe, the Middle East, Southeast Asia
          and other international markets, the
          potential impact of the FCA cancellation
          application depends primarily on the legal
          entity responsible for their trading accounts.

        </Paragraph>

        <Paragraph>

          International forex and CFD brokers
          frequently operate through several
          regulated companies under a single
          commercial brand. Each legal entity
          may have different regulatory permissions,
          client protection arrangements and trading
          conditions.

        </Paragraph>

        <Paragraph>

          Consequently, clients in the United Arab
          Emirates, Saudi Arabia, Kuwait, Qatar,
          Malaysia, Indonesia or Thailand should
          not assume that their accounts are held
          under the British entity simply because
          the Admirals group has historically
          maintained FCA authorisation.

        </Paragraph>

        <ClientImpactCards />

        <SubHeading>

          Can Admirals Clients Continue Trading and Withdrawing Funds?

        </SubHeading>

        <Paragraph>

          The reviewed FCA register entry does
          not specify operational deadlines for
          closing open positions, withdrawing account
          balances or terminating client accounts
          with the British legal entity.

        </Paragraph>

        <Paragraph>

          Clients should therefore refer to official
          communications applicable to their specific
          accounts. The continued appearance of a
          firm in the regulatory register does not
          necessarily mean that all trading services
          remain available without operational
          restrictions or changes.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          RELATED BROKER REVIEW
      ====================================================== */}

      <BrokerReviewCard />

      {/* =====================================================
          SECTION 7 – CLIENT PROTECTION
      ====================================================== */}

      <ArticleSection

        id="client-protection"

        eyebrow="Investor Protection"

        title="What Happens to Client Protection After an FCA Cancellation Application?"

      >

        <Paragraph>

          Regulatory protection is one of the
          most important considerations when a
          forex or CFD broker undergoes a change
          in its licensing status.

        </Paragraph>

        <Paragraph>

          In the United Kingdom, eligible customers
          of regulated financial firms may have
          access to complaints resolution through
          the{" "}

          <Strong>Financial Ombudsman Service</Strong>,

          {" "}while compensation may be available
          in certain circumstances through the{" "}

          <Strong>
            Financial Services Compensation Scheme (FSCS)
          </Strong>.

        </Paragraph>

        <Paragraph>

          These protections are not universal.
          Eligibility depends on the legal entity,
          regulated activities, nature of the
          complaint or claim, and other applicable
          conditions. Compensation arrangements do
          not protect traders against ordinary
          investment or market losses.

        </Paragraph>

        <Paragraph>

          The cancellation of a regulatory
          authorisation does not necessarily
          extinguish customer rights relating to
          previous transactions. Equally, a British
          regulatory licence does not automatically
          extend the same protections to accounts
          held with other entities outside the
          United Kingdom.

        </Paragraph>

        <ClientChecklist />

        <Note
          title="FCA Warnings About Clone Firms"
          tone="blue"
        >

          The FCA register entry for Admiral
          Markets UK Ltd also contains notices
          concerning unauthorised parties impersonating
          the legitimate company. These notices
          relate to clone firms and should not
          be interpreted as allegations against
          Admirals itself or as established reasons
          for the cancellation application.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 8 – EDITORIAL ANALYSIS
      ====================================================== */}

      <ArticleSection

        id="editorial-analysis"

        eyebrow="Editorial Analysis"

        title="Broker Alarab's Analysis: What a Potential UK Market Exit Could Mean"

      >

        <Paragraph>

          From an industry perspective, an
          application to cancel a British
          regulatory authorisation held for
          more than 13 years represents a
          notable development in Admirals&apos;
          international regulatory structure.

        </Paragraph>

        <Paragraph>

          The development is particularly relevant
          when considered alongside the group&apos;s
          previous regulatory changes in the
          United Arab Emirates and Estonia during
          2025 and 2026.

        </Paragraph>

        <Paragraph>

          International forex and CFD brokers
          face the challenge of balancing regulatory
          compliance expenses, capital requirements
          and operational costs against the
          commercial viability of maintaining
          regulated operations across multiple
          jurisdictions.

        </Paragraph>

        <Paragraph>

          For Admirals, important developments
          to monitor include the group&apos;s
          restructuring arrangements, continuity
          of services and fulfilment of obligations
          towards clients throughout any transition.

        </Paragraph>

        <Paragraph>

          Broker Alarab considers current,
          independently verified regulatory information
          an essential part of evaluating any
          brokerage company. A broker&apos;s operating
          history and brand recognition cannot
          replace an assessment of its current
          licences and the legal entity responsible
          for providing services to individual clients.

        </Paragraph>

        <Paragraph>

          A final decision from the FCA, together
          with any additional official disclosures
          concerning arrangements for customers
          of Admiral Markets UK Ltd, remains among
          the most important developments to follow.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 9 – FAQ
      ====================================================== */}

      <ArticleSection

        id="faq"

        eyebrow="Questions & Answers"

        title="Frequently Asked Questions About Admirals' FCA Licence Cancellation"

      >

        <div className="space-y-3">

          <FAQItem question="Has the FCA cancelled Admirals' UK licence?">

            As of 13 December 2026, the FCA
            register listed Admiral Markets UK Ltd
            as Applied to Cancel. The company had
            submitted a cancellation application,
            but final cancellation had not been
            confirmed in the reviewed register entry.

          </FAQItem>

          <FAQItem question="Why is Admirals seeking to exit the UK market?">

            The application follows previous
            changes to the group&apos;s international
            regulatory structure. However, the
            FCA register does not establish the
            detailed commercial or operational
            reasons behind the British cancellation
            application.

          </FAQItem>

          <FAQItem question="When did Admirals receive its FCA licence?">

            Admiral Markets UK Ltd received its
            British regulatory authorisation in
            June 2013 and holds Firm Reference
            Number 595450.

          </FAQItem>

          <FAQItem question="Has Admirals cancelled licences in other countries?">

            The group announced the cancellation
            of its Abu Dhabi entity&apos;s financial
            services permission in November 2025.
            The withdrawal of its Estonian
            investment firm licence subsequently
            took effect on 28 April 2026.
            These developments do not establish
            that all of the group&apos;s international
            licences have been cancelled.

          </FAQItem>

          <FAQItem question="Does Admirals' FCA cancellation application mean the broker is insolvent?">

            No. A regulatory cancellation
            application is not an insolvency
            declaration. Annual financial losses
            alone are also insufficient to establish
            that a company cannot meet its
            financial obligations.

          </FAQItem>

          <FAQItem question="Will international Admirals clients be affected by the UK licence cancellation?">

            The potential impact depends on
            the legal entity responsible for
            the client&apos;s account. Accounts held
            with other regulated Admirals entities
            do not automatically lose their existing
            regulatory status because of the British
            cancellation application.

          </FAQItem>

          <FAQItem question="Are Admirals client funds still protected during the cancellation process?">

            The FCA states that the firm remains
            responsible for meeting its standards
            when dealing with customers during
            the cancellation process. The scope
            of applicable protection or compensation
            depends on the legal entity, client
            eligibility and the nature of the claim.

          </FAQItem>

          <FAQItem question="How long does it take to cancel an FCA licence?">

            General FCA procedures provide
            for a decision within six months
            for complete applications, with
            incomplete applications potentially
            taking up to 12 months. A final
            cancellation date for Admirals had
            not been confirmed in the reviewed
            register entry.

          </FAQItem>

          <FAQItem question="How can I verify Admirals' current FCA regulatory status?">

            Search for Admiral Markets UK Ltd
            in the official FCA Financial Services
            Register using Firm Reference Number
            595450. The register provides the
            firm&apos;s latest recorded regulatory
            status and associated notices.

          </FAQItem>

        </div>

      </ArticleSection>

      {/* =====================================================
          SECTION 10 – SOURCES
      ====================================================== */}

      <ArticleSection

        id="sources"

        eyebrow="References & Verification"

        title="Official Sources and Information Verification"

      >

        <Paragraph>

          The principal regulatory development
          covered in this report is based on
          information displayed in the official
          Financial Services Register of the
          Financial Conduct Authority, reviewed
          on 13 December 2026.

        </Paragraph>

        <ArticleSources />

        <div className="my-5 rounded-[14px] border border-[#dce6ef] bg-white p-4 sm:p-5">

          <h3 className="mb-3 text-[15px] font-bold text-[#102747] sm:text-[17px]">

            Official Documents Used to Verify Background Information

          </h3>

          <div className="space-y-3 text-[13px] leading-7 text-[#475569] sm:text-[14px]">

            <div className="border-b border-[#e3eaf1] pb-3">

              Admirals Group AS disclosure concerning
              the cancellation of the financial
              services permission held by Admirals
              MENA Limited in the United Arab
              Emirates, published in November 2025.

            </div>

            <div className="border-b border-[#e3eaf1] pb-3">

              Admiral Markets AS disclosure concerning
              the withdrawal of its Estonian
              investment firm licence, effective
              28 April 2026.

            </div>

            <div className="border-b border-[#e3eaf1] pb-3">

              Estonian Financial Supervision Authority
              (Finantsinspektsioon) statement dated
              6 May 2026.

            </div>

            <div className="border-b border-[#e3eaf1] pb-3">

              Admirals Group AS audited annual
              financial report for 2025, published
              on 30 April 2026.

            </div>

            <div>

              Financial Conduct Authority general
              regulatory guidance concerning the
              cancellation of financial firms&apos;
              authorisations and registrations.

            </div>

          </div>

        </div>

        <div className="mt-7 rounded-[12px] border border-[#e3eaf1] bg-[#f8fafc] p-4 sm:p-5">

          <p className="text-[12px] leading-7 text-[#64748b] sm:text-[13px]">

            <strong className="text-[#102747]">

              Disclaimer:

            </strong>

            {" "}This article has been prepared by
            the Broker Alarab editorial team for
            informational and educational purposes
            only. It does not constitute an
            investment recommendation or an
            assessment of the company&apos;s solvency.
            Regulatory and financial information
            may change after publication. Readers
            should consult official regulatory
            registers and company disclosures for
            the latest information.

          </p>

        </div>

      </ArticleSection>

    </ArticleLayout>
  );
}
