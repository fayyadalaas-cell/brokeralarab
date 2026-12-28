import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ArticleSection,
  SubHeading,
  Paragraph,
  Note,
} from "@/app/components/editorial/ArticleComponents";

import CountryLayout from "../CountryLayout";
import BrokerRanking from "../components/BrokerRanking";
import AccountComparison from "../components/AccountComparison";
import CountryTopThree from "../components/CountryTopThree";
import CountryDataTable from "../components/CountryDataTable";
import CountryRelatedArticles from "../components/CountryRelatedArticles";

import { getCountryV2Data } from "../lib/getCountryData";

/* =========================================================
   KENYA — ENGLISH COUNTRY PAGE V2

   Preserve existing published English SEO metadata,
   canonical URL, slug and original publication date.
========================================================= */

export const KENYA_EN_TITLE =
  "Best Forex Brokers in Kenya 2027";

export const KENYA_EN_DOCUMENT_TITLE =
  "Best Forex Brokers in Kenya 2027 | Broker Alarab";

// Editorial description.
// Preserve existing route Meta Description.

export const KENYA_EN_DESCRIPTION =
  "Compare the best forex brokers in Kenya for 2027, including CMA-regulated brokers, M-Pesa funding, KES trading accounts, spreads, commissions, platforms and local trading conditions.";

export const KENYA_EN_UPDATED = "2026-12-28";

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const CONTENTS = [
  { id: "top-brokers", label: "Best forex brokers in Kenya" },
  { id: "compare-accounts", label: "Compare forex trading accounts" },
  { id: "cma-regulation", label: "CMA-regulated forex brokers in Kenya" },
  { id: "broker-license-types", label: "Dealing vs Non-Dealing forex brokers" },
  { id: "mpesa-funding", label: "M-Pesa deposits and withdrawals" },
  { id: "kes-accounts", label: "Forex brokers with KES trading accounts" },
  { id: "minimum-deposit", label: "Minimum deposits in Kenyan Shillings" },
  { id: "trading-costs", label: "Low-spread and ECN forex accounts" },
  { id: "leverage-rules", label: "Forex leverage rules in Kenya" },
  { id: "trading-platforms", label: "Forex trading platforms and apps" },
  { id: "islamic-accounts", label: "Islamic forex trading accounts" },
  { id: "trading-hours", label: "Forex trading hours in Kenya" },
  { id: "kenya-shilling", label: "USD/KES and international financial markets" },
  { id: "forex-tax", label: "Forex trading taxes in Kenya" },
  { id: "investor-protection", label: "Investor protection and CMA complaints" },
  { id: "broker-selection", label: "How we compare Kenyan forex brokers" },
  { id: "faq", label: "Frequently asked questions" },
  { id: "official-sources", label: "Official sources" },
];

/* =========================================================
   CMA LICENCE REFERENCE DATA

   Editorial reference checked against CMA's public
   register on 28 December 2026.

   This does not determine broker rankings.
   Rankings and account data remain dynamic.
========================================================= */

const KENYAN_LICENSES = [
  {
    slug: "pepperstone",
    name: "Pepperstone",
    entity: "Pepperstone Markets Kenya Limited",
    license: "128",
    type: "Non-Dealing",
  },
  {
    slug: "exness",
    name: "Exness",
    entity: "Exness KE Limited",
    license: "162",
    type: "Non-Dealing",
  },
  {
    slug: "ic-markets",
    name: "IC Markets",
    entity: "IC Markets (KE) Limited",
    license: "199",
    type: "Non-Dealing",
  },
  {
    slug: "fp-markets",
    name: "FP Markets",
    entity: "FP Markets Limited",
    license: "193",
    type: "Non-Dealing",
  },
  {
    slug: "hfm",
    name: "HFM",
    entity: "HFM Investments Limited",
    license: "155",
    type: "Non-Dealing",
  },
  {
    slug: "capital-com",
    name: "Capital.com",
    entity: "CC Kenya Securities Limited",
    license: "244",
    type: "Dealing",
  },
  {
    slug: "xm",
    name: "XM",
    entity: "TPXMGLOBAL Kenya Limited",
    license: "233",
    type: "Non-Dealing",
  },
  {
    slug: "avatrade",
    name: "AvaTrade",
    entity: "Ava Trade Kenya Limited",
    license: "262",
    type: "Non-Dealing",
  },
  {
    slug: "admirals",
    name: "Admirals",
    entity: "Admirals KE Limited",
    license: "178",
    type: "Non-Dealing",
  },
  {
    slug: "scope-markets",
    name: "Scope Markets",
    entity: "SCFM Limited",
    license: "123",
    type: "Non-Dealing",
  },
  {
    slug: "fxpesa",
    name: "FXPesa",
    entity: "EGM Securities Limited",
    license: "107",
    type: "Non-Dealing",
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
    name: "Capital Markets Authority Kenya (CMA)",
    url: "https://www.cma.or.ke/",
    description:
      "Official information on licensed online forex brokers, capital market regulations, investor protection, market conduct and complaints.",
  },
  {
    name: "Kenya Revenue Authority (KRA)",
    url: "https://www.kra.go.ke/",
    description:
      "Official information on Kenyan income taxation, tax residency, individual tax obligations and financial record requirements.",
  },
];

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQS = [
  {
    question: "What are the best forex brokers in Kenya in 2027?",
    answer:
      "A Kenya-specific broker comparison should examine the relevant CMA licence, contracting legal entity, trading costs, account currencies, available platforms, M-Pesa arrangements and investor protection. Broker Alarab presents country-specific broker ratings and account comparisons using its research database.",
  },
  {
    question: "Is forex trading legal in Kenya?",
    answer:
      "Kenya has an established regulatory framework for licensed online foreign exchange brokers under the Capital Markets Authority. The Capital Markets (Online Foreign Exchange Trading) Regulations, 2017, and subsequent amendments regulate relevant brokerage activities. Providers must operate within their authorised permissions.",
  },
  {
    question: "Which forex brokers are regulated by CMA Kenya?",
    answer:
      "The CMA public register includes local entities associated with Pepperstone, Exness, IC Markets, FP Markets, HFM, Capital.com and several other brokerage groups. The precise legal company and current licence category should be checked directly through the official register.",
  },
  {
    question: "What is the difference between a dealing and non-dealing forex broker?",
    answer:
      "A dealing online forex broker may act as principal and market maker within its regulatory permissions. A non-dealing broker acts as an intermediary without undertaking market-making activities under that licence. Both licence categories are subject to CMA requirements.",
  },
  {
    question: "Does Exness have a CMA licence in Kenya?",
    answer:
      "Exness KE Limited appears in the CMA register as a non-dealing online foreign exchange broker under licence number 162. Accounts held with other companies in the Exness group are not automatically covered by the Kenyan licence.",
  },
  {
    question: "Is Capital.com regulated in Kenya?",
    answer:
      "CC Kenya Securities Limited, trading as Capital.com, appears in the CMA register as a dealing online foreign exchange broker under licence number 244. The licence applies to the specified Kenyan legal entity.",
  },
  {
    question: "Which forex brokers accept M-Pesa in Kenya?",
    answer:
      "Several locally licensed providers publish information concerning M-Pesa funding. Examples include Exness Kenya and Capital.com Kenya. Availability, transaction limits, withdrawal conditions and fees depend on the specific verified account and payment arrangement.",
  },
  {
    question: "Can I open a forex account in Kenyan Shillings?",
    answer:
      "Some providers support KES as an actual account currency. Exness's published currency documentation specifically includes KES for its Kenyan entity. However, accepting KES deposits does not necessarily mean that the trading account itself is denominated in Kenyan Shillings.",
  },
  {
    question: "Can CMA-regulated forex brokers offer USD/KES trading?",
    answer:
      "Regulation 16(4) of the Capital Markets (Online Foreign Exchange Trading) Regulations, 2017 prohibits licensed online forex brokers from offering currency pairs involving the Kenya Shilling and binary options. This is separate from lawful KES currency conversion and account funding.",
  },
  {
    question: "What is the maximum forex leverage in Kenya?",
    answer:
      "Regulation 19 of the 2017 online forex regulations establishes a ceiling of 400 times the client's deposit and permits CMA to revise the ratio through circulars. Actual leverage may be lower depending on the broker, product, account conditions and applicable regulatory requirements.",
  },
  {
    question: "Can I start forex trading with KSh 1,000?",
    answer:
      "Published minimum deposits vary by broker and account category. A low deposit threshold does not determine appropriate capital, contract exposure or financial suitability. Leveraged products can result in substantial losses regardless of the initial deposit.",
  },
  {
    question: "What time does the London forex session open in Kenya?",
    answer:
      "The London forex session conventionally begins around 11:00 AM East Africa Time during UK standard time and 10:00 AM during British Summer Time.",
  },
  {
    question: "What time does the New York forex session open in Kenya?",
    answer:
      "The conventional New York forex session begins around 4:00 PM Kenyan time during US standard time and 3:00 PM during US daylight saving time.",
  },
  {
    question: "Are Islamic trading accounts available in Kenya?",
    answer:
      "Some financial providers offer accounts without conventional overnight swap charges, subject to eligibility and product conditions. Such accounts may involve alternative charges or holding restrictions, and their availability should be verified with the relevant Kenyan legal entity.",
  },
  {
    question: "Do Kenyan forex traders pay tax on their profits?",
    answer:
      "Tax treatment depends on the classification of gains, the taxpayer's residency, the source of income and applicable Kenyan legislation. A single tax rate should not be assumed for every forex or CFD trading activity.",
  },
  {
    question: "Are forex trading funds protected by CMA Kenya?",
    answer:
      "CMA-regulated brokers are subject to regulatory requirements concerning client money, conduct and risk disclosure. These protections do not guarantee trading capital, prevent market losses or automatically establish compensation eligibility.",
  },
  {
    question: "How do I complain about a forex broker in Kenya?",
    answer:
      "Identify the contracting legal entity, document the dispute and submit a formal complaint to the provider. If unresolved and within CMA's jurisdiction, the complaint may be escalated through the Authority's official complaints channels.",
  },
];

