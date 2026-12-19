
import Link from "next/link";

import ArticleLayout from "@/app/components/editorial/ArticleLayout";

import {
  ArticleSection,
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
   IG GROUP – UNDERDOG ACQUISITION
========================================================= */

const SLUG = "ig-group-underdog-acquisition";

const CATEGORY = "Forex Broker News";

const CATEGORY_HREF = "/en/forex-broker-news";

const HERO_IMAGE =
  "/articles/ig-group-underdog-acquisition.webp";

const BROKER_HREF = "/en/brokers/ig";

const ARTICLE = {
  title:
    "IG Group Completes Underdog Acquisition",

  seoTitle:
    "IG Group Completes Underdog Acquisition",

  description:
    "IG Group has completed its acquisition of US-based Underdog in a deal initially valued at up to $1.3 billion, expanding its US presence and diversifying its revenue streams.",

  shortTitle:
    "IG Group Acquires Underdog",

  subcategory: CATEGORY,

  author: "Broker Alarab Editorial Team",

  published: "2026-12-18",

  modified: "2026-12-18",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const sources = [
  {
    title:
      "IG Group – Underdog Acquisition Closing",

    url:
      "https://www.iggroup.com/investor-relations/press-releases/2026/underdog-acquisition-closing",
  },
  {
    title:
      "IG Group – Underdog Investor Seminar Presentation",

    url:
      "https://www.iggroup.com/~/media/Files/I/IG-Group/documents/investors/financial-results/results-reports-and-presentations/2026/ud-investor-seminar-deck.pdf",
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
    "IG Group completes the acquisition of US-based Underdog as part of its international expansion and diversification strategy",

  imageWidth: 1774,

  imageHeight: 887,

  hasTranslation: true,

  tags: [
    "IG Group",
    "IG",
    "Underdog",
    "Corporate Acquisitions",
    "Prediction Markets",
    "United States",
    "Online Trading",
    "Forex Broker News",
  ],

  keywords: [
    "IG Group Underdog acquisition",
    "IG Group acquisition",
    "IG Group news",
    "Underdog acquisition 2026",
    "IG acquires Underdog",
    "IG Group US expansion",
    "Underdog financial results",
    "IG broker review",
    "Forex broker acquisitions",
    "Prediction markets",
    "Forex broker news",
  ],

  about: [
    {
      "@type": "Organization",
      name: "IG Group Holdings plc",
      url: "https://www.iggroup.com",
    },
    {
      "@type": "Organization",
      name: "Underdog Sports Holdings Inc.",
    },
    {
      "@type": "Thing",
      name: "Corporate Acquisitions",
    },
    {
      "@type": "Thing",
      name: "Prediction Markets",
    },
    {
      "@type": "Thing",
      name: "Financial Technology",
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
    id: "acquisition-details",
    label: "Details of the IG Group Underdog acquisition",
  },
  {
    id: "deal-value",
    label: "How much is the acquisition worth?",
  },
  {
    id: "underdog-business",
    label: "What is Underdog?",
  },
  {
    id: "financial-performance",
    label: "Underdog revenue growth and financial performance",
  },
  {
    id: "us-expansion",
    label: "IG Group's expansion in the United States",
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
    label: "Official sources",
  },
];

/* =========================================================
   ACQUISITION KEY FACTS
========================================================= */

function AcquisitionKeyFacts() {
  const facts = [
    {
      label: "Maximum Announced Value",
      value: "$1.3B",
      description: "Initial agreement",
    },
    {
      label: "Ownership Acquired",
      value: "100%",
      description: "Entire share capital",
    },
    {
      label: "New Shares",
      value: "24.1M",
      description: "IG Group shares",
    },
    {
      label: "Completion Date",
      value: "Dec 9",
      description: "2026",
    },
  ];

  return (
    <div className="my-6 grid grid-cols-2 gap-3 lg:grid-cols-4">

      {facts.map((fact) => (
        <div
          key={fact.label}
          className="rounded-[15px] border border-[#dce6ef] bg-[#f7faff] px-3 py-5 text-center sm:px-4"
        >

          <div className="mb-3 text-[12px] font-bold text-[#64748b] sm:text-[13px]">
            {fact.label}
          </div>

          <div className="text-[23px] font-black leading-tight text-[#102747] sm:text-[28px]">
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
   ACQUISITION DETAILS TABLE
========================================================= */

const acquisitionDetails = [
  {
    label: "Acquiring Company",
    value: "IG Group Holdings plc",
  },
  {
    label: "Acquired Company",
    value: "Underdog Sports Holdings, Inc.",
  },
  {
    label: "Target Market",
    value: "United States",
  },
  {
    label: "Ownership Acquired",
    value: "100%",
  },
  {
    label: "Initial Announcement",
    value: "30 July 2026",
  },
  {
    label: "Completion Date",
    value: "9 December 2026",
  },
  {
    label: "New Shares Issued",
    value: "24,097,423",
  },
  {
    label: "Transaction Status",
    value: "Acquisition Completed",
  },
];

function AcquisitionDetailsTable() {
  return (
    <div className="my-6 overflow-hidden rounded-[16px] border border-[#dce6ef]">

      <table className="w-full table-fixed border-collapse text-center">

        <thead className="bg-[#102747] text-white">

          <tr>
            <th className="w-[40%] px-3 py-4 text-[13px] font-bold sm:px-5 sm:text-[15px]">
              Item
            </th>

            <th className="px-3 py-4 text-[13px] font-bold sm:px-5 sm:text-[15px]">
              Details
            </th>
          </tr>

        </thead>

        <tbody>

          {acquisitionDetails.map((item, index) => (

            <tr
              key={item.label}
              className={
                index % 2 === 0
                  ? "bg-white"
                  : "bg-[#f6f9fc]"
              }
            >

              <td className="break-words border-t border-[#e3eaf1] px-3 py-4 text-[13px] font-bold leading-7 text-[#102747] sm:px-5 sm:text-[15px]">
                {item.label}
              </td>

              <td
                className={`break-words border-t border-[#e3eaf1] px-3 py-4 text-[13px] leading-7 sm:px-5 sm:text-[15px] ${
                  index === acquisitionDetails.length - 1
                    ? "font-bold text-[#15803d]"
                    : "text-[#475569]"
                }`}
              >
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
   DEAL VALUE BREAKDOWN
========================================================= */

function DealValueBreakdown() {
  return (
    <div className="my-6 rounded-[18px] border border-[#dce6ef] bg-[#f8fafc] p-5 sm:p-7">

      <div className="mb-2 text-[13px] font-bold text-[#64748b] sm:text-[15px]">
        Maximum Announced Transaction Value
      </div>

      <div className="mb-2 text-[32px] font-black leading-tight text-[#102747] sm:text-[44px]">
        $1.3 Billion
      </div>

      <div className="mb-6 text-[13px] text-[#64748b] sm:text-[14px]">
        Based on the initial acquisition agreement
      </div>

      <div className="mb-5 flex h-5 overflow-hidden rounded-full bg-[#e3eaf1]">

        <div
          className="bg-[#176ac8]"
          style={{ width: "84.62%" }}
        />

        <div
          className="bg-[#91b9e8]"
          style={{ width: "15.38%" }}
        />

      </div>

      <div className="space-y-4">

        <div className="flex flex-wrap items-center justify-between gap-2">

          <div className="flex items-center gap-2">

            <span className="h-3 w-3 shrink-0 rounded-sm bg-[#176ac8]" />

            <span className="text-[13px] font-semibold text-[#475569] sm:text-[15px]">
              Initial Enterprise Value
            </span>

          </div>

          <strong className="text-[15px] text-[#102747] sm:text-[18px]">
            $1.1 Billion
          </strong>

        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">

          <div className="flex items-center gap-2">

            <span className="h-3 w-3 shrink-0 rounded-sm bg-[#91b9e8]" />

            <span className="text-[13px] font-semibold text-[#475569] sm:text-[15px]">
              Performance-Based Earn-Out
            </span>

          </div>

          <strong className="text-[15px] text-[#102747] sm:text-[18px]">
            $200 Million
          </strong>

        </div>

      </div>

      <div className="mt-5 border-t border-[#dce6ef] pt-4 text-[12px] leading-7 text-[#64748b] sm:text-[13px]">

        Figures reflect the initially announced
        transaction structure and do not represent
        the final acquisition-date accounting value.

      </div>

    </div>
  );
}

/* =========================================================
   UNDERDOG FINANCIAL PERFORMANCE
========================================================= */

const revenueData = [
  { year: "2023", revenue: 151 },
  { year: "2024", revenue: 271 },
  { year: "2025", revenue: 441 },
];

function RevenueGrowthChart() {
  const maxRevenue = Math.max(
    ...revenueData.map((item) => item.revenue)
  );

  return (
    <div className="my-6 rounded-[18px] border border-[#dce6ef] bg-white p-5 sm:p-7">

      <h3 className="mb-1 text-[17px] font-black text-[#102747] sm:text-[21px]">
        Underdog Net Revenue Growth
      </h3>

      <p className="mb-6 text-[12px] text-[#64748b] sm:text-[13px]">
        Figures in millions of US dollars
      </p>

      <div className="space-y-5">

        {revenueData.map((item) => (

          <div key={item.year}>

            <div className="mb-2 flex items-center justify-between gap-3">

              <span className="text-[14px] font-bold text-[#475569] sm:text-[16px]">
                {item.year}
              </span>

              <span className="text-[15px] font-black tabular-nums text-[#102747] sm:text-[18px]">
                ${item.revenue}M
              </span>

            </div>

            <div className="h-6 overflow-hidden rounded-md bg-[#edf2f7] sm:h-8">

              <div
                className={
                  item.year === "2025"
                    ? "h-full rounded-md bg-[#176ac8]"
                    : "h-full rounded-md bg-[#91b9e8]"
                }
                style={{
                  width: `${(item.revenue / maxRevenue) * 100}%`,
                }}
              />

            </div>

          </div>

        ))}

      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">

        <div className="rounded-[12px] bg-[#f0f6ff] p-3 text-center sm:p-5">

          <div className="text-[24px] font-black text-[#102747] sm:text-[32px]">
            $441M
          </div>

          <div className="mt-1 text-[12px] font-medium leading-6 text-[#64748b] sm:text-[13px]">
            2025 Net Revenue
          </div>

        </div>

        <div className="rounded-[12px] bg-[#f0f9f4] p-3 text-center sm:p-5">

          <div className="text-[24px] font-black text-[#15803d] sm:text-[32px]">
            +62.7%
          </div>

          <div className="mt-1 text-[12px] font-medium leading-6 text-[#64748b] sm:text-[13px]">
            Year-on-Year Growth
          </div>

        </div>

      </div>

      <div className="mt-5 border-t border-[#e3eaf1] pt-4 text-[11px] leading-6 text-[#64748b] sm:text-[12px]">

        Source: IG Group Underdog investor seminar
        presentation, 8 October 2026. Financial results
        for 2023–2025 are audited. The growth rate is
        calculated by Broker Alarab using the reported
        revenue figures.

      </div>

    </div>
  );
}

/* =========================================================
   US MARKET EXPANSION
========================================================= */

function USRevenueComparison() {
  const items = [
    {
      title: "IG Group Standalone",
      value: 19,
      color: "bg-[#94a3b8]",
    },
    {
      title: "Combined Pro Forma Revenue",
      value: 41,
      color: "bg-[#176ac8]",
    },
  ];

  return (
    <div className="my-6 rounded-[18px] border border-[#dce6ef] bg-[#f8fafc] p-5 sm:p-7">

      <h3 className="mb-1 text-[17px] font-black text-[#102747] sm:text-[21px]">
        US Share of Group Revenue
      </h3>

      <p className="mb-6 text-[12px] text-[#64748b] sm:text-[13px]">
        Standalone versus combined pro forma figures
      </p>

      <div className="space-y-5">

        {items.map((item) => (

          <div key={item.title}>

            <div className="mb-2 flex items-center justify-between gap-3">

              <span className="text-[13px] font-bold leading-6 text-[#475569] sm:text-[15px]">
                {item.title}
              </span>

              <span className="text-[21px] font-black text-[#102747] sm:text-[25px]">
                {item.value}%
              </span>

            </div>

            <div className="h-6 overflow-hidden rounded-md bg-[#e5ebf2] sm:h-8">

              <div
                className={`h-full rounded-md ${item.color}`}
                style={{ width: `${item.value}%` }}
              />

            </div>

          </div>

        ))}

      </div>

      <div className="mt-6 rounded-[12px] border border-[#dce6ef] bg-white p-4 text-center">

        <div className="text-[25px] font-black text-[#176ac8] sm:text-[32px]">
          +22 Percentage Points
        </div>

        <div className="mt-1 text-[12px] font-medium leading-7 text-[#64748b] sm:text-[13px]">
          Difference in US Revenue Contribution
        </div>

      </div>

      <p className="mt-4 text-[11px] leading-6 text-[#64748b] sm:text-[12px]">

        Based on the 12 months ended 30 September
        2026, as presented in IG Group&apos;s investor
        seminar. These are illustrative pro forma
        figures, not actual post-acquisition results.

      </p>

    </div>
  );
}

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

function ArticleSources() {
  const sourceDescriptions = [
    "Official announcement confirming completion of the acquisition – 9 December 2026",
    "Investor presentation covering the transaction structure, financial performance and strategic rationale – 8 October 2026",
  ];

  return (
    <div className="my-5 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white">

      {sources.map((source, index) => (

        <div
          key={source.url}
          className={`flex items-start gap-3 px-4 py-4 sm:px-5 ${
            index !== sources.length - 1
              ? "border-b border-[#e3eaf1]"
              : ""
          }`}
        >

          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf3fa] text-[13px] font-black text-[#176ac8]">

            {index + 1}

          </span>

          <div className="min-w-0">

            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="break-words text-[14px] font-bold leading-7 text-[#176ac8] hover:underline sm:text-[16px]"
            >

              {source.title}

              <span className="ms-2" aria-hidden="true">
                ↗
              </span>

            </a>

            <p className="mt-1 text-[12px] leading-6 text-[#64748b] sm:text-[13px]">

              {sourceDescriptions[index]}

            </p>

          </div>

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
    <div className="my-8 overflow-hidden rounded-[18px] border border-[#dce6ef] bg-[#f7faff]">

      <div className="h-1 bg-[#176ac8]" />

      <div className="flex flex-col gap-5 p-5 sm:p-7 lg:flex-row lg:items-center lg:justify-between">

        <div className="min-w-0 flex-1">

          <div className="mb-2 text-[12px] font-bold text-[#176ac8] sm:text-[13px]">
            FOREX BROKER REVIEWS
          </div>

          <h3 className="mb-2 text-[22px] font-black leading-relaxed text-[#102747] sm:text-[26px]">
            IG Broker Review
          </h3>

          <p className="text-[14px] leading-8 text-[#475569] sm:text-[15px]">

            Explore Broker Alarab&apos;s comprehensive
            review of IG, including its regulatory
            licences, trading accounts, fees,
            available platforms and key advantages
            and disadvantages.

          </p>

        </div>

        <Link
          href={BROKER_HREF}
          className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-3 rounded-[10px] bg-[#176ac8] px-6 py-3 text-[14px] font-bold text-white transition-colors hover:bg-[#1058a9] sm:w-fit sm:text-[15px]"
        >

          Read Full IG Review

          <span aria-hidden="true">→</span>

        </Link>

      </div>

    </div>
  );
}

/* =========================================================
   ARTICLE PAGE
========================================================= */

export default function IGGroupUnderdogAcquisitionPage() {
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

            Global online trading and investment provider{" "}

            <Link
              href={BROKER_HREF}
              className="font-bold text-[#176ac8] hover:underline"
            >
              IG Group
            </Link>

            {" "}announced on 9 December 2026
            that it had completed the acquisition
            of US-based Underdog Sports Holdings,
            marking a significant step in the group&apos;s
            strategy to expand its American presence
            and diversify its revenue streams.

          </Paragraph>

          <Paragraph>

            The transaction was completed more than
            four months after the initial agreement
            was announced on 30 July 2026, with a
            maximum announced consideration of
            approximately $1.3 billion, including
            additional performance-based payments.

          </Paragraph>

        </>
      }

    >

      {/* =====================================================
          SECTION 1 – ACQUISITION DETAILS
      ====================================================== */}

      <ArticleSection

        id="acquisition-details"

        eyebrow="Corporate Acquisitions & Expansion"

        title="Details of the IG Group Underdog Acquisition"

      >

        <Paragraph>

          IG Group confirmed the completion of
          its acquisition of the entire share
          capital of{" "}

          <Strong>
            Underdog Sports Holdings, Inc.
          </Strong>

          , strengthening the group&apos;s position
          in the United States while expanding
          its exposure to new digital products
          and customer segments.

        </Paragraph>

        <AcquisitionKeyFacts />

        <Paragraph>

          As part of the upfront consideration,
          IG Group issued 24,097,423 new ordinary
          shares to Underdog shareholders. These
          shares were admitted to trading on the
          London Stock Exchange on 10 December
          2026, increasing the company&apos;s total
          ordinary shares carrying voting rights
          to 361,133,138.

        </Paragraph>

        <AcquisitionDetailsTable />

      </ArticleSection>

      {/* =====================================================
          SECTION 2 – DEAL VALUE
      ====================================================== */}

      <ArticleSection

        id="deal-value"

        eyebrow="Transaction Structure"

        title="How Much Is IG Group's Underdog Acquisition Worth?"

      >

        <Paragraph>

          Under the original acquisition agreement,
          the transaction was based on an initial
          enterprise value of approximately
          $1.1 billion, with an additional
          earn-out of up to $200 million subject
          to Underdog achieving specified
          revenue and profitability targets.

        </Paragraph>

        <DealValueBreakdown />

        <Paragraph>

          The transaction combines cash
          consideration and newly issued IG
          Group shares. The final acquisition
          value depends on closing adjustments,
          the value of the share consideration
          and the achievement of conditions
          associated with additional payments.

        </Paragraph>

        <Note
          title="Announced Value vs. Final Acquisition Value"
          tone="blue"
        >

          The $1.3 billion figure represents the
          maximum announced transaction value
          under the original agreement. It does
          not mean that IG Group paid the full
          amount at completion. The closing
          announcement did not disclose a final
          acquisition-date accounting valuation.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 3 – UNDERDOG BUSINESS
      ====================================================== */}

      <ArticleSection

        id="underdog-business"

        eyebrow="Company Overview"

        title="What Is Underdog?"

      >

        <Paragraph>

          Founded in 2020, Underdog is a US-based
          technology company operating in daily
          fantasy sports, prediction markets and
          infrastructure related to event-based
          contracts.

        </Paragraph>

        <Paragraph>

          Prediction markets involve contracts
          based on the outcomes of future events,
          subject to the characteristics of the
          products offered and the applicable
          regulatory framework. These products
          differ from traditional foreign exchange
          and contract for difference (CFD) trading.

        </Paragraph>

        <Paragraph>

          The acquisition provides IG Group with
          access to an established customer base,
          technology infrastructure and a new
          business segment beyond its traditional
          brokerage operations.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 4 – FINANCIAL PERFORMANCE
      ====================================================== */}

      <ArticleSection

        id="financial-performance"

        eyebrow="Financial Performance"

        title="Underdog Revenue Growth Before the Acquisition"

      >

        <Paragraph>

          According to IG Group&apos;s official investor
          presentation published in October 2026,
          Underdog experienced substantial revenue
          growth in recent years. Its annual net
          revenue increased from $151 million
          in 2023 to $441 million in 2025.

        </Paragraph>

        <RevenueGrowthChart />

        <Paragraph>

          This represents year-on-year revenue
          growth of approximately 62.7% in 2025.
          The company&apos;s historical expansion
          provides important context for IG
          Group&apos;s acquisition strategy, although
          future performance remains subject
          to commercial and regulatory risks.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 5 – US EXPANSION
      ====================================================== */}

      <ArticleSection

        id="us-expansion"

        eyebrow="International Expansion"

        title="Why Has IG Group Acquired Underdog?"

      >

        <Paragraph>

          The acquisition forms part of IG
          Group&apos;s strategy to increase its exposure
          to the United States and diversify
          its business beyond traditional
          leveraged financial products.

        </Paragraph>

        <Paragraph>

          According to the group&apos;s investor
          presentation, combining the financial
          figures of both companies increases
          the US contribution to total group
          revenue from 19% on a standalone basis
          to 41% on a pro forma basis.

        </Paragraph>

        <USRevenueComparison />

        <Paragraph>

          The transaction also complements IG
          Group&apos;s broader portfolio of brands,
          including tastytrade, Freetrade and
          Independent Reserve, which operate
          across exchange-traded derivatives,
          stock investing and digital assets.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 6 – EDITORIAL ANALYSIS
      ====================================================== */}

      <ArticleSection

        id="editorial-analysis"

        eyebrow="Editorial Analysis"

        title="Broker Alarab's Analysis: What the Deal Means for Online Trading"

      >

        <Paragraph>

          IG Group&apos;s acquisition of Underdog
          reflects a broader diversification trend
          among international brokerage companies,
          as established financial trading groups
          expand into adjacent products and
          technology-driven business segments.

        </Paragraph>

        <Paragraph>

          While the acquisition may provide
          additional growth opportunities,
          prediction markets and fantasy sports
          introduce distinct regulatory and
          commercial risks compared with
          traditional forex and CFD brokerage
          operations.

        </Paragraph>

        <Paragraph>

          For existing IG clients across
          international markets, the acquisition
          does not automatically change their
          trading conditions, account agreements
          or the regulatory entity responsible
          for their accounts. It also does not
          establish that Underdog products will
          become available to existing IG clients.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 7 – FAQ
      ====================================================== */}

      <ArticleSection

        id="faq"

        eyebrow="Questions & Answers"

        title="Frequently Asked Questions About the IG Group Underdog Acquisition"

      >

        <div className="space-y-3">

          <FAQItem question="Has IG Group completed the acquisition of Underdog?">

            Yes. IG Group officially confirmed
            the completion of the acquisition
            on 9 December 2026, following the
            initial announcement on 30 July 2026.

          </FAQItem>

          <FAQItem question="How much did IG Group agree to pay for Underdog?">

            The maximum initially announced
            transaction value was approximately
            $1.3 billion, including performance-based
            payments. The closing announcement
            did not disclose the final acquisition-date
            accounting valuation.

          </FAQItem>

          <FAQItem question="Is Underdog a forex broker?">

            No. Underdog primarily operates
            in prediction markets and daily
            fantasy sports, which differ from
            traditional forex brokerage services.

          </FAQItem>

          <FAQItem question="Will the Underdog acquisition affect existing IG trading accounts?">

            The acquisition does not automatically
            change existing account conditions
            or regulatory arrangements. Any future
            changes would depend on official
            company announcements and the
            relevant client agreements.

          </FAQItem>

        </div>

      </ArticleSection>

      {/* =====================================================
          SECTION 8 – OFFICIAL SOURCES
      ====================================================== */}

      <ArticleSection

        id="sources"

        eyebrow="References & Verification"

        title="Official Sources"

      >

        <Paragraph>

          This report is based on IG Group&apos;s
          official announcement confirming
          completion of the Underdog acquisition,
          together with its investor presentation
          covering the transaction structure,
          Underdog&apos;s financial performance
          and the strategic rationale for
          expanding in the United States.

        </Paragraph>

        <ArticleSources />

      </ArticleSection>

      {/* =====================================================
          RELATED BROKER REVIEW
      ====================================================== */}

      <BrokerReviewCard />

      <div className="my-6 rounded-[12px] border border-[#e3eaf1] bg-[#f8fafc] p-4 sm:p-5">

        <p className="text-[12px] leading-7 text-[#64748b] sm:text-[13px]">

          <strong className="text-[#102747]">
            Disclaimer:
          </strong>

          {" "}This article has been prepared by
          the Broker Alarab editorial team for
          informational and educational purposes
          only. It does not constitute an investment
          recommendation or an endorsement of
          the products and activities discussed.
          Financial and regulatory information
          may change after publication.

        </p>

      </div>

    </ArticleLayout>
  );
}
