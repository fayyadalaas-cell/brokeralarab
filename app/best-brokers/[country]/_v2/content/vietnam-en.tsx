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
   VIETNAM — ENGLISH COUNTRY PAGE V2
========================================================= */

export const VIETNAM_EN_TITLE =
  "Best Forex Brokers in Vietnam 2027";

export const VIETNAM_EN_DOCUMENT_TITLE =
  "Best Forex Brokers in Vietnam 2027 | Broker Alarab";

export const VIETNAM_EN_DESCRIPTION =
  "Compare the best forex brokers in Vietnam for 2027. Review regulation, trading accounts, spreads, fees, platforms, minimum deposits and local payment methods.";

export const VIETNAM_EN_UPDATED = "2026-12-27";

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const CONTENTS = [
  { id: "top-brokers", label: "Forex brokers in Vietnam" },
  { id: "compare-accounts", label: "Forex trading account comparison" },
  { id: "regulation", label: "Is forex trading legal in Vietnam?" },
  { id: "broker-licenses", label: "SBV and international broker licenses" },
  { id: "choosing-broker", label: "How to evaluate forex brokers" },
  { id: "vietnamese-traders", label: "Broker services for Vietnamese traders" },
  { id: "funding-withdrawals", label: "Local banks, deposits and withdrawals" },
  { id: "vnd-accounts", label: "VND accounts and currency conversion" },
  { id: "trading-costs", label: "Forex spreads and trading fees" },
  { id: "trading-platforms", label: "Forex trading platforms in Vietnam" },
  { id: "gold-trading", label: "Gold trading in Vietnam" },
  { id: "financial-markets", label: "International financial markets" },
  { id: "market-hours", label: "Forex trading hours in Vietnam" },
  { id: "taxation", label: "Tax considerations for Vietnam residents" },
  { id: "broker-scams", label: "Forex scams and investor protection" },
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
    name:
      "Vietnam Government Portal — Central Bank Governor on Forex Regulation",
    url:
      "https://en.baochinhphu.vn/only-credit-organizations-allowed-to-trade-forex-central-bank-governor-111241111190839373.htm",
    description:
      "Official government reporting on the State Bank of Vietnam's position regarding authorized foreign exchange activities.",
  },
  {
    name:
      "Government of Vietnam — Decree No. 340/2025/ND-CP",
    url:
      "https://vanban.chinhphu.vn/?classid=1&docid=216349&pageid=27160&typegroupid=4",
    description:
      "Administrative penalties in the monetary and banking sectors, effective February 9, 2026.",
  },
];

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQS = [
  {
    question:
      "What are the best forex brokers in Vietnam in 2027?",
    answer:
      "International forex brokers differ in their regulatory entities, trading platforms, pricing, account structures and geographic eligibility. However, Vietnam does not have an ordinary domestic licensing framework for retail leveraged forex platforms. Broker comparisons should therefore distinguish international brokerage services from activities authorized under Vietnamese law.",
  },
  {
    question:
      "Is online forex trading legal in Vietnam?",
    answer:
      "Foreign exchange activities in Vietnam are subject to regulatory restrictions. The State Bank of Vietnam has stated that unauthorized retail forex trading platforms do not fall within permitted foreign exchange activities. Exchanging foreign currency through an authorized bank is different from speculative margin trading through an offshore platform.",
  },
  {
    question:
      "Does the State Bank of Vietnam license retail forex brokers?",
    answer:
      "The State Bank of Vietnam regulates foreign exchange activities within its mandate and authorizes eligible credit institutions. It has not established a conventional licensing regime for retail online margin forex platforms comparable to those operating in some other jurisdictions.",
  },
  {
    question:
      "Can international forex brokers accept Vietnamese residents?",
    answer:
      "Some international brokerage groups may identify Vietnam as an accepted jurisdiction under their own onboarding policies. Such acceptance does not establish that the service or related financial transfers are permitted under Vietnamese law. Residency eligibility and local authorization must be considered separately.",
  },
  {
    question:
      "Can I use Vietnamese dong as a forex account currency?",
    answer:
      "VND is not a standard base currency across all international trading accounts. Many accounts use USD or another major currency for their balance and profit calculations. A Vietnamese-language interface or display of VND amounts does not necessarily mean that the underlying account is denominated in VND.",
  },
  {
    question:
      "Are VietQR and Vietnamese bank transfers available for forex trading?",
    answer:
      "VietQR and domestic banking transfers are widely used payment technologies in Vietnam. Their technical availability does not establish permission to fund an offshore leveraged forex account. The purpose of the payment, beneficiary and applicable foreign exchange rules remain relevant.",
  },
  {
    question:
      "What is the difference between a Standard and Raw Spread forex account?",
    answer:
      "Standard accounts generally incorporate more of the trading charge into the spread. Raw Spread accounts may advertise narrower spreads but charge separate commissions. The overall cost depends on actual execution prices, commissions, financing and contract specifications rather than the advertised minimum spread alone.",
  },
  {
    question:
      "What is a Cent account in forex trading?",
    answer:
      "A Cent account generally displays balances in smaller currency units and may offer smaller effective trade sizes. Contract specifications vary between brokers. A Cent account does not remove leverage risk or establish legal permission to trade.",
  },
  {
    question:
      "Is MetaTrader 5 available in Vietnam?",
    answer:
      "MetaTrader 5 is an international trading software platform, and its availability depends on the relevant application distribution and brokerage arrangements. Access to the software is not evidence that the brokerage company or its financial services have been authorized in Vietnam.",
  },
  {
    question:
      "What time does the London forex session open in Vietnam?",
    answer:
      "Using conventional forex session hours, London opens at approximately 3:00 PM Vietnam time during the UK winter and 2:00 PM during British summer time. Vietnam remains on UTC+7 throughout the year.",
  },
  {
    question:
      "What time does the New York forex session open in Vietnam?",
    answer:
      "The conventional New York forex session starts at approximately 8:00 PM Vietnam time during US standard time and 7:00 PM during US daylight saving time. Individual instrument schedules can differ.",
  },
  {
    question:
      "Is XAU/USD the same as buying gold in Vietnam?",
    answer:
      "No. XAU/USD commonly refers to the international US dollar price of gold and may be offered through leveraged derivative contracts. Buying physical gold from an authorized Vietnamese gold business involves ownership of a physical asset rather than a margin-based CFD position.",
  },
  {
    question:
      "Are forex trading profits tax-free in Vietnam?",
    answer:
      "Forex-related income should not automatically be assumed to be tax-free. Tax treatment depends on residency, income classification, applicable legislation and the nature of the transaction. Tax obligations and the legality of the underlying financial activity are separate matters.",
  },
  {
    question:
      "Does an FCA or ASIC license protect every Vietnamese customer?",
    answer:
      "Not necessarily. International broker groups frequently operate through multiple legal entities. Regulatory protections depend on the entity named in the customer's agreement, its actual permissions and the applicable dispute resolution framework.",
  },
  {
    question:
      "How can Vietnamese residents recognize a forex investment scam?",
    answer:
      "Common warning signs include guaranteed monthly returns, requests to transfer money into personal bank accounts, fake regulator certificates, unsolicited social media groups and additional payments demanded to release withdrawals. A professional-looking website or trading application does not establish legitimacy.",
  },
];

