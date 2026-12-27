import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ArticleSection,
  SubHeading,
  Paragraph,
  Note,
  ArticleList,
} from "@/app/components/editorial/ArticleComponents";

import CountryLayout from "../CountryLayout";
import BrokerRanking from "../components/BrokerRanking";
import AccountComparison from "../components/AccountComparison";
import CountryTopThree from "../components/CountryTopThree";
import CountryDataTable from "../components/CountryDataTable";
import CountryRelatedArticles from "../components/CountryRelatedArticles";
import CountryResourceGrid from "../components/CountryResourceGrid";

import { getCountryV2Data } from "../lib/getCountryData";
import { getSponsoredPartner } from "../lib/getSponsoredPartner";
import { brokerHref } from "../lib/brokerUtils";

/* =========================================================
   EGYPT — ENGLISH COUNTRY PAGE V2
========================================================= */

export const EGYPT_EN_TITLE =
  "Best Forex Brokers in Egypt 2027";

export const EGYPT_EN_DESCRIPTION =
  "Compare the best forex brokers in Egypt for 2027, including regulation, trading platforms, spreads, cent accounts, Islamic accounts and EGP funding considerations.";

export const EGYPT_EN_UPDATED = "2026-12-26";

// Rounded illustrative reference based on CBE rates
// published on December 24, 2026.
// This is not a fixed or live exchange rate.

const USD_EGP_REFERENCE = 54;
const USD_EGP_REFERENCE_DATE = "December 24, 2026";

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const CONTENTS = [
  { id: "top-brokers", label: "Best forex brokers in Egypt" },
  { id: "compare-accounts", label: "Compare forex trading accounts" },
  { id: "broker-selection", label: "How to compare forex brokers" },
  { id: "forex-regulation", label: "Is forex trading legal in Egypt?" },
  { id: "international-regulation", label: "International broker regulation" },
  { id: "local-vs-international", label: "Local and international brokerage services" },
  { id: "egp-funding", label: "EGP deposits and withdrawals" },
  { id: "currency-risk", label: "EGP exchange rates and currency exposure" },
  { id: "minimum-deposit", label: "Minimum deposits in Egyptian pounds" },
  { id: "low-deposit-accounts", label: "Low-deposit and cent accounts" },
  { id: "trading-costs", label: "Spreads, commissions and trading costs" },
  { id: "trading-platforms", label: "Best forex trading platforms" },
  { id: "islamic-accounts", label: "Islamic and swap-free accounts" },
  { id: "gold-trading", label: "Gold trading and Egyptian gold prices" },
  { id: "financial-markets", label: "Forex and international financial markets" },
  { id: "market-hours", label: "Forex market hours in Egypt" },
  { id: "account-eligibility", label: "Account eligibility and documentation" },
  { id: "taxation", label: "Forex trading taxes in Egypt" },
  { id: "broker-safety", label: "Broker safety and client protection" },
  { id: "risk-management", label: "Leverage, position sizing and risk" },
  { id: "faq", label: "Frequently asked questions" },
  { id: "official-sources", label: "Sources and references" },
];

/* =========================================================
   HELPERS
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
      className="font-bold text-[#176ac8] hover:underline"
    >
      {children}
    </Link>
  );
}

function formatAmount(value: number) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 2,
  }).format(value);
}

function formatEGP(value: number) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 2,
  }).format(value);
}

type TableProps = Omit<
  Parameters<typeof CountryDataTable>[0],
  "language"
>;

function Table(props: TableProps) {
  return (
    <CountryDataTable
      {...props}
      language="en"
    />
  );
}

/* =========================================================
   SOURCES
========================================================= */

const SOURCES = [
  {
    name: "Financial Regulatory Authority (FRA)",
    url: "https://fra.gov.eg/",
    description:
      "Egypt's regulator for non-banking financial markets and activities.",
  },
  {
    name: "FRA — Official Statement Concerning Forex and Unauthorised Financial Products",
    url: "https://fra.gov.eg/fra_news/%D8%A7%D9%84%D8%B1%D9%82%D8%A7%D8%A8%D8%A9-%D8%A7%D9%84%D9%85%D8%A7%D9%84%D9%8A%D8%A9-%D8%AA%D8%B7%D9%84%D9%82-%D8%AA%D8%AD%D8%B0%D9%8A%D8%B1-%D8%A8%D8%B4%D8%A3%D9%86-%D9%85%D8%A7-%D8%AA%D9%85-%D8%B1/",
    description:
      "The December 2022 official statement concerning forex instruments and the promotion of unauthorised financial activities in Egypt.",
  },
  {
    name: "FRA — Awareness Campaign Against Unlicensed Investment Platforms",
    url: "https://fra.gov.eg/fra_news/%D8%A7%D8%AD%D8%B0%D8%B1-%D9%85%D9%86-%D8%A7%D9%84%D9%86%D8%B5%D8%A8-%D8%A8%D8%AF%D8%B9%D9%88%D9%89-%D8%AA%D8%AD%D9%82%D9%8A%D9%82-%D8%A3%D8%B1%D8%A8%D8%A7%D8%AD-%D8%AE%D9%8A%D8%A7%D9%84%D9%8A%D8%A9/",
    description:
      "Official investor awareness guidance concerning unlicensed financial institutions and investment platforms published in 2026.",
  },
  {
    name: "FRA — Reports and Inquiries",
    url: "https://fra.gov.eg/en/%D9%82%D9%86%D9%88%D8%A7%D8%AA-%D8%A7%D9%84%D8%AA%D9%88%D8%A7%D8%B5%D9%84-%D9%85%D8%B9-%D8%A7%D9%84%D9%87%D9%8A%D8%A6%D8%A9/",
    description:
      "Official channels for reporting unauthorised financial activities and submitting regulatory inquiries.",
  },
  {
    name: "Central Bank of Egypt (CBE)",
    url: "https://www.cbe.org.eg/",
    description:
      "Egypt's central bank, responsible for monetary policy, banking supervision and foreign exchange regulation.",
  },
  {
    name: "Central Bank and Banking System Law No. 194 of 2020",
    url: "https://www.cbe.org.eg/-/media/project/cbe/page-content/other-links/cbe-law-no%2C-d-%2C-194-of-2020.pdf",
    description:
      "The legal framework governing banking activities and foreign currency transactions in Egypt.",
  },
  {
    name: "CBE — Official Exchange Rates",
    url: "https://www.cbe.org.eg/en/economic-research/statistics/cbe-exchange-rates",
    description:
      "Published exchange rates for the Egyptian pound against major foreign currencies.",
  },
  {
    name: "CBE — Electronic Payment Cards",
    url: "https://www.cbe.org.eg/ar/payment-systems-and-services/payment-services/payment-cards",
    description:
      "Official information concerning debit, credit and prepaid payment cards.",
  },
  {
    name: "InstaPay Egypt",
    url: "https://www.instapay.eg/?lang=en",
    description:
      "Information about Egypt's instant domestic payment and transfer services.",
  },
  {
    name: "Vodafone Cash — Money Transfers",
    url: "https://web.vodafone.com.eg/ar/money-transfer",
    description:
      "Official information about local mobile wallet transfer services.",
  },
  {
    name: "Egyptian Tax Authority — Income Tax Laws",
    url: "https://www.eta.gov.eg/en/content/income-tax-laws",
    description:
      "Egyptian income tax legislation and official tax administration resources.",
  },
  {
    name: "PwC — Egypt Individual Taxation",
    url: "https://taxsummaries.pwc.com/egypt/individual/taxes-on-personal-income",
    description:
      "Supplementary professional guidance on personal taxation and foreign-source income.",
  },
  {
    name: "State Information Service — Daylight Saving Time",
    url: "https://sis.gov.eg/en/media-center/news/egypt-gets-ready-to-turn-back-the-clocks-as-daylight-saving-time-ends-this-week/",
    description:
      "Official information concerning Egypt's seasonal clock changes.",
  },
  {
    name: "New York Stock Exchange — Hours and Calendars",
    url: "https://www.nyse.com/trade/hours-calendars",
    description:
      "Official regular US equity trading sessions, holidays and early closures.",
  },
];

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQS = [
  {
    question: "What are the best forex brokers in Egypt in 2027?",
    answer:
      "Broker comparisons depend on the contracting entity, regulatory permissions, account pricing, execution, platforms and available funding arrangements. This guide compares published broker information, but inclusion does not establish Egyptian authorisation or permission to provide forex services locally.",
  },
  {
    question: "Is forex trading legal in Egypt?",
    answer:
      "In its December 2022 statement, Egypt's Financial Regulatory Authority described the forex instruments covered by the statement as unlawful within Egypt and warned about their promotion. Ordinary foreign currency exchange through authorised institutions is a different activity. Consult the relevant Egyptian authorities regarding the specific service.",
  },
  {
    question: "Does the Central Bank of Egypt regulate forex brokers?",
    answer:
      "The Central Bank of Egypt supervises banking activities and regulates foreign currency transactions within its mandate. Authorisation to provide banking or currency exchange services does not automatically permit leveraged retail forex or CFD brokerage.",
  },
  {
    question: "Can an FCA or ASIC licence make a forex broker legal in Egypt?",
    answer:
      "No. A foreign regulatory licence applies to the legal entity and activities covered by that licence. It does not automatically provide Egyptian authorisation or permission to market financial products inside Egypt.",
  },
  {
    question: "Are EGP forex trading accounts available?",
    answer:
      "Account base currencies vary by brokerage entity and product. A provider may display EGP funding options while maintaining the trading balance in USD. This does not establish that the service is authorised in Egypt.",
  },
  {
    question: "Can InstaPay be used for forex deposits in Egypt?",
    answer:
      "InstaPay provides domestic instant payment and transfer functionality. This does not establish an authorised funding arrangement for an international forex broker. The identity of the beneficiary, transaction purpose and regulatory permissions must be considered.",
  },
  {
    question: "Do forex brokers accept Vodafone Cash in Egypt?",
    answer:
      "Vodafone Cash provides local mobile wallet services. Claims that a forex broker accepts wallet transfers must not be interpreted as evidence of an official brokerage payment arrangement or legal permission to provide the trading service.",
  },
  {
    question: "How much is a $100 forex deposit in Egyptian pounds?",
    answer:
      "At an illustrative exchange rate of EGP 54 per US dollar, $100 equals approximately EGP 5,400 before conversion spreads and fees. The Egyptian pound is not fixed to this rate, and actual transaction rates can change.",
  },
  {
    question: "What is a cent account in forex trading?",
    answer:
      "A cent account may display balances in cents rather than whole currency units and may use different contract sizes. For example, $50 can appear as 5,000 US cents. This does not increase the actual value of the funds or remove trading risk.",
  },
  {
    question: "Can I practise forex trading without depositing real money?",
    answer:
      "Demo accounts commonly use simulated balances to explain platform functionality and order execution. Demonstration trading does not involve the same financial exposure or necessarily reproduce live market execution conditions.",
  },
  {
    question: "Are Islamic forex accounts available for Egypt-based traders?",
    answer:
      "Some international brokers advertise swap-free accounts subject to eligibility and product restrictions. The label does not guarantee religious compliance, the absence of all charges or permission to offer the service in Egypt.",
  },
  {
    question: "How does Egyptian pound depreciation affect a USD trading account?",
    answer:
      "If the Egyptian pound depreciates against the dollar, an unchanged USD balance may have a higher EGP equivalent. This currency translation effect is separate from gains or losses generated by trading positions.",
  },
  {
    question: "Is gold CFD trading the same as buying gold in Egypt?",
    answer:
      "No. Buying physical gold involves ownership of the metal, while a gold CFD generally provides exposure to price movements without ownership. Local gold prices also reflect exchange rates, purity and domestic market expenses.",
  },
  {
    question: "What time does the US stock market open in Egypt?",
    answer:
      "The regular NYSE session normally begins at 4:30 pm Cairo time when the relevant seasonal clocks are aligned. It begins at approximately 3:30 pm during periods when the US observes daylight saving time while Egypt remains on winter time.",
  },
  {
    question: "Are forex trading profits taxable in Egypt?",
    answer:
      "Egypt has a personal income tax framework, and certain foreign-source income may fall within its scope depending on residency and the nature of the activity. Forex and CFD outcomes should not automatically be given the same tax treatment as Egyptian listed equities.",
  },
  {
    question: "How can I check whether a trading platform is genuine?",
    answer:
      "Verify the legal company name, official regulatory records, authorised website, account agreement and payment beneficiary. A familiar trading platform or a displayed licence number alone does not establish that the provider is genuine or locally authorised.",
  },
];

