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
   INDONESIA — ENGLISH COUNTRY PAGE V2
   Preserve existing published English SEO
========================================================= */

export const INDONESIA_EN_TITLE =
  "Best Forex Brokers in Indonesia 2027";

export const INDONESIA_EN_DOCUMENT_TITLE =
  "Best Forex Brokers in Indonesia 2027 | Broker Alarab";

export const INDONESIA_EN_DESCRIPTION =
  "Compare the best forex brokers in Indonesia for 2027. Review regulation, trading accounts, spreads, fees, platforms, minimum deposits and local payment methods.";

export const INDONESIA_EN_UPDATED = "2026-12-27";

/*
 * Illustrative conversion rate only.
 * Not a live exchange rate or broker funding quote.
 */
const ILLUSTRATIVE_IDR_RATE = 18400;

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const CONTENTS = [
  {
    id: "top-brokers",
    label: "Best forex brokers in Indonesia",
  },
  {
    id: "compare-accounts",
    label: "Compare forex trading accounts",
  },
  {
    id: "choosing-broker",
    label: "How to choose a forex broker",
  },
  {
    id: "forex-regulation",
    label: "Forex trading regulation in Indonesia",
  },
  {
    id: "local-vs-international",
    label: "Local vs international forex brokers",
  },
  {
    id: "idr-accounts",
    label: "IDR trading accounts and currency conversion",
  },
  {
    id: "deposit-withdrawal",
    label: "Local deposits and withdrawals",
  },
  {
    id: "minimum-deposit",
    label: "Minimum deposits in Indonesian rupiah",
  },
  {
    id: "trading-costs",
    label: "Spreads, commissions and trading costs",
  },
  {
    id: "trading-platforms",
    label: "Best forex trading platforms",
  },
  {
    id: "available-markets",
    label: "Forex, gold and international markets",
  },
  {
    id: "trading-hours",
    label: "Trading hours in WIB, WITA and WIT",
  },
  {
    id: "islamic-accounts",
    label: "Islamic and swap-free accounts",
  },
  {
    id: "opening-account",
    label: "Opening a forex trading account",
  },
  {
    id: "forex-tax",
    label: "Forex trading taxes in Indonesia",
  },
  {
    id: "broker-safety",
    label: "Broker safety and scam prevention",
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
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 2,
  }).format(value);
}