/* =========================================================
   VIETNAM — COUNTRY PAGE
========================================================= */

export default async function VietnamEnglishPage() {
  const data = await getCountryV2Data("vietnam");

  if (!data) notFound();

  const { page, rankings, accounts } = data;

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
    "https://brokeralarab.com/en/best-brokers/vietnam";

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
        name: VIETNAM_EN_TITLE,
        description: VIETNAM_EN_DESCRIPTION,
        inLanguage: "en-VN",
        dateModified: VIETNAM_EN_UPDATED,
        spatialCoverage: {
          "@type": "Country",
          name: "Vietnam",
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url:
            "https://brokeralarab.com/countries/vietnam.webp",
          width: 1800,
          height: 600,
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
            name: "Vietnam",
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
        title: VIETNAM_EN_TITLE,
        description:
          "Research international forex brokers relevant to Vietnam, including brokerage regulation, trading accounts, spreads, MetaTrader platforms and Vietnamese dong payment considerations. Understand local foreign exchange restrictions, account conditions, gold trading and investor protection before evaluating any brokerage service.",
        mobileDescription:
          "Explore forex brokers, trading accounts, platforms, VND payment considerations and local forex regulations in Vietnam.",
        heroImage: "/countries/vietnam.webp",
        heroImageAlt:
          "Forex broker comparison and international financial markets in Vietnam",
        author: "Broker Alarab Editorial Team",
        updatedAt: VIETNAM_EN_UPDATED,
      }}
      contents={contents}
      faqs={FAQS}
      sources={SOURCES}
      riskWarning="Leveraged forex and CFD products involve substantial financial risk and can result in the loss of your entire trading capital. Vietnam restricts unauthorized foreign exchange activities, and international broker licensing does not establish local authorization. This page provides educational and comparative information and does not encourage unauthorized trading or financial transfers."
      overview={
        <>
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

          <Note title="International licenses and local authorization">
            This comparison reflects the broker and account information in our database. International licensing and inclusion in the comparison do not establish local authorization to provide forex or CFD services.
          </Note>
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
            "standard-vs-raw-spread",
            "gold-spread-trading-costs",
            "new-york-forex-session",
          ]}
        />
      }
    >

      {/* ===================================================
          FOREX REGULATION IN VIETNAM
      =================================================== */}

      <ArticleSection
        id="regulation"
        eyebrow="Vietnam forex regulations"
        title="Is forex trading legal in Vietnam?"
      >
        <Paragraph>
          Vietnam has a restrictive approach to foreign
          exchange activities. The State Bank of Vietnam,
          commonly abbreviated as SBV and known locally
          as Ngân hàng Nhà nước Việt Nam, oversees the
          country's monetary policy, banking system and
          foreign exchange regulation.
        </Paragraph>

        <Paragraph>
          The purchase of foreign currency through an
          authorized commercial bank for permitted
          purposes is fundamentally different from
          speculative trading through an online leveraged
          forex platform.
        </Paragraph>

        <Paragraph>
          Vietnamese regulators have repeatedly explained
          that unauthorized retail forex trading platforms
          do not fall within the country's permitted
          foreign exchange framework.
        </Paragraph>

        <SubHeading>
          Understanding Vietnam's foreign exchange framework
        </SubHeading>

        <Table
          title="Foreign exchange activities in Vietnam"
          headers={[
            "Activity",
            "Regulatory consideration",
          ]}
          rows={[
            [
              "Foreign currency exchange",
              "Subject to permitted purposes and authorized institutions",
            ],
            [
              "International bank transfers",
              "Subject to foreign exchange and documentation requirements",
            ],
            [
              "Bank-provided currency derivatives",
              "Restricted to authorized services and eligible transactions",
            ],
            [
              "Online retail margin forex",
              "No conventional domestic retail forex licensing framework",
            ],
            [
              "Offshore CFD brokerage",
              "Foreign licensing does not establish Vietnamese authorization",
            ],
          ]}
        />

        <SubHeading>
          Decree No. 340/2025/ND-CP
        </SubHeading>

        <Paragraph>
          Vietnam's Government issued Decree
          No. 340/2025/ND-CP on December 25, 2025.
          It took effect on February 9, 2026 and
          addresses administrative violations in the
          monetary and banking sectors.
        </Paragraph>

        <Paragraph>
          Residents researching international brokerage
          services should understand the current foreign
          exchange rules rather than assuming that a
          platform is permitted because it remains
          technically accessible from Vietnam.
        </Paragraph>

        <Note title="Broker availability is not legal authorization">
          Vietnamese-language registration forms,
          acceptance of Vietnamese identity documents
          and access to an international trading platform
          do not establish permission to conduct
          regulated financial activities in Vietnam.
        </Note>
      </ArticleSection>

      {/* ===================================================
          INTERNATIONAL BROKER LICENSES
      =================================================== */}

      <ArticleSection
        id="broker-licenses"
        eyebrow="Broker regulation"
        title="State Bank of Vietnam and international forex broker licenses"
      >
        <Paragraph>
          An international forex broker may operate
          several regulated companies under one commercial
          brand. Customers from different countries may
          contract with different entities, even when
          they use the same website and trading software.
        </Paragraph>

        <Paragraph>
          This distinction matters particularly in Vietnam
          because an overseas financial license is not a
          substitute for domestic authorization.
        </Paragraph>

        <Table
          title="Financial regulators and their jurisdictions"
          headers={[
            "Regulator",
            "Jurisdiction",
            "Regulatory role",
          ]}
          rows={[
            [
              "SBV",
              "Vietnam",
              "Banking and foreign exchange regulation within its mandate",
            ],
            [
              "SSC",
              "Vietnam",
              "Domestic securities market supervision",
            ],
            [
              "FCA",
              "United Kingdom",
              "Financial services regulation within its jurisdiction",
            ],
            [
              "ASIC",
              "Australia",
              "Financial services licensing and supervision",
            ],
            [
              "CySEC",
              "Cyprus",
              "Investment firm supervision in Cyprus",
            ],
            [
              "FSA",
              "Seychelles",
              "Relevant non-bank financial services supervision",
            ],
          ]}
        />

        <SubHeading>
          Why the contractual legal entity matters
        </SubHeading>

        <Paragraph>
          Broker advertisements frequently display
          multiple regulatory licenses. Nevertheless,
          protections such as client money requirements,
          leverage restrictions, complaint handling and
          compensation arrangements depend on the
          particular legal entity and contractual
          relationship.
        </Paragraph>

        <Paragraph>
          An FCA-regulated company within a brokerage
          group does not automatically extend UK
          regulatory protection to customers contracted
          with a separate offshore subsidiary.
        </Paragraph>

        <Paragraph>
          Learn how these distinctions work in our
          guide to{" "}
          <InternalLink href="/en/articles/how-to-verify-forex-broker-license">
            verifying a forex broker license
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* ===================================================
          BROKER EVALUATION
      =================================================== */}

      <ArticleSection
        id="choosing-broker"
        eyebrow="Broker research methodology"
        title="How to evaluate forex brokers for the Vietnamese market"
      >
        <Paragraph>
          A meaningful Vietnam forex broker comparison
          must assess more than spreads, deposit
          thresholds and the number of available financial
          instruments. Local foreign exchange restrictions
          and the entity responsible for delivering the
          brokerage service are essential considerations.
        </Paragraph>

        <Table
          title="Important forex broker evaluation criteria"
          headers={[
            "Evaluation factor",
            "What it establishes",
          ]}
          rows={[
            [
              "Legal entity",
              "Which company is responsible for the customer agreement",
            ],
            [
              "Regulatory permissions",
              "Which services the company is authorized to provide",
            ],
            [
              "Vietnam residency policy",
              "Whether Vietnam is included in the broker's onboarding policy",
            ],
            [
              "Trading costs",
              "Spreads, commissions and financing charges",
            ],
            [
              "Account currency",
              "How balances, profits and losses are denominated",
            ],
            [
              "Payment transparency",
              "Beneficiary identity, fees and transaction documentation",
            ],
            [
              "Vietnamese support",
              "Availability of understandable customer service",
            ],
            [
              "Dispute resolution",
              "Applicable complaint procedures and legal jurisdiction",
            ],
          ]}
        />

        <SubHeading>
          How Broker Alarab approaches Vietnam broker research
        </SubHeading>

        <Paragraph>
          Our broker database organizes brokerage
          information, account specifications and
          individual company profiles. Vietnam-specific
          coverage adds context concerning local
          regulation, currency conversion, regional
          payment arrangements and investor protection.
        </Paragraph>

        <Paragraph>
          International regulation, advertised account
          features and local accessibility should be
          assessed as separate subjects. No overall
          brokerage rating can replace an assessment
          of the legal status of a particular financial
          service.
        </Paragraph>
      </ArticleSection>

      {/* ===================================================
          VIETNAMESE CUSTOMER REQUIREMENTS
      =================================================== */}

      <ArticleSection
        id="vietnamese-traders"
        eyebrow="Local market requirements"
        title="Forex broker services for Vietnamese traders"
      >
        <Paragraph>
          Market accessibility in cities such as Hanoi,
          Ho Chi Minh City and Da Nang involves both
          language and financial considerations.
          International brokerage websites may provide
          localized services while using offshore
          contractual and operational arrangements.
        </Paragraph>

        <SubHeading>
          Vietnamese-language support
        </SubHeading>

        <Paragraph>
          A translated website is not necessarily the
          same as comprehensive customer support in
          Vietnamese. Account agreements, product
          specifications and complaint procedures may
          remain available only in another language.
        </Paragraph>

        <Table
          title="Vietnamese trading terminology"
          headers={[
            "Vietnamese term",
            "English meaning",
          ]}
          rows={[
            ["Sàn Forex", "Forex trading platform or broker"],
            ["Chênh lệch giá", "Spread"],
            ["Đòn bẩy", "Leverage"],
            ["Ký quỹ", "Margin"],
            ["Phí qua đêm", "Overnight financing or swap"],
            ["Nạp tiền", "Deposit"],
            ["Rút tiền", "Withdrawal"],
            ["Cháy tài khoản", "Severe account losses or liquidation"],
          ]}
        />

        <SubHeading>
          Residents, nationals and expatriates
        </SubHeading>

        <Paragraph>
          Nationality and residence are different
          concepts. A Vietnamese citizen living overseas
          may be subject to the financial regulations
          of another jurisdiction. Similarly, a foreign
          citizen residing in Vietnam may be affected
          by Vietnam's foreign exchange rules.
        </Paragraph>

        <Paragraph>
          The ability to submit a Vietnamese identity
          card, known as CCCD, or a local proof of
          address does not independently establish
          authorization to use an international
          brokerage service.
        </Paragraph>
      </ArticleSection>

      {/* ===================================================
          LOCAL BANKING AND PAYMENTS
      =================================================== */}

      <ArticleSection
        id="funding-withdrawals"
        eyebrow="Banking and payments"
        title="Forex deposits, withdrawals and Vietnamese banking restrictions"
      >
        <Paragraph>
          Vietnam has an extensive domestic banking
          and digital payment infrastructure. Mobile
          banking and QR-based payments are common
          in everyday transactions across the country.
        </Paragraph>

        <Paragraph>
          However, ordinary domestic payment services
          must be distinguished from financial transfers
          associated with offshore speculative trading.
          The availability of a payment interface does
          not determine whether the underlying
          transaction is legally permitted.
        </Paragraph>

        <Table
          title="Common payment channels in Vietnam"
          headers={[
            "Payment channel",
            "Examples or characteristics",
            "Important limitation",
          ]}
          rows={[
            [
              "Domestic bank transfers",
              "Vietcombank, BIDV, VietinBank, Techcombank",
              "Payment purpose and beneficiary matter",
            ],
            [
              "Digital bank transfers",
              "Mobile banking applications",
              "Technical availability is not regulatory approval",
            ],
            [
              "VietQR",
              "QR-based domestic payment infrastructure",
              "Does not authorize offshore forex transactions",
            ],
            [
              "International cards",
              "Eligible Visa and Mastercard products",
              "Subject to bank and transaction restrictions",
            ],
            [
              "International bank transfers",
              "Documented cross-border payments",
              "Subject to applicable foreign exchange rules",
            ],
          ]}
        />

        <SubHeading>
          Why payment beneficiary information matters
        </SubHeading>

        <Paragraph>
          One of the most consequential payment risks
          arises when a customer is instructed to transfer
          funds to an unrelated individual or an
          organization that is not identified in the
          relevant financial agreement.
        </Paragraph>

        <Paragraph>
          Even if a transfer produces an account balance
          inside an application, that balance does not
          independently prove how the money is held or
          whether it can be recovered.
        </Paragraph>

        <Note title="Foreign exchange restrictions">
          Domestic bank accounts, QR applications and
          electronic payment channels must not be used
          to circumvent foreign exchange restrictions.
          Bank processing alone does not establish that
          a financial transaction is authorized.
        </Note>
      </ArticleSection>

      {/* ===================================================
          VND ACCOUNTS AND CONVERSION
      =================================================== */}

      <ArticleSection
        id="vnd-accounts"
        eyebrow="Vietnamese dong"
        title="VND forex accounts and currency conversion costs"
      >
        <Paragraph>
          The Vietnamese dong, abbreviated as VND,
          differs from the major currencies commonly
          used as international brokerage account
          denominations.
        </Paragraph>

        <Paragraph>
          International forex account balances are
          frequently expressed in USD, EUR or other
          supported currencies. A website displaying
          local prices in Vietnamese dong does not
          necessarily maintain the underlying account
          balance in VND.
        </Paragraph>

        <SubHeading>
          Understanding USD and VND account values
        </SubHeading>

        <Paragraph>
          The following educational illustration uses
          a hypothetical exchange rate of VND 26,000
          per US dollar. It is not a live exchange rate
          or a quoted brokerage deposit requirement.
        </Paragraph>

        <Table
          title="Illustrative USD to VND conversion"
          headers={[
            "USD amount",
            "Illustrative VND equivalent",
          ]}
          rows={[
            ["$5", "₫130,000"],
            ["$10", "₫260,000"],
            ["$50", "₫1,300,000"],
            ["$100", "₫2,600,000"],
            ["$200", "₫5,200,000"],
            ["$500", "₫13,000,000"],
            ["$1,000", "₫26,000,000"],
          ]}
        />

        <SubHeading>
          How conversion changes the real value of money
        </SubHeading>

        <Paragraph>
          Exchange rates can differ between official
          reference rates, commercial bank buying
          and selling prices, card conversion rates
          and payment service providers.
        </Paragraph>

        <Paragraph>
          A currency-denominated balance may also
          change in local purchasing value even when
          its USD amount remains unchanged.
        </Paragraph>

        <Paragraph>
          For example, a hypothetical USD 100 balance
          would represent VND 2.5 million at an exchange
          rate of 25,000 and VND 2.6 million at 26,000.
          This difference arises solely from currency
          valuation, not trading performance.
        </Paragraph>

        <Note title="Currency conversion is a separate financial cost">
          Advertised commission-free services may
          still involve an exchange rate spread or
          other currency conversion expenses. The
          hypothetical values above are provided to
          explain currency relationships only.
        </Note>
      </ArticleSection>

      {/* ===================================================
          SPREADS AND TRADING FEES
      =================================================== */}

      <ArticleSection
        id="trading-costs"
        eyebrow="Trading costs"
        title="Forex spreads, commissions and fees in Vietnam broker comparisons"
      >
        <Paragraph>
          A headline spread of 0.0 pips does not
          necessarily indicate zero trading costs.
          International broker pricing may combine
          variable spreads, commissions, overnight
          financing and currency conversion charges.
        </Paragraph>

        <Table
          title="Main components of forex trading costs"
          headers={[
            "Cost",
            "Description",
          ]}
          rows={[
            [
              "Spread",
              "Difference between bid and ask prices",
            ],
            [
              "Commission",
              "Separate trading charge based on account conditions",
            ],
            [
              "Swap",
              "Potential overnight financing charge or credit",
            ],
            [
              "Slippage",
              "Difference between requested and executed prices",
            ],
            [
              "Currency conversion",
              "Exchange costs between different currencies",
            ],
            [
              "Administrative fees",
              "Additional charges defined in account terms",
            ],
          ]}
        />

        <SubHeading>
          Standard versus Raw Spread: a cost illustration
        </SubHeading>

        <Paragraph>
          Consider a hypothetical EUR/USD round-trip
          transaction involving one standard lot.
          Assume that one pip equals USD 10 and
          ignore financing and slippage.
        </Paragraph>

        <Table
          title="Hypothetical EUR/USD transaction costs"
          headers={[
            "Pricing component",
            "Standard pricing",
            "Raw Spread pricing",
          ]}
          rows={[
            ["Spread", "1.2 pips", "0.3 pips"],
            ["Spread cost", "$12", "$3"],
            ["Round-trip commission", "$0", "$7"],
            ["Total illustrated cost", "$12", "$10"],
          ]}
        />

        <Paragraph>
          These figures are an educational example,
          not current prices from a specific broker.
          Actual trading costs vary according to
          market conditions and contractual terms.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <InternalLink href="/en/tools/pip-calculator">
            pip calculator
          </InternalLink>{" "}
          explains how price movements translate
          into monetary values, while the{" "}
          <InternalLink href="/en/tools/margin-calculator">
            margin calculator
          </InternalLink>{" "}
          illustrates the relationship between
          leverage, position exposure and margin.
        </Paragraph>

        <SubHeading>
          Understanding leverage and margin exposure
        </SubHeading>

        <Paragraph>
          Higher leverage reduces the margin required
          to maintain a given nominal market exposure,
          but it does not reduce the financial effect
          of price movements on that exposure.
        </Paragraph>

        <Paragraph>
          A small margin requirement should therefore
          not be interpreted as evidence of low
          financial risk.
        </Paragraph>
      </ArticleSection>

      {/* ===================================================
          TRADING PLATFORMS
      =================================================== */}

      <ArticleSection
        id="trading-platforms"
        eyebrow="Trading technology"
        title="Forex trading platforms in Vietnam"
      >
        <Paragraph>
          International forex research in Vietnam
          commonly includes MetaTrader software,
          mobile applications and web-based charting
          systems. These platforms provide different
          interfaces for analyzing financial markets
          and managing trading information.
        </Paragraph>

        <Table
          title="International forex trading platform features"
          headers={[
            "Platform",
            "Key capabilities",
          ]}
          rows={[
            [
              "MetaTrader 4",
              "Forex charting, indicators and MQL4 Expert Advisors",
            ],
            [
              "MetaTrader 5",
              "Multi-asset functionality, MQL5 and strategy testing",
            ],
            [
              "cTrader",
              "Charting, order management and automation features",
            ],
            [
              "TradingView",
              "Cloud-based charting and market analysis",
            ],
            [
              "WebTrader",
              "Browser-based platform access",
            ],
            [
              "Mobile applications",
              "Account information and mobile market monitoring",
            ],
          ]}
        />

        <SubHeading>
          MT4 versus MT5
        </SubHeading>

        <Paragraph>
          MetaTrader 4 remains associated primarily
          with forex trading, while MetaTrader 5
          supports broader multi-asset functionality
          and a different programming environment.
        </Paragraph>

        <Paragraph>
          Product availability, contract sizes,
          execution behavior and market schedules
          depend on the particular brokerage
          implementation rather than the platform
          name alone.
        </Paragraph>

        <SubHeading>
          Vietnamese mobile trading applications
        </SubHeading>

        <Paragraph>
          A mobile app offering a familiar Vietnamese
          interface may appear convenient. However,
          app store availability, branding and
          chart functionality do not establish
          regulatory authorization.
        </Paragraph>

        <Note title="A trading platform is not a financial license">
          MT4, MT5 and other trading applications
          are technology products. Their availability
          must not be confused with the legal status
          of a brokerage service.
        </Note>
      </ArticleSection>

      {/* ===================================================
          GOLD TRADING
      =================================================== */}

      <ArticleSection
        id="gold-trading"
        eyebrow="Vietnam's gold market"
        title="Gold trading in Vietnam: XAU/USD versus domestic gold prices"
      >
        <Paragraph>
          Gold has an established place in Vietnamese
          household savings and investment culture.
          Domestic physical gold prices and international
          XAU/USD quotations are nevertheless different
          financial concepts.
        </Paragraph>

        <Paragraph>
          Vietnamese domestic gold prices are commonly
          quoted using local units, including the
          lượng or tael. One Vietnamese gold tael
          corresponds to 37.5 grams.
        </Paragraph>

        <Paragraph>
          International gold prices are generally
          expressed in US dollars per troy ounce.
          One troy ounce is approximately 31.1035 grams.
          Currency conversion and unit conversion must
          therefore be considered before comparing
          domestic and international quotations.
        </Paragraph>

        <Table
          title="Physical gold versus international gold CFDs"
          headers={[
            "Feature",
            "Physical gold",
            "Gold CFD",
          ]}
          rows={[
            [
              "Asset",
              "Physical metal",
              "Derivative contract",
            ],
            [
              "Typical quotation",
              "VND per local weight unit",
              "USD per troy ounce",
            ],
            [
              "Ownership",
              "Ownership of physical gold",
              "No direct ownership of the underlying metal",
            ],
            [
              "Leverage",
              "Not inherent in a cash purchase",
              "Frequently margin-based",
            ],
            [
              "Expenses",
              "Retail price spread and possible storage expenses",
              "Spread, financing and possible commissions",
            ],
            [
              "Regulatory treatment",
              "Domestic gold market rules",
              "Separate derivative and financial service rules",
            ],
          ]}
        />

        <SubHeading>
          Why SJC prices may differ from XAU/USD
        </SubHeading>

        <Paragraph>
          Domestic branded gold prices, including
          quotations for SJC gold bars, can reflect
          local supply, demand, distribution
          conditions, currency movements and
          regulatory arrangements.
        </Paragraph>

        <Paragraph>
          Consequently, converting XAU/USD into
          Vietnamese dong does not necessarily
          reproduce the price quoted by a domestic
          gold dealer.
        </Paragraph>

        <Paragraph>
          For a more detailed explanation of
          international gold pricing, read our guide
          to{" "}
          <InternalLink href="/en/articles/gold-spread-trading-costs">
            gold spreads and trading costs
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* ===================================================
          INTERNATIONAL FINANCIAL MARKETS
      =================================================== */}

      <ArticleSection
        id="financial-markets"
        eyebrow="Global financial instruments"
        title="Forex, gold, oil and international indices"
      >
        <Paragraph>
          Vietnamese residents researching
          international markets frequently encounter
          instruments ranging from major currency
          pairs to gold and US equity indices.
          Each instrument has different economic
          drivers, pricing conventions and
          regulatory considerations.
        </Paragraph>

        <Table
          title="International financial instruments"
          headers={[
            "Instrument",
            "Major market influences",
          ]}
          rows={[
            [
              "EUR/USD",
              "Federal Reserve and ECB monetary policy",
            ],
            [
              "USD/JPY",
              "US and Japanese interest rates and yen sentiment",
            ],
            [
              "AUD/USD",
              "Australian monetary policy and regional economic trends",
            ],
            [
              "XAU/USD",
              "US dollar, real yields and global risk sentiment",
            ],
            [
              "WTI and Brent oil",
              "Energy supply, demand and production policy",
            ],
            [
              "Nasdaq 100",
              "Technology company earnings and US interest rates",
            ],
            [
              "S&P 500",
              "US corporate earnings and economic conditions",
            ],
          ]}
        />

        <SubHeading>
          USD/VND and Vietnam's export economy
        </SubHeading>

        <Paragraph>
          Movements in USD/VND are particularly
          relevant to Vietnamese importers,
          exporters, international businesses
          and households receiving foreign
          currency income.
        </Paragraph>

        <Paragraph>
          Vietnam's exchange rate environment is
          influenced by domestic monetary policy,
          banking conditions, international trade,
          capital flows and movements in the US
          dollar.
        </Paragraph>

        <Paragraph>
          USD/VND is not necessarily available as
          a conventional retail leveraged trading
          instrument on international forex
          platforms. Domestic exchange rates and
          authorized banking services have their
          own regulatory framework.
        </Paragraph>

        <SubHeading>
          Domestic Vietnamese securities markets
        </SubHeading>

        <Paragraph>
          Vietnam's domestic securities market
          includes the Ho Chi Minh Stock Exchange,
          commonly known as HOSE, and the Hanoi
          Stock Exchange, HNX.
        </Paragraph>

        <Paragraph>
          Investing through authorized domestic
          securities institutions differs from
          entering offshore derivative contracts
          that reference global equity prices.
          Product ownership, legal requirements
          and investor rights should be considered
          separately.
        </Paragraph>
      </ArticleSection>

      {/* ===================================================
          TRADING HOURS IN VIETNAM
      =================================================== */}

      <ArticleSection
        id="market-hours"
        eyebrow="Vietnam time — UTC+7"
        title="Forex market opening hours in Vietnam"
      >
        <Paragraph>
          Vietnam uses Indochina Time, UTC+7,
          throughout the year. Hanoi, Ho Chi Minh
          City and Da Nang therefore share the same
          local trading session schedule.
        </Paragraph>

        <Paragraph>
          Vietnam does not observe daylight saving
          time. However, London and New York do,
          causing their corresponding Vietnamese
          market hours to shift during the year.
        </Paragraph>

        <Table
          title="Major forex sessions in Vietnam time"
          headers={[
            "Trading session",
            "Standard time",
            "Daylight saving time",
          ]}
          rows={[
            [
              "Tokyo",
              "07:00 – 16:00",
              "07:00 – 16:00",
            ],
            [
              "London",
              "15:00 – 00:00",
              "14:00 – 23:00",
            ],
            [
              "New York",
              "20:00 – 05:00",
              "19:00 – 04:00",
            ],
            [
              "London–New York overlap",
              "20:00 – 00:00",
              "19:00 – 23:00",
            ],
          ]}
        />

        <Paragraph>
          The table uses conventional market
          session definitions. Actual instrument
          trading schedules may vary by exchange,
          trading venue, public holiday and
          platform provider.
        </Paragraph>

        <SubHeading>
          Asian market hours
        </SubHeading>

        <Paragraph>
          The Tokyo session corresponds closely
          with Vietnam's working day. Economic
          developments from Japan, China,
          Australia and other Asian markets may
          influence regional currency sentiment
          during this period.
        </Paragraph>

        <SubHeading>
          European and US market hours
        </SubHeading>

        <Paragraph>
          The London session begins during the
          Vietnamese afternoon, while the New
          York session begins in the evening.
        </Paragraph>

        <Paragraph>
          The overlap between European and US
          market activity often features higher
          liquidity in major currency pairs.
          Important economic releases can also
          increase volatility, spreads and
          execution uncertainty.
        </Paragraph>

        <Table
          title="US stock market regular hours in Vietnam"
          headers={[
            "US season",
            "Opening time",
            "Closing time",
          ]}
          rows={[
            [
              "US standard time",
              "21:30",
              "04:00 next day",
            ],
            [
              "US daylight saving time",
              "20:30",
              "03:00 next day",
            ],
          ]}
        />

        <Paragraph>
          Read our{" "}
          <InternalLink href="/en/articles/new-york-forex-session">
            New York forex session guide
          </InternalLink>{" "}
          or explore the{" "}
          <InternalLink href="/en/tools/market-hours">
            global market hours tool
          </InternalLink>{" "}
          for additional market timing information.
        </Paragraph>

        <Note title="Seasonal clock changes">
          The United Kingdom and United States
          do not always change their clocks on
          the same dates. During transition weeks,
          the London–New York overlap may differ
          from the standard seasonal schedule.
        </Note>
      </ArticleSection>

      {/* ===================================================
          TAXATION
      =================================================== */}

      <ArticleSection
        id="taxation"
        eyebrow="Vietnam financial considerations"
        title="Forex trading tax considerations for Vietnam residents"
      >
        <Paragraph>
          The tax treatment of income in Vietnam
          depends on the individual's tax
          residence, the nature of the income,
          its source and the applicable
          legislation.
        </Paragraph>

        <Paragraph>
          Foreign-denominated income is not
          automatically outside the scope of
          Vietnamese taxation. Similarly, the
          fact that a platform does not deduct
          local tax does not independently
          establish that no obligations exist.
        </Paragraph>

        <Table
          title="Relevant financial and tax considerations"
          headers={[
            "Consideration",
            "Why it matters",
          ]}
          rows={[
            [
              "Tax residence",
              "Determines relevant personal income tax rules",
            ],
            [
              "Income classification",
              "Different income categories may have different treatment",
            ],
            [
              "Foreign-source income",
              "May involve separate reporting considerations",
            ],
            [
              "Currency conversion",
              "Relevant to determining monetary values for records",
            ],
            [
              "Transaction documentation",
              "Helps establish the nature and source of funds",
            ],
            [
              "Legal status of activity",
              "Separate from the question of taxation",
            ],
          ]}
        />

        <Paragraph>
          There is no single universal forex profit
          tax percentage that can be reliably applied
          to every Vietnamese resident and every
          type of offshore financial transaction.
        </Paragraph>

        <Paragraph>
          Individual circumstances require
          assessment under current Vietnamese
          legislation by an appropriately
          qualified local professional.
        </Paragraph>
      </ArticleSection>

      {/* ===================================================
          FOREX SCAMS
      =================================================== */}

      <ArticleSection
        id="broker-scams"
        eyebrow="Investor protection"
        title="Forex scams in Vietnam and warning signs to recognize"
      >
        <Paragraph>
          Fraudulent investment schemes can use
          the appearance of legitimate financial
          trading to attract deposits. Professional
          websites, trading dashboards and local
          representatives may be used to create
          an impression of credibility.
        </Paragraph>

        <Paragraph>
          In Vietnam, unsolicited investment
          discussions through social media,
          messaging applications and private
          groups can expose individuals to
          misleading investment promotions.
        </Paragraph>

        <Table
          title="Common forex investment warning signs"
          headers={[
            "Warning sign",
            "Potential concern",
          ]}
          rows={[
            [
              "Guaranteed monthly profits",
              "Misrepresentation of investment risk",
            ],
            [
              "Unsolicited Zalo or Telegram groups",
              "Unverified advisers or investment promoters",
            ],
            [
              "Transfers to personal bank accounts",
              "Unclear fund custody or beneficiary identity",
            ],
            [
              "Fake international licenses",
              "Misrepresentation of regulatory authorization",
            ],
            [
              "Withdrawal release fees",
              "Attempt to obtain further payments",
            ],
            [
              "Urgent deposit requests",
              "Pressure-based financial solicitation",
            ],
            [
              "Guaranteed trading robots",
              "Unsupported automated profit claims",
            ],
            [
              "Remote access requests",
              "Potential compromise of personal or financial information",
            ],
          ]}
        />

        <SubHeading>
          Fake brokerage account balances
        </SubHeading>

        <Paragraph>
          A manipulated trading interface may display
          profits even when no corresponding
          financial transactions have occurred.
          Early withdrawals may also be used to
          build confidence before larger amounts
          are requested.
        </Paragraph>

        <SubHeading>
          Cloned international forex brokers
        </SubHeading>

        <Paragraph>
          A fraudulent website may copy the name,
          branding, regulatory details or license
          number of an established brokerage
          company.
        </Paragraph>

        <Paragraph>
          Matching a company's license number
          is insufficient if the domain,
          contractual organization or contact
          details belong to an unrelated party.
        </Paragraph>

        <SubHeading>
          Reporting suspicious financial activity
        </SubHeading>

        <Paragraph>
          Suspected financial fraud may warrant
          contacting the relevant bank, Vietnamese
          law enforcement and the appropriate
          regulatory authority. Preserve relevant
          communications, transaction records
          and beneficiary details.
        </Paragraph>

        <Note title="Investor protection limitations">
          Customers of unauthorized investment
          platforms may face substantial difficulties
          recovering their funds or enforcing
          contractual rights. Overseas financial
          regulation does not guarantee access
          to a compensation scheme in Vietnam.
        </Note>
      </ArticleSection>

    </CountryLayout>
  );
}