/* =========================================================
   EGYPT ENGLISH COUNTRY PAGE
========================================================= */

export default async function EgyptEnglishPage() {
  const data = await getCountryV2Data("egypt");

  if (!data) notFound();

  const { page, rankings, accounts } = data;

  const sponsor = await getSponsoredPartner(
    page.slug,
    rankings
  );

  const deposits = rankings
    .slice(0, 5)
    .filter(
      ({ broker }) =>
        typeof broker.min_deposit === "number" &&
        Number.isFinite(broker.min_deposit) &&
        broker.min_deposit >= 0
    )
    .map(({ broker }) => [
      <InternalLink
        key={broker.id}
        href={brokerHref(broker, "en")}
      >
        {broker.name}
      </InternalLink>,
      `$${formatAmount(broker.min_deposit!)}`,
      `EGP ${formatEGP(
        broker.min_deposit! * USD_EGP_REFERENCE
      )}`,
    ]);

  const contents = CONTENTS.filter(({ id }) => {
    if (id === "top-brokers") {
      return rankings.length > 0;
    }

    if (id === "compare-accounts") {
      return rankings.slice(0, 5).some(({ broker }) =>
        accounts.some(
          (account) =>
            Number(account.broker_id) === Number(broker.id)
        )
      );
    }

    if (id === "minimum-deposit") {
      return deposits.length > 0;
    }

    return true;
  });

  const pageUrl =
    "https://brokeralarab.com/en/best-brokers/egypt";

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl + "#webpage",
        url: pageUrl,
        name: EGYPT_EN_TITLE,
        description: EGYPT_EN_DESCRIPTION,
        inLanguage: "en-EG",
        dateModified: EGYPT_EN_UPDATED,
        spatialCoverage: {
          "@type": "Country",
          name: "Egypt",
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: "https://brokeralarab.com/countries/egypt.webp",
        },
        breadcrumb: {
          "@id": pageUrl + "#breadcrumb",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": pageUrl + "#breadcrumb",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://brokeralarab.com/en",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Best Brokers",
            item: "https://brokeralarab.com/en/best-brokers",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Egypt",
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <CountryLayout
      structuredData={
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />
      }
      hero={{
        page,
        language: "en",
        title: EGYPT_EN_TITLE,
        description:
          "Compare forex and CFD brokers through an Egypt-focused guide covering regulatory status, account pricing, trading platforms, Islamic accounts, low-deposit and cent accounts, Egyptian pound conversion costs and local payment considerations.",
        mobileDescription:
          "Compare forex brokers, trading platforms, spreads, cent accounts, regulation and EGP funding considerations.",
        heroImage: "/countries/egypt.webp",
        heroImageAlt:
          "Forex broker comparison, currency trading platforms and international financial markets in Egypt",
        heroImageCaption:
          "Broker Alarab's Egypt forex broker comparison and financial market guide.",
        author: "Broker Alarab Editorial Team",
        updatedAt: EGYPT_EN_UPDATED,
      }}
      contents={contents}
      faqs={FAQS}
      sources={SOURCES}
      riskWarning="Forex and CFD trading involves substantial financial risk. Leverage may magnify losses and can result in the loss of your entire trading capital or more where negative balance protection does not apply. Inclusion in this comparison does not establish Egyptian authorisation or permission to provide forex services locally. Consider the official position of Egypt's Financial Regulatory Authority and applicable foreign exchange legislation."
      overview={
        <>
          <BrokerRanking
            language="en"
            rankings={rankings}
            countryName={page.country_name_en}
            sponsor={sponsor}
          />

          <AccountComparison
            language="en"
            rankings={rankings}
            accounts={accounts}
            countryName={page.country_name_en}
            sponsor={sponsor}
          />
        </>
      }
      beforeFaq={
        <CountryTopThree
          language="en"
          rankings={rankings}
          countryName={page.country_name_en}
          sponsor={sponsor}
        />
      }
      footer={
        <CountryRelatedArticles
          countryCode={page.country_code}
          countryName={page.country_name_en}
          language="en"
          fallbackSlugs={[
            "forex-cent-accounts",
            "gold-spread-trading-costs",
            "how-to-verify-forex-broker-license",
            "how-much-money-to-start-forex-trading",
          ]}
        />
      }
    >
      {/* =====================================================
          BROKER SELECTION
      ===================================================== */}

      <ArticleSection
        id="broker-selection"
        title="How to compare the best forex brokers in Egypt"
      >
        <Paragraph>
          When researching forex brokers from Egypt, the
          comparison extends beyond spreads, leverage and
          trading platforms. Local regulatory requirements,
          foreign currency transactions and the cost of
          converting Egyptian pounds into an account's
          base currency are equally relevant considerations.
        </Paragraph>

        <Paragraph>
          A broker offering a low advertised minimum deposit
          may have additional charges associated with payments
          or account maintenance. Another provider may offer
          similar trading instruments under a different legal
          entity, resulting in different regulatory obligations
          and client protections.
        </Paragraph>

        <Table
          title="Key forex broker comparison criteria for Egypt"
          headers={["Comparison factor", "What to examine"]}
          rows={[
            [
              "Regulatory status",
              "Contracting company, licence scope and geographical permissions",
            ],
            [
              "Account currency",
              "USD, EUR or other denominations and their conversion implications",
            ],
            [
              "Deposit requirements",
              "Account minimums and payment-related expenses",
            ],
            [
              "Account pricing",
              "Average spreads, commissions and overnight financing",
            ],
            [
              "Position sizing",
              "Minimum trade volume and actual contract specifications",
            ],
            [
              "Platform features",
              "Order management, charting, reporting and account security",
            ],
            [
              "Client protection",
              "Applicable safeguards and dispute resolution procedures",
            ],
          ]}
        />

        <SubHeading>
          Why account-level comparisons matter
        </SubHeading>

        <Paragraph>
          Brokerage groups frequently offer several account
          types through different legal entities. Standard,
          raw spread and cent accounts may have different
          minimum deposits, contract sizes, instruments and
          pricing arrangements.
        </Paragraph>

        <Paragraph>
          Our
          {" "}
          <InternalLink href="/en/brokers">
            forex broker reviews
          </InternalLink>
          {" "}and
          {" "}
          <InternalLink href="/en/compare">
            broker comparison tool
          </InternalLink>
          {" "}help readers examine the published features of
          individual providers and identify differences that
          may not be apparent from headline advertising.
        </Paragraph>

        <Note title="Understanding the ranked comparison">
          The information displayed is not an official list
          of Egyptian-authorised forex brokers. Regulatory
          permissions and the legality of specific services
          must be established independently.
        </Note>
      </ArticleSection>

      {/* =====================================================
          FOREX REGULATION
      ===================================================== */}

      <ArticleSection
        id="forex-regulation"
        title="Is forex trading legal in Egypt? FRA and CBE regulation"
      >
        <Paragraph>
          Financial regulation in Egypt distinguishes between
          banking activities, foreign currency transactions
          and non-banking financial services. The Central Bank
          of Egypt and the Financial Regulatory Authority each
          supervise activities within their respective legal
          mandates.
        </Paragraph>

        <Paragraph>
          In its official statement of December 31, 2022,
          the Financial Regulatory Authority described the forex
          instruments covered by the statement as unlawful
          within Egypt and addressed the legal consequences
          of promoting them.
        </Paragraph>

        <Paragraph>
          This regulatory position should be distinguished
          from ordinary foreign currency transactions through
          authorised banks and institutions under Egypt's
          Central Bank and Banking System Law No. 194 of 2020.
        </Paragraph>

        <Table
          title="Financial activities and regulatory responsibilities"
          headers={["Activity or institution", "Relevant framework"]}
          rows={[
            [
              "Central Bank of Egypt",
              "Banking supervision, monetary policy and foreign exchange regulation",
            ],
            [
              "Financial Regulatory Authority",
              "Non-banking financial markets and regulated financial activities",
            ],
            [
              "Currency exchange",
              "Transactions through authorised institutions under applicable rules",
            ],
            [
              "Securities brokerage",
              "Relevant capital market permissions and investor protection requirements",
            ],
            [
              "Leveraged retail forex",
              "The official FRA position and applicable Egyptian legislation",
            ],
            [
              "International CFDs",
              "Product-specific legal and regulatory considerations",
            ],
          ]}
        />

        <SubHeading>
          Does broker availability establish legal eligibility?
        </SubHeading>

        <Paragraph>
          Online application forms may allow a user to select
          Egypt as a country of residence. However, technical
          access to a registration page does not determine
          whether the service can lawfully be provided within
          Egypt.
        </Paragraph>

        <Paragraph>
          The same applies to local advertising, Arabic-language
          websites and regional customer support. These features
          should be assessed separately from regulatory
          authorisation.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          INTERNATIONAL REGULATION
      ===================================================== */}

      <ArticleSection
        id="international-regulation"
        title="International forex broker licences and Egyptian residents"
      >
        <Paragraph>
          International forex brokerage groups may operate
          through multiple companies regulated in different
          jurisdictions. A single brand can therefore represent
          several distinct financial institutions with
          different account conditions and regulatory
          responsibilities.
        </Paragraph>

        <Paragraph>
          A licence issued by an overseas authority concerns
          the company and activities specified by that
          authority. It is not automatically transferable
          to other subsidiaries and does not constitute
          Egyptian regulatory permission.
        </Paragraph>

        <Table
          headers={["International regulator", "What the licence identifies"]}
          rows={[
            [
              "FCA — United Kingdom",
              "Permissions granted to the specified UK-regulated institution",
            ],
            [
              "ASIC — Australia",
              "Australian financial services permissions applicable to the licensee",
            ],
            [
              "CySEC — Cyprus",
              "Investment services authorised for the regulated Cyprus entity",
            ],
            [
              "Overseas and regional regulators",
              "Permissions and protections under the relevant jurisdiction",
            ],
          ]}
        />

        <SubHeading>
          How to verify the actual account entity
        </SubHeading>

        <ArticleList
          items={[
            "Identify the company named in the client agreement.",
            "Obtain the relevant regulatory licence reference.",
            "Match the legal name against the regulator's official register.",
            "Check whether the declared website belongs to the registered institution.",
            "Review the permitted financial services and geographical restrictions.",
            "Determine which jurisdiction governs complaints and contractual disputes.",
          ]}
        />

        <Paragraph>
          A licence displayed in a group website footer may
          relate to a different subsidiary from the company
          responsible for the proposed trading account.
          Client protections should therefore be assessed
          against the actual contracting institution.
        </Paragraph>

        <Paragraph>
          Our
          {" "}
          <InternalLink href="/en/licenses">
            financial regulation directory
          </InternalLink>
          {" "}and guide to
          {" "}
          <InternalLink href="/en/articles/how-to-verify-forex-broker-license">
            verifying a forex broker's licence
          </InternalLink>
          {" "}explain these distinctions in greater detail.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          LOCAL VS INTERNATIONAL
      ===================================================== */}

      <ArticleSection
        id="local-vs-international"
        title="Egyptian stockbrokers versus international forex and CFD brokers"
      >
        <Paragraph>
          An online search for a trading company in Egypt
          may return local stockbrokers, investment
          applications, international forex firms and
          platforms providing access to financial derivatives.
          These services are not interchangeable.
        </Paragraph>

        <Table
          title="Comparing different brokerage services"
          headers={[
            "Comparison",
            "Local securities brokerage",
            "International forex and CFD brokerage",
          ]}
          rows={[
            [
              "Primary products",
              "Eligible listed securities",
              "Currency and derivative products",
            ],
            [
              "Regulation",
              "Applicable Egyptian capital market permissions",
              "Depends on entity and service permissions",
            ],
            [
              "Ownership",
              "May involve direct securities ownership",
              "CFDs generally provide price exposure without ownership",
            ],
            [
              "Account currency",
              "Local settlement arrangements may apply",
              "Frequently USD or another foreign currency",
            ],
            [
              "Leverage",
              "Subject to applicable local product rules",
              "Subject to relevant derivative and account conditions",
            ],
          ]}
        />

        <Paragraph>
          Buying shares in a company listed on the Egyptian
          Exchange is different from trading a leveraged
          contract referencing the price of a foreign stock
          or index.
        </Paragraph>

        <Paragraph>
          See our comparison of
          {" "}
          <InternalLink href="/en/articles/stocks-vs-cfds">
            stocks versus CFDs
          </InternalLink>
          {" "}for a detailed explanation of ownership,
          contractual exposure and product-specific risks.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          EGP FUNDING
      ===================================================== */}

      <ArticleSection
        id="egp-funding"
        title="Forex deposits and withdrawals in Egypt: EGP, bank cards and local wallets"
      >
        <Paragraph>
          Account funding is an important consideration for
          Egypt-based researchers because local bank balances
          are often denominated in Egyptian pounds, while
          international brokerage accounts commonly use US
          dollars or another foreign currency.
        </Paragraph>

        <Paragraph>
          A payment involves more than selecting an available
          funding method. The identity of the beneficiary,
          currency conversion process, banking restrictions
          and legal purpose of the transaction must all be
          considered.
        </Paragraph>

        <Table
          title="Payment services and funding considerations in Egypt"
          headers={["Payment method", "Key consideration"]}
          rows={[
            [
              "Domestic bank transfer",
              "Beneficiary identity and transaction purpose",
            ],
            [
              "International wire transfer",
              "Foreign exchange rules and bank processing requirements",
            ],
            [
              "Visa and Mastercard",
              "Card type, international usage policy and merchant category",
            ],
            [
              "Meeza cards",
              "Local payment functionality and applicable restrictions",
            ],
            [
              "InstaPay",
              "Instant domestic payment and transfer arrangements",
            ],
            [
              "Vodafone Cash",
              "Local mobile wallet payments and transfers",
            ],
            [
              "Other Egyptian mobile wallets",
              "Supported domestic services and permitted transaction categories",
            ],
          ]}
        />

        <SubHeading>
          InstaPay and forex brokerage payments
        </SubHeading>

        <Paragraph>
          Egypt's InstaPay application facilitates instant
          transfers through supported domestic banking and
          payment channels. Its functionality should not be
          confused with international brokerage account
          settlement or unrestricted foreign currency
          transfers.
        </Paragraph>

        <Paragraph>
          An individual requesting payment through a domestic
          bank account or instant payment address should not
          be assumed to represent an authorised international
          broker.
        </Paragraph>

        <SubHeading>
          Vodafone Cash and other mobile wallet services
        </SubHeading>

        <Paragraph>
          Mobile wallets are widely used for domestic transfers
          and payments in Egypt. Services include Vodafone
          Cash, Orange Cash and e&amp; Cash.
        </Paragraph>

        <Paragraph>
          The ability to transfer Egyptian pounds to a local
          wallet does not establish that the beneficiary is
          an authorised financial institution or that the
          transaction can lawfully fund a forex account.
        </Paragraph>

        <SubHeading>
          Credit cards and foreign currency payment restrictions
        </SubHeading>

        <Paragraph>
          Egyptian banks issue different types of credit,
          debit and prepaid cards. Their international payment
          functionality may vary according to the account
          currency, card programme, issuing bank and
          applicable rules.
        </Paragraph>

        <Paragraph>
          International spending limits and transaction
          categories may change over time. Published payment
          conditions should therefore be checked directly
          with the relevant bank rather than relying on
          outdated broker advertisements.
        </Paragraph>

        <SubHeading>
          Understanding international bank transfer expenses
        </SubHeading>

        <Paragraph>
          Institutions such as the National Bank of Egypt,
          Banque Misr, Commercial International Bank and
          other Egyptian banks provide financial services
          subject to their applicable policies and regulatory
          obligations.
        </Paragraph>

        <Paragraph>
          Mentioning a bank does not establish a brokerage
          partnership or permission to make a particular
          financial transfer. Transaction approval and
          applicable charges require separate verification.
        </Paragraph>

        <Table
          headers={["Potential expense", "Effect on settlement"]}
          rows={[
            ["Sending bank fee", "Additional cost at the point of transfer"],
            ["Foreign exchange margin", "Difference from the reference exchange rate"],
            ["Correspondent bank charge", "Potential deduction during international settlement"],
            ["Receiving institution fee", "Possible reduction in the credited amount"],
            ["Currency conversion on withdrawal", "Additional exchange-related expense"],
          ]}
        />

        <Note title="Official payment channels matter">
          A domestic wallet transfer, personal bank account
          or regional payment agent is not evidence of
          brokerage authorisation. Payment instructions and
          the legal purpose of the transaction should be
          independently verified.
        </Note>
      </ArticleSection>

      {/* =====================================================
          CURRENCY RISK
      ===================================================== */}

      <ArticleSection
        id="currency-risk"
        title="Understanding Egyptian pound exchange rates and forex account currency exposure"
      >
        <Paragraph>
          Egypt differs from Gulf markets with currencies
          pegged to the US dollar. The Egyptian pound can
          change in value against major currencies, creating
          an additional translation effect for balances
          denominated in foreign currencies.
        </Paragraph>

        <Paragraph>
          An account reported in US dollars may show
          unchanged equity while its equivalent value in
          Egyptian pounds rises or falls. This movement is
          separate from the financial results of trading
          positions.
        </Paragraph>

        <SubHeading>
          EGP account currency versus EGP payment currency
        </SubHeading>

        <Paragraph>
          A payment can originate in Egyptian pounds while the
          receiving financial account is denominated in USD.
          The currency used to initiate a transaction and the
          base currency used to report the account are
          therefore different concepts.
        </Paragraph>

        <Table
          headers={["Currency concept", "What it describes"]}
          rows={[
            ["Funding currency", "Currency used to initiate the payment"],
            ["Account base currency", "Currency used to report account balances"],
            ["Instrument quote currency", "Currency in which an instrument's price is expressed"],
            ["Settlement currency", "Currency credited or debited in the transaction"],
            ["Withdrawal currency", "Currency received through the applicable payment channel"],
          ]}
        />

        <SubHeading>
          Separating investment performance from exchange-rate movements
        </SubHeading>

        <Paragraph>
          Consider an illustrative USD 1,000 balance initially
          equivalent to EGP 50,000 at an exchange rate of
          EGP 50 per dollar.
        </Paragraph>

        <Table
          title="Effect of USD performance and EGP exchange-rate changes"
          headers={[
            "USD balance",
            "Illustrative USD/EGP rate",
            "Equivalent EGP value",
          ]}
          rows={[
            ["$1,000", "50", "EGP 50,000"],
            ["$1,000", "55", "EGP 55,000"],
            ["$900", "55", "EGP 49,500"],
            ["$1,100", "45", "EGP 49,500"],
          ]}
          caption="Independent hypothetical scenarios based on an initial EGP 50,000 equivalent, excluding fees and conversion margins."
        />

        <Paragraph>
          In the final scenario, the USD balance has increased
          by 10%, while its EGP equivalent has declined by
          1%. This illustrates why performance in the account
          base currency may differ from performance measured
          in local purchasing power.
        </Paragraph>

        <SubHeading>
          Reference exchange rates used in this guide
        </SubHeading>

        <Paragraph>
          For educational conversions, this page uses a
          rounded reference of EGP {USD_EGP_REFERENCE}
          per US dollar, based on Central Bank of Egypt
          exchange-rate information published on
          {" "}{USD_EGP_REFERENCE_DATE}.
        </Paragraph>

        <Paragraph>
          This is not a live market quote or a fixed exchange
          arrangement. Actual bank and payment conversion
          rates may differ according to prevailing market
          conditions and transaction charges.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          MINIMUM DEPOSIT
      ===================================================== */}

      {deposits.length > 0 && (
        <ArticleSection
          id="minimum-deposit"
          title="Forex broker minimum deposits in Egyptian pounds"
        >
          <Paragraph>
            Many brokerage account specifications express
            minimum deposit requirements in US dollars.
            Converting the published amounts into EGP
            provides an approximate local currency comparison.
          </Paragraph>

          <Table
            headers={[
              "Forex broker",
              "Minimum deposit",
              "Approximate EGP",
            ]}
            rows={deposits}
            caption={`Illustrative conversion at EGP ${USD_EGP_REFERENCE} per USD, based on reference information dated ${USD_EGP_REFERENCE_DATE}. Excludes conversion fees and does not establish funding eligibility from Egypt.`}
          />

          <Paragraph>
            Minimum deposits can differ by account type,
            brokerage entity and payment method. The minimum
            amount required to establish an account should
            not be interpreted as sufficient trading capital
            or an assessment of acceptable financial risk.
          </Paragraph>

          <Paragraph>
            Read our educational guide to
            {" "}
            <InternalLink href="/en/articles/how-much-money-to-start-forex-trading">
              how much money is needed to start forex trading
            </InternalLink>
            {" "}for additional information about capital,
            trade sizes and associated costs.
          </Paragraph>
        </ArticleSection>
      )}

      {/* =====================================================
          LOW DEPOSIT AND CENT ACCOUNTS
========================================================= */}

      <ArticleSection
        id="low-deposit-accounts"
        title="Low-deposit forex brokers and cent trading accounts in Egypt"
      >
        <Paragraph>
          Low-deposit account searches frequently focus on
          brokerage products advertised with smaller initial
          funding requirements. Cent accounts are one example,
          but understanding their balance denomination and
          contract specifications is more important than
          simply comparing advertised deposit thresholds.
        </Paragraph>

        <SubHeading>
          How cent forex accounts display balances
        </SubHeading>

        <Paragraph>
          A US cent account may display a balance in cents
          instead of whole US dollars. For instance, a balance
          of USD 50 can be displayed as 5,000 USC.
        </Paragraph>

        <Table
          title="Cent account denomination examples"
          headers={["Displayed balance", "Actual USD value"]}
          rows={[
            ["500 USC", "$5"],
            ["1,000 USC", "$10"],
            ["2,500 USC", "$25"],
            ["5,000 USC", "$50"],
            ["10,000 USC", "$100"],
          ]}
          caption="Illustrative balance denomination using 100 US cents per dollar."
        />

        <Paragraph>
          The displayed balance has a larger numerical value,
          but the underlying amount of money remains unchanged.
          Some cent accounts also use smaller contract
          specifications, though this must be confirmed for
          each individual account.
        </Paragraph>

        <SubHeading>
          Why the same lot size may represent different exposure
        </SubHeading>

        <Paragraph>
          A volume of 0.10 lots on a cent account may represent
          a different number of currency units from 0.10 lots
          on a standard account. Automated trading systems
          and position sizing calculators may produce misleading
          results if the wrong contract size is assumed.
        </Paragraph>

        <Table
          headers={["Account feature", "What to check"]}
          rows={[
            ["Contract size", "Number of underlying units represented by one lot"],
            ["Tick value", "Financial effect of the minimum price movement"],
            ["Minimum volume", "Smallest permitted position size"],
            ["Volume step", "Increment used when adjusting trade size"],
            ["Account denomination", "Whether balances are displayed in USD or cents"],
            ["Financing", "Applicable overnight costs and swap-free conditions"],
          ]}
        />

        <Paragraph>
          Our guide to
          {" "}
          <InternalLink href="/en/articles/forex-cent-accounts">
            forex cent accounts
          </InternalLink>
          {" "}provides a more detailed examination of account
          denomination, position sizing and the differences
          between cent and conventional trading accounts.
        </Paragraph>

        <SubHeading>
          Comparing demo and cent account functionality
        </SubHeading>

        <Paragraph>
          Demo accounts typically use simulated funds to
          explain order placement and platform functionality.
          A funded cent account, by contrast, has actual
          financial exposure despite displaying balances in
          smaller currency units.
        </Paragraph>

        <Paragraph>
          A relatively small account balance does not remove
          the potential impact of leverage, transaction
          charges or price movements.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          TRADING COSTS
