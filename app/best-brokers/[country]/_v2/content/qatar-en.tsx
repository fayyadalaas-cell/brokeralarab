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
   QATAR — ENGLISH COUNTRY PAGE V2
========================================================= */

export const QATAR_EN_TITLE =
  "Best Forex Brokers in Qatar 2027";

export const QATAR_EN_DESCRIPTION =
  "Compare the best forex brokers in Qatar for 2027. Explore broker regulation, trading platforms, Islamic accounts, spreads and QAR deposit and withdrawal options.";

export const QATAR_EN_UPDATED = "2026-12-27";

const USD_QAR_RATE = 3.64;

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const CONTENTS = [
  { id: "top-brokers", label: "Best forex brokers in Qatar" },
  { id: "compare-accounts", label: "Compare trading accounts" },
  { id: "choosing-broker", label: "How to choose a broker" },
  { id: "regulation", label: "Forex trading regulation in Qatar" },
  { id: "qfc-authorization", label: "QFC and QFCRA authorization" },
  { id: "qatar-stock-exchange", label: "Qatar Stock Exchange brokers" },
  { id: "trading-for-expats", label: "Forex trading for expatriates" },
  { id: "payments", label: "Deposits and withdrawals in Qatar" },
  { id: "qar-accounts", label: "QAR accounts and minimum deposits" },
  { id: "trading-costs", label: "Spreads and trading costs" },
  { id: "platforms", label: "Best trading platforms" },
  { id: "islamic-accounts", label: "Islamic trading accounts" },
  { id: "financial-markets", label: "Markets available to Qatar residents" },
  { id: "trading-hours", label: "Trading hours in Qatar" },
  { id: "taxation", label: "Trading and investment taxation" },
  { id: "investor-protection", label: "Investor protection and complaints" },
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

const formatAmount = (value: number) =>
  new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 2,
  }).format(value);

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
    name: "Qatar Financial Markets Authority (QFMA) — Licensed Financial Services Companies",
    url: "https://www.qfma.org.qa/English/LicensedCompanies/FinancialServicesCompanies/Pages/default.aspx",
    description:
      "Official information about licensed securities firms and their permitted financial activities.",
  },
  {
    name: "Qatar Financial Centre Regulatory Authority (QFCRA) — Authorised Firms",
    url: "https://www.qfcra.com/public_registers/search-authorised-firms/",
    description:
      "Search the official register of authorised financial institutions operating within the Qatar Financial Centre.",
  },
  {
    name: "Qatar Central Bank (QCB) — Monetary Policy Tools",
    url: "https://www.qcb.gov.qa/en/Pages/MonetaryPolicyTools.aspx",
    description:
      "Official information about Qatar's exchange rate policy and the Qatari riyal's fixed parity against the US dollar.",
  },
  {
    name: "Qatar Central Bank — Retail Payment Systems",
    url: "https://www.qcb.gov.qa/en/Pages/Retail-payment-systems.aspx",
    description:
      "Information about Qatar's domestic payment infrastructure, including Fawran, Himyan and QPay.",
  },
  {
    name: "Qatar Stock Exchange — How to Open an Account",
    url: "https://www.qe.com.qa/how-to-open-an-account",
    description:
      "Official requirements for investor registration, National Investor Numbers and brokerage accounts.",
  },
  {
    name: "Qatar Stock Exchange — Market Overview",
    url: "https://qe.com.qa/web/guest/general-overview",
    description:
      "Local securities market structure, trading sessions and market information.",
  },
  {
    name: "General Tax Authority (GTA) — Tax Information",
    url: "https://gta.gov.qa/en/taxes-info",
    description:
      "Official guidance on income taxation, capital gains and applicable exemptions in Qatar.",
  },
  {
    name: "QFCRA — Customer Dispute Resolution Scheme",
    url: "https://www.qfcra.com/customer-dispute-resolution-scheme/",
    description:
      "Eligibility, procedures and compensation limits for resolving disputes with authorised financial firms.",
  },
  {
    name: "QFMA — Investor Complaints and Reports",
    url: "https://www.qfma.org.qa/English/InvestorProtection/ComplaintOrReport/Pages/default.aspx",
    description:
      "Official channels for submitting complaints and reporting suspected violations within the QFMA's jurisdiction.",
  },
  {
    name: "Qatar Central Bank — Customer Protection Department",
    url: "https://www.qcb.gov.qa/en/pages/customer-protection-department.aspx",
    description:
      "Consumer protection and complaints relating to financial institutions within the central bank's remit.",
  },
  {
    name: "New York Stock Exchange — Hours and Calendars",
    url: "https://www.nyse.com/trade/hours-calendars",
    description:
      "Official US equity market trading sessions, holidays and early closing schedules.",
  },
];

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQS = [
  {
    question: "What are the best forex brokers in Qatar in 2027?",
    answer:
      "The most suitable broker depends on your country of residence, the contracting entity, applicable authorization, preferred trading platform, account costs and funding requirements. Use the broker comparison above to evaluate available providers before independently confirming their regulatory status and account conditions.",
  },
  {
    question: "Is forex trading legal in Qatar?",
    answer:
      "The applicable legal requirements depend on the financial activity and the institution providing it. Currency exchange through authorised financial institutions differs from leveraged retail forex and CFD trading. An international broker accepting Qatar residents does not automatically hold permission to provide or promote financial services in Qatar.",
  },
  {
    question: "Are international forex brokers regulated in Qatar?",
    answer:
      "Not necessarily. A brokerage group may hold licenses in overseas jurisdictions without holding local Qatari authorization. Investors should verify the exact contracting entity and its permitted activities through the appropriate official register.",
  },
  {
    question: "What is the difference between the QFMA and the QFCRA?",
    answer:
      "The Qatar Financial Markets Authority oversees securities market activities within its jurisdiction, while the Qatar Financial Centre Regulatory Authority regulates financial services conducted in or from the Qatar Financial Centre within its remit. Their responsibilities and authorizations are not interchangeable.",
  },
  {
    question: "Does a Qatar Financial Centre registration prove that a broker is regulated?",
    answer:
      "No. Registration or a commercial license within the Qatar Financial Centre is not sufficient evidence of authorization to conduct regulated financial services. Check the firm's current QFCRA authorization and the activities it is permitted to undertake.",
  },
  {
    question: "Can expatriates trade forex while living in Qatar?",
    answer:
      "Eligibility depends on the provider's legal permissions, nationality restrictions, residence requirements, product availability and verification procedures. A Qatar ID, passport, proof of address and tax residency information may be requested.",
  },
  {
    question: "Can I open a trading account using my Qatar ID?",
    answer:
      "A Qatar ID may be accepted as part of a broker's identity verification process. Additional documentation may include a passport, proof of residence, tax residency information and evidence of the source of funds. Requirements vary by institution.",
  },
  {
    question: "Can I deposit Qatari riyals into a forex trading account?",
    answer:
      "Some providers may accept payments originating in QAR, while maintaining trading accounts in USD or another currency. Confirm the supported deposit currency, account base currency, conversion rate and withdrawal currency before sending funds.",
  },
  {
    question: "Can I use Fawran or Himyan to fund a forex account?",
    answer:
      "Fawran and Himyan are part of Qatar's domestic payment infrastructure. Their availability in Qatar does not mean that an international forex broker accepts them. Compatibility depends on the payment system, merchant, issuing bank and broker's applicable funding arrangements.",
  },
  {
    question: "Are Islamic forex accounts available to Qatar residents?",
    answer:
      "Some international brokers provide swap-free account arrangements, subject to eligibility and the contracting entity. Review instrument coverage, holding limits, administrative charges and other contractual conditions rather than relying on the Islamic account label alone.",
  },
  {
    question: "Can expatriates invest in the Qatar Stock Exchange?",
    answer:
      "Qatar Stock Exchange provides a framework for eligible foreign investors, including non-Qatari residents and non-residents. Investors generally need a National Investor Number and an account with an authorised brokerage firm. Ownership limits and product-specific rules may apply.",
  },
  {
    question: "What is the difference between a Qatar stockbroker and a forex broker?",
    answer:
      "A Qatar Stock Exchange broker provides access to local listed securities under the applicable market rules. An international forex or CFD broker may offer exposure to currency pairs, commodities, indices and share prices through derivatives. CFDs generally do not confer ownership of the underlying shares.",
  },
  {
    question: "When does the forex market open in Qatar?",
    answer:
      "The international retail forex trading week commonly starts at midnight in Qatar on Monday during US daylight saving time, or at 1:00 am during US standard time. Individual broker opening hours, holidays and maintenance breaks may differ.",
  },
  {
    question: "When does the New York Stock Exchange open in Qatar time?",
    answer:
      "The regular NYSE equity session opens at 4:30 pm Qatar time during US daylight saving time and 5:30 pm during US standard time. Qatar remains on UTC+3 throughout the year.",
  },
  {
    question: "Are forex trading profits tax-free in Qatar?",
    answer:
      "Qatar provides capital gains exemptions for certain qualifying securities transactions and investors. However, these rules should not automatically be applied to leveraged forex, CFDs or professional trading activities. Expatriates may also have tax obligations in other jurisdictions.",
  },
  {
    question: "Is my money protected if a forex broker fails in Qatar?",
    answer:
      "Protection depends on the actual contracting entity, jurisdiction, client classification and applicable regulations. The QFCRA Customer Dispute Resolution Scheme may provide a route for eligible disputes against authorised firms, but it is not a general guarantee of trading capital or automatic compensation for broker insolvency.",
  },
];

