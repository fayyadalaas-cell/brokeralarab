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
   SINGAPORE — ENGLISH COUNTRY PAGE V2

   Preserve existing English route metadata.
   Do not replace the existing SEO title or description
   when activating this country.
========================================================= */

export const SINGAPORE_EN_TITLE =
  "Best Forex Brokers in Singapore 2027";

export const SINGAPORE_EN_DOCUMENT_TITLE =
  "Best Forex Brokers in Singapore 2027 | Broker Alarab";

export const SINGAPORE_EN_DESCRIPTION =
  "Compare forex brokers in Singapore by MAS regulation, spreads, trading accounts, platforms, SGD funding, leverage and local trading conditions.";

export const SINGAPORE_EN_UPDATED = "2026-12-28";

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const CONTENTS = [
  {
    id: "top-brokers",
    label: "Best forex brokers in Singapore",
  },
  {
    id: "compare-accounts",
    label: "Compare forex trading accounts",
  },
  {
    id: "broker-selection",
    label: "How we compare Singapore forex brokers",
  },
  {
    id: "mas-regulation",
    label: "MAS regulation and legal requirements",
  },
  {
    id: "capital-com-singapore",
    label: "Capital.com Singapore and its MAS licence",
  },
  {
    id: "broker-verification",
    label: "How to verify a broker's MAS licence",
  },
  {
    id: "leverage-margin",
    label: "Singapore forex leverage and margin",
  },
  {
    id: "customer-knowledge-assessment",
    label: "Customer Knowledge Assessment (CKA)",
  },
  {
    id: "sgd-account",
    label: "SGD trading accounts",
  },
  {
    id: "trading-costs",
    label: "Forex spreads and trading fees",
  },
  {
    id: "funding-withdrawals",
    label: "PayNow, FAST and local payments",
  },
  {
    id: "trading-platforms",
    label: "Forex trading platforms",
  },
  {
    id: "financial-markets",
    label: "Forex pairs and financial markets",
  },
  {
    id: "market-hours",
    label: "Forex trading hours in Singapore",
  },
  {
    id: "singapore-dollar",
    label: "MAS policy and the Singapore dollar",
  },
  {
    id: "forex-tax",
    label: "Forex trading taxes",
  },
  {
    id: "islamic-accounts",
    label: "Islamic and swap-free accounts",
  },
  {
    id: "open-account",
    label: "Opening a forex account",
  },
  {
    id: "investor-protection",
    label: "Investor protection and broker scams",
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
    name: "Monetary Authority of Singapore (MAS)",
    url: "https://eservices.mas.gov.sg/fid",
    description:
      "Official directory of regulated financial institutions, licence categories and authorised capital markets activities in Singapore.",
  },
  {
    name: "MoneySense Singapore — Understanding Contracts for Difference",
    url: "https://www.moneysense.gov.sg/investments/understanding-contracts-for-difference/",
    description:
      "Official financial education guidance covering CFD characteristics, customer knowledge assessments, leverage, financing costs and trading risks.",
  },
];

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQS = [
  {
    question:
      "What are the best forex brokers in Singapore in 2027?",
    answer:
      "A useful Singapore forex broker comparison should consider the legal entity, MAS permissions, account eligibility, trading costs, SGD funding, platform features and withdrawal arrangements. Broker Alarab presents country-specific broker information, but inclusion in a comparison does not establish local authorisation or guarantee account availability.",
  },
  {
    question:
      "Is forex trading legal in Singapore?",
    answer:
      "Forex trading is permitted within Singapore's regulatory framework. Companies carrying on regulated activities involving leveraged foreign exchange or CFDs generally require appropriate permissions from the Monetary Authority of Singapore unless an applicable exemption exists. An overseas licence alone does not establish permission to market or provide regulated services in Singapore.",
  },
  {
    question:
      "How do I check whether a forex broker is regulated by MAS?",
    answer:
      "Search the MAS Financial Institutions Directory using the broker's full legal name. Check its licence category, regulated activities and official contact details. The entity identified in your account agreement should match the relevant permissions.",
  },
  {
    question:
      "What is the maximum forex leverage in Singapore?",
    answer:
      "For ordinary retail customers, standard forex CFD positions without special stop-loss features generally require a minimum margin of 5%, corresponding to 1:20 leverage. Requirements may differ by product, investor classification and position characteristics, and brokers may impose stricter limits.",
  },
  {
    question:
      "Do I need to complete a CKA to trade CFDs in Singapore?",
    answer:
      "CFDs are unlisted Specified Investment Products in Singapore. Retail customers generally need to complete a Customer Knowledge Assessment before accessing these products. The assessment considers relevant knowledge or experience, subject to the applicable rules and investor classification.",
  },
  {
    question:
      "Can foreigners living in Singapore open a forex trading account?",
    answer:
      "Foreign residents may be eligible depending on their residency status, nationality, documentation and the broker's onboarding requirements. Some providers support Singpass or MyInfo verification for eligible applicants, while others require a passport, residence documentation and proof of address.",
  },
  {
    question:
      "Which forex brokers accept PayNow in Singapore?",
    answer:
      "Some locally regulated providers support PayNow. OANDA Asia Pacific, for example, publishes PayNow, FAST and DBS Bill Pay as available funding methods under its account conditions. Availability should be confirmed with the specific broker because not every international forex platform supports these services.",
  },
  {
    question:
      "Can I open a forex trading account in Singapore dollars?",
    answer:
      "Some brokers offer SGD-denominated accounts. An SGD account can simplify local deposits and withdrawals, but trading instruments denominated in another currency may still involve profit conversion, financing adjustments or additional foreign exchange charges.",
  },
  {
    question:
      "Is forex trading income taxable in Singapore?",
    answer:
      "Singapore generally does not impose tax on capital gains arising from personal investments. However, income arising from a business or trading activity may be taxable depending on the circumstances. The treatment of a particular forex activity should be assessed using current IRAS guidance and professional advice when necessary.",
  },
  {
    question:
      "Is Capital.com regulated in Singapore?",
    answer:
      "Capital Com Securities (Singapore) Pte. Ltd. holds a Capital Markets Services licence from MAS. The company announced its entry into Singapore in November 2026, with local client onboarding scheduled for early 2027. Licence status and the actual availability of live account registration are separate matters.",
  },
  {
    question:
      "Does a forex broker need a Singapore office to accept local customers?",
    answer:
      "The key issue is whether the relevant activity is permitted under Singapore's regulatory framework. The location of an office or the existence of an international licence does not by itself establish permission to solicit or provide regulated services in Singapore.",
  },
  {
    question:
      "Are Islamic forex accounts available in Singapore?",
    answer:
      "Availability depends on the broker's legal entity and product conditions. A brokerage group may offer swap-free accounts in another jurisdiction without providing the same account through its Singapore entity. Confirm eligibility and alternative charges before relying on a global Islamic account listing.",
  },
  {
    question:
      "Can forex trading losses exceed my deposit in Singapore?",
    answer:
      "Losses can exceed the initial margin or deposited funds under certain CFD agreements and market conditions. Do not assume that negative balance protection applies merely because a broker is regulated. The protection must be confirmed for the applicable entity, account and product.",
  },
  {
    question:
      "What time does the forex market open in Singapore?",
    answer:
      "The international forex trading week generally begins early on Monday morning Singapore time and ends early on Saturday morning. Exact opening and closing times depend on the broker and overseas daylight saving schedules. Singapore remains on UTC+8 throughout the year.",
  },
  {
    question:
      "Why were XM and Octa websites blocked in Singapore?",
    answer:
      "Singapore authorities announced that access to XM and Octa websites would be blocked from 20 June 2025 after determining that their relevant overseas operators had offered and marketed regulated trading services without the required local licences. Traders should verify providers through the MAS directory and official regulatory announcements.",
  },
];