function formatIDR(value: number) {
  return `Rp ${new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 0,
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
    name: "Bank Indonesia — Financial Market Licensing Register",
    url: "https://www.bi.go.id/id/layanan/informasi-perizinan/pasar-keuangan/default.aspx",
    description:
      "Official information concerning financial market institutions, licensing categories and regulatory permissions within the authority's jurisdiction.",
  },
  {
    name: "Bank Indonesia — Regulation No. 26 of 2025",
    url: "https://www.bi.go.id/id/publikasi/peraturan/Pages/PADG_262025.aspx",
    description:
      "Regulatory framework for financial derivatives with underlying money market and foreign exchange products, including transitional regulatory arrangements.",
  },
];

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQS = [
  {
    question:
      "What are the best forex brokers in Indonesia in 2027?",
    answer:
      "The most suitable forex broker depends on the legal entity providing the account, applicable regulatory permissions, trading costs, available platforms and funding arrangements. Indonesian traders should pay particular attention to local payment compatibility, currency conversion charges and withdrawal conditions. The comparison above provides a starting point for researching these differences.",
  },
  {
    question:
      "Is forex trading legal in Indonesia?",
    answer:
      "Indonesia regulates financial activities according to the product, service provider and applicable permissions. Currency exchange, regulated financial derivatives and offshore leveraged forex accounts are not necessarily subject to identical rules. A foreign broker accepting Indonesian residents does not automatically establish that its services are authorised locally.",
  },
  {
    question:
      "Is forex trading regulated by BAPPEBTI or Bank Indonesia?",
    answer:
      "Indonesia transferred regulatory responsibility for financial derivatives linked to money market and foreign exchange products to Bank Indonesia on January 10, 2025. BAPPEBTI retains responsibilities within its commodity futures jurisdiction. Traders should verify current authorisation rather than relying exclusively on historical BAPPEBTI references.",
  },
  {
    question:
      "Does OJK regulate forex brokers in Indonesia?",
    answer:
      "OJK supervises financial activities within its statutory mandate, including specified financial derivatives linked to securities and digital financial assets. Bank Indonesia is responsible for derivatives based on money market and foreign exchange products within its jurisdiction. The applicable authority depends on the activity and product.",
  },
  {
    question:
      "Can Indonesian residents open accounts with international forex brokers?",
    answer:
      "Some international brokerage groups accept applications from Indonesian residents, subject to eligibility, identity verification, geographic restrictions and applicable regulations. Acceptance by a provider does not establish local authorisation. Traders should verify whether the proposed service is permitted before opening or funding an account.",
  },
  {
    question:
      "Can I open a forex trading account in Indonesian rupiah?",
    answer:
      "IDR account availability depends on the broker and contracting entity. Some providers accept payments originating in rupiah but convert the money into USD or another supported base currency. An IDR deposit option is therefore not necessarily the same as an IDR-denominated trading account.",
  },
  {
    question:
      "Can I deposit money using BCA, Mandiri, BRI or BNI?",
    answer:
      "Local bank transfer availability depends on the broker, payment processor, participating bank and applicable restrictions. Having an account with an Indonesian bank does not guarantee that payments to every international forex broker will be accepted.",
  },
  {
    question:
      "Do forex brokers in Indonesia accept DANA, OVO, GoPay or QRIS?",
    answer:
      "These are payment services or payment arrangements used in Indonesia. Compatibility with a specific forex broker must be confirmed separately. Traders should also verify withdrawal availability and whether the payment recipient is authorised to collect funds for the contracting entity.",
  },
  {
    question:
      "What is the minimum deposit for forex trading in Indonesia?",
    answer:
      "Minimum deposits vary according to the broker, trading account and payment method. A low account-opening requirement does not establish that the amount is sufficient for a particular trading strategy. Currency conversion and margin requirements should also be considered.",
  },
  {
    question:
      "How much is a $100 forex deposit in Indonesian rupiah?",
    answer:
      "Using an illustrative exchange rate of Rp 18,400 per US dollar, $100 would equal approximately Rp 1,840,000. Actual payment costs depend on the prevailing exchange rate, bank charges and the broker's conversion arrangements.",
  },
  {
    question:
      "What is the difference between fixed-rate and floating-rate forex accounts?",
    answer:
      "Some Indonesian trading arrangements use an agreed conversion rate for calculating certain USD-linked balances or transactions, while others use prevailing market exchange rates. Fixed-rate conversion does not necessarily remove currency risk or guarantee lower funding costs. The calculation rules for deposits, withdrawals and profits should be reviewed.",
  },
  {
    question:
      "Are Islamic forex accounts available in Indonesia?",
    answer:
      "Some brokerage entities offer swap-free account arrangements for eligible traders. Instrument restrictions, holding periods and alternative administrative charges may apply. A swap-free account is not by itself proof that every transaction or underlying product complies with Islamic financial principles.",
  },
  {
    question:
      "Can Indonesian traders trade gold through forex brokers?",
    answer:
      "Some brokerage platforms offer gold derivatives, frequently identified as XAU/USD. These products normally provide exposure to gold prices rather than ownership of physical gold. Availability and regulatory treatment depend on the provider, entity and specific contract.",
  },
  {
    question:
      "When does the London forex session open in Jakarta?",
    answer:
      "Under commonly used forex session conventions, London opens at approximately 3:00 pm WIB during UK standard time and 2:00 pm WIB during UK daylight saving time. Indonesia does not make seasonal daylight saving adjustments.",
  },
  {
    question:
      "When does the forex market open on Monday in Indonesia?",
    answer:
      "The international retail forex trading week commonly begins at approximately 5:00 am Monday in Jakarta during US standard time and 4:00 am during US daylight saving time. Exact opening times depend on the broker, product and holiday schedule.",
  },
  {
    question:
      "Is forex trading income taxable in Indonesia?",
    answer:
      "Indonesian tax residents may have reporting obligations concerning domestic and foreign-source income. The treatment of trading profits depends on residency, income classification, applicable exemptions and the nature of the financial product. Consult the Directorate General of Taxes or a qualified Indonesian tax professional.",
  },
  {
    question:
      "How can I verify a forex broker's licence in Indonesia?",
    answer:
      "Identify the exact legal entity providing the account and check the current register maintained by the authority responsible for the relevant product. Compare the company's name, authorisation status, permitted activities and website with the customer agreement. Historical registration information or an overseas licence is not sufficient evidence of current local authorisation.",
  },
];

/* =========================================================
   INDONESIA ENGLISH COUNTRY PAGE
========================================================= */

export default async function IndonesiaEnglishPage() {
  const data = await getCountryV2Data("indonesia");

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
      `$${formatUSD(broker.min_deposit!)}`,
      formatIDR(
        broker.min_deposit! * ILLUSTRATIVE_IDR_RATE
      ),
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
    "https://brokeralarab.com/en/best-brokers/indonesia";

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl + "#webpage",
        url: pageUrl,
        name: INDONESIA_EN_TITLE,
        description: INDONESIA_EN_DESCRIPTION,
        inLanguage: "en-ID",
        dateModified: INDONESIA_EN_UPDATED,
        spatialCoverage: {
          "@type": "Country",
          name: "Indonesia",
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: "https://brokeralarab.com/countries/indonesia.webp",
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
            name: "Indonesia",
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
        title: INDONESIA_EN_TITLE,
        description:
          "Compare forex and CFD brokers for Indonesian traders, including regulation, IDR funding, local bank transfers, spreads, minimum deposits and trading platforms. Explore Indonesia's evolving regulatory framework and find practical information on trading accounts, withdrawals and international market access.",
        mobileDescription:
          "Compare forex brokers in Indonesia by regulation, trading fees, IDR funding, platforms and minimum deposits.",
        heroImage: "/countries/indonesia.webp",
        heroImageAlt:
          "Best forex brokers in Indonesia, foreign exchange trading and Indonesian rupiah funding",
        author: "Broker Alarab Editorial Team",
        updatedAt: INDONESIA_EN_UPDATED,
      }}
      contents={contents}
      faqs={FAQS}
      sources={SOURCES}
      riskWarning="Forex and CFD trading carries a high level of financial risk. Leverage can magnify losses, and traders may lose their entire trading capital or more where applicable protections do not exist. Inclusion in this comparison does not establish local regulatory authorisation in Indonesia or guarantee the suitability of a financial product. Verify the contracting entity, current permissions and account conditions before committing funds."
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
        eyebrow="Indonesia forex broker selection"
        title="How to choose the best forex broker in Indonesia"
      >
        <Paragraph>
          For Indonesian traders, choosing a forex broker
          involves several practical decisions that extend
          beyond advertised spreads and leverage. Whether
          you live in Jakarta, Surabaya, Bandung, Bali or
          another part of the country, your experience may
          depend on the legal entity providing the account,
          the availability of local payment channels and
          the cost of moving money between Indonesian
          rupiah and the currency used in your trading account.
        </Paragraph>

        <Paragraph>
          A broker advertising a low minimum deposit may
          become expensive if deposits and withdrawals
          involve unfavourable conversion rates. Similarly,
          an international brokerage group may display
          licences held by several subsidiaries even though
          only one entity is responsible for your account.
        </Paragraph>

        <SubHeading>
          What should Indonesian traders compare?
        </SubHeading>

        <Table
          title="Forex broker comparison criteria for Indonesia"
          headers={[
            "Comparison factor",
            "What to investigate",
          ]}
          rows={[
            [
              "Regulatory status",
              "Current authorisation, contracting entity and permitted financial activities",
            ],
            [
              "Indonesian client eligibility",
              "Residency requirements and availability of the proposed account",
            ],
            [
              "IDR funding",
              "Supported currencies, local payment channels and conversion charges",
            ],
            [
              "Trading costs",
              "Spreads, commissions, financing and execution-related costs",
            ],
            [
              "Withdrawal conditions",
              "Available methods, recipient verification, processing windows and fees",
            ],
            [
              "Trading platforms",
              "Mobile trading, platform reliability and account compatibility",
            ],
            [
              "Local support",
              "Bahasa Indonesia support, operating hours and complaint handling",
            ],
            [
              "Account protection",
              "Client money arrangements, margin rules and applicable legal protections",
            ],
          ]}
        />

        <Paragraph>
          The importance of each factor depends on the
          intended trading activity. Someone researching
          small forex positions may focus on minimum trade
          size and transaction costs, while a more
          experienced trader may examine execution quality,
          spreads during active market sessions and
          commission structures.
        </Paragraph>

        <Paragraph>
          Use our{" "}
          <InternalLink href="/en/brokers">
            forex broker reviews
          </InternalLink>{" "}
          to investigate individual brokerage groups and
          our{" "}
          <InternalLink href="/en/compare">
            broker comparison tool
          </InternalLink>{" "}
          to examine differences between providers.
          Account-specific information is available through
          the{" "}
          <InternalLink href="/en/compare-accounts">
            trading account comparison
          </InternalLink>{" "}
          section.
        </Paragraph>

        <Note title="Country rankings and regulatory status">
          A country rating helps organise information about
          brokers and trading conditions. It should not be
          interpreted as official Indonesian regulatory
          approval, a guarantee of account eligibility or
          protection against trading losses.
        </Note>
      </ArticleSection>

      {/* =====================================================
          FOREX REGULATION
      ===================================================== */}

      <ArticleSection
        id="forex-regulation"
        eyebrow="Indonesian financial regulation"
        title="Is forex trading legal in Indonesia?"
      >
        <Paragraph>
          Indonesia distinguishes between different
          categories of financial services. Ordinary
          foreign currency exchange through authorised
          institutions is not equivalent to leveraged
          forex trading, financial derivatives or contracts
          for difference offered through an online broker.
        </Paragraph>

        <Paragraph>
          The regulatory position of a trading service
          depends on its product structure, the activities
          performed by the provider and the permissions
          applicable to the institution.
        </Paragraph>

        <SubHeading>
          Why forex regulation changed in Indonesia
        </SubHeading>

        <Paragraph>
          Many older broker comparison websites refer
          exclusively to BAPPEBTI when discussing Indonesian
          forex regulation. However, Indonesia has undergone
          a significant restructuring of its financial
          regulatory framework.
        </Paragraph>

        <Paragraph>
          Following Law No. 4 of 2023 on Financial Sector
          Development and Strengthening and Government
          Regulation No. 49 of 2024, responsibilities for
          specified financial derivatives were transferred
          from BAPPEBTI to Bank Indonesia and the Financial
          Services Authority, known as OJK, on January 10,
          2025.
        </Paragraph>

        <Paragraph>
          Bank Indonesia subsequently introduced Regulation
          No. 26 of 2025 covering financial derivatives
          based on money market and foreign exchange
          products. The regulation became effective on
          December 1, 2025 and includes provisions supporting
          the transition from the previous regulatory
          arrangements.
        </Paragraph>

        <Table
          title="Financial regulatory authorities in Indonesia"
          headers={[
            "Authority",
            "Relevant responsibilities",
          ]}
          rows={[
            [
              "Bank Indonesia (BI)",
              "Money market and foreign exchange derivatives within its regulatory mandate",
            ],
            [
              "Otoritas Jasa Keuangan (OJK)",
              "Financial services, specified securities-related derivatives and digital financial assets",
            ],
            [
              "BAPPEBTI",
              "Commodity futures activities within its remaining statutory jurisdiction",
            ],
          ]}
        />

        <SubHeading>
          What does BAPPEBTI registration mean for forex traders?
        </SubHeading>

        <Paragraph>
          BAPPEBTI, formally known as Badan Pengawas
          Perdagangan Berjangka Komoditi, has historically
          played an important role in Indonesia's commodity
          futures and derivatives industry.
        </Paragraph>

        <Paragraph>
          Historical references to BAPPEBTI licences remain
          relevant when examining a company's regulatory
          background. However, following the transfer of
          responsibilities, traders need to verify whether
          the authorisation remains applicable to the
          particular financial activity under the current
          regulatory framework.
        </Paragraph>

        <SubHeading>
          Bank Indonesia and PUVA derivatives
        </SubHeading>

        <Paragraph>
          PUVA refers to Pasar Uang dan Pasar Valuta Asing,
          covering Indonesia's money market and foreign
          exchange market framework.
        </Paragraph>

        <Paragraph>
          Financial derivatives based on these markets
          may fall within Bank Indonesia's regulatory
          responsibilities. Relevant permissions and
          transitional arrangements should be checked
          through official regulatory information rather
          than inferred from a company's previous licence.
        </Paragraph>

        <SubHeading>
          Does an international licence authorise forex trading
          in Indonesia?
        </SubHeading>

        <Paragraph>
          International brokerage groups may hold
          authorisations issued in the United Kingdom,
          Australia, Cyprus or other jurisdictions.
          These licences apply to particular legal entities
          and activities.
        </Paragraph>

        <Paragraph>
          An overseas licence cannot automatically be
          treated as permission to offer regulated
          financial services in Indonesia. A broker's
          international reputation, website accessibility
          or ability to accept an Indonesian address
          does not replace verification of the relevant
          local regulatory requirements.
        </Paragraph>

        <Note
          title="Verify current permissions before funding"
          tone="amber"
        >
          Check the legal name and current authorisation
          of the provider, the financial product involved
          and the rules applicable to Indonesian residents.
          Regulatory responsibilities and transitional
          arrangements may change over time.
        </Note>

        <Paragraph>
          Our{" "}
          <InternalLink href="/en/articles/how-to-verify-forex-broker-license">
            guide to verifying a forex broker's licence
          </InternalLink>{" "}
          explains how to distinguish a registered entity
          from a trading brand and check regulatory
          information independently.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          LOCAL AND INTERNATIONAL BROKERS
      ===================================================== */}

      <ArticleSection
        id="local-vs-international"
        eyebrow="Broker operating models"
        title="Local vs international forex brokers in Indonesia"
      >
        <Paragraph>
          Indonesian traders researching online forex
          services may encounter locally established
          brokerage firms and international brokerage
          groups operating through entities outside
          Indonesia.
        </Paragraph>

        <Paragraph>
          The difference is not limited to the location
          of the broker's headquarters. Account agreements,
          contract specifications, payment arrangements
          and complaint procedures may be substantially
          different.
        </Paragraph>

        <Table
          title="Local and international brokerage considerations"
          headers={[
            "Feature",
            "Local brokerage model",
            "International brokerage model",
          ]}
          rows={[
            [
              "Regulation",
              "Applicable Indonesian permissions",
              "Permissions of the contracting foreign entity; local requirements remain relevant",
            ],
            [
              "Account currency",
              "IDR or USD-linked arrangements may be available",
              "USD and other supported base currencies, depending on the provider",
            ],
            [
              "Funding",
              "Domestic bank or approved payment arrangements may be available",
              "Local or international payment channels, subject to eligibility",
            ],
            [
              "Trading contracts",
              "Product specifications under the relevant local framework",
              "Contract sizes and pricing depend on the foreign entity and account",
            ],
            [
              "Customer service",
              "Local-language support may be available",
              "Support languages and operating hours vary",
            ],
            [
              "Dispute resolution",
              "Applicable Indonesian complaint procedures",
              "Procedures of the relevant entity and jurisdiction",
            ],
          ]}
        />

        <SubHeading>
          Understanding exchanges and clearing institutions
        </SubHeading>

        <Paragraph>
          Locally established brokers may operate within
          arrangements involving Indonesian exchanges and
          clearing institutions, such as the Jakarta Futures
          Exchange (JFX), Indonesia Commodity and Derivatives
          Exchange (ICDX), Kliring Berjangka Indonesia (KBI)
          and Indonesia Clearing House (ICH).
        </Paragraph>

        <Paragraph>
          Exchange or clearing membership is not a
          substitute for the applicable regulatory
          permission. Traders should establish how these
          institutions relate to their particular account,
          contracts, client money arrangements and
          dispute-resolution rights.
        </Paragraph>

        <SubHeading>
          Why contract size matters
        </SubHeading>

        <Paragraph>
          The same currency pair may be available through
          brokers using different contract specifications.
          Two accounts advertising a one-lot trade may not
          necessarily provide identical exposure.
        </Paragraph>

        <Paragraph>
          Compare the number of underlying units, value
          per pip, minimum trade volume and applicable
          commission before comparing advertised spreads.
          A contract with a smaller quoted commission
          is not necessarily cheaper if its exposure
          is different.
        </Paragraph>

        <Note title="Compare equivalent trading exposure">
          Broker comparisons are meaningful when the
          financial product, position size, holding period
          and currency conversion assumptions are
          comparable.
        </Note>
      </ArticleSection>

      {/* =====================================================
          IDR ACCOUNT CURRENCIES
      ===================================================== */}

      <ArticleSection
        id="idr-accounts"
        eyebrow="Indonesian rupiah trading"
        title="Forex brokers with IDR accounts and rupiah funding"
      >
        <Paragraph>
          Currency conversion deserves particular
          attention in Indonesia because many traders
          receive their income, hold savings and pay
          everyday expenses in Indonesian rupiah,
          while international forex accounts commonly
          use US dollars or another supported currency.
        </Paragraph>

        <Paragraph>
          The ability to deposit in rupiah does not
          necessarily mean that a trading account is
          denominated in IDR.
        </Paragraph>

        <Table
          title="Common currency arrangements for Indonesian traders"
          headers={[
            "Account arrangement",
            "How it works",
          ]}
          rows={[
            [
              "IDR base currency",
              "Account balances and applicable calculations are maintained in rupiah",
            ],
            [
              "USD account with IDR funding",
              "Rupiah payments are converted into US dollars before or when credited",
            ],
            [
              "Fixed-rate conversion",
              "An agreed conversion rate is used for specified transactions or calculations",
            ],
            [
              "Floating-rate conversion",
              "Conversion is based on a prevailing exchange rate under the provider's terms",
            ],
            [
              "Foreign currency bank funding",
              "Funds are transferred using a supported foreign currency account",
            ],
          ]}
        />

        <SubHeading>
          Fixed exchange rates vs floating exchange rates
        </SubHeading>

        <Paragraph>
          Some Indonesian brokerage models advertise
          fixed conversion arrangements for USD-linked
          trading accounts. Under these arrangements,
          specified balances or transactions may be
          calculated using a predetermined rupiah rate.
        </Paragraph>

        <Paragraph>
          Other accounts use floating conversion rates
          that change with market conditions or the
          payment provider's available exchange quote.
        </Paragraph>

        <Paragraph>
          A fixed conversion rate may improve predictability
          for specific calculations, but traders should not
          assume that it applies equally to deposits,
          withdrawals, account valuation and profit
          conversion.
        </Paragraph>

        <SubHeading>
          Example of currency conversion costs
        </SubHeading>

        <Paragraph>
          Suppose an Indonesian trader is comparing a
          $100 deposit under two hypothetical conversion
          arrangements.
        </Paragraph>

        <Table
          title="Illustrative cost of funding a USD account"
          headers={[
            "Funding calculation",
            "Amount in IDR",
          ]}
          rows={[
            [
              "Reference rate: Rp 18,400 per USD",
              "Rp 1.840.000",
            ],
            [
              "Provider rate: Rp 18,650 per USD",
              "Rp 1.865.000",
            ],
            [
              "Additional conversion cost",
              "Rp 25.000",
            ],
          ]}
        />

        <Paragraph>
          In this hypothetical example, the difference
          is approximately 1.36% of the reference
          conversion value, before any separate transfer
          or payment charges.
        </Paragraph>

        <Paragraph>
          Conversion costs can also arise when withdrawing
          funds back into rupiah. A broker advertising
          commission-free deposits may still use a
          conversion rate that differs from an independent
          exchange-rate reference.
        </Paragraph>

        <Note title="Exchange-rate examples are illustrative">
          The rates shown are hypothetical comparison
          values, not live exchange rates or a statement
          of pricing offered by any listed broker.
        </Note>
      </ArticleSection>

      {/* =====================================================
          DEPOSITS AND WITHDRAWALS
      ===================================================== */}

      <ArticleSection
        id="deposit-withdrawal"
        eyebrow="Local payment methods"
        title="Forex deposits and withdrawals in Indonesia"
      >
        <Paragraph>
          Local payment compatibility can be an important
          consideration when comparing forex brokers in
          Indonesia. Traders need to establish not only
          whether they can deposit funds, but also whether
          they can withdraw funds through an appropriate
          payment channel.
        </Paragraph>

        <SubHeading>
          Indonesian bank transfers
        </SubHeading>

        <Paragraph>
          Major domestic banks include Bank Central Asia
          (BCA), Bank Mandiri, Bank Rakyat Indonesia (BRI)
          and Bank Negara Indonesia (BNI).
        </Paragraph>

        <Paragraph>
          Depending on the brokerage entity and authorised
          payment arrangements, domestic transfers or
          virtual account payment instructions may be
          available.
        </Paragraph>

        <Paragraph>
          The presence of a local bank account in a
          payment instruction does not establish that
          the recipient is financially regulated or
          authorised to collect client funds.
        </Paragraph>

        <Table
          title="Payment methods relevant to Indonesian traders"
          headers={[
            "Payment method",
            "Important considerations",
          ]}
          rows={[
            [
              "BCA bank transfer",
              "Confirm beneficiary identity, transfer compatibility and withdrawal support",
            ],
            [
              "Mandiri, BRI or BNI",
              "Check accepted transfer arrangements and beneficiary details",
            ],
            [
              "Virtual accounts",
              "Verify that the account number comes from the provider's official payment portal",
            ],
            [
              "Bank cards",
              "Card issuer restrictions, currency conversion and refund procedures may apply",
            ],
            [
              "DANA, OVO and GoPay",
              "Merchant compatibility and withdrawal rules must be verified",
            ],
            [
              "QRIS",
              "Availability depends on the authorised merchant and payment arrangement",
            ],
            [
              "International wire transfer",
              "Possible intermediary bank fees, exchange charges and longer processing periods",
            ],
          ]}
        />

        <SubHeading>
          QRIS, mobile wallets and BI-FAST
        </SubHeading>

        <Paragraph>
          QRIS is Indonesia's national standard for
          QR-code payments. Domestic electronic payment
          services and payment infrastructure such as
          BI-FAST form part of Indonesia's broader
          financial payment ecosystem.
        </Paragraph>

        <Paragraph>
          Their presence in Indonesia does not mean every
          global forex broker supports these payment
          channels. An available deposit method should
          also not be assumed to support withdrawals.
        </Paragraph>

        <SubHeading>
          What to check before transferring money
        </SubHeading>

        <ArticleList
          items={[
            "Confirm that the payment method is available to your actual trading account.",
            "Check the full legal name of the payment beneficiary.",
            "Verify whether the payment recipient is the broker or a properly identified payment provider.",
            "Use only payment instructions obtained through official, verified channels.",
            "Review the exchange rate and total amount that will be credited.",
            "Check minimum withdrawal amounts, processing conditions and possible charges.",
            "Establish whether withdrawals must return to the original funding method.",
          ]}
        />

        <SubHeading>
          Why forex withdrawals may be delayed
        </SubHeading>

        <Paragraph>
          A withdrawal can be affected by incomplete
          identity verification, inconsistencies between
          account holder details, payment method rules,
          banking holidays or compliance reviews.
        </Paragraph>

        <Paragraph>
          An internal processing time advertised by a
          broker is not necessarily the total time
          required for funds to reach an Indonesian
          bank account.
        </Paragraph>

        <Note
          title="Avoid unauthorised payment intermediaries"
          tone="amber"
        >
          Do not transfer trading funds to an individual's
          private bank account, an unexplained third party
          or an unverified payment recipient introduced
          through social media.
        </Note>
      </ArticleSection>

      {/* =====================================================
          MINIMUM DEPOSIT
      ===================================================== */}

      <ArticleSection
        id="minimum-deposit"
        eyebrow="Trading capital in rupiah"
        title="Minimum forex deposits in Indonesian rupiah"
      >
        <Paragraph>
          Indonesian traders frequently compare forex
          brokers according to the amount required to
          open an account. International brokers often
          advertise these amounts in US dollars, which
          can make it difficult to compare them directly
          with an IDR-denominated personal budget.
        </Paragraph>

        <Table
          title="Illustrative minimum deposit conversions"
          headers={[
            "Deposit in USD",
            "Approximate IDR equivalent",
          ]}
          rows={[
            ["$5", formatIDR(5 * ILLUSTRATIVE_IDR_RATE)],
            ["$10", formatIDR(10 * ILLUSTRATIVE_IDR_RATE)],
            ["$50", formatIDR(50 * ILLUSTRATIVE_IDR_RATE)],
            ["$100", formatIDR(100 * ILLUSTRATIVE_IDR_RATE)],
            ["$200", formatIDR(200 * ILLUSTRATIVE_IDR_RATE)],
            ["$500", formatIDR(500 * ILLUSTRATIVE_IDR_RATE)],
            ["$1,000", formatIDR(1000 * ILLUSTRATIVE_IDR_RATE)],
          ]}
        />

        {deposits.length > 0 && (
          <>
            <SubHeading>
              Minimum deposits at brokers in our comparison
            </SubHeading>

            <Table
              title="Broker minimum deposit comparison"
              headers={[
                "Forex broker",
                "Minimum deposit in USD",
                "Illustrative IDR equivalent",
              ]}
              rows={deposits}
            />
          </>
        )}

        <Paragraph>
          The converted amounts use an illustrative
          exchange rate of Rp 18,400 per US dollar.
          Actual deposit requirements may differ according
          to the account, payment method, applicable
          entity and exchange rate at the time of funding.
        </Paragraph>

        <SubHeading>
          Are small forex deposits suitable for beginners?
        </SubHeading>

        <Paragraph>
          Low minimum deposit accounts attract traders
          researching forex with limited capital.
          However, the amount required to open an account
          should be distinguished from the amount needed
          to accommodate a position's margin requirements
          and possible losses.
        </Paragraph>

        <Paragraph>
          Minimum position sizes can create significant
          exposure relative to a small account balance.
          A demonstration account allows traders to
          investigate order placement and platform
          functions without funding a live account.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <InternalLink href="/en/tools/margin-calculator">
            forex margin calculator
          </InternalLink>{" "}
          and{" "}
          <InternalLink href="/en/tools/lot-size-calculator">
            lot size calculator
          </InternalLink>{" "}
          illustrate the relationship between position
          volume, margin and financial exposure.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          TRADING COSTS
      ===================================================== */}

      <ArticleSection
        id="trading-costs"
        eyebrow="Account pricing"
        title="Comparing forex spreads, commissions and trading costs"
      >
        <Paragraph>
          When comparing forex brokers in Indonesia,
          traders should evaluate the total cost of
          maintaining and trading an account rather
          than concentrating solely on advertised
          minimum spreads.
        </Paragraph>

        <Paragraph>
          The spread is the difference between the
          applicable bid and ask prices. Some accounts
          incorporate most transaction pricing into
          the spread, while others combine tighter
          spreads with separate commissions.
        </Paragraph>

        <SubHeading>
          Standard accounts vs raw spread accounts
        </SubHeading>

        <Table
          title="Common forex account pricing models"
          headers={[
            "Feature",
            "Standard account",
            "Raw spread account",
          ]}
          rows={[
            [
              "Spread",
              "Commonly includes a broker markup",
              "May be lower under normal market conditions",
            ],
            [
              "Commission",
              "Often included in spread pricing",
              "May be charged separately",
            ],
            [
              "Minimum deposit",
              "Depends on provider and account",
              "Depends on provider and account",
            ],
            [
              "Overnight charges",
              "May apply",
              "May apply",
            ],
            [
              "Execution",
              "Depends on account arrangements",
              "Depends on account arrangements",
            ],
          ]}
        />

        <Paragraph>
          A raw spread account is not automatically
          cheaper. The relationship between spreads,
          commissions and position sizes determines
          the overall transaction cost.
        </Paragraph>

        <SubHeading>
          Example: comparing two forex pricing structures
        </SubHeading>

        <Paragraph>
          Consider two hypothetical accounts for an
          equivalent standard lot position in EUR/USD,
          assuming one pip has a value of $10.
        </Paragraph>

        <Table
          title="Illustrative EUR/USD transaction cost comparison"
          headers={[
            "Pricing component",
            "Account A",
            "Account B",
          ]}
          rows={[
            [
              "Spread",
              "1.2 pips",
              "0.2 pips",
            ],
            [
              "Spread cost",
              "$12",
              "$2",
            ],
            [
              "Round-turn commission",
              "$0",
              "$7",
            ],
            [
              "Illustrative combined cost",
              "$12",
              "$9",
            ],
            [
              "Illustrative IDR equivalent",
              formatIDR(12 * ILLUSTRATIVE_IDR_RATE),
              formatIDR(9 * ILLUSTRATIVE_IDR_RATE),
            ],
          ]}
        />

        <Paragraph>
          This example excludes financing, slippage
          and currency conversion charges. It does
          not represent live quotes or pricing from
          any specific broker.
        </Paragraph>

        <Paragraph>
          For locally structured trading contracts,
          confirm the actual contract size before
          applying standard international pip-value
          assumptions.
        </Paragraph>

        <SubHeading>
          Additional charges to investigate
        </SubHeading>

        <ArticleList
          items={[
            "Currency conversion spreads when funding or withdrawing an account.",
            "Overnight financing and swap charges.",
            "Commissions quoted per side or per completed transaction.",
            "Administrative fees on swap-free accounts.",
            "Inactivity charges where applicable.",
            "Payment processing and intermediary bank fees.",
            "Wider spreads and price slippage during volatile market conditions.",
          ]}
        />

        <Paragraph>
          Read our detailed explanation of{" "}
          <InternalLink href="/en/articles/standard-vs-raw-spread">
            standard vs raw spread accounts
          </InternalLink>{" "}
          and the differences between{" "}
          <InternalLink href="/en/articles/fixed-vs-variable-spread">
            fixed and variable spreads
          </InternalLink>{" "}
          before comparing account pricing structures.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          TRADING PLATFORMS
      ===================================================== */}

      <ArticleSection
        id="trading-platforms"
        eyebrow="Forex platforms and mobile apps"
        title="Best forex trading platforms for Indonesian traders"
      >
        <Paragraph>
          Indonesia's forex traders may access
          international trading software as well as
          platforms developed by locally established
          financial institutions.
        </Paragraph>

        <Paragraph>
          Platform availability depends on the broker,
          the account type, the financial product
          and the legal entity providing access.
        </Paragraph>

        <Table
          title="Forex trading platform comparison"
          headers={[
            "Platform",
            "Main features to evaluate",
          ]}
          rows={[
            [
              "MetaTrader 4",
              "Forex charting, order management and automated trading support",
            ],
            [
              "MetaTrader 5",
              "Multi-asset functionality, charting and expanded analytical tools",
            ],
            [
              "cTrader",
              "Order management, interface features and execution information",
            ],
            [
              "TradingView",
              "Chart analysis and supported broker integrations",
            ],
            [
              "Broker mobile apps",
              "Account management, trading, funding and customer support features",
            ],
          ]}
        />

        <SubHeading>
          Mobile forex trading in Indonesia
        </SubHeading>

        <Paragraph>
          Mobile applications can allow users to monitor
          positions and manage accounts without relying
          on desktop terminals.
        </Paragraph>

        <Paragraph>
          Important considerations include order
          confirmation, account security, visibility of
          trading costs, network interruption handling
          and access to historical transactions.
        </Paragraph>

        <SubHeading>
          Bahasa Indonesia customer support
        </SubHeading>

        <Paragraph>
          Local-language assistance can be useful when
          discussing identity documents, account conditions
          and payment problems.
        </Paragraph>

        <Paragraph>
          Traders should distinguish between an
          Indonesian-language marketing website and
          actual account support provided by the
          company responsible for the financial service.
        </Paragraph>

        <SubHeading>
          Automated trading and copy trading
        </SubHeading>

        <Paragraph>
          Some trading platforms provide automated
          strategies, Expert Advisors or copy trading
          arrangements. Platform availability does not
          establish that these services are appropriate,
          authorised or profitable.
        </Paragraph>

        <Paragraph>
          Copy trading can reproduce both gains and
          losses generated by another strategy.
          Understand how positions are allocated,
          how fees are calculated and whether additional
          permissions apply.
        </Paragraph>

        <Paragraph>
          Explore our explanation of{" "}
          <InternalLink href="/en/articles/what-is-copy-trading">
            how copy trading works
          </InternalLink>{" "}
          for more information about this type of
          trading arrangement.
        </Paragraph>

        <Note title="Trading software is not a regulatory licence">
          The availability of MT4, MT5, cTrader or
          another recognised trading application does
          not establish that a company is authorised
          to provide brokerage services in Indonesia.
        </Note>
      </ArticleSection>

      {/* =====================================================
          AVAILABLE MARKETS
      ===================================================== */}

      <ArticleSection
        id="available-markets"
        eyebrow="Forex and international instruments"
        title="Financial markets available to Indonesian forex traders"
      >
        <Paragraph>
          International trading accounts may provide
          access to currency pairs, precious metals,
          stock index derivatives and other financial
          products.
        </Paragraph>

        <Paragraph>
          Availability depends on the provider's
          permissions, contracting entity and product
          specifications.
        </Paragraph>

        <Table
          title="Markets commonly offered by forex and CFD brokers"
          headers={[
            "Market",
            "Examples",
            "Important consideration",
          ]}
          rows={[
            [
              "Major forex pairs",
              "EUR/USD, GBP/USD, USD/JPY",
              "Spread, pip value and session liquidity",
            ],
            [
              "Gold",
              "XAU/USD",
              "Contract size, execution and volatility",
            ],
            [
              "Silver",
              "XAG/USD",
              "Margin and price fluctuations",
            ],
            [
              "US indices",
              "US30, US100, US500",
              "Underlying index and trading schedule",
            ],
            [
              "Energy markets",
              "WTI and Brent oil",
              "Contract structure and financing costs",
            ],
            [
              "International shares",
              "US and global share CFDs",
              "Derivative exposure rather than share ownership",
            ],
          ]}
        />

        <SubHeading>
          Trading gold from Indonesia
        </SubHeading>

        <Paragraph>
          Gold is commonly researched by retail traders
          considering exposure outside traditional
          currency pairs.
        </Paragraph>

        <Paragraph>
          International brokerage platforms frequently
          identify gold trading contracts using the
          symbol XAU/USD.
        </Paragraph>

        <Paragraph>
          Trading a leveraged gold derivative is different
          from purchasing physical gold through a local
          dealer or using a gold savings product.
          A derivative's value may depend on contract
          specifications, spread, overnight charges
          and leverage.
        </Paragraph>

        <Paragraph>
          Indonesian traders comparing gold accounts
          should establish the number of ounces
          represented by each contract and the effect
          of price movements on their available margin.
        </Paragraph>

        <Paragraph>
          See our guide to{" "}
          <InternalLink href="/en/articles/gold-spread-trading-costs">
            gold spreads and trading costs
          </InternalLink>{" "}
          for a closer examination of pricing.
        </Paragraph>

        <SubHeading>
          USD/IDR and international currency pairs
        </SubHeading>

        <Paragraph>
          Although USD/IDR is particularly relevant
          to Indonesian residents, it may not be
          available through every retail forex
          trading account.
        </Paragraph>

        <Paragraph>
          Exposure to the rupiah can also arise
          indirectly when depositing in IDR and
          maintaining an account balance in USD.
          Changes in exchange rates may alter the
          rupiah value of the account even when
          its USD balance is unchanged.
        </Paragraph>

        <SubHeading>
          Indonesian shares vs international share CFDs
        </SubHeading>

        <Paragraph>
          Investing in companies listed on the
          Indonesia Stock Exchange (IDX) through
          an authorised securities account is
          different from trading international
          share CFDs.
        </Paragraph>

        <Paragraph>
          Share CFDs generally do not provide
          ownership of the underlying company.
          Their legal structure, costs and financial
          exposure should be assessed independently
          of conventional share investing.
        </Paragraph>

        <Paragraph>
          Traders researching US stock index
          derivatives can explore our guide to{" "}
          <InternalLink href="/en/articles/how-to-trade-us30">
            how US30 trading works
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          MARKET HOURS
      ===================================================== */}

      <ArticleSection
        id="trading-hours"
        eyebrow="WIB, WITA and WIT trading sessions"
        title="Forex trading hours in Indonesia"
      >
        <Paragraph>
          Indonesia covers three time zones. This
          distinction is important when following
          international market openings, economic
          releases and trading platform schedules.
        </Paragraph>

        <Table
          title="Indonesia's three time zones"
          headers={[
            "Time zone",
            "UTC offset",
            "Example locations",
          ]}
          rows={[
            [
              "WIB — Western Indonesia Time",
              "UTC+7",
              "Jakarta, Bandung, Surabaya",
            ],
            [
              "WITA — Central Indonesia Time",
              "UTC+8",
              "Bali, Makassar",
            ],
            [
              "WIT — Eastern Indonesia Time",
              "UTC+9",
              "Jayapura and Eastern Indonesia",
            ],
          ]}
        />

        <Paragraph>
          Indonesia does not observe daylight saving
          time. However, the United Kingdom, United
          States and parts of Australia adjust their
          clocks seasonally.
        </Paragraph>

        <Paragraph>
          International market activity may therefore
          begin at different local times throughout
          the year.
        </Paragraph>

        <SubHeading>
          Forex market sessions during standard time
        </SubHeading>

        <Table
          title="Indicative forex trading sessions"
          headers={[
            "Session",
            "WIB",
            "WITA",
            "WIT",
          ]}
          rows={[
            [
              "Tokyo",
              "07:00–16:00",
              "08:00–17:00",
              "09:00–18:00",
            ],
            [
              "London",
              "15:00–00:00",
              "16:00–01:00",
              "17:00–02:00",
            ],
            [
              "New York",
              "20:00–05:00",
              "21:00–06:00",
              "22:00–07:00",
            ],
            [
              "London–New York overlap",
              "20:00–00:00",
              "21:00–01:00",
              "22:00–02:00",
            ],
          ]}
        />

        <SubHeading>
          Forex market sessions during daylight saving time
        </SubHeading>

        <Table
          title="Indicative summer trading sessions"
          headers={[
            "Session",
            "WIB",
            "WITA",
            "WIT",
          ]}
          rows={[
            [
              "Tokyo",
              "07:00–16:00",
              "08:00–17:00",
              "09:00–18:00",
            ],
            [
              "London",
              "14:00–23:00",
              "15:00–00:00",
              "16:00–01:00",
            ],
            [
              "New York",
              "19:00–04:00",
              "20:00–05:00",
              "21:00–06:00",
            ],
            [
              "London–New York overlap",
              "19:00–23:00",
              "20:00–00:00",
              "21:00–01:00",
            ],
          ]}
        />

        <SubHeading>
          London and New York trading sessions from Jakarta
        </SubHeading>

        <Paragraph>
          The London session typically begins during
          the Indonesian afternoon, while New York
          market activity occurs mainly during the
          evening and overnight.
        </Paragraph>

        <Paragraph>
          The London–New York overlap can coincide
          with greater activity in major currency
          pairs. Increased market activity does not
          guarantee better execution or favourable
          price movements.
        </Paragraph>

        <SubHeading>
          When does the US stock market open in Indonesia?
        </SubHeading>

        <Table
          title="Regular US equity market opening times"
          headers={[
            "Local time zone",
            "US standard time",
            "US daylight saving time",
          ]}
          rows={[
            [
              "Jakarta — WIB",
              "21:30",
              "20:30",
            ],
            [
              "Bali — WITA",
              "22:30",
              "21:30",
            ],
            [
              "Jayapura — WIT",
              "23:30",
              "22:30",
            ],
          ]}
        />

        <Paragraph>
          These times refer to the regular US
          equity market opening. Broker-provided
          index and share derivatives may have
          different trading schedules.
        </Paragraph>

        <SubHeading>
          When does forex trading open on Monday?
        </SubHeading>

        <Table
          title="Indicative start of the international forex week"
          headers={[
            "Time zone",
            "US standard time",
            "US daylight saving time",
          ]}
          rows={[
            [
              "WIB",
              "Monday 05:00",
              "Monday 04:00",
            ],
            [
              "WITA",
              "Monday 06:00",
              "Monday 05:00",
            ],
            [
              "WIT",
              "Monday 07:00",
              "Monday 06:00",
            ],
          ]}
        />

        <Note title="Check individual instrument schedules">
          Session hours are indicative. The United
          Kingdom and United States do not always
          change their clocks on the same date.
          Broker server times, holidays and individual
          financial instruments may also affect
          trading availability.
        </Note>

        <Paragraph>
          Use our{" "}
          <InternalLink href="/en/tools/market-hours">
            forex market hours tool
          </InternalLink>{" "}
          and read the{" "}
          <InternalLink href="/en/articles/new-york-forex-session">
            New York forex trading session guide
          </InternalLink>{" "}
          for additional information about global
          trading schedules.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          ISLAMIC ACCOUNTS
      ===================================================== */}

      <ArticleSection
        id="islamic-accounts"
        eyebrow="Swap-free forex accounts"
        title="Islamic forex trading accounts in Indonesia"
      >
        <Paragraph>
          Islamic financial considerations are
          particularly relevant to many Indonesian
          traders researching online brokerage accounts.
        </Paragraph>

        <Paragraph>
          Some forex brokers offer accounts described
          as Islamic or swap-free. These arrangements
          may remove conventional overnight swap
          charges for eligible instruments, although
          alternative fees and restrictions may apply.
        </Paragraph>

        <SubHeading>
          Understanding Indonesian Islamic finance guidance
        </SubHeading>

        <Paragraph>
          The National Sharia Council of the Indonesian
          Ulema Council (DSN-MUI) has addressed foreign
          currency exchange through its Al-Sharf
          guidance, including distinctions between
          different transaction and settlement structures.
        </Paragraph>

        <Paragraph>
          A leveraged forex derivative or CFD should
          not automatically be treated as equivalent
          to a conventional spot currency exchange.
          Removing an overnight financing charge
          does not resolve every question concerning
          ownership, contract structure, speculation
          or settlement.
        </Paragraph>

        <Table
          title="What to check in an Islamic forex account"
          headers={[
            "Account feature",
            "Important question",
          ]}
          rows={[
            [
              "Swap-free eligibility",
              "Is the arrangement available to Indonesian residents?",
            ],
            [
              "Eligible instruments",
              "Does it cover forex, gold and other financial products?",
            ],
            [
              "Holding periods",
              "Do alternative charges apply after a certain period?",
            ],
            [
              "Administration fees",
              "Are fees calculated per instrument, position or day?",
            ],
            [
              "Contract structure",
              "What financial product is being traded?",
            ],
            [
              "Account restrictions",
              "Can the provider withdraw swap-free status under its terms?",
            ],
          ]}
        />

        <Note title="Swap-free status is not a Sharia certification">
          A swap-free label does not independently
          establish compliance with Islamic finance
          principles. Seek qualified guidance concerning
          the specific transaction structure and
          complete account agreement.
        </Note>
      </ArticleSection>

      {/* =====================================================
          ACCOUNT OPENING
      ===================================================== */}

      <ArticleSection
        id="opening-account"
        eyebrow="Account registration and verification"
        title="How to open a forex trading account in Indonesia"
      >
        <Paragraph>
          Account registration requirements depend on
          the customer's residency, nationality,
          regulatory eligibility and the financial
          institution's identification procedures.
        </Paragraph>

        <Paragraph>
          Indonesian residents may be asked to provide
          different documentation from foreign
          nationals residing in Indonesia.
        </Paragraph>

        <SubHeading>
          Documents that may be required
        </SubHeading>

        <Table
          title="Common account verification documents"
          headers={[
            "Document or information",
            "Purpose",
          ]}
          rows={[
            [
              "KTP or e-KTP",
              "Personal identification for eligible Indonesian citizens",
            ],
            [
              "Passport",
              "Alternative identification or foreign national verification",
            ],
            [
              "Proof of residential address",
              "Confirmation of account holder residence",
            ],
            [
              "Residence documentation",
              "Verification of relevant foreign resident status where required",
            ],
            [
              "Bank account information",
              "Identification of the account holder and payment arrangements",
            ],
            [
              "Tax identification information",
              "Tax residency or reporting requirements where applicable",
            ],
            [
              "Source of funds information",
              "Financial compliance and customer due diligence",
            ],
          ]}
        />

        <SubHeading>
          Account opening verification checklist
        </SubHeading>

        <ArticleList
          items={[
            "Identify the company that would legally provide the trading account.",
            "Verify applicable local permissions and account eligibility.",
            "Review the customer agreement and financial product disclosures.",
            "Compare base currencies, minimum trade sizes and pricing conditions.",
            "Complete identification checks through the verified provider's official platform.",
            "Review deposit and withdrawal arrangements before committing funds.",
            "Understand leveraged exposure and margin rules before placing live trades.",
          ]}
        />

        <Paragraph>
          Some providers may request an Indonesian
          tax identification number, commonly
          associated with NPWP requirements, where
          applicable to their reporting procedures.
        </Paragraph>

        <Paragraph>
          The documentation requested should be
          consistent with the institution's
          identification obligations and account
          eligibility requirements.
        </Paragraph>

        <Note title="Protect your identity documents">
          Do not submit identification documents,
          passwords, one-time verification codes
          or banking credentials through unofficial
          messaging accounts or unverified broker
          representatives.
        </Note>
      </ArticleSection>

      {/* =====================================================
          TAXATION
      ===================================================== */}

      <ArticleSection
        id="forex-tax"
        eyebrow="Indonesian financial reporting"
        title="Do forex traders pay tax in Indonesia?"
      >
        <Paragraph>
          Indonesian tax obligations may depend on
          tax residency, the classification of the
          income, the financial product traded and
          any applicable reporting requirements.
        </Paragraph>

        <Paragraph>
          Indonesia generally applies a worldwide
          income framework to tax residents, subject
          to statutory exceptions and the relevant
          taxpayer's circumstances.
        </Paragraph>

        <Paragraph>
          Holding a trading account outside Indonesia
          does not necessarily remove Indonesian
          tax reporting obligations.
        </Paragraph>

        <SubHeading>
          Annual tax return and trading records
        </SubHeading>

        <Paragraph>
          Traders should understand whether trading
          income or foreign financial assets must
          be included in their annual tax return,
          known as SPT Tahunan, under the applicable
          reporting framework.
        </Paragraph>

        <Table
          title="Financial records relevant to forex traders"
          headers={[
            "Record",
            "Reason for maintaining it",
          ]}
          rows={[
            [
              "Account statements",
              "Document trading activity and financial results",
            ],
            [
              "Realised trading results",
              "Support review of income classification",
            ],
            [
              "Deposit and withdrawal receipts",
              "Distinguish transfers of capital from trading activity",
            ],
            [
              "Currency conversion records",
              "Support relevant reporting calculations in IDR",
            ],
            [
              "Trading fees and commissions",
              "Document actual account-related charges",
            ],
            [
              "Foreign tax information",
              "Support assessment of applicable foreign income rules",
            ],
          ]}
        />

        <Paragraph>
          Tax rules for Indonesian-listed securities
          should not automatically be applied to
          offshore forex trading or CFDs.
        </Paragraph>

        <Paragraph>
          The timing of income recognition and
          the applicable treatment should be
          established according to the relevant
          legislation and individual circumstances.
        </Paragraph>

        <Note title="Individual tax circumstances vary">
          Consult Indonesia's Directorate General
          of Taxes (DJP) or a qualified Indonesian
          tax professional for guidance concerning
          the treatment of particular trading
          profits and foreign financial accounts.
        </Note>
      </ArticleSection>

      {/* =====================================================
          BROKER SAFETY
      ===================================================== */}

      <ArticleSection
        id="broker-safety"
        eyebrow="Investor protection in Indonesia"
        title="How to avoid forex broker scams in Indonesia"
      >
        <Paragraph>
          A professional-looking website, familiar
          trading software and an Indonesian-language
          support channel are not sufficient evidence
          that a brokerage company is legitimate.
        </Paragraph>

        <Paragraph>
          Fraudulent operations may imitate existing
          international brokers, use registration
          information belonging to another company
          or promote trading services through
          messaging applications and social media.
        </Paragraph>

        <SubHeading>
          How to identify the actual broker entity
        </SubHeading>

        <ArticleList
          items={[
            "Locate the full legal entity name in the customer agreement.",
            "Identify the authority responsible for the relevant financial activity.",
            "Verify the current regulatory status through official information.",
            "Check whether the licence covers the service being offered.",
            "Compare the official company website with the website used for registration.",
            "Confirm the legal identity of any organisation collecting client funds.",
            "Review the applicable complaint and dispute-resolution procedures.",
          ]}
        />

        <SubHeading>
          Common warning signs
        </SubHeading>

        <Table
          title="Warning signs of potentially fraudulent forex services"
          headers={[
            "Warning sign",
            "Why it matters",
          ]}
          rows={[
            [
              "Guaranteed daily returns",
              "Financial markets cannot provide guaranteed speculative trading profits",
            ],
            [
              "Personal bank account payments",
              "The recipient may not be authorised to collect client funds",
            ],
            [
              "Unverified local licence claims",
              "Registration details may be outdated, copied or unrelated",
            ],
            [
              "Unexpected withdrawal release fees",
              "Fraudulent operators may demand additional money before releasing funds",
            ],
            [
              "Pressure through WhatsApp or Telegram",
              "An unofficial contact may be impersonating a legitimate institution",
            ],
            [
              "Requests for OTP or banking passwords",
              "Sensitive credentials may be used to access personal financial accounts",
            ],
            [
              "Mandatory recruitment of new investors",
              "The arrangement may be unrelated to legitimate brokerage services",
            ],
          ]}
        />

        <Paragraph>
          Our guide to{" "}
          <InternalLink href="/en/articles/how-to-detect-scam-brokers">
            detecting fraudulent forex brokers
          </InternalLink>{" "}
          explains additional methods used to imitate
          legitimate financial institutions.
        </Paragraph>

        <SubHeading>
          Client money and financial protection
        </SubHeading>

        <Paragraph>
          Client money segregation, negative balance
          protection and investor compensation
          arrangements are not necessarily available
          under every brokerage entity or account.
        </Paragraph>

        <Paragraph>
          A licence held by another subsidiary of
          the same brokerage group does not automatically
          extend its protections to an Indonesian
          customer's account.
        </Paragraph>

        <SubHeading>
          Understanding leverage and trading risk
        </SubHeading>

        <Paragraph>
          Leverage allows a trader to obtain financial
          exposure greater than the margin committed
          to a position. This can increase losses
          relative to the available account balance
          when prices move unfavourably.
        </Paragraph>

        <Paragraph>
          Risk calculations should be based on the
          position's financial exposure, contract size,
          price movements and applicable margin rules.
          A small initial margin requirement does not
          make a large position low risk.
        </Paragraph>

        <Paragraph>
          Learn more in our guide to{" "}
          <InternalLink href="/en/articles/high-leverage-trading-risks">
            high-leverage trading risks
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          Trading calculators and educational resources
        </SubHeading>

        <Paragraph>
          Trading calculators can help Indonesian
          traders understand how position sizes,
          margin and hypothetical market movements
          affect account exposure.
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
                key="risk"
                href="/en/tools/risk-calculator"
              >
                Trading risk calculator
              </InternalLink>,
              <InternalLink
                key="profit"
                href="/en/tools/profit-calculator"
              >
                Forex profit calculator
              </InternalLink>,
              <InternalLink
                key="hours"
                href="/en/tools/market-hours"
              >
                Forex market hours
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

        <Paragraph>
          Additional explanations of forex terminology,
          trading platforms and financial market concepts
          are available in our{" "}
          <InternalLink href="/en/learn-trading">
            trading education section
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

    </CountryLayout>
  );
}