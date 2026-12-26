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
   UAE — ENGLISH COUNTRY GUIDE
========================================================= */

export const UAE_EN_TITLE =
  "Best Forex Brokers in UAE and Dubai 2027";

export const UAE_EN_DESCRIPTION =
  "Compare the best forex brokers in the UAE and Dubai for 2027, including CMA, DFSA and FSRA regulation, trading fees, AED deposits, platforms and Islamic accounts.";

export const UAE_EN_UPDATED = "2026-12-26";

const USD_AED_RATE = 3.6725;

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const CONTENTS = [
  { id: "top-brokers", label: "Best forex brokers in UAE" },
  { id: "compare-accounts", label: "Compare forex accounts" },
  { id: "methodology", label: "How we compare brokers" },
  { id: "regulation", label: "Is forex trading legal in UAE?" },
  { id: "uae-regulators", label: "CMA, DFSA and FSRA regulation" },
  { id: "license-verification", label: "How to verify broker licenses" },
  { id: "local-vs-international", label: "UAE vs offshore brokers" },
  { id: "open-account", label: "Forex accounts for UAE expats" },
  { id: "payments", label: "AED deposits and withdrawals" },
  { id: "minimum-deposit", label: "Minimum deposits in AED" },
  { id: "trading-costs", label: "Spreads and trading fees" },
  { id: "platforms", label: "Best forex trading platforms" },
  { id: "islamic-accounts", label: "Islamic and swap-free accounts" },
  { id: "financial-markets", label: "Forex, gold and global markets" },
  { id: "uae-stock-markets", label: "UAE stocks vs CFDs" },
  { id: "trading-hours", label: "Forex market hours in Dubai" },
  { id: "taxation", label: "Forex trading taxes in UAE" },
  { id: "risk-protection", label: "Investor protection and complaints" },
  { id: "faq", label: "Frequently asked questions" },
  { id: "official-sources", label: "Official sources" },
];

/* =========================================================
   INTERNAL LINKS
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

/* =========================================================
   ENGLISH DATA TABLE
========================================================= */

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
    name: "UAE Capital Market Authority — Licensed Companies",
    url: "https://www.uaecma.gov.ae/en/open-data/licensed-companies",
    description:
      "Federal regulatory register for checking licensed financial institutions and their authorized activities.",
  },
  {
    name: "UAE Capital Market Authority Law",
    url: "https://legislation.uaecma.gov.ae/en/capital-market-authority-law",
    description:
      "Legislative framework establishing the Capital Market Authority as the successor to the Securities and Commodities Authority.",
  },
  {
    name: "Dubai Financial Services Authority — Public Register",
    url: "https://www.dfsa.ae/public-register/firms",
    description:
      "Official register of authorized financial services firms and other regulated institutions in the DIFC.",
  },
  {
    name: "ADGM Financial Services Regulatory Authority — Public Register",
    url: "https://www.adgm.com/public-registers/fsra/",
    description:
      "Official register for verifying firms and financial services permissions in Abu Dhabi Global Market.",
  },
  {
    name: "Dubai Financial Services Authority — Complaints",
    url: "https://www.dfsa.ae/your-resources/consumer/complaints",
    description:
      "Official information on submitting complaints within the jurisdiction of the DFSA.",
  },
  {
    name: "Central Bank of the UAE — Exchange Rates",
    url: "https://centralbank.ae/en/forex-eibor/exchange-rates/",
    description:
      "Official reference exchange rates against the UAE dirham.",
  },
  {
    name: "Central Bank of the UAE — Domestic Market Operations",
    url: "https://centralbank.ae/en/our-operations/monetary-policy-and-domestic-markets/domestic-market-operations/",
    description:
      "Information about UAE monetary operations and the dirham's exchange rate policy against the US dollar.",
  },
  {
    name: "Dubai Financial Market — How to Trade",
    url: "https://www.dfm.ae/investing/services/how-to-trade",
    description:
      "Official guide to accessing DFM-listed securities, investor registration and trading sessions.",
  },
  {
    name: "Abu Dhabi Securities Exchange — Trading Members Directory",
    url: "https://www.adx.ae/ar-AE/members-and-participants/members/trading-members-directory",
    description:
      "Official directory of trading members providing brokerage services for ADX-listed securities.",
  },
  {
    name: "Federal Tax Authority — Corporate Tax for Natural Persons",
    url: "https://tax.gov.ae/en/taxes/corporate.tax/corporate.tax.topics/basis.of.taxation.natural.person.aspx",
    description:
      "Official guidance on personal investment income, business activities and corporate tax obligations for individuals.",
  },
  {
    name: "New York Stock Exchange — Market Hours and Calendars",
    url: "https://www.nyse.com/trade/hours-calendars",
    description:
      "Official regular trading sessions, exchange holidays and special trading schedules.",
  },
];

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQS = [
  {
    question: "What are the best forex brokers in the UAE in 2027?",
    answer:
      "The best broker for a UAE resident depends on the legal entity providing the account, regulatory permissions, trading costs, available platforms, account currency and withdrawal conditions. Our UAE broker comparison brings these factors together using available broker and account information.",
  },
  {
    question: "Is forex trading legal in Dubai and the UAE?",
    answer:
      "Forex trading can be conducted within the applicable UAE legal and regulatory frameworks. Trading personal funds is different from operating a brokerage, managing other people's money or providing regulated financial services. The broker and product must be assessed against the relevant permissions.",
  },
  {
    question: "Which authorities regulate forex brokers in the UAE?",
    answer:
      "The three principal financial regulators relevant to forex and CFD brokerage are the federal Capital Market Authority, the Dubai Financial Services Authority within the DIFC, and the Financial Services Regulatory Authority within Abu Dhabi Global Market.",
  },
  {
    question: "What is the difference between SCA and CMA regulation?",
    answer:
      "The UAE Capital Market Authority, or CMA, succeeded the Securities and Commodities Authority, previously known as SCA, under legislative reforms effective from January 2026. Older broker documents and websites may still refer to SCA.",
  },
  {
    question: "Does a Dubai office mean that a forex broker is regulated in the UAE?",
    answer:
      "No. A local office may provide marketing, administration, consultancy or other services. Local presence does not establish authorization to execute forex or CFD transactions. Check the permissions of the exact legal entity in the official regulatory register.",
  },
  {
    question: "Are UAE forex brokers with a Category 5 CMA license authorized to execute trades?",
    answer:
      "A Category 5 license alone does not establish permission to execute retail forex or CFD transactions. Its authorized activities may include introduction, promotion or financial consultation, depending on the specific permissions listed by the regulator.",
  },
  {
    question: "Can expats living in Dubai open a forex trading account?",
    answer:
      "Many financial institutions accept eligible expatriate residents. Account approval depends on nationality, residency, the broker's geographic permissions and compliance requirements. An Emirates ID, passport, proof of address and tax residency information may be required.",
  },
  {
    question: "Can I open an AED-denominated forex trading account?",
    answer:
      "Some providers may offer AED as a base currency or accept AED payments. A deposit in dirhams does not necessarily mean that the trading account itself is denominated in AED. The money may be converted into USD or another supported base currency.",
  },
  {
    question: "Can I fund a forex account using a UAE bank account?",
    answer:
      "Bank transfer availability depends on the broker, contracting entity, receiving bank and the customer's bank. Some accounts may support local transfers, international transfers or cards. Confirm beneficiary details, currency conversion costs and withdrawal policies before making a payment.",
  },
  {
    question: "What is the minimum deposit for forex brokers in Dubai?",
    answer:
      "Minimum deposits vary by provider, account type, regulatory entity and payment method. The minimum needed to activate an account should not be interpreted as sufficient capital to absorb potential trading losses.",
  },
  {
    question: "What is the maximum forex leverage in the UAE?",
    answer:
      "There is no single leverage limit applicable to every account available to UAE residents. Limits depend on the regulator, legal entity, instrument and client classification. Retail and professional accounts may operate under different requirements.",
  },
  {
    question: "Are Islamic forex accounts available in the UAE?",
    answer:
      "Some brokers offer swap-free accounts to eligible UAE residents. Availability and conditions vary by legal entity, instrument and account type. Review holding-period restrictions, administrative charges and any alternative financing arrangements.",
  },
  {
    question: "Can UAE residents trade gold and US stocks?",
    answer:
      "Eligible residents may access various gold-related products and international equities through institutions permitted to offer those services. Direct share ownership and physical gold investment are different from leveraged CFDs on stocks or gold prices.",
  },
  {
    question: "What time does the forex market open in Dubai?",
    answer:
      "The global forex market normally begins its trading week on Monday morning in UAE time, with the exact opening time varying by broker, daylight saving schedules and instrument. During the US trading week, the regular NYSE equity session opens at 5:30 PM UAE time in US summer and 6:30 PM in US winter.",
  },
  {
    question: "Is forex trading tax-free in Dubai?",
    answer:
      "Qualifying personal investment income is excluded from the UAE corporate tax treatment of natural persons' business activities. However, different rules may apply to commercial activities, trading through companies or individuals who have tax obligations in another country.",
  },
  {
    question: "How can I complain about a forex broker in the UAE?",
    answer:
      "Identify the legal entity named in the client agreement and submit a documented complaint through the broker's formal process. Depending on the entity and the issue, the relevant authority may be CMA, DFSA, FSRA or an overseas regulator. Regulatory complaints do not automatically guarantee compensation.",
  },
];

