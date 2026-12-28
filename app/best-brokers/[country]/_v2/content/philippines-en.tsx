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
import CountryDataTable from "../components/CountryDataTable";
import CountryRelatedArticles from "../components/CountryRelatedArticles";

import { getCountryV2Data } from "../lib/getCountryData";

/* =========================================================
   PHILIPPINES — ENGLISH COUNTRY PAGE V2

   Preserve existing English SEO metadata,
   canonical URL, slug and original publication date.
========================================================= */

export const PHILIPPINES_EN_TITLE =
  "Best Forex Brokers in Philippines 2027";

export const PHILIPPINES_EN_DOCUMENT_TITLE =
  "Best Forex Brokers in Philippines 2027 | Broker Alarab";

// Editorial description for the V2 content.
// Preserve the existing route Meta Description.

export const PHILIPPINES_EN_DESCRIPTION =
  "Compare forex brokers in the Philippines for 2027, including trading accounts, spreads, platforms, PHP account currencies, local payment systems and Philippine SEC regulatory requirements.";

export const PHILIPPINES_EN_UPDATED = "2026-12-28";

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const CONTENTS = [
  {
    id: "top-brokers",
    label: "Best forex brokers in the Philippines",
  },
  {
    id: "compare-accounts",
    label: "Compare forex trading accounts",
  },
  {
    id: "forex-regulation",
    label: "Forex trading regulation in the Philippines",
  },
  {
    id: "php-accounts",
    label: "Forex brokers and Philippine Peso accounts",
  },
  {
    id: "local-payments",
    label: "GCash, Maya and local bank transfers",
  },
  {
    id: "currency-conversion",
    label: "PHP to USD conversion and trading costs",
  },
  {
    id: "minimum-deposit",
    label: "Minimum deposits and forex account types",
  },
  {
    id: "low-spread-accounts",
    label: "Low-spread and ECN forex accounts",
  },
  {
    id: "trading-platforms",
    label: "Forex trading platforms and mobile apps",
  },
  {
    id: "trading-hours",
    label: "Forex trading sessions in Philippine time",
  },
  {
    id: "financial-markets",
    label: "USD/PHP, gold and international markets",
  },
  {
    id: "overseas-filipinos",
    label: "Forex account considerations for OFWs",
  },
  {
    id: "broker-selection",
    label: "How we compare forex brokers",
  },
  {
    id: "forex-tax",
    label: "Forex trading taxes in the Philippines",
  },
  {
    id: "investment-scams",
    label: "Forex scams and investor protection",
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
    name: "Securities and Exchange Commission Philippines (SEC)",
    url: "https://www.sec.gov.ph/",
    description:
      "Official information on securities regulation, investment solicitations, forex-related advisories and investor protection in the Philippines.",
  },
  {
    name: "Bangko Sentral ng Pilipinas (BSP)",
    url: "https://www.bsp.gov.ph/",
    description:
      "Official information on Philippine foreign exchange regulations, supervised financial institutions, banking services, payment systems and exchange rates.",
  },
];

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQS = [
  {
    question: "What are the best forex brokers in the Philippines in 2027?",
    answer:
      "A meaningful broker comparison examines the contracting legal entity, regulatory permissions, trading costs, account currencies, platform features and client protection. Broker Alarab compares published brokerage conditions and account characteristics. Inclusion in a comparison does not establish authorisation to offer forex or CFD services in the Philippines.",
  },
  {
    question: "Is forex trading legal in the Philippines?",
    answer:
      "The Philippine SEC has issued advisories concerning forex trading, commodity futures and offshore investment platforms. Its advisory dated 17 August 2026 reiterated the suspension of commodity futures and forex activities falling within the relevant investment framework. Legitimate foreign currency transactions through appropriately regulated financial institutions are treated separately. Residents should verify the legal status of the specific service rather than assume that offshore availability establishes permission.",
  },
  {
    question: "Are there SEC-regulated retail forex brokers in the Philippines?",
    answer:
      "The SEC has stated that the relevant commodity futures and forex investment activities remain suspended pending an appropriate regulatory framework. Ordinary corporate registration is not equivalent to permission to offer leveraged retail forex or CFD services. Any claimed Philippine authorisation should be verified directly with the SEC.",
  },
  {
    question: "What is the difference between the Philippine SEC and BSP?",
    answer:
      "The SEC oversees securities-related activities, investment solicitations and relevant capital market regulation. The BSP supervises banks and other financial institutions within its mandate, as well as important aspects of foreign exchange and payment systems. A banking or payment relationship does not establish brokerage authorisation.",
  },
  {
    question: "Can forex brokers offer Philippine Peso trading accounts?",
    answer:
      "Some international trading providers may support different account currencies. However, displaying deposit amounts in PHP or accepting PHP payments is not the same as maintaining a PHP-denominated trading balance. The account currency and regulatory eligibility must be checked for the specific product and legal entity.",
  },
  {
    question: "Can GCash be used for forex broker payments?",
    answer:
      "GCash is a Philippine digital payment service. Its availability does not mean that a particular brokerage is supported or authorised. Brokerage-related payments depend on applicable regulations, payment provider policies and the legal status of the recipient.",
  },
  {
    question: "What is the difference between InstaPay and PESONet?",
    answer:
      "InstaPay facilitates near-instant domestic electronic transfers through participating financial institutions. PESONet processes transactions in scheduled batches. Neither payment infrastructure independently authorises an investment platform or forex brokerage.",
  },
  {
    question: "How does USD/PHP affect a USD-denominated trading account?",
    answer:
      "The peso value of a USD-denominated balance changes when the USD/PHP exchange rate changes. Even if the dollar balance remains unchanged, its Philippine Peso equivalent may increase or decrease. Currency conversion charges can further affect the amount received.",
  },
  {
    question: "What is the minimum deposit for forex trading accounts?",
    answer:
      "Minimum deposits vary by brokerage, account type and legal entity. An advertised minimum is a funding requirement rather than a measure of financial suitability, potential losses or regulatory approval.",
  },
  {
    question: "What time does the London forex session open in the Philippines?",
    answer:
      "The London session conventionally opens around 4:00 PM Philippine time during UK standard time and 3:00 PM during British Summer Time. The Philippines remains on UTC+8 throughout the year.",
  },
  {
    question: "What time does the New York forex session open in the Philippines?",
    answer:
      "The conventional New York forex session begins around 9:00 PM Philippine time during US standard time and 8:00 PM during US daylight saving time. Individual financial instruments may have different opening hours.",
  },
  {
    question: "Which forex trading platforms are commonly available internationally?",
    answer:
      "International providers may offer MetaTrader 4, MetaTrader 5, cTrader, TradingView integrations or proprietary trading applications. Platform availability does not establish Philippine regulatory approval or permission to offer a particular investment product.",
  },
  {
    question: "Can Filipino overseas workers use the same forex account conditions?",
    answer:
      "Brokerage eligibility usually depends on actual residence, the contracting entity and applicable law. Filipino citizens living abroad may encounter different restrictions, account terms and tax considerations from residents of the Philippines.",
  },
  {
    question: "Do forex traders pay tax in the Philippines?",
    answer:
      "Tax treatment depends on residency, the source and classification of income, the financial product and individual circumstances. Philippine resident citizens and non-resident citizens may have different tax obligations. A foreign account does not automatically establish a tax exemption.",
  },
  {
    question: "Does an ASIC, FCA or CySEC licence provide local protection?",
    answer:
      "An overseas licence applies to the relevant regulated legal entity and its authorised activities. It does not automatically confer Philippine authorisation or extend every overseas investor protection mechanism to Philippine residents.",
  },
  {
    question: "Are forex copy trading and managed accounts regulated in the Philippines?",
    answer:
      "The SEC's August 2026 advisory specifically addressed investment solicitations involving managed forex accounts, copy trading, automated trading and related schemes. The regulatory status of the person, platform and activity must be independently established.",
  },
  {
    question: "How can I identify a forex investment scam?",
    answer:
      "Warning signs include guaranteed profits, unofficial payment instructions, cloned financial websites, unverifiable regulatory certificates, requests for account credentials and demands for additional fees to release withdrawals. Verify the recipient and report suspected unauthorised investment activities to the Philippine SEC.",
  },
];