========================================================= */}

      <ArticleSection
        id="trading-costs"
        title="Forex spreads, commissions and account costs in Egypt"
      >
        <Paragraph>
          The cost of maintaining a forex account is determined
          by both trading and non-trading expenses. For
          Egypt-based comparisons, funding and conversion
          expenses can be particularly relevant when account
          balances and transaction results are reported in
          another currency.
        </Paragraph>

        <Table
          headers={["Cost category", "Typical components"]}
          rows={[
            ["Transaction pricing", "Bid-ask spreads and trading commissions"],
            ["Holding costs", "Swap fees and overnight financing"],
            ["Execution differences", "Slippage and price gaps"],
            ["Account management", "Possible inactivity or administration fees"],
            ["Payment expenses", "Bank transfers, processing and withdrawal charges"],
            ["Currency conversion", "Exchange-rate margins and conversion fees"],
          ]}
        />

        <SubHeading>
          Comparing funding costs with trading costs
        </SubHeading>

        <Paragraph>
          A brokerage account may advertise a zero deposit
          commission while an external payment provider or
          bank applies charges. The total cost cannot be
          established solely from the fee displayed in the
          broker's account portal.
        </Paragraph>

        <Table
          title="Illustrative account expenses on a USD 100 balance"
          headers={["Expense", "Hypothetical amount"]}
          rows={[
            ["Payment processing", "$2.50"],
            ["Currency conversion", "$1.00"],
            ["Trading transaction costs", "$4.00"],
            ["Total expenses", "$7.50"],
            ["Share of initial account value", "7.5%"],
            ["Approximate EGP equivalent", "EGP 405"],
          ]}
          caption="Hypothetical expenses for educational purposes. Not a fee schedule from a broker, bank or payment provider."
        />

        <Paragraph>
          The example demonstrates how costs associated
          with funding and other financial services may
          represent a material proportion of a small
          account balance.
        </Paragraph>

        <SubHeading>
          Standard accounts versus raw spread accounts
        </SubHeading>

        <Paragraph>
          Standard pricing often incorporates more of the
          transaction cost into the spread. Raw spread
          accounts may quote lower spreads and separately
          charge a transaction commission.
        </Paragraph>

        <Table
          title="Example EUR/USD round-trip transaction costs"
          headers={[
            "Comparison",
            "Standard pricing",
            "Raw spread pricing",
          ]}
          rows={[
            ["Illustrative position", "0.10 lot", "0.10 lot"],
            ["Spread", "1.5 pips", "0.4 pips"],
            ["Spread cost", "$1.50", "$0.40"],
            ["Round-trip commission", "$0", "$0.70"],
            ["Total cost", "$1.50", "$1.10"],
            ["Equivalent EGP cost", "EGP 81", "EGP 59.40"],
          ]}
          caption="Hypothetical EUR/USD transaction with a USD 1 pip value, excluding financing, slippage and payment expenses."
        />

        <Paragraph>
          Lower headline spreads do not necessarily ensure
          lower overall costs. Real transaction expenses
          depend on average pricing, account structure and
          market conditions.
        </Paragraph>

        <Paragraph>
          Explore our
          {" "}
          <InternalLink href="/en/articles/standard-vs-raw-spread">
            Standard vs Raw Spread account comparison
          </InternalLink>
          {" "}and
          {" "}
          <InternalLink href="/en/articles/fixed-vs-variable-spread">
            fixed vs variable spreads guide
          </InternalLink>
          {" "}or review published specifications using the
          {" "}
          <InternalLink href="/en/compare-accounts">
            forex account comparison tool
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          TRADING PLATFORMS
========================================================= */}

      <ArticleSection
        id="trading-platforms"
        title="Best forex trading platforms for Egypt-based traders"
      >
        <Paragraph>
          Forex and CFD providers use a range of trading
          platforms, including MetaTrader 4, MetaTrader 5,
          cTrader, TradingView integrations and proprietary
          software.
        </Paragraph>

        <Paragraph>
          The platform determines many aspects of the
          user experience, including charting and order
          management, but the financial terms are ultimately
          associated with the brokerage entity and account.
        </Paragraph>

        <Table
          headers={["Trading platform", "Features to compare"]}
          rows={[
            [
              "MetaTrader 4",
              "Forex charting, technical indicators and Expert Advisors",
            ],
            [
              "MetaTrader 5",
              "Multi-asset functionality, timeframes and analytical tools",
            ],
            [
              "cTrader",
              "Order management, charting and execution functionality",
            ],
            [
              "TradingView",
              "Advanced analysis and supported broker integrations",
            ],
            [
              "Proprietary software",
              "Broker-specific execution, account reporting and interface features",
            ],
          ]}
        />

        <SubHeading>
          Mobile trading platforms and account accessibility
        </SubHeading>

        <Paragraph>
          A mobile application can provide convenient
          access to charts, account information and orders.
          However, smaller screen sizes may make it more
          difficult to review full contract specifications,
          charts and transaction records.
        </Paragraph>

        <ArticleList
          items={[
            "Check whether the application supports Arabic and English.",
            "Review the display of account equity, free margin and position size.",
            "Identify available order types and modification controls.",
            "Confirm the platform's contract specification information.",
            "Assess the availability of account authentication features.",
            "Check whether historical transaction statements can be exported.",
          ]}
        />

        <SubHeading>
          MetaTrader 4 or MetaTrader 5?
        </SubHeading>

        <Paragraph>
          MT4 is widely associated with forex charting and
          Expert Advisors, while MT5 offers additional
          timeframes, order functionality and multi-asset
          capabilities.
        </Paragraph>

        <Paragraph>
          Software features do not independently determine
          the quality of a brokerage service. Account pricing,
          execution and available financial instruments
          require separate comparison.
        </Paragraph>

        <Paragraph>
          Read our
          {" "}
          <InternalLink href="/en/articles/mt5-vs-ctrader">
            MetaTrader 5 vs cTrader comparison
          </InternalLink>
          {" "}for an explanation of platform functionality
          and execution-related differences.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          ISLAMIC ACCOUNTS
