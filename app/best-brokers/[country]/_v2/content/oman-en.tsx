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
   OMAN — ENGLISH COUNTRY PAGE V2
========================================================= */

export const OMAN_EN_TITLE =
  "Best Forex Brokers in Oman 2027";

export const OMAN_EN_DESCRIPTION =
  "Compare the best forex brokers in Oman for 2027, including regulation, trading fees, Islamic accounts, platforms, leverage and OMR funding options.";

export const OMAN_EN_UPDATED = "2026-12-26";

const OMR_USD_RATE = 2.6008;

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const CONTENTS = [
  { id: "top-brokers", label: "Best forex brokers in Oman" },
  { id: "compare-accounts", label: "Compare forex trading accounts" },
  { id: "choosing-broker", label: "How to choose a forex broker" },
  { id: "regulation", label: "Is forex trading legal in Oman?" },
  { id: "fsa-regulation", label: "Oman FSA and broker regulation" },
  { id: "international-brokers", label: "International vs local brokers" },
  { id: "account-opening", label: "Opening a forex account in Oman" },
  { id: "funding-withdrawals", label: "Deposits and withdrawals" },
  { id: "minimum-deposits", label: "Minimum deposits in OMR" },
  { id: "trading-costs", label: "Spreads, commissions and trading fees" },
  { id: "trading-platforms", label: "Best forex trading platforms" },
  { id: "islamic-accounts", label: "Islamic and swap-free accounts" },
  { id: "available-markets", label: "Forex, gold and oil trading" },
  { id: "market-hours", label: "Trading hours in Oman" },
  { id: "taxation", label: "Forex trading tax in Oman" },
  { id: "investor-protection", label: "Investor protection and broker safety" },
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

function formatOMR(value: number) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  }).format(value);
}

function usdToOMR(value: number) {
  return value / OMR_USD_RATE;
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
    name: "Oman Financial Services Authority (FSA) — Licensed and Accredited Entities",
    url: "https://fsa.gov.om/Home/AuthorizedAndAccredited",
    description:
      "Official register for verifying financial institutions, licensing status and permitted activities within the authority's remit.",
  },
  {
    name: "Oman FSA — Investor Protection Portal",
    url: "https://fsa.gov.om/Home/InvestorProtectionPortal",
    description:
      "Investor warnings, information on unauthorised entities and reporting channels.",
  },
  {
    name: "Oman FSA — Establishment of the Financial Services Authority",
    url: "https://fsa.gov.om/Home/SearchNews/28?newsId=9631",
    description:
      "Official information concerning Royal Decree No. 20/2024 and the restructuring of financial regulation in Oman.",
  },
  {
    name: "Oman FSA — Warning Against Unauthorised Securities Entities",
    url: "https://fsa.gov.om/Home/SearchNews/62?newsId=10760&year=2026",
    description:
      "Official investor awareness campaign concerning unauthorised investment platforms and financial fraud.",
  },
  {
    name: "Oman FSA — Securities Complaints",
    url: "https://fsa.gov.om/Home/ecma/crc32?serviceId=1139&type=PublicService",
    description:
      "Complaint procedures concerning securities firms within the Financial Services Authority's jurisdiction.",
  },
  {
    name: "Central Bank of Oman — Exchange Rate Policy",
    url: "https://cbo.gov.om/Pages/FixedPeg.aspx",
    description:
      "Official information on the Omani rial's fixed exchange rate relationship with the US dollar.",
  },
  {
    name: "Central Bank of Oman — Electronic Payment Systems",
    url: "https://cbo.gov.om/Pages/ElectronicFundsTransfer.aspx",
    description:
      "Oman's payment infrastructure, settlement arrangements, OmanNet and mobile payment systems.",
  },
  {
    name: "Muscat Stock Exchange (MSX) — Steps to Invest",
    url: "https://www.msx.om/page.aspx?b1=Trading&b2=Trading-Info&mi=1&ti=Trading-Info",
    description:
      "Official investor registration requirements and procedures for opening a local brokerage account.",
  },
  {
    name: "Muscat Clearing and Depository (MCD) — Investor Services",
    url: "https://www.mcd.om/en/Default/Home/SingleFAQ/40",
    description:
      "Investor accounts, ownership records and services available through the Oman Stocks application.",
  },
  {
    name: "Muscat Stock Exchange — Tabadul",
    url: "https://www.msx.om/TabadulGettingStarted.aspx",
    description:
      "Cross-market securities access through participating authorised local brokers.",
  },
  {
    name: "Muscat Stock Exchange — Trading Hours",
    url: "https://www.msx.om/page.aspx?b1=Trading&b2=Trading-Info&mi=3&ti=Trading-Info",
    description:
      "Official local market opening, continuous trading and closing sessions.",
  },
  {
    name: "Gulf Mercantile Exchange (GME) — Oman Crude Oil Futures",
    url: "https://www.gulfmerc.com/gme-product-services/gme-contracts-contract-summary-oqd",
    description:
      "Official specifications and pricing reference for the Oman crude oil futures contract.",
  },
  {
    name: "Oman Tax Authority — Personal Income Tax Law",
    url: "https://tms.taxoman.gov.om/portal/w/issuance-of-personal-income-tax-pit-law",
    description:
      "Official information on Royal Decree No. 56/2025 and the personal income tax framework scheduled for 2028.",
  },
  {
    name: "New York Stock Exchange — Trading Hours and Calendars",
    url: "https://www.nyse.com/trade/hours-calendars",
    description:
      "Regular US equity trading sessions, market holidays and early closing schedules.",
  },
];

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQS = [
  {
    question: "What are the best forex brokers in Oman in 2027?",
    answer:
      "The most suitable broker depends on the legal entity providing your account, its applicable authorisation, trading fees, platform features, funding arrangements and available account types. The broker comparison above brings together relevant information for researching these differences.",
  },
  {
    question: "Is forex trading legal in Oman?",
    answer:
      "The regulatory requirements depend on the nature of the financial activity, the product and the institution providing it. Exchanging currencies through an authorised bank differs from trading leveraged forex and CFDs. Acceptance of Oman residents by an overseas broker does not establish permission to offer financial services locally.",
  },
  {
    question: "Who regulates forex and investment companies in Oman?",
    answer:
      "Oman's Financial Services Authority oversees securities and other non-banking financial activities within its jurisdiction. The Central Bank of Oman supervises banking and other financial services within its own mandate. The relevant authority depends on the particular service and provider.",
  },
  {
    question: "What happened to Oman's Capital Market Authority (CMA)?",
    answer:
      "Under Royal Decree No. 20/2024, the Financial Services Authority was established and assumed the former Capital Market Authority's regulatory responsibilities. Investors should use the current FSA register rather than relying on historical licensing information.",
  },
  {
    question: "Is an FSA-regulated forex broker automatically licensed in Oman?",
    answer:
      "No. Different financial regulators in different jurisdictions use the abbreviation FSA. A license issued by the Seychelles Financial Services Authority, for example, is not an Oman financial services license. Verify the full name of the regulator and the exact authorised legal entity.",
  },
  {
    question: "Can expats living in Oman open a forex trading account?",
    answer:
      "Eligibility depends on the provider, nationality, residency status, applicable permissions and financial product. Expatriates may be required to provide a passport, Omani residence card, address verification and tax residency information.",
  },
  {
    question: "Can I use my Bank Muscat account for forex deposits?",
    answer:
      "Payment acceptance depends on the broker, transaction type, bank policies, applicable restrictions and payment gateway. Having an account or card issued by Bank Muscat does not guarantee that every international trading platform can accept payments from it.",
  },
  {
    question: "Are OMR trading accounts available in Oman?",
    answer:
      "Many international forex accounts use USD, EUR or another supported base currency. A broker may accept funding originating in Omani rials while converting the funds into the trading account's base currency. Confirm actual account currency availability and applicable conversion charges.",
  },
  {
    question: "How much is a $100 forex deposit in Omani rials?",
    answer:
      "At the official reference rate of USD 2.6008 per Omani rial, $100 is approximately OMR 38.450. Actual funding costs may include currency conversion margins and payment charges.",
  },
  {
    question: "Do forex brokers in Oman support OmanNet?",
    answer:
      "OmanNet is part of Oman's domestic payment infrastructure. Support for payments through specific local networks depends on the provider, merchant gateway and participating financial institutions. Domestic availability does not establish international broker compatibility.",
  },
  {
    question: "Which forex platforms are available in Oman?",
    answer:
      "International brokerage groups may offer MetaTrader 4, MetaTrader 5, cTrader, TradingView integrations and proprietary platforms. Availability depends on the actual broker entity and account. A recognised trading platform is not evidence of regulatory authorisation.",
  },
  {
    question: "Are Islamic forex trading accounts available in Oman?",
    answer:
      "Some providers offer swap-free arrangements subject to eligibility and account conditions. Review instrument coverage, administrative charges, holding periods and the contractual terms rather than relying on the Islamic account label alone.",
  },
  {
    question: "Can I trade Oman crude oil through a forex broker?",
    answer:
      "Many retail trading platforms offer oil contracts linked to Brent or WTI rather than Oman crude. Gulf Mercantile Exchange lists a separate Oman crude oil futures contract. Check the instrument's underlying benchmark and specifications before assuming it tracks Oman crude prices.",
  },
  {
    question: "When does the forex market open in Oman?",
    answer:
      "The international retail forex trading week commonly begins at 1:00 am on Monday in Oman during US daylight saving time, or 2:00 am during US standard time. Exact market opening times depend on the broker, instrument and holiday schedule.",
  },
  {
    question: "Will forex trading profits be taxed in Oman from 2028?",
    answer:
      "Oman's personal income tax law is scheduled to take effect from January 2028, with a 5% rate on taxable income under the conditions established by the law. The treatment of particular forex or CFD gains depends on income classification, eligibility, residency and applicable exemptions.",
  },
  {
    question: "How can I report an unlicensed forex broker in Oman?",
    answer:
      "The Financial Services Authority operates an investor protection portal for reporting unauthorised activities within its remit. Preserve account agreements, payment receipts and written communications. Overseas accounts may also require contact with the relevant foreign regulator or dispute resolution body.",
  },
];