/* =========================================================
   SINGAPORE — COUNTRY PAGE
========================================================= */

export default async function SingaporeEnglishPage() {
  const data = await getCountryV2Data("singapore");

  if (!data) notFound();

  /*
    Preserve the country ranking supplied by Supabase.
    Do not sort by the numerical rating.
    Do not hardcode the broker list.
  */

  const { page, rankings, accounts } = data;

  const hasCapitalCom = rankings.some(
    ({ broker }) =>
      (broker.name ?? "")
        .trim()
        .toLowerCase() === "capital.com"
  );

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

    if (id === "capital-com-singapore") {
      return hasCapitalCom;
    }

    return true;
  });

  const pageUrl =
    "https://brokeralarab.com/en/best-brokers/singapore";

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
        name: SINGAPORE_EN_TITLE,
        description: SINGAPORE_EN_DESCRIPTION,
        inLanguage: "en-SG",
        dateModified: SINGAPORE_EN_UPDATED,
        spatialCoverage: {
          "@type": "Country",
          name: "Singapore",
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url:
            "https://brokeralarab.com/countries/singapore.webp",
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
            item:
              "https://brokeralarab.com/en/best-brokers",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Singapore",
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
        title: "Best Forex Brokers in Singapore 2027",
        description:
          "Compare forex brokers for Singapore residents by regulatory status, trading accounts, spreads, commissions, platforms and funding conditions. Explore MAS licensing, SGD accounts, PayNow and FAST payments, Customer Knowledge Assessment requirements, retail leverage limits and the local factors that shape forex and CFD trading in Singapore.",
        mobileDescription:
          "Compare Singapore forex brokers, MAS licences, SGD accounts, trading fees, platforms and local funding options.",
        heroImage: "/countries/singapore.webp",
        heroImageAlt:
          "Forex and CFD broker comparison in Singapore with the Singapore financial district",
        author: "Broker Alarab Editorial Team",
        updatedAt: SINGAPORE_EN_UPDATED,
      }}
      contents={contents}
      faqs={FAQS}
      sources={SOURCES}
      riskWarning="Leveraged forex and CFD trading carries a high risk of financial loss. Market gaps, leverage and rapidly changing prices can result in losses exceeding the initial margin or deposited funds under applicable account terms. Regulatory permissions, investor protections and account eligibility depend on the legal entity and financial product. Broker Alarab provides comparative and educational information and may receive compensation through commercial or referral relationships. Inclusion in a comparison is not a confirmation of MAS authorisation, local availability or individual investment suitability."
      overview={
        <>
          <Note title="Important information for Singapore residents">
            Broker rankings and account information reflect
            comparative research and general brokerage
            characteristics. They do not establish that every
            broker holds a Singapore licence or offers the
            displayed account through a locally authorised
            entity. Verify the actual provider and its
            permissions in the MAS Financial Institutions
            Directory. Leveraged products can result in
            substantial losses. Broker Alarab may receive
            compensation through commercial relationships.
          </Note>

          <BrokerRanking
            language="en"
            rankings={rankings}
            countryName={page.country_name_en}
            sponsor={null}
          />

          <Note title="Singapore-specific account availability">
            General group-level account features, including
            Islamic accounts, platforms and minimum deposits,
            may differ from the conditions offered by a
            Singapore entity. International regulatory
            licences are not substitutes for local
            authorisation.
            {hasCapitalCom && (
              <>
                {" "}Capital.com has obtained a Singapore
                CMS licence, but its announced local
                onboarding schedule is early 2027.
                Confirm that Singapore live-account
                registration has opened before relying
                on any account-opening link.
              </>
            )}
          </Note>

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
            "capital-com-singapore-mas-license",
            "how-to-verify-forex-broker-license",
            "standard-vs-raw-spread",
            "forex-swap-fees-calculation",
            "tokyo-forex-session",
            "high-leverage-trading-risks",
          ]}
        />
      }
    >
      {/* ===================================================
          BROKER COMPARISON METHODOLOGY
      =================================================== */}

      <ArticleSection
        id="broker-selection"
        eyebrow="Singapore broker comparison"
        title="How to compare forex brokers in Singapore"
      >
        <Paragraph>
          Singapore is a major international financial centre
          with a sophisticated banking system, an active
          foreign exchange market and a structured regulatory
          framework for investment services. Retail forex
          traders in Singapore have different considerations
          from traders in many other international markets.
        </Paragraph>

        <Paragraph>
          A broker's global reputation or advertised
          trading conditions may provide useful background,
          but the practical comparison begins with the
          legal entity that will hold the account.
          Singapore-specific permissions, product eligibility,
          account currency and local payment arrangements
          are particularly important.
        </Paragraph>

        <Table
          title="Key factors when comparing Singapore forex brokers"
          headers={[
            "Comparison factor",
            "What to examine",
          ]}
          rows={[
            [
              "Local authorisation",
              "MAS licence category and relevant regulated activities",
            ],
            [
              "Contracting entity",
              "The legal company identified in the client agreement",
            ],
            [
              "Trading costs",
              "Spreads, commissions, conversion charges and financing",
            ],
            [
              "SGD account options",
              "Account currency and treatment of foreign currency balances",
            ],
            [
              "Funding methods",
              "PayNow, FAST, local bank transfers and withdrawals",
            ],
            [
              "Product eligibility",
              "Retail CFD requirements and customer classification",
            ],
            [
              "Trading platforms",
              "Execution, charting, order controls and supported instruments",
            ],
            [
              "Dispute resolution",
              "Applicable complaint procedures and investor protections",
            ],
          ]}
        />

        <SubHeading>
          Why the cheapest forex broker is not necessarily
          the most suitable
        </SubHeading>

        <Paragraph>
          A low advertised EUR/USD spread can become less
          competitive once commissions, overnight funding,
          currency conversion and execution differences
          are included.
        </Paragraph>

        <Paragraph>
          Similarly, a broker advertising high leverage
          internationally may offer substantially different
          trading conditions through a regulated Singapore
          entity. Local account conditions should be
          evaluated separately from global marketing figures.
        </Paragraph>

        <Paragraph>
          For more detailed brokerage information, our{" "}
          <InternalLink href="/en/brokers">
            individual forex broker reviews
          </InternalLink>{" "}
          cover regulatory arrangements, trading platforms,
          account structures and published costs.
        </Paragraph>
      </ArticleSection>

      {/* ===================================================
          MAS REGULATION
      =================================================== */}

      <ArticleSection
        id="mas-regulation"
        eyebrow="Singapore financial regulation"
        title="Is forex trading legal in Singapore? Understanding MAS licences"
      >
        <Paragraph>
          Forex trading operates within Singapore's
          established financial regulatory framework.
          The Monetary Authority of Singapore acts as
          the country's central bank and financial
          regulator, supervising capital markets
          institutions and regulated financial activities.
        </Paragraph>

        <Paragraph>
          Under the Securities and Futures Act, carrying
          on regulated activities involving relevant
          capital markets products generally requires
          appropriate authorisation unless an applicable
          exemption exists.
        </Paragraph>

        <SubHeading>
          What is a Capital Markets Services licence?
        </SubHeading>

        <Paragraph>
          A Capital Markets Services licence, commonly
          referred to as a CMS licence, permits a financial
          institution to undertake specified regulated
          activities.
        </Paragraph>

        <Paragraph>
          The licence is granted to a particular legal
          entity. Its scope may include securities,
          exchange-traded derivatives, over-the-counter
          derivatives or leveraged foreign exchange,
          depending on the permissions recorded by MAS.
        </Paragraph>

        <Table
          title="Understanding regulated financial activities"
          headers={[
            "Activity",
            "Why it matters to traders",
          ]}
          rows={[
            [
              "OTC derivatives contracts",
              "Relevant to many retail CFD products",
            ],
            [
              "Leveraged spot foreign exchange",
              "Relevant to regulated leveraged currency transactions",
            ],
            [
              "Exchange-traded derivatives",
              "Relevant to listed futures and other qualifying derivatives",
            ],
            [
              "Dealing in securities",
              "Relevant to permitted securities brokerage activities",
            ],
            [
              "Custodial services",
              "Relevant to custody arrangements where applicable",
            ],
            [
              "Payment services",
              "Does not automatically authorise leveraged forex or CFD brokerage",
            ],
          ]}
        />

        <SubHeading>
          International regulation versus MAS regulation
        </SubHeading>

        <Paragraph>
          International brokerage groups may hold licences
          from several regulators. For example, a group
          could have regulated entities in Australia,
          the United Kingdom, Europe and other jurisdictions.
        </Paragraph>

        <Paragraph>
          Those licences remain relevant to the entities
          that hold them, but they do not automatically
          establish permission to offer regulated services
          to customers in Singapore.
        </Paragraph>

        <Note title="A foreign licence is not a Singapore licence">
          Always distinguish between a broker's international
          licences and the permissions held by the actual
          company providing the service. A Singapore
          resident being able to select their country
          during registration does not establish local
          regulatory approval.
        </Note>

        <Paragraph>
          More information about local licensing
          requirements is available from the{" "}
          <ExternalLink href="https://www.mas.gov.sg/regulation/capital-markets/apply-for-licensing-or-registration-of-capital-market-entities/cms-licence">
            MAS Capital Markets Services licensing guide
          </ExternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* ===================================================
          CAPITAL.COM SINGAPORE
      =================================================== */}

      {hasCapitalCom && (
        <ArticleSection
          id="capital-com-singapore"
          eyebrow="Singapore brokerage development"
          title="Capital.com Singapore: MAS licence and local market entry"
        >
          <Paragraph>
            One of the important developments for Singapore's
            online brokerage market heading into 2027 is
            the establishment of Capital.com's locally
            regulated business.
          </Paragraph>

          <Paragraph>
            On 2 November 2026, Capital.com announced that
            its Singapore entity had obtained a Capital
            Markets Services licence from the Monetary
            Authority of Singapore, establishing its first
            licensed presence in Southeast Asia.
          </Paragraph>

          <Table
            title="Capital.com Singapore regulatory information"
            headers={[
              "Regulatory detail",
              "Information",
            ]}
            rows={[
              [
                "Local legal entity",
                "Capital Com Securities (Singapore) Pte. Ltd.",
              ],
              [
                "Regulator",
                "Monetary Authority of Singapore (MAS)",
              ],
              [
                "Licence category",
                "Capital Markets Services Licensee",
              ],
              [
                "Relevant permissions",
                "Including securities and OTC derivatives contracts",
              ],
              [
                "Market entry announcement",
                "2 November 2026",
              ],
              [
                "Announced local client onboarding",
                "Scheduled for early 2027; launch status should be confirmed",
              ],
            ]}
          />

          <SubHeading>
            What does the Singapore licence mean for customers?
          </SubHeading>

          <Paragraph>
            The licence establishes a locally regulated
            entity with specified permissions. It is
            distinct from the group's existing businesses
            in other jurisdictions.
          </Paragraph>

          <Paragraph>
            Account conditions, financing charges,
            instrument availability and investor protections
            should therefore be assessed using documents
            issued by the Singapore entity rather than
            automatically applying the terms of Capital.com's
            UK, Australian or international businesses.
          </Paragraph>

          <Paragraph>
            Readers can verify the local entity directly
            through the{" "}
            <ExternalLink href="https://eservices.mas.gov.sg/fid/institution/detail/437707-CAPITAL-COM-SECURITIES-SINGAPORE-PTE-LTD">
              Capital.com Singapore entry in the MAS register
            </ExternalLink>
            .
          </Paragraph>

          <SubHeading>
            Singapore account availability and existing Capital.com products
          </SubHeading>

          <Paragraph>
            Capital.com's international account range includes
            several products that are specific to certain
            jurisdictions.
          </Paragraph>

          <Paragraph>
            For example, an account marketed specifically
            to eligible UK customers should not be assumed
            available in Singapore. The same principle
            applies to swap-free arrangements published
            by other entities within the group.
          </Paragraph>

          <Note title="Singapore launch status">
            Obtaining the CMS licence and opening live
            accounts for Singapore customers are separate
            milestones. The company announced an early
            2027 onboarding schedule. Readers should
            confirm current registration availability,
            local terms and the relevant product range
            before acting on account information.
          </Note>

          <Paragraph>
            Read our dedicated coverage of{" "}
            <InternalLink href="/en/articles/capital-com-singapore-mas-license">
              Capital.com's Singapore MAS licence
            </InternalLink>{" "}
            for further details about its expansion into
            Southeast Asia.
          </Paragraph>

          <Paragraph>
            Our{" "}
            <InternalLink href="/en/brokers/capital-com">
              Capital.com review
            </InternalLink>{" "}
            also provides broader information about the
            international group, its trading platforms
            and account arrangements.
          </Paragraph>

          <Note title="Commercial disclosure">
            Broker Alarab maintains a commercial referral
            relationship with Capital.com and may receive
            compensation. This relationship does not
            establish product suitability or local account
            availability. The applicable Singapore
            regulatory and advertising requirements must
            be considered separately.
          </Note>
        </ArticleSection>
      )}

      {/* ===================================================
          VERIFY A SINGAPORE BROKER
      =================================================== */}

      <ArticleSection
        id="broker-verification"
        eyebrow="Licence verification"
        title="How to check whether a forex broker is licensed by MAS"
      >
        <Paragraph>
          Singapore residents can independently verify
          financial institutions through the MAS Financial
          Institutions Directory. This is more reliable
          than relying on a regulatory logo or licence
          statement displayed in an online advertisement.
        </Paragraph>

        <Table
          title="Steps for verifying a Singapore forex broker"
          headers={[
            "Step",
            "Verification action",
          ]}
          rows={[
            [
              "1. Identify the entity",
              "Find the full legal company name in the client agreement",
            ],
            [
              "2. Search the register",
              "Use the MAS Financial Institutions Directory",
            ],
            [
              "3. Check the licence",
              "Review the institution's current licence category",
            ],
            [
              "4. Check permissions",
              "Confirm that the relevant financial product is covered",
            ],
            [
              "5. Verify contact details",
              "Check the official website and registered contact information",
            ],
            [
              "6. Review account conditions",
              "Confirm that the registration process identifies the same entity",
            ],
          ]}
        />

        <Paragraph>
          The legal name matters because some fraudulent
          businesses impersonate regulated financial
          institutions or copy their licence details.
        </Paragraph>

        <Paragraph>
          A genuine group-level licence is not sufficient
          if the business receiving the client's funds
          is a different or unverified entity.
        </Paragraph>

        <SubHeading>
          Why some international forex websites have been blocked
        </SubHeading>

        <Paragraph>
          Singapore has taken regulatory action against
          overseas online platforms found to have marketed
          regulated trading services without the required
          licences.
        </Paragraph>

        <Paragraph>
          In June 2025, the authorities announced that
          access to the websites of XM and Octa would be
          blocked from 20 June 2025 following findings
          involving their relevant overseas operators.
        </Paragraph>

        <Paragraph>
          The case demonstrates why a firm's popularity
          or overseas regulatory status cannot replace
          verification of the applicable Singapore
          permissions.
        </Paragraph>

        <Paragraph>
          The announcement is available from the{" "}
          <ExternalLink href="https://www.police.gov.sg/media-hub/news/2025/06/20250606_blocking_of_unregulated_overseas_online_trading_platforms">
            Singapore Police Force
          </ExternalLink>
          .
        </Paragraph>

        <Paragraph>
          Our guide on{" "}
          <InternalLink href="/en/articles/how-to-verify-forex-broker-license">
            how to verify a forex broker's licence
          </InternalLink>{" "}
          explains additional checks that can help
          identify the actual regulated entity.
        </Paragraph>
      </ArticleSection>

      {/* ===================================================
          LEVERAGE AND MARGIN
      =================================================== */}

      <ArticleSection
        id="leverage-margin"
        eyebrow="Retail trading restrictions"
        title="Forex leverage and margin requirements in Singapore"
      >
        <Paragraph>
          Singapore regulates margin requirements for
          relevant leveraged financial products. These
          requirements are important because they determine
          how much capital must be allocated to support
          a trading position.
        </Paragraph>

        <Paragraph>
          For an ordinary retail forex CFD position
          without special stop-loss features, a standard
          minimum margin of 5% generally corresponds
          to leverage of 1:20.
        </Paragraph>

        <Table
          title="Selected Singapore retail CFD margin requirements"
          headers={[
            "Financial product",
            "Standard minimum margin",
            "Equivalent leverage",
          ]}
          rows={[
            ["Forex CFDs", "5%", "1:20"],
            ["Index CFDs", "5%", "1:20"],
            [
              "Equity CFDs on qualifying index stocks",
              "10%",
              "1:10",
            ],
            [
              "Equity CFDs on other stocks",
              "20%",
              "1:5",
            ],
          ]}
        />

        <Paragraph>
          These examples refer to selected standard
          margin categories without special stop-loss
          features. The complete requirements depend
          on the product, customer classification,
          relevant regulations and broker policies.
        </Paragraph>

        <SubHeading>
          Example: Understanding a S$20,000 forex position
        </SubHeading>

        <Paragraph>
          Suppose a forex CFD has a notional exposure
          equivalent to S$20,000 and a margin requirement
          of 5%.
        </Paragraph>

        <Table
          title="Illustrative margin and exposure calculation"
          headers={[
            "Calculation",
            "Illustrative result",
          ]}
          rows={[
            ["Notional exposure", "S$20,000"],
            ["Required margin", "5%"],
            ["Initial margin", "S$1,000"],
            [
              "Loss from a 1% adverse movement",
              "Approximately S$200",
            ],
            [
              "Loss relative to the initial margin",
              "20% before trading costs",
            ],
          ]}
        />

        <Paragraph>
          The S$1,000 margin is not the maximum loss.
          It is the collateral required to support
          the larger exposure. Changes in market prices,
          account equity and margin requirements can
          result in additional funding obligations or
          position liquidation.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <InternalLink href="/en/tools/leverage-calculator">
            forex leverage calculator
          </InternalLink>{" "}
          can be used to estimate the relationship
          between account equity, notional exposure
          and required margin.
        </Paragraph>

        <SubHeading>
          Retail and accredited investor accounts
        </SubHeading>

        <Paragraph>
          Different rules may apply to investors who
          meet Singapore's applicable accredited,
          expert or institutional investor criteria.
        </Paragraph>

        <Paragraph>
          A different investor classification can affect
          product access and regulatory protections.
          Higher available leverage should not be treated
          as evidence of better account quality.
        </Paragraph>

        <Paragraph>
          Read more about the{" "}
          <InternalLink href="/en/articles/high-leverage-trading-risks">
            risks of high leverage in forex trading
          </InternalLink>
          .
        </Paragraph>

        <Note title="Margin is not a loss limit">
          A stop-loss order does not necessarily execute
          at the requested price. Market gaps, liquidity
          changes and account conditions can increase
          losses beyond the amount originally reserved
          as margin.
        </Note>
      </ArticleSection>

      {/* ===================================================
          CUSTOMER KNOWLEDGE ASSESSMENT
      =================================================== */}

      <ArticleSection
        id="customer-knowledge-assessment"
        eyebrow="Account eligibility in Singapore"
        title="What is the Customer Knowledge Assessment (CKA) for CFD trading?"
      >
        <Paragraph>
          A distinctive feature of Singapore's retail
          investment framework is the Customer Knowledge
          Assessment, commonly abbreviated as CKA.
        </Paragraph>

        <Paragraph>
          CFDs are classified as unlisted Specified
          Investment Products. Access to these products
          generally requires a retail customer to undergo
          an assessment of relevant investment knowledge
          or experience.
        </Paragraph>

        <SubHeading>
          What does a CFD knowledge assessment consider?
        </SubHeading>

        <Table
          title="Typical CKA knowledge and experience areas"
          headers={[
            "Assessment area",
            "Reason for assessment",
          ]}
          rows={[
            [
              "Investment knowledge",
              "Understanding the nature of complex financial products",
            ],
            [
              "Relevant education",
              "Financial or investment-related qualifications where applicable",
            ],
            [
              "Trading experience",
              "Relevant prior experience with financial instruments",
            ],
            [
              "Professional experience",
              "Applicable work-related knowledge",
            ],
            [
              "Understanding of leverage",
              "Awareness of amplified exposure and possible losses",
            ],
          ]}
        />

        <Paragraph>
          The assessment is not simply an identity
          verification procedure. It forms part of the
          applicable safeguards for access to complex
          financial products.
        </Paragraph>

        <Paragraph>
          Providers may apply different onboarding
          procedures depending on customer circumstances,
          regulatory requirements and internal controls.
          A customer who does not satisfy the relevant
          requirements may not be eligible to proceed
          with the requested live trading account.
        </Paragraph>

        <Note title="Demo accounts and live trading eligibility">
          A demonstration account can help users
          understand a trading platform and its order
          controls. Access to a demo does not establish
          eligibility for a live CFD account or replace
          the required assessment.
        </Note>
      </ArticleSection>

      {/* ===================================================
          SGD TRADING ACCOUNTS
      =================================================== */}

      <ArticleSection
        id="sgd-account"
        eyebrow="Local account currency"
        title="SGD forex trading accounts versus USD accounts"
      >
        <Paragraph>
          The Singapore dollar is an important
          consideration when evaluating an online forex
          broker. A trader who deposits income or savings
          held in SGD may encounter different costs
          depending on the trading account's base currency.
        </Paragraph>

        <Paragraph>
          An SGD-denominated account may reduce the need
          to convert local bank deposits into another
          currency. However, it does not automatically
          eliminate conversion costs arising from trading
          foreign currency-denominated instruments.
        </Paragraph>

        <Table
          title="SGD and USD trading account comparison"
          headers={[
            "Feature",
            "SGD account",
            "USD account",
          ]}
          rows={[
            [
              "Local deposits",
              "May be received directly in SGD",
              "May require SGD-to-USD conversion",
            ],
            [
              "Account statements",
              "Expressed primarily in SGD",
              "Expressed primarily in USD",
            ],
            [
              "USD instrument results",
              "May require conversion into SGD",
              "Often credited directly in USD",
            ],
            [
              "Local withdrawals",
              "May simplify SGD bank settlement",
              "May require conversion into SGD",
            ],
            [
              "Currency exposure",
              "Depends on traded instruments and balances",
              "Includes potential changes in the SGD value of USD balances",
            ],
          ]}
        />

        <SubHeading>
          Depositing SGD does not always mean having an SGD account
        </SubHeading>

        <Paragraph>
          A payment gateway may accept Singapore dollars
          while the broker maintains the actual trading
          account in US dollars.
        </Paragraph>

        <Paragraph>
          Traders should therefore distinguish between
          the payment currency, trading account currency,
          instrument settlement currency and withdrawal
          currency.
        </Paragraph>

        <Table
          title="Illustrative currency conversion cost"
          headers={[
            "Item",
            "Example",
          ]}
          rows={[
            ["Initial funding", "S$5,000"],
            ["Illustrative conversion charge", "0.50%"],
            ["Estimated conversion cost", "S$25"],
            [
              "Withdrawal conversion",
              "An additional charge may apply",
            ],
          ]}
        />

        <Paragraph>
          This example is hypothetical, not a fee quote
          from a particular broker. Exchange rate markups,
          intermediary charges and payment provider fees
          can affect the actual result.
        </Paragraph>

        <Note title="Check the actual account currency">
          Do not assume that accepting PayNow or SGD
          bank transfers means the broker offers an
          SGD-denominated trading account.
        </Note>
      </ArticleSection>

      {/* ===================================================
          TRADING COSTS
      =================================================== */}

      <ArticleSection
        id="trading-costs"
        eyebrow="Forex pricing and execution"
        title="Comparing forex spreads, commissions and trading fees in Singapore"
      >
        <Paragraph>
          Trading costs in Singapore should be assessed
          using the combined cost of opening, maintaining
          and closing a position, rather than the smallest
          advertised spread.
        </Paragraph>

        <Paragraph>
          Different pricing models can produce different
          results for short-term traders, investors holding
          positions overnight and customers trading
          instruments denominated in foreign currencies.
        </Paragraph>

        <Table
          title="Main forex and CFD trading costs"
          headers={[
            "Cost",
            "What to compare",
          ]}
          rows={[
            [
              "Bid-ask spread",
              "Typical spread for the same instrument and trading period",
            ],
            [
              "Trading commission",
              "Per-side or round-turn commission and minimum charges",
            ],
            [
              "Overnight financing",
              "Funding adjustments for positions held beyond rollover",
            ],
            [
              "Currency conversion",
              "Exchange rate and markup for different account currencies",
            ],
            [
              "Execution costs",
              "Slippage and differences between requested and executed prices",
            ],
            [
              "Guaranteed stop charges",
              "Applicable premium where the service is offered",
            ],
            [
              "Account fees",
              "Inactivity, market data or platform-related charges",
            ],
          ]}
        />

        <SubHeading>
          Standard accounts versus raw spread pricing
        </SubHeading>

        <Paragraph>
          Standard accounts frequently incorporate
          brokerage compensation into the spread.
          Raw spread accounts may offer tighter quoted
          spreads while charging a separate commission.
        </Paragraph>

        <Table
          title="Illustrative EUR/USD round-turn cost"
          headers={[
            "Cost component",
            "Standard account",
            "Raw spread account",
          ]}
          rows={[
            ["Position size", "1 standard lot", "1 standard lot"],
            ["Illustrative spread", "1.1 pips", "0.2 pips"],
            ["Spread cost", "US$11", "US$2"],
            ["Round-turn commission", "US$0", "US$7"],
            ["Estimated combined cost", "US$11", "US$9"],
          ]}
        />

        <Paragraph>
          The calculation assumes a conventional EUR/USD
          standard lot of 100,000 currency units and
          a pip value of US$10. It excludes slippage,
          overnight financing and currency conversion.
          The figures are illustrative rather than
          actual broker quotes.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <InternalLink href="/en/articles/standard-vs-raw-spread">
            standard versus raw spread account guide
          </InternalLink>{" "}
          explains how the two structures differ.
        </Paragraph>

        <SubHeading>
          Overnight financing and multi-day positions
        </SubHeading>

        <Paragraph>
          A relatively inexpensive intraday account may
          become more costly when positions remain open
          for several days.
        </Paragraph>

        <Paragraph>
          Forex rollover adjustments can depend on the
          currency pair, trade direction, financing rates
          and the provider's pricing methodology. Index,
          commodity and share CFDs can follow different
          funding arrangements.
        </Paragraph>

        <Paragraph>
          For a more detailed explanation, see our{" "}
          <InternalLink href="/en/articles/forex-swap-fees-calculation">
            guide to forex swap fees and their calculation
          </InternalLink>
          .
        </Paragraph>

        <Note title="Compare like-for-like trading costs">
          Compare the same financial instrument, position
          size, commission units and holding period.
          A commission quoted per side must not be
          compared directly with a round-turn commission
          without adjusting the figures.
        </Note>
      </ArticleSection>

      {/* ===================================================
          LOCAL FUNDING AND WITHDRAWALS
      =================================================== */}

      <ArticleSection
        id="funding-withdrawals"
        eyebrow="Singapore payment methods"
        title="Forex broker deposits and withdrawals: PayNow, FAST and local banks"
      >
        <Paragraph>
          Singapore's domestic payment infrastructure
          provides several convenient methods for
          transferring funds between local financial
          institutions.
        </Paragraph>

        <Paragraph>
          For forex traders, the relevant question is
          whether the actual brokerage entity supports
          the payment method and can process withdrawals
          back to an eligible bank account.
        </Paragraph>

        <Table
          title="Common Singapore broker funding methods"
          headers={[
            "Payment method",
            "Typical use",
            "Important consideration",
          ]}
          rows={[
            [
              "PayNow",
              "Local SGD transfers",
              "Confirm the broker's registered recipient details",
            ],
            [
              "FAST",
              "Domestic bank transfers",
              "Check allocation times and account references",
            ],
            [
              "DBS Bill Pay",
              "Payments to supported providers",
              "Available only with participating brokers",
            ],
            [
              "Local bank transfer",
              "Funding and withdrawal settlement",
              "Check bank account ownership and payment currency",
            ],
            [
              "International wire",
              "Cross-border transfers",
              "Intermediary charges and FX conversion may apply",
            ],
            [
              "Debit or credit card",
              "Where supported by the provider",
              "Check issuer restrictions and withdrawal conditions",
            ],
          ]}
        />

        <SubHeading>
          Using PayNow to fund a forex account
        </SubHeading>

        <Paragraph>
          PayNow allows participating financial
          institutions in Singapore to support local
          electronic payments. Certain locally regulated
          brokers also provide PayNow funding instructions.
        </Paragraph>

        <Paragraph>
          Availability should be checked directly with
          the brokerage. Payment details must correspond
          to its verified legal entity rather than an
          individual claiming to represent the broker.
        </Paragraph>

        <SubHeading>
          FAST transfers and Singapore bank accounts
        </SubHeading>

        <Paragraph>
          Customers using banks such as DBS, POSB,
          OCBC, UOB and other participating institutions
          may have access to local transfer services.
        </Paragraph>

        <Paragraph>
          Fast bank settlement does not necessarily
          mean that funds will appear immediately in
          the trading account. Broker allocation,
          identity checks and internal processing
          requirements may introduce additional delays.
        </Paragraph>

        <Paragraph>
          For example,{" "}
          <ExternalLink href="https://www.oanda.com/sg-en/trading/deposits-and-withdrawals/">
            OANDA Singapore's official funding information
          </ExternalLink>{" "}
          describes PayNow, FAST and DBS Bill Pay among
          its payment options. This is an example of
          local funding infrastructure, not confirmation
          that the same methods are available with every
          broker appearing in our comparison.
        </Paragraph>

        <SubHeading>
          Before making a withdrawal
        </SubHeading>

        <Paragraph>
          Check whether the provider returns funds
          through the original funding method, whether
          withdrawals can be sent to an SGD bank account
          and what happens when the trading balance
          is held in another currency.
        </Paragraph>

        <Note title="Avoid payments to unofficial recipients">
          Do not rely on payment instructions received
          through unsolicited messages. Verify beneficiary
          information through the broker's official
          platform and use an account held in the
          appropriate registered name.
        </Note>
      </ArticleSection>

      {/* ===================================================
          TRADING PLATFORMS
      =================================================== */}

      <ArticleSection
        id="trading-platforms"
        eyebrow="Trading technology"
        title="Which forex trading platforms are used in Singapore?"
      >
        <Paragraph>
          Singapore forex traders can research different
          platform environments, including dedicated CFD
          applications, MetaTrader-based platforms,
          TradingView integrations and multi-asset
          brokerage systems.
        </Paragraph>

        <Paragraph>
          The appropriate comparison should focus on
          the platform actually available through the
          relevant legal entity and the financial
          instruments supported by that account.
        </Paragraph>

        <Table
          title="Forex and CFD platform features to compare"
          headers={[
            "Platform",
            "Main capabilities",
            "What to verify",
          ]}
          rows={[
            [
              "MetaTrader 4",
              "Currency charts, order management and automated strategies",
              "Whether MT4 is offered by the relevant entity",
            ],
            [
              "MetaTrader 5",
              "Multi-market analysis and automated trading tools",
              "Available instruments and account compatibility",
            ],
            [
              "cTrader",
              "Order management, pricing tools and automation",
              "Broker-specific execution and platform access",
            ],
            [
              "TradingView",
              "Advanced charting and supported broker integration",
              "Whether direct trading is enabled",
            ],
            [
              "Proprietary platforms",
              "Broker-specific charting and account management",
              "Order features, instrument coverage and risk controls",
            ],
            [
              "Mobile applications",
              "Monitoring positions and managing trading accounts",
              "Security features and order management capabilities",
            ],
          ]}
        />

        <SubHeading>
          Automated forex trading and execution
        </SubHeading>

        <Paragraph>
          Traders evaluating automated strategies should
          consider whether Expert Advisors, APIs or
          other automation tools are supported under
          the applicable account agreement.
        </Paragraph>

        <Paragraph>
          Historical strategy results do not establish
          future performance. Live execution can differ
          because of latency, changing spreads, liquidity
          and technical interruptions.
        </Paragraph>

        <SubHeading>
          What matters beyond charting tools?
        </SubHeading>

        <Paragraph>
          Market analysis features are useful, but
          platform reliability, clear order execution
          information, financing details, account
          security and access to historical transaction
          records are equally relevant.
        </Paragraph>

        <Note title="Platform availability depends on the entity">
          A broker's global platform list is not a
          guarantee that all platforms, automated
          strategies or product integrations are
          available through its Singapore business.
        </Note>
      </ArticleSection>

      {/* ===================================================
          CURRENCY PAIRS AND FINANCIAL MARKETS
      =================================================== */}

      <ArticleSection
        id="financial-markets"
        eyebrow="FX and international markets"
        title="Forex pairs and CFD markets relevant to Singapore traders"
      >
        <Paragraph>
          Singapore's position within Asian financial
          markets makes developments in regional
          currencies, international trade and global
          monetary policy particularly relevant to
          local forex research.
        </Paragraph>

        <Paragraph>
          Traders researching the currency market may
          follow conventional major pairs alongside
          instruments linked to the Singapore dollar
          and other Asia-Pacific currencies.
        </Paragraph>

        <Table
          title="Currency pairs relevant to Singapore market research"
          headers={[
            "Currency pair",
            "Important market influences",
          ]}
          rows={[
            [
              "USD/SGD",
              "US monetary policy, MAS exchange rate policy and regional trade",
            ],
            [
              "EUR/USD",
              "Federal Reserve and European Central Bank developments",
            ],
            [
              "USD/JPY",
              "US yields, Bank of Japan policy and Asian market conditions",
            ],
            [
              "AUD/USD",
              "Australian economic data, regional demand and US policy",
            ],
            [
              "SGD/JPY",
              "Singapore dollar and Japanese yen dynamics",
            ],
            [
              "EUR/SGD",
              "European monetary conditions and SGD exchange rate movements",
            ],
          ]}
        />

        <Paragraph>
          Broker availability and trading conditions vary
          considerably across minor and regional currency
          pairs. A provider offering competitive EUR/USD
          pricing may have different costs, liquidity
          arrangements or instrument availability
          for SGD-related products.
        </Paragraph>

        <SubHeading>
          Gold, US indices and other CFD markets
        </SubHeading>

        <Table
          title="Other financial instruments to research"
          headers={[
            "Market",
            "Examples",
            "Relevant consideration",
          ]}
          rows={[
            [
              "Precious metals",
              "XAU/USD, XAG/USD",
              "US dollar movements and market volatility",
            ],
            [
              "US equity indices",
              "S&P 500, Nasdaq 100, Dow Jones",
              "US monetary policy and corporate earnings",
            ],
            [
              "Asian equity indices",
              "Japan and Hong Kong market indices",
              "Regional economic developments",
            ],
            [
              "Energy",
              "WTI and Brent crude oil",
              "Global supply, demand and economic conditions",
            ],
            [
              "Singapore equities",
              "Selected local shares and market indices",
              "Product availability and local market conditions",
            ],
          ]}
        />

        <Paragraph>
          Access to an index CFD does not provide ownership
          of its underlying shares. Similarly, an online
          gold CFD is different from owning physical
          gold or an exchange-traded investment fund.
        </Paragraph>

        <Paragraph>
          Local stock-market access can be a useful
          secondary feature for a multi-asset brokerage,
          but forex traders should assess currency
          pricing, financing and execution independently.
        </Paragraph>
      </ArticleSection>

      {/* ===================================================
          FOREX MARKET HOURS
      =================================================== */}

      <ArticleSection
        id="market-hours"
        eyebrow="Singapore Standard Time"
        title="Forex trading hours in Singapore: Asian, London and New York sessions"
      >
        <Paragraph>
          Singapore operates on Singapore Standard Time
          (SGT), which is UTC+8 throughout the year.
          The country does not change its clocks for
          daylight saving.
        </Paragraph>

        <Paragraph>
          However, several major financial centres
          change their clocks during the year.
          This means that the London, New York and
          Sydney trading sessions can shift relative
          to Singapore local time.
        </Paragraph>

        <Table
          title="Approximate forex session hours in Singapore time"
          headers={[
            "Trading session",
            "Standard local time period",
            "Daylight saving period",
          ]}
          rows={[
            [
              "Sydney",
              "06:00–15:00 SGT",
              "05:00–14:00 SGT",
            ],
            [
              "Tokyo",
              "08:00–17:00 SGT",
              "08:00–17:00 SGT",
            ],
            [
              "London",
              "16:00–01:00 SGT",
              "15:00–00:00 SGT",
            ],
            [
              "New York",
              "21:00–06:00 SGT",
              "20:00–05:00 SGT",
            ],
          ]}
        />

        <Paragraph>
          These are conventional reference sessions based
          on typical business hours in the relevant
          financial centres. They are not formal opening
          hours of a single central forex exchange.
          Some closing times fall on the following
          calendar day in Singapore.
        </Paragraph>

        <SubHeading>
          The Asian trading session
        </SubHeading>

        <Paragraph>
          Singapore residents can follow Sydney and Tokyo
          market activity during their local morning and
          afternoon. Australian, Japanese and Asian
          economic releases may influence regional
          currencies during this period.
        </Paragraph>

        <Paragraph>
          Read our{" "}
          <InternalLink href="/en/articles/tokyo-forex-session">
            Tokyo forex session guide
          </InternalLink>{" "}
          for additional information about Asian
          market activity and currency pairs.
        </Paragraph>

        <SubHeading>
          London and New York session overlap
        </SubHeading>

        <Paragraph>
          The London and New York overlap occurs during
          the Singapore evening and can extend into
          the early morning.
        </Paragraph>

        <Paragraph>
          Major US economic announcements and European
          market activity can contribute to changing
          liquidity and volatility during this period.
          Increased activity does not necessarily make
          trading easier or reduce the risk of losses.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <InternalLink href="/en/articles/london-forex-session">
            London forex session
          </InternalLink>{" "}
          and{" "}
          <InternalLink href="/en/articles/new-york-forex-session">
            New York forex session
          </InternalLink>{" "}
          guides cover these periods in more detail.
        </Paragraph>

        <Paragraph>
          Use our{" "}
          <InternalLink href="/en/tools/market-hours">
            forex market hours tool
          </InternalLink>{" "}
          to follow international trading sessions
          using the appropriate time zone.
        </Paragraph>

        <Note title="International daylight saving changes">
          The US, UK and Australia do not necessarily
          change their clocks on the same dates.
          Check current session times and the broker's
          individual instrument schedule, especially
          around public holidays and weekly market closures.
        </Note>
      </ArticleSection>

      {/* ===================================================
          SINGAPORE DOLLAR AND MAS POLICY
      =================================================== */}

      <ArticleSection
        id="singapore-dollar"
        eyebrow="Singapore monetary policy"
        title="How MAS monetary policy influences the Singapore dollar"
      >
        <Paragraph>
          The Singapore dollar is particularly interesting
          from a forex perspective because Singapore
          operates a monetary policy framework that
          places primary emphasis on the exchange rate.
        </Paragraph>

        <Paragraph>
          Instead of relying principally on a domestic
          policy interest rate, MAS manages the Singapore
          dollar's nominal effective exchange rate
          against a basket of currencies.
        </Paragraph>

        <SubHeading>
          What is the S$NEER?
        </SubHeading>

        <Paragraph>
          The Singapore Dollar Nominal Effective
          Exchange Rate, commonly referred to as
          S$NEER, measures the value of the SGD
          against a basket of currencies relevant
          to Singapore's trading relationships.
        </Paragraph>

        <Paragraph>
          MAS manages the exchange rate within a policy
          framework designed to support medium-term
          price stability. This is not equivalent to
          fixing the USD/SGD exchange rate at a
          particular level.
        </Paragraph>

        <Table
          title="Economic developments relevant to the Singapore dollar"
          headers={[
            "Economic factor",
            "Potential relevance",
          ]}
          rows={[
            [
              "MAS policy statements",
              "Changes to the exchange rate policy stance",
            ],
            [
              "Singapore inflation",
              "Domestic price pressures and policy expectations",
            ],
            [
              "International trade",
              "External demand and economic conditions",
            ],
            [
              "US Federal Reserve decisions",
              "US dollar and international financial conditions",
            ],
            [
              "Regional economic developments",
              "Sentiment towards Asian currencies and economies",
            ],
            [
              "Global risk sentiment",
              "Changes in market positioning and currency demand",
            ],
          ]}
        />

        <SubHeading>
          What this means for USD/SGD research
        </SubHeading>

        <Paragraph>
          USD/SGD can respond to developments on both
          sides of the currency pair. US interest rate
          expectations and dollar strength may influence
          the exchange rate even when Singapore's
          domestic economic conditions remain stable.
        </Paragraph>

        <Paragraph>
          A MAS policy decision should therefore be
          considered within the broader international
          currency environment. It does not guarantee
          a particular price direction.
        </Paragraph>

        <Paragraph>
          The official explanation is available through
          the{" "}
          <ExternalLink href="https://www.mas.gov.sg/monetary-policy/Singapores-Monetary-Policy-Framework">
            MAS monetary policy framework
          </ExternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* ===================================================
          FOREX TAXATION
      =================================================== */}

      <ArticleSection
        id="forex-tax"
        eyebrow="Singapore tax considerations"
        title="Is forex trading taxable in Singapore?"
      >
        <Paragraph>
          Singapore generally does not impose capital
          gains tax on profits arising from personal
          investments.
        </Paragraph>

        <Paragraph>
          The Inland Revenue Authority of Singapore,
          known as IRAS, explains that gains from
          financial instruments held as personal
          investments are generally not taxable.
        </Paragraph>

        <Paragraph>
          However, the treatment of income generated
          through organised business or trading activities
          may differ. Forex and CFD profits should not
          automatically be classified as non-taxable
          merely because they arise from financial
          market transactions.
        </Paragraph>

        <Table
          title="Singapore trading and tax considerations"
          headers={[
            "Situation",
            "Consideration",
          ]}
          rows={[
            [
              "Personal investment gains",
              "Generally not taxable when capital in nature",
            ],
            [
              "Business-related trading profits",
              "May constitute taxable business income",
            ],
            [
              "Foreign currency account balances",
              "Document conversions and transaction values",
            ],
            [
              "Overseas trading accounts",
              "Consider the applicable income classification and residency rules",
            ],
            [
              "Trading records",
              "Maintain account statements and transaction history",
            ],
          ]}
        />

        <SubHeading>
          Recordkeeping for forex and CFD accounts
        </SubHeading>

        <Paragraph>
          Maintaining clear records is useful when
          reviewing realised profits and losses,
          trading expenses, currency conversions and
          withdrawals from brokerage accounts.
        </Paragraph>

        <Paragraph>
          The distinction between personal investments
          and income-producing business activities depends
          on the facts of the individual situation.
          Transaction frequency or a particular account
          balance should not be treated as a standalone
          tax classification rule.
        </Paragraph>

        <Paragraph>
          Consult the current{" "}
          <ExternalLink href="https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/what-is-taxable-what-is-not/gains-from-sale-of-property-shares-and-financial-instruments">
            IRAS guidance on gains from financial instruments
          </ExternalLink>{" "}
          and obtain qualified tax advice where necessary.
        </Paragraph>

        <Note title="Tax-free returns are not guaranteed">
          The absence of a general capital gains tax does
          not establish that every forex or CFD profit is
          exempt from Singapore income tax. Individual
          circumstances and the nature of the activity matter.
        </Note>
      </ArticleSection>

      {/* ===================================================
          ISLAMIC ACCOUNTS
      =================================================== */}

      <ArticleSection
        id="islamic-accounts"
        eyebrow="Entity-specific trading accounts"
        title="Islamic forex accounts and swap-free trading in Singapore"
      >
        <Paragraph>
          Some Singapore residents may wish to research
          trading accounts that do not apply conventional
          overnight swap charges.
        </Paragraph>

        <Paragraph>
          International brokerage groups sometimes
          provide arrangements marketed as Islamic
          accounts or swap-free accounts.
        </Paragraph>

        <Paragraph>
          However, Singapore account availability must
          be assessed independently from the group's
          account offerings in the Middle East,
          Southeast Asia and other jurisdictions.
        </Paragraph>

        <Table
          title="What to check when researching a swap-free account"
          headers={[
            "Feature",
            "Question to ask",
          ]}
          rows={[
            [
              "Eligibility",
              "Is the account available to Singapore residents?",
            ],
            [
              "Legal entity",
              "Which regulated company provides the account?",
            ],
            [
              "Financing conditions",
              "Which overnight charges are removed?",
            ],
            [
              "Alternative fees",
              "Are administrative or substitute charges applied?",
            ],
            [
              "Instrument coverage",
              "Which forex pairs and CFDs qualify?",
            ],
            [
              "Holding periods",
              "Do fee-free conditions have time restrictions?",
            ],
          ]}
        />

        <Paragraph>
          A group-level Islamic account indicator within
          a comparison table should not be interpreted
          as confirmation that the Singapore entity
          provides the same feature.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <InternalLink href="/en/articles/islamic-trading-accounts">
            Islamic trading account guide
          </InternalLink>{" "}
          explains how eligibility, financing conditions
          and administrative charges can differ.
        </Paragraph>

        <Note title="Swap-free does not establish religious suitability">
          The removal of conventional overnight financing
          charges does not by itself establish that a
          financial product meets particular religious
          requirements or eliminate the risks of leveraged
          trading.
        </Note>
      </ArticleSection>

      {/* ===================================================
          ACCOUNT OPENING
      =================================================== */}

      <ArticleSection
        id="open-account"
        eyebrow="Singapore account registration"
        title="How to open a forex trading account in Singapore"
      >
        <Paragraph>
          Opening an eligible Singapore forex or CFD
          account generally involves regulatory
          verification, identity checks, assessment of
          product eligibility and acceptance of the
          provider's client agreement.
        </Paragraph>

        <Paragraph>
          The documentation required may differ between
          Singapore citizens, permanent residents and
          foreign nationals holding eligible residence
          or employment passes.
        </Paragraph>

        <Table
          title="Possible Singapore account-opening requirements"
          headers={[
            "Requirement",
            "Typical purpose",
          ]}
          rows={[
            [
              "Identity document",
              "Verification of the applicant's identity",
            ],
            [
              "Residential address",
              "Confirmation of current residence",
            ],
            [
              "NRIC or FIN",
              "Identification where applicable",
            ],
            [
              "Passport or residence pass",
              "Additional identification for eligible foreign applicants",
            ],
            [
              "Singpass / MyInfo",
              "Digital identity verification where supported",
            ],
            [
              "Tax residency information",
              "Applicable regulatory reporting requirements",
            ],
            [
              "Customer Knowledge Assessment",
              "Assessment for access to relevant investment products",
            ],
            [
              "Financial information",
              "Suitability and regulatory onboarding checks",
            ],
          ]}
        />

        <SubHeading>
          Opening an account using Singpass
        </SubHeading>

        <Paragraph>
          Some locally regulated providers support
          Singpass-based registration, allowing eligible
          applicants to verify certain personal details
          through Singapore's digital identity system.
        </Paragraph>

        <Paragraph>
          Customers without access to the supported
          digital identification service may need to
          submit documents manually, depending on
          the provider and their residency circumstances.
        </Paragraph>

        <SubHeading>
          Review the account agreement before funding
        </SubHeading>

        <Paragraph>
          Important documents can include the customer
          agreement, risk disclosures, financing
          schedules, complaint procedures and instrument
          specifications.
        </Paragraph>

        <Paragraph>
          Check that the entity named in these documents
          corresponds to the company whose regulatory
          status has been independently verified.
        </Paragraph>

        <SubHeading>
          Understanding trading capital and minimum deposits
        </SubHeading>

        <Paragraph>
          A minimum deposit is simply an account or
          payment requirement. It does not indicate
          how much capital is sufficient to support
          a particular strategy or absorb market losses.
        </Paragraph>

        <Paragraph>
          The required margin for an open position
          depends on notional exposure, while the
          potential market loss depends on price
          movements, execution conditions and the
          relevant contract terms.
        </Paragraph>

        <Note title="Understand the product before committing funds">
          Demo trading and educational resources can help
          explain order types and platform operation.
          They do not eliminate the risks of real-market
          trading or guarantee that an applicant meets
          live-account eligibility requirements.
        </Note>
      </ArticleSection>

      {/* ===================================================
          INVESTOR PROTECTION
      =================================================== */}

      <ArticleSection
        id="investor-protection"
        eyebrow="Financial safety and dispute resolution"
        title="Investor protection and avoiding forex broker scams in Singapore"
      >
        <Paragraph>
          Singapore's regulatory framework provides
          important financial safeguards, but these
          protections depend on the regulated activity,
          the institution and the applicable customer
          agreement.
        </Paragraph>

        <Paragraph>
          Regulation does not prevent ordinary trading
          losses, guarantee that an investment will
          remain profitable or automatically compensate
          clients for every financial dispute.
        </Paragraph>

        <Table
          title="Understanding Singapore investor protection"
          headers={[
            "Protection area",
            "What it means",
          ]}
          rows={[
            [
              "Regulatory permissions",
              "The institution is authorised for specified activities",
            ],
            [
              "Client money handling",
              "Applicable rules govern the treatment of customer funds",
            ],
            [
              "Product disclosures",
              "Relevant customers receive information about product risks",
            ],
            [
              "Suitability assessment",
              "Certain products require knowledge or eligibility checks",
            ],
            [
              "Complaint procedures",
              "The provider should identify applicable dispute channels",
            ],
            [
              "Trading losses",
              "Ordinary market losses are not covered simply because a broker is regulated",
            ],
          ]}
        />

        <SubHeading>
          What is FIDReC?
        </SubHeading>

        <Paragraph>
          The Financial Industry Disputes Resolution
          Centre, known as FIDReC, provides dispute
          resolution services for eligible complaints
          involving consumers and participating financial
          institutions.
        </Paragraph>

        <Paragraph>
          Its adjudication limit is currently S$150,000
          per eligible claim. This is a dispute resolution
          limit, not a guarantee of reimbursement or
          insurance against forex trading losses.
        </Paragraph>

        <Paragraph>
          Customers can review the relevant eligibility
          conditions and complaint procedures on the{" "}
          <ExternalLink href="https://www.fidrec.com.sg/">
            official FIDReC website
          </ExternalLink>
          .
        </Paragraph>

        <SubHeading>
          Negative balance protection and stop-loss orders
        </SubHeading>

        <Paragraph>
          Do not assume that a regulated Singapore
          CFD account automatically includes the
          same negative balance protection available
          under certain overseas regulatory frameworks.
        </Paragraph>

        <Paragraph>
          The customer agreement should explain whether
          losses may exceed deposited funds and how
          position liquidation, margin calls and
          execution are handled under adverse market
          conditions.
        </Paragraph>

        <SubHeading>
          How to recognise suspicious forex platforms
        </SubHeading>

        <Table
          title="Warning signs of an unverified trading operation"
          headers={[
            "Warning sign",
            "Reason for concern",
          ]}
          rows={[
            [
              "Guaranteed profits",
              "Financial market returns cannot be guaranteed",
            ],
            [
              "Unsolicited account manager messages",
              "May involve impersonation or unauthorised solicitation",
            ],
            [
              "Payments to personal accounts",
              "The recipient may not be the regulated financial institution",
            ],
            [
              "Copied regulatory licences",
              "Registration details may belong to a different company",
            ],
            [
              "Additional fees to release withdrawals",
              "May indicate fraudulent withdrawal demands",
            ],
            [
              "Pressure to increase deposits",
              "Can be associated with aggressive or deceptive marketing",
            ],
          ]}
        />

        <Paragraph>
          Singapore residents can consult the{" "}
          <ExternalLink href="https://www.mas.gov.sg/investor-alert-list">
            MAS Investor Alert List
          </ExternalLink>{" "}
          when researching unfamiliar platforms.
        </Paragraph>

        <Paragraph>
          The alert list is not exhaustive. An institution
          being absent from the list is not evidence that
          it is licensed or safe.
        </Paragraph>

        <Note title="Confirm authorisation independently">
          Verify the provider's legal name, licence scope,
          official website and payment instructions
          before transferring funds. International
          branding, favourable reviews and attractive
          trading conditions are not substitutes for
          applicable local regulatory permissions.
        </Note>
      </ArticleSection>
    </CountryLayout>
  );
}