========================================================= */}

      <ArticleSection
        id="islamic-accounts"
        title="Islamic forex accounts and swap-free trading conditions"
      >
        <Paragraph>
          Some international brokerage groups advertise
          Islamic or swap-free accounts for clients who
          wish to avoid conventional overnight swap
          arrangements.
        </Paragraph>

        <Paragraph>
          These arrangements are not standardised across
          the industry. The instruments covered, eligibility
          requirements and alternative expenses can differ
          substantially between providers and account types.
        </Paragraph>

        <Table
          title="Islamic account conditions to examine"
          headers={["Account feature", "Relevant consideration"]}
          rows={[
            ["Swap exemption", "Which overnight financing charges are waived?"],
            ["Product coverage", "Are forex, gold and other CFDs included?"],
            ["Grace period", "Does the exemption expire after a number of days?"],
            ["Administration charges", "Are alternative fees applied?"],
            ["Account compatibility", "Is the option available on cent, standard or raw accounts?"],
            ["Eligibility restrictions", "Which clients and account entities qualify?"],
          ]}
        />

        <Paragraph>
          A swap-free account may continue to incur spread,
          commission, conversion and administration costs.
          Its religious suitability requires consideration
          of the complete contractual and financial
          arrangement, not the account name alone.
        </Paragraph>

        <Paragraph>
          Our guide to
          {" "}
          <InternalLink href="/en/articles/forex-swap-fees-calculation">
            forex swap fees and overnight financing
          </InternalLink>
          {" "}explains rollover, financing charges and the
          potential impact of holding trades over successive
          trading days.
        </Paragraph>

        <Note title="Swap-free terminology has limitations">
          The Islamic account label does not establish
          religious compliance or local permission to
          provide the associated financial service.
        </Note>
      </ArticleSection>

      {/* =====================================================
          GOLD TRADING
========================================================= */}

      <ArticleSection
        id="gold-trading"
        title="Gold trading in Egypt: XAU/USD versus local gold prices"
      >
        <Paragraph>
          Gold attracts considerable attention from Egyptian
          households, savers and financial market followers.
          However, movements in the international XAU/USD
          price do not necessarily match the percentage
          changes observed in locally quoted gold prices.
        </Paragraph>

        <Paragraph>
          International gold prices are commonly expressed
          in US dollars per troy ounce. Egyptian retail
          gold prices are generally quoted in pounds per
          gram and vary according to purity, exchange
          rates, local market conditions and transaction
          expenses.
        </Paragraph>

        <SubHeading>
          How the Egyptian pound affects local gold prices
        </SubHeading>

        <Paragraph>
          Local gold prices reflect both the international
          price of the metal and the exchange rate used to
          translate that price into Egyptian pounds.
        </Paragraph>

        <Paragraph>
          In a simplified illustration, if the global USD
          gold price falls by 5% while the EGP price of one
          US dollar rises by 10%, the theoretical local
          currency value of gold increases by approximately
          4.5%, before local pricing differences.
        </Paragraph>

        <Table
          title="Illustrative global gold and exchange-rate scenarios"
          headers={[
            "USD gold price change",
            "USD/EGP rate change",
            "Theoretical EGP gold change",
          ]}
          rows={[
            ["0%", "+10%", "+10%"],
            ["+10%", "0%", "+10%"],
            ["+10%", "+10%", "+21%"],
            ["-5%", "+10%", "+4.5%"],
            ["+5%", "-10%", "-5.5%"],
          ]}
          caption="Hypothetical calculations excluding dealer margins, taxes, manufacturing charges and local supply-demand effects."
        />

        <SubHeading>
          Physical gold ownership versus gold CFDs
        </SubHeading>

        <Table
          headers={[
            "Feature",
            "Physical gold",
            "Gold CFD",
          ]}
          rows={[
            ["Ownership", "Ownership of the metal", "Contractual price exposure"],
            ["Price basis", "Weight, purity and local pricing", "Broker instrument quotation"],
            ["Leverage", "Not inherent in outright purchases", "May apply to the contract"],
            ["Holding costs", "Storage and other ownership-related expenses", "Potential overnight financing"],
            ["Transaction costs", "Dealer spread and manufacturing charges", "Spread and possible commission"],
          ]}
        />

        <Paragraph>
          A physical gold purchase and a leveraged XAU/USD
          position expose the holder to different financial
          risks. A gold CFD does not generally provide the
          right to take possession of the underlying metal.
        </Paragraph>

        <SubHeading>
          Understanding gold contract sizes
        </SubHeading>

        <Paragraph>
          Gold contract specifications differ between
          brokerage platforms and account types. The
          financial effect of a one-dollar price movement
          depends on the number of ounces represented
          by the position.
        </Paragraph>

        <Table
          headers={[
            "Illustrative exposure",
            "$1 price movement",
            "Approximate EGP equivalent",
          ]}
          rows={[
            ["1 ounce", "$1", "EGP 54"],
            ["5 ounces", "$5", "EGP 270"],
            ["10 ounces", "$10", "EGP 540"],
            ["100 ounces", "$100", "EGP 5,400"],
          ]}
          caption="Educational calculations assuming linear price exposure and the reference EGP conversion used in this guide."
        />

        <Paragraph>
          Explore our guide to
          {" "}
          <InternalLink href="/en/articles/gold-trading-for-beginners">
            gold trading for beginners
          </InternalLink>
          {" "}and our analysis of
          {" "}
          <InternalLink href="/en/articles/gold-spread-trading-costs">
            XAU/USD spreads and gold trading expenses
          </InternalLink>
          {" "}for additional examples of contract pricing
          and transaction costs.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          FINANCIAL MARKETS
