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
   BAHRAIN — ENGLISH COUNTRY PAGE V2
========================================================= */

export const BAHRAIN_EN_TITLE =
  "Best Forex Brokers in Bahrain 2027";

export const BAHRAIN_EN_DESCRIPTION =
  "Compare the best forex brokers in Bahrain for 2027. Explore CBB regulation, trading fees, Islamic accounts, platforms, BHD deposits and withdrawal options.";

export const BAHRAIN_EN_UPDATED = "2026-12-26";

const USD_BHD_RATE = 0.376;

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const CONTENTS = [
  { id: "top-brokers", label: "Best forex brokers in Bahrain" },
  { id: "compare-accounts", label: "Compare forex trading accounts" },
  { id: "broker-selection", label: "Choosing a forex broker in Bahrain" },
  { id: "cbb-regulation", label: "CBB regulation and forex legality" },
  { id: "local-vs-international", label: "Local vs international brokers" },
  { id: "expat-trading", label: "Forex trading for expatriates" },
  { id: "bhd-funding", label: "BHD deposits and withdrawals" },
  { id: "minimum-deposit", label: "Minimum deposits in Bahraini dinars" },
  { id: "currency-conversion", label: "USD and BHD conversion costs" },
  { id: "broker-execution", label: "Broker execution and counterparties" },
  { id: "trading-fees", label: "Forex spreads and trading fees" },
  { id: "platforms", label: "Best forex trading platforms" },
  { id: "islamic-accounts", label: "Islamic forex accounts" },
  { id: "markets", label: "Forex, gold and international markets" },
  { id: "market-hours", label: "Trading hours in Bahrain" },
  { id: "taxation", label: "Forex trading taxes in Bahrain" },
  { id: "client-protection", label: "Client protection and broker safety" },
  { id: "risk-controls", label: "Leverage and risk management" },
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

function formatBHD(value: number) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  }).format(value);
}

type TableProps = Omit<
  Parameters<typeof CountryDataTable>[0],
  "language"
>;

function Table(props: TableProps) {
  return <CountryDataTable {...props} language="en" />;
}

/* =========================================================
   SOURCES
========================================================= */

const SOURCES = [
  {
    name: "Central Bank of Bahrain (CBB)",
    url: "https://www.cbb.gov.bh/",
    description:
      "Bahrain's financial regulator, responsible for banking, investment business, insurance and capital market supervision.",
  },
  {
    name: "CBB Rulebook — Investment Business Authorisation",
    url: "https://www.cbb.gov.bh/wp-content/uploads/2021/07/Vol-4_AU.pdf",
    description:
      "Investment business licensing categories and regulated financial activities in Bahrain.",
  },
  {
    name: "CBB — Financial Institution Complaints Procedure",
    url: "https://www.cbb.gov.bh/wp-content/uploads/2023/10/cbb-complaint-procedure-banks.pdf",
    description:
      "Official procedures for submitting and escalating complaints involving financial institutions.",
  },
  {
    name: "CBB — Statistical Bulletin",
    url: "https://www.cbb.gov.bh/wp-content/uploads/2023/12/Nov-2023.pdf",
    description:
      "Official monetary statistics and reference exchange rates for the Bahraini dinar.",
  },
  {
    name: "BENEFIT — BenefitPay",
    url: "https://benefit.bh/personal/benefitpay/",
    description:
      "Official information about Bahrain's national electronic wallet and payment services.",
  },
  {
    name: "BENEFIT — Fawri+",
    url: "https://benefit.bh/others/fawri-plus/",
    description:
      "Information about domestic instant bank transfers in Bahrain.",
  },
  {
    name: "Bahrain Bourse — Trading Hours",
    url: "https://bahrainbourse.com/en/Corporate%20Profile/AboutUs/trading-hours",
    description:
      "Official local equity market sessions and trading schedules.",
  },
  {
    name: "National Bureau for Revenue (NBR)",
    url: "https://www.nbr.gov.bh/",
    description:
      "Bahrain's official tax legislation, VAT guidance and revenue administration.",
  },
  {
    name: "PwC — Bahrain Individual Income Determination",
    url: "https://taxsummaries.pwc.com/bahrain/individual/income-determination",
    description:
      "Supplementary professional reference for Bahrain's personal taxation and investment income treatment.",
  },
  {
    name: "New York Stock Exchange — Hours and Calendars",
    url: "https://www.nyse.com/trade/hours-calendars",
    description:
      "Official US equity market trading sessions, holidays and early closures.",
  },
];

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQS = [
  {
    question: "What are the best forex brokers in Bahrain in 2027?",
    answer:
      "The appropriate broker depends on the legal entity serving your account, regulatory permissions, trading costs, platform features, funding arrangements and client protections. The broker comparison above helps identify relevant differences, but inclusion does not establish CBB authorisation.",
  },
  {
    question: "Is forex trading legal in Bahrain?",
    answer:
      "Bahrain regulates investment business and other financial activities through the Central Bank of Bahrain. Whether a particular forex or CFD service may be provided depends on the activity, the provider's permissions and applicable rules. Ordinary currency exchange and leveraged retail forex trading are different financial activities.",
  },
  {
    question: "Are there CBB-regulated forex brokers in Bahrain?",
    answer:
      "The CBB authorises investment business firms to conduct specified financial activities under different licence categories. To establish whether a particular broker is locally authorised, verify its legal name, licence status and permitted activities directly with the CBB.",
  },
  {
    question: "Can international forex brokers accept clients from Bahrain?",
    answer:
      "Some international brokerage firms may accept Bahrain-based applicants, subject to their eligibility policies and regulatory permissions. Acceptance of Bahrain residents does not itself establish local authorisation or permission to provide every financial product.",
  },
  {
    question: "Can expatriates trade forex while living in Bahrain?",
    answer:
      "Expatriates may be eligible to open trading accounts depending on nationality, residence, tax status, the broker's geographical permissions and identity verification requirements. A Bahrain residence permit does not guarantee account approval.",
  },
  {
    question: "Can I open a forex account using my Bahrain CPR card?",
    answer:
      "A broker may accept a Bahrain CPR card as part of its identity verification process. Additional documentation may include a passport, proof of residence, address verification and information about the source of funds.",
  },
  {
    question: "Which forex brokers accept deposits in Bahraini dinars?",
    answer:
      "BHD payment availability varies by brokerage entity, payment provider and funding channel. A broker accepting BHD deposits may convert the payment into USD or another account currency. Confirm the actual account denomination and conversion charges.",
  },
  {
    question: "Can I use BenefitPay to deposit into a forex account?",
    answer:
      "BenefitPay provides electronic payment and transfer services in Bahrain. Its availability for forex deposits depends on the broker's authorised payment arrangements. Do not assume that a personal BenefitPay transfer is an official brokerage funding method.",
  },
  {
    question: "How much is a $500 forex deposit in Bahraini dinars?",
    answer:
      "At the reference rate of BHD 0.376 per US dollar, $500 equals approximately BHD 188.000 before exchange-rate margins, bank charges and payment processing fees.",
  },
  {
    question: "Are Islamic forex accounts available in Bahrain?",
    answer:
      "Some brokers offer swap-free account arrangements for eligible clients. Instrument coverage, holding periods, administrative charges and account restrictions vary. A swap-free label alone does not establish religious compliance.",
  },
  {
    question: "Can I trade gold and US indices from Bahrain?",
    answer:
      "Eligible clients may access gold and international index products through providers with the relevant permissions. Leveraged CFDs on gold or stock indices differ from direct ownership and involve product-specific margin and financing risks.",
  },
  {
    question: "What time does the forex market open in Bahrain?",
    answer:
      "The global retail forex trading week generally begins around midnight in Bahrain at the start of Monday during US daylight saving time, or around 1:00 am during US standard time. Exact opening and closing hours depend on the broker and instrument.",
  },
  {
    question: "Is forex trading income taxable in Bahrain?",
    answer:
      "Bahrain currently has no general personal income tax regime. However, the treatment of business activities, financial service fees, foreign tax residency and other reporting obligations must be considered separately.",
  },
  {
    question: "Does Bahrain's bank deposit protection cover forex accounts?",
    answer:
      "A brokerage trading balance should not automatically be treated as an eligible bank deposit. Protection depends on the institution, account structure, applicable rules and legal entity. Ordinary trading losses are not covered by deposit protection arrangements.",
  },
  {
    question: "How do I report an unauthorised forex broker in Bahrain?",
    answer:
      "Preserve the broker's legal details, website address, account agreements, payment receipts and written communications. Contact the relevant authorities through official channels. For disputes involving regulated financial institutions, follow the CBB complaints procedure where applicable.",
  },
];

