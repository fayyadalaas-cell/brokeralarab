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
   SYRIA — ENGLISH COUNTRY PAGE V2
========================================================= */

export const SYRIA_EN_TITLE =
  "Best Forex Brokers in Syria 2027";

export const SYRIA_EN_DESCRIPTION =
  "Compare the best forex brokers for Syria in 2027. Check Syrian resident eligibility, regulation, trading accounts, Islamic accounts, platforms and funding options.";

export const SYRIA_EN_UPDATED = "2026-12-26";

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const CONTENTS = [
  {
    id: "top-brokers",
    label: "Best forex brokers in Syria",
  },
  {
    id: "compare-accounts",
    label: "Compare forex trading accounts",
  },
  {
    id: "broker-availability",
    label: "Brokers accepting Syrian residents",
  },
  {
    id: "sanctions",
    label: "Forex trading after sanctions relief",
  },
  {
    id: "residency",
    label: "Syrian nationality vs residency",
  },
  {
    id: "regulation",
    label: "Forex regulation in Syria",
  },
  {
    id: "account-opening",
    label: "Account opening and verification",
  },
  {
    id: "funding",
    label: "Deposits and withdrawals",
  },
  {
    id: "syrian-pound",
    label: "The new Syrian pound and USD accounts",
  },
  {
    id: "minimum-deposits",
    label: "Minimum deposit requirements",
  },
  {
    id: "account-costs",
    label: "Compare forex fees and accounts",
  },
  {
    id: "islamic-accounts",
    label: "Islamic and swap-free accounts",
  },
  {
    id: "platforms",
    label: "Best forex trading platforms",
  },
  {
    id: "markets",
    label: "Gold, forex and global markets",
  },
  {
    id: "market-hours",
    label: "Trading hours in Damascus",
  },
  {
    id: "investor-protection",
    label: "Broker safety and client protection",
  },
  {
    id: "taxation",
    label: "Tax residence and financial records",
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

function formatAmount(value: number) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 2,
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
   OFFICIAL SOURCES
========================================================= */

const SOURCES = [
  {
    name: "US Treasury — Office of Foreign Assets Control (OFAC)",
    url: "https://ofac.treasury.gov/sanctions-programs-and-country-information/paarss",
    description:
      "Official information on the revocation of comprehensive US sanctions on Syria and the targeted sanctions authorities that remain in effect.",
  },
  {
    name: "Central Bank of Syria — Currency Replacement Instructions",
    url: "https://sana.sy/economy/2365226/",
    description:
      "Central Bank of Syria instructions concerning the introduction of the new Syrian pound, published by the Syrian Arab News Agency.",
  },
];

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQS = [
  {
    question:
      "What are the best forex brokers in Syria in 2027?",
    answer:
      "The most suitable forex broker depends on whether the provider can lawfully serve your country of residence, which legal entity offers the account, its regulatory authorisation, trading costs and available funding methods. Our Syria broker comparison brings together the providers and account information listed for this market.",
  },
  {
    question:
      "Which international forex brokers accept Syrian residents?",
    answer:
      "Broker eligibility policies vary and can change. The comparison on this page identifies brokers listed for the Syrian market, but prospective customers should obtain current confirmation of residential eligibility, account jurisdiction, document requirements and payment availability directly from the provider.",
  },
  {
    question:
      "Can Syrian residents trade forex after the lifting of US sanctions?",
    answer:
      "The removal of comprehensive US sanctions changed the international financial environment surrounding Syria. However, individual brokers, banks and payment processors retain their own compliance policies, and international sanctions relief does not establish local authorisation for retail forex services.",
  },
  {
    question:
      "Was the Caesar Act repealed?",
    answer:
      "Yes. According to OFAC, the Caesar Syria Civilian Protection Act was repealed on December 18, 2025. Separate targeted sanctions remain applicable to designated individuals and entities under relevant authorities.",
  },
  {
    question:
      "Is retail forex trading regulated in Syria?",
    answer:
      "Syria has a domestic securities regulatory framework, but this should not be confused with authorisation for international leveraged forex and CFD brokerage. The Syrian Commission on Financial Markets and Securities has previously warned about locally unauthorised forex platforms. A foreign financial licence does not constitute Syrian authorisation.",
  },
  {
    question:
      "Can I open a forex account with a Syrian passport?",
    answer:
      "Identity document acceptance depends on the broker's legal entity and customer verification policies. Some institutions may accept a valid Syrian passport, while others may request additional evidence concerning residence, source of funds or identity verification.",
  },
  {
    question:
      "Can Syrian nationals living abroad open forex accounts?",
    answer:
      "Syrian nationals residing abroad may be eligible under the account conditions applicable to their actual country of residence. Brokers may consider nationality, residential address, immigration status and tax residence as separate aspects of customer eligibility.",
  },
  {
    question:
      "Why is Syria still missing from some forex broker registration forms?",
    answer:
      "A broker may maintain country restrictions because of its regulatory permissions, internal risk policies, banking relationships, payment infrastructure or customer verification arrangements. These restrictions do not necessarily change immediately when international sanctions are removed.",
  },
  {
    question:
      "Can I deposit Syrian pounds into a forex trading account?",
    answer:
      "Many international forex accounts are denominated in USD, EUR or other major currencies. Whether Syrian pounds can be used for funding depends on the broker's accepted payment methods, available currency conversion services and applicable financial rules.",
  },
  {
    question:
      "Can Syrian bank cards be used for forex deposits?",
    answer:
      "Card acceptance depends on the issuing bank, card network, international transaction permissions and the broker's payment provider. The availability of Visa or Mastercard on a broker's international website does not establish that a particular Syrian-issued card will be accepted.",
  },
  {
    question:
      "Do forex brokers accept Cham Cash in Syria?",
    answer:
      "The availability of Cham Cash for domestic payments does not establish direct support by an international forex broker. Verify whether the method appears in the official payment arrangements for your account and whether the transaction is permitted under applicable rules.",
  },
  {
    question:
      "Can I withdraw forex trading profits to Syria?",
    answer:
      "Withdrawal availability depends on the contracting entity, supported payment methods, verification procedures and relevant banking restrictions. Confirm that a lawful withdrawal method is available for your circumstances before funding any account.",
  },
  {
    question:
      "Are Islamic forex accounts available for Syrian traders?",
    answer:
      "Some international brokers offer swap-free arrangements to eligible clients. Availability for Syrian residents, qualifying account types, covered instruments and alternative administrative fees should be confirmed under the relevant account agreement.",
  },
  {
    question:
      "Can I trade gold CFDs from Syria?",
    answer:
      "International CFD brokers may offer products linked to the price of gold against the US dollar, commonly identified as XAU/USD. Access depends on customer eligibility, permitted services and account conditions. Gold CFDs provide price exposure rather than physical ownership.",
  },
  {
    question:
      "What is the minimum deposit for a forex account in Syria?",
    answer:
      "Minimum deposit requirements depend on the broker, account type and available payment channel. The comparison on this page presents published broker information, but the actual payment minimum may differ for an individual account.",
  },
  {
    question:
      "What time does the forex market open in Syria?",
    answer:
      "The retail forex trading week generally begins around midnight between Sunday and Monday in Damascus during US daylight saving time, or around 1:00 am on Monday during US standard time. Individual broker schedules and public holidays may affect opening times.",
  },
  {
    question:
      "Can I use a VPN to register with a forex broker from Syria?",
    answer:
      "Customers should provide accurate residence information and comply with the provider's geographical restrictions. Concealing residence or submitting misleading documents can result in account rejection or restrictions on transactions.",
  },
];

/* =========================================================
   ENGLISH SYRIA COUNTRY PAGE
========================================================= */

export default async function SyriaEnglishPage() {
  const data = await getCountryV2Data("syria");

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
      "Subject to account and payment eligibility",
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

    if (id === "minimum-deposits") {
      return deposits.length > 0;
    }

    return true;
  });

  const pageUrl =
    "https://brokeralarab.com/en/best-brokers/syria";

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl + "#webpage",
        url: pageUrl,
        name: SYRIA_EN_TITLE,
        description: SYRIA_EN_DESCRIPTION,
        inLanguage: "en-SY",
        dateModified: SYRIA_EN_UPDATED,
        spatialCoverage: {
          "@type": "Country",
          name: "Syria",
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: "https://brokeralarab.com/countries/syria.webp",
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
            name: "Syria",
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
        title: SYRIA_EN_TITLE,
        description:
          "Find and compare forex and CFD brokers for the Syrian market in 2027. Explore account eligibility for Syrian residents, regulatory protection, trading platforms, Islamic accounts, spreads, minimum deposits and available funding arrangements following changes to international sanctions.",
        mobileDescription:
          "Compare forex brokers for Syrian residents by account eligibility, regulation, trading fees, platforms and funding options.",
        heroImage: "/countries/syria.webp",
        heroImageAlt:
          "Forex broker comparison and international trading platforms for Syrian residents",
        heroImageCaption:
          "Broker Alarab's guide to international forex brokers and trading account conditions for Syria.",
        author: "Broker Alarab Editorial Team",
        updatedAt: SYRIA_EN_UPDATED,
      }}
      contents={contents}
      faqs={FAQS}
      sources={SOURCES}
      riskWarning="Forex and CFDs are leveraged financial products involving significant financial risk. You may lose your entire trading capital and potentially more where negative balance protection does not apply. International sanctions relief and a broker's willingness to accept Syrian residents do not establish local financial authorisation. Verify applicable laws, account jurisdiction, product conditions and lawful funding arrangements."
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
            "how-to-detect-scam-brokers",
            "standard-vs-raw-spread",
            "gold-trading-vs-physical-gold",
          ]}
        />
      }
    >

      {/* =====================================================
          BROKER AVAILABILITY
      ===================================================== */}

      <ArticleSection
        id="broker-availability"
        eyebrow="Broker eligibility"
        title="Which forex brokers accept clients living in Syria?"
      >
        <Paragraph>
          Finding a forex broker as a Syrian resident
          involves more than comparing spreads, minimum
          deposits or popular trading platforms. The first
          question is whether the provider can lawfully
          establish and maintain a trading relationship
          with someone living in Syria.
        </Paragraph>

        <Paragraph>
          An internationally recognised brokerage may
          serve customers in several Middle Eastern
          countries while maintaining separate policies
          for Syria. Eligibility can also differ across
          subsidiaries operating under the same brand.
        </Paragraph>

        <Paragraph>
          Our Syria broker comparison focuses on the
          providers listed for this market, alongside
          their published trading conditions, account
          options and regulatory information.
        </Paragraph>

        <SubHeading>
          What should a Syria forex broker comparison include?
        </SubHeading>

        <Table
          headers={[
            "Comparison area",
            "Why it matters in Syria",
          ]}
          rows={[
            [
              "Residential eligibility",
              "Determines whether the provider can offer an account to someone living in Syria",
            ],
            [
              "Identity verification",
              "Establishes whether Syrian documents can satisfy customer identification requirements",
            ],
            [
              "Contracting entity",
              "Identifies the company responsible for the account and its regulatory obligations",
            ],
            [
              "Funding infrastructure",
              "Determines which lawful deposit and withdrawal methods are available",
            ],
            [
              "Account conditions",
              "Includes trading costs, leverage, contract sizes and swap-free eligibility",
            ],
            [
              "Customer support",
              "Helps resolve questions concerning verification and payment availability",
            ],
          ]}
        />

        <Paragraph>
          A meaningful broker comparison should separate
          worldwide product advertising from the actual
          services available to an individual Syrian
          resident. The account conditions advertised
          for customers in Europe or the Gulf may not
          apply to a customer in Syria.
        </Paragraph>

        <Paragraph>
          Explore our detailed{" "}
          <InternalLink href="/en/brokers">
            forex broker reviews
          </InternalLink>{" "}
          or use the{" "}
          <InternalLink href="/en/compare">
            broker comparison tool
          </InternalLink>{" "}
          to investigate individual providers.
        </Paragraph>

        <Note title="How to interpret the broker rankings">
          Our rankings bring together broker and account
          information available in our database.
          Commercial partner placements may also appear.
          A ranking or commercial placement does not
          guarantee customer eligibility, investment
          returns or recovery of deposited funds.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SANCTIONS RELIEF
      ===================================================== */}

      <ArticleSection
        id="sanctions"
        eyebrow="Changes to international financial restrictions"
        title="Forex trading in Syria after the lifting of US sanctions"
      >
        <Paragraph>
          Syria's international financial environment
          underwent significant changes during 2025
          and 2026. These developments are relevant
          to international financial institutions
          assessing commercial relationships involving
          Syrian residents.
        </Paragraph>

        <Paragraph>
          For someone researching forex brokers in
          Syria in 2027, historical information about
          the country's financial restrictions may no
          longer reflect the current US sanctions
          framework.
        </Paragraph>

        <Table
          title="Key changes to US sanctions concerning Syria"
          headers={[
            "Date",
            "Development",
          ]}
          rows={[
            [
              "July 1, 2025",
              "Revocation of the comprehensive US Syria sanctions programme became effective",
            ],
            [
              "December 18, 2025",
              "Repeal of the Caesar Syria Civilian Protection Act",
            ],
            [
              "August 24, 2026",
              "Rescission of Syria's US State Sponsor of Terrorism designation",
            ],
            [
              "Current framework",
              "Targeted sanctions remain in force against designated individuals and entities",
            ],
          ]}
        />

        <Paragraph>
          According to the US Treasury's Office of
          Foreign Assets Control, the previous
          comprehensive sanctions programme no longer
          applies in the same manner. Separate
          targeted sanctions authorities remain
          relevant.
        </Paragraph>

        <SubHeading>
          Why sanctions relief does not guarantee broker access
        </SubHeading>

        <Paragraph>
          The removal of comprehensive sanctions is
          distinct from a financial institution's
          decision to serve a particular country.
          Brokers may need to reconsider internal
          country classifications, customer
          verification arrangements and payment
          relationships.
        </Paragraph>

        <ArticleList
          items={[
            "A broker may retain restrictions under its internal customer acceptance policy.",
            "A banking partner may not yet provide the necessary international settlement services.",
            "Different entities within a brokerage group may apply different country eligibility rules.",
            "Account verification may depend on the availability of acceptable identity and address documents.",
            "Local financial authorisation requirements remain separate from international sanctions.",
          ]}
        />

        <SubHeading>
          Account availability can change independently of sanctions
        </SubHeading>

        <Paragraph>
          A broker might update its registration
          policy before expanding its funding
          infrastructure. Alternatively, payment
          providers may establish new services while
          a brokerage continues to restrict
          customer applications from Syria.
        </Paragraph>

        <Paragraph>
          For these reasons, country eligibility
          should be assessed using current
          information rather than relying solely
          on historical broker lists or general
          announcements about sanctions relief.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          NATIONALITY AND RESIDENCE
      ===================================================== */}

      <ArticleSection
        id="residency"
        eyebrow="Syrian nationals and expatriates"
        title="Can Syrian citizens living abroad open a forex trading account?"
      >
        <Paragraph>
          Syrian nationality and Syrian residence
          are not interchangeable in financial
          services. An international broker may
          assess nationality, residential address,
          tax residence and the applicable account
          jurisdiction separately.
        </Paragraph>

        <Paragraph>
          This distinction is particularly important
          for Syrian nationals living in the Gulf,
          Europe, Jordan and other countries.
        </Paragraph>

        <Table
          headers={[
            "Customer circumstances",
            "Relevant eligibility considerations",
          ]}
          rows={[
            [
              "Syrian citizen living in Syria",
              "Syrian residential eligibility, identity documents and available payment arrangements",
            ],
            [
              "Syrian citizen residing in the UAE",
              "UAE residency, nationality checks and the relevant account entity",
            ],
            [
              "Syrian citizen residing in Jordan",
              "Actual residential address, local financial rules and broker policies",
            ],
            [
              "Syrian national living in Europe",
              "European residency, account jurisdiction and applicable regulatory permissions",
            ],
            [
              "Foreign national living in Syria",
              "Eligibility based on actual residence and other compliance requirements",
            ],
          ]}
        />

        <SubHeading>
          What if I return to Syria after opening an account abroad?
        </SubHeading>

        <Paragraph>
          A permanent change of residence may affect
          an existing brokerage account. Customers
          may be required to notify the provider,
          update their personal information or
          establish a relationship with a different
          legal entity.
        </Paragraph>

        <Paragraph>
          The account that was available during
          residence in another country may not
          remain available under identical
          conditions after relocation to Syria.
        </Paragraph>

        <Paragraph>
          Syrian expatriates can also review our
          country-specific broker comparisons for{" "}
          <InternalLink href="/en/best-brokers/uae">
            the United Arab Emirates
          </InternalLink>
          ,{" "}
          <InternalLink href="/en/best-brokers/jordan">
            Jordan
          </InternalLink>{" "}
          and{" "}
          <InternalLink href="/en/best-brokers/saudi-arabia">
            Saudi Arabia
          </InternalLink>
          .
        </Paragraph>

        <Note title="Use your actual country of residence">
          Do not use an address belonging to another
          person or conceal your residence to bypass
          account restrictions. Incorrect information
          can affect verification and access to
          financial transactions.
        </Note>
      </ArticleSection>

      {/* =====================================================
          REGULATION AND LEGAL ENTITY
      ===================================================== */}

      <ArticleSection
        id="regulation"
        eyebrow="Financial regulation"
        title="Is forex trading legal in Syria?"
      >
        <Paragraph>
          Syria's domestic securities framework
          should be distinguished from the
          international retail forex and CFD sector.
          The permissions applicable to a domestic
          securities broker are not necessarily
          applicable to a foreign leveraged trading
          platform.
        </Paragraph>

        <SubHeading>
          Syrian Commission on Financial Markets and Securities
        </SubHeading>

        <Paragraph>
          The Syrian Commission on Financial Markets
          and Securities, commonly referred to as
          SCFMS, oversees activities within its
          domestic capital market responsibilities.
          These include regulated securities-related
          activities and local financial intermediaries.
        </Paragraph>

        <Paragraph>
          The authority has previously warned about
          locally unauthorised forex and digital
          asset platforms. The fact that an offshore
          broker accepts an account application
          does not establish permission to offer
          or promote that service within Syria.
        </Paragraph>

        <Table
          headers={[
            "Financial activity",
            "Regulatory distinction",
          ]}
          rows={[
            [
              "Domestic securities brokerage",
              "Subject to Syrian capital market requirements",
            ],
            [
              "Currency exchange services",
              "Subject to applicable banking, exchange and foreign currency rules",
            ],
            [
              "International forex brokerage",
              "Depends on the provider, contracting jurisdiction and applicable local restrictions",
            ],
            [
              "Retail CFDs",
              "Derivative contracts involving separate product and regulatory considerations",
            ],
          ]}
        />

        <SubHeading>
          Are international forex brokers licensed in Syria?
        </SubHeading>

        <Paragraph>
          An overseas financial licence may establish
          that a particular company is authorised
          to perform specified activities within
          its regulatory jurisdiction.
        </Paragraph>

        <Paragraph>
          It does not automatically give every
          company within the same brokerage group
          permission to provide financial services
          in Syria.
        </Paragraph>

        <SubHeading>
          Identify the company behind your trading account
        </SubHeading>

        <ArticleList
          items={[
            "Obtain the full legal name of the entity offering the account.",
            "Locate its financial licence or registration number.",
            "Check whether the relevant financial permissions remain active.",
            "Confirm that the entity in the regulator's records matches the customer agreement.",
            "Review the scope of client protection and dispute resolution arrangements.",
            "Establish whether the proposed service is permitted for your circumstances.",
          ]}
        />

        <Paragraph>
          Our{" "}
          <InternalLink href="/en/licenses">
            financial regulator and broker licence directory
          </InternalLink>{" "}
          provides additional information concerning
          international regulatory authorities.
        </Paragraph>

        <Paragraph>
          For a detailed explanation, read our
          guide on{" "}
          <InternalLink href="/en/articles/how-to-verify-forex-broker-license">
            how to verify a forex broker's licence
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          ACCOUNT OPENING
      ===================================================== */}

      <ArticleSection
        id="account-opening"
        eyebrow="KYC and customer verification"
        title="Forex account opening requirements for Syrian residents"
      >
        <Paragraph>
          The availability of an online registration
          form is only one part of establishing a
          brokerage account. Financial institutions
          generally require identity verification
          and additional customer information before
          making particular services available.
        </Paragraph>

        <SubHeading>
          Which Syrian identity documents may be required?
        </SubHeading>

        <Table
          headers={[
            "Document",
            "Possible purpose",
          ]}
          rows={[
            [
              "Syrian passport",
              "Verification of identity, nationality and document validity",
            ],
            [
              "National identity document",
              "Alternative identification where accepted",
            ],
            [
              "Proof of residential address",
              "Confirmation of the customer's actual residence",
            ],
            [
              "Foreign residence permit",
              "Evidence of lawful residence outside Syria",
            ],
            [
              "Source-of-funds documentation",
              "Additional financial verification where required",
            ],
            [
              "Tax residence information",
              "Compliance with applicable reporting requirements",
            ],
          ]}
        />

        <Paragraph>
          Document requirements are not standardised
          across all international forex brokers.
          Some companies accept particular forms
          of government-issued identification,
          while others apply additional checks
          relating to document validity, language
          or residential information.
        </Paragraph>

        <SubHeading>
          Questions to ask before submitting an application
        </SubHeading>

        <ArticleList
          items={[
            "Does your company accept residents currently living in Syria?",
            "Which legal entity would provide my trading account?",
            "Which Syrian identification documents do you accept?",
            "What forms of Syrian address verification are supported?",
            "Which lawful funding and withdrawal arrangements are available?",
            "Are swap-free accounts available under the proposed entity?",
            "Are any financial products restricted for customers in Syria?",
          ]}
        />

        <Paragraph>
          Receiving clear answers to these questions
          can help distinguish an available account
          from a registration form that does not
          ultimately lead to a verified trading
          relationship.
        </Paragraph>

        <Note title="Demo accounts and live accounts are different">
          A demo account may be accessible without
          completing the verification required for
          a real-money account. Successful demo
          registration does not establish eligibility
          for live brokerage services.
        </Note>
      </ArticleSection>

      {/* =====================================================
          FUNDING AND WITHDRAWALS
      ===================================================== */}

      <ArticleSection
        id="funding"
        eyebrow="Payment infrastructure"
        title="Forex deposits and withdrawals for Syrian residents"
      >
        <Paragraph>
          Funding availability is one of the most
          important considerations when assessing
          international brokers for Syria.
        </Paragraph>

        <Paragraph>
          A broker may advertise card payments, bank
          transfers and digital payment services
          across its global website. However, the
          available methods for an individual
          customer depend on account jurisdiction,
          geographical eligibility and the payment
          provider's financial arrangements.
        </Paragraph>

        <Table
          title="Potential funding categories and eligibility checks"
          headers={[
            "Payment category",
            "What Syrian residents need to verify",
          ]}
          rows={[
            [
              "International bank transfers",
              "Banking relationships, permitted transactions and beneficiary eligibility",
            ],
            [
              "Visa and Mastercard",
              "Card issuer permissions, cross-border functionality and merchant acceptance",
            ],
            [
              "International e-wallets",
              "Country coverage, identity checks and withdrawal support",
            ],
            [
              "Domestic payment applications",
              "Whether direct broker integration is officially available",
            ],
            [
              "Licensed remittance services",
              "Permitted transaction purposes and official acceptance by the provider",
            ],
          ]}
        />

        <SubHeading>
          Can a Syrian bank account be used to fund a forex account?
        </SubHeading>

        <Paragraph>
          The availability of an account at a domestic
          bank does not establish that international
          brokerage payments are supported.
        </Paragraph>

        <Paragraph>
          Customers may need to check the services
          available through their particular bank,
          the permitted transaction purpose, the
          currency of settlement and the proposed
          beneficiary.
        </Paragraph>

        <Paragraph>
          International payment capabilities can also
          depend on correspondent banking arrangements.
          These may differ between Syrian financial
          institutions and change as financial
          relationships develop.
        </Paragraph>

        <SubHeading>
          Cham Cash and other domestic payment services
        </SubHeading>

        <Paragraph>
          Payment applications used for domestic
          transfers in Syria should not automatically
          be treated as supported payment methods
          for international forex accounts.
        </Paragraph>

        <Paragraph>
          The relevant question is whether the
          contracting brokerage officially accepts
          the service under the applicable payment
          and regulatory arrangements.
        </Paragraph>

        <Paragraph>
          An individual offering to collect money
          through a domestic wallet is not necessarily
          an authorised representative of an
          international broker.
        </Paragraph>

        <SubHeading>
          Why withdrawals deserve separate verification
        </SubHeading>

        <Paragraph>
          Deposit acceptance and withdrawal
          availability are not always identical.
          An incoming transaction may be processed
          under arrangements that do not support
          an equivalent payment in the opposite
          direction.
        </Paragraph>

        <Table
          headers={[
            "Withdrawal consideration",
            "Potential effect",
          ]}
          rows={[
            [
              "Account ownership",
              "The payment method may need to belong to the verified customer",
            ],
            [
              "Receiving institution",
              "The bank or provider must be able to receive the permitted transfer",
            ],
            [
              "Currency conversion",
              "The final amount may differ from the requested account balance",
            ],
            [
              "Payment restrictions",
              "Some withdrawal routes may not be available under all account entities",
            ],
            [
              "Additional verification",
              "The institution may request supporting transaction documentation",
            ],
          ]}
        />

        <Note title="Use only authorised payment arrangements">
          Do not transfer funds through unrelated
          personal accounts, unverified intermediaries
          or arrangements intended to conceal the
          source or destination of money. Confirm
          lawful funding and withdrawal availability
          before transferring funds.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SYRIAN POUND AND ACCOUNT CURRENCIES
      ===================================================== */}

      <ArticleSection
        id="syrian-pound"
        eyebrow="Currency conversion"
        title="The new Syrian pound and USD-denominated forex accounts"
      >
        <Paragraph>
          Syria introduced a new currency denomination
          at the beginning of 2026 under Decree
          No. 293 of 2025 and related implementation
          instructions issued by the Central Bank
          of Syria.
        </Paragraph>

        <Paragraph>
          The conversion removed two zeros from
          the nominal value of the previous currency,
          with 100 old Syrian pounds corresponding
          to one new Syrian pound.
        </Paragraph>

        <Table
          title="Illustrative old-to-new Syrian pound conversion"
          headers={[
            "Old Syrian pounds",
            "New Syrian pounds",
          ]}
          rows={[
            ["10,000", "100"],
            ["50,000", "500"],
            ["100,000", "1,000"],
            ["500,000", "5,000"],
            ["1,000,000", "10,000"],
          ]}
        />

        <Paragraph>
          These figures illustrate the denomination
          conversion. They are not foreign exchange
          quotations or current USD-to-Syrian-pound
          exchange rates.
        </Paragraph>

        <SubHeading>
          Can a forex trading account be denominated in Syrian pounds?
        </SubHeading>

        <Paragraph>
          International forex brokers frequently
          offer trading accounts denominated in
          USD, EUR and selected other currencies.
          Syrian-pound account availability should
          not be assumed without confirmation
          from the relevant provider.
        </Paragraph>

        <Paragraph>
          Maintaining a USD-denominated trading
          account does not remove currency
          conversion costs when the customer's
          original funds are held in Syrian pounds.
        </Paragraph>

        <Table
          headers={[
            "Currency concept",
            "Practical meaning",
          ]}
          rows={[
            [
              "Local currency",
              "The currency in which personal funds may initially be held",
            ],
            [
              "Payment currency",
              "The currency used to process an approved deposit or transfer",
            ],
            [
              "Account base currency",
              "The currency used to display balance, equity and trading results",
            ],
            [
              "Withdrawal currency",
              "The currency actually delivered to the receiving payment method",
            ],
          ]}
        />

        <SubHeading>
          Understanding the total conversion cost
        </SubHeading>

        <Paragraph>
          Conversion costs can include differences
          between indicative exchange rates and
          actual transaction rates, together with
          payment provider or banking fees.
        </Paragraph>

        <Paragraph>
          As exchange rates and service availability
          can change, this guide does not apply a
          permanent USD-to-Syrian-pound rate to
          broker deposit requirements.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          MINIMUM DEPOSITS
      ===================================================== */}

      {deposits.length > 0 && (
        <ArticleSection
          id="minimum-deposits"
          eyebrow="Account funding requirements"
          title="Minimum forex broker deposits in Syria"
        >
          <Paragraph>
            Minimum deposit requirements are useful
            for comparing account accessibility,
            but the amount advertised by a broker
            is not necessarily the minimum
            transaction supported by an individual
            payment method.
          </Paragraph>

          <Table
            headers={[
              "Forex broker",
              "Published minimum deposit",
              "Funding conditions",
            ]}
            rows={deposits}
          />

          <Paragraph>
            The figures above are drawn from the
            broker information available in our
            database. Actual requirements may
            differ according to account type,
            legal entity, currency and supported
            payment arrangements.
          </Paragraph>

          <SubHeading>
            Minimum deposit vs margin requirement
          </SubHeading>

          <Paragraph>
            The amount required to fund an account
            differs from the margin required to
            maintain an individual trading position.
            Margin depends on contract size, market
            price, leverage and product-specific
            trading conditions.
          </Paragraph>

          <Paragraph>
            A low minimum deposit does not establish
            that the account balance is sufficient
            to absorb market losses or maintain
            open positions.
          </Paragraph>

          <Paragraph>
            Use our{" "}
            <InternalLink href="/en/tools/margin-calculator">
              forex margin calculator
            </InternalLink>{" "}
            to understand theoretical margin
            requirements, or visit the{" "}
            <InternalLink href="/en/compare-accounts">
              trading account comparison
            </InternalLink>{" "}
            for account-specific information.
          </Paragraph>
        </ArticleSection>
      )}

      {/* =====================================================
          ACCOUNT COSTS
      ===================================================== */}

      <ArticleSection
        id="account-costs"
        eyebrow="Forex pricing"
        title="Compare forex spreads, commissions and account types"
      >
        <Paragraph>
          Once account eligibility and lawful
          funding arrangements have been established,
          pricing becomes another important
          distinction between forex brokers.
        </Paragraph>

        <Paragraph>
          The account advertised as having the
          lowest spread may have additional trading
          commissions, while an account with a
          wider spread may incorporate transaction
          costs into its quoted prices.
        </Paragraph>

        <Table
          headers={[
            "Account category",
            "Typical pricing characteristics",
          ]}
          rows={[
            [
              "Standard",
              "Spread-based pricing with broker-specific fee arrangements",
            ],
            [
              "Raw Spread",
              "Potentially tighter spreads with a separate commission",
            ],
            [
              "ECN",
              "Execution and pricing conditions depend on the provider's actual trading model",
            ],
            [
              "Professional or Pro",
              "May involve different pricing, funding and eligibility requirements",
            ],
            [
              "Cent or Micro",
              "Smaller trading denominations where supported",
            ],
          ]}
        />

        <SubHeading>
          Example of total EUR/USD transaction costs
        </SubHeading>

        <Paragraph>
          Consider two hypothetical USD-denominated
          accounts and a standard-lot EUR/USD
          transaction with an approximate pip
          value of $10.
        </Paragraph>

        <Table
          headers={[
            "Pricing component",
            "Account A",
            "Account B",
          ]}
          rows={[
            ["Spread", "1.2 pips", "0.3 pips"],
            ["Spread cost", "$12", "$3"],
            ["Round-turn commission", "$0", "$7"],
            ["Illustrative total", "$12", "$10"],
          ]}
        />

        <Paragraph>
          This example demonstrates how a narrower
          spread and separate commission can
          produce a different overall cost.
          The figures do not represent the actual
          pricing of a broker listed on this page.
        </Paragraph>

        <Paragraph>
          Slippage, financing charges and changing
          market conditions can affect real
          transaction expenses.
        </Paragraph>

        <SubHeading>
          Additional costs relevant to Syrian residents
        </SubHeading>

        <Paragraph>
          Traders comparing international accounts
          from Syria should distinguish trading
          costs from the expense of transferring
          money between currencies and financial
          institutions.
        </Paragraph>

        <ArticleList
          items={[
            "Incoming and outgoing transfer charges.",
            "Foreign currency conversion margins.",
            "Trading commissions and variable spreads.",
            "Overnight financing or alternative administrative charges.",
            "Account inactivity and other applicable service fees.",
          ]}
        />

        <Paragraph>
          Our guide to{" "}
          <InternalLink href="/en/articles/standard-vs-raw-spread">
            Standard vs Raw Spread accounts
          </InternalLink>{" "}
          explains how different pricing models
          affect the cost of forex trading.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          ISLAMIC ACCOUNTS
      ===================================================== */}

      <ArticleSection
        id="islamic-accounts"
        eyebrow="Swap-free forex accounts"
        title="Islamic forex brokers and swap-free accounts for Syria"
      >
        <Paragraph>
          Islamic account availability is frequently
          included in broker comparisons, but
          customers should establish whether the
          swap-free conditions apply to their
          particular legal entity and trading
          account.
        </Paragraph>

        <Paragraph>
          A brokerage may operate different Islamic
          account policies across its international
          subsidiaries. Some customers may receive
          swap-free status automatically, while
          others may need to meet additional
          eligibility requirements.
        </Paragraph>

        <Table
          headers={[
            "Swap-free feature",
            "What to investigate",
          ]}
          rows={[
            [
              "Country eligibility",
              "Whether the arrangement applies to residents of Syria",
            ],
            [
              "Account eligibility",
              "Which account types qualify under the provider's policy",
            ],
            [
              "Instrument coverage",
              "Whether forex, gold, indices and other instruments are included",
            ],
            [
              "Holding restrictions",
              "Whether swap-free treatment applies indefinitely or for a specified period",
            ],
            [
              "Administrative charges",
              "Whether alternative fees apply to positions",
            ],
            [
              "Policy changes",
              "Circumstances in which account status may be reviewed",
            ],
          ]}
        />

        <SubHeading>
          Are swap-free gold positions included?
        </SubHeading>

        <Paragraph>
          A swap-free arrangement covering major
          currency pairs does not automatically
          extend to XAU/USD, equity CFDs or energy
          products.
        </Paragraph>

        <Paragraph>
          The provider's instrument-level conditions
          determine whether financing charges,
          administrative fees or holding
          restrictions may apply.
        </Paragraph>

        <Paragraph>
          Learn more from our guide to{" "}
          <InternalLink href="/en/articles/islamic-trading-accounts">
            Islamic trading account requirements and fees
          </InternalLink>
          .
        </Paragraph>

        <Note title="Swap-free is not a complete religious assessment">
          The removal of conventional overnight
          financing does not establish that every
          instrument or financial agreement offered
          under an account satisfies all religious
          requirements.
        </Note>
      </ArticleSection>

      {/* =====================================================
          TRADING PLATFORMS
      ===================================================== */}

      <ArticleSection
        id="platforms"
        eyebrow="Trading technology"
        title="Best forex trading platforms available to Syrian traders"
      >
        <Paragraph>
          Trading platform availability depends
          on the brokerage entity and the account
          type offered to an eligible customer.
        </Paragraph>

        <Paragraph>
          For traders in Syria, practical
          considerations such as mobile access,
          internet reliability, server connectivity
          and the ability to manage existing
          positions can be as relevant as advanced
          charting features.
        </Paragraph>

        <Table
          headers={[
            "Trading platform",
            "Key characteristics",
          ]}
          rows={[
            [
              "MetaTrader 4",
              "Established forex platform supporting indicators and automated trading",
            ],
            [
              "MetaTrader 5",
              "Multi-asset environment with additional analytical and testing capabilities",
            ],
            [
              "cTrader",
              "Advanced order management, charting and execution interfaces",
            ],
            [
              "WebTrader",
              "Browser-based access without a separate desktop installation",
            ],
            [
              "Broker mobile apps",
              "May combine market access, account management and transaction history",
            ],
          ]}
        />

        <SubHeading>
          Managing positions during connectivity interruptions
        </SubHeading>

        <Paragraph>
          Internet interruptions may prevent a
          customer from monitoring prices or
          submitting new instructions. Trading
          platforms and brokerage infrastructure
          can also differ in how they handle
          existing server-side orders.
        </Paragraph>

        <Paragraph>
          Stop-loss orders do not guarantee execution
          at a specified price during all market
          conditions, particularly when prices
          move rapidly or gap between available
          quotations.
        </Paragraph>

        <ArticleList
          items={[
            "Review device and operating system compatibility.",
            "Confirm which mobile and browser interfaces the account supports.",
            "Understand how open orders are handled if the connection is interrupted.",
            "Review execution conditions and available account notifications.",
            "Use official applications and protect account credentials.",
          ]}
        />

        <Paragraph>
          Compare two widely used platforms in
          our{" "}
          <InternalLink href="/en/articles/mt5-vs-ctrader">
            MetaTrader 5 vs cTrader guide
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          FINANCIAL MARKETS
      ===================================================== */}

      <ArticleSection
        id="markets"
        eyebrow="Available financial instruments"
        title="Trading gold, forex and international markets from Syria"
      >
        <Paragraph>
          International brokerage platforms may
          provide access to instruments linked
          to currencies, commodities, equity
          indices and individual shares.
        </Paragraph>

        <Paragraph>
          The products available to an eligible
          Syrian resident depend on the broker's
          regulatory permissions, account
          jurisdiction and instrument restrictions.
        </Paragraph>

        <Table
          headers={[
            "Asset class",
            "Common instrument examples",
          ]}
          rows={[
            [
              "Forex",
              "EUR/USD, GBP/USD and USD/JPY",
            ],
            [
              "Precious metals",
              "XAU/USD and XAG/USD",
            ],
            [
              "Energy",
              "Brent crude and WTI-linked contracts",
            ],
            [
              "Equity indices",
              "US30, US500 and NAS100",
            ],
            [
              "International shares",
              "Direct ownership or share CFDs depending on the provider",
            ],
          ]}
        />

        <SubHeading>
          Gold trading in Syria: physical bullion vs XAU/USD
        </SubHeading>

        <Paragraph>
          Physical gold and online gold trading
          serve different financial purposes.
          Purchasing bullion establishes ownership
          of a physical asset, while an XAU/USD
          CFD generally provides exposure to
          changes in gold's market price.
        </Paragraph>

        <Table
          headers={[
            "Feature",
            "Physical gold",
            "Gold CFDs",
          ]}
          rows={[
            [
              "Ownership",
              "Direct ownership of metal",
              "Derivative contract",
            ],
            [
              "Pricing",
              "Local premiums, purity and currency conversion",
              "International benchmark and broker pricing",
            ],
            [
              "Leverage",
              "Typically absent in an outright cash purchase",
              "May be available under account conditions",
            ],
            [
              "Holding costs",
              "Potential storage and physical transaction costs",
              "Potential financing or administrative charges",
            ],
            [
              "Main exposure",
              "Value of physical holdings",
              "Price changes and leveraged trading risk",
            ],
          ]}
        />

        <Paragraph>
          Gold prices quoted in Damascus may
          incorporate local currency movements,
          retail margins and physical market
          conditions that differ from an
          international XAU/USD quotation.
        </Paragraph>

        <Paragraph>
          Read our detailed comparison of{" "}
          <InternalLink href="/en/articles/gold-trading-vs-physical-gold">
            online gold trading and physical gold ownership
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          Trading US stock indices through a forex account
        </SubHeading>

        <Paragraph>
          Some international forex and CFD platforms
          provide contracts linked to major US
          stock indices. Contract values, trading
          schedules and margin requirements may
          differ substantially from standard
          currency pair specifications.
        </Paragraph>

        <Paragraph>
          Historical index prices, underlying
          equity market sessions and the actual
          trading hours of a broker's CFD should
          be considered separately.
        </Paragraph>

        <Paragraph>
          For an example, explore our{" "}
          <InternalLink href="/en/articles/how-to-trade-us30">
            guide to trading the US30 index
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          Damascus Securities Exchange vs international forex
        </SubHeading>

        <Paragraph>
          Syria's domestic securities market provides
          a separate framework for locally listed
          financial instruments.
        </Paragraph>

        <Paragraph>
          International leveraged forex and CFD
          accounts should not be treated as
          equivalent to holding listed shares
          through a domestic securities broker.
          Ownership, settlement, regulatory
          jurisdiction and financial exposure
          differ between these activities.
        </Paragraph>

        <Paragraph>
          Learn more about{" "}
          <InternalLink href="/en/articles/stocks-vs-cfds">
            direct stock ownership and CFD trading
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          TRADING HOURS
      ===================================================== */}

      <ArticleSection
        id="market-hours"
        eyebrow="Forex market sessions"
        title="Forex trading hours in Syria — Damascus local time"
      >
        <Paragraph>
          Damascus observes UTC+3 throughout the
          year under the time arrangements in
          effect at the date of this guide.
        </Paragraph>

        <Paragraph>
          However, financial centres such as
          London, New York and Sydney observe
          seasonal clock changes. This means
          their trading sessions can shift by
          one hour when expressed in Syrian
          local time.
        </Paragraph>

        <Table
          title="Typical forex session hours in Damascus"
          headers={[
            "Forex session",
            "Market daylight time",
            "Market standard time",
          ]}
          rows={[
            [
              "Sydney",
              "00:00 – 09:00",
              "01:00 – 10:00",
            ],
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
          ]}
        />

        <Paragraph>
          These session conventions are indicative.
          Actual broker availability may vary
          according to instrument specifications,
          maintenance breaks and financial
          market holidays.
        </Paragraph>

        <SubHeading>
          London and New York session overlap
        </SubHeading>

        <Paragraph>
          The overlap between the London and
          New York sessions is associated with
          participation from two major financial
          centres.
        </Paragraph>

        <Paragraph>
          The precise overlap can temporarily
          change during weeks when Europe and
          North America adjust their clocks on
          different dates.
        </Paragraph>

        <SubHeading>
          US stock market opening hours in Syria
        </SubHeading>

        <Table
          headers={[
            "Regular US equity session",
            "US daylight time",
            "US standard time",
          ]}
          rows={[
            ["Market open", "16:30", "17:30"],
            ["Market close", "23:00", "00:00"],
          ]}
        />

        <Paragraph>
          These times refer to the regular US
          equity market session. Broker-issued
          contracts linked to US indices may
          have different trading schedules.
        </Paragraph>

        <Paragraph>
          Use our{" "}
          <InternalLink href="/en/tools/market-hours">
            global market hours tool
          </InternalLink>{" "}
          to compare current sessions in your
          local time zone.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          BROKER SAFETY
      ===================================================== */}

      <ArticleSection
        id="investor-protection"
        eyebrow="Financial safety"
        title="How to check forex broker safety and avoid scams in Syria"
      >
        <Paragraph>
          Changes in financial market accessibility
          can create opportunities for legitimate
          institutions, but may also attract
          unauthorised investment schemes and
          businesses misrepresenting their
          relationships with international brokers.
        </Paragraph>

        <Paragraph>
          Syrian residents should distinguish
          official brokerage representatives
          and regulated financial services from
          independent individuals offering account
          opening or payment assistance.
        </Paragraph>

        <SubHeading>
          Warning signs that require investigation
        </SubHeading>

        <ArticleList
          items={[
            "Claims of a Syrian forex licence without independently verifiable authorisation.",
            "Guaranteed investment returns or fixed monthly trading profits.",
            "Requests to send deposits to unrelated personal accounts.",
            "Websites using a legitimate broker's branding without matching its official domain.",
            "Requests for passwords, authentication codes or remote access.",
            "Unverified charges supposedly required to release withdrawn funds.",
            "Offers to create accounts using false residence information.",
            "Pressure to transfer funds before the contracting entity has been identified.",
          ]}
        />

        <Paragraph>
          Financial fraud can also involve the
          misuse of genuine regulator registration
          numbers or the impersonation of
          established international companies.
        </Paragraph>

        <Paragraph>
          See our guide on{" "}
          <InternalLink href="/en/articles/how-to-detect-scam-brokers">
            identifying scam forex brokers
          </InternalLink>{" "}
          for more information about clone firms
          and fraudulent withdrawal requests.
        </Paragraph>

        <SubHeading>
          Client protection and dispute resolution
        </SubHeading>

        <Paragraph>
          Financial compensation schemes, segregated
          client money arrangements, negative
          balance protection and complaint mechanisms
          are not necessarily available under every
          international forex licence.
        </Paragraph>

        <Paragraph>
          The contracting entity and its applicable
          rules determine the protection associated
          with a particular account. A brokerage
          group's strongest licence does not
          automatically extend to every subsidiary.
        </Paragraph>

        <SubHeading>
          Understanding leveraged financial exposure
        </SubHeading>

        <Paragraph>
          Even where a financial service is appropriately
          authorised, leveraged trading can result
          in substantial losses.
        </Paragraph>

        <Paragraph>
          Our educational calculators can help
          illustrate how position size, leverage,
          margin and price movements interact
          under hypothetical trading conditions.
        </Paragraph>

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
                key="margin"
                href="/en/tools/margin-calculator"
              >
                Margin calculator
              </InternalLink>,
              <InternalLink
                key="lot"
                href="/en/tools/lot-size-calculator"
              >
                Forex lot size calculator
              </InternalLink>,
              <InternalLink
                key="pip"
                href="/en/tools/pip-calculator"
              >
                Pip value calculator
              </InternalLink>,
              <InternalLink
                key="profit"
                href="/en/tools/profit-calculator"
              >
                Trading profit and loss calculator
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
            ]}
          />
        </div>

        <Paragraph>
          Visit our{" "}
          <InternalLink href="/en/learn-trading">
            trading education centre
          </InternalLink>{" "}
          to explore forex terminology, technical
          analysis, trading account mechanics
          and financial risk concepts.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          TAXATION AND RECORD KEEPING
      ===================================================== */}

      <ArticleSection
        id="taxation"
        eyebrow="Tax and financial records"
        title="Forex trading taxation and financial reporting for Syrians"
      >
        <Paragraph>
          Tax treatment should be assessed according
          to individual circumstances rather than
          a general assumption based on Syrian
          nationality.
        </Paragraph>

        <Paragraph>
          Residents of Syria and Syrian nationals
          living abroad may be subject to different
          tax and financial reporting requirements
          depending on residence, source of income
          and the classification of particular
          financial transactions.
        </Paragraph>

        <SubHeading>
          Financial records worth retaining
        </SubHeading>

        <ArticleList
          items={[
            "Broker account statements and transaction histories.",
            "Records of realised trading profits and losses.",
            "Deposit and withdrawal confirmations.",
            "Foreign currency conversion documentation.",
            "Trading commissions and payment-related charges.",
            "Customer agreements and tax residence information.",
          ]}
        />

        <Paragraph>
          A withdrawal from a brokerage account
          does not necessarily represent taxable
          profit in its entirety. It may include
          the return of previously deposited capital,
          depending on the transaction history
          and applicable accounting treatment.
        </Paragraph>

        <Paragraph>
          Customers should establish their reporting
          obligations with a suitably qualified
          professional or relevant authority.
          This guide does not assume a universal
          tax exemption or a specific tax rate
          for forex profits in Syria.
        </Paragraph>
      </ArticleSection>

    </CountryLayout>
  );
}