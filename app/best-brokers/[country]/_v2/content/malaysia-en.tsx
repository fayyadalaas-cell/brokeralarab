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
   MALAYSIA — ENGLISH COUNTRY PAGE V2
   Preserve existing published SEO metadata
========================================================= */

export const MALAYSIA_EN_TITLE =
  "Best Forex Brokers in Malaysia 2027";

export const MALAYSIA_EN_DOCUMENT_TITLE =
  "Best Forex Brokers in Malaysia 2027 | Broker Alarab";

export const MALAYSIA_EN_DESCRIPTION =
  "Compare the best forex brokers in Malaysia for 2027. Review regulation, trading accounts, spreads, fees, platforms, minimum deposits and local payment methods.";

export const MALAYSIA_EN_UPDATED = "2026-12-27";

/*
 * Hypothetical rate used for educational illustrations.
 * Not a live exchange rate or provider quote.
 */
const ILLUSTRATIVE_MYR_RATE = 4.2;

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const CONTENTS = [
  {
    id: "top-brokers",
    label: "Forex brokers in Malaysia",
  },
  {
    id: "compare-accounts",
    label: "Forex trading account comparison",
  },
  {
    id: "broker-selection",
    label: "How to evaluate forex brokers",
  },
  {
    id: "forex-regulation",
    label: "Is forex trading legal in Malaysia?",
  },
  {
    id: "labuan-regulation",
    label: "Labuan FSA and international licences",
  },
  {
    id: "cfd-restrictions",
    label: "CFD trading and investor eligibility",
  },
  {
    id: "myr-accounts",
    label: "MYR accounts and currency conversion",
  },
  {
    id: "payment-methods",
    label: "FPX, DuitNow and local bank transfers",
  },
  {
    id: "minimum-deposit",
    label: "Minimum deposits in Malaysian ringgit",
  },
  {
    id: "trading-costs",
    label: "Forex spreads and trading commissions",
  },
  {
    id: "islamic-accounts",
    label: "Is forex trading halal in Malaysia?",
  },
  {
    id: "trading-platforms",
    label: "Forex platforms and mobile trading",
  },
  {
    id: "financial-markets",
    label: "Forex, gold and global financial markets",
  },
  {
    id: "market-hours",
    label: "Forex trading hours in Malaysia",
  },
  {
    id: "account-eligibility",
    label: "Account eligibility and documentation",
  },
  {
    id: "forex-tax",
    label: "Forex trading taxes in Malaysia",
  },
  {
    id: "broker-safety",
    label: "Broker verification and investor protection",
  },
  {
    id: "faq",
    label: "Frequently asked questions",
  },
  {
    id: "official-sources",
    label: "Official regulatory sources",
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

function formatUSD(value: number) {
  return `$${new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 2,
  }).format(value)}`;
}

function formatMYR(value: number) {
  return `RM ${new Intl.NumberFormat("en-MY", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)}`;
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
    name: "Securities Commission Malaysia — Guidelines on Contracts for Difference",
    url: "https://www.sc.com.my/regulation/guidelines/contracts-for-difference",
    description:
      "Official requirements concerning CFD providers, permitted underlying instruments, investor eligibility and regulatory obligations in Malaysia.",
  },
  {
    name: "Bank Negara Malaysia — Financial Fraud Alerts",
    url: "https://www.bnm.gov.my/financial-fraud-alerts",
    description:
      "Official consumer guidance concerning unauthorised foreign exchange activities, illegal financial schemes and fraud prevention.",
  },
];

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQS = [
  {
    question:
      "What are the best forex brokers in Malaysia in 2027?",
    answer:
      "Broker comparisons for Malaysia should begin with the provider's legal entity, current authorisation and the financial products it is permitted to offer. International regulation, account features and advertised trading costs are relevant research factors, but do not establish Malaysian approval or eligibility to trade.",
  },
  {
    question:
      "Is forex trading legal in Malaysia?",
    answer:
      "Malaysia permits foreign currency transactions through appropriately authorised institutions under its foreign exchange framework. Bank Negara Malaysia warns against foreign exchange trading with unauthorised providers. Leveraged derivatives and CFDs are subject to separate requirements, and an offshore broker accepting customers does not establish local authorisation.",
  },
  {
    question:
      "Who regulates forex and CFD trading in Malaysia?",
    answer:
      "Bank Negara Malaysia oversees foreign exchange policy and relevant financial institutions. Securities Commission Malaysia regulates capital market activities, including specified derivatives. Labuan FSA supervises financial activities within the Labuan international financial centre. Their responsibilities and licensing scopes are different.",
  },
  {
    question:
      "Does a Labuan FSA licence allow a broker to serve Malaysian residents?",
    answer:
      "Not automatically. Labuan money-broking activities are subject to restrictions involving eligible counterparties, business activities and currencies. The exact licence and applicable permissions must be verified. A Labuan registration is not equivalent to unrestricted retail forex brokerage approval throughout Malaysia.",
  },
  {
    question:
      "Can retail investors trade CFDs in Malaysia?",
    answer:
      "Under the Securities Commission Malaysia CFD framework, locally regulated CFDs are restricted to investors meeting the applicable sophisticated investor criteria. The provider must also hold the necessary authorisation and offer products based on permitted underlying instruments.",
  },
  {
    question:
      "Does a Singapore MAS licence cover trading services in Malaysia?",
    answer:
      "A licence issued by the Monetary Authority of Singapore establishes permissions within its applicable regulatory framework. It does not automatically authorise a provider to offer regulated services in Malaysia. Account protections depend on the actual contracting entity and relevant jurisdiction.",
  },
  {
    question:
      "Can I deposit Malaysian ringgit into a forex trading account?",
    answer:
      "Funding in Malaysian ringgit and maintaining an MYR-denominated trading account are different arrangements. Payment compatibility, regulatory eligibility, conversion rates and the account's base currency must be established separately. An available payment channel does not prove that the underlying trading service is authorised.",
  },
  {
    question:
      "What is FPX in Malaysia?",
    answer:
      "FPX is an online payment service operated by PayNet that allows eligible payments directly from participating Malaysian internet banking accounts. Its availability for a particular merchant does not establish that the merchant is authorised to provide forex or CFD services.",
  },
  {
    question:
      "Can Maybank or CIMB be used for forex trading deposits?",
    answer:
      "Payment availability depends on the financial institution, merchant, authorised service and applicable banking rules. Having a Maybank or CIMB account does not establish permission to fund an offshore or unauthorised trading platform.",
  },
  {
    question:
      "How much is a $100 deposit in Malaysian ringgit?",
    answer:
      "Using a hypothetical exchange rate of RM 4.20 per US dollar, $100 would equal RM 420. Actual conversion costs depend on the prevailing exchange rate, payment provider and applicable charges.",
  },
  {
    question:
      "Is forex trading halal in Malaysia?",
    answer:
      "Malaysia's national fatwa deliberations in 2012 concluded that the form of individual spot forex trading conducted through electronic platforms under consideration was prohibited under Islamic principles. This differs from ordinary authorised currency exchange. Removing overnight swaps does not necessarily resolve concerns involving leverage, ownership, settlement and contract structure.",
  },
  {
    question:
      "Are swap-free forex accounts automatically Sharia-compliant?",
    answer:
      "No. Swap-free arrangements may remove specified overnight financing charges, but the transaction must also be assessed in relation to ownership, settlement, leverage, speculation and other contractual conditions. A broker's Islamic account label is not independent Sharia certification.",
  },
  {
    question:
      "Can Malaysian residents trade gold through forex brokers?",
    answer:
      "Gold derivatives, physical gold and gold investment products are different financial arrangements. The regulatory treatment depends on the product and provider. A foreign broker displaying XAU/USD does not establish that the contract can lawfully be offered to Malaysian residents.",
  },
  {
    question:
      "What time does the London forex session open in Malaysia?",
    answer:
      "The London forex session commonly begins at approximately 4:00 pm Malaysian time during UK standard time and 3:00 pm during UK daylight saving time. Malaysia uses UTC+8 throughout the year.",
  },
  {
    question:
      "When does the forex market open on Monday in Malaysia?",
    answer:
      "The international retail forex week commonly begins around 6:00 am Monday Malaysian time during US standard time and 5:00 am during US daylight saving time. Individual trading schedules may vary by provider, holidays and financial instrument.",
  },
  {
    question:
      "Are forex trading profits taxable in Malaysia?",
    answer:
      "Tax treatment depends on residency, the source and classification of the income, the nature of trading activities and applicable exemptions. The presence of an account outside Malaysia does not automatically make all trading profits foreign-source or tax-exempt.",
  },
  {
    question:
      "How can I check whether a forex broker is authorised in Malaysia?",
    answer:
      "Identify the legal entity providing the service and consult the appropriate Malaysian regulatory register or investment verification service. Check the permitted activity as well as the licence itself. The absence of a company from an investor alert list does not establish authorisation.",
  },
];

/* =========================================================
   MALAYSIA ENGLISH COUNTRY PAGE
========================================================= */

export default async function MalaysiaEnglishPage() {
  const data = await getCountryV2Data("malaysia");

  if (!data) notFound();

  const { page, rankings, accounts } = data;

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

    return true;
  });

  const pageUrl =
    "https://brokeralarab.com/en/best-brokers/malaysia";

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl + "#webpage",
        url: pageUrl,
        name: MALAYSIA_EN_TITLE,
        description: MALAYSIA_EN_DESCRIPTION,
        inLanguage: "en-MY",
        dateModified: MALAYSIA_EN_UPDATED,
        spatialCoverage: {
          "@type": "Country",
          name: "Malaysia",
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: "https://brokeralarab.com/countries/malaysia.webp",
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
            name: "Malaysia",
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
            __html: JSON.stringify(
              structuredData
            ).replace(/</g, "\\u003c"),
          }}
        />
      }
      hero={{
        page,
        language: "en",
        title: MALAYSIA_EN_TITLE,
        description:
          "Research forex brokers and trading accounts in Malaysia, including financial regulation, MYR funding, FPX payment arrangements, trading costs, Islamic account conditions and trading platforms. Understand Malaysia's distinctive forex and CFD rules, broker licensing requirements and local trading considerations.",
        mobileDescription:
          "Compare forex broker information in Malaysia, including regulation, MYR accounts, trading fees and Islamic account conditions.",
        heroImage: "/countries/malaysia.webp",
        heroImageAlt:
          "Forex broker research and financial trading in Malaysia with Malaysian ringgit",
        author: "Broker Alarab Editorial Team",
        updatedAt: MALAYSIA_EN_UPDATED,
      }}
      contents={contents}
      faqs={FAQS}
      sources={SOURCES}
      riskWarning="Forex and CFD trading involves substantial financial risk, and leveraged positions may result in the loss of capital or more where applicable protections do not exist. Malaysia imposes specific regulatory restrictions on foreign exchange and CFD services. Information presented on this page does not constitute local regulatory approval, personal investment advice or an invitation to use an unauthorised provider."
      overview={
        <>
          <BrokerRanking
            language="en"
            rankings={rankings}
            countryName={page.country_name_en}
            sponsor={null}
          />

          <AccountComparison
            language="en"
            rankings={rankings}
            accounts={accounts}
            countryName={page.country_name_en}
            sponsor={null}
          />

          <Note title="International licenses and local authorization">
            This comparison reflects the broker and account information in our database. International licensing and inclusion in the comparison do not establish local authorization to provide forex or CFD services.
          </Note>
        </>
      }
      beforeFaq={
        <CountryTopThree
          language="en"
          rankings={rankings}
          countryName={page.country_name_en}
          sponsor={null}
        />
      }
      footer={
        <CountryRelatedArticles
          countryCode={page.country_code}
          countryName={page.country_name_en}
          language="en"
          fallbackSlugs={[
            "how-to-verify-forex-broker-license",
            "standard-vs-raw-spread",
            "gold-spread-trading-costs",
            "high-leverage-trading-risks",
          ]}
        />
      }
    >

      {/* =====================================================
          BROKER SELECTION
      ===================================================== */}

      <ArticleSection
        id="broker-selection"
        eyebrow="Malaysia-specific broker research"
        title="How to evaluate forex brokers in Malaysia"
      >
        <Paragraph>
          Malaysia presents a distinctive environment
          for researching forex trading services.
          International brokerage brands are accessible
          through websites and trading applications,
          but accessibility alone does not establish
          regulatory permission to offer their services
          to people residing in Malaysia.
        </Paragraph>

        <Paragraph>
          A meaningful broker comparison therefore
          needs to distinguish between the international
          characteristics of a brokerage group and
          the legal status of the particular financial
          service being considered.
        </Paragraph>

        <Paragraph>
          For someone living in Kuala Lumpur, Penang,
          Johor Bahru, Kuching or Kota Kinabalu,
          practical considerations may include
          ringgit conversion costs, local banking
          arrangements, account eligibility,
          trading schedules and Islamic finance
          requirements.
        </Paragraph>

        <Table
          title="Forex broker research criteria for Malaysia"
          headers={[
            "Research area",
            "Information to verify",
          ]}
          rows={[
            [
              "Local authorisation",
              "Current regulatory permissions covering the proposed service",
            ],
            [
              "Contracting entity",
              "The company legally responsible for the account",
            ],
            [
              "Investor eligibility",
              "Whether the financial product can be offered to the customer",
            ],
            [
              "MYR account currency",
              "Whether balances are maintained in ringgit or converted",
            ],
            [
              "Trading costs",
              "Combined spreads, commissions, financing and currency conversion",
            ],
            [
              "Payment arrangements",
              "Verified beneficiary, permitted funding and withdrawal conditions",
            ],
            [
              "Islamic finance",
              "Contract structure and independent Sharia considerations",
            ],
            [
              "Customer protection",
              "Applicable client money and complaint procedures",
            ],
          ]}
        />

        <SubHeading>
          What makes a broker comparison relevant to Malaysia?
        </SubHeading>

        <Paragraph>
          A comparison developed for European or
          Australian customers may assume account
          protections, leverage rules and regulatory
          conditions that do not apply to a Malaysian
          customer.
        </Paragraph>

        <Paragraph>
          The same brokerage group may assign
          residents of different countries to
          separate subsidiaries. Published pricing,
          compensation arrangements and account
          conditions can consequently vary.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          FOREX REGULATION
      ===================================================== */}

      <ArticleSection
        id="forex-regulation"
        eyebrow="Malaysian financial regulation"
        title="Is forex trading legal in Malaysia?"
      >
        <Paragraph>
          Malaysia regulates different forms of
          financial activity through legislation
          covering banking, foreign exchange
          transactions and capital market services.
        </Paragraph>

        <Paragraph>
          Exchanging Malaysian ringgit for a foreign
          currency through an appropriately authorised
          financial institution is different from
          obtaining leveraged exposure through an
          offshore forex trading platform.
        </Paragraph>

        <SubHeading>
          Bank Negara Malaysia (BNM)
        </SubHeading>

        <Paragraph>
          Bank Negara Malaysia is responsible for
          Malaysia's central banking functions and
          foreign exchange policy.
        </Paragraph>

        <Paragraph>
          The Financial Services Act 2013 and the
          Islamic Financial Services Act 2013 form
          part of the legal framework relevant to
          regulated financial institutions and
          foreign currency activities.
        </Paragraph>

        <Paragraph>
          BNM identifies foreign currency trading
          with entities that lack the required
          banking licence or central bank approval
          as an illegal foreign exchange trading
          arrangement.
        </Paragraph>

        <SubHeading>
          Securities Commission Malaysia (SC)
        </SubHeading>

        <Paragraph>
          Securities Commission Malaysia regulates
          capital market activities under the
          Capital Markets and Services Act 2007.
        </Paragraph>

        <Paragraph>
          Companies providing regulated derivatives
          services must hold the relevant Capital
          Markets Services Licence, commonly
          referred to as a CMSL, and comply with
          the requirements applicable to their
          activities.
        </Paragraph>

        <Table
          title="Main financial regulatory authorities in Malaysia"
          headers={[
            "Authority",
            "Relevant responsibilities",
          ]}
          rows={[
            [
              "Bank Negara Malaysia (BNM)",
              "Foreign exchange policy, banking and relevant financial institution supervision",
            ],
            [
              "Securities Commission Malaysia (SC)",
              "Capital market services, securities and permitted derivatives",
            ],
            [
              "Labuan FSA",
              "Licensed financial activities within the Labuan international financial centre",
            ],
          ]}
        />

        <SubHeading>
          Foreign currency investment and ringgit borrowing
        </SubHeading>

        <Paragraph>
          Malaysia's foreign exchange policy contains
          provisions governing residents' investments
          in foreign currency assets.
        </Paragraph>

        <Paragraph>
          The applicable conditions can depend on
          whether a person has domestic ringgit
          borrowing and how an overseas investment
          is funded.
        </Paragraph>

        <Paragraph>
          Permission to acquire foreign currency
          assets under the relevant framework should
          not be interpreted as unrestricted
          permission to use an unauthorised forex
          dealer or offshore derivatives provider.
        </Paragraph>

        <Note
          title="International availability is not local permission"
          tone="amber"
        >
          An accessible website, a Malaysian-language
          registration page or acceptance of a
          Malaysian residential address does not
          demonstrate authorisation to provide
          regulated financial services in Malaysia.
        </Note>
      </ArticleSection>

      {/* =====================================================
          LABUAN REGULATION
      ===================================================== */}

      <ArticleSection
        id="labuan-regulation"
        eyebrow="Labuan international financial centre"
        title="Labuan FSA forex licences and international regulation"
      >
        <Paragraph>
          Labuan is an important international
          financial centre within Malaysia.
          Labuan Financial Services Authority
          supervises financial businesses that
          operate under its licensing framework.
        </Paragraph>

        <Paragraph>
          International forex broker reviews
          sometimes identify a company as
          regulated in Malaysia because an
          associated entity holds a Labuan
          money-broking licence.
        </Paragraph>

        <Paragraph>
          However, the nature and scope of a
          Labuan licence must be examined
          before drawing conclusions about
          services offered to Malaysian residents.
        </Paragraph>

        <SubHeading>
          What is a Labuan money broker?
        </SubHeading>

        <Paragraph>
          Money broking generally involves arranging
          transactions between counterparties in
          monetary or foreign exchange markets.
        </Paragraph>

        <Paragraph>
          Labuan money-broking businesses operate
          within specific rules governing their
          activities, permitted currencies and
          counterparties. The authority's published
          guidance includes restrictions on
          transactions involving Malaysian residents.
        </Paragraph>

        <SubHeading>
          Labuan FSA vs Securities Commission Malaysia
        </SubHeading>

        <Table
          title="Understanding Malaysian and overseas licensing"
          headers={[
            "Regulatory framework",
            "Important distinction",
          ]}
          rows={[
            [
              "Labuan FSA",
              "Authorisation is limited to the relevant Labuan activity and licence conditions",
            ],
            [
              "Securities Commission Malaysia",
              "Capital market permissions apply to specified regulated activities",
            ],
            [
              "Bank Negara Malaysia",
              "Foreign exchange and banking rules apply within its mandate",
            ],
            [
              "Singapore MAS",
              "Singapore regulatory authorisation does not establish Malaysian approval",
            ],
            [
              "UK FCA or Australian ASIC",
              "Permissions and protections attach to the relevant licensed entity",
            ],
          ]}
        />

        <Paragraph>
          The presence of a Labuan office should
          not be treated as proof that a group
          may provide unrestricted leveraged
          retail forex services throughout Malaysia.
        </Paragraph>

        <Paragraph>
          Regulatory information should always
          identify the full registered company
          name, authorised business activity and
          entity responsible for the customer.
        </Paragraph>

        <Paragraph>
          Our guide to{" "}
          <InternalLink href="/en/articles/how-to-verify-forex-broker-license">
            verifying forex broker licences
          </InternalLink>{" "}
          explains how to distinguish a trading
          brand from its regulated legal entities.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          CFD RESTRICTIONS
      ===================================================== */}

      <ArticleSection
        id="cfd-restrictions"
        eyebrow="Capital market eligibility"
        title="CFD trading restrictions and sophisticated investors in Malaysia"
      >
        <Paragraph>
          Malaysia has a specific regulatory
          framework for contracts for difference.
          The framework should not be confused
          with the broader forex and CFD offerings
          frequently advertised by international
          brokerage groups.
        </Paragraph>

        <Paragraph>
          Under the current Securities Commission
          Malaysia framework, locally regulated
          CFDs are restricted to sophisticated
          investors meeting applicable eligibility
          requirements.
        </Paragraph>

        <SubHeading>
          What is a sophisticated investor?
        </SubHeading>

        <Paragraph>
          Sophisticated investor classification
          is a regulatory category rather than
          a general description of trading
          experience.
        </Paragraph>

        <Paragraph>
          Eligibility is determined according
          to the Securities Commission's relevant
          criteria, which may include defined
          financial, professional or knowledge
          and experience requirements.
        </Paragraph>

        <Paragraph>
          Years of experience using a demo
          account or trading software do not
          automatically establish that a person
          satisfies these regulatory conditions.
        </Paragraph>

        <SubHeading>
          Which underlying instruments are permitted?
        </SubHeading>

        <Table
          title="Malaysia's regulated CFD product framework"
          headers={[
            "Underlying instrument",
            "Regulatory consideration",
          ]}
          rows={[
            [
              "Listed shares",
              "May qualify when the relevant criteria are satisfied",
            ],
            [
              "Listed ETFs and REITs",
              "Subject to applicable eligibility requirements",
            ],
            [
              "Listed commodity derivatives",
              "Must meet the prescribed exchange and product requirements",
            ],
            [
              "Eligible indices",
              "Subject to the applicable underlying instrument criteria",
            ],
            [
              "Ordinary retail forex pairs",
              "Not listed among the permitted underlying categories in the SC CFD framework",
            ],
          ]}
        />

        <Note title="A permitted derivative is not unrestricted retail forex">
          Holding a derivatives licence or satisfying
          an investor eligibility category does
          not establish that every financial
          instrument offered by a brokerage group
          is permitted under Malaysian rules.
        </Note>
      </ArticleSection>

      {/* =====================================================
          MYR ACCOUNTS
      ===================================================== */}

      <ArticleSection
        id="myr-accounts"
        eyebrow="Malaysian ringgit accounts"
        title="Forex accounts denominated in MYR"
      >
        <Paragraph>
          Malaysian ringgit, identified by the
          currency code MYR and commonly represented
          by RM, is the domestic currency relevant
          to local income, expenses and bank accounts.
        </Paragraph>

        <Paragraph>
          International trading accounts may instead
          use USD, EUR, SGD or another supported
          base currency.
        </Paragraph>

        <Paragraph>
          The advertised ability to make a payment
          in ringgit does not establish that an
          account is actually denominated in MYR.
        </Paragraph>

        <Table
          title="MYR funding and account currency differences"
          headers={[
            "Account arrangement",
            "Financial implications",
          ]}
          rows={[
            [
              "MYR-denominated account",
              "Account balances and relevant calculations are expressed in ringgit",
            ],
            [
              "USD account",
              "The ringgit value of account balances changes with USD/MYR",
            ],
            [
              "MYR payment into a USD account",
              "Funds are converted using an applicable exchange rate",
            ],
            [
              "SGD-denominated account",
              "Exposure to SGD/MYR conversion may arise",
            ],
            [
              "Foreign currency withdrawal",
              "Conversion may take place at the payment provider or receiving bank",
            ],
          ]}
        />

        <SubHeading>
          How exchange rates affect account balances
        </SubHeading>

        <Paragraph>
          A US dollar account has two separate
          financial considerations for a Malaysian
          resident: the amount recorded in USD
          and its corresponding value in MYR.
        </Paragraph>

        <Paragraph>
          For example, a hypothetical balance
          of $1,000 has a ringgit value that
          changes as USD/MYR fluctuates.
        </Paragraph>

        <Table
          title="Illustrative MYR value of a USD balance"
          headers={[
            "Hypothetical exchange rate",
            "Value of USD 1,000",
          ]}
          rows={[
            ["RM 4.00 per USD", "RM 4,000.00"],
            ["RM 4.20 per USD", "RM 4,200.00"],
            ["RM 4.40 per USD", "RM 4,400.00"],
          ]}
        />

        <Paragraph>
          These differences can occur even without
          a change in the account's USD balance.
          They illustrate currency exposure rather
          than profit or loss generated by trading.
        </Paragraph>

        <SubHeading>
          Hidden costs in currency conversion
        </SubHeading>

        <Paragraph>
          A payment described as commission-free
          may still involve a conversion spread.
        </Paragraph>

        <Table
          title="Hypothetical conversion cost for USD 500"
          headers={[
            "Conversion arrangement",
            "Equivalent MYR amount",
          ]}
          rows={[
            [
              "Reference rate of RM 4.20",
              "RM 2,100.00",
            ],
            [
              "Conversion rate of RM 4.25",
              "RM 2,125.00",
            ],
            [
              "Difference",
              "RM 25.00",
            ],
          ]}
        />

        <Paragraph>
          In this illustration, the conversion
          difference is approximately 1.19%
          of the reference amount.
        </Paragraph>

        <Note title="Illustrative exchange rates">
          The exchange rates used in these examples
          are hypothetical. They are not current
          exchange rates or quotes from financial
          institutions.
        </Note>
      </ArticleSection>

      {/* =====================================================
          PAYMENT METHODS
      ===================================================== */}

      <ArticleSection
        id="payment-methods"
        eyebrow="Malaysia payment infrastructure"
        title="FPX, DuitNow and Malaysian bank transfers"
      >
        <Paragraph>
          Malaysia has an established domestic
          electronic payment infrastructure,
          including internet banking, instant
          transfers and participating payment
          applications.
        </Paragraph>

        <Paragraph>
          For financial services research, it is
          important to understand the difference
          between a payment network's availability
          and the regulatory status of the
          organisation receiving money.
        </Paragraph>

        <SubHeading>
          What is FPX?
        </SubHeading>

        <Paragraph>
          FPX, or Financial Process Exchange,
          is an online payment service operated
          by Payments Network Malaysia, known
          as PayNet.
        </Paragraph>

        <Paragraph>
          The service supports payments through
          participating Malaysian internet banking
          accounts. Access to FPX does not imply
          that every merchant using a related
          payment arrangement is licensed to
          provide financial services.
        </Paragraph>

        <SubHeading>
          What is DuitNow?
        </SubHeading>

        <Paragraph>
          DuitNow is part of Malaysia's domestic
          payment ecosystem and supports transfer
          arrangements through participating banks
          and payment providers.
        </Paragraph>

        <Paragraph>
          An instant payment confirmation indicates
          that a transfer has been processed.
          It does not establish the legitimacy,
          licensing status or investment suitability
          of the recipient.
        </Paragraph>

        <Table
          title="Payment channels commonly used in Malaysia"
          headers={[
            "Bank or payment service",
            "Relevant verification",
          ]}
          rows={[
            [
              "Maybank",
              "Verify permitted transaction purpose and beneficiary identity",
            ],
            [
              "CIMB Bank",
              "Confirm applicable banking requirements",
            ],
            [
              "Public Bank",
              "Review payment recipient and transaction conditions",
            ],
            [
              "RHB Bank",
              "Check the authorised payment arrangement",
            ],
            [
              "Bank Islam",
              "Review applicable transaction and account requirements",
            ],
            [
              "Hong Leong Bank",
              "Confirm the recipient's legal identity",
            ],
            [
              "FPX",
              "Verify the merchant and underlying financial service",
            ],
            [
              "DuitNow",
              "Confirm the payment recipient and lawful transaction purpose",
            ],
            [
              "International bank transfer",
              "Check regulatory requirements, fees and currency conversion",
            ],
          ]}
        />

        <SubHeading>
          Payment security and withdrawal conditions
        </SubHeading>

        <Paragraph>
          Financial transactions should be evaluated
          according to the identity of the recipient,
          the permitted purpose of the payment
          and the protections available to the
          account holder.
        </Paragraph>

        <Paragraph>
          Customers dealing with authorised providers
          should also understand how withdrawals
          are processed, the ownership requirements
          for receiving accounts and available
          complaint procedures.
        </Paragraph>

        <Note
          title="Avoid private-account investment transfers"
          tone="amber"
        >
          Requests to transfer investment funds
          to an individual's personal account
          or an unidentified intermediary are
          important warning signs. A local bank
          account does not make an investment
          service legitimate.
        </Note>
      </ArticleSection>

      {/* =====================================================
          MINIMUM DEPOSIT
      ===================================================== */}

      <ArticleSection
        id="minimum-deposit"
        eyebrow="Understanding trading capital"
        title="Forex minimum deposits in Malaysian ringgit"
      >
        <Paragraph>
          International forex account advertisements
          often express minimum balances in US dollars.
          Malaysian researchers may find ringgit
          equivalents helpful when interpreting
          these figures.
        </Paragraph>

        <Table
          title="Illustrative USD to MYR conversions"
          headers={[
            "USD amount",
            "Approximate MYR equivalent",
          ]}
          rows={[
            [
              "$5",
              formatMYR(5 * ILLUSTRATIVE_MYR_RATE),
            ],
            [
              "$10",
              formatMYR(10 * ILLUSTRATIVE_MYR_RATE),
            ],
            [
              "$50",
              formatMYR(50 * ILLUSTRATIVE_MYR_RATE),
            ],
            [
              "$100",
              formatMYR(100 * ILLUSTRATIVE_MYR_RATE),
            ],
            [
              "$200",
              formatMYR(200 * ILLUSTRATIVE_MYR_RATE),
            ],
            [
              "$500",
              formatMYR(500 * ILLUSTRATIVE_MYR_RATE),
            ],
            [
              "$1,000",
              formatMYR(1000 * ILLUSTRATIVE_MYR_RATE),
            ],
          ]}
        />

        <Paragraph>
          The table uses a hypothetical conversion
          rate of RM 4.20 per US dollar. These
          figures are not broker offers or
          recommended levels of trading capital.
        </Paragraph>

        <SubHeading>
          Minimum deposit vs minimum financial exposure
        </SubHeading>

        <Paragraph>
          The minimum balance advertised for opening
          a leveraged trading account is different
          from the financial exposure created by
          a trading position.
        </Paragraph>

        <Paragraph>
          Even a small position can produce
          substantial losses relative to a
          limited account balance, depending
          on contract size, leverage and
          price movements.
        </Paragraph>

        <Paragraph>
          Educational resources such as our{" "}
          <InternalLink href="/en/tools/margin-calculator">
            margin calculator
          </InternalLink>{" "}
          and{" "}
          <InternalLink href="/en/tools/lot-size-calculator">
            position size calculator
          </InternalLink>{" "}
          illustrate these relationships without
          requiring a live financial transaction.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          TRADING COSTS
      ===================================================== */}

      <ArticleSection
        id="trading-costs"
        eyebrow="Forex account pricing"
        title="Forex trading fees and spread comparison in Malaysia"
      >
        <Paragraph>
          Advertised forex trading costs can
          be difficult to compare when brokers
          use different pricing models, base
          currencies and commission structures.
        </Paragraph>

        <Paragraph>
          For Malaysian residents, the total
          financial cost may also involve a
          conversion between the trading account
          currency and Malaysian ringgit.
        </Paragraph>

        <SubHeading>
          Standard vs commission-based accounts
        </SubHeading>

        <Table
          title="International forex account pricing structures"
          headers={[
            "Pricing feature",
            "Standard",
            "Raw Spread",
          ]}
          rows={[
            [
              "Bid-ask spread",
              "May include the provider's pricing markup",
              "May contain a smaller markup",
            ],
            [
              "Separate commission",
              "Often absent or included in pricing",
              "Commonly charged separately",
            ],
            [
              "Financing charges",
              "Depends on instrument and account terms",
              "Depends on instrument and account terms",
            ],
            [
              "Currency conversion",
              "May apply",
              "May apply",
            ],
          ]}
        />

        <SubHeading>
          Illustrative transaction cost comparison
        </SubHeading>

        <Paragraph>
          Consider two hypothetical pricing
          structures assuming an equivalent
          EUR/USD position with a pip value
          of $10.
        </Paragraph>

        <Table
          title="Example of spread and commission costs"
          headers={[
            "Cost component",
            "Account A",
            "Account B",
          ]}
          rows={[
            [
              "Spread",
              "1.1 pips",
              "0.2 pips",
            ],
            [
              "Spread cost",
              "$11.00",
              "$2.00",
            ],
            [
              "Round-turn commission",
              "$0.00",
              "$7.00",
            ],
            [
              "Combined illustrative cost",
              formatUSD(11),
              formatUSD(9),
            ],
            [
              "Equivalent in MYR",
              formatMYR(11 * ILLUSTRATIVE_MYR_RATE),
              formatMYR(9 * ILLUSTRATIVE_MYR_RATE),
            ],
          ]}
        />

        <Paragraph>
          This hypothetical comparison excludes
          financing, slippage, additional account
          charges and currency conversion
          costs. It does not represent a
          comparison of authorised services
          available in Malaysia.
        </Paragraph>

        <SubHeading>
          Other costs that affect a trading account
        </SubHeading>

        <ArticleList
          items={[
            "Currency conversion between MYR and the account base currency.",
            "Commissions calculated per side or per completed transaction.",
            "Overnight financing and rollover charges.",
            "Administrative fees associated with swap-free arrangements.",
            "Inactivity charges where applicable.",
            "Payment provider and intermediary bank charges.",
            "Execution differences during volatile market conditions.",
          ]}
        />

        <Paragraph>
          Further explanations are available in
          our educational guides to{" "}
          <InternalLink href="/en/articles/standard-vs-raw-spread">
            standard and raw spread accounts
          </InternalLink>{" "}
          and{" "}
          <InternalLink href="/en/articles/fixed-vs-variable-spread">
            fixed versus variable forex spreads
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          ISLAMIC ACCOUNTS
      ===================================================== */}

      <ArticleSection
        id="islamic-accounts"
        eyebrow="Islamic finance in Malaysia"
        title="Is forex trading halal in Malaysia?"
      >
        <Paragraph>
          Religious considerations are an important
          part of financial research for many
          Malaysian consumers. The description
          of an account as Islamic or swap-free
          should not be considered sufficient
          to establish compliance with Islamic
          financial principles.
        </Paragraph>

        <SubHeading>
          Malaysia's national fatwa on individual spot forex
        </SubHeading>

        <Paragraph>
          In February 2012, Malaysia's national
          fatwa deliberations examined the form
          of individual spot forex trading
          conducted through electronic platforms.
        </Paragraph>

        <Paragraph>
          The deliberations concluded that the
          trading model under consideration
          was prohibited. Concerns included
          interest-based rollover arrangements,
          lending conditions associated with
          leverage, unclear possession and
          excessive speculation.
        </Paragraph>

        <Paragraph>
          This position should be distinguished
          from ordinary currency exchange
          conducted through licensed financial
          institutions or authorised money
          changers under applicable conditions.
        </Paragraph>

        <SubHeading>
          Swap-free forex accounts and Sharia compliance
        </SubHeading>

        <Paragraph>
          Some international brokerage groups
          describe particular account arrangements
          as Islamic. These arrangements may
          remove specified overnight swap
          charges, subject to conditions and
          product restrictions.
        </Paragraph>

        <Paragraph>
          However, the removal of conventional
          swap charges does not address every
          issue relating to the proposed
          financial transaction.
        </Paragraph>

        <Table
          title="Islamic account terminology and limitations"
          headers={[
            "Account feature",
            "Consideration",
          ]}
          rows={[
            [
              "Swap-free status",
              "Does not independently certify the complete financial product",
            ],
            [
              "Administration fee",
              "Its nature and relationship to financing require examination",
            ],
            [
              "Leverage",
              "The underlying contractual structure remains relevant",
            ],
            [
              "Settlement",
              "Possession and delivery requirements may apply",
            ],
            [
              "CFD exposure",
              "Derivative exposure differs from ownership of the underlying asset",
            ],
          ]}
        />

        <SubHeading>
          Islamic banking and electronic forex platforms
        </SubHeading>

        <Paragraph>
          Malaysia has an established Islamic
          banking and capital market sector.
          Products offered through authorised
          Islamic institutions should not be
          treated as automatically equivalent
          to international leveraged trading
          accounts using the Islamic label.
        </Paragraph>

        <Note title="Islamic account marketing is not a Sharia ruling">
          Religious compliance should be assessed
          according to the full financial
          arrangement and qualified Malaysian
          religious guidance, separately from
          general broker marketing.
        </Note>
      </ArticleSection>

      {/* =====================================================
          PLATFORMS
      ===================================================== */}

      <ArticleSection
        id="trading-platforms"
        eyebrow="Trading technology"
        title="Forex trading platforms and mobile apps in Malaysia"
      >
        <Paragraph>
          MetaTrader and other international
          trading applications are widely
          discussed in online forex education.
          However, the technology used to
          display charts or transmit orders
          is separate from the regulatory
          status of the service provider.
        </Paragraph>

        <Table
          title="Common forex trading software"
          headers={[
            "Platform",
            "General functionality",
          ]}
          rows={[
            [
              "MetaTrader 4",
              "Price charts, technical indicators and forex order management",
            ],
            [
              "MetaTrader 5",
              "Multi-asset charting, analysis and order functionality",
            ],
            [
              "cTrader",
              "Charting, order management and execution-related information",
            ],
            [
              "TradingView",
              "Market analysis, charting and supported integrations",
            ],
            [
              "Proprietary trading apps",
              "Features developed for individual financial service providers",
            ],
          ]}
        />

        <SubHeading>
          Platform language and local customer support
        </SubHeading>

        <Paragraph>
          English and Bahasa Malaysia are important
          languages to consider when researching
          financial software and customer
          documentation.
        </Paragraph>

        <Paragraph>
          Support for Bahasa Malaysia can improve
          accessibility, but it does not establish
          that the company behind an application
          is licensed to operate within Malaysia.
        </Paragraph>

        <SubHeading>
          Demo accounts and trading education
        </SubHeading>

        <Paragraph>
          Simulated trading environments can
          demonstrate how charts, order types
          and hypothetical price movements work
          without placing a financial position
          in the underlying market.
        </Paragraph>

        <Paragraph>
          Results in a simulated account may
          differ from actual trading results
          because of execution conditions,
          liquidity, transaction costs and the
          psychological effects of financial risk.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <InternalLink href="/en/learn-trading">
            trading education section
          </InternalLink>{" "}
          covers market terminology, chart analysis,
          position sizing and other foundational
          trading concepts.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          FINANCIAL MARKETS
      ===================================================== */}

      <ArticleSection
        id="financial-markets"
        eyebrow="Currencies, gold and international markets"
        title="Forex and gold trading markets relevant to Malaysia"
      >
        <Paragraph>
          Malaysian market participants frequently
          encounter international currency pairs,
          gold prices, equity index quotations
          and commodity markets when researching
          global financial conditions.
        </Paragraph>

        <Paragraph>
          Following an instrument's market price
          is different from participating in a
          regulated transaction involving that
          instrument.
        </Paragraph>

        <Table
          title="Common internationally quoted financial instruments"
          headers={[
            "Market",
            "Examples",
            "Key distinction",
          ]}
          rows={[
            [
              "Foreign exchange",
              "EUR/USD, USD/JPY, GBP/USD",
              "Currency exchange differs from leveraged derivatives",
            ],
            [
              "Gold",
              "XAU/USD",
              "Price exposure does not establish physical ownership",
            ],
            [
              "Silver",
              "XAG/USD",
              "Contract terms determine financial exposure",
            ],
            [
              "US equity indices",
              "US30, US100, US500",
              "Index derivatives differ from direct share investment",
            ],
            [
              "Energy markets",
              "WTI and Brent",
              "Pricing depends on the relevant underlying contract",
            ],
            [
              "Malaysian derivatives",
              "FCPO and other exchange-listed contracts",
              "Access depends on the relevant local framework",
            ],
          ]}
        />

        <SubHeading>
          USD/MYR and movements in the Malaysian ringgit
        </SubHeading>

        <Paragraph>
          The USD/MYR exchange rate is relevant
          to Malaysia's international trade,
          imported goods and the local value of
          foreign currency assets.
        </Paragraph>

        <Paragraph>
          A change in the value of the ringgit
          can affect the converted value of
          foreign-denominated investment balances.
        </Paragraph>

        <Paragraph>
          USD/MYR should not be assumed to be
          freely available as a leveraged retail
          forex instrument. Currency policy,
          permitted counterparties and product
          structure determine the applicable
          rules.
        </Paragraph>

        <SubHeading>
          Gold trading and gold investment
        </SubHeading>

        <Paragraph>
          Physical gold ownership, authorised
          gold investment arrangements and
          gold derivatives have different
          financial and legal characteristics.
        </Paragraph>

        <Paragraph>
          An internationally quoted XAU/USD
          contract may track gold prices without
          providing ownership or delivery of
          physical gold.
        </Paragraph>

        <Paragraph>
          The contract size can differ between
          product providers, affecting the
          financial result of a one-dollar
          movement in gold prices.
        </Paragraph>

        <Paragraph>
          Our educational explanation of{" "}
          <InternalLink href="/en/articles/gold-spread-trading-costs">
            gold spreads and trading costs
          </InternalLink>{" "}
          discusses how these contract
          characteristics affect price exposure.
        </Paragraph>

        <SubHeading>
          Malaysia's commodity derivatives market
        </SubHeading>

        <Paragraph>
          Malaysia is also associated with
          established exchange-traded commodity
          derivatives, including crude palm oil
          futures, commonly identified as FCPO.
        </Paragraph>

        <Paragraph>
          Exchange-listed commodity futures
          have their own contract specifications,
          expiry dates, margin arrangements and
          regulatory requirements.
        </Paragraph>

        <Paragraph>
          They should not be confused with
          privately issued perpetual CFDs or
          leveraged foreign exchange contracts.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          FOREX MARKET HOURS
      ===================================================== */}

      <ArticleSection
        id="market-hours"
        eyebrow="Malaysia Time — MYT"
        title="Forex trading hours in Malaysia"
      >
        <Paragraph>
          Malaysia uses Malaysia Time, commonly
          abbreviated as MYT, which is eight
          hours ahead of Coordinated Universal
          Time throughout the year.
        </Paragraph>

        <Paragraph>
          Unlike several other international
          financial centres, Malaysia does
          not make seasonal daylight saving
          adjustments.
        </Paragraph>

        <Paragraph>
          Changes to clocks in Europe and
          North America therefore alter the
          local opening times of those markets
          for Malaysian observers.
        </Paragraph>

        <Table
          title="International forex sessions in Malaysian time"
          headers={[
            "Forex session",
            "Standard time",
            "Daylight saving time",
          ]}
          rows={[
            [
              "Tokyo",
              "08:00–17:00",
              "08:00–17:00",
            ],
            [
              "London",
              "16:00–01:00",
              "15:00–00:00",
            ],
            [
              "New York",
              "21:00–06:00",
              "20:00–05:00",
            ],
            [
              "London–New York overlap",
              "21:00–01:00",
              "20:00–00:00",
            ],
          ]}
        />

        <SubHeading>
          Asian market activity
        </SubHeading>

        <Paragraph>
          The Tokyo session occurs primarily
          during normal daytime hours in
          Malaysia. Financial news from Japan,
          China, Singapore and surrounding
          economies may influence regional
          currency and commodity markets.
        </Paragraph>

        <SubHeading>
          London and New York session overlap
        </SubHeading>

        <Paragraph>
          The London session begins during the
          Malaysian afternoon, while New York
          activity generally takes place during
          the evening and overnight.
        </Paragraph>

        <Paragraph>
          The overlapping period can involve
          increased market activity in major
          currency pairs. Greater activity
          should not be interpreted as a
          guarantee of favourable pricing,
          direction or execution.
        </Paragraph>

        <SubHeading>
          US stock market opening time in Malaysia
        </SubHeading>

        <Table
          title="Regular US equity sessions in Malaysia Time"
          headers={[
            "Session",
            "US standard time",
            "US daylight saving time",
          ]}
          rows={[
            [
              "Regular market open",
              "22:30",
              "21:30",
            ],
            [
              "Regular market close",
              "05:00",
              "04:00",
            ],
          ]}
        />

        <SubHeading>
          Monday market opening in Malaysia
        </SubHeading>

        <Table
          title="Indicative international forex week"
          headers={[
            "Event",
            "US standard time",
            "US daylight saving time",
          ]}
          rows={[
            [
              "Weekly market opening",
              "Monday 06:00",
              "Monday 05:00",
            ],
            [
              "Weekly market closing",
              "Saturday 06:00",
              "Saturday 05:00",
            ],
          ]}
        />

        <Note title="Individual instrument hours may differ">
          These schedules are indicative international
          market conventions. Holidays, broker server
          times and different daylight saving transition
          dates may affect the actual schedules of
          individual financial instruments.
        </Note>

        <Paragraph>
          Follow international session schedules
          through our{" "}
          <InternalLink href="/en/tools/market-hours">
            forex market hours tool
          </InternalLink>{" "}
          and learn about the characteristics
          of the{" "}
          <InternalLink href="/en/articles/new-york-forex-session">
            New York forex session
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          ACCOUNT ELIGIBILITY
      ===================================================== */}

      <ArticleSection
        id="account-eligibility"
        eyebrow="Residency and financial documentation"
        title="Forex account eligibility for Malaysian residents"
      >
        <Paragraph>
          Eligibility to use a financial service
          depends on the applicable regulatory
          framework, customer residence,
          nationality and the financial products
          concerned.
        </Paragraph>

        <Paragraph>
          Identification verification should
          not be confused with regulatory
          eligibility. A successfully verified
          identity does not independently
          establish permission to participate
          in a particular financial activity.
        </Paragraph>

        <Table
          title="Common financial customer verification records"
          headers={[
            "Document",
            "General purpose",
          ]}
          rows={[
            [
              "MyKad",
              "Identification of eligible Malaysian citizens",
            ],
            [
              "Passport",
              "Identification of foreign nationals and other customers",
            ],
            [
              "Proof of residence",
              "Establishes the customer's actual residential address",
            ],
            [
              "Residence or employment documentation",
              "May help establish the status of foreign residents",
            ],
            [
              "Tax identification",
              "Relevant tax residency and reporting information",
            ],
            [
              "Source of funds",
              "Financial due diligence and compliance",
            ],
            [
              "Investor eligibility documentation",
              "Assessment of applicable regulated product requirements",
            ],
          ]}
        />

        <SubHeading>
          Foreign nationals living in Malaysia
        </SubHeading>

        <Paragraph>
          A foreign passport does not necessarily
          determine the customer's regulatory
          residency for financial services.
        </Paragraph>

        <Paragraph>
          The person's actual residence, applicable
          legal status and relevant product
          requirements must be assessed.
          Customers should provide accurate
          identity and residency information.
        </Paragraph>

        <Note title="Account verification does not remove local restrictions">
          Registration through an overseas company,
          foreign-language website or international
          mobile application does not change the
          legal requirements applicable to the
          customer's actual circumstances.
        </Note>
      </ArticleSection>

      {/* =====================================================
          TAXATION
      ===================================================== */}

      <ArticleSection
        id="forex-tax"
        eyebrow="Malaysian tax considerations"
        title="Are forex trading profits taxable in Malaysia?"
      >
        <Paragraph>
          Malaysian income tax treatment depends
          on the taxpayer's residence, the source
          of the relevant income and the legal
          classification of the activity.
        </Paragraph>

        <Paragraph>
          It is not appropriate to assume that
          every forex-related gain is tax-free,
          or that all trading profits are subject
          to the same tax treatment.
        </Paragraph>

        <SubHeading>
          Investment income and business income
        </SubHeading>

        <Paragraph>
          Income classification may depend on
          whether the relevant activities are
          treated as investment-related
          transactions or business activities
          under Malaysian tax rules.
        </Paragraph>

        <Paragraph>
          The existence of an overseas account,
          the currency used or the location of
          the payment processor does not
          independently determine the source
          of income for tax purposes.
        </Paragraph>

        <SubHeading>
          Foreign-source income
        </SubHeading>

        <Paragraph>
          Malaysia has provisions concerning
          foreign-source income and applicable
          exemptions for individuals.
        </Paragraph>

        <Paragraph>
          The application of these provisions
          depends on the circumstances and
          relevant conditions. They should
          not be assumed to establish a
          blanket exemption for speculative
          trading income generated by a
          person operating from Malaysia.
        </Paragraph>

        <Table
          title="Records relevant to Malaysian financial reporting"
          headers={[
            "Financial record",
            "Purpose",
          ]}
          rows={[
            [
              "Account statements",
              "Document transactions and financial balances",
            ],
            [
              "Transaction history",
              "Support analysis of the activity and results",
            ],
            [
              "Payment receipts",
              "Record capital transfers and withdrawals",
            ],
            [
              "MYR conversion information",
              "Support currency-based financial calculations",
            ],
            [
              "Commissions and charges",
              "Document expenses associated with the activity",
            ],
            [
              "Foreign tax records",
              "Support assessment of applicable tax treatment",
            ],
          ]}
        />

        <Note title="Individual Malaysian tax obligations vary">
          Consult the Inland Revenue Board of
          Malaysia, also known as HASiL or LHDN,
          or a qualified Malaysian tax professional
          for an assessment of the relevant
          income and circumstances.
        </Note>
      </ArticleSection>

      {/* =====================================================
          BROKER SAFETY
      ===================================================== */}

      <ArticleSection
        id="broker-safety"
        eyebrow="Financial consumer protection"
        title="How to verify forex brokers and avoid scams in Malaysia"
      >
        <Paragraph>
          Online financial fraud can involve
          unauthorised brokerage services,
          imitation trading platforms and
          individuals impersonating established
          international financial companies.
        </Paragraph>

        <Paragraph>
          Fraudulent operators may also misuse
          the names of Malaysian authorities,
          present copied licence documents or
          advertise guaranteed investment returns
          through social media and messaging
          applications.
        </Paragraph>

        <SubHeading>
          How to investigate regulatory status
        </SubHeading>

        <ArticleList
          items={[
            "Identify the exact registered legal entity.",
            "Determine which Malaysian authority regulates the proposed activity.",
            "Verify the current licence and permitted activities.",
            "Compare the registered entity with the financial service agreement.",
            "Investigate whether the website belongs to that entity.",
            "Check current regulatory warnings and investor alert information.",
            "Confirm the applicable customer protection and complaint procedures.",
          ]}
        />

        <SubHeading>
          SC Investment Checker and investor alert lists
        </SubHeading>

        <Paragraph>
          Securities Commission Malaysia provides
          an investment verification service
          that allows members of the public
          to investigate whether an entity
          or individual is authorised to
          offer, promote or sell capital market
          products and services.
        </Paragraph>

        <Paragraph>
          Regulatory alert lists are also useful
          when researching unauthorised activities.
          However, these lists are not necessarily
          exhaustive.
        </Paragraph>

        <Paragraph>
          A company that does not currently
          appear on an alert list should not
          automatically be considered authorised.
        </Paragraph>

        <Table
          title="Warning signs of unauthorised financial services"
          headers={[
            "Warning sign",
            "Reason for concern",
          ]}
          rows={[
            [
              "Guaranteed investment returns",
              "Speculative market outcomes cannot be guaranteed",
            ],
            [
              "Claims of BNM approval without evidence",
              "Regulatory identities may be misrepresented",
            ],
            [
              "Copied Labuan or SC licences",
              "Documents may belong to different entities",
            ],
            [
              "Personal bank account transfers",
              "The recipient may not be authorised to collect funds",
            ],
            [
              "Advance fees to release withdrawals",
              "Potential demands for additional money from victims",
            ],
            [
              "OTP or banking password requests",
              "Risk of unauthorised account access",
            ],
            [
              "WhatsApp or Telegram investment groups",
              "Possible impersonation or unlicensed financial promotion",
            ],
          ]}
        />

        <Paragraph>
          Read our educational guide to{" "}
          <InternalLink href="/en/articles/how-to-detect-scam-brokers">
            identifying forex broker scams
          </InternalLink>{" "}
          for further information about fraudulent
          financial schemes.
        </Paragraph>

        <SubHeading>
          Client protection and overseas licences
        </SubHeading>

        <Paragraph>
          Segregated client accounts, compensation
          schemes and negative balance protection
          are different forms of financial
          protection.
        </Paragraph>

        <Paragraph>
          Their availability depends on the
          particular licensed entity and the
          rules governing the account. A brokerage
          group holding an international licence
          does not establish that identical
          protections apply to every customer.
        </Paragraph>

        <SubHeading>
          Understanding leveraged financial risk
        </SubHeading>

        <Paragraph>
          Leverage can create exposure that is
          significantly greater than the amount
          committed as margin.
        </Paragraph>

        <Paragraph>
          Consequently, adverse market movements
          may generate substantial losses
          relative to an account balance,
          even when the initial margin
          requirement appears small.
        </Paragraph>

        <Paragraph>
          Our guide to{" "}
          <InternalLink href="/en/articles/high-leverage-trading-risks">
            high-leverage trading risks
          </InternalLink>{" "}
          explains the financial mechanics
          behind leveraged positions.
        </Paragraph>

        <SubHeading>
          Trading education and financial calculators
        </SubHeading>

        <Paragraph>
          Educational calculators can illustrate
          position size, margin, hypothetical
          transaction results and risk exposure
          without requiring the opening of
          a financial account.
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
                key="lot"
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
                Profit and loss calculator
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
                title: "Lot size calculator",
                href: "/en/tools/lot-size-calculator",
                icon: "layers",
              },
              {
                title: "Risk calculator",
                href: "/en/tools/risk-calculator",
                icon: "shield",
              },
              {
                title: "Profit calculator",
                href: "/en/tools/profit-calculator",
                icon: "calculator",
              },
            ]}
          />
        </div>

      </ArticleSection>

    </CountryLayout>
  );
}