/* =========================================================
   BAHRAIN ENGLISH COUNTRY PAGE
========================================================= */

export default async function BahrainEnglishPage() {
  const data = await getCountryV2Data("bahrain");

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
      `BHD ${formatBHD(
        broker.min_deposit! * USD_BHD_RATE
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
    "https://brokeralarab.com/en/best-brokers/bahrain";

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl + "#webpage",
        url: pageUrl,
        name: BAHRAIN_EN_TITLE,
        description: BAHRAIN_EN_DESCRIPTION,
        inLanguage: "en-BH",
        dateModified: BAHRAIN_EN_UPDATED,
        spatialCoverage: {
          "@type": "Country",
          name: "Bahrain",
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: "https://brokeralarab.com/countries/bahrain.webp",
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
            name: "Bahrain",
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
        title: BAHRAIN_EN_TITLE,
        description:
          "Compare forex and CFD brokers for traders living in Bahrain. Explore CBB regulation, international brokerage entities, trading fees, Islamic accounts, platforms and Bahraini dinar funding options, with practical guidance for both Bahraini nationals and expatriate residents.",
        mobileDescription:
          "Compare Bahrain forex brokers, CBB regulation, trading fees, Islamic accounts and BHD funding options.",
        heroImage: "/countries/bahrain.webp",
        heroImageAlt:
          "Forex broker comparison, trading platforms and financial regulation in Bahrain",
        heroImageCaption:
          "Broker Alarab's guide to forex and CFD brokerage services for Bahrain-based traders.",
        author: "Broker Alarab Editorial Team",
        updatedAt: BAHRAIN_EN_UPDATED,
      }}
      contents={contents}
      faqs={FAQS}
      sources={SOURCES}
      riskWarning="Forex and CFD trading involves substantial financial risk. Leverage can magnify losses and may result in the loss of your entire trading capital or more where negative balance protection does not apply. Broker inclusion does not establish local authorisation in Bahrain or guarantee the safety of funds or investment performance. Independently verify the contracting entity, regulatory permissions and applicable trading terms."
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
            "gold-spread-trading-costs",
            "how-much-money-to-start-forex-trading",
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
        title="How to choose a forex broker in Bahrain"
      >
        <Paragraph>
          Bahrain has an established financial services sector
          that includes conventional and Islamic banks,
          investment businesses, payment providers and
          international financial institutions. For residents
          comparing retail forex brokers, however, the presence
          of a developed financial infrastructure does not
          mean that every online trading platform operates
          under Bahraini regulation.
        </Paragraph>

        <Paragraph>
          A meaningful comparison starts with the brokerage
          entity responsible for the account. Two brokers
          offering the same trading platform can differ
          considerably in regulatory oversight, execution
          arrangements, funding costs and client protection.
        </Paragraph>

        <Table
          title="Forex broker comparison criteria for Bahrain"
          headers={["Comparison factor", "What to evaluate"]}
          rows={[
            [
              "Regulatory status",
              "Actual contracting entity and permitted financial activities",
            ],
            [
              "Bahrain eligibility",
              "Residence, nationality and geographical service restrictions",
            ],
            [
              "Funding arrangements",
              "BHD conversion, payment channels and beneficiary details",
            ],
            [
              "Trading costs",
              "Spreads, commissions, overnight financing and execution",
            ],
            [
              "Account functionality",
              "Trading platforms, instruments and reporting features",
            ],
            [
              "Withdrawal policy",
              "Processing rules, supported currencies and charges",
            ],
            [
              "Client protection",
              "Applicable safeguards and dispute resolution channels",
            ],
          ]}
        />

        <SubHeading>
          Compare the account rather than the brand alone
        </SubHeading>

        <Paragraph>
          International brokerage groups may offer different
          account conditions across jurisdictions. An account
          advertised through a global website may not have
          the same leverage, investor protections or withdrawal
          policies as an account held under another company
          within the group.
        </Paragraph>

        <Paragraph>
          Use our independent
          {" "}
          <InternalLink href="/en/brokers">
            forex broker reviews
          </InternalLink>
          {" "}and
          {" "}
          <InternalLink href="/en/compare">
            broker comparison tool
          </InternalLink>
          {" "}to examine individual providers and account
          characteristics in greater detail.
        </Paragraph>

        <Note title="Understanding the broker comparison">
          The ranked comparison is not an official register
          of CBB-licensed investment firms. Local authorisation
          must be independently established for the actual
          provider and the financial activities concerned.
        </Note>
      </ArticleSection>

      {/* =====================================================
          CBB REGULATION
      ===================================================== */}

      <ArticleSection
        id="cbb-regulation"
        title="Is forex trading legal in Bahrain? Understanding CBB regulation"
      >
        <Paragraph>
          The Central Bank of Bahrain, commonly referred to
          as the CBB, is responsible for supervising Bahrain's
          financial sector. Its regulatory mandate covers
          banking, insurance, investment business and capital
          market activities, among other financial services.
        </Paragraph>

        <Paragraph>
          Bahrain's unified regulatory structure is particularly
          relevant to forex traders. Rather than relying on
          one authority for banking and another independent
          authority for all investment activities, consumers
          should identify the appropriate CBB regulatory
          framework for the specific service they intend to use.
        </Paragraph>

        <SubHeading>
          Currency exchange versus leveraged forex trading
        </SubHeading>

        <Paragraph>
          Exchanging Bahraini dinars for US dollars through a
          bank is not the same activity as trading leveraged
          EUR/USD contracts through an online CFD broker.
          Although both involve foreign exchange, they have
          different contractual structures, risk characteristics
          and regulatory requirements.
        </Paragraph>

        <Table
          headers={["Financial activity", "Regulatory consideration"]}
          rows={[
            [
              "Currency exchange",
              "Banking or exchange-related permissions for the relevant service",
            ],
            [
              "Leveraged forex and derivatives",
              "Investment activity permissions covering the actual products",
            ],
            [
              "Investment advice",
              "Authorisation for the applicable advisory activities",
            ],
            [
              "Portfolio management",
              "Separate permissions for managing client investments",
            ],
            [
              "Payment processing",
              "Payment-related authorisation, not automatic brokerage permission",
            ],
            [
              "Crypto-asset services",
              "Applicable crypto-asset regulatory requirements",
            ],
          ]}
        />

        <SubHeading>
          What is a CBB investment business licence?
        </SubHeading>

        <Paragraph>
          The CBB Rulebook includes a dedicated volume covering
          investment business. Its authorisation framework
          distinguishes between investment firm licence
          categories and the activities that firms are allowed
          to undertake.
        </Paragraph>

        <Paragraph>
          A financial institution may be authorised to act as
          an agent, arrange transactions, provide investment
          advice or perform other specified activities. The
          existence of a licence does not establish unrestricted
          permission to offer every investment product or
          service.
        </Paragraph>

        <SubHeading>
          How to verify a Bahrain forex broker's licence
        </SubHeading>

        <ArticleList
          items={[
            "Obtain the full legal name of the company named in the account agreement.",
            "Identify the regulatory reference and licensing authority.",
            "Check the institution against the regulator's official records.",
            "Confirm that its authorised activities cover the relevant service.",
            "Compare the official company details with the broker's website and payment instructions.",
            "Contact the regulator or institution through independently verified channels if clarification is required.",
          ]}
        />

        <Paragraph>
          Our guide to
          {" "}
          <InternalLink href="/en/articles/how-to-verify-forex-broker-license">
            verifying a forex broker's licence
          </InternalLink>
          {" "}provides additional information about identifying
          legitimate financial institutions and avoiding
          misleading regulatory claims.
        </Paragraph>

        <Note title="A financial licence has a specific scope">
          A payment services licence, crypto-asset licence,
          commercial registration or regulatory sandbox
          participation should not automatically be interpreted
          as permission to provide leveraged forex trading.
        </Note>
      </ArticleSection>

      {/* =====================================================
          LOCAL VS INTERNATIONAL
      ===================================================== */}

      <ArticleSection
        id="local-vs-international"
        title="CBB-regulated brokers versus international forex brokers"
      >
        <Paragraph>
          Investors researching forex trading in Bahrain may
          encounter locally authorised investment firms,
          international brokerage groups with regional offices,
          and overseas platforms that accept applications from
          Bahrain-based residents.
        </Paragraph>

        <Paragraph>
          These arrangements should not be treated as equivalent.
          The jurisdiction of the contracting company determines
          many of the regulatory obligations, applicable client
          safeguards and potential dispute resolution channels.
        </Paragraph>

        <Table
          title="Understanding brokerage arrangements"
          headers={[
            "Brokerage arrangement",
            "Key considerations",
          ]}
          rows={[
            [
              "Locally authorised investment firm",
              "CBB licence status, permitted activities and local regulatory obligations",
            ],
            [
              "International group with Bahrain operations",
              "Whether the account is opened under the Bahrain entity or another company",
            ],
            [
              "Overseas regulated broker",
              "Foreign regulatory framework, service permissions and contractual protections",
            ],
            [
              "Introducing broker or intermediary",
              "Identity of the company receiving funds and providing the actual trading service",
            ],
          ]}
        />

        <SubHeading>
          Does an overseas licence protect a Bahrain-based trader?
        </SubHeading>

        <Paragraph>
          An international brokerage group may hold several
          licences through different subsidiaries. A UK or
          Australian licence held by one company does not
          automatically apply to clients contracted with an
          offshore subsidiary or another regional entity.
        </Paragraph>

        <Paragraph>
          The same distinction applies to financial compensation
          schemes, leverage restrictions, client money
          requirements and negative balance protection. These
          rules may differ according to the institution and
          client classification.
        </Paragraph>

        <Paragraph>
          Explore our
          {" "}
          <InternalLink href="/en/licenses">
            financial regulation and forex licence directory
          </InternalLink>
          {" "}for background information about international
          supervisory frameworks.
        </Paragraph>

        <Note title="A local office is not the same as a local trading account">
          Confirm the legal company named in the agreement.
          A Bahrain office, local phone number or regional
          representative does not establish which entity holds
          your funds or executes your transactions.
        </Note>
      </ArticleSection>

      {/* =====================================================
          EXPAT TRADING
      ===================================================== */}

      <ArticleSection
        id="expat-trading"
        title="Forex trading for expatriates living in Bahrain"
      >
        <Paragraph>
          Bahrain is home to expatriates working across
          financial services, energy, technology, hospitality
          and other industries. For internationally mobile
          residents, brokerage eligibility can involve more
          than selecting Bahrain as the current country of
          residence.
        </Paragraph>

        <Paragraph>
          A provider may consider the applicant's citizenship,
          residential address, tax residency, source of income
          and eligibility for leveraged financial products.
          These requirements can differ even between entities
          belonging to the same brokerage group.
        </Paragraph>

        <Table
          title="Documentation for Bahrain-based applicants"
          headers={["Document or information", "Typical purpose"]}
          rows={[
            [
              "Bahrain CPR card",
              "Identity verification where accepted",
            ],
            [
              "Passport",
              "Verification of identity and nationality",
            ],
            [
              "Residence documentation",
              "Evidence of lawful residence when required",
            ],
            [
              "Proof of address",
              "Confirmation of current residential address",
            ],
            [
              "Bank account details",
              "Payment ownership and withdrawal verification",
            ],
            [
              "Tax residency information",
              "Identification of relevant reporting obligations",
            ],
            [
              "Source of funds",
              "Compliance and financial crime prevention checks",
            ],
          ]}
          caption="Documentation requirements vary by institution, jurisdiction and applicant circumstances."
        />

        <SubHeading>
          Opening a forex trading account in Bahrain
        </SubHeading>

        <ArticleList
          items={[
            "Establish that the provider can lawfully offer the intended financial service.",
            "Confirm your eligibility based on residence and nationality.",
            "Review the account's contracting entity and legal disclosures.",
            "Understand the available account currencies and funding methods.",
            "Complete identity verification through the provider's official channels.",
            "Review trading costs, margin rules and withdrawal requirements.",
          ]}
        />

        <SubHeading>
          What happens if you leave Bahrain?
        </SubHeading>

        <Paragraph>
          Moving to another country may affect the brokerage
          entity that can serve you, your account eligibility
          and the products available. It may also change tax
          reporting obligations or require updated identity
          documentation.
        </Paragraph>

        <Paragraph>
          Before relocating, review the institution's change
          of residence policy and establish how open positions,
          deposits and withdrawals would be handled if your
          account requires migration or closure.
        </Paragraph>

        <Note title="Do not use an outdated residential address">
          Account eligibility and financial regulatory
          protections may depend on accurate residency
          information. Follow the broker's official procedures
          for updating your details.
        </Note>
      </ArticleSection>

      {/* =====================================================
          BHD FUNDING
      ===================================================== */}

      <ArticleSection
        id="bhd-funding"
        title="Forex deposits and withdrawals in Bahrain: BHD, BenefitPay and bank transfers"
      >
        <Paragraph>
          Funding a forex account from Bahrain involves three
          separate questions: how the money leaves the local
          bank account, which institution receives it, and
          which currency is credited to the trading balance.
        </Paragraph>

        <Paragraph>
          A payment service may allow a transaction in BHD
          while the brokerage account is denominated in USD.
          Similarly, a local transfer channel may be available
          for domestic payments without being integrated into
          a particular forex broker's official funding system.
        </Paragraph>

        <Table
          title="Funding methods to verify in Bahrain"
          headers={["Payment method", "What traders should check"]}
          rows={[
            [
              "Domestic bank transfer",
              "Beneficiary identity and approved funding arrangements",
            ],
            [
              "International wire transfer",
              "SWIFT fees, intermediary charges and settlement currency",
            ],
            [
              "Visa and Mastercard",
              "Issuing bank policy, merchant eligibility and refund rules",
            ],
            [
              "BenefitPay",
              "Official integration and identity of the recipient",
            ],
            [
              "Fawri+",
              "Domestic transfer eligibility and recognised beneficiary",
            ],
            [
              "Digital wallets",
              "Local availability, conversion costs and withdrawal restrictions",
            ],
          ]}
        />

        <SubHeading>
          Can you fund a forex trading account using BenefitPay?
        </SubHeading>

        <Paragraph>
          BenefitPay is Bahrain's electronic wallet and payment
          platform, supporting a range of local payment and
          transfer functions. Fawri+ also facilitates rapid
          domestic transfers through supported channels.
        </Paragraph>

        <Paragraph>
          Neither service should be treated as a universally
          available forex deposit method. Availability must
          be confirmed through the brokerage account's official
          funding portal and the authorised payment arrangements
          applicable to that account.
        </Paragraph>

        <SubHeading>
          Funding from a Bahrain bank account
        </SubHeading>

        <Paragraph>
          Residents may maintain accounts with institutions
          such as National Bank of Bahrain, BBK, Bahrain Islamic
          Bank or Al Salam Bank. The ability to make a transfer
          to a brokerage or payment provider depends on the
          bank's policies, the beneficiary institution and the
          applicable compliance requirements.
        </Paragraph>

        <Paragraph>
          Listing these banks does not imply an established
          payment partnership with any particular forex broker.
          International payment acceptance should be checked
          before initiating a transfer.
        </Paragraph>

        <SubHeading>
          What currency will you receive when withdrawing?
        </SubHeading>

        <Paragraph>
          A withdrawal requested in USD may arrive through
          several payment or banking intermediaries before
          being credited to a BHD account. Conversion can
          occur at the broker, payment gateway, intermediary
          bank or receiving institution, depending on the
          arrangement.
        </Paragraph>

        <Table
          headers={["Withdrawal factor", "Potential impact"]}
          rows={[
            [
              "Broker withdrawal charge",
              "Direct deduction from the requested amount",
            ],
            [
              "Intermediary bank fees",
              "Reduction in the amount reaching the local bank",
            ],
            [
              "Currency conversion",
              "Difference between reference and settlement exchange rates",
            ],
            [
              "Payment ownership checks",
              "Additional verification or processing requirements",
            ],
            [
              "Original funding method",
              "Possible restrictions on eligible withdrawal routes",
            ],
          ]}
        />

        <Note title="Check the recipient before sending money">
          Do not interpret a request to transfer money to a
          personal bank account or BenefitPay number as evidence
          of an authorised brokerage funding arrangement.
          Verify payment details independently through the
          institution's official channels.
        </Note>
      </ArticleSection>

      {/* =====================================================
          MINIMUM DEPOSIT
      ===================================================== */}

      {deposits.length > 0 && (
        <ArticleSection
          id="minimum-deposit"
          title="Forex broker minimum deposits in Bahraini dinars"
        >
          <Paragraph>
            International brokers commonly publish minimum
            deposit requirements in US dollars. The table below
            converts the available broker minimums into
            approximate Bahraini dinar equivalents using the
            reference rate of BHD 0.376 per USD.
          </Paragraph>

          <Table
            headers={[
              "Forex broker",
              "Minimum deposit",
              "Approximate BHD",
            ]}
            rows={deposits}
            caption="Illustrative currency conversion only. Actual funding requirements and charges depend on the account, entity and payment method."
          />

          <Paragraph>
            A broker's minimum deposit is an account access
            requirement, not a recommendation about suitable
            trading capital. Position size, margin,
            transaction costs and potential losses must be
            assessed separately.
          </Paragraph>

          <Paragraph>
            See our guide to
            {" "}
            <InternalLink href="/en/articles/how-much-money-to-start-forex-trading">
              how much money is needed to start forex trading
            </InternalLink>
            {" "}for an educational explanation of capital
            requirements and trading costs.
          </Paragraph>
        </ArticleSection>
      )}

      {/* =====================================================
          CURRENCY CONVERSION
      ===================================================== */}

      <ArticleSection
        id="currency-conversion"
        title="Understanding BHD and USD conversion costs for forex accounts"
      >
        <Paragraph>
          The Bahraini dinar is pegged to the US dollar at
          a reference exchange rate of approximately BHD
          0.376 per USD. This corresponds to around USD
          2.6596 for one Bahraini dinar before transaction
          expenses.
        </Paragraph>

        <Paragraph>
          The currency peg provides a stable reference for
          calculating USD-denominated account balances, but
          it does not eliminate payment conversion margins,
          transfer fees or intermediary bank charges.
        </Paragraph>

        <Table
          title="BHD purchasing power at the reference exchange rate"
          headers={["Bahraini dinars", "Approximate US dollars"]}
          rows={[
            ["BHD 25", "$66.49"],
            ["BHD 50", "$132.98"],
            ["BHD 100", "$265.96"],
            ["BHD 250", "$664.89"],
            ["BHD 500", "$1,329.79"],
            ["BHD 1,000", "$2,659.57"],
          ]}
          caption="Approximate conversion at USD 1 = BHD 0.376, excluding transaction expenses."
        />

        <SubHeading>
          Funding in BHD is not necessarily a BHD trading account
        </SubHeading>

        <Paragraph>
          The deposit currency describes the currency used to
          make a payment. The account base currency determines
          how account balances, margin and financial results
          are displayed. These currencies may be different.
        </Paragraph>

        <Paragraph>
          For example, a trader may submit a BHD payment from
          a local bank while holding a USD-denominated MetaTrader
          account. The payment is converted before or during
          settlement, subject to the relevant exchange rate
          and charges.
        </Paragraph>

        <SubHeading>
          Why fixed transfer fees matter for smaller deposits
        </SubHeading>

        <Paragraph>
          A fixed bank fee has a greater proportional effect on
          a small transfer than on a larger one. This can be
          particularly relevant when comparing international
          wire transfers with alternative funding methods.
        </Paragraph>

        <Table
          title="Illustrative effect of a BHD 5 transfer charge"
          headers={["Transfer amount", "Fee", "Effective cost"]}
          rows={[
            ["BHD 50", "BHD 5", "10%"],
            ["BHD 100", "BHD 5", "5%"],
            ["BHD 250", "BHD 5", "2%"],
            ["BHD 500", "BHD 5", "1%"],
            ["BHD 1,000", "BHD 5", "0.5%"],
          ]}
          caption="Hypothetical fixed fee for educational purposes only. It is not a published fee from any Bahrain bank or broker."
        />

        <Paragraph>
          Assess the complete payment cost rather than the
          advertised broker deposit charge. A broker may
          describe funding as commission-free while external
          banks or payment providers still apply charges.
        </Paragraph>

        <Note title="Currency stability does not remove trading risk">
          A USD-denominated account funded from BHD remains
          exposed to the risks of its open positions. The
          Bahraini dinar's exchange-rate arrangement does not
          prevent losses in forex, gold, oil or equity CFDs.
        </Note>
      </ArticleSection>

      {/* =====================================================
          BROKER EXECUTION
      ===================================================== */}

      <ArticleSection
        id="broker-execution"
        title="Forex broker execution models and counterparty risk in Bahrain"
      >
        <Paragraph>
          Understanding how a transaction is executed is
          particularly relevant when comparing regulated
          investment businesses. The CBB investment business
          framework makes distinctions between financial
          activities such as dealing as agent and dealing
          as principal.
        </Paragraph>

        <Paragraph>
          Retail forex terminology frequently includes ECN,
          STP and market maker account labels. These descriptions
          may provide information about elements of the trading
          arrangement, but they do not independently establish
          the provider's legal role.
        </Paragraph>

        <Table
          headers={["Execution concept", "Practical significance"]}
          rows={[
            [
              "Dealing as agent",
              "Transactions are conducted on behalf of a client within applicable permissions",
            ],
            [
              "Dealing as principal",
              "The institution may enter the transaction on its own account",
            ],
            [
              "Liquidity arrangements",
              "External counterparties may contribute to pricing or execution",
            ],
            [
              "Order execution policy",
              "Describes how orders are handled under different market conditions",
            ],
            [
              "Counterparty exposure",
              "Depends on the contractual structure and responsible institution",
            ],
          ]}
        />

        <SubHeading>
          What execution quality means in practice
        </SubHeading>

        <Paragraph>
          A quoted spread is not the only factor affecting the
          execution price. During volatile conditions, an order
          may be filled at a price different from the one
          requested. Available liquidity, order type and
          execution policies can all influence the outcome.
        </Paragraph>

        <ArticleList
          items={[
            "Review whether market orders are subject to positive and negative slippage.",
            "Check how stop orders behave during price gaps.",
            "Understand whether the broker quotes its own prices or uses external pricing arrangements.",
            "Review the policy covering rejected orders and requotes.",
            "Compare execution conditions across different instruments and market environments.",
          ]}
        />

        <Paragraph>
          A demonstration account can help a user understand
          order placement and platform functionality. However,
          demonstration pricing and execution may not reproduce
          every condition experienced in a live account.
        </Paragraph>

        <Note title="ECN and STP are not regulatory licences">
          Execution labels should be assessed alongside the
          provider's authorisation, customer agreement,
          execution policy and actual trading conditions.
        </Note>
      </ArticleSection>

      {/* =====================================================
          TRADING FEES
      ===================================================== */}

      <ArticleSection
        id="trading-fees"
        title="Comparing forex spreads, commissions and trading fees in Bahrain"
      >
        <Paragraph>
          The total cost of a forex account includes both
          transaction-related expenses and other charges
          associated with maintaining and funding the account.
          Traders comparing headline spreads without considering
          commissions or financing may underestimate the
          overall cost.
        </Paragraph>

        <Table
          headers={["Cost component", "When it can apply"]}
          rows={[
            ["Spread", "Difference between bid and ask prices"],
            ["Commission", "Opening, closing or both sides of a transaction"],
            ["Overnight financing", "Holding eligible positions beyond rollover"],
            ["Currency conversion", "Funding, withdrawal or settlement in another currency"],
            ["Inactivity fees", "Periods without qualifying account activity"],
            ["Payment charges", "Deposits, withdrawals or banking services"],
          ]}
        />

        <SubHeading>
          Comparing Standard and Raw Spread accounts
        </SubHeading>

        <Paragraph>
          Standard accounts commonly incorporate more of the
          transaction cost into the spread, while raw spread
          accounts may publish tighter spreads and charge a
          separate commission.
        </Paragraph>

        <Table
          title="Hypothetical cost of ten EUR/USD round-trip trades"
          headers={[
            "Cost component",
            "Standard account",
            "Raw account",
          ]}
          rows={[
            ["Position size per trade", "0.10 lot", "0.10 lot"],
            ["Illustrative spread", "1.4 pips", "0.3 pips"],
            ["Spread cost per trade", "$1.40", "$0.30"],
            ["Round-trip commission per trade", "$0", "$0.70"],
            ["Total cost per trade", "$1.40", "$1.00"],
            ["Cost of ten trades", "$14.00", "$10.00"],
            ["Approximate BHD equivalent", "BHD 5.264", "BHD 3.760"],
          ]}
          caption="Hypothetical costs for EUR/USD positions of 10,000 units, excluding financing, slippage and conversion differences. Not actual broker pricing."
        />

        <Paragraph>
          The example demonstrates how recurring transaction
          costs can accumulate. It does not establish that raw
          spread accounts are always cheaper, since average
          spreads, commissions and execution conditions vary.
        </Paragraph>

        <Paragraph>
          Review our
          {" "}
          <InternalLink href="/en/articles/standard-vs-raw-spread">
            Standard vs Raw Spread comparison
          </InternalLink>
          {" "}and
          {" "}
          <InternalLink href="/en/articles/fixed-vs-variable-spread">
            fixed vs variable spread guide
          </InternalLink>
          {" "}for a detailed explanation of common account
          pricing structures.
        </Paragraph>

        <Paragraph>
          You can also use the
          {" "}
          <InternalLink href="/en/tools/pip-calculator">
            forex pip calculator
          </InternalLink>
          {" "}and browse our
          {" "}
          <InternalLink href="/en/compare-accounts">
            trading account comparison tool
          </InternalLink>
          {" "}to assess account features on a more consistent
          basis.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          PLATFORMS
      ===================================================== */}

      <ArticleSection
        id="platforms"
        title="Best forex trading platforms for Bahrain-based traders"
      >
        <Paragraph>
          MetaTrader 4, MetaTrader 5, cTrader and proprietary
          trading applications are among the platform types
          offered by international forex and CFD providers.
          The available platform depends on the broker, legal
          entity and account structure.
        </Paragraph>

        <Table
          title="Forex platform comparison"
          headers={["Trading platform", "Features to consider"]}
          rows={[
            [
              "MetaTrader 4",
              "Forex charting, Expert Advisors and standard order management",
            ],
            [
              "MetaTrader 5",
              "Multi-asset functionality, additional timeframes and trading tools",
            ],
            [
              "cTrader",
              "Execution controls, charting and automated trading functionality",
            ],
            [
              "TradingView",
              "Advanced charting and broker connectivity where supported",
            ],
            [
              "Proprietary applications",
              "Integrated execution, account reporting and payment management",
            ],
          ]}
        />

        <SubHeading>
          Platform compatibility and account management
        </SubHeading>

        <Paragraph>
          For traders managing an account from Bahrain,
          platform selection may involve mobile access,
          downloadable transaction records, language
          preferences and the availability of account security
          features.
        </Paragraph>

        <ArticleList
          items={[
            "Check desktop, web and mobile platform availability.",
            "Confirm that the instruments you intend to research are available.",
            "Review minimum position sizes and contract specifications.",
            "Check how the platform displays margin and account equity.",
            "Assess order modification and risk-control functionality.",
            "Identify account statement and transaction export options.",
          ]}
        />

        <Paragraph>
          For further platform analysis, read our comparison
          of
          {" "}
          <InternalLink href="/en/articles/mt5-vs-ctrader">
            MetaTrader 5 vs cTrader
          </InternalLink>
          {" "}and review the platforms supported by the specific
          trading accounts you are comparing.
        </Paragraph>

        <Note title="Platform availability does not prove broker authorisation">
          Software providers and financial regulators perform
          different roles. A recognised trading platform is
          not a substitute for verifying the company responsible
          for the account.
        </Note>
      </ArticleSection>

      {/* =====================================================
          ISLAMIC ACCOUNTS
      ===================================================== */}

      <ArticleSection
        id="islamic-accounts"
        title="Islamic and swap-free forex accounts in Bahrain"
      >
        <Paragraph>
          Bahrain has a long-established Islamic finance sector,
          and some forex traders specifically look for accounts
          that do not apply conventional overnight swap charges
          to eligible positions.
        </Paragraph>

        <Paragraph>
          Swap-free arrangements can differ considerably between
          providers. Some apply an exemption to selected
          instruments, while others introduce alternative
          administrative charges after a specified period.
        </Paragraph>

        <Table
          title="Swap-free account conditions to compare"
          headers={["Account condition", "Relevant question"]}
          rows={[
            [
              "Eligibility",
              "Is the swap-free option available to Bahrain residents?",
            ],
            [
              "Instrument coverage",
              "Are forex, gold and other CFDs included?",
            ],
            [
              "Holding period",
              "Does the exemption expire after a given number of days?",
            ],
            [
              "Alternative fees",
              "Are administration or financing-related charges applied?",
            ],
            [
              "Pricing",
              "Are spreads or commissions different from the normal account?",
            ],
            [
              "Cancellation rules",
              "Under what circumstances can the arrangement be withdrawn?",
            ],
          ]}
        />

        <Paragraph>
          Using an Islamic bank account to fund a broker does
          not establish that the underlying forex or CFD
          transactions meet an individual's religious
          requirements. The instrument and account structure
          need to be assessed separately.
        </Paragraph>

        <Paragraph>
          Our guide to
          {" "}
          <InternalLink href="/en/articles/forex-swap-fees-calculation">
            forex swap fees and how they are calculated
          </InternalLink>
          {" "}explains overnight financing, rollover and the
          potential impact of holding positions over multiple
          trading days.
        </Paragraph>

        <Note title="Swap-free does not mean cost-free">
          Spreads, commissions, payment charges and alternative
          administration fees may still apply. This comparison
          does not provide a religious ruling on the suitability
          of particular financial products.
        </Note>
      </ArticleSection>

      {/* =====================================================
          FINANCIAL MARKETS
      ===================================================== */}

      <ArticleSection
        id="markets"
        title="Forex, gold and international financial markets available from Bahrain"
      >
        <Paragraph>
          International brokerage platforms can provide exposure
          to currency pairs, precious metals, energy products,
          stock indices and individual company shares. The
          exact product range depends on the institution's
          permissions and the account's eligibility conditions.
        </Paragraph>

        <Table
          headers={[
            "Market",
            "Common examples",
            "Key considerations",
          ]}
          rows={[
            [
              "Foreign exchange",
              "EUR/USD, GBP/USD, USD/JPY",
              "Liquidity, spreads and leverage",
            ],
            [
              "Precious metals",
              "Gold and silver",
              "Contract size, volatility and financing",
            ],
            [
              "Energy",
              "Brent and WTI crude oil",
              "Contract structure and rollover",
            ],
            [
              "US equity indices",
              "US30, US500, NAS100",
              "Market sessions and contract specifications",
            ],
            [
              "International shares",
              "US and European companies",
              "Direct ownership versus derivative exposure",
            ],
            [
              "Bahrain-listed securities",
              "Local listed companies",
              "Local market access and settlement",
            ],
          ]}
        />

        <SubHeading>
          Trading major currency pairs from Bahrain
        </SubHeading>

        <Paragraph>
          Although Bahraini residents may fund accounts using
          BHD, international forex platforms commonly focus
          on major and minor currency pairs rather than
          offering every Gulf currency as a leveraged trading
          instrument.
        </Paragraph>

        <Paragraph>
          The dinar's peg to the dollar does not eliminate
          price exposure to other currencies. EUR/USD,
          GBP/USD and USD/JPY continue to respond to economic
          developments, interest rate expectations and global
          capital flows.
        </Paragraph>

        <SubHeading>
          Gold trading in Bahrain
        </SubHeading>

        <Paragraph>
          Gold CFDs allow eligible traders to obtain exposure
          to gold price movements without necessarily owning
          physical bullion. Their trading characteristics
          depend on contract size, margin requirements, quoted
          spreads and financing rules.
        </Paragraph>

        <Paragraph>
          Gold is frequently quoted in US dollars per troy
          ounce. A Bahrain-based trader may therefore need to
          understand how a USD-denominated profit or loss
          translates into BHD.
        </Paragraph>

        <Table
          title="Illustrative XAU/USD spread cost"
          headers={["Contract exposure", "Example spread cost"]}
          rows={[
            ["1 ounce", "$0.30"],
            ["10 ounces", "$3.00"],
            ["100 ounces", "$30.00"],
          ]}
          caption="Assumes a hypothetical $0.30 price spread per ounce. Contract specifications vary by broker and instrument."
        />

        <Paragraph>
          Explore our
          {" "}
          <InternalLink href="/en/articles/gold-trading-for-beginners">
            gold trading guide
          </InternalLink>
          {" "}and detailed explanation of
          {" "}
          <InternalLink href="/en/articles/gold-spread-trading-costs">
            XAU/USD spreads and trading costs
          </InternalLink>
          {" "}for further educational examples.
        </Paragraph>

        <SubHeading>
          Crude oil and US stock indices
        </SubHeading>

        <Paragraph>
          Energy prices are relevant to economic developments
          across the Gulf region. However, trading oil CFDs
          involves a financial derivative rather than ownership
          of physical crude oil.
        </Paragraph>

        <Paragraph>
          Some brokerage platforms also offer instruments
          referencing the Dow Jones, Nasdaq and S&amp;P 500.
          Contract values, trading sessions and financing
          arrangements can differ between providers.
        </Paragraph>

        <Paragraph>
          See our guide to
          {" "}
          <InternalLink href="/en/articles/how-to-trade-us30">
            trading the US30 index
          </InternalLink>
          {" "}for an explanation of index CFD specifications
          and risk considerations.
        </Paragraph>

        <SubHeading>
          Bahrain Bourse versus international CFD markets
        </SubHeading>

        <Paragraph>
          Investors looking to own securities listed on Bahrain
          Bourse require access through the appropriate
          authorised market channels. This is different from
          trading CFDs that track international share prices
          or stock indices.
        </Paragraph>

        <Paragraph>
          Our guide to
          {" "}
          <InternalLink href="/en/articles/stocks-vs-cfds">
            stocks versus CFDs
          </InternalLink>
          {" "}explains the differences in ownership, leverage
          and financial exposure.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          MARKET HOURS
      ===================================================== */}

      <ArticleSection
        id="market-hours"
        title="Forex market hours in Bahrain and US trading sessions"
      >
        <Paragraph>
          Bahrain observes Arabia Standard Time, UTC+3,
          throughout the year. Local clocks do not follow the
          seasonal daylight saving changes applied in London
          and New York.
        </Paragraph>

        <Paragraph>
          As a result, international session opening times
          shift relative to Manama time during the year.
          Traders should also distinguish between the regular
          hours of an underlying exchange and the longer
          dealing hours available for some CFD products.
        </Paragraph>

        <Table
          title="International market sessions in Bahrain local time"
          headers={[
            "Market session",
            "Relevant summer time",
            "Relevant winter time",
          ]}
          mobileStack
          rows={[
            [
              "London forex session",
              "10:00 am–7:00 pm",
              "11:00 am–8:00 pm",
            ],
            [
              "New York forex session",
              "3:00 pm–12:00 am",
              "4:00 pm–1:00 am",
            ],
            [
              "NYSE regular session",
              "4:30 pm–11:00 pm",
              "5:30 pm–12:00 am",
            ],
            [
              "London–New York overlap",
              "3:00 pm–7:00 pm",
              "4:00 pm–8:00 pm",
            ],
          ]}
          caption="Indicative forex session conventions and regular NYSE trading hours. UK and US daylight saving changes do not always occur on the same dates."
        />

        <SubHeading>
          When does the forex trading week begin in Bahrain?
        </SubHeading>

        <Paragraph>
          Retail forex trading generally resumes around the
          start of Monday in Bahrain. During US daylight
          saving time, this is approximately midnight, while
          during US standard time it is approximately 1:00 am,
          depending on the provider's schedule.
        </Paragraph>

        <Paragraph>
          Weekly market closures, holiday schedules and daily
          maintenance periods can affect the availability of
          individual trading instruments.
        </Paragraph>

        <SubHeading>
          US economic announcements in Bahrain time
        </SubHeading>

        <Paragraph>
          Major US economic releases scheduled at 8:30 am
          Eastern Time typically occur at 3:30 pm in Bahrain
          during US daylight saving time or 4:30 pm during
          US standard time.
        </Paragraph>

        <Paragraph>
          These releases may influence currency prices, gold,
          equity indices and other financial markets.
          Increased volatility can also contribute to wider
          spreads, price gaps and execution differences.
        </Paragraph>

        <SubHeading>
          Local Bahrain Bourse trading hours
        </SubHeading>

        <Paragraph>
          Bahrain Bourse generally operates from Sunday to
          Thursday, with continuous trading from 9:30 am to
          1:00 pm, followed by closing-related stages through
          1:15 pm under its published schedule. Holidays and
          special arrangements may modify these hours.
        </Paragraph>

        <Paragraph>
          Use our
          {" "}
          <InternalLink href="/en/tools/market-hours">
            global financial market hours tool
          </InternalLink>
          {" "}and
          {" "}
          <InternalLink href="/en/articles/new-york-forex-session">
            New York forex session guide
          </InternalLink>
          {" "}to explore session timing and market activity.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          TAXATION
      ===================================================== */}

      <ArticleSection
        id="taxation"
        title="Is forex trading taxable in Bahrain?"
      >
        <Paragraph>
          Bahrain currently has no general personal income
          tax regime. Professional tax references identify
          personal capital gains and investment income as
          generally outside the scope of personal income
          taxation under the existing framework.
        </Paragraph>

        <Paragraph>
          This does not mean that every financial activity
          or every Bahrain-based investor has identical tax
          treatment. The classification of an activity, use
          of a corporate structure and obligations arising
          in another jurisdiction may affect the outcome.
        </Paragraph>

        <SubHeading>
          VAT and financial service charges
        </SubHeading>

        <Paragraph>
          Bahrain applies a standard VAT rate of 10%.
          Financial services have specific VAT rules, under
          which certain services may be exempt subject to
          the relevant conditions, while others may be
          taxable.
        </Paragraph>

        <Paragraph>
          VAT treatment of a financial service should not be
          confused with personal taxation of a profitable
          forex position. Trading commissions, advisory fees
          and other charges must be considered according to
          their applicable classification and place of supply.
        </Paragraph>

        <SubHeading>
          Tax considerations for internationally mobile residents
        </SubHeading>

        <Paragraph>
          Expatriates may have reporting obligations or
          continuing tax ties outside Bahrain. Citizenship,
          tax residence, previous residence and business
          arrangements can all be relevant under the rules
          of other jurisdictions.
        </Paragraph>

        <ArticleList
          items={[
            "Retain annual brokerage account statements.",
            "Keep records of deposits and withdrawals.",
            "Document currency conversions and transaction charges.",
            "Maintain records of realised trading results.",
            "Establish whether foreign tax reporting rules apply to your circumstances.",
          ]}
        />

        <Note title="Individual tax treatment requires separate assessment">
          This guide describes the general framework and does
          not determine personal tax liability. Consult the
          National Bureau for Revenue or an appropriately
          qualified tax professional for individual questions.
        </Note>
      </ArticleSection>

      {/* =====================================================
          CLIENT PROTECTION
      ===================================================== */}

      <ArticleSection
        id="client-protection"
        title="Client money protection and how to identify unsafe forex brokers"
      >
        <Paragraph>
          Regulatory authorisation is an important part of
          broker due diligence, but it does not eliminate
          market risk or establish that every client receives
          identical protections. The applicable safeguards
          depend on the contracting company, products,
          account classification and regulatory rules.
        </Paragraph>

        <Table
          title="Client protection checklist"
          headers={["Protection factor", "What to establish"]}
          rows={[
            [
              "Client money arrangements",
              "How and where trading funds are held",
            ],
            [
              "Asset segregation",
              "Applicable separation requirements and account structure",
            ],
            [
              "Negative balance protection",
              "Eligibility, exclusions and relevant contractual conditions",
            ],
            [
              "Compensation arrangements",
              "Whether a scheme applies and what losses it covers",
            ],
            [
              "Dispute resolution",
              "Internal complaints process and relevant external channels",
            ],
            [
              "Account security",
              "Identity checks and available authentication safeguards",
            ],
          ]}
        />

        <SubHeading>
          Are forex account balances protected as bank deposits?
        </SubHeading>

        <Paragraph>
          A forex brokerage balance should not automatically
          be considered an eligible bank deposit. Even when
          client funds are held through a banking arrangement,
          the legal nature of the account and applicable
          protection rules may differ.
        </Paragraph>

        <Paragraph>
          Deposit protection, compensation arrangements and
          client money segregation are also different concepts.
          None should be assumed to reimburse ordinary losses
          resulting from adverse market movements.
        </Paragraph>

        <SubHeading>
          Warning signs of unauthorised trading services
        </SubHeading>

        <ArticleList
          items={[
            "Guaranteed forex returns or promises of risk-free trading.",
            "Payment requests directed to personal bank accounts.",
            "Unverified BenefitPay recipients presented as broker payment agents.",
            "Websites impersonating legitimate regulated institutions.",
            "Pressure to deposit before reviewing account documentation.",
            "Requests to disclose banking verification codes or passwords.",
            "Unexplained payments supposedly required to unlock withdrawals.",
          ]}
        />

        <Paragraph>
          Review our guide to
          {" "}
          <InternalLink href="/en/articles/how-to-detect-scam-brokers">
            identifying scam forex brokers
          </InternalLink>
          {" "}for additional information about misleading
          licensing claims and financial fraud warning signs.
        </Paragraph>

        <SubHeading>
          How to complain about a forex broker in Bahrain
        </SubHeading>

        <Paragraph>
          The CBB publishes procedures for complaints involving
          financial institutions within its jurisdiction.
          Consumers should ordinarily submit a formal complaint
          to the responsible institution first and retain
          records of the correspondence and response.
        </Paragraph>

        <Paragraph>
          If the issue remains unresolved, the complaint may
          be escalated through applicable official channels.
          Accounts contracted with overseas institutions may
          require a different process involving a foreign
          regulator or dispute resolution body.
        </Paragraph>

        <Paragraph>
          Our guide to
          {" "}
          <InternalLink href="/en/articles/how-to-file-forex-broker-complaint">
            filing a complaint against a forex broker
          </InternalLink>
          {" "}explains documentation and practical steps
          for addressing financial service disputes.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          RISK CONTROLS
      ===================================================== */}

      <ArticleSection
        id="risk-controls"
        title="Forex leverage, margin and risk management in Bahrain"
      >
        <Paragraph>
          Leverage allows a trader to obtain financial exposure
          greater than the amount allocated as margin.
          Although it reduces the initial margin required
          for a given exposure, it does not reduce the
          potential market loss associated with that exposure.
        </Paragraph>

        <SubHeading>
          Understanding margin in a USD-denominated account
        </SubHeading>

        <Paragraph>
          Consider a hypothetical financial exposure of
          USD 20,000. Its approximate reference value is
          BHD 7,520. The required initial margin varies
          according to the leverage ratio and applicable
          product rules.
        </Paragraph>

        <Table
          title="Illustrative margin requirements"
          headers={[
            "Hypothetical leverage",
            "Required margin in USD",
            "Approximate BHD",
          ]}
          rows={[
            ["1:20", "$1,000", "BHD 376.000"],
            ["1:50", "$400", "BHD 150.400"],
            ["1:100", "$200", "BHD 75.200"],
            ["1:200", "$100", "BHD 37.600"],
          ]}
          caption="Illustration for a fixed USD 20,000 exposure. These are mathematical examples, not a statement of permitted retail leverage in Bahrain."
        />

        <Paragraph>
          Regardless of the margin requirement, a 1% adverse
          price movement on the same fixed exposure represents
          an illustrative USD 200 loss, or approximately
          BHD 75.200, before trading expenses.
        </Paragraph>

        <Paragraph>
          Actual losses and liquidation outcomes depend on
          instrument characteristics, available account equity,
          execution prices and the broker's margin close-out
          arrangements.
        </Paragraph>

        <SubHeading>
          Free forex trading calculators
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
                key="leverage"
                href="/en/tools/leverage-calculator"
              >
                Forex leverage calculator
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
                title: "Leverage calculator",
                href: "/en/tools/leverage-calculator",
                icon: "scale",
              },
            ]}
          />
        </div>

        <Paragraph>
          These calculators are educational tools for
          understanding position size, financial exposure
          and margin requirements. They cannot predict
          market movements or guarantee that a stop order
          will execute at its requested price.
        </Paragraph>

        <Paragraph>
          Read our explanation of
          {" "}
          <InternalLink href="/en/articles/high-leverage-trading-risks">
            high-leverage trading risks
          </InternalLink>
          {" "}and visit our
          {" "}
          <InternalLink href="/en/learn-trading">
            forex trading education section
          </InternalLink>
          {" "}for further information about trading mechanics,
          financial instruments and risk management.
        </Paragraph>
      </ArticleSection>
    </CountryLayout>
  );
}