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
   IRAQ — ENGLISH COUNTRY PAGE V2
========================================================= */

export const IRAQ_EN_TITLE =
  "Best Forex Brokers in Iraq 2027";

export const IRAQ_EN_DESCRIPTION =
  "Compare forex brokers for Iraqi residents in 2027, including regulation, trading fees, Islamic accounts, platforms, minimum deposits and IQD payment options.";

export const IRAQ_EN_UPDATED = "2026-12-26";

const USD_IQD_RATE = 1520;

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const CONTENTS = [
  { id: "top-brokers", label: "Best forex brokers in Iraq" },
  { id: "compare-accounts", label: "Compare trading accounts" },
  { id: "iraq-broker-eligibility", label: "Forex brokers accepting Iraqi residents" },
  { id: "forex-regulation", label: "Is forex trading legal in Iraq?" },
  { id: "local-vs-international", label: "Local versus international brokerage" },
  { id: "choosing-broker", label: "How to compare Iraq forex brokers" },
  { id: "iqd-account-currency", label: "IQD and USD trading accounts" },
  { id: "funding-withdrawals", label: "Deposits and withdrawals in Iraq" },
  { id: "local-payment-services", label: "ZainCash, Qi Card and local payments" },
  { id: "minimum-deposit", label: "Minimum deposits in Iraqi dinars" },
  { id: "trading-costs", label: "Forex spreads and total trading costs" },
  { id: "platforms", label: "Forex trading platforms and apps" },
  { id: "islamic-accounts", label: "Islamic and swap-free accounts" },
  { id: "gold-oil-markets", label: "Gold and oil trading in Iraq" },
  { id: "market-hours", label: "Forex market hours in Baghdad" },
  { id: "taxation", label: "Forex trading taxation in Iraq" },
  { id: "safety", label: "Broker safety and investor protection" },
  { id: "faq", label: "Frequently asked questions" },
  { id: "official-sources", label: "Official sources" },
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

function formatIQD(value: number) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(value);
}

function usdToIQD(value: number) {
  return value * USD_IQD_RATE;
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
    name: "Iraq Securities Commission (ISC)",
    url: "https://isc.gov.iq/",
    description:
      "Official regulatory announcements, financial brokerage licensing requirements, securities market regulations and investor protection notices in Iraq.",
  },
  {
    name: "Central Bank of Iraq (CBI)",
    url: "https://cbi.iq/",
    description:
      "Official information on Iraqi banking regulation, foreign exchange rates, payment service providers and domestic financial institutions.",
  },
];

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQS = [
  {
    question:
      "What are the best forex brokers in Iraq in 2027?",
    answer:
      "A meaningful comparison should consider the contracting legal entity, applicable regulatory permissions, residency eligibility, total trading costs and payment arrangements. Our broker comparison provides account and company information for research purposes. Inclusion does not establish Iraqi authorisation or confirmed eligibility for every resident.",
  },
  {
    question:
      "Is forex trading legal in Iraq?",
    answer:
      "Iraq introduced a regulatory framework covering the licensing of CFD and leveraged trading activities in 2026. However, on 29 October 2026, the Iraq Securities Commission confirmed that it had not issued licences for forex trading activities in Iraq and warned against dealing with entities promoting those activities. The framework and actual licensing status must be distinguished.",
  },
  {
    question:
      "Are there locally regulated forex brokers in Iraq?",
    answer:
      "According to the Iraq Securities Commission's announcement of 29 October 2026, it had not granted licences to conduct forex trading activities in Iraq. A local office, securities brokerage licence or international regulatory licence does not independently establish Iraqi forex authorisation.",
  },
  {
    question:
      "Do international forex brokers accept Iraqi residents?",
    answer:
      "Country eligibility varies between brokerage groups and their individual legal entities. Policies may change because of regulatory and compliance requirements. Acceptance of an application does not demonstrate that the provider is authorised to offer forex services within Iraq.",
  },
  {
    question:
      "Can an Iraqi citizen living abroad open a forex account?",
    answer:
      "Eligibility depends on nationality, actual country of residence, tax residency and the brokerage entity's onboarding policies. Iraqi citizens residing abroad may be subject to different account restrictions and regulatory arrangements from those living in Iraq.",
  },
  {
    question:
      "Can I open an IQD-denominated forex trading account?",
    answer:
      "Many international forex brokers use USD, EUR or other major currencies as account base currencies. Iraqi dinar funding, where supported, may require conversion into the account currency. A locally denominated payment does not necessarily mean the trading account itself is denominated in IQD.",
  },
  {
    question:
      "Can I deposit into a forex account using ZainCash?",
    answer:
      "ZainCash is a domestic Iraqi payment service. Its compatibility with brokerage funding depends on an authorised, officially supported payment arrangement. Sending money to a personal ZainCash wallet does not establish that a forex broker officially supports the service.",
  },
  {
    question:
      "Do forex brokers accept Qi Card in Iraq?",
    answer:
      "Acceptance depends on the specific Qi Card product, its payment network, issuer restrictions, supported international transactions and the broker's payment arrangements. Compatibility cannot be assumed for every card or financial trading-related transaction.",
  },
  {
    question:
      "How much is a USD 100 forex deposit in Iraqi dinars?",
    answer:
      "Using an illustrative exchange rate of IQD 1,520 per US dollar, USD 100 equals approximately IQD 152,000 before conversion and transaction charges. This is a reference calculation rather than a guaranteed exchange or brokerage funding rate.",
  },
  {
    question:
      "Are Islamic forex accounts available to Iraqi traders?",
    answer:
      "Some international brokers offer swap-free account arrangements to eligible customers. Instrument coverage, holding periods and alternative charges differ between brokers. Swap-free status does not automatically establish Sharia compliance for every trading product.",
  },
  {
    question:
      "Can Iraqi residents trade gold online?",
    answer:
      "Some international trading platforms offer gold-related financial instruments, including XAU/USD CFDs. These generally provide exposure to gold prices rather than ownership of physical gold. The provider's authorisation, product structure and local legal requirements must be considered.",
  },
  {
    question:
      "Can I trade Iraqi crude oil through a forex broker?",
    answer:
      "Online brokers generally offer instruments linked to international benchmarks such as Brent and WTI rather than direct ownership of Iraqi crude oil. Contract specifications, pricing and settlement arrangements vary between instruments and providers.",
  },
  {
    question:
      "Is USDT an unrestricted forex funding method in Iraq?",
    answer:
      "No such assumption should be made. The Central Bank of Iraq has prohibited the use of electronic cards and wallets for cryptocurrency speculation and trading. Stablecoins and alternative payment channels should not be used to circumvent banking or regulatory restrictions.",
  },
  {
    question:
      "What time does the forex market open in Iraq?",
    answer:
      "Under Baghdad's UTC+3 time zone, the global forex trading week typically begins around midnight or 1:00 a.m. on Monday, depending on US daylight saving time and the broker's schedule. The weekly close generally occurs around midnight or 1:00 a.m. on Saturday.",
  },
  {
    question:
      "Are forex trading profits taxable in Iraq?",
    answer:
      "Tax treatment depends on citizenship, residency, the source of funds, the classification of income and applicable legislation. Holding an overseas account does not automatically establish a tax exemption. A qualified Iraqi tax professional can assess the specific circumstances.",
  },
  {
    question:
      "Does a brokerage office in Baghdad or Erbil prove local regulation?",
    answer:
      "No. A physical office, representative or introducing arrangement does not demonstrate that the company holds the necessary Iraqi forex permissions. The legal entity, authorised activity and current regulatory status must be verified separately.",
  },
  {
    question:
      "How can I report a fraudulent forex broker in Iraq?",
    answer:
      "Preserve account agreements, payment records, correspondence and transaction history. Contact the relevant bank or payment provider promptly where fraud is suspected, and report the matter through the appropriate official regulatory or law enforcement channels.",
  },
];