========================================================= */}

      <ArticleSection
        id="financial-markets"
        title="Forex, commodities and international financial markets"
      >
        <Paragraph>
          International brokerage platforms may list currency
          pairs, precious metals, energy products, equity
          indices and share-related derivatives. Product
          availability does not independently establish
          eligibility or permission to provide those products
          in a particular jurisdiction.
        </Paragraph>

        <Table
          headers={[
            "Financial market",
            "Common instruments",
            "Research considerations",
          ]}
          rows={[
            [
              "Foreign exchange",
              "EUR/USD, GBP/USD, USD/JPY",
              "Interest rates, currencies and liquidity",
            ],
            [
              "Precious metals",
              "XAU/USD and XAG/USD",
              "Volatility, contract size and financing",
            ],
            [
              "Energy",
              "WTI and Brent crude oil",
              "Contract structure and energy market developments",
            ],
            [
              "US equity indices",
              "US30, NAS100 and US500",
              "Underlying markets and derivative specifications",
            ],
            [
              "International shares",
              "US and European listed companies",
              "Direct ownership or derivative exposure",
            ],
            [
              "Egyptian securities",
              "EGX-listed shares",
              "Local capital market permissions and settlement arrangements",
            ],
          ]}
        />

        <SubHeading>
          Is USD/EGP available as a forex trading pair?
        </SubHeading>

        <Paragraph>
          The Egyptian pound may appear in exchange-rate
          data services, economic websites and currency
          conversion applications. However, a displayed
          exchange rate does not establish the availability
          of a corresponding leveraged trading instrument.
        </Paragraph>

        <Paragraph>
          International retail forex platforms commonly
          focus on major and minor currency pairs. Their
          available instrument lists depend on account
          conditions, market arrangements and regulatory
          permissions.
        </Paragraph>

        <SubHeading>
          US index CFDs and global economic developments
        </SubHeading>

        <Paragraph>
          Index products allow investors to follow the
          performance of broad equity markets and sectors.
          Instruments referencing the Dow Jones, Nasdaq or
          S&amp;P 500 can have different point values,
          trading hours and margin requirements.
        </Paragraph>

        <Paragraph>
          Read our guide to
          {" "}
          <InternalLink href="/en/articles/how-to-trade-us30">
            US30 trading
          </InternalLink>
          {" "}for a detailed explanation of index contract
          specifications and price movement calculations.
        </Paragraph>

        <SubHeading>
          The Egyptian Exchange and domestic equity investment
        </SubHeading>

        <Paragraph>
          The Egyptian Exchange provides a market for eligible
          listed securities through the appropriate regulated
          brokerage channels. Its products and settlement
          arrangements differ from those associated with
          international leveraged derivatives.
        </Paragraph>

        <Paragraph>
          Investors researching these alternatives should
          distinguish direct security ownership from a
          contractual arrangement that tracks changes in
          an underlying asset price.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          MARKET HOURS