/* =========================================================
   PHILIPPINES — COUNTRY PAGE
========================================================= */

export default async function PhilippinesEnglishPage() {
  const data = await getCountryV2Data("philippines");

  if (!data) notFound();

  const { page, rankings, accounts } = data;

  /*
   * Preserve Supabase rankings, broker ratings,
   * review information and trading account data.
   *
   * Disable direct live-account referral buttons
   * for this country-specific informational page.
   */

  const informationalRankings = rankings.map((row) => ({
    ...row,
    broker: {
      ...row.broker,
      real_account_url: "",
    },
  }));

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
    "https://brokeralarab.com/en/best-brokers/philippines";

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
        name: PHILIPPINES_EN_TITLE,
        description: PHILIPPINES_EN_DESCRIPTION,
        inLanguage: "en-PH",
        dateModified: PHILIPPINES_EN_UPDATED,
        spatialCoverage: {
          "@type": "Country",
          name: "Philippines",
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url:
            "https://brokeralarab.com/countries/philippines.webp",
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
            name: "Philippines",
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
        title: "Best Forex Brokers in the Philippines 2027",
        description:
          "Compare forex broker ratings, trading accounts, spreads, commissions and platforms. Explore Philippine Peso account currencies, GCash and Maya payment considerations, USD/PHP conversion costs, SEC regulations and forex market hours in Philippine time.",
        mobileDescription:
          "Compare forex brokers, PHP accounts, trading fees, mobile platforms and Philippine regulatory requirements.",
        heroImage: "/countries/philippines.webp",
        heroImageAlt:
          "Forex broker comparison, Philippine Peso and international financial markets in the Philippines",
        author: "Broker Alarab Editorial Team",
        updatedAt: PHILIPPINES_EN_UPDATED,
      }}
      contents={contents}
      faqs={FAQS}
      sources={SOURCES}
      riskWarning="Leveraged forex and CFD products involve significant financial risk and may result in the loss of all funds committed to trading. The Philippine SEC has issued advisories concerning unauthorised forex-related investment activities. International licences, accessible trading platforms and local payment services do not establish Philippine regulatory authorisation. Broker Alarab provides comparative and educational information, not individual investment recommendations, and may receive compensation through commercial relationships."
      overview={
        <>
          <Note title="Important regulatory information for Philippine residents">
            The Philippine SEC reiterated its position
            concerning unauthorised forex and related
            investment activities in an advisory dated
            17 August 2026. The broker and account
            comparisons below are provided for research
            and informational purposes. They do not
            establish Philippine authorisation or
            eligibility to open or fund an account.
            International licences must not be interpreted
            as local regulatory approval.
          </Note>

          <BrokerRanking
            language="en"
            rankings={informationalRankings}
            countryName={page.country_name_en}
            sponsor={null}
          />

          <AccountComparison
            language="en"
            rankings={informationalRankings}
            accounts={accounts}
            countryName={page.country_name_en}
            sponsor={null}
          />
        </>
      }
      beforeFaq={null}
      footer={
        <CountryRelatedArticles
          countryCode={page.country_code}
          countryName={page.country_name_en}
          language="en"
          fallbackSlugs={[
            "how-to-verify-forex-broker-license",
            "standard-vs-raw-spread",
            "london-forex-session",
            "new-york-forex-session",
            "high-leverage-trading-risks",
          ]}
        />
      }
    >

      {/* =====================================================
          PHILIPPINE FOREX REGULATION
      ===================================================== */}

      <ArticleSection
        id="forex-regulation"
        eyebrow="Philippine financial regulation"
        title="Is forex trading legal in the Philippines?"
      >
        <Paragraph>
          Understanding the legal position of forex
          trading in the Philippines requires a
          distinction between ordinary foreign currency
          transactions and leveraged financial
          investment products.
        </Paragraph>

        <Paragraph>
          Philippine residents regularly encounter
          foreign exchange through international
          remittances, travel, overseas employment,
          business payments and currency conversion.
          These activities are different from
          speculative margin trading through an
          online forex or CFD platform.
        </Paragraph>

        <SubHeading>
          Securities and Exchange Commission Philippines
        </SubHeading>

        <Paragraph>
          The Securities and Exchange Commission
          (SEC) is responsible for relevant securities
          regulation, investment solicitations and
          capital market oversight in the Philippines.
        </Paragraph>

        <Paragraph>
          The Commission has issued several advisories
          concerning foreign exchange trading,
          foreign-registered investment platforms and
          leveraged financial instruments.
        </Paragraph>

        <SubHeading>
          Philippine SEC forex advisory — August 2026
        </SubHeading>

        <Paragraph>
          On 17 August 2026, the SEC published an
          advisory addressing unauthorised investment
          solicitations involving forex trading and
          related investment arrangements.
        </Paragraph>

        <Paragraph>
          The advisory referred to Section 11 of
          Republic Act No. 8799, the Securities
          Regulation Code, and the relevant
          implementing rules governing commodity
          futures and related financial activities.
        </Paragraph>

        <Paragraph>
          The Commission reiterated that commodity
          futures trading, including forex activities
          falling within the relevant investment
          framework, remains suspended pending the
          introduction of an appropriate regulatory
          framework.
        </Paragraph>

        <Paragraph>
          The advisory also addressed investment
          solicitations associated with managed
          trading accounts, copy trading, trading bots,
          proprietary trading programmes and other
          forex-related arrangements.
        </Paragraph>

        <Note title="Foreign regulation is not Philippine authorisation">
          A brokerage registered or licensed in
          another country does not automatically
          possess permission to offer securities,
          investment contracts or leveraged trading
          services within the Philippines.
        </Note>

        <SubHeading>
          What is the role of Bangko Sentral ng Pilipinas?
        </SubHeading>

        <Paragraph>
          Bangko Sentral ng Pilipinas (BSP) is the
          Philippine central bank. Its responsibilities
          include monetary policy, supervision of
          financial institutions within its mandate,
          foreign exchange regulation and oversight
          of important payment systems.
        </Paragraph>

        <Paragraph>
          Authorised banks, money changers and
          remittance institutions may conduct
          legitimate currency-related transactions
          subject to applicable financial regulations.
        </Paragraph>

        <Paragraph>
          This should not be confused with permission
          to provide speculative leveraged forex
          or CFD investment services.
        </Paragraph>

        <Table
          title="Financial regulation in the Philippines"
          headers={[
            "Authority",
            "Responsibilities relevant to forex",
          ]}
          rows={[
            [
              "SEC Philippines",
              "Securities regulation, investment solicitations and related investor protection",
            ],
            [
              "Bangko Sentral ng Pilipinas",
              "Banking oversight, foreign exchange rules and payment infrastructure",
            ],
            [
              "Overseas financial regulators",
              "Supervision of specific foreign legal entities within their jurisdictions",
            ],
            [
              "Philippine financial institutions",
              "Financial services within their individual regulatory permissions",
            ],
          ]}
        />

        <SubHeading>
          Corporate registration vs investment authorisation
        </SubHeading>

        <Paragraph>
          A company may legitimately exist as a
          registered corporation without possessing
          permission to offer investment services.
        </Paragraph>

        <Paragraph>
          Investors should distinguish ordinary company
          registration from the specific regulatory
          authority required for offering a particular
          financial product.
        </Paragraph>

        <Paragraph>
          Our guide on{" "}
          <InternalLink href="/en/articles/how-to-verify-forex-broker-license">
            verifying forex broker licences
          </InternalLink>{" "}
          explains how legal entities, official
          registration records and regulatory
          permissions differ.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          PHILIPPINE PESO ACCOUNTS
      ===================================================== */}

      <ArticleSection
        id="php-accounts"
        eyebrow="Philippine Peso account currencies"
        title="Forex brokers with PHP trading accounts"
      >
        <Paragraph>
          One of the most relevant considerations
          for Philippine residents researching
          international financial platforms is the
          currency in which account balances,
          deposits and withdrawals are recorded.
        </Paragraph>

        <Paragraph>
          While the Philippine Peso is the local
          currency, many international trading
          products use the US dollar as their
          primary account currency.
        </Paragraph>

        <SubHeading>
          What is a PHP-denominated trading account?
        </SubHeading>

        <Paragraph>
          A trading account denominated in Philippine
          Peso records its relevant monetary balances
          in PHP. Depending on the account structure,
          this may include available funds, equity,
          margin requirements and trading results.
        </Paragraph>

        <Paragraph>
          However, a website that displays an
          equivalent deposit amount in pesos does
          not necessarily provide a PHP-denominated
          account.
        </Paragraph>

        <Table
          title="Understanding PHP and USD account arrangements"
          headers={[
            "Account arrangement",
            "How it works",
            "Currency consideration",
          ]}
          rows={[
            [
              "PHP-denominated account",
              "Account balances are recorded in pesos",
              "Foreign instruments may still require conversion",
            ],
            [
              "USD-denominated account",
              "Account balances are recorded in US dollars",
              "Peso-equivalent balance changes with USD/PHP",
            ],
            [
              "PHP payment facility",
              "A payment is initiated in Philippine Peso",
              "Funds may be converted to another account currency",
            ],
            [
              "PHP price display",
              "The interface shows an estimated peso value",
              "Does not establish actual PHP account denomination",
            ],
          ]}
        />

        <SubHeading>
          PHP account currency is not the same as USD/PHP trading
        </SubHeading>

        <Paragraph>
          The currency used to record an account
          balance and the financial instruments
          available through that account are
          separate features.
        </Paragraph>

        <Paragraph>
          A provider could offer a PHP account
          without listing USD/PHP as a tradable
          instrument. Similarly, a provider might
          offer emerging-market currency pairs
          while maintaining all client balances
          in USD.
        </Paragraph>

        <SubHeading>
          Understanding account currency exposure
        </SubHeading>

        <Paragraph>
          When financial assets or account balances
          are denominated in another currency,
          their equivalent value in Philippine Peso
          changes as the exchange rate moves.
        </Paragraph>

        <Paragraph>
          A stable dollar balance is therefore
          not necessarily a stable peso balance.
          This distinction can be important when
          assessing the total financial outcome
          of a foreign-currency account.
        </Paragraph>

        <Note title="PHP account availability">
          The presence of PHP in a payment
          interface or account currency list does
          not establish brokerage authorisation
          or account eligibility for Philippine
          residents.
        </Note>
      </ArticleSection>

      {/* =====================================================
          PHILIPPINE PAYMENT SYSTEMS
      ===================================================== */}

      <ArticleSection
        id="local-payments"
        eyebrow="GCash, Maya and Philippine banking"
        title="Forex deposits and withdrawals in the Philippines"
      >
        <Paragraph>
          The Philippine financial system combines
          conventional banking services with widely
          used mobile wallets and electronic fund
          transfer infrastructure.
        </Paragraph>

        <Paragraph>
          Residents researching financial platforms
          commonly encounter GCash, Maya, domestic
          bank transfers, debit cards and
          international transfers.
        </Paragraph>

        <Paragraph>
          Each service operates under its own
          financial policies and transaction
          requirements. Availability of a payment
          channel should not be interpreted as
          permission for a particular investment
          activity.
        </Paragraph>

        <SubHeading>
          GCash and Maya
        </SubHeading>

        <Paragraph>
          GCash and Maya are familiar digital
          financial services in the Philippines.
          Their mobile applications provide
          consumers with access to different
          payment and financial functions.
        </Paragraph>

        <Paragraph>
          The appearance of a wallet name or logo
          on a financial platform does not
          establish an authorised relationship
          with the wallet provider.
        </Paragraph>

        <Paragraph>
          A legitimate mobile wallet may also
          be misused by individuals collecting
          investment funds through unauthorised
          arrangements.
        </Paragraph>

        <SubHeading>
          InstaPay vs PESONet
        </SubHeading>

        <Paragraph>
          InstaPay and PESONet form important
          components of Philippine electronic
          payment infrastructure.
        </Paragraph>

        <Paragraph>
          InstaPay facilitates near-instant
          electronic transfers among participating
          financial institutions. PESONet processes
          payments through scheduled transaction
          batches rather than individual
          instantaneous settlement.
        </Paragraph>

        <Table
          title="Philippine electronic payment systems"
          headers={[
            "Payment system",
            "Main characteristics",
            "Important limitation",
          ]}
          rows={[
            [
              "InstaPay",
              "Near-instant domestic transfers",
              "Participating institutions and applicable limits",
            ],
            [
              "PESONet",
              "Electronic transfers processed in batches",
              "Settlement depends on processing schedules",
            ],
            [
              "GCash",
              "Mobile financial and payment services",
              "Subject to provider policies and transaction eligibility",
            ],
            [
              "Maya",
              "Digital payment and related financial services",
              "Availability depends on the particular service",
            ],
            [
              "Bank transfer",
              "Transfers through regulated banking institutions",
              "Fees, account ownership and compliance requirements",
            ],
            [
              "Visa / Mastercard",
              "Card-based payment infrastructure",
              "Issuer restrictions and possible conversion charges",
            ],
          ]}
        />

        <SubHeading>
          Philippine banks and foreign-currency transfers
        </SubHeading>

        <Paragraph>
          BDO, BPI and Metrobank are examples
          of familiar Philippine banking institutions.
          Their services may include electronic
          transfers, foreign currency accounts
          or international payment facilities,
          depending on the relevant product.
        </Paragraph>

        <Paragraph>
          The use of a recognised Philippine bank
          by a payment recipient does not establish
          permission for that recipient to offer
          forex or CFD investment services.
        </Paragraph>

        <SubHeading>
          Why instant payment does not mean instant withdrawal
        </SubHeading>

        <Paragraph>
          A domestic payment infrastructure may
          process eligible transfers quickly.
          However, a financial platform may have
          its own verification, settlement and
          withdrawal review requirements.
        </Paragraph>

        <Paragraph>
          These processes are separate from the
          underlying bank or mobile wallet transfer.
          The speed of the payment system does
          not guarantee the speed of any brokerage
          withdrawal.
        </Paragraph>

        <Note title="Payment safety">
          Do not interpret the availability of
          GCash, Maya or bank transfers as proof
          that an investment platform is authorised.
          Never disclose banking passwords, wallet
          credentials or one-time authentication
          codes to an unsolicited representative.
        </Note>
      </ArticleSection>

      {/* =====================================================
          CURRENCY CONVERSION
      ===================================================== */}

      <ArticleSection
        id="currency-conversion"
        eyebrow="PHP to USD currency conversion"
        title="How currency conversion affects forex trading costs"
      >
        <Paragraph>
          The total financial cost associated
          with a foreign-currency trading account
          can extend beyond published spreads
          and commissions.
        </Paragraph>

        <Paragraph>
          For Philippine residents, the exchange
          rate between the Philippine Peso and
          US dollar can affect the equivalent
          value of foreign-currency balances
          and the cost of currency conversion.
        </Paragraph>

        <SubHeading>
          An example of USD/PHP currency exposure
        </SubHeading>

        <Paragraph>
          The following hypothetical example
          illustrates how a USD-denominated
          balance can change in peso terms even
          when its dollar value remains constant.
        </Paragraph>

        <Table
          title="Illustrative value of a USD account in PHP"
          headers={[
            "USD balance",
            "Illustrative USD/PHP rate",
            "Equivalent peso value",
          ]}
          rows={[
            ["$200", "PHP 50.00", "PHP 10,000"],
            ["$200", "PHP 49.00", "PHP 9,800"],
            ["$200", "PHP 51.00", "PHP 10,200"],
            ["$200", "PHP 52.00", "PHP 10,400"],
          ]}
        />

        <Note title="Illustrative exchange rates">
          The exchange rates above are hypothetical
          and are not current market quotations.
          They exclude bank fees, conversion margins
          and other transaction costs.
        </Note>

        <SubHeading>
          Understanding currency conversion charges
        </SubHeading>

        <Paragraph>
          An institution may apply its own exchange
          rate when converting money from PHP to USD
          or from USD back to PHP.
        </Paragraph>

        <Paragraph>
          The difference between the applied
          exchange rate and a reference market
          rate can produce an additional cost
          even when a transaction is advertised
          as having no separate conversion fee.
        </Paragraph>

        <Table
          title="Potential costs beyond the trading spread"
          headers={[
            "Cost",
            "How it may arise",
          ]}
          rows={[
            [
              "Currency conversion margin",
              "Difference between reference and applied exchange rates",
            ],
            [
              "International transfer fee",
              "Charges applied by sending or receiving institutions",
            ],
            [
              "Intermediary bank fee",
              "Potential additional charges during international transfers",
            ],
            [
              "Card currency conversion",
              "Foreign transaction or currency conversion fees",
            ],
            [
              "Repeated currency conversion",
              "Additional costs when funds change denomination multiple times",
            ],
            [
              "Account financing",
              "Charges associated with certain open leveraged positions",
            ],
          ]}
        />

        <SubHeading>
          Why a zero-fee deposit may still involve costs
        </SubHeading>

        <Paragraph>
          A platform may advertise that it does
          not charge a deposit fee. This statement
          does not necessarily address charges
          imposed by banks, card issuers or other
          payment intermediaries.
        </Paragraph>

        <Paragraph>
          The complete cash flow and applicable
          conversion rates provide a more accurate
          picture of the total financial cost
          than the headline deposit fee alone.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          ACCOUNT TYPES AND MINIMUM DEPOSITS
      ===================================================== */}

      <ArticleSection
        id="minimum-deposit"
        eyebrow="Philippine forex account comparison"
        title="Minimum deposits and forex trading account types"
      >
        <Paragraph>
          International brokerage groups commonly
          publish different account categories
          with varying minimum deposits, pricing
          structures and trading conditions.
        </Paragraph>

        <Paragraph>
          For Philippine readers, converting
          advertised dollar deposit requirements
          into pesos can help explain their
          relative size. However, a minimum
          funding requirement is not a measure
          of financial suitability or risk.
        </Paragraph>

        <Table
          title="Illustrative minimum deposit values in Philippine Peso"
          headers={[
            "Advertised deposit",
            "PHP equivalent at an illustrative rate of 50",
          ]}
          rows={[
            ["$5", "PHP 250"],
            ["$10", "PHP 500"],
            ["$25", "PHP 1,250"],
            ["$50", "PHP 2,500"],
            ["$100", "PHP 5,000"],
            ["$200", "PHP 10,000"],
            ["$500", "PHP 25,000"],
          ]}
        />

        <Note title="Minimum deposit is not recommended capital">
          These amounts demonstrate currency
          conversion only. They are not recommended
          funding amounts, current exchange rates,
          broker eligibility confirmations or
          assessments of suitable trading capital.
        </Note>

        <SubHeading>
          Standard, Raw Spread and Cent accounts
        </SubHeading>

        <Paragraph>
          Account categories frequently differ
          in the relationship between spreads,
          trading commissions and contract sizes.
        </Paragraph>

        <Table
          title="Common international forex account categories"
          headers={[
            "Account type",
            "General pricing characteristics",
            "Important consideration",
          ]}
          rows={[
            [
              "Standard",
              "Often incorporates transaction costs into the spread",
              "Actual spread varies by instrument and market conditions",
            ],
            [
              "Raw Spread",
              "Typically combines tighter advertised spreads with commissions",
              "Commission must be included in the cost comparison",
            ],
            [
              "Cent / Micro",
              "May provide different balance or contract denominations",
              "Contract specifications are not identical across brokers",
            ],
            [
              "Swap-Free",
              "May exclude conventional overnight swap charges",
              "Alternative charges and holding restrictions may apply",
            ],
            [
              "Demo",
              "Uses simulated account balances",
              "Does not reproduce every aspect of real execution",
            ],
          ]}
        />

        <SubHeading>
          Minimum deposit vs minimum position exposure
        </SubHeading>

        <Paragraph>
          Two account categories with an identical
          minimum deposit may have very different
          minimum trade sizes, margin requirements
          and financial exposure.
        </Paragraph>

        <Paragraph>
          Contract sizes, leverage and instrument
          characteristics determine the financial
          implications of a position more directly
          than the initial funding threshold.
        </Paragraph>

        <Paragraph>
          Our educational guide to{" "}
          <InternalLink href="/en/articles/high-leverage-trading-risks">
            high leverage and margin risks
          </InternalLink>{" "}
          explains why small deposits do not
          necessarily translate into small
          potential losses.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SPREADS AND COMMISSIONS
      ===================================================== */}

      <ArticleSection
        id="low-spread-accounts"
        eyebrow="Trading costs and account pricing"
        title="Low-spread forex brokers and ECN account comparisons"
      >
        <Paragraph>
          Forex account comparisons often focus
          on advertised spreads starting from
          zero pips.
        </Paragraph>

        <Paragraph>
          A quoted minimum spread is only one
          element of the actual trading cost.
          Commissions, financing, execution
          differences and currency conversion
          can influence the overall financial
          result.
        </Paragraph>

        <SubHeading>
          Standard vs Raw Spread pricing
        </SubHeading>

        <Paragraph>
          Standard accounts commonly include
          a larger proportion of the transaction
          cost within the quoted spread.
        </Paragraph>

        <Paragraph>
          Raw Spread accounts may advertise
          tighter spreads while charging a
          separate commission for completed
          transactions.
        </Paragraph>

        <Table
          title="Hypothetical EUR/USD round-trip cost comparison"
          headers={[
            "Pricing model",
            "Spread cost",
            "Round-trip commission",
            "Combined cost",
          ]}
          rows={[
            [
              "Standard — 1.0 pip",
              "$10",
              "$0",
              "$10",
            ],
            [
              "Raw — 0.2 pips",
              "$2",
              "$7",
              "$9",
            ],
            [
              "Raw — 0.5 pips",
              "$5",
              "$7",
              "$12",
            ],
          ]}
        />

        <Note title="How this comparison is calculated">
          The examples assume a conventional
          EUR/USD standard lot with a USD 10
          pip value and hypothetical round-trip
          commissions. They exclude slippage,
          financing and currency conversion and
          do not represent quotes from a specific
          brokerage.
        </Note>

        <SubHeading>
          What does ECN pricing actually mean?
        </SubHeading>

        <Paragraph>
          ECN, Raw and similar account labels
          are not universally standardised.
          The underlying execution arrangements
          and contractual responsibilities can
          differ between providers.
        </Paragraph>

        <Paragraph>
          Evaluating an account requires examining
          its actual spread methodology, commission
          schedule, execution policy and legal
          provider rather than relying on the
          marketing name alone.
        </Paragraph>

        <SubHeading>
          Trading costs in Philippine Peso
        </SubHeading>

        <Paragraph>
          When an account records costs in USD,
          the Philippine Peso equivalent of
          those costs depends on the relevant
          exchange rate.
        </Paragraph>

        <Paragraph>
          For example, a hypothetical USD 10
          transaction cost equals PHP 500 at
          an illustrative rate of PHP 50 per
          dollar. Different exchange rates
          produce different local-currency
          equivalents.
        </Paragraph>

        <Paragraph>
          Readers can explore our detailed
          comparison of{" "}
          <InternalLink href="/en/articles/standard-vs-raw-spread">
            Standard and Raw Spread accounts
          </InternalLink>{" "}
          to understand the relationship between
          minimum spreads and combined trading
          costs.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          TRADING PLATFORMS
      ===================================================== */}

      <ArticleSection
        id="trading-platforms"
        eyebrow="Mobile and desktop trading technology"
        title="Forex trading platforms and mobile apps in the Philippines"
      >
        <Paragraph>
          Mobile accessibility is an important
          consideration when evaluating financial
          applications used by Philippine
          residents.
        </Paragraph>

        <Paragraph>
          A trading application's interface
          influences how users access market
          data, monitor financial exposure
          and understand account activity.
        </Paragraph>

        <SubHeading>
          MetaTrader, cTrader and TradingView
        </SubHeading>

        <Table
          title="Common international forex trading platforms"
          headers={[
            "Platform",
            "Main characteristics",
            "Evaluation considerations",
          ]}
          rows={[
            [
              "MetaTrader 4",
              "Established forex platform with charts and order management",
              "Account compatibility and available instruments",
            ],
            [
              "MetaTrader 5",
              "Multi-asset platform with advanced analytical functions",
              "Supported account types and market access",
            ],
            [
              "cTrader",
              "Trading interface with execution and market information",
              "Broker integration and account conditions",
            ],
            [
              "TradingView",
              "Advanced charting, indicators and market analysis",
              "Whether broker integration is supported",
            ],
            [
              "Broker mobile app",
              "Proprietary account and market interface",
              "Security, functionality and customer support",
            ],
          ]}
        />

        <SubHeading>
          What makes a financial trading app reliable?
        </SubHeading>

        <Paragraph>
          A practical evaluation of financial
          software includes account security,
          stability, transparent presentation
          of prices and charges, and reliable
          access to relevant account records.
        </Paragraph>

        <Paragraph>
          The application should provide clear
          information about financial exposure,
          margin usage, order status and the
          terms governing the underlying product.
        </Paragraph>

        <SubHeading>
          Mobile connectivity and financial market risks
        </SubHeading>

        <Paragraph>
          Internet interruptions, device problems,
          delayed prices and platform outages can
          complicate the management of financial
          positions.
        </Paragraph>

        <Paragraph>
          These considerations can become more
          significant during volatile international
          market announcements or unexpected
          interruptions to electricity or mobile
          connectivity.
        </Paragraph>

        <Paragraph>
          Stop-loss orders do not guarantee
          execution at the requested price
          during market gaps or unusual
          trading conditions.
        </Paragraph>

        <Note title="Technology is not a regulatory licence">
          A brokerage's integration with
          MetaTrader, cTrader or TradingView
          does not establish authorisation to
          provide financial services within
          the Philippines.
        </Note>
      </ArticleSection>

      {/* =====================================================
          FOREX MARKET HOURS
      ===================================================== */}

      <ArticleSection
        id="trading-hours"
        eyebrow="Philippine Standard Time — UTC+8"
        title="Forex trading hours in the Philippines"
      >
        <Paragraph>
          The Philippines follows Philippine
          Standard Time, UTC+8, throughout
          the year.
        </Paragraph>

        <Paragraph>
          Unlike the United Kingdom and
          United States, the Philippines
          does not observe seasonal daylight
          saving time.
        </Paragraph>

        <Paragraph>
          International forex session schedules
          consequently shift in Philippine
          local time when London and New York
          change their clocks.
        </Paragraph>

        <Table
          title="Major forex sessions in Philippine local time"
          headers={[
            "Trading session",
            "Standard time",
            "Daylight saving time",
          ]}
          rows={[
            [
              "Tokyo",
              "8:00 AM – 5:00 PM",
              "8:00 AM – 5:00 PM",
            ],
            [
              "London",
              "4:00 PM – 1:00 AM",
              "3:00 PM – 12:00 AM",
            ],
            [
              "New York",
              "9:00 PM – 6:00 AM",
              "8:00 PM – 5:00 AM",
            ],
            [
              "London–New York overlap",
              "9:00 PM – 1:00 AM",
              "8:00 PM – 12:00 AM",
            ],
          ]}
        />

        <Note title="Seasonal session changes">
          These are conventional session estimates
          in Philippine time. Overnight closing
          times fall on the following calendar
          day. UK and US daylight saving dates
          differ during certain weeks. Individual
          instruments and providers may also
          have different schedules.
        </Note>

        <SubHeading>
          The Asian session in Manila time
        </SubHeading>

        <Paragraph>
          The Asian session covers much of
          the Philippine morning and afternoon.
          Economic developments involving Japan,
          China, Australia and other regional
          markets may be relevant to international
          currency price movements.
        </Paragraph>

        <Paragraph>
          Japanese Yen and Australian Dollar
          pairs are among the instruments
          frequently examined when analysing
          developments during Asian financial
          market hours.
        </Paragraph>

        <SubHeading>
          London and New York during Philippine evening hours
        </SubHeading>

        <Paragraph>
          The London session begins in the
          Philippine afternoon, while the
          conventional New York session starts
          during the evening.
        </Paragraph>

        <Paragraph>
          This creates a different daily
          market schedule from that experienced
          by financial market participants
          in Europe or North America.
        </Paragraph>

        <Paragraph>
          The overlapping London and New York
          sessions frequently attract substantial
          activity in major currency markets.
          However, increased activity can also
          coincide with rapid changes in
          prices, spreads and execution quality.
        </Paragraph>

        <SubHeading>
          US economic announcements in Philippine time
        </SubHeading>

        <Paragraph>
          Several important US economic reports
          are conventionally released at 8:30 AM
          Eastern Time.
        </Paragraph>

        <Paragraph>
          This generally corresponds to
          9:30 PM in the Philippines during
          US standard time and 8:30 PM
          during US daylight saving time.
        </Paragraph>

        <Paragraph>
          Actual publication schedules vary
          by economic release and should
          be checked individually.
        </Paragraph>

        <Paragraph>
          Explore the{" "}
          <InternalLink href="/en/articles/london-forex-session">
            London forex session
          </InternalLink>
          , the{" "}
          <InternalLink href="/en/articles/new-york-forex-session">
            New York forex session
          </InternalLink>{" "}
          or our{" "}
          <InternalLink href="/en/tools/market-hours">
            global market hours tool
          </InternalLink>{" "}
          for additional information about
          international financial schedules.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          FINANCIAL MARKETS AND USD/PHP
      ===================================================== */}

      <ArticleSection
        id="financial-markets"
        eyebrow="Philippine and international financial markets"
        title="USD/PHP, gold and international forex markets"
      >
        <Paragraph>
          The Philippine economy is connected
          to international financial markets
          through overseas remittances,
          international trade, foreign investment
          and global economic developments.
        </Paragraph>

        <Paragraph>
          Changes in US monetary policy,
          energy prices and regional economic
          conditions can affect the local
          financial environment and the
          exchange rate of the Philippine Peso.
        </Paragraph>

        <SubHeading>
          Understanding the USD/PHP exchange rate
        </SubHeading>

        <Paragraph>
          USD/PHP expresses the value of
          one US dollar in Philippine Peso.
          When this exchange rate increases,
          a dollar corresponds to more pesos.
          When it decreases, a dollar corresponds
          to fewer pesos.
        </Paragraph>

        <Paragraph>
          The exchange rate is relevant not
          only to financial markets but also
          to overseas remittances, imported
          products, international expenses
          and foreign-currency savings.
        </Paragraph>

        <Table
          title="Factors relevant to the Philippine Peso"
          headers={[
            "Economic factor",
            "Potential financial influence",
          ]}
          rows={[
            [
              "BSP monetary policy",
              "Domestic interest rate expectations and currency conditions",
            ],
            [
              "US Federal Reserve policy",
              "US dollar strength and global capital flows",
            ],
            [
              "Overseas remittances",
              "Foreign currency inflows into the Philippine economy",
            ],
            [
              "Energy import prices",
              "Import costs and demand for foreign currencies",
            ],
            [
              "Domestic inflation",
              "Purchasing power and interest rate expectations",
            ],
            [
              "Asian economic developments",
              "Regional trade, capital flows and market sentiment",
            ],
          ]}
        />

        <SubHeading>
          International forex pairs and financial instruments
        </SubHeading>

        <Table
          title="International markets relevant to Philippine readers"
          headers={[
            "Instrument",
            "Market",
            "Relevant price drivers",
          ]}
          rows={[
            [
              "USD/PHP",
              "Philippine Peso exchange rate",
              "BSP policy, dollar demand and foreign currency flows",
            ],
            [
              "USD/JPY",
              "Forex",
              "Japanese and US monetary policy",
            ],
            [
              "AUD/USD",
              "Forex",
              "Australian rates and regional economic conditions",
            ],
            [
              "EUR/USD",
              "Forex",
              "European and US economic developments",
            ],
            [
              "XAU/USD",
              "Gold",
              "Dollar movements, interest rates and global uncertainty",
            ],
            [
              "US30 / NAS100",
              "US stock indices",
              "Corporate earnings and macroeconomic conditions",
            ],
          ]}
        />

        <SubHeading>
          Gold CFDs vs physical gold
        </SubHeading>

        <Paragraph>
          Exposure to gold prices through
          a derivative product differs from
          purchasing and owning physical gold.
        </Paragraph>

        <Paragraph>
          Gold CFDs may involve leverage,
          financing charges and broker-specific
          contract specifications. The holder
          does not necessarily own the
          underlying precious metal.
        </Paragraph>

        <SubHeading>
          Philippine Exchange vs international CFDs
        </SubHeading>

        <Paragraph>
          The Philippine Stock Exchange
          provides a domestic market for
          listed securities.
        </Paragraph>

        <Paragraph>
          Share ownership through an appropriately
          authorised securities intermediary
          should not be confused with international
          equity CFDs or derivative products
          referencing stock indices.
        </Paragraph>

        <Note title="Different financial products">
          Following the price of a currency,
          commodity or stock index does not
          establish the availability or
          regulatory eligibility of a financial
          instrument referencing that market.
        </Note>
      </ArticleSection>

      {/* =====================================================
          OVERSEAS FILIPINO WORKERS
      ===================================================== */}

      <ArticleSection
        id="overseas-filipinos"
        eyebrow="Overseas Filipino Workers — OFWs"
        title="Forex account considerations for Filipinos living overseas"
      >
        <Paragraph>
          Overseas Filipino workers and Filipino
          citizens living in other countries may
          face different financial circumstances
          from residents of the Philippines.
        </Paragraph>

        <Paragraph>
          Their banking relationships, income
          currencies, actual place of residence
          and applicable regulatory requirements
          may differ.
        </Paragraph>

        <SubHeading>
          Nationality vs country of residence
        </SubHeading>

        <Paragraph>
          Citizenship does not automatically
          determine the legal entity through
          which an international financial
          provider can offer its services.
        </Paragraph>

        <Paragraph>
          Actual country of residence can
          determine the applicable regulatory
          framework, account eligibility and
          contractual protections.
        </Paragraph>

        <Table
          title="Financial considerations for Filipinos overseas"
          headers={[
            "Factor",
            "Why it matters",
          ]}
          rows={[
            [
              "Actual country of residence",
              "Relevant financial regulations and account eligibility",
            ],
            [
              "Proof of address",
              "Verification of the applicant's current circumstances",
            ],
            [
              "Employment income currency",
              "Potential exchange rate and conversion exposure",
            ],
            [
              "Tax residency",
              "Potential differences in income reporting obligations",
            ],
            [
              "Philippine remittances",
              "Currency conversion and international transfer costs",
            ],
            [
              "Contracting legal entity",
              "Applicable protections and dispute arrangements",
            ],
          ]}
        />

        <SubHeading>
          Foreign income and Philippine financial commitments
        </SubHeading>

        <Paragraph>
          A Filipino worker earning income
          abroad may receive salary payments
          in USD, EUR, SGD, AED, SAR or
          another foreign currency.
        </Paragraph>

        <Paragraph>
          The worker may also maintain
          Philippine Peso obligations, such
          as family financial commitments,
          savings or domestic expenses.
        </Paragraph>

        <Paragraph>
          These arrangements can create
          multiple types of currency exposure
          independently of speculative
          financial market activities.
        </Paragraph>

        <SubHeading>
          Returning to the Philippines
        </SubHeading>

        <Paragraph>
          Moving permanently or temporarily
          between countries can affect financial
          account eligibility, required documents
          and the applicable terms of service.
        </Paragraph>

        <Paragraph>
          An existing account opened while
          living abroad does not automatically
          retain identical legal permissions
          after a change of residence.
        </Paragraph>

        <Note title="Accurate residency information">
          Financial providers should receive
          accurate nationality, residential
          address and tax information. A foreign
          address or overseas payment facility
          should not be used to misrepresent
          actual residence or circumvent
          applicable restrictions.
        </Note>
      </ArticleSection>

      {/* =====================================================
          BROKER COMPARISON METHODOLOGY
      ===================================================== */}

      <ArticleSection
        id="broker-selection"
        eyebrow="Broker Alarab comparison methodology"
        title="How we compare forex brokers for the Philippine market"
      >
        <Paragraph>
          Comparing international brokerage
          companies requires more than examining
          brand popularity, minimum deposits
          or headline leverage.
        </Paragraph>

        <Paragraph>
          Our comparison presents recorded
          broker ratings, trading account
          characteristics, general regulatory
          information, platforms and published
          pricing conditions.
        </Paragraph>

        <Table
          title="Philippine forex broker assessment criteria"
          headers={[
            "Evaluation factor",
            "Information examined",
          ]}
          rows={[
            [
              "Regulatory permissions",
              "Identity and authorised activities of the relevant company",
            ],
            [
              "Country eligibility",
              "Residential restrictions and product-specific availability",
            ],
            [
              "Account currencies",
              "Supported denominations and currency conversion",
            ],
            [
              "Trading costs",
              "Published spreads, commissions and financing charges",
            ],
            [
              "Trading platforms",
              "Supported software and account management features",
            ],
            [
              "Payment arrangements",
              "Documented financial transaction conditions",
            ],
            [
              "Investor protection",
              "Applicable complaint and client money arrangements",
            ],
            [
              "Account transparency",
              "Contract specifications and accessible financial records",
            ],
          ]}
        />

        <SubHeading>
          Why the broker's legal entity matters
        </SubHeading>

        <Paragraph>
          An international brokerage group may
          operate several separately registered
          companies under the same commercial
          brand.
        </Paragraph>

        <Paragraph>
          Those companies may be subject to
          different regulators, contractual
          conditions and investor protection
          obligations.
        </Paragraph>

        <Paragraph>
          A list of licences held across the
          wider group does not establish which
          company would be responsible for
          a particular client relationship.
        </Paragraph>

        <SubHeading>
          Country ratings and regulatory approval
        </SubHeading>

        <Paragraph>
          Broker Alarab's country ratings are
          editorial comparison data. They are
          not ratings assigned by the Philippine
          government or financial regulators.
        </Paragraph>

        <Paragraph>
          The broker and account tables do
          not represent a list of companies
          confirmed to possess Philippine
          authorisation for retail leveraged
          forex or CFD trading.
        </Paragraph>

        <Paragraph>
          Published account specifications may
          also differ by legal entity, financial
          instrument and jurisdiction.
        </Paragraph>

        <Note title="Commercial transparency">
          Broker Alarab may receive compensation
          through commercial relationships.
          Such a relationship does not establish
          regulatory approval, financial suitability
          or guaranteed investment performance.
        </Note>
      </ArticleSection>

      {/* =====================================================
          PHILIPPINE TAX CONSIDERATIONS
      ===================================================== */}

      <ArticleSection
        id="forex-tax"
        eyebrow="Philippine tax considerations"
        title="Are forex trading profits taxable in the Philippines?"
      >
        <Paragraph>
          Tax treatment of foreign-currency
          income, investment gains and financial
          market activities depends on the
          applicable Philippine legislation
          and individual circumstances.
        </Paragraph>

        <Paragraph>
          The classification of a financial
          activity, the source of income and
          the taxpayer's residency status
          may affect the relevant tax
          obligations.
        </Paragraph>

        <SubHeading>
          Philippine resident citizens
        </SubHeading>

        <Paragraph>
          Under the general Philippine income
          tax framework, resident citizens
          are generally subject to taxation
          on income from both Philippine
          and foreign sources, subject to
          applicable provisions and exceptions.
        </Paragraph>

        <Paragraph>
          The use of an overseas financial
          account does not, by itself,
          establish exemption from Philippine
          taxation.
        </Paragraph>

        <SubHeading>
          Non-resident citizens and OFWs
        </SubHeading>

        <Paragraph>
          Non-resident Philippine citizens
          are generally subject to different
          rules concerning the geographical
          source of taxable income.
        </Paragraph>

        <Paragraph>
          Overseas employment, citizenship
          and tax residency should not be
          treated as interchangeable concepts.
          An individual's precise classification
          must be determined under the
          applicable tax framework.
        </Paragraph>

        <Table
          title="Financial records relevant to Philippine tax reporting"
          headers={[
            "Record",
            "Purpose",
          ]}
          rows={[
            [
              "Account statements",
              "Documentation of balances and financial activity",
            ],
            [
              "Closed transaction records",
              "Identification of realised gains or losses",
            ],
            [
              "Bank and wallet statements",
              "Reconciliation of financial transfers",
            ],
            [
              "Currency conversion records",
              "Calculation of Philippine Peso-equivalent values",
            ],
            [
              "Trading expense statements",
              "Documentation of commissions and other charges",
            ],
            [
              "Residency and tax documents",
              "Assessment of the applicable taxpayer classification",
            ],
          ]}
        />

        <SubHeading>
          Deposited funds vs financial gains
        </SubHeading>

        <Paragraph>
          A transfer between financial accounts
          should be distinguished from income,
          realised gains and other financial
          activity.
        </Paragraph>

        <Paragraph>
          Accurate accounting records can help
          establish the nature of a transaction
          and provide relevant supporting
          information for tax reporting.
        </Paragraph>

        <Note title="Individual tax treatment">
          This section provides general educational
          information. Tax classification, applicable
          rates, reporting requirements and allowable
          deductions should be reviewed with a
          qualified Philippine tax professional.
          Tax reporting does not establish that
          an underlying investment activity is
          authorised.
        </Note>
      </ArticleSection>

      {/* =====================================================
          FOREX FRAUD AND INVESTOR PROTECTION
      ===================================================== */}

      <ArticleSection
        id="investment-scams"
        eyebrow="Investor protection in the Philippines"
        title="Forex scams, managed accounts and unauthorised investment schemes"
      >
        <Paragraph>
          Fraudulent investment schemes can
          imitate legitimate financial services
          by using familiar brokerage brands,
          mobile payment applications and
          professional-looking trading interfaces.
        </Paragraph>

        <Paragraph>
          Social media groups and messaging
          applications can also be used to
          promote speculative investment
          arrangements without clearly establishing
          the identity or authorisation of
          the persons involved.
        </Paragraph>

        <SubHeading>
          Guaranteed daily or weekly forex returns
        </SubHeading>

        <Paragraph>
          Currency markets involve uncertain
          price movements. Claims that a
          trading service can guarantee
          consistent profits, eliminate all
          losses or provide risk-free returns
          are significant warning signs.
        </Paragraph>

        <SubHeading>
          Copy trading and managed forex accounts
        </SubHeading>

        <Paragraph>
          The Philippine SEC's August 2026
          advisory specifically addressed
          investment solicitations involving
          managed trading accounts, copy
          trading, automated systems and
          related arrangements.
        </Paragraph>

        <Paragraph>
          A trading strategy's presentation
          as automated, professionally managed
          or technologically advanced does
          not establish the legal authority
          of the operator or the safety
          of the arrangement.
        </Paragraph>

        <SubHeading>
          Fake GCash and Maya payment requests
        </SubHeading>

        <Paragraph>
          A fraudster may request an investment
          transfer to a personal wallet or
          bank account while claiming to
          represent a recognised brokerage.
        </Paragraph>

        <Paragraph>
          Documentation, official company
          contact details and the recipient's
          legal identity are important
          elements of independently evaluating
          such communications.
        </Paragraph>

        <Table
          title="Common forex-related investment warning signs"
          headers={[
            "Warning sign",
            "Potential concern",
          ]}
          rows={[
            [
              "Guaranteed weekly income",
              "Unrealistic or misleading investment promises",
            ],
            [
              "Payments to personal mobile wallets",
              "Possible unauthorised collection of investment funds",
            ],
            [
              "Unverified broker representatives",
              "Potential identity impersonation",
            ],
            [
              "Fake regulatory certificates",
              "Misrepresentation of financial permissions",
            ],
            [
              "Withdrawal unlocking fees",
              "Possible fraudulent demands for additional money",
            ],
            [
              "Requests for GCash or banking OTPs",
              "Potential account theft or identity compromise",
            ],
            [
              "Pressure through social media groups",
              "Aggressive or deceptive investment solicitation",
            ],
          ]}
        />

        <SubHeading>
          Protecting personal and financial information
        </SubHeading>

        <Paragraph>
          Financial account passwords,
          authentication codes, mobile wallet
          credentials and sensitive identity
          documents should be handled
          carefully.
        </Paragraph>

        <Paragraph>
          An unsolicited message or social
          media account claiming to represent
          a financial company should not
          be relied upon without independent
          identity verification.
        </Paragraph>

        <SubHeading>
          Reporting suspected investment fraud
        </SubHeading>

        <Paragraph>
          The Philippine SEC maintains
          official reporting channels for
          suspected unauthorised investment
          activities, including its Enforcement
          and Investor Protection Department
          and SEC iMessage reporting service.
        </Paragraph>

        <Paragraph>
          Individuals affected by a suspicious
          payment may also need to contact
          their bank or payment service
          provider promptly.
        </Paragraph>

        <Note title="Investor protection">
          Regulatory claims, payment services
          and published financial returns
          should be independently verified.
          Suspected unauthorised investment
          activities can be reported through
          the appropriate Philippine authorities.
        </Note>
      </ArticleSection>
    </CountryLayout>
  );
}