/* =========================================================
   QATAR ENGLISH PAGE
========================================================= */

export default async function QatarEnglishPage() {
  const data = await getCountryV2Data("qatar");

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
      `QAR ${formatAmount(
        broker.min_deposit! * USD_QAR_RATE
      )}`,
    ]);

  const contents = CONTENTS.filter(({ id }) => {
    if (id === "top-brokers") {
      return rankings.length > 0;
    }

    if (id === "compare-accounts") {
      return rankings.slice(0, 5).some(({ broker }) =>
        accounts.some(
          (account) => account.broker_id === broker.id
        )
      );
    }

    return true;
  });

  const pageUrl =
    "https://brokeralarab.com/en/best-brokers/qatar";

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl + "#webpage",
        url: pageUrl,
        name: QATAR_EN_TITLE,
        description: QATAR_EN_DESCRIPTION,
        inLanguage: "en-QA",
        dateModified: QATAR_EN_UPDATED,
        spatialCoverage: {
          "@type": "Country",
          name: "Qatar",
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: "https://brokeralarab.com/countries/qatar.webp",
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
            name: "Qatar",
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
        title: QATAR_EN_TITLE,
        description:
          "Compare forex and CFD brokers for traders living in Qatar. Explore regulatory authorization, trading platforms, Islamic accounts, spreads, QAR funding options and investor protection, with practical guidance for Qatari nationals and expatriate residents.",
        mobileDescription:
          "Compare Qatar forex brokers, regulations, trading platforms, Islamic accounts and QAR funding options.",
        heroImage: "/countries/qatar.webp",
        heroImageAlt:
          "Doha Qatar skyline and international financial trading markets",
        author: "Broker Alarab Editorial Team",
        updatedAt: QATAR_EN_UPDATED,
      }}
      contents={contents}
      faqs={FAQS}
      sources={SOURCES}
      riskWarning="Forex and CFDs are complex, leveraged financial products that carry a substantial risk of loss. You may lose your entire trading capital and, depending on the applicable protections, potentially more. Availability to Qatar residents does not establish local regulatory authorization. Verify the provider's legal entity, permissions and product conditions before investing."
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
            "forex-trading-qatar",
            "forex-market-hours",
            "how-to-verify-forex-broker-license",
            "stocks-vs-cfds",
          ]}
        />
      }
    >
      {/* =====================================================
          CHOOSING A BROKER
      ===================================================== */}

      <ArticleSection
        id="choosing-broker"
        eyebrow="Qatar broker comparison"
        title="How to choose the best forex broker in Qatar"
      >
        <Paragraph>
          Choosing a trading platform in Qatar starts with
          identifying the type of financial service you actually
          need. A Doha resident investing in local listed
          companies, an expatriate building an international
          equity portfolio and a forex trader using leveraged
          currency contracts may require completely different
          financial institutions.
        </Paragraph>

        <Paragraph>
          A low advertised spread or a well-known trading platform
          is not enough to establish that a broker is suitable for
          a particular investor. The relevant questions include
          whether the institution is appropriately authorised,
          which legal entity will hold the account and how the
          account can be funded from Qatar.
        </Paragraph>

        <Table
          title="Choosing a brokerage service by investment objective"
          headers={[
            "Investment objective",
            "Service to investigate",
          ]}
          rows={[
            [
              "Investing in Qatari listed companies",
              "An authorised Qatar Stock Exchange brokerage firm",
            ],
            [
              "Owning international stocks or ETFs",
              "A securities broker providing direct asset ownership",
            ],
            [
              "Trading global currency pairs",
              "An appropriately authorised forex provider",
            ],
            [
              "Speculating on gold or stock indices",
              "An appropriately authorised derivatives provider",
            ],
            [
              "Converting currencies or sending money abroad",
              "A regulated bank or authorised exchange business",
            ],
          ]}
        />

        <SubHeading>
          How Broker Alarab compares brokers
        </SubHeading>

        <Paragraph>
          Our broker rankings and trading account comparisons bring
          together published broker information, available account
          features and country-specific ratings. The underlying
          comparison considers factors including regulatory
          information, account conditions, platform availability,
          minimum deposits and trading costs.
        </Paragraph>

        <ArticleList
          items={[
            "Regulatory status and the legal entity responsible for the account.",
            "Published spreads, commissions and overnight financing terms.",
            "Available trading platforms and account configurations.",
            "Minimum deposits and supported payment arrangements.",
            "Account documentation and customer eligibility.",
            "Withdrawal procedures and available customer support.",
          ]}
        />

        <Paragraph>
          Explore our{" "}
          <InternalLink href="/en/brokers">
            independent broker reviews
          </InternalLink>
          ,{" "}
          <InternalLink href="/en/compare">
            broker comparison tool
          </InternalLink>{" "}
          and{" "}
          <InternalLink href="/en/compare-accounts">
            trading account comparisons
          </InternalLink>{" "}
          to examine individual providers in greater detail.
        </Paragraph>

        <Note title="Understanding our Qatar broker rankings">
          Rankings are editorial comparison indicators, not
          regulatory endorsements. Where sponsored placements are
          displayed, they are identified separately. Neither a
          commercial placement nor inclusion in a country ranking
          establishes that a broker holds a Qatar financial
          services license.
        </Note>
      </ArticleSection>

      {/* =====================================================
          REGULATORY FRAMEWORK
      ===================================================== */}

      <ArticleSection
        id="regulation"
        eyebrow="Qatar financial regulation"
        title="Is forex trading legal in Qatar?"
      >
        <Paragraph>
          Qatar has a financial regulatory framework covering
          banking, securities markets and financial services
          conducted within the Qatar Financial Centre. The
          applicable authority depends on the nature of the
          activity, the institution providing the service and the
          legal framework under which it operates.
        </Paragraph>

        <Paragraph>
          Opening an overseas leveraged trading account is
          different from exchanging currency at a Qatari bank or
          purchasing shares through a local stockbroker. Whether
          a particular service can lawfully be offered to Qatar
          residents depends on its regulatory permissions and
          circumstances.
        </Paragraph>

        <Table
          title="Financial regulators in Qatar"
          headers={[
            "Authority",
            "Regulatory responsibilities",
            "What investors should verify",
          ]}
          rows={[
            [
              "QFMA",
              "Securities markets and licensed securities-related financial activities",
              "Licensed company and permitted activities",
            ],
            [
              "QFCRA",
              "Regulated financial services within its Qatar Financial Centre remit",
              "Current authorisation and scope of permissions",
            ],
            [
              "QCB",
              "Banking, payment services and other financial activities within its mandate",
              "Institution and applicable financial permissions",
            ],
          ]}
        />

        <SubHeading>
          International forex brokers accepting Qatar residents
        </SubHeading>

        <Paragraph>
          Some international brokerage groups accept applications
          from clients residing in Qatar. However, the ability to
          select Qatar during registration does not establish
          local authorization.
        </Paragraph>

        <Paragraph>
          Investors should distinguish the country where a broker
          is willing to accept customers from the jurisdiction
          where the customer's account is legally maintained.
          Different subsidiaries of the same brokerage group may
          operate under different rules.
        </Paragraph>

        <Paragraph>
          For a more detailed discussion of the local regulatory
          environment, read our guide to{" "}
          <InternalLink href="/en/articles/forex-trading-qatar">
            forex trading in Qatar
          </InternalLink>
          .
        </Paragraph>

        <Note
          title="Foreign regulation is not Qatar authorization"
          tone="amber"
        >
          A license issued by an overseas authority such as the
          FCA, ASIC or CySEC does not automatically permit the
          broker to provide financial services locally in Qatar.
          Verify the relevant entity and its permissions
          independently.
        </Note>
      </ArticleSection>

      {/* =====================================================
          QFC AND QFCRA
      ===================================================== */}

      <ArticleSection
        id="qfc-authorization"
        title="QFC vs QFCRA: how to verify a financial services firm in Doha"
      >
        <Paragraph>
          The Qatar Financial Centre (QFC) provides a legal and
          business environment for companies operating in Qatar.
          The Qatar Financial Centre Regulatory Authority
          (QFCRA) is responsible for regulating financial
          services within its applicable jurisdiction.
        </Paragraph>

        <Paragraph>
          This distinction is particularly important when a
          brokerage website advertises a Doha address or a
          presence within the Qatar Financial Centre. A
          registered office or commercial registration does not
          independently demonstrate permission to conduct
          regulated investment activities.
        </Paragraph>

        <Table
          headers={[
            "Claim made by a company",
            "What must be verified",
          ]}
          rows={[
            [
              "Registered in the Qatar Financial Centre",
              "Whether the business also holds the required financial authorization",
            ],
            [
              "Regulated by the QFCRA",
              "Current status, legal entity and scope of regulated activities",
            ],
            [
              "Licensed overseas",
              "Whether the relevant license applies to your actual account",
            ],
            [
              "Located in Doha",
              "Whether the office belongs to an appropriately authorised legal entity",
            ],
            [
              "Offers an investment or trading platform",
              "Whether the particular financial service falls within its permissions",
            ],
          ]}
        />

        <SubHeading>
          Check the legal entity before opening an account
        </SubHeading>

        <ArticleList
          items={[
            "Identify the legal company named in the customer agreement.",
            "Find the institution in the relevant official regulatory register.",
            "Confirm that its current status permits the relevant financial service.",
            "Match the registered contact details with the broker's official website.",
            "Review client money, custody and insolvency arrangements.",
            "Identify the applicable complaint and dispute resolution procedures.",
          ]}
        />

        <Paragraph>
          Our{" "}
          <InternalLink href="/en/licenses">
            financial regulator directory
          </InternalLink>{" "}
          explains major international supervisory authorities
          and the differences between regulatory jurisdictions.
        </Paragraph>

        <Paragraph>
          You can also follow our guide on{" "}
          <InternalLink href="/en/articles/how-to-verify-forex-broker-license">
            how to verify a forex broker's license
          </InternalLink>{" "}
          before providing identity documents or transferring
          funds.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          QATAR STOCK EXCHANGE
      ===================================================== */}

      <ArticleSection
        id="qatar-stock-exchange"
        eyebrow="Investing in Qatar"
        title="Qatar Stock Exchange brokers vs international trading platforms"
      >
        <Paragraph>
          Qatar Stock Exchange (QSE) provides access to the
          domestic listed securities market. Its listed
          businesses include companies operating across banking,
          telecommunications, industrial production, transport,
          insurance and other sectors of the Qatari economy.
        </Paragraph>

        <Paragraph>
          Investors looking to purchase shares in companies such
          as QNB, Industries Qatar, Ooredoo or Nakilat should
          distinguish direct ownership of listed securities from
          leveraged contracts that merely reference an asset's
          price.
        </Paragraph>

        <Table
          title="Local stock trading compared with international CFDs"
          headers={[
            "Feature",
            "QSE securities account",
            "Forex or CFD account",
          ]}
          rows={[
            [
              "Primary purpose",
              "Access to local listed securities",
              "Exposure to global financial price movements",
            ],
            [
              "Asset ownership",
              "Direct ownership when purchasing actual shares",
              "Generally no ownership of the underlying asset",
            ],
            [
              "Account requirements",
              "National Investor Number and broker account",
              "Provider-specific identification and eligibility checks",
            ],
            [
              "Trading currency",
              "QAR for local listed equities",
              "Often USD or another account currency",
            ],
            [
              "Trading schedule",
              "Qatar Stock Exchange sessions",
              "International markets and product-specific sessions",
            ],
            [
              "Financial risk",
              "Market, company and liquidity risk",
              "Market, leverage and counterparty risk",
            ],
          ]}
        />

        <SubHeading>
          How to open a Qatar Stock Exchange account
        </SubHeading>

        <Paragraph>
          Eligible Qatari and foreign investors generally need
          to register with the local securities depository and
          obtain a National Investor Number (NIN). This investor
          number is then used when establishing a trading
          relationship with an authorised stockbroker.
        </Paragraph>

        <ArticleList
          items={[
            "Confirm your eligibility to invest in Qatar-listed securities.",
            "Complete the required investor registration documents.",
            "Obtain your National Investor Number (NIN).",
            "Choose an authorised Qatar Stock Exchange brokerage firm.",
            "Review the broker's trading, settlement and custody arrangements.",
          ]}
        />

        <Paragraph>
          Foreign ownership restrictions and eligibility
          conditions may vary by listed company and applicable
          market rules. Consult Qatar Stock Exchange and the
          authorised broker for the current requirements.
        </Paragraph>

        <Paragraph>
          If your objective is to invest in American or other
          international companies, verify whether the selected
          platform provides actual shares or share CFDs. Our{" "}
          <InternalLink href="/en/articles/stocks-vs-cfds">
            stocks vs CFDs comparison
          </InternalLink>{" "}
          explains the differences in ownership, costs and
          financial exposure.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          EXPATRIATE TRADERS
      ===================================================== */}

      <ArticleSection
        id="trading-for-expats"
        title="Forex trading in Qatar for expatriates and foreign residents"
      >
        <Paragraph>
          For expatriates living and working in Doha, choosing an
          online brokerage account can involve more than comparing
          commissions or software. Nationality, Qatar residency,
          tax residence and potential future relocation can
          influence account eligibility and available financial
          products.
        </Paragraph>

        <Paragraph>
          A broker that accepts residents of Qatar may still
          restrict applicants from certain countries. Likewise,
          moving out of Qatar could require an existing client
          to update residency details or move to another legal
          entity within the brokerage group.
        </Paragraph>

        <Table
          title="Account opening documents for Qatar residents"
          headers={[
            "Document or information",
            "Purpose",
          ]}
          rows={[
            [
              "Passport",
              "Identity and nationality verification",
            ],
            [
              "Qatar ID (QID)",
              "Local identity or residency verification where accepted",
            ],
            [
              "Proof of address",
              "Confirmation of the applicant's residential address",
            ],
            [
              "Bank statement",
              "Payment ownership or financial verification where requested",
            ],
            [
              "Tax residency information",
              "Applicable tax reporting and account classification",
            ],
            [
              "Source of funds",
              "Financial crime and customer due diligence checks",
            ],
          ]}
          caption="Documentation varies according to the institution, jurisdiction, product and customer circumstances."
        />

        <SubHeading>
          Questions to ask before opening a trading account
        </SubHeading>

        <ArticleList
          items={[
            "Does the provider accept both my nationality and Qatar residency?",
            "Which legal entity would hold my trading account?",
            "Can I use a Qatar-based personal bank account?",
            "Will my account remain available if I relocate?",
            "Can I receive customer support and account statements in English?",
            "Which reporting or tax residency declarations are required?",
          ]}
        />

        <Note title="If you relocate outside Qatar">
          Notify your financial institution when your country of
          residence changes. Product eligibility, regulatory
          protections, leverage conditions and reporting
          obligations may change with your account jurisdiction.
        </Note>
      </ArticleSection>

      {/* =====================================================
          LOCAL PAYMENT OPTIONS
      ===================================================== */}

      <ArticleSection
        id="payments"
        eyebrow="Funding your trading account"
        title="Forex deposits and withdrawals in Qatar"
      >
        <Paragraph>
          Qatar residents typically receive income and maintain
          local bank balances in Qatari riyals. Many international
          forex accounts, however, use USD as their base
          currency.
        </Paragraph>

        <Paragraph>
          As a result, an international trading account may
          involve currency conversion even when the original
          transfer begins in QAR. Payment availability depends
          on the broker's legal entity, payment gateway and the
          policies of the sending and receiving financial
          institutions.
        </Paragraph>

        <Table
          title="Payment methods relevant to Qatar residents"
          headers={[
            "Payment method",
            "What to verify",
          ]}
          rows={[
            [
              "Local bank transfer",
              "Beneficiary details and whether a local transfer arrangement exists",
            ],
            [
              "International bank transfer (SWIFT)",
              "Transfer costs, intermediary bank fees and supported currencies",
            ],
            [
              "Visa and Mastercard",
              "Card issuer approval, payment restrictions and refund arrangements",
            ],
            [
              "Apple Pay",
              "Supported payment gateway, card and account region",
            ],
            [
              "Fawran",
              "Domestic instant transfer compatibility and beneficiary eligibility",
            ],
            [
              "Himyan and QPay",
              "Domestic payment network and merchant compatibility",
            ],
            [
              "Electronic wallets",
              "Regional availability, account ownership and withdrawal conditions",
            ],
          ]}
        />

        <SubHeading>
          Funding from a Qatar bank account
        </SubHeading>

        <Paragraph>
          Traders may maintain accounts with institutions such
          as Qatar National Bank (QNB), Commercial Bank, Qatar
          Islamic Bank (QIB), Doha Bank or Dukhan Bank.
          International card payments and transfers are subject
          to the policies and compliance requirements of the
          institutions involved.
        </Paragraph>

        <Paragraph>
          The availability of a bank or card in Qatar does not
          imply that it supports funding every overseas trading
          platform. Confirm whether the intended transaction is
          accepted and permitted before submitting a transfer.
        </Paragraph>

        <SubHeading>
          Can you use Fawran, Himyan or QPay for forex trading?
        </SubHeading>

        <Paragraph>
          Qatar Central Bank oversees domestic payment systems
          designed to support local electronic payments and
          transfers. Fawran provides instant account-transfer
          functionality, while Himyan is part of Qatar's
          domestic card infrastructure. QPay facilitates
          electronic merchant payments through supported
          arrangements.
        </Paragraph>

        <Paragraph>
          These systems should not be confused with universally
          accepted international broker payment methods. A
          broker must have a compatible payment arrangement and
          meet applicable requirements for the transaction.
        </Paragraph>

        <Note
          title="Check withdrawal arrangements before depositing"
          tone="amber"
        >
          A fast deposit process does not guarantee an equally
          fast withdrawal. Confirm the applicable charges,
          withdrawal destination, verification requirements and
          processing policies in advance. Avoid transferring
          money to private individuals or unexplained third-party
          beneficiaries.
        </Note>
      </ArticleSection>

      {/* =====================================================
          QAR ACCOUNT CURRENCIES
      ===================================================== */}

      <ArticleSection
        id="qar-accounts"
        title="QAR trading accounts and forex broker minimum deposits"
      >
        <Paragraph>
          Qatar Central Bank maintains a fixed exchange rate
          framework of QAR 3.64 per US dollar. This makes it
          possible to estimate the Qatari riyal equivalent of
          broker account requirements published in USD.
        </Paragraph>

        <Paragraph>
          However, three different currencies may be involved in
          a single trading account: the currency used to make a
          deposit, the account's base currency and the currency
          used to withdraw funds.
        </Paragraph>

        <Table
          title="Understanding QAR funding and account currencies"
          headers={[
            "Currency type",
            "Example",
          ]}
          rows={[
            [
              "Funding currency",
              "QAR transferred from a Qatar bank account",
            ],
            [
              "Account base currency",
              "USD used to calculate balance, margin and profit or loss",
            ],
            [
              "Withdrawal currency",
              "QAR or another currency supported by the payment arrangement",
            ],
          ]}
        />

        <SubHeading>
          Minimum forex deposits converted into Qatari riyals
        </SubHeading>

        {deposits.length > 0 && (
          <Table
            headers={[
              "Broker",
              "Min. deposit (USD)",
              "Approx. QAR",
            ]}
            rows={deposits}
            caption="Based on displayed broker minimums and the reference rate of USD 1 = QAR 3.64. Actual requirements and conversion charges may differ."
          />
        )}

        <Table
          title="USD to QAR account funding examples"
          headers={[
            "USD amount",
            "QAR equivalent",
          ]}
          rows={[
            ["$50", "QAR 182"],
            ["$100", "QAR 364"],
            ["$250", "QAR 910"],
            ["$500", "QAR 1,820"],
            ["$1,000", "QAR 3,640"],
            ["$2,000", "QAR 7,280"],
          ]}
          caption="Reference-rate conversions only. Bank charges and payment conversion margins are excluded."
        />

        <Paragraph>
          Even with the QAR/USD exchange rate framework, a
          payment provider may apply a conversion margin,
          transaction fee or intermediary bank charge.
          Compare the amount deducted from your Qatar bank
          account with the amount actually credited to your
          trading balance.
        </Paragraph>

        <Note title="A minimum deposit is not a risk assessment">
          The minimum amount required to open an account does
          not indicate how much capital is appropriate for
          trading. Margin requirements, potential losses and
          personal financial circumstances are separate
          considerations.
        </Note>
      </ArticleSection>

      {/* =====================================================
          TRADING COSTS
      ===================================================== */}

      <ArticleSection
        id="trading-costs"
        title="Compare forex spreads, commissions and total trading costs in Qatar"
      >
        <Paragraph>
          The cost of an online trading account depends on how
          frequently positions are opened and closed, the
          instruments traded and how long positions remain
          open.
        </Paragraph>

        <Paragraph>
          A trader placing many short-term forex orders may be
          more affected by spread and commission differences.
          Someone holding positions for several days may also
          face substantial overnight financing charges.
        </Paragraph>

        <Table
          headers={[
            "Cost category",
            "How it affects the account",
          ]}
          rows={[
            [
              "Spread",
              "Difference between the available buy and sell prices",
            ],
            [
              "Trading commission",
              "Separate charge based on transaction size or account structure",
            ],
            [
              "Overnight financing",
              "Charges or credits associated with holding eligible positions overnight",
            ],
            [
              "Slippage",
              "Difference between requested and executed prices",
            ],
            [
              "Currency conversion",
              "Potential charges when moving between QAR and the account currency",
            ],
            [
              "Withdrawal fees",
              "Charges imposed by the broker, bank or payment provider",
            ],
          ]}
        />

        <SubHeading>
          How trading frequency changes total costs
        </SubHeading>

        <Paragraph>
          Consider a hypothetical USD-denominated account where
          each completed trade costs $8 in combined spread and
          commission charges. Converting this amount into
          Qatari riyals illustrates how repeated transactions
          can accumulate costs.
        </Paragraph>

        <Table
          title="Illustrative cumulative trading costs"
          headers={[
            "Completed trades",
            "Total cost in USD",
            "Approx. QAR",
          ]}
          rows={[
            ["1", "$8", "QAR 29.12"],
            ["10", "$80", "QAR 291.20"],
            ["25", "$200", "QAR 728"],
            ["50", "$400", "QAR 1,456"],
          ]}
          caption="Hypothetical round-trip trading cost of $8 per completed trade. Not actual broker pricing. Excludes overnight financing, slippage and conversion charges."
        />

        <Paragraph>
          Account categories should be compared using similar
          position sizes, instruments and trading conditions.
          A Raw Spread account may advertise narrower spreads
          while charging separate commissions.
        </Paragraph>

        <Paragraph>
          Read our{" "}
          <InternalLink href="/en/articles/standard-vs-raw-spread">
            Standard vs Raw Spread account comparison
          </InternalLink>{" "}
          and use the{" "}
          <InternalLink href="/en/tools/pip-calculator">
            pip calculator
          </InternalLink>{" "}
          to understand how transaction costs relate to
          position size.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          TRADING PLATFORMS
      ===================================================== */}

      <ArticleSection
        id="platforms"
        title="Best forex trading platforms for Qatar residents"
      >
        <Paragraph>
          International forex brokers commonly offer desktop,
          browser-based and mobile trading platforms. The
          appropriate platform depends on the instruments you
          follow, your preferred analysis tools and the account
          features available under your legal entity.
        </Paragraph>

        <Table
          headers={[
            "Platform",
            "Features to compare",
          ]}
          rows={[
            [
              "MetaTrader 4 (MT4)",
              "Currency trading, technical indicators and Expert Advisors",
            ],
            [
              "MetaTrader 5 (MT5)",
              "Multi-asset functionality, additional analytical tools and order features",
            ],
            [
              "cTrader",
              "Order management, charting and execution-related controls",
            ],
            [
              "TradingView",
              "Advanced charting and broker integration where supported",
            ],
            [
              "Proprietary platforms",
              "Integrated account management, alerts and simplified trading workflows",
            ],
          ]}
        />

        <SubHeading>
          Platform features worth checking in Qatar
        </SubHeading>

        <ArticleList
          items={[
            "English-language interface and customer support.",
            "Clear instrument specifications and account currency information.",
            "Accessible deposit and withdrawal management.",
            "Trading alerts during European and US market sessions.",
            "Margin, equity and position exposure information.",
            "Downloadable transaction records and account statements.",
            "Demo account availability and risk-management order functionality.",
          ]}
        />

        <Paragraph>
          Remember that MT4, MT5 and cTrader are trading
          technologies, not regulatory authorities. Using a
          recognised platform does not establish that the
          underlying brokerage company is authorised.
        </Paragraph>

        <Paragraph>
          Compare their functionality in our{" "}
          <InternalLink href="/en/articles/mt5-vs-ctrader">
            MetaTrader 5 vs cTrader guide
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          ISLAMIC ACCOUNTS
      ===================================================== */}

      <ArticleSection
        id="islamic-accounts"
        title="Islamic and swap-free forex accounts in Qatar"
      >
        <Paragraph>
          Swap-free trading arrangements are relevant to
          investors in Qatar who wish to evaluate the
          financing conditions of leveraged forex and CFD
          products in relation to their religious
          requirements.
        </Paragraph>

        <Paragraph>
          Brokers may apply different swap-free policies
          according to the customer's jurisdiction, account
          category and selected financial instruments.
          Some arrangements provide a limited period without
          conventional swaps, while others introduce
          administrative charges.
        </Paragraph>

        <Table
          headers={[
            "Account condition",
            "What to investigate",
          ]}
          rows={[
            [
              "Swap-free eligibility",
              "Whether the arrangement applies to Qatar residents",
            ],
            [
              "Covered instruments",
              "Currency pairs, gold, indices or other eligible contracts",
            ],
            [
              "Holding period",
              "Whether charges change after a specified number of days",
            ],
            [
              "Administration fees",
              "Alternative charges applied to eligible open positions",
            ],
            [
              "Spreads and commissions",
              "Costs that remain applicable regardless of swap-free status",
            ],
            [
              "Changes to eligibility",
              "Circumstances in which swap-free status may be modified or withdrawn",
            ],
          ]}
        />

        <Paragraph>
          Before selecting an account, review the specific
          swap-free agreement instead of relying solely on
          the account name. Our explanation of{" "}
          <InternalLink href="/en/articles/forex-swap-fees-calculation">
            how forex swap fees are calculated
          </InternalLink>{" "}
          provides additional context.
        </Paragraph>

        <Note title="Swap-free does not necessarily mean cost-free">
          An Islamic account label does not automatically
          establish religious compliance or eliminate every
          trading cost. This comparison does not provide a
          religious ruling.
        </Note>
      </ArticleSection>

      {/* =====================================================
          FINANCIAL MARKETS
      ===================================================== */}

      <ArticleSection
        id="financial-markets"
        eyebrow="Local and international markets"
        title="What can you trade from Qatar?"
      >
        <Paragraph>
          Qatar's domestic securities market exists alongside
          international markets for currencies, precious
          metals, energy products, equities and stock indices.
          Access to each market depends on the financial
          institution and the type of account selected.
        </Paragraph>

        <Table
          title="Financial markets relevant to investors in Qatar"
          headers={[
            "Market",
            "Examples",
            "Key considerations",
          ]}
          rows={[
            [
              "Qatari equities",
              "QNB, Industries Qatar, Nakilat",
              "Local market rules, ownership and company fundamentals",
            ],
            [
              "Forex",
              "EUR/USD, GBP/USD, USD/JPY",
              "Monetary policy, leverage and currency volatility",
            ],
            [
              "Gold",
              "XAU/USD or physical bullion",
              "Ownership, contract structure and price exposure",
            ],
            [
              "Energy",
              "Crude oil and natural gas contracts",
              "Supply conditions, seasonality and contract specifications",
            ],
            [
              "International equities",
              "US and European listed companies",
              "Foreign currency exposure and direct ownership versus derivatives",
            ],
            [
              "Global indices",
              "US500, US30, NASDAQ-related contracts",
              "Underlying market sessions and contract-specific risks",
            ],
          ]}
        />

        <SubHeading>
          Energy markets and the Qatari economy
        </SubHeading>

        <Paragraph>
          Qatar's role in global liquefied natural gas
          production makes international energy developments
          economically relevant to investors following the
          country.
        </Paragraph>

        <Paragraph>
          However, a natural gas CFD offered by an
          international trading platform may reference a
          particular foreign futures market or benchmark. Its
          price does not necessarily follow the price of
          Qatar's LNG export contracts.
        </Paragraph>

        <Paragraph>
          Energy derivatives are affected by factors such as
          storage levels, seasonal demand, transportation
          constraints and contract expirations. Understanding
          the exact benchmark and contract terms is therefore
          essential.
        </Paragraph>

        <SubHeading>
          Gold trading and investment in Qatar
        </SubHeading>

        <Paragraph>
          Gold exposure can be obtained through physical metal
          or financial products that reference international
          gold prices. These approaches have different
          ownership rights, costs and risk characteristics.
        </Paragraph>

        <Paragraph>
          Leveraged XAU/USD products can amplify both gains
          and losses and generally do not provide ownership of
          physical bullion. Read our comparison of{" "}
          <InternalLink href="/en/articles/gold-trading-vs-physical-gold">
            gold trading versus physical gold investment
          </InternalLink>{" "}
          to understand these distinctions.
        </Paragraph>

        <SubHeading>
          Trading US stock indices from Doha
        </SubHeading>

        <Paragraph>
          Qatar's time zone places the regular US stock
          market session in the late afternoon and evening.
          This is relevant to residents following American
          companies or international index markets after
          local business hours.
        </Paragraph>

        <Paragraph>
          Index CFDs have their own contract specifications,
          pricing arrangements and trading schedules. Learn
          more through our{" "}
          <InternalLink href="/en/articles/how-to-trade-us30">
            US30 trading guide
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          MARKET HOURS
      ===================================================== */}

      <ArticleSection
        id="trading-hours"
        title="Forex and stock market trading hours in Qatar (Doha time)"
      >
        <Paragraph>
          Qatar operates on Arabia Standard Time (UTC+3)
          throughout the year and does not observe daylight
          saving time. International trading schedules can
          therefore shift relative to Doha when Europe or the
          United States changes its clocks.
        </Paragraph>

        <SubHeading>
          Qatar Stock Exchange trading hours
        </SubHeading>

        <Paragraph>
          Qatar Stock Exchange normally operates from Sunday
          to Thursday. Its local trading week differs from
          the Monday-to-Friday schedule used by many
          international financial markets.
        </Paragraph>

        <Table
          headers={[
            "QSE trading phase",
            "Doha time",
          ]}
          rows={[
            ["Pre-opening", "9:00 am – 9:30 am"],
            ["Continuous trading", "9:30 am – 1:00 pm"],
            ["Pre-closing", "1:00 pm – 1:10 pm"],
            ["Trading at closing price", "1:10 pm – 1:15 pm"],
          ]}
          caption="Regular Qatar Stock Exchange schedule. Official holidays, market announcements and exceptional schedules may apply."
        />

        <SubHeading>
          International trading sessions in Qatar time
        </SubHeading>

        <Table
          headers={[
            "Market session",
            "Daylight saving period",
            "Standard time period",
          ]}
          rows={[
            [
              "London forex session",
              "10:00 am – 7:00 pm",
              "11:00 am – 8:00 pm",
            ],
            [
              "New York forex session",
              "3:00 pm – 12:00 am",
              "4:00 pm – 1:00 am",
            ],
            [
              "NYSE regular equity session",
              "4:30 pm – 11:00 pm",
              "5:30 pm – 12:00 am",
            ],
            [
              "Forex weekly opening",
              "Monday at 12:00 am",
              "Monday at 1:00 am",
            ],
            [
              "Forex weekly closing",
              "Saturday at 12:00 am",
              "Saturday at 1:00 am",
            ],
          ]}
          caption="All times are Qatar local time. Forex sessions are indicative. London and New York change clocks on different dates, and broker-specific schedules may differ."
        />

        <Paragraph>
          The London and New York session overlap is often a
          period of elevated liquidity and trading activity
          for major currency pairs. Greater activity can also
          coincide with increased volatility, particularly
          around economic announcements.
        </Paragraph>

        <Paragraph>
          Gold, oil and index CFDs may have daily maintenance
          breaks or market-specific trading conditions that
          differ from these general sessions.
        </Paragraph>

        <Paragraph>
          Use our{" "}
          <InternalLink href="/en/tools/market-hours">
            live global market hours tool
          </InternalLink>{" "}
          and{" "}
          <InternalLink href="/en/articles/forex-market-hours">
            forex trading sessions guide
          </InternalLink>{" "}
          to understand international schedules.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          TAXATION
      ===================================================== */}

      <ArticleSection
        id="taxation"
        title="Are forex and investment profits taxable in Qatar?"
      >
        <Paragraph>
          Qatar's tax framework includes exemptions for
          certain categories of investment gains. However,
          the tax treatment of salaries, listed securities
          and leveraged financial derivatives should not be
          assumed to be identical.
        </Paragraph>

        <Paragraph>
          According to the General Tax Authority, individuals
          may qualify for an exemption on gains from disposing
          of securities that are not assets of a taxable
          business activity. The framework also provides
          exemptions for qualifying gains earned by non-Qatari
          investors from securities and investment fund units
          listed on Qatar Stock Exchange.
        </Paragraph>

        <Table
          title="Tax considerations for Qatar-based investors"
          headers={[
            "Activity",
            "Consideration",
          ]}
          rows={[
            [
              "Employment income",
              "Salaries and wages generally fall outside Qatar's personal income taxation framework",
            ],
            [
              "Qualifying personal securities investments",
              "Capital gains exemptions may apply under the relevant conditions",
            ],
            [
              "QSE investments by non-Qatari investors",
              "Specific exemptions may apply to qualifying listed securities and fund units",
            ],
            [
              "Leveraged forex and CFD trading",
              "Do not assume that securities exemptions automatically apply",
            ],
            [
              "Trading as a business",
              "Different income classification and tax obligations may arise",
            ],
            [
              "Foreign tax residence",
              "Potential reporting or tax obligations outside Qatar",
            ],
          ]}
        />

        <SubHeading>
          Tax considerations for expatriate investors
        </SubHeading>

        <Paragraph>
          Expatriates may retain financial or tax connections
          with another jurisdiction even while residing in
          Qatar. Tax residence, citizenship in applicable
          cases, source of income and the nature of trading
          activity may influence their obligations.
        </Paragraph>

        <Paragraph>
          The absence of tax on a particular category of
          income in Qatar does not establish that the same
          income is exempt in another country.
        </Paragraph>

        <Note title="Keep complete investment records">
          Retain broker statements, transaction history,
          financing records, currency conversion information
          and payment confirmations. Consult the General Tax
          Authority or a qualified tax professional for advice
          concerning your individual circumstances.
        </Note>
      </ArticleSection>

      {/* =====================================================
          INVESTOR PROTECTION
      ===================================================== */}

      <ArticleSection
        id="investor-protection"
        eyebrow="Investor safety"
        title="Forex investor protection and financial complaints in Qatar"
      >
        <Paragraph>
          Understanding the available complaint procedures is
          an important part of choosing a financial
          institution. The relevant mechanism depends on the
          legal entity, the financial service involved and
          the jurisdiction under which the account operates.
        </Paragraph>

        <SubHeading>
          Qatar's Customer Dispute Resolution Scheme (CDRS)
        </SubHeading>

        <Paragraph>
          The Qatar Financial Centre Regulatory Authority
          provides a Customer Dispute Resolution Scheme for
          eligible disputes involving financial institutions
          authorised within the Qatar Financial Centre.
        </Paragraph>

        <Paragraph>
          Customers generally need to attempt to resolve the
          issue directly with the financial institution before
          escalating an eligible dispute through the scheme.
          The maximum compensation available when a complaint
          is upheld is QAR 400,000, subject to the applicable
          rules and eligibility requirements.
        </Paragraph>

        <Note
          title="Dispute resolution is not deposit insurance"
          tone="amber"
        >
          The CDRS is not a universal investor compensation
          fund. Its compensation limit does not guarantee
          recovery of trading losses, protection against every
          broker failure or coverage for accounts held with
          unrelated overseas institutions.
        </Note>

        <SubHeading>
          Where to raise a financial complaint in Qatar
        </SubHeading>

        <Table
          headers={[
            "Type of financial institution",
            "Potential complaint channel",
          ]}
          rows={[
            [
              "QFMA-licensed securities firm",
              "Internal complaint procedure and QFMA channels where applicable",
            ],
            [
              "QFCRA-authorised financial firm",
              "Internal dispute resolution and eligible CDRS procedures",
            ],
            [
              "Financial institution supervised by QCB",
              "Institution's complaints process and QCB customer protection channels",
            ],
            [
              "Overseas forex or CFD broker",
              "Applicable procedures in the contracting entity's jurisdiction",
            ],
          ]}
        />

        <Paragraph>
          Investors facing unresolved disputes should retain
          the account agreement, payment receipts, transaction
          history and communications with the broker.
        </Paragraph>

        <Paragraph>
          Our guide to{" "}
          <InternalLink href="/en/articles/how-to-file-forex-broker-complaint">
            filing a forex broker complaint
          </InternalLink>{" "}
          explains how to organise supporting documentation
          and identify the relevant authorities.
        </Paragraph>

        <SubHeading>
          Recognising investment scams targeting Qatar residents
        </SubHeading>

        <Paragraph>
          A fraudulent investment platform may claim to
          operate from Doha, use the branding of a legitimate
          financial institution or approach prospective
          investors through social media and private
          messaging services.
        </Paragraph>

        <ArticleList
          items={[
            "Guaranteed profits or promises of fixed returns from leveraged trading.",
            "Claims of financial authorization without verifiable company details.",
            "Pressure to transfer money to a private bank account.",
            "Requests for remote access to your computer or mobile device.",
            "Demands for unexpected advance payments to release withdrawals.",
            "Websites or documents impersonating legitimate Qatar financial firms.",
          ]}
        />

        <Paragraph>
          Independently verify regulatory claims and use our{" "}
          <InternalLink href="/en/articles/how-to-detect-scam-brokers">
            guide to identifying fraudulent forex brokers
          </InternalLink>{" "}
          to understand common warning signs.
        </Paragraph>

        <SubHeading>
          Understand leverage and margin before trading
        </SubHeading>

        <Paragraph>
          Regulatory authorization does not eliminate market
          risk. Leveraged products allow positions with a
          notional value greater than the funds allocated as
          margin. Adverse price movements can therefore create
          substantial losses relative to the initial account
          balance.
        </Paragraph>

        <Paragraph>
          The following educational calculators can help
          illustrate position size, margin requirements and
          potential financial exposure. They do not predict
          market movements or guarantee trading outcomes.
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
          Visit our{" "}
          <InternalLink href="/en/learn-trading">
            trading education centre
          </InternalLink>{" "}
          and read our guide to{" "}
          <InternalLink href="/en/articles/high-leverage-trading-risks">
            the risks of high-leverage trading
          </InternalLink>{" "}
          before considering leveraged financial products.
        </Paragraph>
      </ArticleSection>
    </CountryLayout>
  );
}