========================================================= */}

      <ArticleSection
        id="market-hours"
        title="Forex market hours in Egypt: London, New York and Cairo time"
      >
        <Paragraph>
          Egypt observes UTC+2 during winter and UTC+3 during
          daylight saving time. Unlike several nearby Gulf
          markets, Cairo therefore experiences domestic
          seasonal clock changes.
        </Paragraph>

        <Paragraph>
          London and New York also change their clocks,
          but not always on the same dates as Egypt.
          International market sessions can consequently
          shift by an hour relative to Cairo time during
          certain periods.
        </Paragraph>

        <Table
          title="Indicative global trading sessions in Cairo"
          headers={[
            "Market session",
            "When seasonal clocks are aligned",
          ]}
          mobileStack
          rows={[
            ["London forex session", "10:00 am–7:00 pm"],
            ["New York forex session", "3:00 pm–12:00 am"],
            ["NYSE regular session", "4:30 pm–11:00 pm"],
            ["London–New York overlap", "3:00 pm–7:00 pm"],
          ]}
          caption="Approximate forex session conventions and normal US equity market hours when the relevant seasonal clocks are aligned."
        />

        <SubHeading>
          US market hours during daylight saving transitions
        </SubHeading>

        <Paragraph>
          When the United States has already changed to
          daylight saving time while Egypt remains on
          winter time, US market events occur approximately
          one hour earlier in Cairo.
        </Paragraph>

        <Table
          headers={[
            "US market event",
            "Aligned clocks",
            "US summer / Egypt winter",
          ]}
          rows={[
            ["New York forex opening", "3:00 pm", "2:00 pm"],
            ["NYSE opening", "4:30 pm", "3:30 pm"],
            ["NYSE closing", "11:00 pm", "10:00 pm"],
            ["8:30 am ET economic release", "3:30 pm", "2:30 pm"],
            ["2:00 pm ET announcement", "9:00 pm", "8:00 pm"],
          ]}
        />

        <SubHeading>
          When does the forex trading week start in Egypt?
        </SubHeading>

        <Paragraph>
          The international retail forex trading week
          generally begins on Sunday evening in New York,
          corresponding to approximately midnight at the
          start of Monday in Cairo when seasonal clocks
          are aligned.
        </Paragraph>

        <Paragraph>
          During periods when the United States observes
          summer time and Egypt remains on winter time,
          the opening may occur around 11:00 pm on Sunday
          in Cairo.
        </Paragraph>

        <SubHeading>
          Gold and index CFD trading hours
        </SubHeading>

        <Paragraph>
          Gold, energy and index instruments may have
          extended trading schedules with daily maintenance
          breaks. Their dealing hours should not be assumed
          to match the opening and closing times of the
          underlying cash equity exchanges.
        </Paragraph>

        <Paragraph>
          Holiday schedules, early closures and individual
          instrument specifications can also affect the
          availability of trading.
        </Paragraph>

        <Paragraph>
          Use our
          {" "}
          <InternalLink href="/en/tools/market-hours">
            global market hours tool
          </InternalLink>
          {" "}and explore the characteristics of the
          {" "}
          <InternalLink href="/en/articles/new-york-forex-session">
            New York forex session
          </InternalLink>
          {" "}for additional information about market
          timing and liquidity.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          ACCOUNT ELIGIBILITY