/* =========================================================
   OMAN ENGLISH COUNTRY PAGE
========================================================= */

export default async function OmanEnglishPage() {
  const data = await getCountryV2Data("oman");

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
      `OMR ${formatOMR(
        usdToOMR(broker.min_deposit!)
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

    return true;
  });

  const pageUrl =
    "https://brokeralarab.com/en/best-brokers/oman";

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl + "#webpage",
        url: pageUrl,
        name: OMAN_EN_TITLE,
        description: OMAN_EN_DESCRIPTION,
        inLanguage: "en-OM",
        dateModified: OMAN_EN_UPDATED,
        spatialCoverage: {
          "@type": "Country",
          name: "Oman",
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: "https://brokeralarab.com/countries/oman.webp",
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
            name: "Oman",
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
        title: OMAN_EN_TITLE,
        description:
          "Compare forex and CFD brokers for traders living in Oman. Explore broker regulation, account fees, trading platforms, Islamic accounts, leverage and Omani rial funding options, with practical guidance on account eligibility, withdrawals and investor protection for Omani nationals and expatriates.",
        mobileDescription:
          "Compare Oman forex brokers, regulation, trading fees, Islamic accounts, platforms and OMR funding options.",
        heroImage: "/countries/oman.webp",
        heroImageAlt:
          "Forex broker comparison and international financial trading in the Sultanate of Oman",
        author: "Broker Alarab Editorial Team",
        updatedAt: OMAN_EN_UPDATED,
      }}
      contents={contents}
      faqs={FAQS}
      sources={SOURCES}
      riskWarning="Forex and CFD trading involves substantial financial risk. Leverage can magnify losses and may result in the loss of your entire trading capital or more where negative balance protection does not apply. Inclusion in this comparison does not establish local authorisation in Oman or guarantee investment performance. Independently verify the provider's legal entity, regulatory permissions and contractual terms."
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
            "new-york-forex-session",
          ]}
        />
      }
    >

      {/* =====================================================
          CHOOSING A FOREX BROKER
      ===================================================== */}

      <ArticleSection
        id="choosing-broker"
        eyebrow="Broker selection criteria"
        title="How to choose the best forex broker in Oman"
      >
        <Paragraph>
          Choosing a forex broker while living in Oman
          involves more than comparing advertised spreads
          or finding a platform with a low minimum deposit.
          The provider must first be appropriate for your
          residency, the financial products you intend to
          use and the regulatory framework applicable to
          the account.
        </Paragraph>

        <Paragraph>
          International brokerage groups may offer similar
          trading instruments across different countries,
          but the legal entity serving an Oman resident
          can determine account eligibility, leverage
          limits, withdrawal procedures and financial
          protections.
        </Paragraph>

        <SubHeading>
          Compare brokers according to your trading requirements
        </SubHeading>

        <Table
          title="Forex broker features to investigate"
          headers={[
            "Trading requirement",
            "Relevant comparison factors",
          ]}
          rows={[
            [
              "Low overall trading costs",
              "Combined spread, commission, financing and execution costs",
            ],
            [
              "Beginner account",
              "Transparent conditions, demonstration account and educational resources",
            ],
            [
              "Active forex trading",
              "Execution arrangements, pricing consistency and order management",
            ],
            [
              "Gold or commodity trading",
              "Contract specifications, commodity spreads and margin requirements",
            ],
            [
              "Longer holding periods",
              "Overnight financing and swap-free eligibility",
            ],
            [
              "Oman-based account funding",
              "Available payment methods, OMR conversion and withdrawal arrangements",
            ],
          ]}
        />

        <SubHeading>
          What our Oman broker comparison includes
        </SubHeading>

        <Paragraph>
          Broker Alarab presents broker profiles, country
          ratings and published trading account conditions
          through a consistent comparison framework.
          Individual account features can be explored using
          our detailed{" "}
          <InternalLink href="/en/brokers">
            forex broker reviews
          </InternalLink>
          ,{" "}
          <InternalLink href="/en/compare">
            broker comparison tool
          </InternalLink>{" "}
          and{" "}
          <InternalLink href="/en/compare-accounts">
            trading account comparisons
          </InternalLink>
          .
        </Paragraph>

        <Paragraph>
          These resources help identify differences
          between brokers without assuming that the same
          account structure is suitable for every trader.
          Regulatory authorisation and current eligibility
          should always be independently verified.
        </Paragraph>

        <Note title="How to interpret our rankings">
          Country ratings are editorial comparison
          indicators. Sponsored placements, where present,
          are identified separately. A ranking or
          commercial placement does not establish local
          regulatory approval, guarantee execution quality
          or protect against financial losses.
        </Note>
      </ArticleSection>

      {/* =====================================================
          LEGAL STATUS
      ===================================================== */}

      <ArticleSection
        id="regulation"
        eyebrow="Financial regulation in Oman"
        title="Is forex trading legal in Oman?"
      >
        <Paragraph>
          Forex trading can refer to several different
          financial activities. Converting Omani rials into
          another currency through a bank is fundamentally
          different from entering a leveraged contract
          linked to the price of a currency pair.
        </Paragraph>

        <Paragraph>
          The legal requirements surrounding these
          activities depend on the financial product,
          the institution providing the service and
          the jurisdiction in which it operates.
        </Paragraph>

        <Table
          title="Understanding Oman's financial regulatory framework"
          headers={[
            "Authority",
            "Primary responsibilities",
          ]}
          rows={[
            [
              "Financial Services Authority (FSA)",
              "Securities and other non-banking financial activities within its remit",
            ],
            [
              "Central Bank of Oman (CBO)",
              "Banking, currency-related services, payment systems and other regulated activities within its mandate",
            ],
            [
              "Muscat Stock Exchange (MSX)",
              "Operation of the organised local securities market",
            ],
            [
              "Muscat Clearing and Depository (MCD)",
              "Investor registration, depository and securities settlement-related services",
            ],
          ]}
        />

        <SubHeading>
          Can international forex brokers accept Oman residents?
        </SubHeading>

        <Paragraph>
          A brokerage group's online registration process
          may allow applicants to select Oman as their
          country of residence. However, registration
          availability is not the same as permission
          to provide or market regulated financial
          services within the Sultanate.
        </Paragraph>

        <Paragraph>
          Review the actual contracting company,
          its jurisdiction, the scope of its
          authorisation and any restrictions applicable
          to customers residing in Oman.
        </Paragraph>

        <Note
          title="International availability is not local authorisation"
          tone="amber"
        >
          Neither an international regulatory license
          nor an Omani telephone number, local
          representative or Arabic-language website
          proves that a provider has the required
          financial permissions in Oman.
        </Note>
      </ArticleSection>

      {/* =====================================================
          OMAN FSA
      ===================================================== */}

      <ArticleSection
        id="fsa-regulation"
        title="Oman FSA regulation: how to verify a forex broker's license"
      >
        <Paragraph>
          Oman established its Financial Services
          Authority under Royal Decree No. 20/2024.
          The authority assumed the responsibilities
          previously carried out by the Capital Market
          Authority and operates within a broader
          non-banking financial regulatory framework.
        </Paragraph>

        <Paragraph>
          Older broker directories and financial
          articles may still refer to Oman's CMA.
          Current verification should use the official
          FSA resources, including the register of
          licensed and accredited entities.
        </Paragraph>

        <SubHeading>
          Not every FSA license refers to Oman
        </SubHeading>

        <Paragraph>
          The abbreviation FSA is used by financial
          authorities in several jurisdictions. This
          can create confusion when international
          forex brokers advertise regulatory
          credentials without clearly identifying
          the issuing country.
        </Paragraph>

        <Table
          headers={[
            "Regulatory abbreviation",
            "Jurisdiction or meaning",
          ]}
          rows={[
            [
              "Oman FSA",
              "Financial Services Authority of the Sultanate of Oman",
            ],
            [
              "Seychelles FSA",
              "Financial Services Authority of Seychelles",
            ],
            [
              "FCA",
              "Financial Conduct Authority of the United Kingdom",
            ],
            [
              "ASIC",
              "Australian Securities and Investments Commission",
            ],
            [
              "CySEC",
              "Cyprus Securities and Exchange Commission",
            ],
            [
              "ADGM FSRA",
              "Financial Services Regulatory Authority of Abu Dhabi Global Market",
            ],
          ]}
          caption="Examples of distinct regulatory authorities. Their authorisations and investor protections are not interchangeable."
        />

        <Paragraph>
          A Seychelles FSA license, for example, is
          not an Oman FSA license. Likewise, financial
          authorisation in another GCC country does
          not automatically grant permission to offer
          the same regulated services within Oman.
        </Paragraph>

        <SubHeading>
          Broker authorisation checklist
        </SubHeading>

        <ArticleList
          items={[
            "Obtain the exact legal name shown in the customer agreement.",
            "Identify the full name and jurisdiction of the regulator.",
            "Search the official register for the institution.",
            "Confirm that the authorisation is current.",
            "Check whether the relevant forex or CFD activity falls within its permissions.",
            "Verify its registered website and communication details.",
            "Identify the applicable client money and dispute resolution arrangements.",
          ]}
        />

        <Paragraph>
          If an international brokerage group holds
          multiple licenses, establish which company
          within that group would actually maintain
          your account. Protections associated with
          another subsidiary may not apply.
        </Paragraph>

        <Paragraph>
          Explore our{" "}
          <InternalLink href="/en/licenses">
            financial regulation directory
          </InternalLink>{" "}
          and follow the detailed steps in our{" "}
          <InternalLink href="/en/articles/how-to-verify-forex-broker-license">
            forex broker license verification guide
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          INTERNATIONAL VS LOCAL BROKERS
      ===================================================== */}

      <ArticleSection
        id="international-brokers"
        title="International forex brokers vs local stockbrokers in Oman"
      >
        <Paragraph>
          Residents searching for an online trading
          company in Oman may encounter both local
          securities brokers and international forex
          or CFD providers.
        </Paragraph>

        <Paragraph>
          Local securities trading and leveraged
          forex brokerage represent different
          financial services. A trading account
          that allows speculation on share prices
          does not necessarily provide ownership
          of the underlying shares.
        </Paragraph>

        <Table
          headers={[
            "Feature",
            "Local securities broker",
            "Forex and CFD broker",
          ]}
          rows={[
            [
              "Market access",
              "Local listed securities and other permitted services",
              "Currency pairs and other available financial derivatives",
            ],
            [
              "Asset ownership",
              "Direct share ownership where applicable",
              "CFDs generally do not convey ownership",
            ],
            [
              "Account currency",
              "OMR settlement for local listed equities",
              "Frequently USD or another supported base currency",
            ],
            [
              "Investor registration",
              "Local investor number and brokerage account",
              "Provider-specific eligibility and account verification",
            ],
          ]}
        />

        <Paragraph>
          Direct investment in Muscat Stock Exchange
          generally involves obtaining an investor
          number through Muscat Clearing and
          Depository and opening an account with an
          authorised local brokerage firm.
        </Paragraph>

        <Paragraph>
          The Oman Stocks application supports
          shareholder registration and investor
          services, while securities transactions
          are executed through authorised brokers.
          The Tabadul network also provides access
          to participating regional securities
          markets through eligible local intermediaries.
        </Paragraph>

        <Paragraph>
          These services should not be confused
          with leveraged share CFDs offered by
          international trading platforms. See our{" "}
          <InternalLink href="/en/articles/stocks-vs-cfds">
            stocks vs CFDs comparison
          </InternalLink>{" "}
          for the differences in ownership,
          financing and risk.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          EXPATS AND ACCOUNT OPENING
      ===================================================== */}

      <ArticleSection
        id="account-opening"
        title="How to open a forex trading account in Oman"
      >
        <Paragraph>
          Forex account applications from Oman may
          be assessed according to the applicant's
          nationality, residence, tax status,
          financial circumstances and eligibility
          for the requested products.
        </Paragraph>

        <Paragraph>
          Expatriates living in Muscat, Sohar,
          Salalah or elsewhere in the Sultanate
          may face additional nationality-specific
          restrictions, even when the broker
          generally accepts Oman residents.
        </Paragraph>

        <Table
          title="Potential documents for an Oman-based trading account"
          headers={[
            "Document",
            "Verification purpose",
          ]}
          rows={[
            [
              "Omani national ID",
              "Identity verification for eligible citizens",
            ],
            [
              "Residence card",
              "Confirmation of residency where accepted",
            ],
            [
              "Passport",
              "Identity and nationality",
            ],
            [
              "Proof of address",
              "Verification of residential details",
            ],
            [
              "Bank account statement",
              "Payment account ownership or financial verification",
            ],
            [
              "Tax residency declaration",
              "Applicable financial reporting obligations",
            ],
            [
              "Source of funds documentation",
              "Customer due diligence where required",
            ],
          ]}
          caption="Documentation is indicative and varies according to the provider, legal entity and individual application."
        />

        <SubHeading>
          Important account conditions for expatriates
        </SubHeading>

        <Paragraph>
          Before establishing a long-term relationship
          with an overseas financial institution,
          expatriate clients should understand how
          changes in their residency may affect
          their accounts.
        </Paragraph>

        <ArticleList
          items={[
            "Whether both your nationality and Oman residency are accepted.",
            "Whether an Oman-based personal bank account can be used for funding.",
            "Which regulated entity will maintain your account.",
            "Whether moving to another country could affect product eligibility.",
            "How the provider handles updated residence and tax information.",
            "Whether English-language support and account statements are available.",
          ]}
        />

        <Note title="Account access after relocation">
          A change of country of residence may
          require additional verification or a
          different account entity. Regulatory
          protections and product conditions can
          change when the relevant jurisdiction changes.
        </Note>
      </ArticleSection>

      {/* =====================================================
          DEPOSITS AND WITHDRAWALS
      ===================================================== */}

      <ArticleSection
        id="funding-withdrawals"
        eyebrow="Oman funding options"
        title="Forex broker deposits and withdrawals in Oman"
      >
        <Paragraph>
          Funding an international trading account
          from Oman can involve a local bank,
          a payment processor, an overseas receiving
          institution and one or more currency
          conversions.
        </Paragraph>

        <Paragraph>
          Advertised deposit processing times
          generally describe only part of the
          transaction. Bank approvals, payment
          verification and intermediary charges
          may affect the amount that ultimately
          reaches the trading account.
        </Paragraph>

        <Table
          title="Payment methods relevant to Oman residents"
          headers={[
            "Payment method",
            "Funding considerations",
          ]}
          rows={[
            [
              "International bank transfer",
              "Beneficiary institution, SWIFT charges and correspondent bank fees",
            ],
            [
              "Domestic bank transfer",
              "Availability of an appropriate local beneficiary arrangement",
            ],
            [
              "Visa and Mastercard",
              "Card issuer policies, merchant acceptance and refund conditions",
            ],
            [
              "Apple Pay",
              "Supported card, payment gateway and regional eligibility",
            ],
            [
              "OmanNet",
              "Domestic network and merchant compatibility",
            ],
            [
              "MP-Clear",
              "Supported mobile payment infrastructure and participating institutions",
            ],
            [
              "Electronic wallets",
              "Oman availability, verification and withdrawal arrangements",
            ],
          ]}
        />

        <SubHeading>
          Funding from Bank Muscat and other Oman banks
        </SubHeading>

        <Paragraph>
          Oman residents may hold bank accounts
          with Bank Muscat, National Bank of Oman,
          Sohar International, Bank Dhofar,
          Bank Nizwa or other local institutions.
        </Paragraph>

        <Paragraph>
          Whether a particular forex deposit is
          accepted depends on the institution's
          policies, the payment method, the receiving
          merchant and applicable compliance requirements.
        </Paragraph>

        <Paragraph>
          Do not confuse the ability to make
          international card payments with guaranteed
          acceptance by every overseas financial
          service provider.
        </Paragraph>

        <SubHeading>
          OmanNet and mobile payment compatibility
        </SubHeading>

        <Paragraph>
          OmanNet supports domestic payment
          processing across channels that include
          ATMs, merchant payment terminals and
          electronic payment gateways.
        </Paragraph>

        <Paragraph>
          Oman's payment infrastructure also
          includes mobile payment arrangements
          administered within the Central Bank
          of Oman's national payment framework.
        </Paragraph>

        <Paragraph>
          These facilities do not establish that
          an international trading platform supports
          direct OmanNet or local mobile payments.
          Compatibility must be confirmed through
          the relevant financial institutions.
        </Paragraph>

        <SubHeading>
          What to check before requesting a withdrawal
        </SubHeading>

        <ArticleList
          items={[
            "The permitted withdrawal destination and currency.",
            "Whether completed identity and payment verification is required.",
            "The provider's published withdrawal processing period.",
            "The distinction between broker processing time and bank settlement time.",
            "Possible conversion margins and intermediary fees.",
            "The legal identity of the institution receiving or returning your money.",
          ]}
        />

        <Note
          title="Watch for unexplained withdrawal charges"
          tone="amber"
        >
          Requests for unexpected advance payments
          to release an account balance or fabricated
          profits can indicate financial fraud.
          Verify charges against the official agreement
          and avoid sending money to unidentified
          third-party beneficiaries.
        </Note>
      </ArticleSection>

      {/* =====================================================
          ACCOUNT CURRENCY AND DEPOSITS
      ===================================================== */}

      <ArticleSection
        id="minimum-deposits"
        title="Forex account minimum deposits in Omani rials (OMR)"
      >
        <Paragraph>
          The Central Bank of Oman maintains a fixed
          exchange rate framework of USD 2.6008
          per Omani rial.
        </Paragraph>

        <Paragraph>
          Forex brokers frequently publish their
          minimum account deposits in US dollars.
          For an Oman-based customer, the equivalent
          OMR amount can provide a clearer picture
          of the initial funding requirement.
        </Paragraph>

        {deposits.length > 0 && (
          <Table
            title="Broker minimum deposits in USD and OMR"
            headers={[
              "Broker",
              "Minimum deposit",
              "Approximate OMR",
            ]}
            rows={deposits}
            caption="Conversions use the official reference rate. Actual account requirements vary by entity, account category and funding method."
          />
        )}

        <Table
          title="USD to OMR funding reference"
          headers={[
            "USD amount",
            "OMR equivalent",
          ]}
          rows={[50, 100, 200, 500, 1000, 2500].map(
            (amount) => [
              `$${formatAmount(amount)}`,
              `OMR ${formatOMR(usdToOMR(amount))}`,
            ]
          )}
          caption="Reference conversions rounded to three decimal places. Excludes bank charges and payment conversion margins."
        />

        <SubHeading>
          Funding in OMR versus maintaining an OMR account
        </SubHeading>

        <Paragraph>
          An account funded from an Omani bank
          does not necessarily maintain its balance
          in Omani rials.
        </Paragraph>

        <Paragraph>
          The broker may convert the incoming
          payment into USD, which becomes the
          currency used to calculate account
          equity, margin and realised trading
          profit or loss.
        </Paragraph>

        <Table
          headers={[
            "Currency category",
            "Illustrative arrangement",
          ]}
          rows={[
            [
              "Deposit currency",
              "OMR sent from an Oman-based bank account",
            ],
            [
              "Trading account currency",
              "USD used for balances and margin calculations",
            ],
            [
              "Withdrawal currency",
              "OMR or another supported payment currency",
            ],
          ]}
        />

        <SubHeading>
          Currency conversion can affect trading returns
        </SubHeading>

        <Paragraph>
          As an illustration, OMR 200 corresponds
          to USD 520.16 at the reference exchange
          rate. If an international transfer incurs
          hypothetical total charges of USD 8
          deducted from the incoming amount, only
          USD 512.16 would reach the account.
        </Paragraph>

        <Paragraph>
          This difference is independent of
          forex spreads and trading commissions.
          Actual fees and conversion arrangements
          depend on the provider and payment method.
        </Paragraph>

        <Note title="A minimum deposit is not an appropriate capital estimate">
          Published broker minimums indicate account
          entry requirements, not the amount needed
          to withstand trading losses. Leverage,
          position size and personal financial
          circumstances remain separate considerations.
        </Note>
      </ArticleSection>

      {/* =====================================================
          TRADING COSTS
      ===================================================== */}

      <ArticleSection
        id="trading-costs"
        title="Compare forex spreads, commissions and trading fees in Oman"
      >
        <Paragraph>
          Low-spread forex accounts are often
          advertised using minimum quoted spreads.
          However, the lowest advertised spread
          may only be available under certain
          conditions and does not represent
          the complete cost of an executed trade.
        </Paragraph>

        <Paragraph>
          Raw Spread and Standard accounts can
          use different pricing arrangements.
          Comparing their total monetary costs
          requires the same financial instrument,
          position size and comparable execution
          conditions.
        </Paragraph>

        <SubHeading>
          How much narrower must a raw spread be?
        </SubHeading>

        <Paragraph>
          Consider a hypothetical EUR/USD Raw Spread
          account with a round-turn commission of
          USD 7 per standard lot. A Standard account
          charges no separate commission.
        </Paragraph>

        <Paragraph>
          With a standard-lot pip value of USD 10,
          the Raw Spread account would need a
          spread that is at least 0.7 pips narrower
          to offset the commission, assuming
          identical execution and other costs.
        </Paragraph>

        <Table
          title="Illustrative forex cost break-even"
          headers={[
            "Cost component",
            "Standard",
            "Raw Spread",
          ]}
          rows={[
            ["EUR/USD spread", "1.1 pips", "0.4 pips"],
            ["Spread cost", "$11.00", "$4.00"],
            ["Round-turn commission", "$0.00", "$7.00"],
            ["Total direct trading cost", "$11.00", "$11.00"],
            [
              "Approximate cost in OMR",
              `OMR ${formatOMR(usdToOMR(11))}`,
              `OMR ${formatOMR(usdToOMR(11))}`,
            ],
          ]}
          caption="Hypothetical one-standard-lot example. Assumes a USD 10 pip value. Excludes financing, slippage and account funding costs."
        />

        <Paragraph>
          Both accounts have the same illustrative
          direct trading cost despite the substantial
          difference in advertised spreads.
          A different commission structure or spread
          level would change the result.
        </Paragraph>

        <Paragraph>
          For a more detailed comparison, explore
          our guide to{" "}
          <InternalLink href="/en/articles/standard-vs-raw-spread">
            Standard vs Raw Spread forex accounts
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          Additional forex and CFD trading costs
        </SubHeading>

        <Table
          headers={[
            "Cost",
            "Potential account impact",
          ]}
          rows={[
            [
              "Overnight financing",
              "Charges or credits associated with holding eligible contracts beyond the daily rollover",
            ],
            [
              "Slippage",
              "Difference between requested and executed transaction prices",
            ],
            [
              "Currency conversion",
              "Potential costs of moving between OMR and the account currency",
            ],
            [
              "Administrative charges",
              "Account- or product-specific charges under contractual conditions",
            ],
            [
              "Withdrawal charges",
              "Possible fees applied by the broker, payment provider or bank",
            ],
          ]}
        />

        <Paragraph>
          High-frequency trading can make small
          transaction cost differences more significant.
          Longer holding periods may increase the
          relevance of financing charges.
        </Paragraph>

        <Paragraph>
          Use our{" "}
          <InternalLink href="/en/tools/pip-calculator">
            pip value calculator
          </InternalLink>{" "}
          and{" "}
          <InternalLink href="/en/tools/profit-calculator">
            trading profit calculator
          </InternalLink>{" "}
          to understand how position size affects
          monetary exposure.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          TRADING PLATFORMS
      ===================================================== */}

      <ArticleSection
        id="trading-platforms"
        title="Best forex trading platforms in Oman"
      >
        <Paragraph>
          Trading platform availability is another
          important distinction between international
          forex brokers. A provider may offer its
          own application alongside third-party
          technologies, with different account types
          available on different platforms.
        </Paragraph>

        <Table
          title="Popular forex platform features"
          headers={[
            "Trading platform",
            "Features to investigate",
          ]}
          rows={[
            [
              "MetaTrader 4 (MT4)",
              "Forex charting, custom indicators and Expert Advisors",
            ],
            [
              "MetaTrader 5 (MT5)",
              "Multi-asset capabilities, additional order functionality and analytical tools",
            ],
            [
              "cTrader",
              "Charting, order management and available execution-related features",
            ],
            [
              "TradingView",
              "Charting and analysis, with live trading where broker integration is available",
            ],
            [
              "Broker-owned platforms",
              "Account administration, trading alerts, reporting and integrated workflows",
            ],
          ]}
        />

        <SubHeading>
          Trading platform considerations for Oman residents
        </SubHeading>

        <Paragraph>
          Traders based in Oman may follow
          European markets around midday and
          US markets during the afternoon
          and evening. Useful platform features
          include market notifications, clear
          instrument schedules and accessible
          margin information.
        </Paragraph>

        <ArticleList
          items={[
            "Accurate contract specifications and trading session information.",
            "Clear margin and free-margin calculations.",
            "Financial news and economic event notifications.",
            "Support for the required order types and risk-management controls.",
            "Access to downloadable statements and transaction history.",
            "Reliable English-language account administration.",
            "Demonstration environments for understanding platform mechanics.",
          ]}
        />

        <SubHeading>
          Why MetaTrader server time can differ from Oman time
        </SubHeading>

        <Paragraph>
          Brokers may use server time settings
          that differ from Oman's UTC+4 time zone.
          Consequently, daily candle closing times
          and historical chart timestamps may not
          match the local time displayed on
          a trader's device.
        </Paragraph>

        <Paragraph>
          Check the provider's server time and
          instrument session information when
          evaluating trading schedules or comparing
          technical analysis across platforms.
        </Paragraph>

        <Paragraph>
          Read our{" "}
          <InternalLink href="/en/articles/mt5-vs-ctrader">
            MT5 vs cTrader platform comparison
          </InternalLink>{" "}
          for more information on their differences.
        </Paragraph>

        <Note title="Trading technology is not a financial license">
          MetaTrader, cTrader and other established
          software can be used by different types
          of financial service providers. The
          regulatory status of the institution
          providing your account must be verified
          separately.
        </Note>
      </ArticleSection>

      {/* =====================================================
          ISLAMIC TRADING ACCOUNTS
      ===================================================== */}

      <ArticleSection
        id="islamic-accounts"
        title="Islamic forex brokers and swap-free accounts in Oman"
      >
        <Paragraph>
          Islamic account availability is a
          relevant consideration for many Oman-based
          traders. Forex brokers commonly describe
          eligible arrangements as swap-free
          accounts, referring to changes in
          conventional overnight swap treatment.
        </Paragraph>

        <Paragraph>
          Account conditions can differ considerably.
          Some providers limit the instruments
          covered by the arrangement, introduce
          alternative administrative charges or
          apply special eligibility restrictions.
        </Paragraph>

        <Table
          headers={[
            "Swap-free feature",
            "Questions to ask",
          ]}
          rows={[
            [
              "Account eligibility",
              "Is the arrangement available under the entity accepting Oman residents?",
            ],
            [
              "Forex instruments",
              "Which currency pairs are included?",
            ],
            [
              "Gold and oil",
              "Do commodity positions have different financing arrangements?",
            ],
            [
              "Holding period",
              "Can charges apply after a specified period?",
            ],
            [
              "Administration fees",
              "Are alternative overnight or position-related charges applied?",
            ],
            [
              "Eligibility changes",
              "What circumstances allow the provider to modify the account status?",
            ],
          ]}
        />

        <SubHeading>
          What happens when positions remain open overnight?
        </SubHeading>

        <Paragraph>
          A swap-free forex account may follow
          a different schedule from a swap-free
          gold or commodity account. The timing,
          calculation method and basis of any
          alternative charges should be established
          before comparing providers.
        </Paragraph>

        <Paragraph>
          Understand conventional overnight charges
          through our explanation of{" "}
          <InternalLink href="/en/articles/forex-swap-fees-calculation">
            how forex swap fees are calculated
          </InternalLink>
          .
        </Paragraph>

        <Note title="Swap-free does not necessarily mean fee-free">
          Spreads, commissions, currency conversion
          margins and administrative charges may
          remain applicable. An Islamic account
          label does not independently establish
          religious compliance, and this guide
          does not provide a religious ruling.
        </Note>
      </ArticleSection>

      {/* =====================================================
          AVAILABLE MARKETS
      ===================================================== */}

      <ArticleSection
        id="available-markets"
        eyebrow="Global forex and CFD markets"
        title="Trading forex, gold, oil and US indices from Oman"
      >
        <Paragraph>
          International forex and CFD platforms
          may provide access to a variety of
          financial markets through a single
          trading account.
        </Paragraph>

        <Paragraph>
          However, a provider's forex pricing
          conditions may differ substantially
          from those applied to precious metals,
          energy products or equity index contracts.
        </Paragraph>

        <Table
          title="Common international trading markets"
          headers={[
            "Market",
            "Examples",
            "Key trading considerations",
          ]}
          rows={[
            [
              "Forex",
              "EUR/USD, GBP/USD, USD/JPY",
              "Currency volatility, spread and financing",
            ],
            [
              "Precious metals",
              "XAU/USD, XAG/USD",
              "Contract size, margin and monetary spread cost",
            ],
            [
              "Energy",
              "Brent, WTI, natural gas",
              "Price benchmark, contract rollover and market hours",
            ],
            [
              "US equity indices",
              "US30, US500, NAS100",
              "Index specifications, leverage and US market sessions",
            ],
            [
              "International shares",
              "US and European companies",
              "Direct ownership versus share derivatives",
            ],
          ]}
        />

        <SubHeading>
          Forex trading and the Omani rial's US dollar peg
        </SubHeading>

        <Paragraph>
          Oman's exchange rate framework maintains
          a fixed reference relationship between
          the Omani rial and US dollar.
        </Paragraph>

        <Paragraph>
          Nevertheless, major currency pairs
          traded through international platforms
          fluctuate according to monetary policy,
          economic developments and broader
          market conditions.
        </Paragraph>

        <Paragraph>
          Holding a USD-denominated forex account
          funded from OMR therefore does not
          remove the financial risks associated
          with leveraged currency trading.
        </Paragraph>

        <SubHeading>
          Oman crude oil vs Brent and WTI
        </SubHeading>

        <Paragraph>
          Energy markets are particularly relevant
          to the Sultanate's economy, but the
          oil price displayed on a retail trading
          platform may reference a benchmark
          different from Oman crude.
        </Paragraph>

        <Paragraph>
          Gulf Mercantile Exchange lists a
          dedicated Oman crude oil futures
          contract with its own specifications
          and price discovery arrangements.
          Retail oil CFDs commonly reference
          Brent or West Texas Intermediate instead.
        </Paragraph>

        <Table
          title="Understanding oil price references"
          headers={[
            "Oil product",
            "Underlying reference",
          ]}
          rows={[
            [
              "GME Oman crude",
              "The dedicated Oman crude oil futures benchmark",
            ],
            [
              "Brent",
              "An international crude oil pricing benchmark",
            ],
            [
              "WTI",
              "A major US crude oil pricing benchmark",
            ],
            [
              "Retail oil CFD",
              "Provider-specified benchmark or underlying contract",
            ],
          ]}
        />

        <Paragraph>
          A position labelled simply as oil
          or crude on a trading platform should
          therefore not automatically be interpreted
          as exposure to Oman crude prices.
        </Paragraph>

        <Paragraph>
          Review the underlying benchmark,
          contract specifications, expiry or
          rollover conditions and margin
          requirements before comparing oil
          trading products.
        </Paragraph>

        <SubHeading>
          Gold trading costs in Oman
        </SubHeading>

        <Paragraph>
          XAU/USD contracts allow exposure to
          international gold price movements
          without necessarily providing ownership
          of physical bullion.
        </Paragraph>

        <Paragraph>
          Gold trading costs should be compared
          in monetary terms rather than relying
          solely on point or pip counts, because
          brokers can use different quotation
          precision and contract specifications.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <InternalLink href="/en/articles/gold-spread-trading-costs">
            gold spread and trading costs guide
          </InternalLink>{" "}
          explains how gold position sizes,
          spreads and commissions affect the
          total cost of a transaction.
        </Paragraph>

        <SubHeading>
          US index trading during the Oman evening
        </SubHeading>

        <Paragraph>
          Oman's position within the UTC+4
          time zone places the regular American
          stock market session in the late
          afternoon and evening.
        </Paragraph>

        <Paragraph>
          Residents following the Dow Jones
          or S&P 500 should distinguish the
          official underlying stock market
          session from the extended trading
          hours offered by certain index CFDs.
        </Paragraph>

        <Paragraph>
          For additional educational information,
          see our{" "}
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
        id="market-hours"
        title="Forex and US stock market trading hours in Oman"
      >
        <Paragraph>
          Oman follows Gulf Standard Time
          (UTC+4) throughout the year.
          Unlike the United States and the
          United Kingdom, Oman does not
          observe daylight saving time.
        </Paragraph>

        <Paragraph>
          International market sessions can
          therefore move by one hour relative
          to Muscat when overseas markets
          change their seasonal clocks.
        </Paragraph>

        <Table
          title="Forex market sessions in Oman local time"
          headers={[
            "Trading session",
            "Daylight saving period",
            "Standard time period",
          ]}
          rows={[
            [
              "London session",
              "11:00 am – 8:00 pm",
              "12:00 pm – 9:00 pm",
            ],
            [
              "New York session",
              "4:00 pm – 1:00 am",
              "5:00 pm – 2:00 am",
            ],
            [
              "Weekly forex opening",
              "Monday, 1:00 am",
              "Monday, 2:00 am",
            ],
            [
              "Weekly forex closing",
              "Saturday, 1:00 am",
              "Saturday, 2:00 am",
            ],
          ]}
          caption="Indicative forex session times. London and New York change clocks on different dates. Individual broker schedules may vary."
        />

        <SubHeading>
          When does the US stock market open in Oman?
        </SubHeading>

        <Table
          headers={[
            "US trading period",
            "NYSE opening",
            "NYSE closing",
          ]}
          rows={[
            [
              "US daylight saving time",
              "5:30 pm",
              "12:00 midnight",
            ],
            [
              "US standard time",
              "6:30 pm",
              "1:00 am next day",
            ],
          ]}
          caption="Regular NYSE equity session converted into Oman local time. Holidays and early closing schedules may differ."
        />

        <SubHeading>
          Best time to monitor international market activity
        </SubHeading>

        <Paragraph>
          European and North American trading
          hours overlap during the afternoon
          and evening in Oman. This period
          frequently features increased activity
          in major forex pairs and international
          commodities.
        </Paragraph>

        <Paragraph>
          Higher market activity does not guarantee
          profitable opportunities or consistently
          narrow spreads. US employment releases,
          inflation announcements and monetary
          policy decisions can lead to rapid
          repricing and uncertain execution.
        </Paragraph>

        <Paragraph>
          Gold, crude oil and index CFDs may
          also have daily trading interruptions
          or maintenance periods that differ
          from general forex market hours.
        </Paragraph>

        <Paragraph>
          For comparison, Muscat Stock Exchange
          normally operates Sunday through Thursday,
          with continuous trading from 10:00 am
          until 2:45 pm and closing stages ending
          at 3:00 pm.
        </Paragraph>

        <Paragraph>
          Use our{" "}
          <InternalLink href="/en/tools/market-hours">
            global market hours tool
          </InternalLink>{" "}
          and{" "}
          <InternalLink href="/en/articles/new-york-forex-session">
            New York forex session guide
          </InternalLink>{" "}
          to follow international trading schedules.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          OMAN TAXATION
      ===================================================== */}

      <ArticleSection
        id="taxation"
        eyebrow="Tax planning and financial records"
        title="Forex trading tax in Oman: what changes in 2028?"
      >
        <Paragraph>
          Oman has introduced a personal income
          tax framework under Royal Decree
          No. 56/2025, scheduled to become
          effective at the beginning of 2028.
        </Paragraph>

        <Paragraph>
          This development is relevant to
          investors and traders researching
          financial account arrangements during
          2027. Historical descriptions of
          Oman's tax environment should not
          automatically be applied to future
          tax periods.
        </Paragraph>

        <Table
          title="Oman's personal income tax framework"
          headers={[
            "Tax provision",
            "Overview",
          ]}
          rows={[
            [
              "Royal Decree",
              "56/2025",
            ],
            [
              "Scheduled effective date",
              "1 January 2028",
            ],
            [
              "Annual gross income threshold",
              "OMR 42,000 for relevant income categories under the law",
            ],
            [
              "Tax rate",
              "5% of taxable income",
            ],
            [
              "Exemptions and deductions",
              "Subject to the provisions and conditions of the applicable legislation",
            ],
          ]}
          caption="General information based on the Oman Tax Authority's published personal income tax framework."
        />

        <SubHeading>
          Will leveraged forex gains be taxable?
        </SubHeading>

        <Paragraph>
          The existence of a personal income
          tax rate does not establish that
          every gain from forex or CFD trading
          will automatically be taxed at that rate.
        </Paragraph>

        <Paragraph>
          The relevant treatment may depend on
          income classification, residency,
          whether the activity is personal
          or commercial, and the applicable
          exemptions and implementing rules.
        </Paragraph>

        <Paragraph>
          Future official guidance should be
          reviewed carefully before applying
          the tax framework to a particular
          trading account or product.
        </Paragraph>

        <SubHeading>
          Tax considerations for expatriates in Oman
        </SubHeading>

        <Paragraph>
          An expatriate may maintain tax
          obligations or financial reporting
          responsibilities outside Oman.
          The applicable rules can depend on
          residence, citizenship where relevant,
          sources of income and other connections
          to foreign jurisdictions.
        </Paragraph>

        <Paragraph>
          Funding a broker account from Oman
          or withdrawing profits into an
          Omani bank account does not
          independently determine where those
          profits are taxable.
        </Paragraph>

        <Note title="Maintain complete financial account records">
          Keep annual broker statements, transaction
          history, realised profit and loss records,
          overnight financing details and currency
          conversion information. Consult the Oman
          Tax Authority and an appropriately qualified
          tax professional regarding individual
          obligations and the rules applicable from 2028.
        </Note>
      </ArticleSection>

      {/* =====================================================
          INVESTOR PROTECTION
      ===================================================== */}

      <ArticleSection
        id="investor-protection"
        eyebrow="Financial safety and broker verification"
        title="Forex investor protection and avoiding scam brokers in Oman"
      >
        <Paragraph>
          Oman's Financial Services Authority
          launched a public awareness campaign
          in April 2026 addressing unauthorised
          securities platforms and financial fraud.
        </Paragraph>

        <Paragraph>
          Its investor protection resources help
          the public distinguish regulated financial
          institutions from entities that claim
          to offer investment services without
          the necessary permissions.
        </Paragraph>

        <SubHeading>
          Check who actually holds your money
        </SubHeading>

        <Table
          headers={[
            "Protection feature",
            "What to verify",
          ]}
          rows={[
            [
              "Client money segregation",
              "Applicable custody and client money requirements",
            ],
            [
              "Negative balance protection",
              "Whether it applies to the entity, product and client category",
            ],
            [
              "Margin requirements",
              "Account leverage rules and liquidation conditions",
            ],
            [
              "Compensation arrangements",
              "Whether an applicable scheme exists and who qualifies",
            ],
            [
              "Insolvency procedures",
              "Client rights if the financial institution fails",
            ],
            [
              "Dispute resolution",
              "The authority or independent body responsible for eligible complaints",
            ],
          ]}
        />

        <Paragraph>
          These protections are determined by
          the rules and contractual conditions
          applicable to the account. They
          should not be assumed to apply
          uniformly across every subsidiary
          of an international brokerage group.
        </Paragraph>

        <SubHeading>
          Warning signs of fraudulent trading platforms
        </SubHeading>

        <ArticleList
          items={[
            "Guaranteed investment returns or promises of risk-free forex profits.",
            "Claims of an Oman FSA license without verifiable legal entity details.",
            "Use of another company's registration or regulatory reference number.",
            "Payment requests directed to private individuals or unrelated recipients.",
            "Pressure to make additional deposits to recover previous funds.",
            "Unexpected advance charges supposedly required to release withdrawals.",
            "Requests for bank passwords, one-time codes or remote device access.",
          ]}
        />

        <Paragraph>
          Our guide to{" "}
          <InternalLink href="/en/articles/how-to-detect-scam-brokers">
            identifying fraudulent forex brokers
          </InternalLink>{" "}
          explains common methods used to
          imitate legitimate trading companies.
        </Paragraph>

        <SubHeading>
          How to make a financial complaint in Oman
        </SubHeading>

        <Paragraph>
          Customers dealing with institutions
          supervised by Oman's Financial Services
          Authority may have access to its
          official complaint procedures, subject
          to jurisdiction and eligibility.
        </Paragraph>

        <Paragraph>
          An overseas forex account may instead
          fall under the complaint mechanism
          applicable to the contracting entity's
          foreign jurisdiction.
        </Paragraph>

        <ArticleList
          items={[
            "Retain the complete customer agreement and account statements.",
            "Preserve bank transfer confirmations and payment receipts.",
            "Record the details of the disputed transaction.",
            "Keep written communication with the institution.",
            "Identify the relevant regulator and complaint procedure.",
          ]}
        />

        <Paragraph>
          See our guide to{" "}
          <InternalLink href="/en/articles/how-to-file-forex-broker-complaint">
            filing a complaint against a forex broker
          </InternalLink>{" "}
          for additional information about
          preparing supporting documentation.
        </Paragraph>

        <SubHeading>
          Understanding margin and leveraged exposure
        </SubHeading>

        <Paragraph>
          An appropriately authorised broker
          does not remove the risks associated
          with leveraged financial products.
          Small adverse market movements may
          produce substantial losses relative
          to the margin used to open a position.
        </Paragraph>

        <Paragraph>
          Trading calculators can illustrate
          how position size, leverage and price
          changes affect financial exposure.
          They cannot guarantee execution prices
          or prevent losses.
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
          Learn more through our{" "}
          <InternalLink href="/en/articles/high-leverage-trading-risks">
            high-leverage trading risk guide
          </InternalLink>{" "}
          and{" "}
          <InternalLink href="/en/learn-trading">
            trading education centre
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

    </CountryLayout>
  );
}