/* =========================================================
   CURRENCY FORMATTER
========================================================= */

const formatAmount = (value: number) =>
  new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 2,
  }).format(value);

/* =========================================================
   UAE ENGLISH COUNTRY PAGE
========================================================= */

export default async function UAEEnglishPage() {
  const data = await getCountryV2Data("uae");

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
      `AED ${formatAmount(
        broker.min_deposit! * USD_AED_RATE
      )}`,
    ]);

  const contents = CONTENTS.filter(({ id }) => {
    if (id === "top-brokers") {
      return rankings.length > 0;
    }

    if (id === "compare-accounts") {
      return rankings.slice(0, 5).some((row) =>
        accounts.some(
          (account) =>
            Number(account.broker_id) ===
            Number(row.broker.id)
        )
      );
    }

    if (id === "minimum-deposit") {
      return deposits.length > 0;
    }

    return true;
  });

  /* =======================================================
     STRUCTURED DATA
  ======================================================= */

  const pageUrl =
    "https://brokeralarab.com/en/best-brokers/uae";

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl + "#webpage",
        url: pageUrl,
        name: UAE_EN_TITLE,
        description: UAE_EN_DESCRIPTION,
        inLanguage: "en-AE",
        dateModified: UAE_EN_UPDATED,
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: "https://brokeralarab.com/countries/uae.webp",
        },
        breadcrumb: {
          "@id": pageUrl + "#breadcrumb",
        },
        about: {
          "@type": "Thing",
          name: "Forex trading and financial brokerage in the United Arab Emirates",
        },
        spatialCoverage: {
          "@type": "Country",
          name: "United Arab Emirates",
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
            name: "United Arab Emirates",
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
        title: UAE_EN_TITLE,
        description:
          "Compare forex and CFD brokers available to UAE residents in 2027. Explore broker regulation in Dubai and Abu Dhabi, CMA, DFSA and FSRA licenses, trading fees, AED funding options, Islamic accounts and trading platforms for UAE nationals and expatriates.",
        mobileDescription:
          "Compare forex brokers in UAE and Dubai by regulation, spreads, platforms, Islamic accounts and AED funding options.",
        heroImage: "/countries/uae.webp",
        heroImageAlt:
          "Best forex brokers in UAE and Dubai, regulated trading platforms and financial markets",
        author: "Broker Alarab Editorial Team",
        updatedAt: UAE_EN_UPDATED,
      }}
      contents={contents}
      faqs={FAQS}
      sources={SOURCES}
      riskWarning="Forex and CFD trading involves substantial financial risk. Leverage can magnify losses and may result in the loss of your capital. A UAE office, local financial license or international group-level authorization does not automatically establish that your trading account is covered by that regulatory framework. Verify the contracting entity, product permissions and applicable client protections before making any financial commitment."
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
            "is-forex-trading-legal-in-uae",
            "open-forex-account-uae",
            "how-to-verify-forex-broker-license",
          ]}
        />
      }
    >

      {/* =====================================================
          BROKER COMPARISON METHODOLOGY
      ===================================================== */}

      <ArticleSection
        id="methodology"
        eyebrow="Our comparison criteria"
        title="How we compare forex brokers in the United Arab Emirates"
      >

        <Paragraph>
          The UAE is home to major international financial
          institutions, regional brokerage operations and
          specialist financial centres in Dubai and Abu Dhabi.
          This creates a diverse market for residents comparing
          forex and CFD trading accounts.
        </Paragraph>

        <Paragraph>
          For a UAE-based trader, the most relevant question is
          not simply which broker has the highest global rating
          or the lowest advertised spread. It is which legal
          entity will provide the account, what that entity is
          authorized to offer, and how its trading conditions
          apply to a resident of the Emirates.
        </Paragraph>

        <Table
          title="UAE forex broker comparison criteria"
          headers={["Criterion", "What we consider"]}
          rows={[
            [
              "Regulatory framework",
              "Relevant UAE or overseas entity, authorization and permitted activities",
            ],
            [
              "Local availability",
              "Eligibility for UAE nationals and expatriate residents",
            ],
            [
              "Trading fees",
              "Spreads, commissions, financing and non-trading costs",
            ],
            [
              "Account options",
              "Account types, base currencies, minimum deposits and swap-free conditions",
            ],
            [
              "Funding",
              "AED payments, bank transfers, conversion charges and withdrawal policies",
            ],
            [
              "Trading platforms",
              "Available software, charting tools and order-management features",
            ],
            [
              "Client protection",
              "Applicable client-money arrangements, account protections and complaints procedures",
            ],
          ]}
        />

        <Paragraph>
          Our{" "}
          <InternalLink href="/en/brokers">
            forex broker reviews
          </InternalLink>
          {" "}provide additional information about individual
          providers. Traders can also use the{" "}
          <InternalLink href="/en/compare">
            broker comparison tool
          </InternalLink>
          {" "}and{" "}
          <InternalLink href="/en/compare-accounts">
            trading account comparison
          </InternalLink>
          {" "}to examine differences beyond the headline ranking.
        </Paragraph>

        <Paragraph>
          Commercial partners are identified separately where
          they appear. Advertising relationships do not establish
          regulatory authorization or guarantee account suitability,
          execution quality or withdrawal outcomes.
        </Paragraph>

        <Note title="Understanding country-specific broker ratings">
          The UAE rankings are editorial comparison indicators.
          They should be considered alongside the actual client
          agreement, applicable regulatory permissions and
          trading risks.
        </Note>

      </ArticleSection>

      {/* =====================================================
          UAE FOREX LEGAL FRAMEWORK
      ===================================================== */}

      <ArticleSection
        id="regulation"
        eyebrow="UAE regulatory framework"
        title="Is forex trading legal in Dubai and the UAE?"
      >

        <Paragraph>
          Yes, forex trading can take place within the applicable
          UAE legal and regulatory frameworks. The Emirates have
          established regulatory systems for financial brokerage,
          investment services and other regulated activities.
        </Paragraph>

        <Paragraph>
          Trading your own funds is different from providing
          brokerage services, operating an investment business,
          managing third-party capital or promoting regulated
          financial products.
        </Paragraph>

        <Paragraph>
          A broker's ability to accept an online registration
          from a UAE resident does not, by itself, establish
          permission to offer or promote every financial service
          within the country.
        </Paragraph>

        <SubHeading>
          Why does the UAE have multiple financial regulators?
        </SubHeading>

        <Paragraph>
          Financial activities in the UAE operate under a federal
          framework alongside separate regulatory frameworks
          within the Dubai International Financial Centre and
          Abu Dhabi Global Market.
        </Paragraph>

        <Paragraph>
          The location of a broker's commercial office is not
          necessarily the jurisdiction governing its customers'
          trading accounts. A company may maintain a presence in
          Dubai while using a different legal entity to provide
          the actual brokerage service.
        </Paragraph>

        <Paragraph>
          Our dedicated guide to{" "}
          <InternalLink href="/en/articles/is-forex-trading-legal-in-uae">
            forex trading laws in the UAE
          </InternalLink>
          {" "}explains the differences between individual
          trading, local authorization and regulated financial
          activities.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          CMA, DFSA AND FSRA
      ===================================================== */}

      <ArticleSection
        id="uae-regulators"
        eyebrow="UAE broker regulation"
        title="UAE regulated forex brokers: CMA, DFSA and FSRA explained"
      >

        <Paragraph>
          When researching regulated forex brokers in the UAE,
          three regulatory names appear frequently: the Capital
          Market Authority, the Dubai Financial Services Authority
          and the Financial Services Regulatory Authority of ADGM.
        </Paragraph>

        <Paragraph>
          These authorities operate within different jurisdictions.
          A financial services permission issued under one framework
          does not automatically amount to authorization under
          the other two.
        </Paragraph>

        <Table
          title="Financial regulators relevant to UAE forex traders"
          headers={[
            "Regulator",
            "Regulatory jurisdiction",
            "Regulation guide",
          ]}
          rows={[
            [
              "CMA — formerly SCA",
              "Federal UAE capital market activities within its remit",
              <InternalLink
                key="cma"
                href="/en/licenses/sca"
              >
                UAE CMA regulation
              </InternalLink>,
            ],
            [
              "DFSA",
              "Dubai International Financial Centre (DIFC)",
              <InternalLink
                key="dfsa"
                href="/en/licenses/dfsa"
              >
                Dubai DFSA regulation
              </InternalLink>,
            ],
            [
              "FSRA",
              "Abu Dhabi Global Market (ADGM)",
              <InternalLink
                key="fsra"
                href="/en/licenses/adgm-fsra"
              >
                ADGM FSRA regulation
              </InternalLink>,
            ],
          ]}
          caption="Always verify the authorized activities and any restrictions applying to the individual regulated firm."
        />

        <SubHeading>
          CMA-regulated forex brokers in the UAE
        </SubHeading>

        <Paragraph>
          The Capital Market Authority is the federal regulator
          that succeeded the Securities and Commodities Authority
          under the UAE legislative reforms effective from
          January 2026.
        </Paragraph>

        <Paragraph>
          The authority oversees financial activities within
          its jurisdiction, including licensing, regulatory
          supervision and compliance. Its permissions can cover
          different activities, from brokerage and dealing to
          introduction, financial consultation and promotion.
        </Paragraph>

        <Paragraph>
          A broker displaying an SCA or CMA license should be
          assessed against the actual activities in the official
          register. Our{" "}
          <InternalLink href="/en/licenses/sca">
            UAE CMA license guide
          </InternalLink>
          {" "}provides further information about the authority
          and relevant regulatory permissions.
        </Paragraph>

        <SubHeading>
          DFSA-regulated forex brokers in Dubai
        </SubHeading>

        <Paragraph>
          The Dubai Financial Services Authority regulates
          financial services conducted within or from the Dubai
          International Financial Centre, commonly known as DIFC.
        </Paragraph>

        <Paragraph>
          International brokerage groups may operate authorized
          financial services entities in the DIFC. However, not
          every account opened by a Dubai resident will necessarily
          be placed with the group's DFSA-regulated company.
        </Paragraph>

        <Paragraph>
          The{" "}
          <InternalLink href="/en/licenses/dfsa">
            DFSA-regulated broker directory
          </InternalLink>
          {" "}explains how to identify the regulated entity
          and check its authorization against the official register.
        </Paragraph>

        <SubHeading>
          FSRA-regulated brokers in Abu Dhabi Global Market
        </SubHeading>

        <Paragraph>
          The Financial Services Regulatory Authority supervises
          regulated financial activities within Abu Dhabi Global
          Market, a financial jurisdiction in the UAE capital.
        </Paragraph>

        <Paragraph>
          Company registration in ADGM and authorization to
          provide regulated financial services are separate matters.
          An incorporated entity does not automatically have
          permission to operate a forex or CFD brokerage.
        </Paragraph>

        <Paragraph>
          See our{" "}
          <InternalLink href="/en/licenses/adgm-fsra">
            ADGM FSRA regulation guide
          </InternalLink>
          {" "}for further information about the authority,
          financial services permissions and broker verification.
        </Paragraph>

        <Note title="Local regulation must be checked at entity level">
          A brokerage group can hold multiple UAE and international
          licenses while offering different services through each
          legal entity. The permissions of one company do not
          automatically extend to every company in the group.
        </Note>

      </ArticleSection>

      {/* =====================================================
          VERIFYING UAE BROKER LICENSES
      ===================================================== */}

      <ArticleSection
        id="license-verification"
        title="How to check whether a forex broker is licensed in the UAE"
      >

        <Paragraph>
          A financial regulator's logo, a Dubai telephone number
          or an office address should never be treated as
          sufficient evidence of authorization to provide
          leveraged trading services.
        </Paragraph>

        <Paragraph>
          The reliable starting point is the legal name in the
          customer agreement. Search that entity in the relevant
          regulator's public register and examine the activities
          it is authorized to perform.
        </Paragraph>

        <Table
          title="Broker license verification checklist"
          headers={["Check", "Why it matters"]}
          rows={[
            [
              "Exact legal entity",
              "Identifies the financial institution responsible for the account",
            ],
            [
              "License status",
              "Confirms whether the relevant authorization is active",
            ],
            [
              "Permitted activities",
              "Distinguishes execution from introduction, advice or promotion",
            ],
            [
              "Client classification",
              "Helps determine whether retail or professional services are permitted",
            ],
            [
              "Approved products",
              "Identifies whether the intended trading service is covered",
            ],
            [
              "Website and contact details",
              "Helps detect cloned or impersonated financial institutions",
            ],
            [
              "Account agreement",
              "Connects the trading account to its actual regulated entity",
            ],
          ]}
        />

        <SubHeading>
          Does a Category 5 CMA license allow forex trading?
        </SubHeading>

        <Paragraph>
          A Category 5 authorization does not by itself
          demonstrate permission to execute retail forex
          or CFD trades. Depending on its specified activities,
          an entity may be authorized to provide introduction,
          promotion or financial consultation services.
        </Paragraph>

        <Paragraph>
          A customer introduced by such an institution may
          ultimately open an account with a separate entity.
          In that case, the entity executing the transactions
          and holding the account must be assessed independently.
        </Paragraph>

        <Paragraph>
          Use our guide to{" "}
          <InternalLink href="/en/articles/how-to-verify-forex-broker-license">
            verifying a forex broker's license
          </InternalLink>
          {" "}for a more detailed explanation of public registers,
          company permissions and regulatory checks.
        </Paragraph>

        <Note title="Beware of cloned regulatory information" tone="amber">
          Fraudulent websites can copy the names, license numbers
          and branding of authorized financial firms. Access
          regulatory registers through the official regulator's
          domain and verify the institution independently.
        </Note>

      </ArticleSection>

      {/* =====================================================
          LOCAL VS OFFSHORE FOREX BROKERS
      ===================================================== */}

      <ArticleSection
        id="local-vs-international"
        title="UAE regulated brokers vs offshore forex brokers"
      >

        <Paragraph>
          International forex brands often operate several
          subsidiaries in different jurisdictions. Their UAE
          operations may provide local brokerage services,
          introduction or support, while a separate international
          entity provides certain trading accounts.
        </Paragraph>

        <Paragraph>
          The difference matters because leverage, client-money
          protections, complaints procedures and eligible products
          may vary significantly between entities of the same group.
        </Paragraph>

        <Table
          title="Local and overseas brokerage entities compared"
          headers={[
            "Feature",
            "UAE-regulated entity",
            "Overseas entity",
          ]}
          rows={[
            [
              "Regulatory oversight",
              "Relevant UAE authority and permissions",
              "Home jurisdiction of the contracting company",
            ],
            [
              "Leverage",
              "Subject to applicable UAE entity and product rules",
              "Subject to rules of the overseas jurisdiction",
            ],
            [
              "Client funds",
              "Arrangements required by applicable local rules",
              "Depends on the overseas entity and its regulation",
            ],
            [
              "Complaints",
              "Relevant local regulatory and dispute channels",
              "Relevant overseas regulatory and dispute channels",
            ],
            [
              "Financial products",
              "Activity and product permissions of the UAE entity",
              "Permitted products of the international entity",
            ],
          ]}
        />

        <SubHeading>
          Why do brokers advertise different leverage limits?
        </SubHeading>

        <Paragraph>
          A broker may advertise one leverage ratio on its
          international website and different limits for an
          account under a UAE-regulated company.
        </Paragraph>

        <Paragraph>
          The difference can reflect jurisdictional requirements,
          instrument-specific margin rules and whether the client
          is classified as retail or professional.
        </Paragraph>

        <Paragraph>
          Higher available leverage is not necessarily an
          advantage. Increased position exposure can amplify
          losses, and professional classifications can involve
          different regulatory protections.
        </Paragraph>

        <Note title="International licenses are not interchangeable">
          An FCA, ASIC or CySEC license held by a brokerage group
          does not automatically protect accounts registered with
          a separate UAE or offshore company.
        </Note>

      </ArticleSection>

      {/* =====================================================
          UAE EXPAT ACCOUNTS
      ===================================================== */}

      <ArticleSection
        id="open-account"
        eyebrow="Trading as a UAE resident"
        title="How to open a forex trading account in Dubai as an expat"
      >

        <Paragraph>
          The UAE's international workforce makes residency-related
          account requirements especially relevant. A British,
          European, Asian or other expatriate living in Dubai
          may face different account eligibility requirements
          from a customer residing in their home country.
        </Paragraph>

        <Paragraph>
          Account approval depends on the broker's permitted
          markets, nationality restrictions, residency status,
          identity checks and applicable tax reporting requirements.
        </Paragraph>

        <Table
          title="Documents commonly requested from UAE residents"
          headers={["Document", "Purpose"]}
          rows={[
            [
              "Emirates ID",
              "Local identity and residency verification where accepted",
            ],
            [
              "Passport",
              "Identity and nationality verification",
            ],
            [
              "Residence visa or permit",
              "Confirmation of UAE residency where required",
            ],
            [
              "Proof of address",
              "Residential address verification",
            ],
            [
              "Tax residency declaration",
              "Relevant tax reporting and compliance requirements",
            ],
            [
              "Source-of-funds documentation",
              "Additional financial compliance checks where applicable",
            ],
          ]}
          caption="Document requirements and account eligibility vary between financial institutions and jurisdictions."
        />

        <SubHeading>
          Account opening and regulatory checks
        </SubHeading>

        <ArticleList
          items={[
            "Confirm that the institution accepts your nationality and country of residence.",
            "Identify the legal entity responsible for the trading account.",
            "Review its financial services permissions and client classification.",
            "Complete applicable identity and residency verification.",
            "Check account currency, fees and available funding methods.",
            "Read the client agreement, execution policy and risk disclosures.",
          ]}
        />

        <Paragraph>
          UK or European citizenship does not automatically
          mean that a resident of the UAE will receive FCA
          or EU-regulated account protections.
        </Paragraph>

        <Paragraph>
          Likewise, a change of residence may affect an existing
          trading account. Brokers can apply notification requirements,
          change account eligibility or require a different regulated
          entity when a customer relocates.
        </Paragraph>

        <Paragraph>
          Our complete guide to{" "}
          <InternalLink href="/en/articles/open-forex-account-uae">
            opening a forex trading account in the UAE
          </InternalLink>
          {" "}provides further information about registration
          requirements for citizens and expatriates.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          AED FUNDING AND WITHDRAWALS
      ===================================================== */}

      <ArticleSection
        id="payments"
        eyebrow="Local payment options"
        title="Forex brokers with AED deposits and withdrawals"
      >

        <Paragraph>
          UAE residents commonly hold bank accounts in dirhams
          while many international brokerage accounts use US
          dollars as their base currency.
        </Paragraph>

        <Paragraph>
          For this reason, an important part of comparing forex
          brokers in Dubai is understanding not only the available
          payment methods, but also where currency conversion takes
          place and how much it costs.
        </Paragraph>

        <Table
          title="Forex funding methods to check in the UAE"
          headers={["Payment method", "Important considerations"]}
          rows={[
            [
              "Local AED bank transfer",
              "Availability of local banking details and permitted beneficiaries",
            ],
            [
              "International bank wire",
              "Correspondent bank charges, exchange rates and processing time",
            ],
            [
              "Visa and Mastercard",
              "Card issuer approval, payment limits and refund arrangements",
            ],
            [
              "Digital wallets",
              "Regional availability and withdrawal restrictions",
            ],
            [
              "Apple Pay and digital payments",
              "Compatibility with the provider, gateway and linked bank card",
            ],
          ]}
          caption="Availability is specific to the broker, contracting entity, payment provider and customer's bank."
        />

        <SubHeading>
          AED base currency vs AED deposit support
        </SubHeading>

        <Paragraph>
          An AED account and an AED deposit option are not
          necessarily the same thing.
        </Paragraph>

        <Table
          headers={["Account or payment arrangement", "How it works"]}
          rows={[
            [
              "AED-denominated trading account",
              "Account balances and reporting use AED as the base currency",
            ],
            [
              "AED deposit into a USD account",
              "The deposited funds are converted to USD before or during processing",
            ],
            [
              "USD trading account",
              "Account balances and trading results are recorded in US dollars",
            ],
            [
              "Withdrawal to an AED bank account",
              "Currency conversion may occur before the funds are received",
            ],
          ]}
        />

        <Paragraph>
          The UAE dirham is linked to the US dollar, with a
          reference exchange rate of approximately AED 3.6725
          per USD.
        </Paragraph>

        <Table
          title="USD to AED reference conversions"
          headers={["US dollars", "Approximate AED equivalent"]}
          rows={[
            ["$100", "AED 367.25"],
            ["$250", "AED 918.13"],
            ["$500", "AED 1,836.25"],
            ["$1,000", "AED 3,672.50"],
          ]}
          caption="Illustrative conversions at the reference rate, excluding bank, broker and payment provider charges."
        />

        <SubHeading>
          Funding from UAE bank accounts
        </SubHeading>

        <Paragraph>
          Residents may use bank accounts with institutions
          such as Emirates NBD, First Abu Dhabi Bank, ADCB or
          Mashreq, subject to the relevant payment policies.
        </Paragraph>

        <Paragraph>
          A domestic bank account does not guarantee that the
          broker supports local collection or that every transfer
          will be accepted. International payments may be routed
          through intermediary banks, while some transfers may
          require additional compliance verification.
        </Paragraph>

        <Note title="Check withdrawal arrangements before funding">
          Confirm the authorized beneficiary, payment ownership
          requirements, withdrawal currencies and any restrictions
          applying to your account. Do not transfer trading funds
          to an unverifiable personal bank account.
        </Note>

      </ArticleSection>

      {/* =====================================================
          MINIMUM DEPOSITS
      ===================================================== */}

      {deposits.length > 0 && (
        <ArticleSection
          id="minimum-deposit"
          title="Minimum deposits for forex brokers in UAE"
        >

          <Paragraph>
            Minimum deposit requirements can differ substantially
            between brokers, trading accounts and legal entities.
            The following comparison converts the recorded
            minimum deposits into approximate UAE dirham values.
          </Paragraph>

          <Table
            headers={[
              "Forex broker",
              "Recorded minimum deposit",
              "AED equivalent",
            ]}
            rows={deposits}
            caption="Conversions use the reference rate of 1 USD = 3.6725 AED. The AED equivalent does not establish direct AED funding support or identical conditions for all account types."
          />

          <Paragraph>
            A low minimum deposit may reduce the initial
            funding requirement, but it does not establish
            whether the account has sufficient capital to
            withstand market volatility, financing charges
            or leveraged losses.
          </Paragraph>

        </ArticleSection>
      )}

      {/* =====================================================
          TRADING FEES
      ===================================================== */}

      <ArticleSection
        id="trading-costs"
        title="Forex spreads, commissions and trading fees in the UAE"
      >

        <Paragraph>
          Comparing advertised minimum spreads alone can give
          an incomplete picture of actual trading costs. Some
          accounts combine tighter spreads with a separate
          transaction commission, while others incorporate
          more of the cost into the spread.
        </Paragraph>

        <Paragraph>
          UAE residents should also account for overnight
          financing, currency conversion and any payment fees
          charged when transferring funds between AED bank
          accounts and foreign-currency trading accounts.
        </Paragraph>

        <Table
          title="Common forex and CFD trading costs"
          headers={["Cost", "Description"]}
          rows={[
            [
              "Spread",
              "Difference between the quoted bid and ask prices",
            ],
            [
              "Trading commission",
              "Separate charge that may depend on transaction size",
            ],
            [
              "Overnight financing",
              "Funding adjustments for holding eligible positions overnight",
            ],
            [
              "Currency conversion",
              "Charges or exchange rate differences when converting funds",
            ],
            [
              "Deposit and withdrawal charges",
              "Potential fees applied by brokers, banks or payment providers",
            ],
            [
              "Inactivity fees",
              "Charges that may apply under account-specific terms",
            ],
          ]}
        />

        <SubHeading>
          Standard account vs raw spread account
        </SubHeading>

        <Paragraph>
          A tighter headline spread does not always result in
          a lower total transaction cost. Both spread and
          round-trip commission should be considered when
          examining comparable account conditions.
        </Paragraph>

        <Table
          title="Illustrative EUR/USD trading cost comparison"
          headers={["Cost component", "Standard account", "Raw spread account"]}
          rows={[
            ["Hypothetical spread", "1.0 pip", "0.2 pips"],
            ["Spread cost per standard lot", "$10", "$2"],
            ["Round-trip commission", "$0", "$7"],
            ["Estimated transaction cost", "$10", "$9"],
            ["Approximate AED equivalent", "AED 36.73", "AED 33.05"],
          ]}
          caption="Hypothetical educational example using one standard lot of EUR/USD and a USD account with a pip value of USD 10. It does not represent a particular broker's current fees and excludes slippage, financing and currency conversion charges."
        />

        <Paragraph>
          See our{" "}
          <InternalLink href="/en/articles/standard-vs-raw-spread">
            Standard vs Raw Spread account comparison
          </InternalLink>
          {" "}for a detailed explanation of these pricing models.
        </Paragraph>

        <Paragraph>
          The{" "}
          <InternalLink href="/en/compare-accounts">
            Broker Alarab trading account comparison
          </InternalLink>
          {" "}allows traders to examine published account
          characteristics alongside individual broker reviews.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          FOREX TRADING PLATFORMS
      ===================================================== */}

      <ArticleSection
        id="platforms"
        title="Best forex trading platforms available in Dubai"
      >

        <Paragraph>
          International brokerage groups serving UAE residents
          may offer MetaTrader platforms, cTrader, TradingView
          integrations and proprietary web or mobile trading apps.
        </Paragraph>

        <Paragraph>
          Platform availability depends on the broker's legal
          entity, account category and supported instruments.
          A platform advertised globally may not be available
          under every account offered to UAE residents.
        </Paragraph>

        <Table
          title="Popular forex trading platforms"
          headers={["Platform", "Key features to compare"]}
          rows={[
            [
              "MetaTrader 4 (MT4)",
              "Forex charting, technical indicators, order tools and Expert Advisors",
            ],
            [
              "MetaTrader 5 (MT5)",
              "Multi-asset functionality, additional analytical tools and order capabilities",
            ],
            [
              "cTrader",
              "Advanced charting, order management and market-depth features where supported",
            ],
            [
              "TradingView",
              "Charting and technical analysis with supported broker integrations",
            ],
            [
              "Proprietary trading apps",
              "Broker-specific account management, trading tools and reporting",
            ],
          ]}
        />

        <Paragraph>
          For Dubai-based traders, other practical considerations
          include English-language customer support, platform
          stability, downloadable account statements and the
          availability of technical assistance during international
          market sessions.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <InternalLink href="/en/articles/mt5-vs-ctrader">
            MT5 vs cTrader comparison
          </InternalLink>
          {" "}covers the differences between two widely used
          multi-asset trading platforms.
        </Paragraph>

        <Note title="Trading software is not the same as broker regulation">
          The platform provides the trading interface, while
          the brokerage entity provides the account and applicable
          execution arrangements. Using a well-known platform
          does not establish that a broker is authorized.
        </Note>

      </ArticleSection>

      {/* =====================================================
          ISLAMIC FOREX ACCOUNTS
      ===================================================== */}

      <ArticleSection
        id="islamic-accounts"
        title="Islamic forex brokers and swap-free accounts in UAE"
      >

        <Paragraph>
          Islamic or swap-free trading accounts are a relevant
          consideration for many UAE residents. These accounts
          may remove conventional overnight swap charges on
          eligible instruments, subject to the broker's terms.
        </Paragraph>

        <Paragraph>
          Eligibility can differ between Emirati citizens,
          expatriate residents and different regulated entities.
          A swap-free account offered on a brokerage group's
          international website may not be available under
          its local UAE entity.
        </Paragraph>

        <ArticleList
          items={[
            "Check whether swap-free accounts are available to UAE residents.",
            "Confirm the eligible instruments and account types.",
            "Review any limits on how long positions can remain open.",
            "Examine alternative administration or holding fees.",
            "Compare spreads and commissions with regular account conditions.",
            "Check when and why swap-free status can be changed.",
          ]}
        />

        <Paragraph>
          Read our explanation of{" "}
          <InternalLink href="/en/articles/forex-swap-fees-calculation">
            forex swap fees and overnight financing
          </InternalLink>
          {" "}to understand the costs that may apply to positions
          held beyond the applicable trading day.
        </Paragraph>

        <Note title="Swap-free does not mean fee-free">
          Spreads, commissions, currency conversion costs and
          administrative charges may still apply. A swap-free
          label is not, by itself, an independent certification
          of religious compliance.
        </Note>

      </ArticleSection>

      {/* =====================================================
          FOREX, GOLD AND INTERNATIONAL MARKETS
      ===================================================== */}

      <ArticleSection
        id="financial-markets"
        title="What markets can traders in the UAE access?"
      >

        <Paragraph>
          Dubai's international financial and commodities
          markets make currencies, precious metals, international
          equities and energy-related products particularly
          relevant to residents researching trading services.
        </Paragraph>

        <Paragraph>
          The products available through a particular broker
          depend on its authorization, account terms and supported
          markets. Direct investments and leveraged derivatives
          should be assessed separately.
        </Paragraph>

        <Table
          title="Financial markets available through different providers"
          headers={["Market", "Examples", "Product considerations"]}
          rows={[
            [
              "Forex",
              "EUR/USD, GBP/USD, USD/JPY",
              "Currency exposure, spreads and leverage",
            ],
            [
              "Precious metals",
              "Gold and silver",
              "Physical ownership or derivative exposure",
            ],
            [
              "Energy",
              "Brent crude and WTI",
              "Contract specifications, pricing and rollover",
            ],
            [
              "US stock indices",
              "US30, US100 and US500",
              "Index-linked derivatives and trading sessions",
            ],
            [
              "International stocks",
              "US and European listed shares",
              "Direct share ownership or stock CFDs",
            ],
            [
              "UAE securities",
              "DFM and ADX-listed instruments",
              "Exchange access and local settlement arrangements",
            ],
          ]}
        />

        <SubHeading>
          Gold trading brokers in Dubai
        </SubHeading>

        <Paragraph>
          Dubai is internationally associated with the physical
          gold market. However, buying bullion and trading
          XAU/USD through a CFD provider are fundamentally
          different financial arrangements.
        </Paragraph>

        <Paragraph>
          Gold CFDs normally provide price exposure without
          transferring ownership of the underlying metal.
          Their costs, margin requirements and financing terms
          differ from those associated with physical gold.
        </Paragraph>

        <Paragraph>
          Our guide to{" "}
          <InternalLink href="/en/articles/gold-trading-vs-physical-gold">
            gold trading vs physical gold
          </InternalLink>
          {" "}explains the differences in ownership, exposure,
          costs and risk.
        </Paragraph>

        <SubHeading>
          Trading international indices from the UAE
        </SubHeading>

        <Paragraph>
          US equity indices are available through various
          financial products. An index CFD may follow the
          underlying index or a related reference market,
          without giving the customer ownership of the
          companies included in the index.
        </Paragraph>

        <Paragraph>
          Product-specific schedules, contract specifications
          and margin requirements should be checked with the
          actual provider.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          UAE STOCK BROKERS VS CFDs
      ===================================================== */}

      <ArticleSection
        id="uae-stock-markets"
        eyebrow="Local securities markets"
        title="UAE stock brokers vs forex and CFD brokers"
      >

        <Paragraph>
          A search for the best trading platforms in the UAE
          can refer to two very different services: access to
          listed securities through a securities broker, or
          leveraged trading through a forex and CFD provider.
        </Paragraph>

        <Paragraph>
          Buying shares listed on a UAE exchange generally
          requires an institution with the appropriate market
          access and permissions. A forex broker does not
          necessarily provide direct access to those exchanges.
        </Paragraph>

        <Table
          title="Major securities exchanges in the UAE"
          headers={["Exchange", "Market focus"]}
          rows={[
            [
              "Dubai Financial Market (DFM)",
              "Listed securities across several sectors of the UAE economy",
            ],
            [
              "Abu Dhabi Securities Exchange (ADX)",
              "Abu Dhabi-listed equities and other eligible securities",
            ],
            [
              "Nasdaq Dubai",
              "International financial exchange within the DIFC",
            ],
          ]}
        />

        <Paragraph>
          Investors accessing local exchanges may need an investor
          number and an account with a relevant trading member.
          Requirements vary according to the exchange, provider
          and product.
        </Paragraph>

        <Table
          title="Direct stock ownership vs stock CFD trading"
          headers={["Feature", "Direct shares", "Stock CFDs"]}
          rows={[
            [
              "Ownership",
              "Ownership rights subject to custody arrangements",
              "No direct ownership of the underlying shares",
            ],
            [
              "Leverage",
              "Cash investment or permitted margin arrangements",
              "Product and entity-specific leverage",
            ],
            [
              "Dividends",
              "Shareholder entitlement subject to ownership terms",
              "Potential cash adjustments under contract terms",
            ],
            [
              "Trading costs",
              "Brokerage, exchange and potential custody fees",
              "Spreads, commissions and possible financing charges",
            ],
            [
              "Provider",
              "Broker with access to the relevant securities market",
              "Authorized derivative or CFD provider",
            ],
          ]}
        />

        <Paragraph>
          Our{" "}
          <InternalLink href="/en/articles/stocks-vs-cfds">
            real stocks vs CFDs guide
          </InternalLink>
          {" "}provides a more detailed comparison of asset
          ownership, leverage, dividend treatment and product risk.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          FOREX MARKET HOURS IN DUBAI
      ===================================================== */}

      <ArticleSection
        id="trading-hours"
        title="Forex trading hours in Dubai and UAE time"
      >

        <Paragraph>
          The United Arab Emirates uses Gulf Standard Time
          (GST), UTC+4, throughout the year and does not
          observe daylight saving time.
        </Paragraph>

        <Paragraph>
          London and New York, however, change their clocks
          seasonally. As a result, the local UAE opening times
          of major international markets shift during the year.
        </Paragraph>

        <Table
          title="Forex and stock market sessions in UAE time"
          headers={[
            "Trading session",
            "Market summer hours",
            "Market winter hours",
          ]}
          rows={[
            [
              "Tokyo forex session",
              "04:00 – 13:00",
              "04:00 – 13:00",
            ],
            [
              "London forex session",
              "11:00 – 20:00",
              "12:00 – 21:00",
            ],
            [
              "New York forex session",
              "16:00 – 01:00",
              "17:00 – 02:00",
            ],
            [
              "NYSE regular equity session",
              "17:30 – 00:00",
              "18:30 – 01:00",
            ],
          ]}
          caption="Forex sessions are approximate reference periods rather than centralized exchange opening hours. Actual instrument schedules vary. European and US daylight saving dates do not always coincide."
        />

        <SubHeading>
          London–New York overlap in Dubai time
        </SubHeading>

        <Paragraph>
          The overlap between London and New York occurs
          during the afternoon and evening in the UAE.
          This period can involve significant activity in
          major currency pairs, alongside economic releases
          and international market movements.
        </Paragraph>

        <Paragraph>
          Increased activity does not necessarily mean lower
          risk. Spreads, execution prices and volatility can
          change rapidly around major announcements.
        </Paragraph>

        <SubHeading>
          When does the US stock market open in Dubai?
        </SubHeading>

        <Paragraph>
          The regular New York equity session opens at
          5:30 PM in the UAE during US daylight saving time
          and 6:30 PM during US standard time.
        </Paragraph>

        <Paragraph>
          Forex and index CFD trading hours may differ from
          the regular US exchange session. Use our{" "}
          <InternalLink href="/en/tools/market-hours">
            live global market hours tool
          </InternalLink>
          {" "}to view reference opening and closing times
          in your local time zone.
        </Paragraph>

        <Paragraph>
          Additional information about the global trading week
          is available in our{" "}
          <InternalLink href="/en/articles/forex-market-hours">
            forex market opening hours guide
          </InternalLink>
          .
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          FOREX TRADING TAX IN UAE
      ===================================================== */}

      <ArticleSection
        id="taxation"
        eyebrow="UAE tax considerations"
        title="Is forex trading tax-free in Dubai and the UAE?"
      >

        <Paragraph>
          Tax treatment is a particularly important consideration
          for expatriates researching forex brokers in Dubai.
          The UAE's tax framework distinguishes qualifying
          personal investment income from income generated
          through business activities.
        </Paragraph>

        <Paragraph>
          According to the Federal Tax Authority, qualifying
          personal investment income is not considered business
          income for the purposes of the corporate tax treatment
          of natural persons.
        </Paragraph>

        <Paragraph>
          A natural person conducting a business or business
          activity in the UAE may become subject to corporate
          tax when turnover from qualifying business activities
          exceeds AED 1 million during the calendar year,
          subject to the applicable rules.
        </Paragraph>

        <Table
          title="Tax considerations for UAE-based investors"
          headers={["Situation", "Relevant consideration"]}
          rows={[
            [
              "Personal investment activity",
              "May fall outside corporate tax on natural persons when the statutory conditions are satisfied",
            ],
            [
              "Commercial trading activity",
              "May be subject to business-related tax obligations",
            ],
            [
              "Trading through a company",
              "Corporate tax treatment depends on the company's status, activities and applicable rules",
            ],
            [
              "Foreign tax residency",
              "Tax reporting or payment obligations may continue in another jurisdiction",
            ],
            [
              "Foreign securities income",
              "Source-country withholding or other foreign tax rules may apply",
            ],
          ]}
        />

        <SubHeading>
          Tax considerations for expats in Dubai
        </SubHeading>

        <Paragraph>
          Moving to Dubai does not automatically terminate tax
          residency or tax obligations in another country.
          Individual circumstances can depend on nationality,
          residency tests, income sources, international tax
          agreements and investment structures.
        </Paragraph>

        <Paragraph>
          Trading income generated through a personal account
          should not automatically be treated in the same way
          as income generated through a commercial or professional
          investment business.
        </Paragraph>

        <Note title="Individual tax treatment can differ">
          This guide provides general information rather than
          personalized tax advice. Consult the Federal Tax
          Authority or a qualified tax professional familiar with
          your relevant jurisdictions.
        </Note>

      </ArticleSection>

      {/* =====================================================
          CLIENT PROTECTION AND BROKER COMPLAINTS
      ===================================================== */}

      <ArticleSection
        id="risk-protection"
        title="Are forex brokers in the UAE safe? Investor protection and complaints"
      >

        <Paragraph>
          Regulatory authorization provides a framework of
          supervision and financial conduct requirements.
          It does not eliminate market losses, guarantee
          successful withdrawals or establish compensation
          rights in every situation.
        </Paragraph>

        <Paragraph>
          The protections relevant to a UAE resident depend on
          the actual contracting company, the financial service,
          the client classification and the applicable regulatory
          framework.
        </Paragraph>

        <Table
          title="Client protections to verify"
          headers={["Protection", "What to examine"]}
          rows={[
            [
              "Client-money segregation",
              "Applicable requirements and the broker's custody arrangements",
            ],
            [
              "Negative balance protection",
              "Whether the protection applies to the specific account and client",
            ],
            [
              "Margin and leverage rules",
              "Product-specific limits and forced liquidation requirements",
            ],
            [
              "Complaints procedure",
              "The broker's formal process and relevant dispute channels",
            ],
            [
              "Compensation arrangements",
              "Whether a scheme applies, its eligibility criteria and limitations",
            ],
            [
              "Execution policy",
              "Order execution terms, slippage and pricing arrangements",
            ],
          ]}
        />

        <SubHeading>
          How to complain about a forex broker in the UAE
        </SubHeading>

        <Paragraph>
          Start by identifying the company named in your account
          agreement. Gather your account statements, payment
          records, transaction details and correspondence
          explaining the dispute.
        </Paragraph>

        <Table
          headers={["Contracting entity", "Relevant complaints channel"]}
          rows={[
            [
              "UAE federal regulated entity",
              "CMA procedures within its regulatory remit",
            ],
            [
              "DIFC authorized firm",
              "DFSA complaints procedures where applicable",
            ],
            [
              "ADGM regulated firm",
              "FSRA complaints procedures where applicable",
            ],
            [
              "Overseas brokerage entity",
              "The relevant overseas regulator and dispute channels",
            ],
          ]}
          caption="The scope of complaints handling, dispute resolution and potential compensation varies between authorities and financial services."
        />

        <Paragraph>
          Our guide to{" "}
          <InternalLink href="/en/articles/how-to-file-forex-broker-complaint">
            filing a complaint against a forex broker
          </InternalLink>
          {" "}explains how to document an issue and identify
          the appropriate regulatory channel.
        </Paragraph>

        <SubHeading>
          Warning signs of forex trading scams in Dubai
        </SubHeading>

        <ArticleList
          items={[
            "Guaranteed returns or promises of risk-free trading profits.",
            "Claims that a Dubai office automatically proves financial authorization.",
            "License numbers belonging to a different legal entity.",
            "Requests to transfer trading funds to personal bank accounts.",
            "Unexpected fees demanded to release account balances or profits.",
            "Pressure to install remote-access software or disclose security credentials.",
            "Financial websites impersonating authorized institutions or regulators.",
          ]}
        />

        <Paragraph>
          Additional warning signs are explained in our guide to{" "}
          <InternalLink href="/en/articles/how-to-detect-scam-brokers">
            identifying fraudulent forex brokers
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          Understanding leverage and trading exposure
        </SubHeading>

        <Paragraph>
          Leveraged forex and CFD accounts allow exposure
          to positions worth more than the capital committed
          as margin. The size of that exposure relative to
          account equity can significantly influence the
          potential impact of adverse price movements.
        </Paragraph>

        <Paragraph>
          The following calculators can help explain the
          relationship between position size, leverage, required
          margin and theoretical risk.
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
                title: "Margin Calculator",
                href: "/en/tools/margin-calculator",
                icon: "calculator",
              },
              {
                title: "Lot Size Calculator",
                href: "/en/tools/lot-size-calculator",
                icon: "layers",
              },
              {
                title: "Leverage Calculator",
                href: "/en/tools/leverage-calculator",
                icon: "scale",
              },
              {
                title: "Risk Calculator",
                href: "/en/tools/risk-calculator",
                icon: "shield",
              },
            ]}
          />
        </div>

        <Paragraph>
          Financial calculators provide theoretical estimates.
          They cannot guarantee execution prices, prevent
          market losses or replace an understanding of the
          relevant account conditions.
        </Paragraph>

        <Paragraph>
          Learn more in our guide to the{" "}
          <InternalLink href="/en/articles/high-leverage-trading-risks">
            risks of high leverage in forex trading
          </InternalLink>
          {" "}and explore the Broker Alarab{" "}
          <InternalLink href="/en/learn-trading">
            trading education section
          </InternalLink>
          .
        </Paragraph>

      </ArticleSection>

    </CountryLayout>
  );
}