========================================================= */}

      <ArticleSection
        id="account-eligibility"
        title="Forex account eligibility and documentation for Egyptian residents"
      >
        <Paragraph>
          Financial institutions are generally required to
          identify customers and assess applicable
          compliance obligations before establishing a
          business relationship. Documentation requirements
          vary by institution, product and jurisdiction.
        </Paragraph>

        <Paragraph>
          For Egyptian citizens and international residents
          living in Cairo, Alexandria or elsewhere in Egypt,
          eligibility can involve nationality, residence,
          tax status and the permitted geographical scope
          of the financial service.
        </Paragraph>

        <Table
          headers={["Document or information", "Typical purpose"]}
          rows={[
            ["Egyptian national ID", "Identity verification where accepted"],
            ["Passport", "Nationality and identity verification"],
            ["Proof of address", "Verification of the current residence"],
            ["Residence documents", "Evidence of eligibility where relevant"],
            ["Payment ownership", "Identification of the funding account holder"],
            ["Source of funds", "Financial compliance requirements"],
            ["Tax residency information", "Applicable reporting obligations"],
          ]}
          caption="Illustrative customer identification requirements; not confirmation of forex account eligibility in Egypt."
        />

        <SubHeading>
          Changing country of residence
        </SubHeading>

        <Paragraph>
          Egyptian nationals living abroad may encounter
          different financial service permissions from
          individuals residing within Egypt. Similarly,
          expatriates who relocate to Egypt may become
          subject to different account eligibility conditions.
        </Paragraph>

        <Paragraph>
          The availability of a brokerage service in a
          previous country of residence does not guarantee
          that the same service or legal entity can
          continue to serve the account after relocation.
        </Paragraph>

        <Note title="Identity verification is not regulatory approval">
          Successful document verification or completion of
          an online application does not independently
          establish that the financial service is authorised
          in Egypt.
        </Note>
      </ArticleSection>

      {/* =====================================================
          TAXATION
========================================================= */}

      <ArticleSection
        id="taxation"
        title="Are forex trading profits taxable in Egypt?"
      >
        <Paragraph>
          Egypt has an established income tax framework
          under Income Tax Law No. 91 of 2005 and subsequent
          amendments. Personal tax treatment depends on
          relevant income classifications, residency and
          the circumstances of the individual.
        </Paragraph>

        <Paragraph>
          Certain foreign-source income may be subject to
          Egyptian taxation where the applicable residence
          and activity conditions are satisfied. The
          existence of an overseas account does not
          automatically exclude income from Egyptian
          tax considerations.
        </Paragraph>

        <SubHeading>
          Foreign financial products and Egyptian taxation
        </SubHeading>

        <Paragraph>
          Tax rules applicable to Egyptian listed securities
          should not automatically be applied to international
          forex contracts, CFDs or investment-related income.
          Different financial activities can receive
          different treatment under the relevant legislation.
        </Paragraph>

        <SubHeading>
          Exchange-rate effects and financial recordkeeping
        </SubHeading>

        <Paragraph>
          When income or transactions are denominated in a
          foreign currency, records of the original amounts,
          relevant transaction dates and exchange rates may
          be necessary for financial reporting.
        </Paragraph>

        <ArticleList
          items={[
            "Maintain complete account and transaction statements.",
            "Preserve payment and withdrawal documentation.",
            "Record realised results separately from open position values.",
            "Keep information about currency conversion expenses.",
            "Retain relevant tax residence and identification records.",
          ]}
        />

        <Note title="Individual tax obligations require separate assessment">
          This guide does not determine the tax rate or
          reporting obligations for particular forex or CFD
          transactions. Consult the Egyptian Tax Authority
          or an appropriately qualified tax professional.
        </Note>
      </ArticleSection>

      {/* =====================================================
          BROKER SAFETY
========================================================= */}

      <ArticleSection
        id="broker-safety"
        title="Forex broker safety, client protection and investment fraud in Egypt"
      >
        <Paragraph>
          Online trading platforms can appear professional
          even when the institution behind the service is
          unverified. Financial fraud may involve copied
          regulator logos, cloned websites, fabricated
          account balances or misleading claims about
          authorised representatives.
        </Paragraph>

        <SubHeading>
          What makes broker information verifiable?
        </SubHeading>

        <Table
          headers={["Broker information", "Verification requirement"]}
          rows={[
            [
              "Company name",
              "Matches the legal institution in official records",
            ],
            [
              "Licence reference",
              "Corresponds to the correct entity and activity",
            ],
            [
              "Trading website",
              "Associated with the genuine regulated institution",
            ],
            [
              "Payment beneficiary",
              "Documented relationship with the financial provider",
            ],
            [
              "Account agreement",
              "Clearly identifies contractual responsibilities",
            ],
            [
              "Complaint process",
              "Identifies the institution and external dispute channels",
            ],
          ]}
        />

        <SubHeading>
          Client money segregation and compensation
        </SubHeading>

        <Paragraph>
          Client money requirements, negative balance
          protection and financial compensation arrangements
          depend on the relevant jurisdiction, licensed
          institution and account classification.
        </Paragraph>

        <Paragraph>
          A regulatory licence held by another entity
          within a brokerage group does not automatically
          establish that those protections extend to
          every account using the same brand.
        </Paragraph>

        <SubHeading>
          Common warning signs of investment fraud
        </SubHeading>

        <ArticleList
          items={[
            "Guaranteed investment returns or risk-free trading claims.",
            "Requests to transfer money to private mobile wallets.",
            "Pressure to fund an account through an unverified representative.",
            "Copied financial regulator logos or licence documents.",
            "Unexplained requirements to pay additional fees before withdrawals.",
            "Requests for online banking credentials or verification codes.",
            "Refusal to provide accurate legal company information.",
          ]}
        />

        <Paragraph>
          Learn more through our guide to
          {" "}
          <InternalLink href="/en/articles/how-to-detect-scam-brokers">
            identifying scam forex brokers
          </InternalLink>
          {" "}and the verification procedures described in
          our financial regulation resources.
        </Paragraph>

        <SubHeading>
          Reporting unauthorised financial services in Egypt
        </SubHeading>

        <Paragraph>
          The Financial Regulatory Authority provides
          channels for reports and inquiries concerning
          unauthorised non-banking financial activities
          and misleading investment invitations.
        </Paragraph>

        <Paragraph>
          Individuals should preserve account information,
          payment receipts, messages and the legal details
          of the party involved. Additional authorities
          may have jurisdiction depending on the nature
          of the incident.
        </Paragraph>

        <Paragraph>
          Our guide to
          {" "}
          <InternalLink href="/en/articles/how-to-file-forex-broker-complaint">
            filing a forex broker complaint
          </InternalLink>
          {" "}provides further information about documenting
          financial service disputes and determining
          relevant complaint channels.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          RISK MANAGEMENT
