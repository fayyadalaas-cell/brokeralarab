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
   JORDAN — ENGLISH COUNTRY PAGE V2
========================================================= */

export const JORDAN_EN_TITLE =
  "Best Forex Brokers in Jordan 2027";

export const JORDAN_EN_DESCRIPTION =
  "Compare the best forex brokers in Jordan for 2027, including JSC regulation, trading fees, Islamic accounts, platforms, minimum deposits and JOD funding options.";

export const JORDAN_EN_UPDATED = "2026-12-26";

const USD_JOD_RATE = 0.709;

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const CONTENTS = [
  { id: "top-brokers", label: "Best forex brokers in Jordan" },
  { id: "compare-accounts", label: "Compare forex trading accounts" },
  { id: "forex-regulation", label: "Forex trading regulation in Jordan" },
  { id: "jsc-regulated-brokers", label: "JSC-regulated forex brokers" },
  { id: "local-vs-international", label: "Local vs international brokers" },
  { id: "broker-selection", label: "Choosing a forex broker in Jordan" },
  { id: "account-eligibility", label: "Accounts for residents and expatriates" },
  { id: "jod-funding", label: "JOD deposits and withdrawals" },
  { id: "minimum-deposit", label: "Minimum deposits in Jordanian dinars" },
  { id: "trading-costs", label: "Forex spreads and trading costs" },
  { id: "trading-platforms", label: "Forex trading platforms and apps" },
  { id: "islamic-accounts", label: "Islamic forex trading accounts" },
  { id: "tradable-markets", label: "Forex, gold and global markets" },
  { id: "trading-hours", label: "Forex trading hours in Jordan" },
  { id: "forex-tax", label: "Forex trading taxation" },
  { id: "broker-safety", label: "Investor protection and broker safety" },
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

function formatJOD(value: number) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  }).format(value);
}

function usdToJOD(value: number) {
  return value * USD_JOD_RATE;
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
    name: "Jordan Securities Commission (JSC)",
    url: "https://www.jsc.gov.jo/",
    description:
      "Official information on financial services licensing, foreign-market brokerage, regulated companies and investor protection in Jordan.",
  },
  {
    name: "Central Bank of Jordan (CBJ)",
    url: "https://www.cbj.gov.jo/",
    description:
      "Official information on Jordanian banking, payment systems, monetary policy and foreign exchange rates.",
  },
];

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQS = [
  {
    question:
      "What are the best forex brokers in Jordan in 2027?",
    answer:
      "The most suitable forex broker depends on the legal entity providing your trading account, its regulatory permissions, spreads, commissions, platform features, funding arrangements and available account types. The comparison on this page brings together broker and trading account information relevant to traders based in Jordan.",
  },
  {
    question:
      "Is forex trading legal in Jordan?",
    answer:
      "Jordan has a legal framework governing financial services involving foreign markets, including Law No. 1 of 2017 and related regulatory instructions. Providers operating within Jordan must comply with applicable licensing requirements. An overseas broker accepting Jordanian clients does not automatically establish local authorisation.",
  },
  {
    question:
      "Who regulates forex brokers in Jordan?",
    answer:
      "The Jordan Securities Commission (JSC) supervises licensed financial services companies and regulated activities involving foreign securities markets within its mandate. The Central Bank of Jordan supervises banks and payment-related activities under its own regulatory framework.",
  },
  {
    question:
      "How can I check whether a forex broker is licensed by the JSC?",
    answer:
      "Visit the official Jordan Securities Commission website and identify the registered legal name of the financial services company. Check its current licence status, authorised activities and, where relevant, the foreign brokerage arrangements through which it provides market access.",
  },
  {
    question:
      "Can Jordanian residents open accounts with international forex brokers?",
    answer:
      "Some international brokers accept applicants residing in Jordan, subject to their country restrictions and verification requirements. However, account availability is not proof of local regulatory approval. Traders should establish the applicable legal framework, contracting entity and available investor protections before opening an account.",
  },
  {
    question:
      "Can I deposit Jordanian dinars into a forex trading account?",
    answer:
      "Many international forex accounts are denominated in US dollars or other major currencies. A deposit originating from a Jordanian dinar bank account may therefore require currency conversion. Direct JOD funding and JOD-denominated accounts depend on the individual broker and payment provider.",
  },
  {
    question:
      "Can I fund a forex account using CliQ in Jordan?",
    answer:
      "CliQ is a domestic instant payment service connecting participating financial accounts and mobile wallets in Jordan. It is not a universal international brokerage payment method. Only use a CliQ payment arrangement if it is officially supported by the relevant provider and the payment recipient can be independently verified.",
  },
  {
    question:
      "How much money do I need to start forex trading in Jordan?",
    answer:
      "Minimum deposit requirements differ by broker, account type and payment method. At an illustrative exchange rate of JOD 0.709 per US dollar, a USD 100 deposit is approximately JOD 70.90 before fees. A broker's minimum deposit should not be confused with the amount required to manage leveraged trading exposure.",
  },
  {
    question:
      "Are Islamic forex accounts available in Jordan?",
    answer:
      "Some brokers offer swap-free or Islamic account arrangements to eligible Jordanian residents. The applicable conditions, alternative fees, holding-period restrictions and supported instruments vary. Swap-free status alone does not establish that every product or trading arrangement complies with Islamic finance principles.",
  },
  {
    question:
      "Can expatriates living in Jordan open a forex trading account?",
    answer:
      "Account eligibility depends on nationality, country of residence, tax residence and the broker's onboarding policies. Expatriates may need to provide a passport, proof of Jordanian residence, proof of address and additional financial documentation.",
  },
  {
    question:
      "Can I trade gold through a forex broker in Jordan?",
    answer:
      "Some forex brokers provide gold exposure through instruments such as XAU/USD CFDs. These products generally allow speculation on gold price movements without ownership of physical gold. Contract specifications, leverage, financing costs and regulatory permissions should be reviewed before trading.",
  },
  {
    question:
      "What time does the forex market open in Jordan?",
    answer:
      "Under Jordan's UTC+3 time zone, the global forex trading week typically begins around midnight or 1:00 a.m. on Monday, depending on US daylight saving time and the broker's opening schedule. Trading usually ends around midnight or 1:00 a.m. on Saturday.",
  },
  {
    question:
      "Do forex traders pay tax in Jordan?",
    answer:
      "Tax treatment depends on residence, the source and classification of income, applicable exemptions and individual circumstances. Jordanian income tax legislation includes provisions concerning certain foreign-source income generated from funds originating in Jordan. Traders should obtain professional tax guidance rather than assuming that overseas trading profits are automatically tax-free.",
  },
  {
    question:
      "Does an FCA or ASIC licence mean a broker is licensed in Jordan?",
    answer:
      "No. A foreign regulatory licence applies to the specific legal entity and activities authorised by that regulator. It does not independently establish authorisation by the Jordan Securities Commission. The entity operating your account and its local regulatory status must be verified separately.",
  },
  {
    question:
      "Can I complain to the JSC about an international forex broker?",
    answer:
      "The relevant complaint channel depends on the legal entity, its regulatory status and the circumstances of the dispute. The JSC may be relevant to activities within its jurisdiction, while an overseas account may require a complaint through the foreign institution and its applicable regulator.",
  },
];

