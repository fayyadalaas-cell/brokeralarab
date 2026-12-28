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

/* =========================================================
   SOUTH AFRICA — ENGLISH COUNTRY PAGE V2
========================================================= */

export const SOUTH_AFRICA_EN_TITLE =
  "Best Forex Brokers in South Africa 2027";

export const SOUTH_AFRICA_EN_DOCUMENT_TITLE =
  "Best Forex Brokers in South Africa 2027 | Broker Alarab";

export const SOUTH_AFRICA_EN_DESCRIPTION =
  "Compare forex brokers in South Africa by FSCA regulation, trading accounts, ZAR funding, spreads, commissions, trading platforms and local withdrawal options.";

export const SOUTH_AFRICA_EN_UPDATED = "2026-12-27";

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const CONTENTS = [
  {
    id: "top-brokers",
    label: "Best forex brokers in South Africa",
  },
  {
    id: "compare-accounts",
    label: "Compare forex trading accounts",
  },
  {
    id: "fsca-regulation",
    label: "FSCA regulation and broker licences",
  },
  {
    id: "fsp-odp",
    label: "FSP vs ODP authorisation",
  },
  {
    id: "zar-accounts",
    label: "Forex brokers with ZAR accounts",
  },
  {
    id: "minimum-deposits",
    label: "Minimum deposits in rand",
  },
  {
    id: "local-payments",
    label: "EFT deposits and local withdrawals",
  },
  {
    id: "exchange-controls",
    label: "South African exchange controls",
  },
  {
    id: "trading-costs",
    label: "Forex spreads and commissions",
  },
  {
    id: "leverage",
    label: "Leverage and margin requirements",
  },
  {
    id: "account-types",
    label: "Standard, raw and cent accounts",
  },
  {
    id: "platforms",
    label: "Forex trading platforms",
  },
  {
    id: "account-opening",
    label: "Opening a forex account",
  },
  {
    id: "rand-trading",
    label: "Trading USD/ZAR and rand pairs",
  },
  {
    id: "financial-markets",
    label: "Gold, NAS100 and global markets",
  },
  {
    id: "market-hours",
    label: "Forex trading hours in South Africa",
  },
  {
    id: "taxation",
    label: "Forex trading tax and SARS",
  },
  {
    id: "client-protection",
    label: "Client protection and complaints",
  },
  {
    id: "methodology",
    label: "How we compare forex brokers",
  },
  {
    id: "trading-resources",
    label: "Trading tools and educational guides",
  },
  {
    id: "faq",
    label: "Frequently asked questions",
  },
  {
    id: "official-sources",
    label: "Official sources",
  },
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

function ExternalLink({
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
      className="font-bold text-[#176ac8] hover:underline"
    >
      {children}
    </a>
  );
}

type TableProps = Omit<
  Parameters<typeof CountryDataTable>[0],
  "language"
>;

function Table(props: TableProps) {
  return <CountryDataTable {...props} language="en" />;
}

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const SOURCES = [
  {
    name: "Financial Sector Conduct Authority (FSCA)",
    url: "https://www.fsca.co.za/fsb-search/",
    description:
      "Official register for checking financial services providers, FSP numbers and regulatory authorisation in South Africa.",
  },
  {
    name: "South African Reserve Bank (SARB)",
    url: "https://www.resbank.co.za/en/home/what-we-do/financial-surveillance",
    description:
      "Official information on South African exchange controls, cross-border payments and financial surveillance requirements.",
  },
];

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQS = [
  {
    question:
      "What are the best forex brokers in South Africa in 2027?",
    answer:
      "Relevant comparison factors include the contracting entity, FSCA authorisation, product permissions, ZAR account availability, trading costs, platforms and funding arrangements. The country ranking above provides a starting point for researching brokers rather than a guarantee of suitability or trading results.",
  },
  {
    question: "Is forex trading legal in South Africa?",
    answer:
      "Forex and CFD trading can be provided legally within the applicable South African financial services and exchange control requirements. Providers must hold the authorisation required for their activities, and residents must comply with the relevant funding rules when using international trading accounts.",
  },
  {
    question:
      "What is the difference between an FSP licence and ODP authorisation?",
    answer:
      "An FSP licence relates to authorised financial advisory or intermediary services. ODP authorisation concerns the provision of applicable over-the-counter derivatives. An intermediary holding an FSP licence is not necessarily authorised to issue the CFD or act as the contractual counterparty.",
  },
  {
    question:
      "How can I check whether a forex broker is FSCA regulated?",
    answer:
      "Use the FSCA's official register to search for the legal company name or FSP number. Review the current status and permitted activities, and establish whether the company arranging the account is also the authorised derivative provider or whether a different entity issues the product.",
  },
  {
    question:
      "Which forex brokers offer ZAR trading accounts?",
    answer:
      "Some brokerage groups offer accounts denominated in South African rand. Exness, for example, lists ZAR among the supported base currencies for several account types. Availability must be confirmed for the specific entity and account. A broker accepting rand deposits does not necessarily offer a ZAR-denominated trading account.",
  },
  {
    question:
      "Can I open a forex account with R100 in South Africa?",
    answer:
      "Minimum deposit requirements differ by broker, account, entity and payment method. Some accounts have relatively low funding thresholds, but the amount required to open an account should not be confused with sufficient capital, affordable financial risk or the margin needed for a particular position.",
  },
  {
    question:
      "Do South African forex brokers accept local EFT payments?",
    answer:
      "Some brokers provide local electronic funds transfer methods for eligible South African accounts. Check the receiving entity, payment currency, processing policy and withdrawal arrangements. Domestic funding and transfers to overseas trading accounts are subject to different considerations.",
  },
  {
    question:
      "Can I fund an international forex account using a South African bank card?",
    answer:
      "The SARB Currency and Exchanges Manual states that international trading accounts of private individuals may not be funded using South African credit, debit or virtual card transfers. Funding must follow the applicable discretionary or foreign capital allowance arrangements through an Authorised Dealer.",
  },
  {
    question:
      "What is the maximum forex leverage in South Africa?",
    answer:
      "Available leverage depends on the provider, legal entity, financial instrument, account conditions and applicable regulatory requirements. Do not assume that UK or Australian retail leverage restrictions apply identically in South Africa, or that an advertised international leverage ratio is available to every South African resident.",
  },
  {
    question:
      "Are Islamic forex trading accounts available in South Africa?",
    answer:
      "Some brokerage groups offer swap-free accounts, subject to eligibility and instrument restrictions. The option may not be available through every legal entity. Check the applicable overnight charges, administrative fees, holding periods and account conditions.",
  },
  {
    question:
      "What time does NAS100 open in South Africa?",
    answer:
      "The regular US stock market session opens at 3:30 pm South African Standard Time during US daylight saving time and 4:30 pm during US standard time. NAS100 CFD trading hours may extend beyond the regular equity session and depend on the broker's instrument schedule.",
  },
  {
    question:
      "When does the forex market open and close in South Africa?",
    answer:
      "The international forex trading week generally runs from late Sunday evening or early Monday until Friday evening or around midnight in South African time. Exact hours depend on international daylight saving changes, the provider and the instrument.",
  },
  {
    question:
      "Are forex trading profits taxable in South Africa?",
    answer:
      "Forex and CFD gains may be taxable depending on the nature of the activity, the instrument and the taxpayer's circumstances. South African tax residents are generally subject to tax on worldwide income, subject to applicable exclusions. Provisional tax obligations may also arise.",
  },
  {
    question:
      "Are funds held with an FSCA-regulated forex broker guaranteed?",
    answer:
      "No. Regulatory authorisation does not guarantee investment performance, prevent trading losses or establish universal government compensation for CFD account balances. Applicable safeguards depend on the legal entity, product and account arrangements.",
  },
  {
    question:
      "How can I report a forex broker in South Africa?",
    answer:
      "Begin with the relevant provider's internal complaints process. Depending on the financial service and the circumstances, an eligible dispute may fall within an ombud's jurisdiction, including the FAIS Ombud. Suspected unauthorised financial services or misconduct can also be reported to the FSCA.",
  },
];

/* =========================================================
   COUNTRY PAGE
========================================================= */

export default async function SouthAfricaEnglishPage() {
  const data = await getCountryV2Data("south-africa");

  if (!data) {
    notFound();
  }

  const { page, rankings, accounts } = data;

  /*
   * Broker rankings, country ratings and account information
   * are loaded dynamically from the existing Supabase system.
   *
   * No broker names, ratings or ranking positions are
   * hardcoded in the country comparison components.
   */

  const sponsor = null;

  const contents = CONTENTS.filter(({ id }) => {
    if (id === "top-brokers") {
      return rankings.length > 0;
    }

    if (id === "compare-accounts") {
      return rankings.length > 0 && accounts.length > 0;
    }

    return true;
  });

  const pageUrl =
    "https://brokeralarab.com/en/best-brokers/south-africa";

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: SOUTH_AFRICA_EN_TITLE,
        description: SOUTH_AFRICA_EN_DESCRIPTION,
        inLanguage: "en-ZA",
        dateModified: SOUTH_AFRICA_EN_UPDATED,
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: "https://brokeralarab.com/countries/south-africa.webp",
        },
        breadcrumb: {
          "@id": `${pageUrl}#breadcrumb`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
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
            name: "Best Forex Brokers",
            item: "https://brokeralarab.com/en/best-brokers",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "South Africa",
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
        title: SOUTH_AFRICA_EN_TITLE,
        description:
          "Compare forex brokers available to South African traders by FSCA regulation, account types, spreads, trading platforms and local funding options. Understand ZAR trading accounts, FSP and ODP authorisation, minimum deposits, EFT withdrawals and exchange control requirements before assessing a brokerage account.",
        mobileDescription:
          "Compare South African forex brokers by FSCA regulation, ZAR accounts, trading fees, platforms and local withdrawals.",
        heroImage: "/countries/south-africa.webp",
        heroImageAlt:
          "South African forex broker comparison, rand currency trading, financial platforms and FSCA regulation",
        author: "Broker Alarab Editorial Team",
        updatedAt: SOUTH_AFRICA_EN_UPDATED,
      }}
      contents={contents}
      faqs={FAQS}
      sources={SOURCES}
      riskWarning="Forex and CFD trading involves substantial financial risk. Leverage can magnify losses and may result in the loss of your trading capital. Regulatory status, acceptance of South African residents and published account information do not establish that every product or funding method is authorised locally. Verify the actual contracting entity, applicable permissions, account conditions and exchange control requirements. Broker ratings and educational comparisons are not personal financial advice."
      overview={
        <>
          <div className="mb-6">
            <Note title="South African regulatory and account conditions">
              Published broker information may include group-level
              licences and international account conditions.
              Check whether the local company provides intermediary
              services or issues the financial product, and confirm
              which entity will hold your account. Broker Alarab
              may receive remuneration through certain commercial
              relationships.
            </Note>
          </div>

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
            "how-to-verify-forex-broker-license",
            "fixed-vs-variable-spread",
            "mt5-vs-ctrader",
            "forex-market-hours",
            "how-to-trade-us30",
            "stocks-vs-cfds",
          ]}
        />
      }
    >
      {/* =====================================================
          FSCA REGULATION
      ===================================================== */}

      <ArticleSection
        id="fsca-regulation"
        eyebrow="South African forex regulation"
        title="Is forex trading legal in South Africa?"
      >
        <Paragraph>
          South Africa has an established financial services
          sector, an internationally traded local currency and
          an active retail forex trading market.
          Residents researching forex brokers can encounter
          locally regulated providers, international brokerage
          groups and offshore trading platforms.
        </Paragraph>

        <Paragraph>
          The legal availability of a financial service depends
          on the activity being provided, the authorisation of
          the relevant company and the applicable South African
          financial and exchange control requirements.
        </Paragraph>

        <Paragraph>
          The Financial Sector Conduct Authority, commonly
          known as the FSCA, supervises market conduct
          and regulates financial services activities within
          its statutory responsibilities.
        </Paragraph>

        <SubHeading>
          Financial authorities relevant to South African forex traders
        </SubHeading>

        <Table
          headers={[
            "Authority",
            "Relevant responsibility",
          ]}
          rows={[
            [
              "FSCA",
              "Financial services authorisation, market conduct and supervision.",
            ],
            [
              "South African Reserve Bank (SARB)",
              "Monetary policy and financial surveillance, including relevant exchange control matters.",
            ],
            [
              "South African Revenue Service (SARS)",
              "Tax administration and relevant income reporting obligations.",
            ],
            [
              "Financial Intelligence Centre (FIC)",
              "Financial intelligence and applicable anti-money laundering compliance.",
            ],
          ]}
        />

        <SubHeading>
          How to check an FSCA forex broker licence
        </SubHeading>

        <ArticleList
          items={[
            "Identify the exact legal company providing the financial service.",
            "Obtain its FSP number and other relevant regulatory details.",
            "Search the official FSCA register.",
            "Check the current status and scope of authorised activities.",
            "Establish which entity is named in the trading account agreement.",
            "Verify whether that entity provides intermediary services or issues the financial product.",
          ]}
        />

        <Paragraph>
          The{" "}
          <ExternalLink href="https://www.fsca.co.za/fsb-search/">
            FSCA public register
          </ExternalLink>{" "}
          allows users to research financial services providers
          by legal name or FSP number.
        </Paragraph>

        <Paragraph>
          Additional information about entity-level verification
          is available in our guide to{" "}
          <InternalLink href="/en/articles/how-to-verify-forex-broker-license">
            checking a forex broker's licence
          </InternalLink>
          .
        </Paragraph>

        <Note title="Local authorisation and international availability">
          A brokerage website accepting applications from
          South Africa does not by itself demonstrate that
          the provider holds the permissions required for
          every financial service it offers locally.
        </Note>
      </ArticleSection>

      {/* =====================================================
          FSP VS ODP
      ===================================================== */}

      <ArticleSection
        id="fsp-odp"
        eyebrow="Understanding broker authorisation"
        title="FSP vs ODP: what does an FSCA forex broker licence actually cover?"
      >
        <Paragraph>
          One of the most important distinctions in the
          South African forex market is the difference
          between an authorised financial services provider
          and an entity authorised to provide applicable
          over-the-counter derivatives.
        </Paragraph>

        <Paragraph>
          Forex broker websites may advertise an FSP number
          issued to a South African company while the
          trading account or derivative contract is provided
          by another company within the brokerage group.
        </Paragraph>

        <Table
          title="South African forex regulatory terminology"
          headers={[
            "Term",
            "Meaning",
          ]}
          rows={[
            [
              "FSP",
              "Financial Services Provider authorised for specified financial services.",
            ],
            [
              "ODP",
              "Over-the-Counter Derivative Provider authorised for the relevant derivative activity.",
            ],
            [
              "FAIS",
              "Financial Advisory and Intermediary Services Act.",
            ],
            [
              "FMA",
              "Financial Markets Act, relevant to the regulatory framework for OTC derivatives.",
            ],
            [
              "Contracting entity",
              "The legal company responsible for the relevant contractual relationship.",
            ],
          ]}
        />

        <SubHeading>
          Why some FSCA-regulated forex brokers act as intermediaries
        </SubHeading>

        <Paragraph>
          A locally authorised financial services provider
          may arrange or facilitate access to a financial
          product without issuing the derivative itself.
        </Paragraph>

        <Paragraph>
          In such cases, the company providing the
          intermediary service and the company acting as
          the product issuer may be different legal entities.
        </Paragraph>

        <Paragraph>
          HFM provides an example of this distinction in
          its South African regulatory disclosures, where
          its local FSP is described as an intermediary
          rather than the product issuer.
        </Paragraph>

        <Paragraph>
          This illustrates why reading a broker's financial
          disclosures and customer agreement is important,
          even when its South African FSP number has
          already been verified.
        </Paragraph>

        <Table
          title="Intermediary and product provider responsibilities"
          headers={[
            "Question",
            "Why it matters",
          ]}
          rows={[
            [
              "Who introduces or arranges the account?",
              "Identifies the intermediary and its relevant authorisation.",
            ],
            [
              "Who issues the CFD?",
              "Establishes the product provider and applicable derivative permissions.",
            ],
            [
              "Who is the contractual counterparty?",
              "Clarifies the legal relationship behind the transaction.",
            ],
            [
              "Which entity receives client funds?",
              "Identifies the relevant payment and client money arrangements.",
            ],
            [
              "Which jurisdiction governs disputes?",
              "Helps establish potentially available complaint procedures.",
            ],
          ]}
        />

        <Note title="An FSP number is not the same as ODP authorisation">
          Do not assume that every company holding an FSP
          licence is authorised to issue CFDs. The appropriate
          authorisation must be verified against the activity
          and the entity actually providing the product.
        </Note>
      </ArticleSection>

      {/* =====================================================
          ZAR ACCOUNTS
      ===================================================== */}

      <ArticleSection
        id="zar-accounts"
        eyebrow="South African rand accounts"
        title="Forex brokers with ZAR trading accounts in South Africa"
      >
        <Paragraph>
          South African traders regularly compare whether a
          broker offers a genuine rand-denominated account
          or simply allows deposits to be made in rand.
        </Paragraph>

        <Paragraph>
          These are different features.
          A brokerage account may accept a payment in ZAR
          while converting those funds into US dollars
          before crediting the trading balance.
        </Paragraph>

        <Paragraph>
          With a genuine ZAR account, the base currency
          used to report the account balance, equity and
          applicable trading results is the South African
          rand.
        </Paragraph>

        <Table
          title="ZAR accounts compared with USD accounts"
          headers={[
            "Feature",
            "ZAR account",
            "USD account",
          ]}
          rows={[
            [
              "Account balance",
              "Displayed in South African rand",
              "Displayed in US dollars",
            ],
            [
              "Deposit from a ZAR bank account",
              "May avoid initial base-currency conversion",
              "Usually requires conversion into USD",
            ],
            [
              "Trading gains and losses",
              "Foreign-currency results may be converted into ZAR",
              "Results are reported in USD",
            ],
            [
              "Withdrawal to a South African bank",
              "May avoid conversion of the base account balance",
              "Typically involves conversion into rand",
            ],
            [
              "Currency exposure",
              "Depends on instruments and cash arrangements",
              "The ZAR value of USD balances fluctuates with exchange rates",
            ],
          ]}
        />

        <SubHeading>
          Do all forex brokers offer ZAR accounts?
        </SubHeading>

        <Paragraph>
          No. Some international brokers use USD or other
          major currencies as their standard account
          denominations, while others provide a broader
          selection of base currencies.
        </Paragraph>

        <Paragraph>
          Exness, for example, lists ZAR among the available
          currencies for several account categories.
          This does not mean that every account configuration
          or legal entity offers identical currency options.
        </Paragraph>

        <SubHeading>
          How changes in USD/ZAR can affect a trading balance
        </SubHeading>

        <Paragraph>
          Consider an illustrative deposit of R9,000 into a
          USD-denominated account at a hypothetical exchange
          rate of R18 per US dollar.
        </Paragraph>

        <Table
          title="Illustrative rand conversion example"
          headers={[
            "Transaction",
            "Amount",
          ]}
          rows={[
            [
              "Original ZAR deposit",
              "R9,000",
            ],
            [
              "Hypothetical initial exchange rate",
              "USD/ZAR 18.00",
            ],
            [
              "USD account balance before fees",
              "US$500",
            ],
            [
              "Hypothetical later exchange rate",
              "USD/ZAR 17.00",
            ],
            [
              "Converted value back into rand",
              "R8,500",
            ],
          ]}
          caption="Hypothetical exchange rates used for education. No trading transactions or conversion fees are included."
        />

        <Paragraph>
          In this example, the USD account balance remains
          unchanged while its value in rand decreases by
          R500 because of the exchange rate movement.
        </Paragraph>

        <Note title="ZAR accounts do not remove every currency cost">
          Even a rand-denominated account may require currency
          translation for foreign-currency instruments,
          commissions or financing charges.
          Confirm the applicable conversion policy.
        </Note>
      </ArticleSection>

      {/* =====================================================
          MINIMUM DEPOSITS
      ===================================================== */}

      <ArticleSection
        id="minimum-deposits"
        title="Forex broker minimum deposits in South African rand"
      >
        <Paragraph>
          Minimum funding requirements are an important
          consideration for South African residents researching
          forex accounts, particularly when comparing providers
          that publish their deposit thresholds in US dollars.
        </Paragraph>

        <Paragraph>
          Three different amounts may appear during the
          account comparison process: the minimum account
          opening balance, the minimum payment transaction
          and the minimum margin required for a position.
        </Paragraph>

        <Table
          title="Understanding forex minimum deposit requirements"
          headers={[
            "Requirement",
            "Meaning",
          ]}
          rows={[
            [
              "Minimum account deposit",
              "The amount the broker requires to activate the relevant account.",
            ],
            [
              "Payment method minimum",
              "The smallest transaction accepted through a particular funding channel.",
            ],
            [
              "Instrument margin",
              "Funds required to establish a position under the applicable conditions.",
            ],
          ]}
        />

        <SubHeading>
          How much is a USD minimum deposit in rand?
        </SubHeading>

        <Paragraph>
          The following table illustrates common USD deposit
          thresholds using an assumed exchange rate of
          R18 per US dollar.
          These amounts are not attributed to particular brokers.
        </Paragraph>

        <Table
          title="Illustrative minimum deposit conversion to ZAR"
          headers={[
            "USD amount",
            "Illustrative ZAR equivalent",
          ]}
          rows={[
            ["$5", "R90"],
            ["$10", "R180"],
            ["$25", "R450"],
            ["$50", "R900"],
            ["$100", "R1,800"],
            ["$200", "R3,600"],
            ["$500", "R9,000"],
          ]}
          caption="Educational conversion only, assuming USD/ZAR of 18.00. This is not the current market exchange rate and excludes conversion fees."
        />

        <SubHeading>
          Can a low minimum deposit reduce trading risk?
        </SubHeading>

        <Paragraph>
          A low account opening requirement does not remove
          the financial risks associated with leveraged
          trading. Contract size, market exposure, available
          equity, margin requirements and trading costs all
          influence the potential outcome.
        </Paragraph>

        <Note title="Minimum deposit is not a recommended balance">
          An account that accepts R100 or R500 is not
          necessarily suitable for leveraged trading with
          that amount. Published deposit thresholds are
          operational conditions, not assessments of
          affordable risk.
        </Note>
      </ArticleSection>

      {/* =====================================================
          PAYMENTS
      ===================================================== */}

      <ArticleSection
        id="local-payments"
        eyebrow="South African funding methods"
        title="Forex brokers with local EFT deposits and withdrawals in South Africa"
      >
        <Paragraph>
          Local funding is particularly relevant for traders
          receiving income and maintaining bank accounts in
          South African rand.
        </Paragraph>

        <Paragraph>
          Some brokerage entities provide domestic electronic
          funds transfer options, while international accounts
          may involve foreign currency conversion and
          regulated cross-border transfers.
        </Paragraph>

        <Table
          title="Forex funding methods and relevant conditions"
          headers={[
            "Payment arrangement",
            "What to verify",
          ]}
          rows={[
            [
              "Local electronic funds transfer (EFT)",
              "Receiving entity, beneficiary details and whether the transaction is domestic.",
            ],
            [
              "Instant EFT",
              "Availability through the relevant entity and payment service.",
            ],
            [
              "Local card payments",
              "Whether the payment is permitted for the specific domestic transaction.",
            ],
            [
              "International bank transfer",
              "Applicable exchange control requirements and Authorised Dealer arrangements.",
            ],
            [
              "Digital wallets",
              "Legal availability, beneficiary identity and permitted funding arrangements.",
            ],
          ]}
        />

        <SubHeading>
          Local South African bank accounts
        </SubHeading>

        <Paragraph>
          South African residents may use banking services
          from institutions such as FNB, Capitec, Standard
          Bank, Nedbank and Absa.
        </Paragraph>

        <Paragraph>
          The ability to transfer money to a forex provider
          depends on the transaction, financial institution,
          receiving entity and applicable payment rules.
          Not every bank or payment service supports every
          brokerage funding arrangement.
        </Paragraph>

        <SubHeading>
          Forex withdrawal times: broker processing vs bank settlement
        </SubHeading>

        <Paragraph>
          A broker advertising rapid withdrawal processing
          may be referring to its own processing stage,
          rather than the time at which funds become
          available in the customer's bank account.
        </Paragraph>

        <Table
          headers={[
            "Withdrawal stage",
            "Relevant consideration",
          ]}
          rows={[
            [
              "Withdrawal request",
              "Submission of the customer's payment instruction.",
            ],
            [
              "Internal broker review",
              "Verification of identity, funds and applicable conditions.",
            ],
            [
              "Payment provider processing",
              "Transmission of the payment through the selected service.",
            ],
            [
              "Bank settlement",
              "Final crediting of the customer's bank account.",
            ],
          ]}
        />

        <Paragraph>
          Advertised instant processing does not guarantee
          identical settlement times for every transaction.
          Identity checks, weekends, banking arrangements
          and compliance reviews can affect the process.
        </Paragraph>

        <Note title="Use the correct receiving entity" tone="amber">
          Confirm that the beneficiary and payment instructions
          correspond to the authorised provider. Do not send
          forex deposits to unrelated personal accounts or
          unofficial payment agents.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SOUTH AFRICAN EXCHANGE CONTROLS
      ===================================================== */}

      <ArticleSection
        id="exchange-controls"
        eyebrow="South African exchange control rules"
        title="Funding international forex accounts from South Africa"
      >
        <Paragraph>
          Exchange control requirements are one of the
          distinctive features of the South African trading
          environment.
          A payment method advertised by an international
          forex broker may not be permitted for every
          transaction involving a South African resident.
        </Paragraph>

        <Paragraph>
          The South African Reserve Bank, through its
          Financial Surveillance framework, publishes
          requirements covering authorised foreign exchange
          transactions and transfers abroad.
        </Paragraph>

        <SubHeading>
          The single discretionary allowance
        </SubHeading>

        <Paragraph>
          Under the 2026 changes reflected in the SARB
          Currency and Exchanges Manual, eligible resident
          individuals aged 18 and older may use a single
          discretionary allowance of up to R2 million per
          calendar year for permitted purposes abroad,
          including qualifying investments.
        </Paragraph>

        <Paragraph>
          This is an exchange control allowance covering
          eligible transactions rather than a separate
          forex trading allowance or an automatic approval
          for every financial product.
        </Paragraph>

        <Paragraph>
          Additional foreign capital transfers may involve
          further processes, including tax compliance
          verification and financial surveillance requirements.
        </Paragraph>

        <Table
          title="Domestic and international funding arrangements"
          headers={[
            "Funding scenario",
            "Relevant consideration",
          ]}
          rows={[
            [
              "Domestic ZAR payment",
              "Verify that the transaction is genuinely domestic and the receiving provider is appropriately authorised.",
            ],
            [
              "International trading account",
              "Applicable foreign exchange allowance and Authorised Dealer requirements.",
            ],
            [
              "Foreign currency conversion",
              "The conversion and reporting arrangements of the Authorised Dealer.",
            ],
            [
              "Additional capital transfers",
              "Further eligibility, tax compliance or approval requirements may apply.",
            ],
          ]}
        />

        <SubHeading>
          Can international forex accounts be funded using South African cards?
        </SubHeading>

        <Paragraph>
          The SARB's Currency and Exchanges Manual expressly
          restricts the use of South African credit, debit
          and virtual card transfers to fund private
          individuals' international trading accounts.
        </Paragraph>

        <Paragraph>
          Such accounts must instead be funded in accordance
          with the applicable single discretionary or
          foreign capital allowance arrangements through
          an Authorised Dealer.
        </Paragraph>

        <Paragraph>
          The rules cover international online trading
          activities involving currencies, CFDs, foreign
          shares, commodities and foreign indices.
        </Paragraph>

        <Note title="A payment option is not regulatory permission" tone="amber">
          The appearance of a card or digital wallet option
          in a broker's payment menu does not establish
          that a particular cross-border transaction is
          permitted under South African exchange control rules.
          Confirm the lawful arrangement with your Authorised Dealer.
        </Note>

        <Paragraph>
          The relevant requirements are set out in the{" "}
          <ExternalLink href="https://www.resbank.co.za/content/dam/sarb/what-we-do/financial-surveillance/financial-surveillance-documents/2026/Currency%20and%20Exchanges%20Manual%20for%20Authorised%20Dealers.pdf">
            SARB Currency and Exchanges Manual for Authorised Dealers
          </ExternalLink>
          , including its provisions concerning international
          trading accounts and the single discretionary allowance.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          FOREX TRADING COSTS
      ===================================================== */}

      <ArticleSection
        id="trading-costs"
        title="Compare forex spreads, commissions and trading fees in South Africa"
      >
        <Paragraph>
          A forex broker's actual trading cost depends on
          more than its headline minimum spread.
          South African traders comparing accounts denominated
          in rand should also consider commission currencies
          and applicable conversion charges.
        </Paragraph>

        <Table
          title="Important forex trading costs"
          headers={[
            "Cost",
            "What it represents",
          ]}
          rows={[
            [
              "Spread",
              "The difference between the bid and ask prices.",
            ],
            [
              "Trading commission",
              "A separate transaction charge on certain account types.",
            ],
            [
              "Overnight financing",
              "A charge or credit associated with maintaining eligible positions overnight.",
            ],
            [
              "Currency conversion",
              "Costs associated with translating funds or trading results between currencies.",
            ],
            [
              "Slippage",
              "Differences between expected and executed order prices.",
            ],
            [
              "Payment-related charges",
              "Applicable bank, transfer or payment provider costs.",
            ],
          ]}
        />

        <SubHeading>
          How to compare standard and raw spread accounts
        </SubHeading>

        <Paragraph>
          A standard account may incorporate the broker's
          forex pricing markup into its spread.
          A raw spread account typically uses a narrower
          spread structure and adds a separate commission.
        </Paragraph>

        <Table
          title="Illustrative trading cost comparison in rand"
          headers={[
            "Cost component",
            "Standard example",
            "Raw spread example",
          ]}
          rows={[
            [
              "Spread",
              "1.2 pips",
              "0.2 pips",
            ],
            [
              "Assumed value per pip",
              "R180",
              "R180",
            ],
            [
              "Spread cost",
              "R216",
              "R36",
            ],
            [
              "Round-turn commission",
              "R0",
              "R126",
            ],
            [
              "Combined illustrative cost",
              "R216",
              "R162",
            ],
          ]}
          caption="Hypothetical example using an assumed pip value of R180. Not live broker pricing. Financing, conversion and execution costs are excluded."
        />

        <Paragraph>
          The calculation demonstrates why a narrow spread
          alone is insufficient for comparing account costs.
          Different market conditions and commission structures
          can produce a different result.
        </Paragraph>

        <Paragraph>
          Use our{" "}
          <InternalLink href="/en/compare-accounts">
            forex trading account comparison
          </InternalLink>{" "}
          for account-level research, together with our
          educational guide to{" "}
          <InternalLink href="/en/articles/fixed-vs-variable-spread">
            fixed and variable spreads
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          LEVERAGE
      ===================================================== */}

      <ArticleSection
        id="leverage"
        eyebrow="Leverage and account exposure"
        title="Forex leverage and margin requirements in South Africa"
      >
        <Paragraph>
          Forex brokers serving South Africa may advertise
          different leverage ratios across their trading
          accounts and instruments.
        </Paragraph>

        <Paragraph>
          The actual ratio available to a customer depends
          on the relevant legal entity, account configuration,
          financial instrument, applicable regulatory conditions
          and the broker's margin policies.
        </Paragraph>

        <Paragraph>
          An international maximum leverage figure displayed
          in a broker comparison should therefore not be
          interpreted as a guarantee of availability for
          every South African resident.
        </Paragraph>

        <Table
          title="Illustrative leverage and margin relationship"
          headers={[
            "Hypothetical position value",
            "Example leverage",
            "Required initial margin",
          ]}
          rows={[
            ["R10,000", "20:1", "R500"],
            ["R10,000", "50:1", "R200"],
            ["R10,000", "100:1", "R100"],
            ["R10,000", "200:1", "R50"],
          ]}
          caption="Mathematical examples only. These are not confirmed South African regulatory limits or recommended leverage settings."
        />

        <SubHeading>
          Leverage changes margin, not the exposure of an existing position
        </SubHeading>

        <Paragraph>
          If the position value remains R10,000, a one
          per cent adverse movement corresponds to an
          approximate R100 loss before trading costs,
          regardless of the leverage ratio used to calculate
          its initial margin.
        </Paragraph>

        <Paragraph>
          Higher financial risk arises when lower margin
          requirements are used to establish larger
          positions relative to the available account equity.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <InternalLink href="/en/tools/margin-calculator">
            margin calculator
          </InternalLink>{" "}
          and{" "}
          <InternalLink href="/en/tools/leverage-calculator">
            leverage calculator
          </InternalLink>{" "}
          provide educational calculations illustrating the
          relationship between margin and market exposure.
        </Paragraph>

        <Note title="Check negative balance protection separately">
          A high leverage ratio does not establish whether
          an account includes negative balance protection.
          The applicable safeguards, liabilities and margin
          close-out arrangements must be confirmed under
          the actual account agreement.
        </Note>
      </ArticleSection>

      {/* =====================================================
          ACCOUNT TYPES
      ===================================================== */}

      <ArticleSection
        id="account-types"
        title="Standard, raw spread, cent and swap-free forex accounts"
      >
        <Paragraph>
          South African forex traders may encounter several
          different account categories across brokerage
          groups.
          Account names often describe the provider's pricing
          arrangement or intended commercial audience.
        </Paragraph>

        <Table
          title="Forex account types and their characteristics"
          headers={[
            "Account type",
            "Typical structure",
          ]}
          rows={[
            [
              "Standard",
              "Conventional account pricing, often with costs incorporated into the spread.",
            ],
            [
              "Raw Spread",
              "Narrower spread structure with a separate trading commission.",
            ],
            [
              "Cent or Micro",
              "May use smaller contract denominations or different balance units.",
            ],
            [
              "Demo",
              "Simulated trading using virtual funds.",
            ],
            [
              "Swap-Free",
              "Modified overnight financing arrangements, subject to conditions.",
            ],
          ]}
        />

        <SubHeading>
          Forex accounts for beginners in South Africa
        </SubHeading>

        <Paragraph>
          A beginner-oriented account may offer a simplified
          pricing structure, educational materials or a demo
          environment.
          However, an account's commercial description does
          not establish that it is appropriate for a
          particular individual.
        </Paragraph>

        <Paragraph>
          Demo accounts can provide a way to understand account
          balances, orders, margin and platform navigation
          without funding a live trading account.
          Simulated execution does not reproduce every
          aspect of live trading.
        </Paragraph>

        <SubHeading>
          Is a cent account the same as a ZAR account?
        </SubHeading>

        <Paragraph>
          No. A cent account typically refers to a balance
          denomination or account structure using fractional
          currency units, whereas ZAR identifies the South
          African rand as the account currency.
        </Paragraph>

        <Paragraph>
          A broker offering USD cent accounts does not
          necessarily offer a rand-denominated cent account.
          Check the supported currencies and actual
          contract specifications.
        </Paragraph>

        <SubHeading>
          Islamic and swap-free accounts in South Africa
        </SubHeading>

        <Paragraph>
          Some brokerage groups offer swap-free accounts to
          eligible clients. Account availability may depend
          on residence, legal entity, trading instruments
          and holding periods.
        </Paragraph>

        <Paragraph>
          Review whether administrative or replacement
          financing charges apply. A swap-free designation
          does not mean that the account has no trading costs
          or establish compliance with every religious requirement.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          PLATFORMS
      ===================================================== */}

      <ArticleSection
        id="platforms"
        eyebrow="Trading platforms"
        title="Best forex trading platforms in South Africa: MT4, MT5 and mobile trading"
      >
        <Paragraph>
          MetaTrader platforms are widely used across the
          South African forex market, alongside cTrader,
          TradingView integrations and broker-developed
          trading applications.
        </Paragraph>

        <Paragraph>
          Mobile account access is also relevant when
          comparing providers, particularly for monitoring
          positions, account equity, margin and withdrawal
          requests outside a desktop trading environment.
        </Paragraph>

        <Table
          title="Forex trading platform comparison"
          headers={[
            "Platform",
            "Features to examine",
          ]}
          rows={[
            [
              "MetaTrader 4",
              "Currency trading, technical indicators and supported Expert Advisors.",
            ],
            [
              "MetaTrader 5",
              "Expanded analytical tools, multi-asset functionality and strategy testing.",
            ],
            [
              "cTrader",
              "Charting, order management, market depth and automation where supported.",
            ],
            [
              "TradingView",
              "Charting, alerts and direct broker integration where available.",
            ],
            [
              "Broker mobile applications",
              "Account monitoring, order controls and account management.",
            ],
          ]}
        />

        <SubHeading>
          Mobile trading and connection reliability
        </SubHeading>

        <Paragraph>
          A mobile trading application may offer different
          functionality from its desktop counterpart.
          Platform comparisons should consider the availability
          of order modifications, protective orders, account
          information and access to trading records.
        </Paragraph>

        <Paragraph>
          Internet interruptions and local power disruptions
          can affect access to trading platforms.
          The execution and continued operation of orders
          depend on the order type, platform architecture
          and provider's systems.
        </Paragraph>

        <SubHeading>
          Automated trading and VPS facilities
        </SubHeading>

        <Paragraph>
          Traders researching automated strategies may compare
          supported platforms, programming environments,
          broker restrictions and virtual private server
          arrangements.
        </Paragraph>

        <Paragraph>
          A VPS may reduce interruptions associated with a
          local computer or internet connection, but it
          cannot guarantee execution quality or remove
          market risk.
        </Paragraph>

        <Paragraph>
          Explore the technical differences in our{" "}
          <InternalLink href="/en/articles/mt5-vs-ctrader">
            MT5 vs cTrader guide
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          ACCOUNT OPENING
      ===================================================== */}

      <ArticleSection
        id="account-opening"
        title="Requirements for opening a forex trading account in South Africa"
      >
        <Paragraph>
          Account applications may require the verification
          of identity, residential address, financial
          information and payment account ownership.
        </Paragraph>

        <Paragraph>
          Requirements can differ between South African
          citizens, foreign residents and applicants using
          different types of identity documentation.
        </Paragraph>

        <Table
          headers={[
            "Information or document",
            "Typical purpose",
          ]}
          rows={[
            [
              "South African ID or passport",
              "Identity verification.",
            ],
            [
              "Proof of residential address",
              "Residence and compliance checks.",
            ],
            [
              "Bank account information",
              "Verification of payment ownership.",
            ],
            [
              "Financial and trading information",
              "Relevant eligibility or product assessment.",
            ],
            [
              "Tax residency information",
              "Applicable tax reporting requirements.",
            ],
            [
              "Source-of-funds documentation",
              "Additional verification when required.",
            ],
          ]}
        />

        <Paragraph>
          These requirements are affected by the provider's
          regulatory obligations and internal compliance
          procedures, including applicable Financial
          Intelligence Centre Act requirements.
        </Paragraph>

        <Paragraph>
          Before assessing an account, identify the
          authorised provider, product issuer, trading
          conditions, funding method and applicable
          complaint arrangements.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          RAND TRADING
      ===================================================== */}

      <ArticleSection
        id="rand-trading"
        eyebrow="South African currency markets"
        title="Trading USD/ZAR, EUR/ZAR and other South African rand currency pairs"
      >
        <Paragraph>
          The South African rand is an internationally
          traded emerging-market currency.
          Its exchange rate can respond to both domestic
          economic developments and changing global
          financial conditions.
        </Paragraph>

        <Table
          title="Important South African rand currency pairs"
          headers={[
            "Currency pair",
            "Relevant economic influences",
          ]}
          rows={[
            [
              "USD/ZAR",
              "US dollar conditions, South African interest rates and emerging-market risk appetite.",
            ],
            [
              "EUR/ZAR",
              "European and South African monetary policy and trade developments.",
            ],
            [
              "GBP/ZAR",
              "UK and South African interest rates and relative economic conditions.",
            ],
            [
              "AUD/ZAR",
              "Australian and South African economic developments and commodity-related factors.",
            ],
          ]}
        />

        <SubHeading>
          Why can USD/ZAR spreads differ from EUR/USD spreads?
        </SubHeading>

        <Paragraph>
          Currency pairs can differ in market liquidity,
          transaction volume and pricing characteristics.
          Emerging-market currency pairs may display
          wider or more variable spreads than heavily
          traded major currency pairs.
        </Paragraph>

        <Paragraph>
          Compare the actual pricing convention, pip value
          and contract specification rather than assuming
          that a broker's advertised EUR/USD spread also
          applies to USD/ZAR.
        </Paragraph>

        <SubHeading>
          What moves the South African rand?
        </SubHeading>

        <ArticleList
          items={[
            "Monetary policy decisions from the South African Reserve Bank.",
            "South African inflation, employment and economic growth data.",
            "US Federal Reserve policy and international US dollar demand.",
            "Changes in commodity export prices and global demand for minerals.",
            "Domestic electricity supply and infrastructure developments.",
            "Fiscal policy, government financing and economic confidence.",
            "International investor demand for emerging-market assets.",
          ]}
        />

        <Paragraph>
          South Africa's exposure to commodity exports means
          that developments in global metals and mineral
          markets can also influence domestic economic
          expectations.
        </Paragraph>

        <Paragraph>
          These factors interact with one another.
          Changes in gold prices, interest rates or global
          risk appetite do not guarantee a particular
          movement in USD/ZAR.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          FINANCIAL MARKETS
      ===================================================== */}

      <ArticleSection
        id="financial-markets"
        title="Forex, gold, NAS100 and other CFD markets available in South Africa"
      >
        <Paragraph>
          In addition to currency trading, international
          forex brokerage platforms may provide access to
          price-linked contracts on gold, stock indices,
          energy markets and other financial instruments.
        </Paragraph>

        <Paragraph>
          Availability depends on the provider's
          authorisation, product offering and the specific
          account available to the South African resident.
        </Paragraph>

        <Table
          headers={[
            "Market",
            "Examples",
            "Relevant considerations",
          ]}
          rows={[
            [
              "Forex",
              "USD/ZAR, EUR/USD, GBP/USD",
              "Spreads, contract sizes and currency exposure.",
            ],
            [
              "Gold",
              "XAU/USD",
              "Volatility, financing and USD-to-ZAR translation.",
            ],
            [
              "US technology indices",
              "NAS100 or US100",
              "Index composition, contract value and US market hours.",
            ],
            [
              "US industrial indices",
              "US30",
              "Point value, market volatility and instrument specifications.",
            ],
            [
              "South African indices",
              "JSE Top 40-linked products, where available",
              "Local market access and product conditions.",
            ],
            [
              "Other commodities",
              "Oil, silver and other available contracts",
              "Financing and product-specific pricing.",
            ],
          ]}
        />

        <SubHeading>
          NAS100 trading in South Africa
        </SubHeading>

        <Paragraph>
          NAS100 is a common broker symbol for instruments
          referencing the Nasdaq-100 Index.
          Naming conventions, point values and trading hours
          can differ between brokerage platforms.
        </Paragraph>

        <Paragraph>
          A NAS100 CFD does not give the trader direct
          ownership of the companies represented by the
          underlying index.
        </Paragraph>

        <SubHeading>
          Gold trading and the South African rand
        </SubHeading>

        <Paragraph>
          South Africa has a longstanding association with
          mineral production and precious metals.
          Nevertheless, trading an XAU/USD contract is
          different from purchasing physical gold or
          investing in a South African mining company.
        </Paragraph>

        <Paragraph>
          A rand-denominated forex account trading XAU/USD
          may translate dollar-based trading gains and
          losses into ZAR, depending on account arrangements.
        </Paragraph>

        <Paragraph>
          For further context, explore our guides to{" "}
          <InternalLink href="/en/articles/gold-trading-vs-physical-gold">
            gold trading versus physical gold
          </InternalLink>{" "}
          and{" "}
          <InternalLink href="/en/articles/stocks-vs-cfds">
            the differences between stocks and CFDs
          </InternalLink>
          .
        </Paragraph>

        <Paragraph>
          Our{" "}
          <InternalLink href="/en/articles/how-to-trade-us30">
            US30 trading guide
          </InternalLink>{" "}
          also explains contract characteristics, point
          values and index-market exposure.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          MARKET HOURS
      ===================================================== */}

      <ArticleSection
        id="market-hours"
        eyebrow="South African Standard Time"
        title="Best times to follow forex markets in South Africa — SAST trading hours"
      >
        <Paragraph>
          South Africa uses South African Standard Time,
          or SAST, equivalent to UTC+2 throughout the year.
        </Paragraph>

        <Paragraph>
          Johannesburg, Cape Town, Durban and Pretoria
          therefore share the same national time zone.
          However, London and New York change their clocks
          seasonally, affecting global trading sessions
          in South African local time.
        </Paragraph>

        <Table
          title="International trading sessions in South African time"
          headers={[
            "Session",
            "Typical opening in SAST",
          ]}
          rows={[
            [
              "Sydney forex session",
              "Approximately 10:00–11:00 pm",
            ],
            [
              "Tokyo forex session",
              "Approximately 2:00 am",
            ],
            [
              "London forex session",
              "Approximately 9:00–10:00 am",
            ],
            [
              "New York forex session",
              "Approximately 2:00–3:00 pm",
            ],
            [
              "Regular US stock market session",
              "3:30 pm or 4:30 pm",
            ],
          ]}
          caption="Conventional session opening times. International daylight saving changes, holidays and broker-specific schedules may affect actual market availability."
        />

        <SubHeading>
          What time does NAS100 open in South Africa?
        </SubHeading>

        <Table
          title="Regular US equity session in South Africa"
          headers={[
            "US time period",
            "Opening",
            "Closing",
          ]}
          rows={[
            [
              "US daylight saving time",
              "3:30 pm",
              "10:00 pm",
            ],
            [
              "US standard time",
              "4:30 pm",
              "11:00 pm",
            ],
          ]}
          caption="Regular US cash equity trading hours, expressed in SAST. Index CFD trading hours can extend beyond these sessions."
        />

        <SubHeading>
          London and New York forex session overlap
        </SubHeading>

        <Paragraph>
          The overlap between London and New York generally
          occurs during the South African afternoon and
          early evening.
          Activity during overlapping sessions can influence
          liquidity, spreads and price movements.
        </Paragraph>

        <Paragraph>
          Increased market activity does not guarantee
          narrower spreads or better execution, particularly
          around major economic announcements.
        </Paragraph>

        <Paragraph>
          Check scheduled market availability using our{" "}
          <InternalLink href="/en/tools/market-hours">
            global market hours tool
          </InternalLink>{" "}
          and read our{" "}
          <InternalLink href="/en/articles/forex-market-hours">
            forex trading sessions guide
          </InternalLink>{" "}
          for further information.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          TAXATION
      ===================================================== */}

      <ArticleSection
        id="taxation"
        eyebrow="South African tax considerations"
        title="Is forex trading taxable in South Africa? Understanding SARS requirements"
      >
        <Paragraph>
          South Africa operates a residence-based income
          tax system.
          South African tax residents are generally subject
          to taxation on worldwide income, subject to the
          relevant exclusions and applicable legal provisions.
        </Paragraph>

        <Paragraph>
          Holding an account with an overseas forex broker
          does not automatically remove South African tax
          reporting obligations.
        </Paragraph>

        <SubHeading>
          Trading income versus capital gains
        </SubHeading>

        <Paragraph>
          The tax treatment of financial gains and losses
          depends on the nature and circumstances of the
          transactions.
          Amounts earned through trading or commercial
          activities may be treated differently from
          qualifying capital gains.
        </Paragraph>

        <Paragraph>
          Do not assume that short-term forex and CFD
          profits automatically receive the same treatment
          as long-term investment gains.
        </Paragraph>

        <SubHeading>
          Provisional tax and forex trading
        </SubHeading>

        <Paragraph>
          Individuals receiving taxable income outside
          ordinary employment remuneration may have
          provisional tax obligations, depending on the
          nature and amount of the income and the
          applicable exclusions.
        </Paragraph>

        <Paragraph>
          Provisional tax is a mechanism for paying
          estimated income tax during the relevant year
          of assessment rather than a separate tax imposed
          exclusively on forex traders.
        </Paragraph>

        <Table
          title="Forex records relevant to South African tax reporting"
          headers={[
            "Record",
            "Purpose",
          ]}
          rows={[
            [
              "Broker account statements",
              "Documentation of transactions and account activity.",
            ],
            [
              "Realised trading gains and losses",
              "Records relevant to the applicable tax treatment.",
            ],
            [
              "Commission and financing records",
              "Documentation of financial charges.",
            ],
            [
              "Currency exchange records",
              "Information needed for relevant ZAR calculations.",
            ],
            [
              "Deposits and withdrawals",
              "Supporting records of movements between financial accounts.",
            ],
          ]}
        />

        <Paragraph>
          Official information is available through the{" "}
          <ExternalLink href="https://www.sars.gov.za/types-of-tax/personal-income-tax/">
            SARS Personal Income Tax guidance
          </ExternalLink>{" "}
          and its information concerning{" "}
          <ExternalLink href="https://www.sars.gov.za/types-of-tax/provisional-tax/">
            provisional tax
          </ExternalLink>
          .
        </Paragraph>

        <Note title="Individual tax circumstances">
          This guide does not determine individual tax
          residency, assessable income, deductible losses
          or tax liability. Consult a qualified South
          African tax professional for an assessment of
          your specific circumstances.
        </Note>
      </ArticleSection>

      {/* =====================================================
          CLIENT PROTECTION
      ===================================================== */}

      <ArticleSection
        id="client-protection"
        title="Client money protection, forex broker complaints and investment scams"
      >
        <Paragraph>
          Regulatory authorisation provides a framework
          for supervising financial services activities,
          but does not eliminate investment losses,
          operational problems or counterparty risk.
        </Paragraph>

        <Paragraph>
          Client money arrangements and account protections
          depend on the relevant entity, financial product,
          regulatory permissions and customer agreement.
        </Paragraph>

        <SubHeading>
          Does FSCA regulation guarantee forex account balances?
        </SubHeading>

        <Paragraph>
          No. A financial services licence should not be
          interpreted as a government guarantee against
          the loss of trading funds or as an assurance
          that all withdrawals will be completed without
          delay.
        </Paragraph>

        <SubHeading>
          How to complain about a South African forex provider
        </SubHeading>

        <Table
          title="Financial complaint and reporting channels"
          headers={[
            "Channel",
            "Relevant function",
          ]}
          rows={[
            [
              "Provider's internal complaints process",
              "Initial review of complaints involving the relevant financial service.",
            ],
            [
              "FAIS Ombud",
              "Potential dispute resolution for qualifying advisory or intermediary complaints.",
            ],
            [
              "FSCA",
              "Regulatory supervision and reporting of suspected misconduct or unauthorised services.",
            ],
            [
              "Bank or payment provider",
              "Relevant payment and transfer-related disputes.",
            ],
          ]}
        />

        <Paragraph>
          Complaint eligibility depends on the financial
          service, responsible entity and circumstances
          of the dispute.
          Different arrangements may apply to overseas
          product providers and contractual counterparties.
        </Paragraph>

        <SubHeading>
          Common forex scam warning signs in South Africa
        </SubHeading>

        <ArticleList
          items={[
            "Guaranteed daily or monthly profits from trading.",
            "Requests to transfer money to personal bank accounts.",
            "Social media account managers using another firm's FSP number.",
            "Unlicensed individuals offering to manage trading capital.",
            "Fabricated trading statements or account balances.",
            "Pressure to purchase signals, robots or alleged guaranteed trading systems.",
            "Unexplained payments demanded before a withdrawal can be released.",
          ]}
        />

        <Note title="Verify the person as well as the company" tone="amber">
          Fraudulent operations can impersonate genuine
          financial services providers on WhatsApp,
          Telegram and social media.
          A copied FSP number or company logo does not prove
          that the person contacting you is authorised
          to provide the advertised service.
        </Note>
      </ArticleSection>

      {/* =====================================================
          METHODOLOGY
      ===================================================== */}

      <ArticleSection
        id="methodology"
        eyebrow="Broker Alarab research"
        title="How we compare the best forex brokers for South African traders"
      >
        <Paragraph>
          A useful South African forex broker comparison
          must distinguish between global brokerage
          characteristics and the account arrangements
          available to local residents.
        </Paragraph>

        <Paragraph>
          International brand recognition, low advertised
          spreads and large maximum leverage figures should
          be examined alongside the actual legal entity,
          relevant financial permissions and local funding
          conditions.
        </Paragraph>

        <Table
          title="South African forex broker evaluation criteria"
          headers={[
            "Evaluation area",
            "Relevant local considerations",
          ]}
          rows={[
            [
              "Regulatory status",
              "Legal entity, FSP status and applicable product authorisation.",
            ],
            [
              "Product structure",
              "Intermediary relationship and derivative provider.",
            ],
            [
              "ZAR accounts",
              "Genuine rand base-currency availability and conversion policy.",
            ],
            [
              "Funding arrangements",
              "Local EFT, withdrawals and applicable exchange control requirements.",
            ],
            [
              "Trading costs",
              "Spreads, commissions, financing and currency conversion.",
            ],
            [
              "Account choices",
              "Standard, raw, cent and swap-free account conditions.",
            ],
            [
              "Platforms",
              "Mobile access, desktop functionality and trading tools.",
            ],
            [
              "Financial markets",
              "Rand currency pairs, metals, global indices and other available instruments.",
            ],
            [
              "Client support",
              "Service availability, documentation and complaint procedures.",
            ],
          ]}
        />

        <Paragraph>
          The country broker ranking and account comparison
          use information maintained in the Broker Alarab
          database.
          Published ratings help organise research but do
          not constitute evidence of guaranteed performance
          or independent live execution measurements.
        </Paragraph>

        <Paragraph>
          Explore our{" "}
          <InternalLink href="/en/brokers">
            forex broker reviews
          </InternalLink>
          ,{" "}
          <InternalLink href="/en/compare">
            side-by-side broker comparison
          </InternalLink>{" "}
          and{" "}
          <InternalLink href="/en/licenses">
            financial regulation directory
          </InternalLink>{" "}
          for further research into individual providers.
        </Paragraph>

        <Note title="Commercial relationships and research">
          Broker Alarab may receive remuneration through
          commercial relationships with certain financial
          services providers. Such relationships do not
          establish South African authorisation or guarantee
          the suitability of a trading account.
        </Note>
      </ArticleSection>

      {/* =====================================================
          TRADING RESOURCES
      ===================================================== */}

      <ArticleSection
        id="trading-resources"
        title="Forex trading calculators and educational resources for South African traders"
      >
        <Paragraph>
          Traders researching account conditions in rand
          may benefit from understanding the relationship
          between position volume, margin, pip values
          and potential trading exposure.
        </Paragraph>

        <Paragraph>
          Broker Alarab provides educational tools and
          guides covering these calculations and the
          characteristics of financial markets.
        </Paragraph>

        <div className="hidden sm:block">
          <ArticleList
            items={[
              <InternalLink
                key="margin"
                href="/en/tools/margin-calculator"
              >
                Forex margin calculator
              </InternalLink>,

              <InternalLink
                key="leverage"
                href="/en/tools/leverage-calculator"
              >
                Leverage calculator
              </InternalLink>,

              <InternalLink
                key="lot-size"
                href="/en/tools/lot-size-calculator"
              >
                Lot size calculator
              </InternalLink>,

              <InternalLink
                key="risk"
                href="/en/tools/risk-calculator"
              >
                Trading risk calculator
              </InternalLink>,

              <InternalLink
                key="profit"
                href="/en/tools/profit-calculator"
              >
                Forex profit calculator
              </InternalLink>,

              <InternalLink
                key="market-hours"
                href="/en/tools/market-hours"
              >
                Global market hours
              </InternalLink>,
            ]}
          />
        </div>

        <div className="sm:hidden">
          <CountryResourceGrid
            items={[
              {
                title: "Margin calculator",
                href: "/en/tools/margin-calculator",
                icon: "calculator",
              },
              {
                title: "Leverage calculator",
                href: "/en/tools/leverage-calculator",
                icon: "scale",
              },
              {
                title: "Lot size calculator",
                href: "/en/tools/lot-size-calculator",
                icon: "layers",
              },
              {
                title: "Risk calculator",
                href: "/en/tools/risk-calculator",
                icon: "shield",
              },
            ]}
          />
        </div>

        <Paragraph>
          Calculator results depend on the supplied inputs
          and may exclude execution differences, financing
          charges or currency conversion costs.
          Where necessary, values must be translated into
          the account's applicable currency.
        </Paragraph>

        <Paragraph>
          Visit our{" "}
          <InternalLink href="/en/learn-trading">
            trading education section
          </InternalLink>{" "}
          to explore order management, technical analysis,
          leverage, account mechanics and financial risk.
        </Paragraph>
      </ArticleSection>
    </CountryLayout>
  );
}