/* =========================================================
   COUNTRY PAGE
========================================================= */

export default async function IraqEnglishPage() {
  const data = await getCountryV2Data("iraq");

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
      `IQD ${formatIQD(
        usdToIQD(broker.min_deposit!)
      )}`,
    ]);

  const contents = CONTENTS.filter(({ id }) => {
    if (id === "top-brokers") {
      return rankings.length > 0;
    }

    if (id === "compare-accounts") {
      return rankings.slice(0, 5).some(
        ({ broker }) =>
          accounts.some(
            (account) =>
              Number(account.broker_id) ===
              Number(broker.id)
          )
      );
    }

    if (id === "minimum-deposit") {
      return deposits.length > 0;
    }

    return true;
  });

  const pageUrl =
    "https://brokeralarab.com/en/best-brokers/iraq";

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl + "#webpage",
        url: pageUrl,
        name: IRAQ_EN_TITLE,
        description: IRAQ_EN_DESCRIPTION,
        inLanguage: "en-IQ",
        dateModified: IRAQ_EN_UPDATED,
        spatialCoverage: {
          "@type": "Country",
          name: "Iraq",
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: "https://brokeralarab.com/countries/iraq.webp",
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
            name: "Iraq",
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
        title: IRAQ_EN_TITLE,
        description:
          "Compare forex and CFD brokers relevant to traders in Iraq, including trading accounts, regulatory status, spreads, platforms, Islamic account conditions and Iraqi dinar funding considerations. Explore residency eligibility, local payment services and the latest Iraqi regulatory developments. Inclusion does not establish local forex authorisation or confirmed account availability.",
        mobileDescription:
          "Compare Iraq forex brokers, regulation, trading fees, Islamic accounts, platforms and IQD funding options.",
        heroImage: "/countries/iraq.webp",
        heroImageAlt:
          "Forex broker comparison and international financial markets in Iraq",
        author: "Broker Alarab Editorial Team",
        updatedAt: IRAQ_EN_UPDATED,
      }}
      contents={contents}
      faqs={FAQS}
      sources={SOURCES}
      riskWarning="Forex and CFD trading involves substantial financial risk. Leverage may result in the loss of your entire trading capital or more where negative balance protection does not apply. On 29 October 2026, the Iraq Securities Commission stated that it had not issued licences for forex trading activities in Iraq and warned against dealing with entities promoting those activities. Inclusion in this comparison does not establish Iraqi authorisation, legal eligibility or investment suitability. This guide is provided for informational and educational purposes."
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
            "how-to-verify-forex-broker-license",
            "how-to-trade-oil-online",
            "islamic-trading-accounts",
            "gold-spread-trading-costs",
          ]}
        />
      }
    >

      {/* =================================================
          IRAQI RESIDENCY AND BROKER ELIGIBILITY
      ================================================= */}

      <ArticleSection
        id="iraq-broker-eligibility"
        title="Forex brokers accepting traders from Iraq"
      >
        <Paragraph>
          Finding a forex broker as an Iraqi resident
          involves more than selecting an international
          platform with competitive spreads or a low
          minimum deposit.
        </Paragraph>

        <Paragraph>
          Brokerage eligibility depends on the actual
          country of residence, the legal entity
          providing the service, applicable financial
          regulations and the institution's compliance
          policies.
        </Paragraph>

        <Paragraph>
          An international broker may accept Iraqi
          citizens living overseas while restricting
          applications from people residing within
          Iraq. Eligibility may also differ between
          subsidiaries within the same brokerage group.
        </Paragraph>

        <Note title="Country availability and local authorisation are different">
          A broker accepting applications from Iraq
          does not establish permission to provide
          regulated forex services within the country.
          The Iraq Securities Commission stated on
          29 October 2026 that it had not issued
          forex activity licences in Iraq.
        </Note>

        <Table
          title="Iraq forex trading: country reference"
          headers={[
            "Category",
            "Iraq-specific consideration",
          ]}
          rows={[
            [
              "Domestic currency",
              "Iraqi dinar (IQD)",
            ],
            [
              "Securities regulator",
              "Iraq Securities Commission (ISC)",
            ],
            [
              "Banking regulator",
              "Central Bank of Iraq (CBI)",
            ],
            [
              "Local time zone",
              "UTC+3 throughout the year",
            ],
            [
              "Funding considerations",
              "Banking restrictions, currency conversion and authorised payment channels",
            ],
            [
              "Brokerage eligibility",
              "Depends on residence, compliance requirements and contracting entity",
            ],
          ]}
        />

        <SubHeading>
          Iraqi nationals living overseas
        </SubHeading>

        <Paragraph>
          Iraqi citizens residing in another country
          may be subject to the regulatory arrangements
          and account eligibility rules of their actual
          residential jurisdiction.
        </Paragraph>

        <Paragraph>
          For example, an Iraqi national residing
          legally in Jordan or the United Arab Emirates
          may encounter different onboarding conditions
          from an Iraqi resident applying from Baghdad.
        </Paragraph>

        <Paragraph>
          Nationality alone does not determine which
          brokerage subsidiary is permitted to provide
          an account.
        </Paragraph>

        <SubHeading>
          Account verification requirements
        </SubHeading>

        <Table
          headers={[
            "Possible documentation",
            "Verification purpose",
          ]}
          rows={[
            [
              "Iraqi national identity card",
              "Identity verification where accepted by the institution",
            ],
            [
              "Passport",
              "Verification of identity and nationality",
            ],
            [
              "Residence documentation",
              "Confirmation of legal residence where required",
            ],
            [
              "Proof of address",
              "Verification of the actual residential address",
            ],
            [
              "Bank account documentation",
              "Payment ownership or address verification",
            ],
            [
              "Source-of-funds information",
              "Additional compliance checks where applicable",
            ],
          ]}
        />

        <Paragraph>
          Residency and identity information should
          always be accurate. Providing an incorrect
          country of residence or using location
          masking to bypass restrictions can create
          contractual and compliance problems.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          REGULATION
      ================================================= */}

      <ArticleSection
        id="forex-regulation"
        title="Is forex trading legal and regulated in Iraq?"
      >
        <Paragraph>
          Iraq's financial regulatory environment
          underwent important developments in 2026,
          particularly regarding the licensing of
          activities connected with foreign securities,
          commodities and leveraged financial
          instruments.
        </Paragraph>

        <Paragraph>
          Understanding these developments requires
          distinguishing between the establishment
          of a licensing framework and the actual
          authorisation of individual companies.
        </Paragraph>

        <SubHeading>
          Recent Iraqi regulatory developments
        </SubHeading>

        <Table
          headers={[
            "Date",
            "Regulatory development",
          ]}
          rows={[
            [
              "2025",
              "Regulation No. 35 established requirements for brokerage companies seeking authorisation to operate in foreign securities and commodity markets.",
            ],
            [
              "10 May 2026",
              "The ISC announced its first licence for an Iraqi brokerage company, Arqam, to operate in foreign securities and commodity markets.",
            ],
            [
              "8 September 2026",
              "The ISC announced the approval of Regulation No. 36 covering licensing of CFD and leveraged trading activities.",
            ],
            [
              "29 October 2026",
              "The ISC confirmed that it had not issued licences for forex trading activities in Iraq and warned against dealing with entities promoting such activities.",
            ],
          ]}
        />

        <Paragraph>
          The authorisation to provide certain foreign
          securities or commodity services should not
          be interpreted as unrestricted permission
          to offer every forex or leveraged derivative
          product.
        </Paragraph>

        <Paragraph>
          Similarly, the introduction of Regulation
          No. 36 does not establish that a particular
          international brokerage company has received
          the required Iraqi licence.
        </Paragraph>

        <SubHeading>
          The role of the Iraq Securities Commission
        </SubHeading>

        <Paragraph>
          The Iraq Securities Commission oversees
          regulated securities-related activities,
          licensed brokerage companies and investor
          protection matters within its mandate.
        </Paragraph>

        <Paragraph>
          The relevance of an ISC authorisation depends
          on the activities it permits. A licence
          covering domestic securities brokerage is
          not necessarily sufficient to provide leveraged
          currency derivatives.
        </Paragraph>

        <SubHeading>
          The role of the Central Bank of Iraq
        </SubHeading>

        <Paragraph>
          The Central Bank of Iraq supervises banking,
          currency exchange institutions and payment
          service providers within its regulatory
          responsibilities.
        </Paragraph>

        <Paragraph>
          An institution's authorisation to exchange
          currencies or process electronic payments
          does not establish that it is authorised
          to offer retail forex or CFD brokerage.
        </Paragraph>

        <Table
          headers={[
            "Institution or activity",
            "Regulatory distinction",
          ]}
          rows={[
            [
              "Currency exchange company",
              "Authorised currency exchange activities within the permitted scope",
            ],
            [
              "Electronic payment provider",
              "Payment, wallet or money transfer services within its licence",
            ],
            [
              "Securities brokerage",
              "Financial market intermediation within its authorised activities",
            ],
            [
              "Leveraged forex and CFD brokerage",
              "Separate product and financial services permissions where applicable",
            ],
          ]}
        />

        <Paragraph>
          For further information about international
          financial regulators, explore our{" "}
          <InternalLink href="/en/licenses">
            broker regulation directory
          </InternalLink>{" "}
          and guide to{" "}
          <InternalLink href="/en/articles/how-to-verify-forex-broker-license">
            verifying a forex broker licence
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          LOCAL VS INTERNATIONAL BROKERS
      ================================================= */}

      <ArticleSection
        id="local-vs-international"
        title="Local versus international forex brokers in Iraq"
      >
        <Paragraph>
          The distinction between a locally established
          financial institution and an international
          brokerage website is particularly important
          in Iraq.
        </Paragraph>

        <Paragraph>
          Physical presence, Arabic-speaking staff
          and local payment arrangements do not
          establish regulatory authorisation.
        </Paragraph>

        <Table
          headers={[
            "Comparison factor",
            "Locally established provider",
            "Overseas brokerage entity",
          ]}
          rows={[
            [
              "Financial permissions",
              "Applicable Iraqi licence and its specific scope",
              "Authorisation held in the relevant foreign jurisdiction",
            ],
            [
              "Account agreement",
              "Depends on the local provider and contractual arrangement",
              "Usually with the assigned overseas legal entity",
            ],
            [
              "Payment handling",
              "May involve permitted domestic financial services",
              "Often uses international payment arrangements",
            ],
            [
              "Complaint procedure",
              "Relevant Iraqi procedures within the applicable jurisdiction",
              "Foreign regulatory or contractual complaint mechanisms",
            ],
            [
              "Customer support",
              "Local or regional support may be available",
              "Depends on the entity and service region",
            ],
          ]}
        />

        <SubHeading>
          Introducing brokers and local representatives
        </SubHeading>

        <Paragraph>
          An introducing broker or representative
          may perform marketing or client referral
          activities without being the institution
          responsible for holding client money or
          executing financial transactions.
        </Paragraph>

        <Paragraph>
          The representative's relationship with
          the brokerage company should be established
          independently, including the scope of
          its permitted activities.
        </Paragraph>

        <Paragraph>
          A local representative should not be
          assumed to have authority to receive
          customer funds simply because a brokerage
          logo or business card is displayed.
        </Paragraph>

        <SubHeading>
          International regulation and account protection
        </SubHeading>

        <Paragraph>
          A foreign regulatory licence applies to
          the entity and activities covered by that
          licence. It does not automatically transfer
          to every subsidiary using the same brand.
        </Paragraph>

        <Paragraph>
          Retail leverage limits, client money rules,
          negative balance protection and compensation
          arrangements may differ between entities
          operating under the same brokerage group.
        </Paragraph>

        <Paragraph>
          Individual company details are available
          through our{" "}
          <InternalLink href="/en/brokers">
            forex broker review directory
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          BROKER COMPARISON
      ================================================= */}

      <ArticleSection
        id="choosing-broker"
        title="How to compare forex brokers for Iraq"
      >
        <Paragraph>
          A meaningful brokerage comparison for
          Iraqi residents should examine the
          complete financial and contractual
          arrangement rather than relying on
          a single advertised trading feature.
        </Paragraph>

        <Table
          title="Practical forex broker comparison criteria"
          headers={[
            "Research priority",
            "Relevant comparison details",
          ]}
          rows={[
            [
              "Regulatory permissions",
              "Contracting entity, licence scope and Iraqi regulatory requirements",
            ],
            [
              "Iraq residency eligibility",
              "Supported countries, identity verification and compliance policies",
            ],
            [
              "Deposit and withdrawal conditions",
              "Payment methods, beneficiary identity and processing requirements",
            ],
            [
              "Account pricing",
              "Spreads, commissions, financing and conversion charges",
            ],
            [
              "Trading platforms",
              "Supported instruments, order management and account accessibility",
            ],
            [
              "Contract specifications",
              "Minimum volume, contract size, margin and execution conditions",
            ],
            [
              "Account protection",
              "Client money rules and applicable complaint procedures",
            ],
          ]}
        />

        <SubHeading>
          Comparing account conditions within one brokerage
        </SubHeading>

        <Paragraph>
          A broker may offer several trading
          accounts with different pricing,
          minimum deposits, supported platforms
          and product specifications.
        </Paragraph>

        <Paragraph>
          A standard account and a raw spread
          account may therefore have substantially
          different total costs even when they
          are provided by the same company.
        </Paragraph>

        <Paragraph>
          The comparison above uses available
          broker and account information. It
          should not be interpreted as a
          separate confirmation of current
          Iraqi residency acceptance or local
          authorisation for each company.
        </Paragraph>

        <Paragraph>
          Explore our{" "}
          <InternalLink href="/en/compare">
            forex broker comparison tool
          </InternalLink>{" "}
          and{" "}
          <InternalLink href="/en/compare-accounts">
            trading account comparison directory
          </InternalLink>{" "}
          to examine individual account conditions.
        </Paragraph>

        <SubHeading>
          Account features relevant to beginners
        </SubHeading>

        <ArticleList
          items={[
            "Demonstration accounts for learning platform functionality.",
            "Clear and accessible contract specifications.",
            "Transparent pricing and account documentation.",
            "Understandable margin and position size information.",
            "Accessible educational material.",
            "Clearly documented funding and withdrawal arrangements.",
          ]}
        />

        <Paragraph>
          Cent accounts may use smaller contract
          specifications or display balances
          in cents, but the account name alone
          does not establish lower financial
          exposure.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <InternalLink href="/en/articles/forex-cent-accounts">
            forex cent account guide
          </InternalLink>{" "}
          explains the relationship between
          account denomination, contract size
          and trading exposure.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          IQD AND USD ACCOUNT CURRENCY
      ================================================= */}

      <ArticleSection
        id="iqd-account-currency"
        title="IQD and USD forex trading accounts in Iraq"
      >
        <Paragraph>
          Local purchasing power and brokerage
          account balances may be expressed
          in different currencies.
        </Paragraph>

        <Paragraph>
          Iraqi residents frequently assess
          financial costs in Iraqi dinars,
          while many international brokerage
          accounts and contract specifications
          are quoted in US dollars.
        </Paragraph>

        <SubHeading>
          Understanding the account base currency
        </SubHeading>

        <Table
          headers={[
            "Currency concept",
            "Meaning",
          ]}
          rows={[
            [
              "Funding currency",
              "The currency used to initiate a payment",
            ],
            [
              "Account base currency",
              "The currency in which account balances and statements are expressed",
            ],
            [
              "Instrument quotation currency",
              "The currency used to quote a financial instrument's price",
            ],
            [
              "Withdrawal currency",
              "The currency delivered through the supported payment arrangement",
            ],
          ]}
        />

        <Paragraph>
          These currencies do not necessarily
          match. A payment originating from
          an IQD bank account may be converted
          into USD before reaching a brokerage
          account.
        </Paragraph>

        <SubHeading>
          Iraq's official exchange rate changes
        </SubHeading>

        <Paragraph>
          On 7 October 2026, the Central Bank
          of Iraq announced an adjustment
          to the official exchange rate
          between the Iraqi dinar and the
          US dollar.
        </Paragraph>

        <Table
          headers={[
            "Official exchange category",
            "IQD per USD",
          ]}
          rows={[
            [
              "Purchase of USD from the Ministry of Finance",
              "1,500",
            ],
            [
              "Sale of USD to banks",
              "1,510",
            ],
            [
              "Announced public cash selling rate",
              "1,520",
            ],
          ]}
        />

        <Paragraph>
          For consistency, the illustrative
          currency calculations in this guide
          use IQD 1,520 per US dollar.
        </Paragraph>

        <Paragraph>
          This reference should not be treated
          as a guaranteed transaction rate.
          Actual currency conversion depends
          on the payment arrangement and
          applicable exchange and processing
          charges.
        </Paragraph>

        <Table
          title="Illustrative USD to IQD equivalents"
          headers={[
            "USD amount",
            "Approximate IQD equivalent",
          ]}
          rows={[
            ["$20", "IQD 30,400"],
            ["$75", "IQD 114,000"],
            ["$100", "IQD 152,000"],
            ["$200", "IQD 304,000"],
            ["$500", "IQD 760,000"],
            ["$750", "IQD 1,140,000"],
            ["$1,000", "IQD 1,520,000"],
          ]}
        />

        <SubHeading>
          Reverse conversion from Iraqi dinars to US dollars
        </SubHeading>

        <Table
          headers={[
            "Amount in Iraqi dinars",
            "Approximate USD equivalent",
          ]}
          rows={[
            ["IQD 100,000", "$65.79"],
            ["IQD 250,000", "$164.47"],
            ["IQD 500,000", "$328.95"],
            ["IQD 1,000,000", "$657.89"],
            ["IQD 2,000,000", "$1,315.79"],
          ]}
        />

        <Paragraph>
          These examples exclude all bank,
          intermediary and conversion fees.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          FUNDING AND WITHDRAWALS
      ================================================= */}

      <ArticleSection
        id="funding-withdrawals"
        title="Forex deposits and withdrawals for Iraqi residents"
      >
        <Paragraph>
          Funding arrangements can be a major
          source of differences between forex
          accounts relevant to Iraqi residents.
        </Paragraph>

        <Paragraph>
          International transfers, card
          transactions and electronic payment
          services are governed by their
          respective eligibility requirements,
          financial regulations and transaction
          restrictions.
        </Paragraph>

        <Table
          headers={[
            "Payment arrangement",
            "Important considerations",
          ]}
          rows={[
            [
              "International bank transfer",
              "Permitted payment purpose, beneficiary information and intermediary bank charges",
            ],
            [
              "Domestic bank transfer",
              "Authorised recipient and the documented relationship with the financial institution",
            ],
            [
              "Visa or Mastercard",
              "International payment capability, issuer restrictions and conversion costs",
            ],
            [
              "Electronic wallets",
              "Supported transaction types and officially authorised payment arrangements",
            ],
            [
              "Payment service intermediaries",
              "Regulatory status, payment ownership and beneficiary transparency",
            ],
          ]}
        />

        <SubHeading>
          Using Iraqi bank accounts
        </SubHeading>

        <Paragraph>
          Iraqi residents may hold financial
          accounts with institutions such as the
          Trade Bank of Iraq, Bank of Baghdad
          or National Bank of Iraq.
        </Paragraph>

        <Paragraph>
          International payment features,
          currency availability, transaction
          requirements and fees depend on
          the bank and the particular account
          or payment product.
        </Paragraph>

        <Paragraph>
          Mentioning an Iraqi bank does not
          imply that it maintains a commercial
          partnership with any listed brokerage
          company or permits forex-related
          transactions.
        </Paragraph>

        <SubHeading>
          How conversion fees affect international payments
        </SubHeading>

        <Paragraph>
          Consider a hypothetical USD 200
          transaction calculated using two
          different illustrative exchange rates.
        </Paragraph>

        <Table
          headers={[
            "Cost element",
            "Example A",
            "Example B",
          ]}
          rows={[
            ["USD amount", "$200", "$200"],
            ["Illustrative rate", "1,520", "1,560"],
            ["IQD cost", "304,000", "312,000"],
            ["Hypothetical fixed fee", "4,000", "4,000"],
            ["Total IQD cost", "308,000", "316,000"],
          ]}
        />

        <Paragraph>
          The difference between these hypothetical
          arrangements is IQD 8,000.
          This demonstrates how the conversion
          rate can influence total transaction
          costs independently of the brokerage
          company's advertised deposit fee.
        </Paragraph>

        <SubHeading>
          Withdrawal costs and account ownership
        </SubHeading>

        <Paragraph>
          International brokerage arrangements
          may require funds to be returned
          to an original payment method or
          an account held in the verified
          customer's name.
        </Paragraph>

        <ArticleList
          items={[
            "Establish which institution processes the payment.",
            "Verify that the receiving account is correctly registered.",
            "Review the currency used for withdrawals.",
            "Identify potential intermediary bank charges.",
            "Review any minimum or maximum withdrawal requirements.",
            "Retain the original transaction documentation.",
          ]}
        />

        <Paragraph>
          A deposit described as free by
          a broker may still involve charges
          imposed by banks or payment service
          providers.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          ZAINCASH AND QI CARD
      ================================================= */}

      <ArticleSection
        id="local-payment-services"
        title="ZainCash and Qi Card forex funding in Iraq"
      >
        <Paragraph>
          Local payment services are an
          important part of Iraq's financial
          infrastructure, but availability
          for everyday payments should not
          be confused with authorisation
          for international brokerage funding.
        </Paragraph>

        <SubHeading>
          Do forex brokers accept ZainCash?
        </SubHeading>

        <Paragraph>
          ZainCash provides domestic electronic
          payment services in Iraq within
          its authorised activities.
        </Paragraph>

        <Paragraph>
          Where a financial institution claims
          to support ZainCash, the nature
          of the payment integration and
          the identity of the payment beneficiary
          should be independently established.
        </Paragraph>

        <Paragraph>
          A representative receiving funds
          through a personal wallet does
          not necessarily indicate a direct
          integration between ZainCash and
          the brokerage company's payment
          system.
        </Paragraph>

        <SubHeading>
          Can Qi Card be used for forex deposits?
        </SubHeading>

        <Paragraph>
          Qi Card offers payment products
          with different features and
          transaction capabilities. Some
          products may have different
          international payment functionality
          from others.
        </Paragraph>

        <Paragraph>
          Acceptance depends on the specific
          card product, issuer rules, supported
          merchant categories and the payment
          arrangement offered by the financial
          institution.
        </Paragraph>

        <SubHeading>
          AsiaPay and other local payment providers
        </SubHeading>

        <Paragraph>
          Other local electronic payment
          services may support permitted domestic
          payment or wallet transactions.
        </Paragraph>

        <Paragraph>
          Their availability should not be
          interpreted as universal compatibility
          with international forex accounts.
        </Paragraph>

        <Table
          headers={[
            "Funding arrangement",
            "How to assess it",
          ]}
          rows={[
            [
              "Payment within an official client portal",
              "Verify the payment provider, transaction purpose and beneficiary",
            ],
            [
              "Regulated third-party payment processor",
              "Establish its authorisation and documented relationship with the broker",
            ],
            [
              "Local representative collecting funds",
              "Verify whether the representative has legal authority to receive client money",
            ],
            [
              "Personal wallet or private bank account",
              "Does not establish an authorised brokerage payment arrangement",
            ],
          ]}
        />

        <Note title="A domestic payment licence is not a forex licence">
          The authorisation of a payment
          company does not establish
          regulatory approval for a separate
          brokerage company or investment
          service.
        </Note>

        <SubHeading>
          Cryptocurrency and USDT payment restrictions
        </SubHeading>

        <Paragraph>
          The Central Bank of Iraq has
          issued instructions prohibiting
          the use of electronic cards and
          wallets for speculation and trading
          in cryptocurrencies.
        </Paragraph>

        <Paragraph>
          The availability of cryptocurrency
          payment arrangements on an overseas
          website does not remove domestic
          legal or banking requirements.
        </Paragraph>

        <Paragraph>
          Stablecoins and alternative payment
          providers should not be used to
          circumvent regulatory restrictions
          or the controls applied to a
          financial transaction.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          MINIMUM DEPOSITS
      ================================================= */}

      {deposits.length > 0 && (
        <ArticleSection
          id="minimum-deposit"
          title="Forex broker minimum deposits in Iraqi dinars"
        >
          <Paragraph>
            Brokerage minimum deposits are
            frequently quoted in US dollars.
            The following table converts the
            available broker figures into
            approximate Iraqi dinar equivalents.
          </Paragraph>

          <Table
            headers={[
              "Forex broker",
              "Minimum deposit (USD)",
              "Approximate IQD equivalent",
            ]}
            rows={deposits}
          />

          <Paragraph>
            Calculations use an illustrative
            rate of IQD 1,520 per US dollar.
            Actual account requirements may
            depend on the selected account,
            payment method and the relevant
            brokerage entity.
          </Paragraph>

          <SubHeading>
            Why a low deposit does not establish account suitability
          </SubHeading>

          <Paragraph>
            Minimum deposit requirements are
            administrative account conditions.
            They do not establish how much
            financial exposure a trader can
            afford or whether the available
            margin is suitable.
          </Paragraph>

          <Paragraph>
            Small accounts can be highly
            sensitive to minimum order sizes,
            leveraged exposure and fixed
            payment charges.
          </Paragraph>

          <Paragraph>
            Our guide to{" "}
            <InternalLink href="/en/articles/how-much-money-to-start-forex-trading">
              forex trading capital and minimum deposits
            </InternalLink>{" "}
            explains these differences in
            more detail.
          </Paragraph>
        </ArticleSection>
      )}

      {/* =================================================
          TRADING COSTS
      ================================================= */}

      <ArticleSection
        id="trading-costs"
        title="Forex spreads, commissions and trading costs in Iraq"
      >
        <Paragraph>
          Forex account pricing should be
          evaluated across the complete cost
          of opening, maintaining and closing
          a financial position.
        </Paragraph>

        <Paragraph>
          Iraqi residents should also distinguish
          between costs charged within a
          USD-denominated account and expenses
          incurred when converting funds
          into or out of Iraqi dinars.
        </Paragraph>

        <Table
          headers={[
            "Cost",
            "Description",
          ]}
          rows={[
            [
              "Spread",
              "Difference between the bid and ask prices",
            ],
            [
              "Commission",
              "Separate execution charge where applicable",
            ],
            [
              "Overnight financing",
              "Adjustment applied according to instrument holding conditions",
            ],
            [
              "Slippage",
              "Difference between the requested and executed price",
            ],
            [
              "Currency conversion",
              "Cost of converting between IQD and the relevant payment or account currency",
            ],
            [
              "Administrative fees",
              "Other charges specified in the account agreement",
            ],
          ]}
        />

        <SubHeading>
          Understanding pip values in Iraqi dinars
        </SubHeading>

        <Paragraph>
          For a conventional USD-denominated
          EUR/USD account, approximate pip
          values can be converted into Iraqi
          dinars using the reference rate
          established in this guide.
        </Paragraph>

        <Table
          headers={[
            "Position size",
            "USD per pip",
            "Approximate IQD per pip",
          ]}
          rows={[
            ["0.01 lot", "$0.10", "IQD 152"],
            ["0.10 lot", "$1.00", "IQD 1,520"],
            ["0.25 lot", "$2.50", "IQD 3,800"],
            ["0.50 lot", "$5.00", "IQD 7,600"],
            ["1.00 lot", "$10.00", "IQD 15,200"],
          ]}
        />

        <Paragraph>
          Pip values differ for other currency
          pairs, account base currencies and
          non-standard contract specifications.
        </Paragraph>

        <Paragraph>
          Use the{" "}
          <InternalLink href="/en/tools/pip-calculator">
            forex pip value calculator
          </InternalLink>{" "}
          to explore the relationship between
          currency pairs and position sizes.
        </Paragraph>

        <SubHeading>
          Comparing standard and raw pricing models
        </SubHeading>

        <Paragraph>
          Raw spread accounts may offer lower
          displayed spreads while charging a
          separate transaction commission.
        </Paragraph>

        <Paragraph>
          The following hypothetical comparison
          uses a EUR/USD position of 0.10 lot,
          with an approximate pip value of
          USD 1.
        </Paragraph>

        <Table
          title="Illustrative forex account cost comparison"
          headers={[
            "Pricing component",
            "Standard",
            "Raw spread",
          ]}
          rows={[
            ["Position size", "0.10 lot", "0.10 lot"],
            ["Example spread", "1.2 pips", "0.3 pips"],
            ["Spread cost", "$1.20", "$0.30"],
            ["Round-turn commission", "$0.00", "$0.70"],
            ["Total example cost", "$1.20", "$1.00"],
            ["IQD equivalent", "IQD 1,824", "IQD 1,520"],
          ]}
        />

        <Paragraph>
          If the same hypothetical costs
          applied to 20 completed transactions,
          the total example cost would be
          USD 24 for the standard account
          and USD 20 for the raw spread account.
        </Paragraph>

        <Paragraph>
          The resulting USD 4 difference
          would equal approximately IQD 6,080.
          This is a mathematical example,
          not a recommendation to execute
          a specific number of trades.
        </Paragraph>

        <Paragraph>
          Actual costs can differ materially
          because of changing spreads, commissions,
          slippage and financing charges.
        </Paragraph>

        <Paragraph>
          Read our detailed{" "}
          <InternalLink href="/en/articles/standard-vs-raw-spread">
            standard versus raw spread account comparison
          </InternalLink>{" "}
          for further information about
          brokerage pricing models.
        </Paragraph>

        <SubHeading>
          Overnight costs and position holding periods
        </SubHeading>

        <Paragraph>
          Holding a position beyond a
          broker's relevant rollover time
          may produce an overnight financing
          adjustment.
        </Paragraph>

        <Paragraph>
          This can change the relative
          costs of trading accounts,
          particularly for instruments held
          across multiple trading sessions.
        </Paragraph>

        <Paragraph>
          See our{" "}
          <InternalLink href="/en/articles/forex-swap-fees-calculation">
            forex swap fees and calculation guide
          </InternalLink>{" "}
          for an explanation of these charges.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          TRADING PLATFORMS
      ================================================= */}

      <ArticleSection
        id="platforms"
        title="Best forex trading platforms and mobile apps in Iraq"
      >
        <Paragraph>
          Platform selection affects how
          users access market information,
          review orders, monitor available
          margin and manage trading accounts.
        </Paragraph>

        <Paragraph>
          International brokerage companies
          may offer MetaTrader platforms,
          cTrader, TradingView integrations
          and proprietary software.
        </Paragraph>

        <Table
          headers={[
            "Platform",
            "Features to compare",
          ]}
          rows={[
            [
              "MetaTrader 4",
              "Forex charts, indicators and MQL4 automation",
            ],
            [
              "MetaTrader 5",
              "Multi-asset functionality, additional analysis tools and MQL5 automation",
            ],
            [
              "cTrader",
              "Order management, charting and account analytics",
            ],
            [
              "TradingView",
              "Market analysis, charting and supported brokerage integrations",
            ],
            [
              "Broker proprietary apps",
              "Broker-specific account tools and trading interface",
            ],
          ]}
        />

        <SubHeading>
          Mobile trading and account accessibility
        </SubHeading>

        <Paragraph>
          Mobile application functionality
          is relevant to users who need
          to review account information
          away from a desktop computer.
        </Paragraph>

        <Paragraph>
          Important characteristics include
          clear margin calculations, usable
          transaction history and access
          to instrument specifications.
        </Paragraph>

        <ArticleList
          items={[
            "Account balance, equity and free margin visibility.",
            "Access to existing positions and pending orders.",
            "Clear contract size and instrument information.",
            "Secure authentication and account recovery options.",
            "Transaction history and account documentation.",
            "Availability of alternative web or desktop access.",
          ]}
        />

        <Paragraph>
          International platform availability
          does not guarantee that every
          instrument or account function
          is available to Iraqi residents.
        </Paragraph>

        <Paragraph>
          Compare platform capabilities
          through our{" "}
          <InternalLink href="/en/articles/mt5-vs-ctrader">
            MetaTrader 5 versus cTrader guide
          </InternalLink>
          .
        </Paragraph>

        <Note title="Software availability does not establish regulation">
          The presence of MT4, MT5,
          cTrader or another established
          trading platform does not prove
          that the company using it is
          authorised to offer brokerage
          services in Iraq.
        </Note>
      </ArticleSection>

      {/* =================================================
          ISLAMIC ACCOUNTS
      ================================================= */}

      <ArticleSection
        id="islamic-accounts"
        title="Islamic forex accounts for Iraqi residents"
      >
        <Paragraph>
          Swap-free trading conditions
          are a relevant comparison factor
          for users seeking to avoid
          conventional overnight interest-related
          charges.
        </Paragraph>

        <Paragraph>
          Islamic account programmes differ
          significantly between brokerage
          companies. Some apply instrument-specific
          restrictions, limited holding periods
          or alternative administrative fees.
        </Paragraph>

        <Table
          headers={[
            "Account condition",
            "What needs to be established",
          ]}
          rows={[
            [
              "Regional eligibility",
              "Whether the arrangement applies to the relevant customer and legal entity",
            ],
            [
              "Forex instruments",
              "Which currency pairs qualify",
            ],
            [
              "Gold and silver",
              "Whether precious metals are included",
            ],
            [
              "Oil and energy",
              "Applicable holding and financing conditions",
            ],
            [
              "Stock indices",
              "Instrument-specific swap-free availability",
            ],
            [
              "Administrative charges",
              "Alternative fees and the applicable holding periods",
            ],
          ]}
        />

        <SubHeading>
          Why swap-free does not always mean cost-free
        </SubHeading>

        <Paragraph>
          A swap-free programme may remove
          a conventional overnight adjustment
          while retaining spreads, commissions
          and other contractual fees.
        </Paragraph>

        <Paragraph>
          Certain instruments may be exempt
          from financing charges only for
          a specified period, while others
          may not qualify for the same
          conditions.
        </Paragraph>

        <SubHeading>
          Product structure and Islamic finance
        </SubHeading>

        <Paragraph>
          Swap-free status describes an
          account feature. It does not
          independently establish that every
          underlying financial instrument,
          derivative or leveraged transaction
          complies with Islamic finance
          principles.
        </Paragraph>

        <Paragraph>
          The account agreement and underlying
          product structure require separate
          consideration.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <InternalLink href="/en/articles/islamic-trading-accounts">
            Islamic trading account guide
          </InternalLink>{" "}
          explains eligibility, supported
          products, potential fees and
          differences between swap-free
          arrangements.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          GOLD, OIL AND GLOBAL MARKETS
      ================================================= */}

      <ArticleSection
        id="gold-oil-markets"
        title="Gold, oil and international financial markets in Iraq"
      >
        <Paragraph>
          Iraq's exposure to the global
          energy industry makes crude oil
          an especially relevant economic
          market for local financial analysis.
        </Paragraph>

        <Paragraph>
          Gold is also relevant to Iraqi
          households and market participants
          monitoring precious metals in
          local currency terms.
        </Paragraph>

        <Paragraph>
          Brokerage products linked to
          these markets differ from the
          purchase or sale of physical
          commodities.
        </Paragraph>

        <SubHeading>
          Online gold trading versus physical gold
        </SubHeading>

        <Table
          headers={[
            "Feature",
            "Physical gold",
            "Gold CFD",
          ]}
          rows={[
            [
              "Ownership",
              "Ownership of the purchased metal",
              "Contractual exposure to price movements",
            ],
            [
              "Pricing unit",
              "Gram, mithqal or troy ounce",
              "Usually USD per troy ounce",
            ],
            [
              "Typical costs",
              "Dealer margin, fabrication or storage",
              "Spread, commission and financing",
            ],
            [
              "Leverage",
              "Generally absent in outright purchases",
              "May apply under the account terms",
            ],
            [
              "Market access",
              "Physical dealer or bullion market",
              "Financial trading platform",
            ],
          ]}
        />

        <Paragraph>
          Gold prices in Iraqi retail markets
          may be quoted per gram or mithqal.
          In common Iraqi retail usage, a
          mithqal frequently refers to five
          grams, although the applicable
          weight and gold purity should
          always be confirmed.
        </Paragraph>

        <Paragraph>
          International XAU/USD quotations
          generally reflect the US dollar
          price per troy ounce, equivalent
          to approximately 31.1035 grams.
        </Paragraph>

        <SubHeading>
          Translating gold price exposure into IQD
        </SubHeading>

        <Paragraph>
          Consider a hypothetical financial
          position representing five troy
          ounces of gold.
        </Paragraph>

        <Paragraph>
          A USD 12 movement per ounce
          would produce a USD 60 change
          in the value of that exposure
          before transaction costs.
        </Paragraph>

        <Table
          headers={[
            "Example",
            "Value",
          ]}
          rows={[
            ["Gold exposure", "5 troy ounces"],
            ["Price movement per ounce", "$12"],
            ["Change in position value", "$60"],
            ["Approximate IQD equivalent", "IQD 91,200"],
          ]}
        />

        <Paragraph>
          The change represents either a
          gain or a loss depending on
          the direction of the position.
          Actual gold contract sizes and
          margin requirements must be obtained
          from the relevant instrument
          specifications.
        </Paragraph>

        <Paragraph>
          Learn more through our guides to{" "}
          <InternalLink href="/en/articles/gold-spread-trading-costs">
            gold spreads and trading costs
          </InternalLink>{" "}
          and{" "}
          <InternalLink href="/en/articles/gold-trading-vs-physical-gold">
            gold trading versus physical gold ownership
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          Oil trading and the Iraqi energy market
        </SubHeading>

        <Paragraph>
          Oil is central to Iraq's export
          economy and public finances,
          making international energy prices
          particularly relevant to domestic
          economic developments.
        </Paragraph>

        <Paragraph>
          However, a Brent or WTI instrument
          displayed on a trading platform
          does not directly represent ownership
          of Iraqi crude oil.
        </Paragraph>

        <Table
          headers={[
            "Oil market",
            "Market characteristics",
          ]}
          rows={[
            [
              "Brent crude",
              "International pricing benchmark for many crude oil grades",
            ],
            [
              "WTI crude",
              "Benchmark associated with the US crude oil market",
            ],
            [
              "Basrah crude grades",
              "Iraqi physical crude grades with pricing influenced by quality, destination and commercial arrangements",
            ],
            [
              "Oil CFDs",
              "Derivative exposure based on the reference market or contract selected by the provider",
            ],
          ]}
        />

        <Paragraph>
          Financial oil instruments may
          follow spot-style pricing or
          futures-derived pricing with
          different expiration, rollover
          and financing arrangements.
        </Paragraph>

        <SubHeading>
          Economic events affecting oil markets
        </SubHeading>

        <ArticleList
          items={[
            "OPEC+ production decisions.",
            "Global economic activity and energy demand.",
            "US crude oil inventory announcements.",
            "Supply interruptions and geopolitical developments.",
            "International shipping and distribution conditions.",
            "Changes in the US dollar and financial market expectations.",
          ]}
        />

        <Paragraph>
          See our{" "}
          <InternalLink href="/en/articles/how-to-trade-oil-online">
            online oil trading guide
          </InternalLink>{" "}
          for information about contract
          specifications, oil market benchmarks
          and trading costs.
        </Paragraph>

        <SubHeading>
          Other international financial markets
        </SubHeading>

        <Table
          headers={[
            "Market",
            "Common examples",
          ]}
          rows={[
            [
              "Major currency pairs",
              "EUR/USD, GBP/USD and USD/JPY",
            ],
            [
              "Cross currency pairs",
              "EUR/GBP, EUR/JPY and GBP/JPY",
            ],
            [
              "Precious metals",
              "XAU/USD and XAG/USD",
            ],
            [
              "Energy markets",
              "WTI and Brent crude",
            ],
            [
              "US equity indices",
              "Nasdaq 100, S&P 500 and US30",
            ],
            [
              "International equities",
              "Direct investments or derivative instruments depending on the service",
            ],
          ]}
        />

        <SubHeading>
          Iraqi listed securities versus international CFDs
        </SubHeading>

        <Paragraph>
          The Iraq Stock Exchange provides
          an organised market for domestic
          listed securities under the
          applicable local framework.
        </Paragraph>

        <Paragraph>
          Ownership of shares through an
          authorised securities brokerage
          differs from derivative exposure
          to the prices of international
          equities or indices.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <InternalLink href="/en/articles/stocks-vs-cfds">
            stocks versus CFDs comparison
          </InternalLink>{" "}
          explains these differences in
          ownership, costs and financial
          exposure.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          MARKET HOURS
      ================================================= */}

      <ArticleSection
        id="market-hours"
        title="Forex trading hours in Iraq: Baghdad local time"
      >
        <Paragraph>
          Baghdad, Basra, Erbil and other
          Iraqi cities operate under UTC+3
          throughout the year.
        </Paragraph>

        <Paragraph>
          The relative opening times of
          international financial markets
          change when the United Kingdom
          and United States adjust their
          clocks for daylight saving time.
        </Paragraph>

        <Table
          title="Indicative forex market sessions in Iraq"
          headers={[
            "Session",
            "Overseas daylight saving time",
            "Overseas standard time",
          ]}
          rows={[
            ["Tokyo", "03:00 – 12:00", "03:00 – 12:00"],
            ["London", "10:00 – 19:00", "11:00 – 20:00"],
            ["New York", "15:00 – 00:00", "16:00 – 01:00"],
            [
              "London–New York overlap",
              "15:00 – 19:00",
              "16:00 – 20:00",
            ],
          ]}
        />

        <Paragraph>
          These are indicative forex session
          conventions. US and UK seasonal
          clock changes occur on different
          dates, which can temporarily
          alter session overlaps.
        </Paragraph>

        <SubHeading>
          US stock market opening hours in Baghdad
        </SubHeading>

        <Table
          headers={[
            "US seasonal period",
            "Regular equities session in Iraq",
          ]}
          rows={[
            [
              "US daylight saving time",
              "16:30 – 23:00",
            ],
            [
              "US standard time",
              "17:30 – 00:00",
            ],
          ]}
        />

        <Paragraph>
          Index CFD trading hours may
          extend beyond the regular US
          equities session and can include
          platform-specific trading breaks.
        </Paragraph>

        <SubHeading>
          Gold and oil trading schedules
        </SubHeading>

        <Paragraph>
          Gold and oil products may be
          available across extended trading
          periods, but daily maintenance
          windows, contract rollovers and
          holiday schedules vary.
        </Paragraph>

        <Paragraph>
          The applicable trading schedule
          should be obtained from the
          individual instrument specification
          rather than assuming that all
          markets remain open whenever
          forex trading is available.
        </Paragraph>

        <SubHeading>
          International economic releases in Iraqi local time
        </SubHeading>

        <Paragraph>
          Major US economic announcements
          frequently occur during Iraq's
          afternoon or evening hours.
        </Paragraph>

        <Paragraph>
          Employment data, inflation reports,
          central bank announcements and
          crude oil inventory releases may
          affect different financial markets
          through changes in expectations,
          liquidity and volatility.
        </Paragraph>

        <Paragraph>
          See the{" "}
          <InternalLink href="/en/tools/market-hours">
            global market hours tool
          </InternalLink>{" "}
          and our{" "}
          <InternalLink href="/en/articles/new-york-forex-session">
            New York forex session guide
          </InternalLink>{" "}
          for additional information about
          international trading schedules.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          TAXATION
      ================================================= */}

      <ArticleSection
        id="taxation"
        title="Forex trading taxes and financial reporting in Iraq"
      >
        <Paragraph>
          The tax treatment of financial
          trading income in Iraq depends
          on the applicable legislation,
          residency and citizenship
          circumstances, source of funds
          and classification of income.
        </Paragraph>

        <Paragraph>
          Iraq's Income Tax Law No. 113
          of 1982, as amended, contains
          provisions relating to income
          derived from domestic and foreign
          sources under specified conditions.
        </Paragraph>

        <Paragraph>
          Certain provisions address income
          arising from funds or deposits
          maintained in Iraq. Their application
          to a particular forex or CFD
          arrangement requires individual
          assessment under the applicable rules.
        </Paragraph>

        <SubHeading>
          Financial documentation to retain
        </SubHeading>

        <ArticleList
          items={[
            "Annual and monthly brokerage account statements.",
            "Records of realised gains and losses.",
            "Deposit and withdrawal confirmations.",
            "Currency conversion and transaction charges.",
            "Documentation identifying the contracting brokerage entity.",
            "Tax residency and source-of-funds records where relevant.",
          ]}
        />

        <Note title="An overseas brokerage account is not automatically tax-exempt">
          The location of the brokerage
          company or the use of a foreign
          account currency does not independently
          determine tax treatment. Obtain
          professional guidance on the relevant
          Iraqi requirements and any other
          applicable tax jurisdiction.
        </Note>
      </ArticleSection>

      {/* =================================================
          INVESTOR PROTECTION
      ================================================= */}

      <ArticleSection
        id="safety"
        title="Forex broker safety and investor protection in Iraq"
      >
        <Paragraph>
          Financial promotions targeting
          Iraqi residents may appear through
          social media, personal referrals,
          messaging applications and local
          representatives.
        </Paragraph>

        <Paragraph>
          The identity of the individual
          promoting the service should
          be distinguished from the legal
          entity responsible for the
          actual financial account.
        </Paragraph>

        <SubHeading>
          Verifying a brokerage representative
        </SubHeading>

        <ArticleList
          items={[
            "Identify the exact legal name of the financial institution.",
            "Verify its current regulatory status and authorised activities.",
            "Establish the representative's relationship with the company.",
            "Confirm official communication and payment arrangements.",
            "Review which institution holds and administers customer funds.",
            "Identify the jurisdiction responsible for resolving disputes.",
          ]}
        />

        <SubHeading>
          Common warning signs of fraudulent trading offers
        </SubHeading>

        <Table
          headers={[
            "Warning sign",
            "Why it matters",
          ]}
          rows={[
            [
              "Guaranteed investment returns",
              "Market-dependent financial products cannot guarantee consistent profits",
            ],
            [
              "Personal wallet transfers",
              "The recipient may have no authority to accept customer funds",
            ],
            [
              "Unverifiable Iraqi licence",
              "May indicate a misleading claim or regulatory impersonation",
            ],
            [
              "Additional payments to release funds",
              "May form part of an advance-fee fraud arrangement",
            ],
            [
              "Remote device access requests",
              "Can expose personal and financial information",
            ],
            [
              "Pressure to increase account deposits",
              "May discourage independent verification and informed decisions",
            ],
          ]}
        />

        <Paragraph>
          Our guide to{" "}
          <InternalLink href="/en/articles/how-to-detect-scam-brokers">
            identifying fraudulent forex brokers
          </InternalLink>{" "}
          covers common impersonation practices,
          cloned websites and misleading
          regulatory claims.
        </Paragraph>

        <SubHeading>
          Client money and compensation arrangements
        </SubHeading>

        <Paragraph>
          Protection mechanisms vary according
          to the applicable regulatory framework
          and the legal relationship between
          the customer and financial institution.
        </Paragraph>

        <Table
          headers={[
            "Protection feature",
            "Relevant consideration",
          ]}
          rows={[
            [
              "Client money segregation",
              "Applicable rules concerning how customer money is held",
            ],
            [
              "Negative balance protection",
              "Whether the specific account and entity provide this protection",
            ],
            [
              "Compensation schemes",
              "Eligibility, limitations and covered financial activities",
            ],
            [
              "Margin close-out",
              "Account conditions governing automatic position closure",
            ],
            [
              "Dispute resolution",
              "The competent authority or contractual complaint mechanism",
            ],
          ]}
        />

        <Paragraph>
          A foreign regulatory licence does
          not guarantee compensation and
          does not eliminate losses caused
          by market movements.
        </Paragraph>

        <SubHeading>
          Reporting brokerage disputes and suspected fraud
        </SubHeading>

        <Paragraph>
          Where an account dispute arises,
          identify the company responsible
          for the service and preserve the
          relevant transaction records and
          communication history.
        </Paragraph>

        <Paragraph>
          Where fraud or unauthorised payment
          activity is suspected, contact the
          relevant financial institution or
          payment provider promptly and
          notify the appropriate authorities.
        </Paragraph>

        <Paragraph>
          The relevant complaint procedure
          depends on the location, regulatory
          status and nature of the financial
          institution involved.
        </Paragraph>

        <Paragraph>
          Read our guide to{" "}
          <InternalLink href="/en/articles/how-to-file-forex-broker-complaint">
            filing a complaint against a forex broker
          </InternalLink>{" "}
          for information about preparing
          supporting documentation.
        </Paragraph>

        <SubHeading>
          Understanding leverage and potential financial exposure
        </SubHeading>

        <Paragraph>
          A licensed financial institution
          cannot eliminate the inherent
          risks of leveraged products.
          Market fluctuations may produce
          substantial losses relative to
          the margin used to establish
          a position.
        </Paragraph>

        <Paragraph>
          Trading calculators can help
          illustrate the mathematical
          relationship between margin,
          position size, leverage and
          potential price changes.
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
                key="leverage"
                href="/en/tools/leverage-calculator"
              >
                Trading leverage calculator
              </InternalLink>,
              <InternalLink
                key="risk"
                href="/en/tools/risk-calculator"
              >
                Trading risk calculator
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
                title: "Leverage calculator",
                href: "/en/tools/leverage-calculator",
                icon: "scale",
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
          Explore our{" "}
          <InternalLink href="/en/articles/high-leverage-trading-risks">
            high-leverage trading risk guide
          </InternalLink>{" "}
          and the{" "}
          <InternalLink href="/en/learn-trading">
            Broker Alarab trading education centre
          </InternalLink>{" "}
          for additional explanations of
          margin, financial exposure and
          market risk.
        </Paragraph>
      </ArticleSection>

    </CountryLayout>
  );
}