/* =========================================================
   COUNTRY PAGE
========================================================= */

export default async function JordanEnglishPage() {
  const data = await getCountryV2Data("jordan");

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
      `JOD ${formatJOD(
        usdToJOD(broker.min_deposit!)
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
    "https://brokeralarab.com/en/best-brokers/jordan";

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl + "#webpage",
        url: pageUrl,
        name: JORDAN_EN_TITLE,
        description: JORDAN_EN_DESCRIPTION,
        inLanguage: "en-JO",
        dateModified: JORDAN_EN_UPDATED,
        spatialCoverage: {
          "@type": "Country",
          name: "Jordan",
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: "https://brokeralarab.com/countries/jordan.webp",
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
            name: "Jordan",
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
        title: JORDAN_EN_TITLE,
        description:
          "Find and compare forex brokers for traders living in Jordan. Review trading accounts, JSC regulation, international brokerage arrangements, spreads, platforms, Islamic accounts and Jordanian dinar payment options. Explore the practical differences between locally regulated and overseas trading accounts before choosing a provider.",
        mobileDescription:
          "Compare forex brokers in Jordan, JSC regulation, trading accounts, fees, platforms and JOD funding options.",
        heroImage: "/countries/jordan.webp",
        heroImageAlt:
          "Forex broker comparison and financial trading in Amman, Jordan",
        author: "Broker Alarab Editorial Team",
        updatedAt: JORDAN_EN_UPDATED,
      }}
      contents={contents}
      faqs={FAQS}
      sources={SOURCES}
      riskWarning="Forex and CFD trading involves substantial financial risk. Leveraged products may result in the loss of your entire trading capital or more where negative balance protection does not apply. Inclusion in this comparison does not establish authorisation by the Jordan Securities Commission or guarantee the safety or performance of an investment. Verify the contracting entity, applicable regulatory permissions and trading conditions before committing funds."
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
            "standard-vs-raw-spread",
            "gold-spread-trading-costs",
            "high-leverage-trading-risks",
          ]}
        />
      }
    >

      {/* =================================================
          FOREX REGULATION IN JORDAN
      ================================================= */}

      <ArticleSection
        id="forex-regulation"
        title="Is forex trading legal and regulated in Jordan?"
      >
        <Paragraph>
          Jordan has an established regulatory framework
          for financial services involving international
          markets. For retail traders, understanding this
          framework is especially important because the
          term forex broker can refer to several different
          business and account arrangements.
        </Paragraph>

        <Paragraph>
          A financial services company licensed in Jordan
          to deal in foreign markets is not necessarily
          operating under the same legal framework as an
          international brokerage website that accepts
          applications from Jordanian residents.
        </Paragraph>

        <Paragraph>
          Law No. 1 of 2017 governing dealings in foreign
          stock exchanges, together with related regulatory
          instructions, establishes requirements for
          financial institutions conducting these activities
          within Jordan.
        </Paragraph>

        <SubHeading>
          Who supervises financial trading in Jordan?
        </SubHeading>

        <Table
          headers={[
            "Authority",
            "Role",
          ]}
          rows={[
            [
              "Jordan Securities Commission (JSC)",
              "Licensing and supervision of financial services companies and regulated securities-related activities within its mandate.",
            ],
            [
              "Central Bank of Jordan (CBJ)",
              "Banking supervision, monetary policy and regulation of payment-related activities within its jurisdiction.",
            ],
            [
              "Amman Stock Exchange (ASE)",
              "Operation of the organised domestic securities market.",
            ],
          ]}
        />

        <Paragraph>
          Currency conversion through a bank, ownership of
          listed securities and speculative trading through
          leveraged forex or CFD contracts are different
          financial activities. They should not be treated
          as interchangeable simply because they involve
          financial markets.
        </Paragraph>

        <Note title="International availability is not local authorisation">
          A broker may accept customers from Jordan without
          being directly licensed by the JSC. Check the
          permissions of the specific company that would
          provide your account rather than relying on
          a general statement about the brokerage group.
        </Note>
      </ArticleSection>

      {/* =================================================
          JSC REGULATED FOREX BROKERS
      ================================================= */}

      <ArticleSection
        id="jsc-regulated-brokers"
        title="JSC-regulated forex brokers: what should you verify?"
      >
        <Paragraph>
          The Jordan Securities Commission is a central
          reference point for evaluating financial services
          companies that provide regulated foreign-market
          brokerage services in Jordan.
        </Paragraph>

        <Paragraph>
          Instead of searching only for a familiar broker
          brand, investors should look for the full
          registered company name and the exact activities
          covered by its licence.
        </Paragraph>

        <Paragraph>
          Our dedicated{" "}
          <InternalLink href="/en/licenses/jsc">
            Jordan Securities Commission regulation guide
          </InternalLink>{" "}
          explains the authority's role and provides
          additional context for evaluating brokerage
          regulation.
        </Paragraph>

        <SubHeading>
          Understanding the different brokerage roles
        </SubHeading>

        <Paragraph>
          Jordanian regulatory instructions distinguish
          between different financial services activities.
          A company that introduces customers to another
          broker does not necessarily have the same
          permissions as a financial broker authorised to
          conduct transactions on behalf of clients.
        </Paragraph>

        <Table
          headers={[
            "Business arrangement",
            "What investors should establish",
          ]}
          rows={[
            [
              "Locally licensed financial broker",
              "Whether the company is authorised to provide the specific foreign-market service.",
            ],
            [
              "Introducing broker",
              "Whether its authorisation is limited to introducing clients and which company supplies the actual trading account.",
            ],
            [
              "Foreign execution broker",
              "Which regulated overseas entity executes or provides the relevant transactions.",
            ],
            [
              "International brokerage group",
              "Which subsidiary holds the customer agreement and whether that entity has the relevant permissions.",
            ],
          ]}
        />

        <Paragraph>
          A foreign brokerage relationship through a
          licensed Jordanian financial services company
          should also be distinguished from opening an
          account directly through the overseas company's
          website.
        </Paragraph>

        <SubHeading>
          Five steps to verify a broker
        </SubHeading>

        <ArticleList
          items={[
            "Obtain the exact legal name shown on the proposed customer agreement.",
            "Check the company's regulatory status against the official register.",
            "Confirm that the licence covers the service being offered.",
            "Identify any overseas brokerage relationship involved in providing the account.",
            "Verify the company website, contact details and authorised payment arrangements.",
          ]}
        />

        <Paragraph>
          For international brokerage licences, see our{" "}
          <InternalLink href="/en/licenses">
            financial regulators directory
          </InternalLink>{" "}
          and practical guide to{" "}
          <InternalLink href="/en/articles/how-to-verify-forex-broker-license">
            verifying a forex broker licence
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          LOCAL VS INTERNATIONAL
      ================================================= */}

      <ArticleSection
        id="local-vs-international"
        title="Local vs international forex brokers in Jordan"
      >
        <Paragraph>
          One of the most important decisions for traders
          in Amman, Irbid, Zarqa and other parts of Jordan
          is determining which financial institution will
          actually provide and maintain their trading
          account.
        </Paragraph>

        <Paragraph>
          Comparing broker websites without examining the
          underlying legal arrangement may lead to
          misleading conclusions about account protection,
          payment security and complaint options.
        </Paragraph>

        <Table
          headers={[
            "Feature",
            "Jordanian licensed provider",
            "Direct overseas account",
          ]}
          rows={[
            [
              "Regulatory framework",
              "Jordanian rules applicable to the authorised activity",
              "Rules applicable to the foreign contracting entity",
            ],
            [
              "Account relationship",
              "Depends on the local provider and brokerage arrangement",
              "Usually directly with the assigned overseas entity",
            ],
            [
              "Funding",
              "Local payment channels may be available",
              "International transfers, cards or supported payment providers",
            ],
            [
              "Account currency",
              "Depends on the product and provider",
              "USD and other supported account currencies",
            ],
            [
              "Customer support",
              "Local contact and Arabic support may be available",
              "Depends on the broker and service region",
            ],
            [
              "Dispute handling",
              "Applicable Jordanian procedures and contractual arrangements",
              "Foreign complaint procedures and contractual jurisdiction",
            ],
          ]}
        />

        <SubHeading>
          Does a foreign licence provide the same protection?
        </SubHeading>

        <Paragraph>
          International regulatory frameworks differ
          considerably. Rules concerning client money,
          retail leverage, negative balance protection and
          compensation mechanisms may depend on the
          jurisdiction and customer classification.
        </Paragraph>

        <Paragraph>
          Even within a single brokerage group, customers
          registered under different subsidiaries may
          receive different contractual protections.
        </Paragraph>

        <Note title="Check the account, not just the brand">
          The regulatory logos displayed on a broker's
          website may relate to several companies within
          the group. Identify which company would contract
          with you as a Jordanian resident.
        </Note>

        <Paragraph>
          The{" "}
          <InternalLink href="/en/brokers">
            Broker Alarab broker review directory
          </InternalLink>{" "}
          provides individual company profiles that can
          assist with further research.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          BROKER SELECTION
      ================================================= */}

      <ArticleSection
        id="broker-selection"
        title="How to choose a forex broker in Jordan"
      >
        <Paragraph>
          A broker offering competitive EUR/USD spreads may
          still be unsuitable if its funding arrangements
          are expensive, its account conditions are unclear
          or its regulatory framework does not match your
          expectations.
        </Paragraph>

        <Paragraph>
          For Jordan-based traders, the complete cost and
          structure of the account deserve greater
          attention than individual promotional features.
        </Paragraph>

        <Table
          title="Forex broker comparison criteria for Jordan"
          headers={[
            "Priority",
            "What to compare",
          ]}
          rows={[
            [
              "Regulation",
              "Legal entity, authorised activities and applicable jurisdiction",
            ],
            [
              "Account eligibility",
              "Acceptance of Jordanian residents and required documentation",
            ],
            [
              "Total trading cost",
              "Spread, commission, financing, conversion and administrative fees",
            ],
            [
              "Local funding",
              "Available deposit methods and cost of receiving withdrawals in Jordan",
            ],
            [
              "Trading software",
              "MT4, MT5, cTrader or proprietary platform functionality",
            ],
            [
              "Account conditions",
              "Contract size, minimum trade size, margin requirements and execution policies",
            ],
            [
              "Customer service",
              "Language availability and ability to resolve account-related requests",
            ],
          ]}
        />

        <SubHeading>
          Compare individual accounts rather than headline offers
        </SubHeading>

        <Paragraph>
          Two accounts provided by the same brokerage firm
          may have substantially different pricing
          arrangements, minimum deposits, financing
          conditions and available instruments.
        </Paragraph>

        <Paragraph>
          For a more detailed analysis, use our{" "}
          <InternalLink href="/en/compare">
            forex broker comparison tool
          </InternalLink>{" "}
          or explore individual account specifications
          through the{" "}
          <InternalLink href="/en/compare-accounts">
            trading account comparison directory
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          What beginners should prioritise
        </SubHeading>

        <ArticleList
          items={[
            "Clear account documentation and understandable fee structures.",
            "Access to a demonstration account before committing real money.",
            "Transparent minimum trade sizes and margin requirements.",
            "Practical educational resources and accessible customer support.",
            "Straightforward withdrawal procedures without unclear conditions.",
          ]}
        />

        <Paragraph>
          New traders should not use a large welcome bonus,
          high advertised leverage or a low minimum deposit
          as their primary selection criterion.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          ACCOUNT ELIGIBILITY
      ================================================= */}

      <ArticleSection
        id="account-eligibility"
        title="Opening a forex trading account as a Jordanian resident"
      >
        <Paragraph>
          Brokerage account eligibility depends not only
          on nationality but also on your actual country of
          residence, tax residency, identity documentation
          and the legal restrictions applicable to the
          financial institution.
        </Paragraph>

        <Paragraph>
          Jordanian citizens living in Jordan and foreign
          nationals residing in Jordan may therefore face
          different onboarding requirements even when
          applying to the same broker.
        </Paragraph>

        <Table
          headers={[
            "Possible document",
            "Purpose",
          ]}
          rows={[
            [
              "Jordanian national ID",
              "Identity verification for eligible Jordanian citizens",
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
              "Bank statement or utility bill",
              "Proof of residential address where accepted",
            ],
            [
              "Tax residency declaration",
              "Identification of applicable tax reporting obligations",
            ],
            [
              "Source-of-funds documents",
              "Additional compliance checks when required",
            ],
          ]}
        />

        <SubHeading>
          Forex trading for expatriates living in Jordan
        </SubHeading>

        <Paragraph>
          An expatriate working or living in Jordan should
          confirm that the broker accepts both their
          nationality and residential jurisdiction.
        </Paragraph>

        <Paragraph>
          Holding a foreign passport does not automatically
          make an applicant eligible for an account under
          a European, British or Australian regulated
          subsidiary.
        </Paragraph>

        <SubHeading>
          Jordanian citizens living abroad
        </SubHeading>

        <Paragraph>
          Jordanians residing in another country may be
          subject to the onboarding rules and regulatory
          requirements applicable to that country.
          Citizenship alone should not determine which
          brokerage entity provides an account.
        </Paragraph>

        <Paragraph>
          If your country of residence changes, contact
          your broker to establish whether your existing
          account arrangement remains eligible.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          JOD FUNDING AND WITHDRAWALS
      ================================================= */}

      <ArticleSection
        id="jod-funding"
        title="Forex deposits and withdrawals in Jordanian dinars"
      >
        <Paragraph>
          Funding a forex account from Jordan involves more
          than checking whether a broker accepts bank
          transfers or Visa and Mastercard payments.
        </Paragraph>

        <Paragraph>
          The relevant questions are which currency the
          broker uses, who receives the payment, what
          conversion rate applies and whether withdrawals
          can be returned through an accessible payment
          channel.
        </Paragraph>

        <SubHeading>
          Common payment methods for Jordanian traders
        </SubHeading>

        <Table
          headers={[
            "Payment method",
            "Important considerations",
          ]}
          rows={[
            [
              "International bank transfer",
              "Sender charges, intermediary bank fees and beneficiary details",
            ],
            [
              "Local bank transfer",
              "Availability through the relevant provider and verification of the receiving account",
            ],
            [
              "Visa or Mastercard",
              "Card issuer restrictions, conversion fees and merchant acceptance",
            ],
            [
              "CliQ",
              "Domestic instant transfers where legitimately supported",
            ],
            [
              "Online payment providers",
              "Country eligibility, verification and withdrawal conditions",
            ],
            [
              "Mobile wallets",
              "Compatibility with the broker's authorised payment channels",
            ],
          ]}
        />

        <SubHeading>
          Funding through Jordanian banks
        </SubHeading>

        <Paragraph>
          Traders holding accounts with institutions such
          as Arab Bank, Housing Bank, Bank of Jordan or
          Jordan Islamic Bank should review their bank's
          outgoing transfer requirements, foreign currency
          charges and policies concerning financial
          trading-related payments.
        </Paragraph>

        <Paragraph>
          The presence of a familiar Jordanian bank does
          not establish a partnership between that bank
          and any brokerage company.
        </Paragraph>

        <SubHeading>
          Can CliQ be used for forex deposits?
        </SubHeading>

        <Paragraph>
          CliQ enables domestic instant transfers between
          participating bank accounts and mobile wallets
          in Jordan. It should not be confused with an
          international brokerage funding network.
        </Paragraph>

        <Paragraph>
          A request to send a payment through CliQ to an
          individual, an account manager or an unexplained
          third party should be treated as a significant
          warning sign.
        </Paragraph>

        <Note title="Verify the payment beneficiary">
          Only transfer funds through an officially
          documented payment arrangement. Establish the
          identity of the recipient and its relationship
          to the contracting brokerage company before
          authorising any payment.
        </Note>

        <SubHeading>
          Converting Jordanian dinars into US dollars
        </SubHeading>

        <Paragraph>
          The Jordanian dinar maintains a fixed exchange
          rate arrangement against the US dollar.
          For illustrative calculations, this guide uses
          approximately JOD 0.709 per US dollar.
        </Paragraph>

        <Table
          title="Illustrative JOD to USD conversion"
          headers={[
            "Amount in JOD",
            "Approximate USD equivalent",
          ]}
          rows={[
            ["JOD 50", "$70.52"],
            ["JOD 100", "$141.04"],
            ["JOD 250", "$352.61"],
            ["JOD 500", "$705.22"],
            ["JOD 1,000", "$1,410.44"],
            ["JOD 2,000", "$2,820.87"],
          ]}
        />

        <Paragraph>
          These figures exclude bank fees, payment provider
          charges and differences between reference and
          transaction exchange rates.
        </Paragraph>

        <SubHeading>
          Why fixed withdrawal fees matter
        </SubHeading>

        <Paragraph>
          A fixed transfer fee can have a particularly
          large effect on smaller accounts. For example,
          consider a hypothetical payment charge of
          JOD 3 applied to different withdrawal amounts.
        </Paragraph>

        <Table
          headers={[
            "Withdrawal",
            "Example fee",
            "Percentage cost",
          ]}
          rows={[
            ["JOD 50", "JOD 3", "6.0%"],
            ["JOD 100", "JOD 3", "3.0%"],
            ["JOD 250", "JOD 3", "1.2%"],
            ["JOD 500", "JOD 3", "0.6%"],
          ]}
        />

        <Paragraph>
          This example illustrates why payment costs should
          be included in a broker comparison alongside
          spreads and commissions. It does not represent
          a fee charged by a particular Jordanian bank
          or forex broker.
        </Paragraph>

        <SubHeading>
          Receiving withdrawals in a Jordanian bank account
        </SubHeading>

        <ArticleList
          items={[
            "Check whether withdrawals must be returned to the original funding method.",
            "Confirm the required account holder name and beneficiary information.",
            "Review broker processing fees and potential intermediary bank charges.",
            "Establish whether the receiving account accepts the withdrawal currency.",
            "Keep transaction confirmations and documentation of the original deposit.",
          ]}
        />
      </ArticleSection>

      {/* =================================================
          MINIMUM DEPOSITS
      ================================================= */}

      {deposits.length > 0 && (
        <ArticleSection
          id="minimum-deposit"
          title="Forex broker minimum deposits in Jordanian dinars"
        >
          <Paragraph>
            International brokers frequently advertise
            minimum deposit requirements in US dollars.
            The following comparison converts available
            broker information into approximate Jordanian
            dinar equivalents.
          </Paragraph>

          <Table
            headers={[
              "Forex broker",
              "Minimum deposit (USD)",
              "Approximate equivalent (JOD)",
            ]}
            rows={deposits}
          />

          <Paragraph>
            The conversion uses an illustrative rate of
            JOD 0.709 per US dollar. Actual funding
            requirements may depend on the selected
            account, payment method, legal entity and
            applicable transaction costs.
          </Paragraph>

          <SubHeading>
            Is the lowest minimum deposit necessarily better?
          </SubHeading>

          <Paragraph>
            A low initial deposit may make an account
            easier to access, but it does not establish
            that the account has suitable trading
            conditions or sufficient available margin.
          </Paragraph>

          <Paragraph>
            Minimum trade size, instrument specifications
            and leveraged exposure determine how sensitive
            an account is to market movements.
          </Paragraph>

          <Paragraph>
            Explore our guide to{" "}
            <InternalLink href="/en/articles/how-much-money-to-start-forex-trading">
              forex trading account capital requirements
            </InternalLink>{" "}
            for more information about the distinction
            between a broker's entry requirement and
            actual trading exposure.
          </Paragraph>
        </ArticleSection>
      )}

      {/* =================================================
          TRADING COSTS
      ================================================= */}

      <ArticleSection
        id="trading-costs"
        title="Forex spreads, commissions and trading fees in Jordan"
      >
        <Paragraph>
          Comparing forex brokers based exclusively on
          advertised spreads provides an incomplete view
          of the cost of maintaining a trading account.
        </Paragraph>

        <Paragraph>
          A complete comparison should include execution
          costs, commission charges, overnight financing,
          currency conversion and any account-related fees.
        </Paragraph>

        <Table
          headers={[
            "Cost category",
            "What it represents",
          ]}
          rows={[
            [
              "Spread",
              "Difference between the bid and ask prices",
            ],
            [
              "Trading commission",
              "Separate transaction fee where applicable",
            ],
            [
              "Overnight financing",
              "Adjustment for positions held beyond the relevant rollover time",
            ],
            [
              "Slippage",
              "Difference between requested and executed prices",
            ],
            [
              "Currency conversion",
              "Cost of converting JOD or another currency into the account currency",
            ],
            [
              "Administrative charges",
              "Account-specific fees, including possible inactivity or swap-free charges",
            ],
          ]}
        />

        <SubHeading>
          Standard accounts versus raw spread accounts
        </SubHeading>

        <Paragraph>
          Standard accounts commonly incorporate more of
          the trading cost into the spread. Raw spread
          accounts may display narrower spreads while
          charging a separate commission.
        </Paragraph>

        <Paragraph>
          Consider the following hypothetical EUR/USD
          example using a position size of 0.10 standard
          lot, for which one pip is approximately USD 1
          in a USD-denominated account.
        </Paragraph>

        <Table
          title="Illustrative standard and raw account pricing"
          headers={[
            "Cost factor",
            "Standard account",
            "Raw account",
          ]}
          rows={[
            ["Position size", "0.10 lot", "0.10 lot"],
            ["Example spread", "0.9 pips", "0.1 pips"],
            ["Spread cost", "$0.90", "$0.10"],
            ["Round-turn commission", "$0.00", "$0.70"],
            ["Total example cost", "$0.90", "$0.80"],
            ["Approximate JOD cost", "JOD 0.638", "JOD 0.567"],
          ]}
        />

        <Paragraph>
          These are hypothetical figures rather than
          broker quotes. Actual spreads fluctuate, and
          commissions, slippage and financing charges
          can change the final cost.
        </Paragraph>

        <Paragraph>
          See our detailed comparison of{" "}
          <InternalLink href="/en/articles/standard-vs-raw-spread">
            standard and raw spread accounts
          </InternalLink>{" "}
          and our explanation of{" "}
          <InternalLink href="/en/articles/fixed-vs-variable-spread">
            fixed versus variable spreads
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          Overnight financing and account holding costs
        </SubHeading>

        <Paragraph>
          Traders who maintain positions for several days
          should pay particular attention to overnight
          financing, instrument-specific settlement
          conventions and any alternative administrative
          charges.
        </Paragraph>

        <Paragraph>
          A broker with competitive intraday pricing may
          have a different cost profile for positions held
          over several trading sessions.
        </Paragraph>

        <Paragraph>
          Learn how these adjustments work in our{" "}
          <InternalLink href="/en/articles/forex-swap-fees-calculation">
            forex swap fees calculation guide
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          TRADING PLATFORMS
      ================================================= */}

      <ArticleSection
        id="trading-platforms"
        title="Best forex trading platforms and apps for Jordanian traders"
      >
        <Paragraph>
          Platform availability varies across brokerage
          companies and account types. Traders in Jordan
          may encounter MetaTrader 4, MetaTrader 5,
          cTrader and proprietary trading applications.
        </Paragraph>

        <Paragraph>
          Platform selection should focus on functionality,
          supported instruments, account integration and
          order management rather than popularity alone.
        </Paragraph>

        <Table
          headers={[
            "Platform",
            "Key comparison features",
          ]}
          rows={[
            [
              "MetaTrader 4 (MT4)",
              "Established forex platform, technical indicators and MQL4 automated trading tools",
            ],
            [
              "MetaTrader 5 (MT5)",
              "Multi-asset functionality, additional timeframes and MQL5 development environment",
            ],
            [
              "cTrader",
              "Order management tools, account analytics and supported automation features",
            ],
            [
              "Proprietary web platforms",
              "Broker-specific charts, execution tools and integrated account management",
            ],
            [
              "Mobile trading apps",
              "Position monitoring, order management, alerts and mobile security",
            ],
          ]}
        />

        <SubHeading>
          Trading while travelling or away from a desktop
        </SubHeading>

        <Paragraph>
          A trading application should allow users to
          review open positions, inspect available margin
          and manage orders through a secure connection.
        </Paragraph>

        <ArticleList
          items={[
            "Clear display of balance, equity and available margin.",
            "Access to pending orders and open position details.",
            "Reliable account authentication and security settings.",
            "Transparent instrument specifications.",
            "Accurate transaction history and account statements.",
          ]}
        />

        <Paragraph>
          Explore our{" "}
          <InternalLink href="/en/articles/mt5-vs-ctrader">
            MetaTrader 5 versus cTrader comparison
          </InternalLink>{" "}
          for a closer look at the differences between
          two widely used trading platforms.
        </Paragraph>

        <Note title="A trading platform is not a financial licence">
          The availability of MT4, MT5 or cTrader does
          not demonstrate that a brokerage company is
          authorised in Jordan. Platform technology and
          financial regulation must be evaluated separately.
        </Note>
      </ArticleSection>

      {/* =================================================
          ISLAMIC ACCOUNTS
      ================================================= */}

      <ArticleSection
        id="islamic-accounts"
        title="Islamic forex trading accounts in Jordan"
      >
        <Paragraph>
          Swap-free accounts are an important consideration
          for traders in Jordan who wish to avoid
          conventional overnight interest-related
          adjustments.
        </Paragraph>

        <Paragraph>
          However, account descriptions such as Islamic
          account and swap-free account should be examined
          alongside the actual contractual conditions.
          Brokers do not necessarily use identical pricing
          structures or eligibility requirements.
        </Paragraph>

        <SubHeading>
          What to check before opening a swap-free account
        </SubHeading>

        <Table
          headers={[
            "Account condition",
            "Why it matters",
          ]}
          rows={[
            [
              "Eligibility",
              "Whether Jordanian residents qualify for the arrangement",
            ],
            [
              "Supported instruments",
              "Whether forex, gold, indices and other products qualify",
            ],
            [
              "Holding period",
              "Whether fees become applicable after a specified number of days",
            ],
            [
              "Alternative charges",
              "Whether administrative fees replace conventional financing charges",
            ],
            [
              "Pricing differences",
              "Whether spreads or commissions differ from other accounts",
            ],
            [
              "Account documentation",
              "Whether all conditions are available in writing",
            ],
          ]}
        />

        <SubHeading>
          Islamic account terminology and local regulation
        </SubHeading>

        <Paragraph>
          The Jordan Securities Commission has addressed
          the use of religious terminology and related
          marketing representations by regulated financial
          services companies.
        </Paragraph>

        <Paragraph>
          Claims about compliance with Islamic finance
          principles should be supported by appropriate
          documentation rather than relying solely on
          promotional descriptions.
        </Paragraph>

        <Paragraph>
          Removing a conventional overnight swap does not
          independently resolve questions concerning
          leverage, ownership, settlement or the
          contractual structure of derivatives.
        </Paragraph>

        <Note title="Review the underlying contract">
          Swap-free status is a specific account feature,
          not a universal religious approval of every
          instrument available through that account.
          Seek qualified guidance if Sharia compliance
          is a deciding factor in your selection.
        </Note>

        <Paragraph>
          Use our{" "}
          <InternalLink href="/en/compare-accounts">
            forex account comparison pages
          </InternalLink>{" "}
          to explore available account specifications
          and pricing arrangements.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          AVAILABLE MARKETS
      ================================================= */}

      <ArticleSection
        id="tradable-markets"
        title="Forex, gold and international markets available to Jordanian traders"
      >
        <Paragraph>
          Although the Jordanian dinar is the domestic
          currency, international forex trading activity
          commonly centres on major currency pairs and
          other instruments quoted in US dollars.
        </Paragraph>

        <Paragraph>
          The instruments available to a particular
          account depend on the broker's product
          permissions, trading platform and contracting
          entity.
        </Paragraph>

        <Table
          headers={[
            "Market",
            "Common instruments",
          ]}
          rows={[
            [
              "Major forex pairs",
              "EUR/USD, GBP/USD, USD/JPY, USD/CHF",
            ],
            [
              "Cross currency pairs",
              "EUR/GBP, EUR/JPY, GBP/JPY",
            ],
            [
              "Precious metals",
              "Gold (XAU/USD) and silver (XAG/USD)",
            ],
            [
              "Energy",
              "WTI crude oil and Brent crude oil",
            ],
            [
              "US stock indices",
              "S&P 500, Nasdaq 100 and US30",
            ],
            [
              "International shares",
              "Listed securities or share CFDs, depending on the account",
            ],
          ]}
        />

        <SubHeading>
          Gold trading in Jordan
        </SubHeading>

        <Paragraph>
          Gold has an established role in household
          savings and investment decisions across Jordan.
          Online gold trading, however, may involve a
          substantially different financial arrangement
          from buying physical gold through a local
          merchant.
        </Paragraph>

        <Paragraph>
          XAU/USD CFDs generally provide exposure to gold
          price movements without giving the trader
          ownership of physical metal.
        </Paragraph>

        <Table
          headers={[
            "Feature",
            "Physical gold",
            "Gold CFD",
          ]}
          rows={[
            [
              "Ownership",
              "Physical metal ownership",
              "Contractual price exposure",
            ],
            [
              "Common pricing",
              "Local gold price in JOD",
              "International quotation in USD",
            ],
            [
              "Costs",
              "Dealer margin, manufacturing or storage costs",
              "Spread, commission and possible financing",
            ],
            [
              "Leverage",
              "Generally absent when purchased outright",
              "May be available under the account conditions",
            ],
            [
              "Contract duration",
              "No brokerage rollover for outright ownership",
              "Depends on the instrument and broker",
            ],
          ]}
        />

        <SubHeading>
          Understanding gold exposure in JOD
        </SubHeading>

        <Paragraph>
          Suppose a hypothetical CFD position represents
          exposure to 10 troy ounces of gold. A USD 5
          movement in the gold price would produce a
          USD 50 change in the position's value before
          transaction costs.
        </Paragraph>

        <Paragraph>
          At the illustrative conversion rate used in
          this guide, USD 50 is approximately JOD 35.45.
          The movement can represent either a gain or
          a loss depending on the direction of the
          position.
        </Paragraph>

        <Paragraph>
          The actual contract size and margin requirement
          must be obtained from the broker's instrument
          specifications.
        </Paragraph>

        <Paragraph>
          Related guides:
        </Paragraph>

        <ArticleList
          items={[
            <InternalLink
              key="gold-beginners"
              href="/en/articles/gold-trading-for-beginners"
            >
              Gold trading for beginners
            </InternalLink>,
            <InternalLink
              key="gold-costs"
              href="/en/articles/gold-spread-trading-costs"
            >
              Understanding gold spreads and trading costs
            </InternalLink>,
            <InternalLink
              key="physical-gold"
              href="/en/articles/gold-trading-vs-physical-gold"
            >
              Gold trading versus owning physical gold
            </InternalLink>,
          ]}
        />

        <SubHeading>
          Trading US indices from Jordan
        </SubHeading>

        <Paragraph>
          Exposure to US equity indices is available
          through various financial instruments, including
          index CFDs where supported.
        </Paragraph>

        <Paragraph>
          Index CFDs have their own contract sizes, market
          schedules, financing adjustments and margin
          requirements. These can differ significantly
          from those applied to currency pairs.
        </Paragraph>

        <Paragraph>
          See our guide to{" "}
          <InternalLink href="/en/articles/how-to-trade-us30">
            trading the US30 index
          </InternalLink>{" "}
          for information about the instrument and its
          market characteristics.
        </Paragraph>

        <SubHeading>
          Amman Stock Exchange versus online CFD trading
        </SubHeading>

        <Paragraph>
          The Amman Stock Exchange provides an organised
          market for domestic listed securities. This
          differs from accessing international forex and
          CFD markets through an online trading account.
        </Paragraph>

        <Paragraph>
          Investors should distinguish actual ownership
          of company shares from derivative exposure to
          their price movements.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <InternalLink href="/en/articles/stocks-vs-cfds">
            stocks versus CFDs guide
          </InternalLink>{" "}
          explains these structural differences in more
          detail.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          FOREX MARKET HOURS
      ================================================= */}

      <ArticleSection
        id="trading-hours"
        title="Forex trading hours in Jordan: Amman local time"
      >
        <Paragraph>
          Jordan uses UTC+3 throughout the year under its
          current time arrangement. The opening and
          closing times of overseas financial markets
          can nevertheless change relative to Amman
          because the United Kingdom and United States
          observe seasonal clock changes.
        </Paragraph>

        <Paragraph>
          For traders based in Jordan, the London and
          New York sessions generally overlap during
          the afternoon and evening.
        </Paragraph>

        <Table
          title="Approximate forex sessions in Jordan local time"
          headers={[
            "Trading session",
            "Daylight saving period",
            "Standard time period",
          ]}
          rows={[
            [
              "Tokyo",
              "03:00 – 12:00",
              "03:00 – 12:00",
            ],
            [
              "London",
              "10:00 – 19:00",
              "11:00 – 20:00",
            ],
            [
              "New York",
              "15:00 – 00:00",
              "16:00 – 01:00",
            ],
            [
              "London–New York overlap",
              "15:00 – 19:00",
              "16:00 – 20:00",
            ],
          ]}
        />

        <Paragraph>
          These are indicative market session conventions.
          UK and US daylight saving schedules do not
          change on identical dates, so the relationship
          between sessions can temporarily differ.
        </Paragraph>

        <SubHeading>
          US stock market hours in Amman
        </SubHeading>

        <Table
          headers={[
            "US market period",
            "Jordan local time",
          ]}
          rows={[
            [
              "US standard time",
              "17:30 – 00:00",
            ],
            [
              "US daylight saving time",
              "16:30 – 23:00",
            ],
          ]}
        />

        <Paragraph>
          These times refer to the regular US equities
          session. Index CFDs, extended-hours products
          and other derivatives may follow different
          trading schedules.
        </Paragraph>

        <SubHeading>
          Trading during US economic announcements
        </SubHeading>

        <Paragraph>
          US employment releases, inflation reports and
          central bank announcements can produce rapid
          changes in currency, gold and stock index prices
          during Jordan's afternoon and evening hours.
        </Paragraph>

        <Paragraph>
          Liquidity does not guarantee stable execution.
          Spreads may widen, prices may move abruptly
          and execution can differ from requested prices
          during volatile market conditions.
        </Paragraph>

        <Paragraph>
          Check the{" "}
          <InternalLink href="/en/tools/market-hours">
            live forex market hours tool
          </InternalLink>{" "}
          and our{" "}
          <InternalLink href="/en/articles/new-york-forex-session">
            New York forex trading session guide
          </InternalLink>{" "}
          for additional information about international
          market schedules.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          TAXATION
      ================================================= */}

      <ArticleSection
        id="forex-tax"
        title="Are forex trading profits taxable in Jordan?"
      >
        <Paragraph>
          The tax treatment of forex trading income in
          Jordan cannot be determined solely by whether
          a brokerage company is located inside or
          outside the country.
        </Paragraph>

        <Paragraph>
          Relevant factors may include the tax residency
          of the individual, the source of investment
          funds, the nature of the trading activity and
          the classification of the resulting income.
        </Paragraph>

        <Paragraph>
          Article 3 of Jordan's Income Tax Law contains
          provisions addressing certain net income
          generated outside the Kingdom by residents
          from funds or deposits originating in Jordan.
        </Paragraph>

        <Paragraph>
          Whether a particular forex or CFD trading
          arrangement falls within these provisions
          requires an assessment of the individual's
          circumstances and the applicable legislation.
        </Paragraph>

        <SubHeading>
          Financial records worth maintaining
        </SubHeading>

        <ArticleList
          items={[
            "Annual and monthly brokerage account statements.",
            "Records of realised trading gains and losses.",
            "Deposit and withdrawal confirmations.",
            "Transaction fees and financing adjustments.",
            "Currency conversion records.",
            "Documentation establishing tax residency and the source of investment funds.",
          ]}
        />

        <Note title="Overseas accounts are not automatically tax-free">
          Holding a trading account outside Jordan or
          receiving withdrawals through a foreign payment
          provider does not independently establish a tax
          exemption. Consult a qualified Jordanian tax
          professional for an assessment of your situation.
        </Note>
      </ArticleSection>

      {/* =================================================
          INVESTOR PROTECTION
      ================================================= */}

      <ArticleSection
        id="broker-safety"
        title="Investor protection and forex broker safety in Jordan"
      >
        <Paragraph>
          Broker safety involves evaluating the relevant
          regulatory framework, account structure and
          financial arrangements rather than relying on
          the reputation of a trading platform or the
          promises of an account representative.
        </Paragraph>

        <SubHeading>
          Understanding client money protection
        </SubHeading>

        <Paragraph>
          Financial services regulations may impose
          requirements concerning how client funds are
          maintained and administered. The applicable
          protections depend on the institution, its
          regulatory permissions and the nature of the
          financial service.
        </Paragraph>

        <Paragraph>
          Segregation of client money should not be
          interpreted as a guarantee against every
          financial loss or operational failure.
          Investor compensation arrangements also have
          specific eligibility conditions.
        </Paragraph>

        <Table
          headers={[
            "Protection feature",
            "What to establish",
          ]}
          rows={[
            [
              "Client money handling",
              "Applicable regulatory and account segregation requirements",
            ],
            [
              "Negative balance protection",
              "Whether the relevant legal entity and account provide this protection",
            ],
            [
              "Compensation arrangements",
              "Eligibility, jurisdiction and scope of any applicable scheme",
            ],
            [
              "Margin close-out rules",
              "Circumstances under which positions may be closed automatically",
            ],
            [
              "Complaint procedures",
              "The organisation responsible for reviewing account disputes",
            ],
          ]}
        />

        <SubHeading>
          Warning signs of unauthorised trading offers
        </SubHeading>

        <Paragraph>
          Traders in Jordan may encounter financial
          promotions through social media, messaging
          applications, telephone calls and informal
          investment groups.
        </Paragraph>

        <Paragraph>
          These channels may be used by both legitimate
          businesses and unauthorised operators. The
          identity and permissions of the company must
          therefore be independently established.
        </Paragraph>

        <ArticleList
          items={[
            "Guaranteed monthly investment returns or claims of risk-free forex trading.",
            "Requests to transfer money to personal bank accounts or unexplained mobile wallets.",
            "Pressure to increase deposits immediately after opening an account.",
            "Claims of JSC regulation that cannot be verified through official records.",
            "Requests for additional payments to release existing account balances.",
            "Attempts to obtain remote access to your phone or computer.",
            "Customer agreements that identify a different company from the one advertised.",
          ]}
        />

        <Paragraph>
          See our guide to{" "}
          <InternalLink href="/en/articles/how-to-detect-scam-brokers">
            identifying fraudulent forex brokers
          </InternalLink>{" "}
          for additional warning signs and verification
          procedures.
        </Paragraph>

        <SubHeading>
          Submitting a complaint against a forex broker
        </SubHeading>

        <Paragraph>
          If a dispute arises, identify the company
          responsible for the account and establish
          which regulatory authority has jurisdiction
          over the relevant activity.
        </Paragraph>

        <Paragraph>
          The Jordan Securities Commission may be
          relevant to matters involving institutions
          and activities within its regulatory mandate.
          An account maintained with an overseas entity
          may instead require use of a foreign complaint
          mechanism.
        </Paragraph>

        <ArticleList
          items={[
            "Retain the signed customer agreement.",
            "Preserve written communications and account statements.",
            "Record the relevant transactions and payment confirmations.",
            "Submit a documented complaint through the broker's official procedure.",
            "Identify the competent regulatory or dispute resolution authority.",
          ]}
        />

        <Paragraph>
          Our guide to{" "}
          <InternalLink href="/en/articles/how-to-file-forex-broker-complaint">
            filing a forex broker complaint
          </InternalLink>{" "}
          explains how to organise supporting information
          and document disputes.
        </Paragraph>

        <SubHeading>
          Assessing leverage and financial exposure
        </SubHeading>

        <Paragraph>
          Regulation does not eliminate the market risk
          associated with forex and CFD trading.
        </Paragraph>

        <Paragraph>
          Leverage increases the financial exposure of a
          position relative to the margin required to
          open it. As a result, relatively small market
          movements can produce substantial changes in
          account equity.
        </Paragraph>

        <Paragraph>
          Trading calculators can help illustrate the
          relationship between account balance, position
          size, margin requirements and potential price
          movements.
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
                Forex lot size calculator
              </InternalLink>,
              <InternalLink
                key="leverage"
                href="/en/tools/leverage-calculator"
              >
                Leverage calculator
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
          For additional background, explore our guide to{" "}
          <InternalLink href="/en/articles/high-leverage-trading-risks">
            high-leverage forex trading risks
          </InternalLink>{" "}
          and the{" "}
          <InternalLink href="/en/learn-trading">
            Broker Alarab trading education centre
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

    </CountryLayout>
  );
}