/* =========================================================
   KENYA — COUNTRY PAGE
========================================================= */

export default async function KenyaEnglishPage() {
  const data = await getCountryV2Data("kenya");

  if (!data) notFound();

  const { page, rankings, accounts } = data;

  const hasExness = rankings.some(
    ({ broker }) =>
      broker.slug === "exness" ||
      (broker.name ?? "").trim().toLowerCase() === "exness"
  );

  const hasCapitalCom = rankings.some(
    ({ broker }) =>
      broker.slug === "capital-com" ||
      (broker.name ?? "").trim().toLowerCase() === "capital.com"
  );

  /*
   * Display licence reference information only for
   * the brokers currently selected in Supabase.
   *
   * Preserve the original ranking order.
   */

  const licenseRows = rankings.flatMap(({ broker }) => {
    const reference = KENYAN_LICENSES.find(
      (item) =>
        item.slug === broker.slug ||
        item.name.toLowerCase() ===
          (broker.name ?? "").trim().toLowerCase()
    );

    if (!reference) return [];

    return [
      [
        reference.name,
        reference.entity,
        reference.license,
        reference.type,
      ],
    ];
  });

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
    "https://brokeralarab.com/en/best-brokers/kenya";

  /* =======================================================
     STRUCTURED DATA
  ======================================================= */

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: KENYA_EN_TITLE,
        description: KENYA_EN_DESCRIPTION,
        inLanguage: "en-KE",
        dateModified: KENYA_EN_UPDATED,
        spatialCoverage: {
          "@type": "Country",
          name: "Kenya",
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url:
            "https://brokeralarab.com/countries/kenya.webp",
        },
        breadcrumb: {
          "@id": `${pageUrl}#breadcrumb`,
        },
        publisher: {
          "@type": "Organization",
          name: "Broker Alarab",
          url: "https://brokeralarab.com",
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
            name: "Best Brokers",
            item: "https://brokeralarab.com/en/best-brokers",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Kenya",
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
        title: KENYA_EN_TITLE,
        description:
          "Compare forex brokers in Kenya by CMA regulation, trading accounts, spreads, commissions, platforms and minimum deposits. Explore M-Pesa funding, Kenyan Shilling account currencies, local leverage rules and the trading conditions that matter to Kenyan residents.",
        mobileDescription:
          "Compare Kenya forex brokers, CMA licences, M-Pesa, KES accounts, trading costs and platforms.",
        heroImage: "/countries/kenya.webp",
        heroImageAlt:
          "Best forex brokers in Kenya, CMA regulation, Kenyan Shilling accounts and international trading markets",
        author: "Broker Alarab Editorial Team",
        updatedAt: KENYA_EN_UPDATED,
      }}
      contents={contents}
      faqs={FAQS}
      sources={SOURCES}
      riskWarning="Forex and CFDs are complex leveraged financial products that carry a high risk of substantial financial loss. CMA licensing does not guarantee trading capital or prevent market losses. Account conditions, payment methods and investor protections depend on the specific contracting legal entity. Broker Alarab provides comparative and educational information rather than individual investment recommendations and may receive compensation through commercial or referral relationships."
      overview={
        <>
          <Note title="Important information for Kenyan traders">
            International brokerage groups may operate
            through several legal entities. A CMA licence
            applies to the specific Kenyan company named
            in the official register, not every company
            within the group. Account specifications
            displayed in general broker comparisons may
            differ from Kenyan entity conditions.
            Broker Alarab may receive compensation through
            commercial or referral relationships.
          </Note>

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
            "how-to-file-forex-broker-complaint",
            "standard-vs-raw-spread",
            "high-leverage-trading-risks",
            "london-forex-session",
          ]}
        />
      }
    >

      {/* =====================================================
          CMA REGULATION
      ===================================================== */}

      <ArticleSection
        id="cma-regulation"
        eyebrow="Capital Markets Authority Kenya"
        title="CMA-regulated forex brokers in Kenya"
      >
        <Paragraph>
          Kenya has an established regulatory framework
          for online foreign exchange brokerage, making
          local licensing an especially important part
          of comparing forex brokers for Kenyan residents.
        </Paragraph>

        <Paragraph>
          Unlike markets where retail forex providers
          rely primarily on overseas regulatory
          qualifications, Kenya operates a specific
          licensing framework administered by the
          Capital Markets Authority.
        </Paragraph>

        <SubHeading>
          Is forex trading legal in Kenya?
        </SubHeading>

        <Paragraph>
          Online foreign exchange brokerage activities
          are regulated under the Capital Markets
          (Online Foreign Exchange Trading) Regulations,
          2017, together with relevant subsequent
          amendments and regulatory requirements.
        </Paragraph>

        <Paragraph>
          Companies offering regulated online forex
          services must operate within the scope of
          their authorised activities and comply with
          applicable requirements concerning market
          conduct and client protection.
        </Paragraph>

        <SubHeading>
          What is the role of the CMA?
        </SubHeading>

        <Paragraph>
          The Capital Markets Authority is responsible
          for licensing and supervising relevant capital
          market intermediaries in Kenya. Its mandate
          includes regulatory oversight, investor
          protection and market development.
        </Paragraph>

        {licenseRows.length > 0 && (
          <>
            <Table
              title="CMA licence details of listed brokerage groups"
              headers={[
                "Broker",
                "Kenyan legal entity",
                "CMA licence",
                "Licence type",
              ]}
              rows={licenseRows}
            />

            <Note title="CMA licence verification">
              These licence references were checked against
              the official CMA register on 28 December 2026.
              Regulatory status can change. Verify the current
              licence and ensure that the legal entity in
              the client agreement matches the authorised
              Kenyan company.
            </Note>
          </>
        )}

        <SubHeading>
          How to verify a CMA forex licence
        </SubHeading>

        <Paragraph>
          The official public register maintained by CMA
          provides information about authorised market
          intermediaries and their licence categories.
        </Paragraph>

        <Paragraph>
          The most useful information to compare includes
          the company's registered legal name, licence
          number, authorised activities and official
          contact details.
        </Paragraph>

        <Paragraph>
          A familiar brand name or a copied certificate
          should not be treated as sufficient evidence
          of a regulated client relationship.
        </Paragraph>

        <Paragraph>
          Our guide to{" "}
          <InternalLink href="/en/articles/how-to-verify-forex-broker-license">
            verifying forex broker licences
          </InternalLink>{" "}
          explains the distinction between brokerage
          groups, legal entities and regulatory
          permissions.
        </Paragraph>

        <SubHeading>
          Does an international licence replace CMA regulation?
        </SubHeading>

        <Paragraph>
          International brokerage groups may hold licences
          in the United Kingdom, Australia, Cyprus and
          other jurisdictions.
        </Paragraph>

        <Paragraph>
          These licences apply to the relevant companies
          and their permitted activities. They do not
          automatically replace the local authorisation
          required for providing regulated services
          within Kenya.
        </Paragraph>

        <Note title="Broker group vs Kenyan entity">
          A client registered with an offshore company
          within an international brokerage group is not
          automatically covered by the licence or local
          protection arrangements of the group's Kenyan
          subsidiary.
        </Note>
      </ArticleSection>

      {/* =====================================================
          DEALING AND NON-DEALING BROKERS
      ===================================================== */}

      <ArticleSection
        id="broker-license-types"
        eyebrow="Understanding Kenyan brokerage licences"
        title="Dealing vs Non-Dealing forex brokers in Kenya"
      >
        <Paragraph>
          CMA's online forex framework distinguishes
          between different types of regulated financial
          intermediaries. Understanding these categories
          provides useful context when comparing the
          execution arrangements and legal responsibilities
          of Kenyan forex brokers.
        </Paragraph>

        <Table
          title="Kenya online forex licence categories"
          headers={[
            "Licence category",
            "General function",
          ]}
          rows={[
            [
              "Non-Dealing Online Forex Broker",
              "Intermediates access to the forex market without acting as a market maker under this licence",
            ],
            [
              "Dealing Online Forex Broker",
              "May operate as principal and market maker within its regulatory permissions",
            ],
            [
              "Online Forex Money Manager",
              "Manages forex investment portfolios within the scope of its authorisation",
            ],
          ]}
        />

        <SubHeading>
          What is a Non-Dealing forex broker?
        </SubHeading>

        <Paragraph>
          A non-dealing broker acts as an intermediary
          between the client and the foreign exchange
          market, earning remuneration through applicable
          pricing or commission arrangements.
        </Paragraph>

        <Paragraph>
          The licence category does not by itself
          guarantee a particular level of spreads,
          execution speed or transaction costs.
        </Paragraph>

        <SubHeading>
          What is a Dealing forex broker?
        </SubHeading>

        <Paragraph>
          A dealing online forex broker may act as
          principal and market maker within its authorised
          activities.
        </Paragraph>

        <Paragraph>
          The dealing category is a recognised part of
          Kenya's regulatory framework. It should not
          automatically be interpreted as evidence of
          inferior or superior execution.
        </Paragraph>

        {hasCapitalCom && (
          <>
            <SubHeading>
              Capital.com's dealing licence in Kenya
            </SubHeading>

            <Paragraph>
              CC Kenya Securities Limited, trading as
              Capital.com, is listed in the CMA register
              as a dealing online foreign exchange broker
              under licence number 244.
            </Paragraph>

            <Paragraph>
              Its Kenyan authorisation should be considered
              separately from the other regulated companies
              operating under the Capital.com brand.
            </Paragraph>

            <Paragraph>
              Additional group information is available
              in our{" "}
              <InternalLink href="/en/brokers/capital-com">
                Capital.com broker review
              </InternalLink>
              .
            </Paragraph>
          </>
        )}

        <SubHeading>
          Does Non-Dealing always mean ECN execution?
        </SubHeading>

        <Paragraph>
          A regulatory licence category and a commercial
          account label describe different aspects of
          brokerage operations.
        </Paragraph>

        <Paragraph>
          ECN, STP and Raw Spread account descriptions do
          not replace the need to examine the actual
          execution policy, pricing arrangements and
          contractual conditions.
        </Paragraph>

        <Note title="Licence category is not a quality rating">
          Both dealing and non-dealing brokers operate
          within their relevant regulatory permissions.
          Their pricing, execution arrangements, account
          characteristics and operational quality must
          be evaluated separately.
        </Note>
      </ArticleSection>

      {/* =====================================================
          MPESA AND LOCAL PAYMENTS
      ===================================================== */}

      <ArticleSection
        id="mpesa-funding"
        eyebrow="Kenya mobile money and bank transfers"
        title="Forex brokers that accept M-Pesa in Kenya"
      >
        <Paragraph>
          M-Pesa is one of the most distinctive
          characteristics of Kenya's financial environment.
          Mobile money forms an important part of daily
          transactions, domestic transfers and access
          to financial services.
        </Paragraph>

        <Paragraph>
          For Kenyan market participants, a broker's
          documented local payment arrangements can
          be as relevant as advertised spreads and
          trading platforms.
        </Paragraph>

        <SubHeading>
          M-Pesa deposits and withdrawals
        </SubHeading>

        <Paragraph>
          Several licensed brokerage companies publish
          information concerning mobile money funding
          and withdrawal arrangements for their Kenyan
          clients.
        </Paragraph>

        {hasExness && (
          <>
            <SubHeading>
              Exness Kenya and M-Pesa
            </SubHeading>

            <Paragraph>
              Exness Kenya's published local information
              identifies M-Pesa as a supported payment
              method for deposits and withdrawals,
              subject to the applicable account and
              payment conditions.
            </Paragraph>

            <Paragraph>
              Actual transaction limits, exchange rates
              and processing requirements should be
              confirmed for the verified Kenyan account.
            </Paragraph>
          </>
        )}

        {hasCapitalCom && (
          <>
            <SubHeading>
              Capital.com Kenya and M-Pesa
            </SubHeading>

            <Paragraph>
              Capital.com's official payment documentation
              includes M-Pesa for eligible verified
              clients registered under CC Kenya Securities
              Limited.
            </Paragraph>

            <Paragraph>
              Its published payment information identifies
              KES and USD in connection with this facility.
              This does not mean that every trading account
              is denominated in KES.
            </Paragraph>
          </>
        )}

        <SubHeading>
          Comparing Kenyan payment methods
        </SubHeading>

        <Table
          title="Common payment methods in the Kenyan financial system"
          headers={[
            "Payment method",
            "Main characteristics",
            "Considerations",
          ]}
          rows={[
            [
              "M-Pesa",
              "Mobile money transfers and merchant payments",
              "Recipient verification, limits and account eligibility",
            ],
            [
              "Airtel Money",
              "Alternative mobile financial services",
              "Provider-specific payment support",
            ],
            [
              "Local bank transfer",
              "Domestic transfers between financial institutions",
              "Bank fees and settlement requirements",
            ],
            [
              "International bank transfer",
              "Cross-border financial transactions",
              "Currency conversion and intermediary charges",
            ],
            [
              "Visa / Mastercard",
              "Card-based payments",
              "Issuer restrictions and foreign currency costs",
            ],
          ]}
        />

        <SubHeading>
          Equity Bank, KCB and other local banks
        </SubHeading>

        <Paragraph>
          Kenyan financial consumers may use institutions
          such as Equity Bank, KCB Bank and Co-operative
          Bank for domestic banking and foreign currency
          services.
        </Paragraph>

        <Paragraph>
          A provider's ability to receive money through
          a familiar institution does not independently
          establish CMA licensing or the legitimacy of
          the payment recipient.
        </Paragraph>

        <SubHeading>
          M-Pesa transaction speed vs broker processing time
        </SubHeading>

        <Paragraph>
          A mobile money transfer may settle quickly,
          while a brokerage withdrawal may involve
          additional verification or internal processing.
        </Paragraph>

        <Paragraph>
          Consequently, the speed of M-Pesa should not
          be interpreted as a guaranteed withdrawal
          timeframe from every financial platform.
        </Paragraph>

        <SubHeading>
          Payment security and account ownership
        </SubHeading>

        <Paragraph>
          A regulated financial provider may require
          payment accounts to be held in the client's
          own name and may request supporting
          documentation.
        </Paragraph>

        <Note title="Protect your M-Pesa account">
          Never disclose your mobile money PIN or banking
          authentication codes to a broker representative.
          Verify the official payment recipient independently,
          rather than relying on instructions received
          through WhatsApp or other unsolicited messages.
        </Note>
      </ArticleSection>

      {/* =====================================================
          KES ACCOUNTS
      ===================================================== */}

      <ArticleSection
        id="kes-accounts"
        eyebrow="Kenyan Shilling account currencies"
        title="Forex brokers with KES trading accounts"
      >
        <Paragraph>
          A Kenyan Shilling account can make it easier
          to interpret account balances and financial
          values in the currency used for everyday
          expenses in Kenya.
        </Paragraph>

        <Paragraph>
          However, a genuine KES-denominated trading
          account should not be confused with a USD
          account that accepts local-currency payments.
        </Paragraph>

        <Table
          title="KES vs USD forex account arrangements"
          headers={[
            "Account arrangement",
            "Meaning",
            "Currency considerations",
          ]}
          rows={[
            [
              "KES base currency",
              "Relevant account balances recorded in Kenyan Shillings",
              "Instrument-level conversion may still apply",
            ],
            [
              "USD base currency",
              "Relevant account balances recorded in US dollars",
              "KES-equivalent value changes with exchange rates",
            ],
            [
              "KES deposit",
              "A payment is initiated using Kenyan Shillings",
              "Funds may be converted into the account currency",
            ],
            [
              "KES balance display",
              "An estimated local-currency equivalent is displayed",
              "Does not necessarily change the underlying balance currency",
            ],
          ]}
        />

        {hasExness && (
          <>
            <SubHeading>
              Exness KES-denominated trading accounts
            </SubHeading>

            <Paragraph>
              Exness's official account currency documentation
              identifies KES as one of the account currencies
              available to clients registered with its
              Kenyan entity.
            </Paragraph>

            <Paragraph>
              The documentation also distinguishes the
              currencies available to the Kenyan entity
              from the wider list of currencies used
              across the international group.
            </Paragraph>

            <Paragraph>
              This distinction is important because
              international account specifications do not
              necessarily match conditions under local
              CMA regulation.
            </Paragraph>

            <Paragraph>
              More general account information is available
              in our{" "}
              <InternalLink href="/en/brokers/exness">
                Exness broker review
              </InternalLink>
              .
            </Paragraph>
          </>
        )}

        <SubHeading>
          How currency exposure affects a USD account
        </SubHeading>

        <Paragraph>
          The Kenyan Shilling value of a dollar-denominated
          balance changes when the USD/KES exchange rate
          changes, even if the dollar balance remains
          constant.
        </Paragraph>

        <Table
          title="Illustrative USD account values in Kenyan Shillings"
          headers={[
            "USD balance",
            "Hypothetical USD/KES rate",
            "KES equivalent",
          ]}
          rows={[
            ["$100", "125", "KSh 12,500"],
            ["$100", "130", "KSh 13,000"],
            ["$100", "135", "KSh 13,500"],
            ["$100", "140", "KSh 14,000"],
          ]}
        />

        <Note title="These are hypothetical conversion examples">
          The exchange rates are illustrative and are
          not live market quotations. Actual currency
          conversions may include exchange rate margins,
          payment fees and other financial charges.
        </Note>

        <SubHeading>
          KES accounts and international forex instruments
        </SubHeading>

        <Paragraph>
          Holding an account denominated in KES does not
          mean that a broker offers speculative positions
          on USD/KES or other Kenyan Shilling currency pairs.
        </Paragraph>

        <Paragraph>
          Account denomination, payment currencies and
          permitted financial instruments are distinct
          aspects of the regulated brokerage service.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          MINIMUM DEPOSITS
      ===================================================== */}

      <ArticleSection
        id="minimum-deposit"
        eyebrow="Account funding and minimum deposits"
        title="Minimum forex deposits in Kenyan Shillings"
      >
        <Paragraph>
          International forex brokers commonly advertise
          minimum deposits in US dollars. Kenyan residents
          researching those conditions may find it useful
          to understand the local-currency equivalent.
        </Paragraph>

        <Table
          title="Illustrative minimum deposit conversion to KES"
          headers={[
            "USD amount",
            "KES equivalent at an illustrative rate of 130",
          ]}
          rows={[
            ["$5", "KSh 650"],
            ["$10", "KSh 1,300"],
            ["$25", "KSh 3,250"],
            ["$50", "KSh 6,500"],
            ["$100", "KSh 13,000"],
            ["$200", "KSh 26,000"],
            ["$500", "KSh 65,000"],
          ]}
        />

        <Paragraph>
          A published minimum deposit may apply to a
          specific account type, payment method or
          jurisdiction rather than every client within
          an international brokerage group.
        </Paragraph>

        <SubHeading>
          Minimum deposit vs minimum trading volume
        </SubHeading>

        <Paragraph>
          The smallest permitted deposit and the smallest
          available financial position are separate
          characteristics of a trading account.
        </Paragraph>

        <Paragraph>
          Contract size, margin requirements and leverage
          can produce significant financial exposure
          even when the funding threshold is relatively low.
        </Paragraph>

        <Table
          title="Common forex account categories"
          headers={[
            "Account",
            "Main characteristics",
          ]}
          rows={[
            [
              "Standard",
              "Pricing commonly incorporates transaction costs within the spread",
            ],
            [
              "Raw Spread",
              "May combine tighter spreads with separate trading commissions",
            ],
            [
              "Cent / Micro",
              "May offer different account denominations or contract specifications",
            ],
            [
              "Swap-Free",
              "Alternative overnight financing arrangements subject to account terms",
            ],
            [
              "Demo",
              "Simulated balances and trading functionality",
            ],
          ]}
        />

        <Note title="Minimum deposit is not recommended trading capital">
          These examples illustrate currency conversion
          only. They do not represent recommended funding
          amounts, actual exchange rates or confirmation
          that a particular account is available through
          a Kenyan licensed entity.
        </Note>
      </ArticleSection>

      {/* =====================================================
          TRADING COSTS
      ===================================================== */}

      <ArticleSection
        id="trading-costs"
        eyebrow="Spreads, commissions and execution"
        title="Low-spread forex brokers and ECN accounts in Kenya"
      >
        <Paragraph>
          Advertised spreads starting from zero pips
          can attract attention, but the headline
          spread does not describe the entire
          financial cost of a transaction.
        </Paragraph>

        <Paragraph>
          Commissions, currency conversion, financing
          and execution differences may influence the
          combined cost associated with a position.
        </Paragraph>

        <SubHeading>
          Standard vs Raw Spread account costs
        </SubHeading>

        <Table
          title="Hypothetical EUR/USD round-trip cost comparison"
          headers={[
            "Pricing model",
            "Spread cost",
            "Commission",
            "Combined cost",
          ]}
          rows={[
            ["Standard — 1.0 pip", "$10", "$0", "$10"],
            ["Raw — 0.2 pips", "$2", "$7", "$9"],
            ["Raw — 0.5 pips", "$5", "$7", "$12"],
          ]}
        />

        <Paragraph>
          These examples assume a conventional standard
          EUR/USD lot and a pip value of USD 10.
          Commission figures represent hypothetical
          combined opening and closing charges.
        </Paragraph>

        <Paragraph>
          They demonstrate why a tighter spread does
          not always result in a lower total transaction
          cost.
        </Paragraph>

        <SubHeading>
          Comparing trading costs in Kenyan Shillings
        </SubHeading>

        <Table
          title="Illustrative local-currency equivalents of USD trading costs"
          headers={[
            "USD cost",
            "KES equivalent at an illustrative rate of 130",
          ]}
          rows={[
            ["$3", "KSh 390"],
            ["$6", "KSh 780"],
            ["$7", "KSh 910"],
            ["$10", "KSh 1,300"],
            ["$15", "KSh 1,950"],
          ]}
        />

        <SubHeading>
          Does a zero commission account have no costs?
        </SubHeading>

        <Paragraph>
          A commission-free account may include transaction
          costs within its spread or other pricing
          arrangements.
        </Paragraph>

        <Paragraph>
          Financing charges, instrument-specific fees
          and currency conversion can also apply depending
          on the product and account conditions.
        </Paragraph>

        <SubHeading>
          ECN and STP account terminology
        </SubHeading>

        <Paragraph>
          Brokerage groups may use ECN, STP, Raw or
          similar terminology to describe account pricing
          or execution arrangements.
        </Paragraph>

        <Paragraph>
          These labels are not universally standardised,
          so execution policies and actual account
          specifications provide more useful context
          than the account name alone.
        </Paragraph>

        <Paragraph>
          Explore our{" "}
          <InternalLink href="/en/articles/standard-vs-raw-spread">
            comparison of Standard and Raw Spread accounts
          </InternalLink>{" "}
          for a more detailed explanation of combined
          transaction costs.
        </Paragraph>

        <Note title="Actual trading prices vary">
          The examples above are hypothetical and exclude
          financing, conversion charges and slippage.
          Spreads and commissions may differ between
          Kenyan and international entities of the
          same brokerage group.
        </Note>
      </ArticleSection>

      {/* =====================================================
          LEVERAGE RULES
      ===================================================== */}

      <ArticleSection
        id="leverage-rules"
        eyebrow="CMA leverage requirements"
        title="Forex leverage rules in Kenya"
      >
        <Paragraph>
          Leverage allows a financial position to have
          a greater notional value than the margin
          associated with that position.
        </Paragraph>

        <Paragraph>
          Although leverage reduces the margin required,
          it does not reduce the exposure to changes
          in the underlying market price.
        </Paragraph>

        <SubHeading>
          What is the regulatory leverage ceiling in Kenya?
        </SubHeading>

        <Paragraph>
          Regulation 19 of Kenya's 2017 online foreign
          exchange regulations establishes a maximum
          leverage ratio of 400 times the client's deposit.
          The regulation also permits CMA to revise
          that ratio through circulars.
        </Paragraph>

        <Paragraph>
          The regulatory ceiling is not a guarantee that
          every broker offers this leverage on every
          account or financial instrument.
        </Paragraph>

        <Table
          title="Illustrative margin required for KSh 100,000 notional exposure"
          headers={[
            "Leverage ratio",
            "Illustrative margin",
          ]}
          rows={[
            ["1:10", "KSh 10,000"],
            ["1:20", "KSh 5,000"],
            ["1:50", "KSh 2,000"],
            ["1:100", "KSh 1,000"],
            ["1:400", "KSh 250"],
          ]}
        />

        <Paragraph>
          All examples assume the same notional exposure.
          A smaller margin requirement does not make the
          underlying financial position smaller.
        </Paragraph>

        <SubHeading>
          Why international leverage advertisements can differ
        </SubHeading>

        <Paragraph>
          A global brokerage website may advertise
          conditions available through an entity
          operating outside Kenya.
        </Paragraph>

        <Paragraph>
          Those conditions should not be assumed to
          apply to a locally regulated Kenyan account.
          The relevant CMA requirements, legal entity
          and instrument specifications take precedence.
        </Paragraph>

        <Note title="A regulatory maximum is not a recommendation">
          Higher available leverage can facilitate
          greater financial exposure and substantial
          losses. The regulatory ceiling should never
          be interpreted as a recommended leverage ratio.
        </Note>

        <Paragraph>
          Our educational article on{" "}
          <InternalLink href="/en/articles/high-leverage-trading-risks">
            the risks of high leverage in forex trading
          </InternalLink>{" "}
          explains how margin, position size and market
          movements interact.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          TRADING PLATFORMS
      ===================================================== */}

      <ArticleSection
        id="trading-platforms"
        eyebrow="Trading technology and mobile access"
        title="Best forex trading platforms and apps in Kenya"
      >
        <Paragraph>
          The availability of reliable mobile financial
          technology is an important consideration in
          Kenya's increasingly digital financial environment.
        </Paragraph>

        <Paragraph>
          International and locally regulated brokerage
          groups may provide different combinations of
          desktop platforms, web interfaces and mobile
          trading applications.
        </Paragraph>

        <Table
          title="Common forex trading platforms in Kenya"
          headers={[
            "Platform",
            "Main characteristics",
          ]}
          rows={[
            [
              "MetaTrader 4",
              "Established forex platform with charting and order management",
            ],
            [
              "MetaTrader 5",
              "Multi-asset environment with advanced analytical capabilities",
            ],
            [
              "cTrader",
              "Trading interface featuring market and execution information",
            ],
            [
              "TradingView",
              "Advanced charting and analytical tools with selected broker integrations",
            ],
            [
              "Proprietary trading apps",
              "Broker-specific account and financial market features",
            ],
          ]}
        />

        <SubHeading>
          What matters in a Kenyan mobile trading app?
        </SubHeading>

        <Paragraph>
          Account security, stability, clear presentation
          of prices, financial records and responsive
          software are important assessment factors.
        </Paragraph>

        <Paragraph>
          Local payment integration may also be relevant
          to the overall account experience, although
          the trading application and mobile money
          infrastructure are separate systems.
        </Paragraph>

        <SubHeading>
          Mobile connectivity and order execution
        </SubHeading>

        <Paragraph>
          Network interruptions, delayed market data
          and application outages may interfere with
          the management of financial positions.
        </Paragraph>

        <Paragraph>
          The presence of stop-loss instructions does
          not guarantee execution at a specified price
          during gaps or unusually volatile market
          conditions.
        </Paragraph>

        <Note title="A trading platform is not a licence">
          The availability of MT4, MT5, cTrader or
          TradingView does not independently establish
          CMA authorisation of the financial provider.
        </Note>
      </ArticleSection>

      {/* =====================================================
          ISLAMIC ACCOUNTS
      ===================================================== */}

      <ArticleSection
        id="islamic-accounts"
        eyebrow="Swap-Free account conditions"
        title="Islamic forex trading accounts in Kenya"
      >
        <Paragraph>
          Kenya has a Muslim population, including
          communities in Mombasa, Nairobi and other
          regions. Some readers may therefore be
          interested in financial accounts that do
          not apply conventional overnight swap charges.
        </Paragraph>

        <Paragraph>
          International brokerage groups may describe
          such products as Islamic accounts or
          Swap-Free accounts.
        </Paragraph>

        <SubHeading>
          What does Swap-Free mean?
        </SubHeading>

        <Paragraph>
          A Swap-Free account generally applies
          alternative conditions to the overnight
          financing treatment of eligible positions.
        </Paragraph>

        <Paragraph>
          However, the term does not necessarily mean
          that all charges associated with holding
          financial positions are removed.
        </Paragraph>

        <Table
          title="Important Islamic account conditions"
          headers={[
            "Condition",
            "What to examine",
          ]}
          rows={[
            [
              "Overnight financing",
              "Whether conventional swap charges are removed",
            ],
            [
              "Administrative charges",
              "Whether alternative holding fees apply",
            ],
            [
              "Eligible instruments",
              "Which financial instruments are included",
            ],
            [
              "Holding-period limits",
              "Whether charges begin after a specified period",
            ],
            [
              "Account eligibility",
              "Conditions applicable to the Kenyan legal entity",
            ],
          ]}
        />

        <Note title="Islamic account classification">
          A broker's Swap-Free designation is not
          independent confirmation of religious compliance.
          The specific product structure, contractual
          terms, alternative charges and local regulatory
          permissions remain relevant.
        </Note>
      </ArticleSection>

      {/* =====================================================
          MARKET HOURS
      ===================================================== */}

      <ArticleSection
        id="trading-hours"
        eyebrow="East Africa Time — UTC+3"
        title="Forex trading hours in Kenya"
      >
        <Paragraph>
          Kenya follows East Africa Time throughout
          the year and does not observe seasonal
          daylight saving time.
        </Paragraph>

        <Paragraph>
          London and New York adjust their clocks
          seasonally, meaning the corresponding
          session opening times in Nairobi and
          Mombasa change during the year.
        </Paragraph>

        <Table
          title="Major forex trading sessions in Kenyan local time"
          headers={[
            "Forex session",
            "Standard time",
            "Daylight saving time",
          ]}
          rows={[
            [
              "Tokyo",
              "3:00 AM – 12:00 PM",
              "3:00 AM – 12:00 PM",
            ],
            [
              "London",
              "11:00 AM – 8:00 PM",
              "10:00 AM – 7:00 PM",
            ],
            [
              "New York",
              "4:00 PM – 1:00 AM",
              "3:00 PM – 12:00 AM",
            ],
            [
              "London–New York overlap",
              "4:00 PM – 8:00 PM",
              "3:00 PM – 7:00 PM",
            ],
          ]}
        />

        <Note title="Forex session timing">
          These are approximate conventional session
          times. The United Kingdom and United States
          change their clocks on different dates during
          certain periods. Individual instruments and
          holiday schedules may differ.
        </Note>

        <SubHeading>
          London session in Nairobi time
        </SubHeading>

        <Paragraph>
          London opens during the Kenyan morning,
          providing a substantial overlap with normal
          daytime hours in Kenya.
        </Paragraph>

        <Paragraph>
          The session is relevant to international
          markets involving European currencies,
          institutional activity and economic
          announcements.
        </Paragraph>

        <SubHeading>
          New York session and the afternoon overlap
        </SubHeading>

        <Paragraph>
          The New York session begins during the
          Kenyan afternoon. The overlapping London
          and New York sessions often involve
          substantial activity in major currency
          markets.
        </Paragraph>

        <Paragraph>
          Increased market participation does not
          guarantee lower costs or favourable execution,
          particularly during major economic announcements.
        </Paragraph>

        <SubHeading>
          US economic news in East Africa Time
        </SubHeading>

        <Paragraph>
          Several major US economic reports are
          conventionally released at 8:30 AM Eastern Time.
        </Paragraph>

        <Paragraph>
          This generally corresponds to 4:30 PM in
          Kenya during US standard time and 3:30 PM
          during US daylight saving time.
        </Paragraph>

        <Paragraph>
          Additional session information is available
          in our{" "}
          <InternalLink href="/en/articles/london-forex-session">
            London session guide
          </InternalLink>
          ,{" "}
          <InternalLink href="/en/articles/new-york-forex-session">
            New York session guide
          </InternalLink>{" "}
          and{" "}
          <InternalLink href="/en/tools/market-hours">
            global forex market hours tool
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          KENYAN SHILLING AND MARKETS
      ===================================================== */}

      <ArticleSection
        id="kenya-shilling"
        eyebrow="KES and global market exposure"
        title="Can you trade USD/KES with a CMA-regulated forex broker?"
      >
        <Paragraph>
          The Kenyan Shilling exchange rate is an important
          economic indicator affecting imported goods,
          international payments, foreign currency
          savings and remittances.
        </Paragraph>

        <Paragraph>
          However, the economic importance of USD/KES
          should not be confused with the regulatory
          availability of a leveraged trading product
          referencing that exchange rate.
        </Paragraph>

        <SubHeading>
          Kenya's restriction on KES currency pairs
        </SubHeading>

        <Paragraph>
          Regulation 16(4) of the Capital Markets
          (Online Foreign Exchange Trading) Regulations,
          2017 prohibits online forex brokers operating
          under the framework from offering currency
          pairs involving the Kenya Shilling and
          binary options.
        </Paragraph>

        <Paragraph>
          This restriction is separate from legitimate
          currency exchange through authorised financial
          institutions and the use of KES as an account
          or payment currency.
        </Paragraph>

        <Table
          title="KES account and currency market distinctions"
          headers={[
            "Activity",
            "Explanation",
          ]}
          rows={[
            [
              "KES account balance",
              "Recording financial account values in Kenyan Shillings",
            ],
            [
              "KES to USD conversion",
              "Currency exchange through an appropriately authorised service",
            ],
            [
              "USD/KES market information",
              "Monitoring the reference exchange rate",
            ],
            [
              "Speculative USD/KES position",
              "Restricted under the Kenyan online forex brokerage rules described above",
            ],
          ]}
        />

        <SubHeading>
          What influences the value of the Kenyan Shilling?
        </SubHeading>

        <Table
          title="Economic factors relevant to KES"
          headers={[
            "Factor",
            "Potential influence",
          ]}
          rows={[
            [
              "Central Bank of Kenya policy",
              "Domestic interest rates and monetary conditions",
            ],
            [
              "US dollar strength",
              "Global currency demand and foreign financial obligations",
            ],
            [
              "Oil and fuel import costs",
              "Import expenditure and foreign currency demand",
            ],
            [
              "Tea and other exports",
              "Potential foreign currency earnings",
            ],
            [
              "Tourism",
              "Foreign currency inflows",
            ],
            [
              "Diaspora remittances",
              "International transfers into the Kenyan economy",
            ],
          ]}
        />

        <SubHeading>
          International forex pairs, gold and stock indices
        </SubHeading>

        <Paragraph>
          Locally authorised brokerage services may provide
          exposure to permitted international currency
          pairs and other financial instruments within
          the applicable regulatory framework.
        </Paragraph>

        <Table
          title="International financial markets"
          headers={[
            "Instrument",
            "Important price influences",
          ]}
          rows={[
            [
              "EUR/USD",
              "European and US monetary policy",
            ],
            [
              "GBP/USD",
              "British and US economic developments",
            ],
            [
              "USD/JPY",
              "US and Japanese interest rate expectations",
            ],
            [
              "XAU/USD",
              "Gold prices, interest rates and global uncertainty",
            ],
            [
              "Brent / WTI",
              "Energy production, inventories and global demand",
            ],
            [
              "US30 / NAS100",
              "US corporate earnings and economic conditions",
            ],
          ]}
        />

        <SubHeading>
          Nairobi Securities Exchange vs international CFDs
        </SubHeading>

        <Paragraph>
          The Nairobi Securities Exchange provides access
          to domestic listed securities through the
          relevant authorised market intermediaries.
        </Paragraph>

        <Paragraph>
          Owning shares or exchange-traded investments
          differs from holding a leveraged CFD referencing
          the price of a security or financial index.
        </Paragraph>

        <Note title="Check the underlying financial product">
          Market price exposure does not necessarily
          involve ownership of the underlying asset.
          Product permissions, contract terms and investor
          rights should be evaluated independently.
        </Note>
      </ArticleSection>

      {/* =====================================================
          TAX CONSIDERATIONS
      ===================================================== */}

      <ArticleSection
        id="forex-tax"
        eyebrow="Kenya Revenue Authority — KRA"
        title="Do forex traders pay tax in Kenya?"
      >
        <Paragraph>
          Tax treatment of forex and derivative-related
          financial gains depends on the applicable
          Kenyan legislation, the nature of the activity,
          the source of the income and the individual's
          tax circumstances.
        </Paragraph>

        <Paragraph>
          Kenya's income tax framework contains provisions
          relevant to income-generating activities and
          financial derivatives.
        </Paragraph>

        <SubHeading>
          Is there a fixed forex trading tax rate?
        </SubHeading>

        <Paragraph>
          A single percentage cannot accurately describe
          the tax obligations of every Kenyan forex
          market participant.
        </Paragraph>

        <Paragraph>
          Different rules may apply according to the
          classification of the activity, the instrument,
          tax residency and whether particular
          withholding or income tax provisions apply.
        </Paragraph>

        <SubHeading>
          Foreign brokerage accounts and taxation
        </SubHeading>

        <Paragraph>
          Maintaining an account with an overseas
          financial institution does not automatically
          establish a Kenyan tax exemption.
        </Paragraph>

        <Paragraph>
          The source and classification of income remain
          important, regardless of the currency or
          location of the account balance.
        </Paragraph>

        <Table
          title="Financial records relevant to Kenyan tax reporting"
          headers={[
            "Record",
            "Purpose",
          ]}
          rows={[
            [
              "Broker account statements",
              "Documentation of account activity",
            ],
            [
              "Closed position history",
              "Identification of realised financial results",
            ],
            [
              "M-Pesa receipts",
              "Reconciliation of mobile money transactions",
            ],
            [
              "Bank transfer records",
              "Documentation of financial transfers",
            ],
            [
              "Currency conversion records",
              "Calculation of KES-equivalent values",
            ],
            [
              "Fees and commission statements",
              "Documentation of account-related expenses",
            ],
          ]}
        />

        <Note title="Individual tax requirements">
          This information is educational and does
          not establish a taxpayer's individual
          obligations. Consult a qualified Kenyan
          tax professional regarding the applicable
          KRA requirements and classification of
          financial gains.
        </Note>
      </ArticleSection>

      {/* =====================================================
          INVESTOR PROTECTION
      ===================================================== */}

      <ArticleSection
        id="investor-protection"
        eyebrow="Client protection and broker complaints"
        title="Investor protection when dealing with CMA-regulated brokers"
      >
        <Paragraph>
          Kenya's local online forex regulatory framework
          provides requirements concerning licensing,
          financial conduct, client money and risk
          disclosures.
        </Paragraph>

        <Paragraph>
          These requirements are important distinctions
          between locally authorised services and
          unverified online investment platforms.
        </Paragraph>

        <SubHeading>
          Segregated client accounts
        </SubHeading>

        <Paragraph>
          The Kenyan online forex regulatory framework
          establishes requirements for holding client
          money separately from the broker's own funds.
        </Paragraph>

        <Paragraph>
          Segregation is intended to support appropriate
          handling of client funds, but does not mean
          that invested capital cannot be lost or that
          every loss is insured.
        </Paragraph>

        <SubHeading>
          Does CMA guarantee forex trading losses?
        </SubHeading>

        <Paragraph>
          Regulation is not a guarantee of trading
          profits, capital preservation or compensation.
        </Paragraph>

        <Paragraph>
          Losses can arise from market movements,
          leveraged exposure, execution differences and
          the application of agreed margin conditions.
        </Paragraph>

        <SubHeading>
          How to file a forex broker complaint in Kenya
        </SubHeading>

        <Paragraph>
          A client experiencing a dispute should identify
          the legal entity responsible for the account and
          document the disputed transactions or conduct.
        </Paragraph>

        <Table
          title="Documenting a Kenyan forex broker complaint"
          headers={[
            "Step",
            "Relevant information",
          ]}
          rows={[
            [
              "Identify the provider",
              "Contracting company, licence number and agreement",
            ],
            [
              "Document the dispute",
              "Transaction records, amounts, dates and account statements",
            ],
            [
              "Contact the broker",
              "Submit a formal written complaint",
            ],
            [
              "Preserve correspondence",
              "Retain responses, reference numbers and supporting evidence",
            ],
            [
              "Escalate where applicable",
              "Use the relevant CMA complaints channel for matters within its jurisdiction",
            ],
          ]}
        />

        <Paragraph>
          Additional information is available in our{" "}
          <InternalLink href="/en/articles/how-to-file-forex-broker-complaint">
            guide to filing a forex broker complaint
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          Forex scams involving mobile money
        </SubHeading>

        <Paragraph>
          Unauthorised investment promoters may use mobile
          money services, social media and messaging
          applications to collect funds.
        </Paragraph>

        <Paragraph>
          Fraudulent schemes can imitate genuine brokerage
          brands or present misleading screenshots
          displaying fictitious trading profits.
        </Paragraph>

        <Table
          title="Common forex investment warning signs in Kenya"
          headers={[
            "Warning sign",
            "Potential concern",
          ]}
          rows={[
            [
              "Guaranteed daily or weekly profits",
              "Unrealistic or misleading investment claims",
            ],
            [
              "Transfers to personal M-Pesa accounts",
              "Potential unauthorised collection of funds",
            ],
            [
              "Copied CMA licence certificates",
              "Possible impersonation of a regulated company",
            ],
            [
              "Unlicensed account managers",
              "Possible unauthorised portfolio management",
            ],
            [
              "Withdrawal release fees",
              "Potential fraudulent demands for additional payment",
            ],
            [
              "Requests for PINs or verification codes",
              "Possible account theft or identity compromise",
            ],
          ]}
        />

        <Note title="Report suspected financial fraud">
          Verify financial companies through official
          regulatory sources and preserve relevant
          payment records. Where appropriate, contact
          the payment provider and relevant Kenyan
          authorities regarding suspected fraud.
        </Note>
      </ArticleSection>

      {/* =====================================================
          COMPARISON METHODOLOGY
      ===================================================== */}

      <ArticleSection
        id="broker-selection"
        eyebrow="Broker Alarab research methodology"
        title="How we compare forex brokers in Kenya"
      >
        <Paragraph>
          The Kenyan forex market has characteristics
          that require a different assessment from a
          generic international broker comparison.
        </Paragraph>

        <Paragraph>
          Local CMA licensing, Kenyan account conditions,
          mobile money payment arrangements and the
          identity of the contracting legal entity
          are particularly relevant.
        </Paragraph>

        <Table
          title="Kenya-specific forex broker evaluation criteria"
          headers={[
            "Assessment factor",
            "Information reviewed",
          ]}
          rows={[
            [
              "CMA licence",
              "Current legal entity and licence category",
            ],
            [
              "Local account conditions",
              "Published terms applicable to Kenyan residents",
            ],
            [
              "M-Pesa and local payments",
              "Documented funding and withdrawal arrangements",
            ],
            [
              "KES account currencies",
              "Actual base currencies and conversion requirements",
            ],
            [
              "Trading costs",
              "Combined spreads, commissions and applicable fees",
            ],
            [
              "Execution conditions",
              "Order processing and instrument specifications",
            ],
            [
              "Trading platforms",
              "Available desktop, mobile and web technology",
            ],
            [
              "Investor protection",
              "Client money arrangements and dispute procedures",
            ],
          ]}
        />

        <SubHeading>
          Why local licensing matters more than the number of licences
        </SubHeading>

        <Paragraph>
          A brokerage group may hold several internationally
          recognised licences. However, the number of
          licences does not establish which legal entity
          provides a specific Kenyan client's account.
        </Paragraph>

        <Paragraph>
          The relevant local authorisation and actual
          contractual relationship provide a clearer
          basis for assessing the regulated financial
          service.
        </Paragraph>

        <SubHeading>
          Understanding Broker Alarab's country ratings
        </SubHeading>

        <Paragraph>
          Our country ratings reflect editorial comparison
          data rather than ratings issued by CMA or
          another government authority.
        </Paragraph>

        <Paragraph>
          Brokerage and account information may change,
          and conditions advertised across an international
          group may differ from those available through
          the Kenyan entity.
        </Paragraph>

        <Note title="Commercial disclosures">
          Broker Alarab may receive compensation through
          commercial or referral relationships. These
          relationships do not establish regulatory approval,
          individual suitability or guaranteed investment
          performance.
        </Note>
      </ArticleSection>
    </CountryLayout>
  );
}