========================================================= */}

      <ArticleSection
        id="risk-management"
        title="Forex leverage and risk management for smaller trading accounts"
      >
        <Paragraph>
          A small account balance can be associated with
          financial exposure substantially larger than its
          initial value when leverage is used. The margin
          allocated to a position is not necessarily the
          maximum loss associated with that position.
        </Paragraph>

        <SubHeading>
          Understanding leverage and financial exposure
        </SubHeading>

        <Paragraph>
          Consider a hypothetical USD 100 account balance
          and compare the maximum mathematical exposure
          represented by different leverage ratios.
        </Paragraph>

        <Table
          title="Illustrative leverage and financial exposure"
          headers={[
            "Hypothetical leverage",
            "Mathematical exposure",
            "Loss from a 1% adverse move",
          ]}
          rows={[
            ["1:10", "$1,000", "$10"],
            ["1:20", "$2,000", "$20"],
            ["1:50", "$5,000", "$50"],
            ["1:100", "$10,000", "$100"],
          ]}
          caption="Assumes the full USD 100 is used as margin for illustration. Actual exposure, permitted leverage and liquidation rules depend on account and product conditions."
        />

        <Paragraph>
          The example demonstrates how a relatively small
          adverse price movement may produce a substantial
          loss in relation to account equity. Actual
          liquidation may occur earlier, depending on
          the margin close-out arrangements.
        </Paragraph>

        <SubHeading>
          Understanding position size in financial terms
        </SubHeading>

        <Paragraph>
          Forex position size determines the financial
          impact of a given price movement. Traders should
          understand the contract size, quote currency
          and pip value when interpreting an illustrative
          transaction result.
        </Paragraph>

        <Table
          title="Educational EUR/USD position size examples"
          headers={[
            "Position size",
            "Value per pip",
            "20-pip adverse movement",
          ]}
          rows={[
            ["0.01 standard lot", "$0.10", "$2"],
            ["0.05 standard lot", "$0.50", "$10"],
            ["0.10 standard lot", "$1.00", "$20"],
            ["0.50 standard lot", "$5.00", "$100"],
            ["1.00 standard lot", "$10.00", "$200"],
          ]}
          caption="Assumes standard EUR/USD contract specifications with a USD quote currency and excludes trading costs."
        />

        <SubHeading>
          Educational forex calculators
        </SubHeading>

        <div className="hidden sm:block">
          <ArticleList
            items={[
              <InternalLink
                key="risk"
                href="/en/tools/risk-calculator"
              >
                Forex risk calculator
              </InternalLink>,
              <InternalLink
                key="lot"
                href="/en/tools/lot-size-calculator"
              >
                Lot size calculator
              </InternalLink>,
              <InternalLink
                key="margin"
                href="/en/tools/margin-calculator"
              >
                Margin calculator
              </InternalLink>,
              <InternalLink
                key="drawdown"
                href="/en/tools/drawdown-calculator"
              >
                Drawdown calculator
              </InternalLink>,
            ]}
          />
        </div>

        <div className="sm:hidden">
          <CountryResourceGrid
            items={[
              {
                title: "Risk calculator",
                href: "/en/tools/risk-calculator",
                icon: "shield",
              },
              {
                title: "Lot size calculator",
                href: "/en/tools/lot-size-calculator",
                icon: "layers",
              },
              {
                title: "Margin calculator",
                href: "/en/tools/margin-calculator",
                icon: "calculator",
              },
              {
                title: "Drawdown calculator",
                href: "/en/tools/drawdown-calculator",
                icon: "calculator",
              },
            ]}
          />
        </div>

        <Paragraph>
          These resources provide educational calculations
          for margin, price sensitivity and financial
          exposure. They cannot predict price movements
          or guarantee that orders execute at a requested
          price.
        </Paragraph>

        <Paragraph>
          Explore our explanation of
          {" "}
          <InternalLink href="/en/articles/high-leverage-trading-risks">
            the risks of high-leverage trading
          </InternalLink>
          {" "}and visit our
          {" "}
          <InternalLink href="/en/learn-trading">
            trading education section
          </InternalLink>
          {" "}for more information about financial market
          mechanics and risk management.
        </Paragraph>
      </ArticleSection>
    </CountryLayout>
  );
}