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
   THAILAND — ENGLISH COUNTRY PAGE V2

   Preserve existing English SEO metadata,
   canonical URL, slug and original publication date.
========================================================= */

export const THAILAND_EN_TITLE =
  "Best Forex Brokers in Thailand 2027";

export const THAILAND_EN_DOCUMENT_TITLE =
  "Best Forex Brokers in Thailand 2027 | Broker Alarab";

// Editorial description only.
// Preserve the existing route Meta Description.
export const THAILAND_EN_DESCRIPTION =
  "Compare forex broker information in Thailand for 2027, including THB accounts, trading costs, platforms, PromptPay, Bank of Thailand regulations, gold trading and financial market hours.";

export const THAILAND_EN_UPDATED = "2026-12-28";

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const CONTENTS = [
  {
    id: "top-brokers",
    label: "Forex broker comparison in Thailand",
  },
  {
    id: "compare-accounts",
    label: "Compare forex account conditions",
  },
  {
    id: "forex-regulation",
    label: "Is forex trading legal in Thailand?",
  },
  {
    id: "sec-thailand",
    label: "SEC Thailand and broker investor alerts",
  },
  {
    id: "thb-accounts",
    label: "Forex brokers and Thai Baht accounts",
  },
  {
    id: "promptpay",
    label: "PromptPay and local bank transfers",
  },
  {
    id: "expat-trading",
    label: "Forex trading for expats in Thailand",
  },
  {
    id: "trading-costs",
    label: "Forex spreads and trading costs",
  },
  {
    id: "thai-gold",
    label: "Thai gold vs international gold trading",
  },
  {
    id: "tfex-currency-futures",
    label: "USD/THB and currency futures",
  },
  {
    id: "asian-markets",
    label: "Asian currencies and global markets",
  },
  {
    id: "trading-platforms",
    label: "Forex trading platforms in Thailand",
  },
  {
    id: "trading-hours",
    label: "Forex trading hours in Thailand",
  },
  {
    id: "forex-tax",
    label: "Forex trading taxes in Thailand",
  },
  {
    id: "broker-verification",
    label: "Broker verification and scam awareness",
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
    name: "Bank of Thailand — Official Forex Business Notice",
    url:
      "https://www.bot.or.th/th/news-and-media/news/news-20260625.html",
    description:
      "Official clarification published on 25 June 2026 regarding unauthorised speculative forex business activities, related payment services and foreign exchange regulations in Thailand.",
  },
  {
    name: "Securities and Exchange Commission Thailand — Investor Alert",
    url:
      "https://market.sec.or.th/public/idisc/en/investorAlert",
    description:
      "Official investor alert database covering unlicensed financial service activities and entities identified by SEC Thailand.",
  },
];

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQS = [
  {
    question:
      "What are the best forex brokers in Thailand in 2027?",
    answer:
      "Researching forex brokers in Thailand requires consideration of local regulatory restrictions, contracting legal entities, foreign regulatory licences, account currencies, trading costs and investor protection. Broker Alarab's comparative records describe international brokerage services and do not establish permission to offer retail forex services in Thailand.",
  },
  {
    question:
      "Is online forex trading legal in Thailand?",
    answer:
      "Bank of Thailand has stated that it does not grant licences for the type of speculative online forex businesses described in its official guidance. Unauthorised provision of these services and related payment activities is subject to Thai foreign exchange regulations. Different rules apply to authorised banking activities and regulated exchange-traded financial products.",
  },
  {
    question:
      "Does Bank of Thailand license retail forex brokers?",
    answer:
      "Bank of Thailand regulates foreign exchange activities and authorised financial institutions. Its June 2026 clarification states that it does not have a policy of granting licences for speculative forex businesses of the type described in the notice. A licence from an overseas regulator does not establish Thai authorisation.",
  },
  {
    question:
      "What is SEC Thailand's role in forex and CFD regulation?",
    answer:
      "SEC Thailand supervises securities and derivatives activities within its statutory remit. It publishes investor alerts concerning unlicensed activities and warns investors about unauthorised financial services, including services promoted by foreign operators.",
  },
  {
    question:
      "Can foreigners living in Thailand use international forex brokers?",
    answer:
      "Foreign nationality does not automatically remove Thai regulatory requirements. Account eligibility, residence, the contracting entity, the nature of the product and applicable legal permissions must all be considered. An accessible international website is not evidence that its services can lawfully be offered in Thailand.",
  },
  {
    question:
      "Do international forex brokers offer Thai Baht accounts?",
    answer:
      "Some international brokers include THB in their published account currency lists. However, currency availability is separate from account eligibility and local regulatory authorisation. A Thai Baht account also does not eliminate all currency-related trading costs.",
  },
  {
    question:
      "Does Exness list THB as a trading account currency?",
    answer:
      "Exness publishes THB among the available account currencies for several account categories, including Standard, Pro, Raw Spread and Zero, subject to applicable conditions. This documentation does not establish Thai authorisation or eligibility for residents of Thailand.",
  },
  {
    question:
      "Is a THB trading account different from a THB deposit?",
    answer:
      "Yes. A THB account records the account balance in Thai Baht. A THB payment may instead be converted into another account currency. The two arrangements can have different conversion and accounting implications.",
  },
  {
    question:
      "Can PromptPay be used for forex trading payments?",
    answer:
      "PromptPay is part of Thailand's domestic digital payment infrastructure. Its availability does not establish permission to fund speculative forex services. Bank of Thailand specifically identifies unauthorised forex-related payment activities in its regulatory guidance.",
  },
  {
    question:
      "Can I trade USD/THB on a regulated Thai exchange?",
    answer:
      "Thailand Futures Exchange lists USD/THB futures under its exchange contract specifications. These are regulated exchange-traded derivatives and differ from international rolling spot forex or CFD accounts. Access depends on the applicable eligibility and intermediary requirements.",
  },
  {
    question:
      "What is the difference between Thai gold and XAU/USD?",
    answer:
      "Traditional Thai gold products are commonly associated with 96.5 percent purity and local gold-weight units. XAU/USD conventionally expresses the international gold price in US dollars per troy ounce. International gold CFDs generally provide derivative exposure rather than physical ownership.",
  },
  {
    question:
      "Does Thailand have regulated gold futures?",
    answer:
      "Thailand Futures Exchange lists gold futures and Gold Online Futures with different contract specifications, including instruments referencing 96.5 percent or 99.5 percent gold. These products should not be confused with physical gold ownership or internationally marketed gold CFDs.",
  },
  {
    question:
      "What time does the Tokyo forex session open in Thailand?",
    answer:
      "The conventional Tokyo session opens at approximately 7:00 AM Thailand time. Thailand uses UTC+7 throughout the year, while Japan does not observe daylight saving time.",
  },
  {
    question:
      "What time does the London forex session open in Thailand?",
    answer:
      "The London session conventionally opens at approximately 3:00 PM Thailand time during UK standard time and 2:00 PM during British Summer Time.",
  },
  {
    question:
      "What time does the New York forex session open in Thailand?",
    answer:
      "The New York session generally opens at around 8:00 PM Thailand time during US standard time and 7:00 PM during US daylight saving time.",
  },
  {
    question:
      "Do forex traders pay taxes in Thailand?",
    answer:
      "Thailand's personal income tax framework considers tax residency, income classification and the circumstances in which foreign-sourced income is brought into Thailand. The treatment of forex or derivative-related gains depends on individual circumstances and applicable legislation.",
  },
  {
    question:
      "Does living in Thailand for 180 days affect tax residency?",
    answer:
      "Under Thailand's Revenue Code, a person staying in Thailand for periods totalling 180 days or more during a tax year is generally considered tax resident. Applicable exemptions, tax treaties and special residency arrangements may affect individual obligations.",
  },
  {
    question:
      "How can I check whether a forex company is authorised in Thailand?",
    answer:
      "Review Bank of Thailand's official guidance and SEC Thailand's licensed operator resources and investor alert database. Match the precise company name, legal entity, website and permitted activities. Foreign licences and the absence of an investor alert do not establish local authorisation.",
  },
];

/* =========================================================
   THAILAND — COUNTRY PAGE
========================================================= */

export default async function ThailandEnglishPage() {
  const data = await getCountryV2Data("thailand");

  if (!data) notFound();

  const { page, rankings, accounts } = data;

  /*
   * Thailand-specific informational presentation.
   *
   * Preserve the original Supabase data and display order.
   * Suppress direct live-account referral buttons using
   * local copies of the broker records.
   *
   * No database or shared component changes.
   */

  const informationalRankings = rankings.map((row) => ({
    ...row,
    broker: {
      ...row.broker,
      real_account_url: "",
    },
  }));

  const hasExness = informationalRankings.some(
    ({ broker }) =>
      (broker.name ?? "").trim().toLowerCase() === "exness"
  );

  const contents = CONTENTS.filter(({ id }) => {
    if (id === "top-brokers") {
      return informationalRankings.length > 0;
    }

    if (id === "compare-accounts") {
      return informationalRankings
        .slice(0, 5)
        .some(({ broker }) =>
          accounts.some(
            (account) =>
              Number(account.broker_id) === Number(broker.id)
          )
        );
    }

    return true;
  });

  const pageUrl =
    "https://brokeralarab.com/en/best-brokers/thailand";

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
        name: THAILAND_EN_TITLE,
        description: THAILAND_EN_DESCRIPTION,
        inLanguage: "en-TH",
        dateModified: THAILAND_EN_UPDATED,
        spatialCoverage: {
          "@type": "Country",
          name: "Thailand",
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url:
            "https://brokeralarab.com/countries/thailand.webp",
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
            name: "Thailand",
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
        title: THAILAND_EN_TITLE,
        description:
          "Compare forex broker information, account conditions, spreads and trading platforms for Thailand in 2027. Explore Thai Baht accounts, PromptPay, Bank of Thailand regulations, SEC investor alerts, USD/THB futures, local gold markets and tax considerations for Thai residents and expatriates.",
        mobileDescription:
          "Explore forex broker information in Thailand, THB accounts, PromptPay, trading costs and local regulatory requirements.",
        heroImage: "/countries/thailand.webp",
        heroImageAlt:
          "Forex broker comparison in Thailand, Thai Baht, gold and international financial markets",
        author: "Broker Alarab Editorial Team",
        updatedAt: THAILAND_EN_UPDATED,
      }}
      contents={contents}
      faqs={FAQS}
      sources={SOURCES}
      riskWarning="Forex, futures and contracts for difference involve significant financial risk. Leverage can magnify losses and may result in the loss of all funds committed to trading or more where applicable protections do not exist. Thailand imposes specific restrictions on speculative forex businesses and associated payment activities. International licences, broker ratings and THB account availability do not establish authorisation in Thailand. Broker Alarab provides comparative and educational information and may have commercial relationships with financial service providers. This information is not an invitation to use unauthorised services."
      overview={
        <>
          <Note title="Important regulatory information for Thailand">
            Bank of Thailand reaffirmed in June 2026
            that it does not grant licences for the
            speculative forex business activities
            described in its official guidance.
            SEC Thailand also maintains investor
            alerts concerning unlicensed financial
            service activities. The information
            below describes international brokers
            and their published account conditions.
            It does not establish Thai authorisation,
            local account eligibility or an invitation
            to use unauthorised services.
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
      footer={
        <CountryRelatedArticles
          countryCode={page.country_code}
          countryName={page.country_name_en}
          language="en"
          fallbackSlugs={[
            "gold-trading-vs-physical-gold",
            "how-to-verify-forex-broker-license",
            "standard-vs-raw-spread",
            "high-leverage-trading-risks",
          ]}
        />
      }
    >

      {/* =====================================================
          FOREX REGULATION IN THAILAND
      ===================================================== */}

      <ArticleSection
        id="forex-regulation"
        eyebrow="Thailand forex regulations"
        title="Is forex trading legal in Thailand in 2027?"
      >
        <Paragraph>
          Thailand has a distinctive framework
          for foreign exchange activities and
          financial derivatives.
          Researching international forex brokers
          therefore requires a clear understanding
          of the difference between ordinary
          currency exchange, speculative online
          forex services and regulated investment
          products.
        </Paragraph>

        <Paragraph>
          The ability to access an international
          trading website from Bangkok, Chiang Mai
          or Phuket does not establish that the
          provider is authorised to offer its
          services in Thailand.
        </Paragraph>

        <SubHeading>
          Bank of Thailand's position on online forex trading
        </SubHeading>

        <Paragraph>
          Foreign exchange activities in Thailand
          are governed by the Exchange Control Act
          and related regulations administered
          through the applicable financial
          authorities.
        </Paragraph>

        <Paragraph>
          On 25 June 2026, Bank of Thailand
          issued a clarification reaffirming that
          it does not have a policy of granting
          licences for businesses offering the
          speculative forex activities described
          in its notice.
        </Paragraph>

        <Paragraph>
          The clarification also addresses services
          involving the receipt and transfer of
          funds for unauthorised forex transactions,
          including transactions associated with
          overseas providers.
        </Paragraph>

        <SubHeading>
          Currency exchange is different from leveraged forex trading
        </SubHeading>

        <Paragraph>
          Changing Thai Baht into US dollars
          at an authorised bank or currency
          exchange provider is a different
          financial activity from holding a
          leveraged retail position on an online
          forex platform.
        </Paragraph>

        <Paragraph>
          These activities involve different
          purposes, contractual arrangements
          and regulatory requirements.
        </Paragraph>

        <Table
          title="Foreign exchange and financial activities in Thailand"
          headers={[
            "Activity",
            "Main characteristics",
          ]}
          rows={[
            [
              "Bank currency exchange",
              "Conversion of currencies through authorised financial institutions",
            ],
            [
              "Foreign currency deposits",
              "Bank accounts maintained in eligible foreign currencies",
            ],
            [
              "Exchange-traded currency futures",
              "Standardised derivative contracts traded through regulated market infrastructure",
            ],
            [
              "Online speculative forex",
              "Subject to the restrictions described in Bank of Thailand guidance",
            ],
            [
              "International CFD services",
              "Derivative services requiring assessment of applicable permissions",
            ],
          ]}
        />

        <SubHeading>
          Can an overseas licence replace Thai authorisation?
        </SubHeading>

        <Paragraph>
          An international brokerage group may
          operate through regulated subsidiaries
          in Australia, the United Kingdom,
          Cyprus or other jurisdictions.
        </Paragraph>

        <Paragraph>
          Those licences govern specified legal
          entities and activities within their
          respective regulatory frameworks.
          They do not automatically extend
          to the provision of financial
          services in Thailand.
        </Paragraph>

        <Note title="Local permission and foreign regulation are separate">
          Broker accessibility, overseas regulatory
          status and the availability of Thai-language
          customer support should not be interpreted
          as evidence of permission to offer retail
          forex or CFD services in Thailand.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SEC THAILAND AND INVESTOR ALERTS
      ===================================================== */}

      <ArticleSection
        id="sec-thailand"
        eyebrow="Financial supervision"
        title="How SEC Thailand regulates investment services"
      >
        <Paragraph>
          The Securities and Exchange Commission
          of Thailand supervises activities
          within the Thai securities and
          derivatives regulatory framework.
        </Paragraph>

        <Paragraph>
          Its responsibilities include the
          licensing and supervision of relevant
          financial service operators, investor
          protection initiatives and public
          warnings concerning unauthorised
          financial activities.
        </Paragraph>

        <SubHeading>
          Understanding the SEC Investor Alert database
        </SubHeading>

        <Paragraph>
          SEC Thailand publishes an Investor
          Alert database containing records
          concerning unlicensed activities and
          other matters identified by the
          regulatory authority.
        </Paragraph>

        <Paragraph>
          The database may include foreign
          companies, websites, social media
          accounts and fraudulent impersonations
          of genuine financial businesses.
        </Paragraph>

        <Paragraph>
          When examining an alert, it is
          important to distinguish the exact
          entity involved from the broader
          brand or unrelated businesses with
          similar names.
        </Paragraph>

        <Table
          title="How to interpret regulatory information"
          headers={[
            "Information",
            "What it establishes",
          ]}
          rows={[
            [
              "Thai financial licence",
              "Authorisation within the scope specified by the relevant Thai regulator",
            ],
            [
              "Overseas financial licence",
              "Regulatory status within the applicable overseas framework",
            ],
            [
              "SEC Investor Alert",
              "A published regulatory warning concerning the identified entity or activity",
            ],
            [
              "No matching investor alert",
              "Does not establish authorisation",
            ],
            [
              "Company registration",
              "Corporate registration rather than permission for every financial activity",
            ],
          ]}
        />

        <SubHeading>
          Regulatory alerts and international brokerage brands
        </SubHeading>

        <Paragraph>
          Records associated with names including
          Exness, Pepperstone, HF Markets
          and XM Global Limited can be found
          in SEC Thailand's investor alert
          resources.
        </Paragraph>

        <Paragraph>
          The records differ in their dates,
          identified entities, websites and
          categories of activity.
          They should be read individually
          rather than treated as a single
          finding about all businesses within
          a brokerage group.
        </Paragraph>

        <Paragraph>
          Broker Alarab's international broker
          information should be interpreted
          alongside these official records,
          not as a substitute for regulatory
          verification.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          THAI BAHT ACCOUNTS
      ===================================================== */}

      <ArticleSection
        id="thb-accounts"
        eyebrow="Thai Baht trading accounts"
        title="Forex brokers and THB-denominated trading accounts"
      >
        <Paragraph>
          The Thai Baht, represented by THB,
          is the currency used for most
          domestic commercial and financial
          transactions in Thailand.
        </Paragraph>

        <Paragraph>
          International financial platforms
          frequently use USD, EUR or other
          major currencies as their default
          account currencies.
          Some providers also publish THB
          among their available account
          currency options.
        </Paragraph>

        <SubHeading>
          What is a Thai Baht trading account?
        </SubHeading>

        <Paragraph>
          A THB-denominated trading account
          records financial balances using
          Thai Baht as its base currency.
          Account equity, margin and financial
          results are generally displayed
          in that currency according to the
          provider's calculation methods.
        </Paragraph>

        <Paragraph>
          This differs from an account funded
          through a THB-denominated payment
          but maintained in US dollars.
        </Paragraph>

        <Table
          title="THB account currency vs THB payment currency"
          headers={[
            "Characteristic",
            "THB account",
            "USD account with THB payment",
          ]}
          rows={[
            [
              "Displayed account balance",
              "Thai Baht",
              "US dollars",
            ],
            [
              "Payment conversion",
              "May not be required when currencies match",
              "THB-to-USD conversion may apply",
            ],
            [
              "Profit and loss reporting",
              "Generally displayed in THB",
              "Generally displayed in USD",
            ],
            [
              "Foreign-priced instruments",
              "Currency conversion calculations may apply",
              "Currency conversion calculations may apply",
            ],
          ]}
        />

        {hasExness && (
          <>
            <SubHeading>
              THB in Exness account documentation
            </SubHeading>

            <Paragraph>
              Exness includes Thai Baht in
              the published currency lists
              for several international
              trading account categories.
            </Paragraph>

            <Table
              title="THB account currencies in Exness documentation"
              headers={[
                "Account type",
                "THB listed",
              ]}
              rows={[
                ["Standard", "Yes"],
                ["Pro", "Yes, subject to conditions"],
                ["Raw Spread", "Yes"],
                ["Zero", "Yes"],
                [
                  "Standard Cent",
                  "THB not listed in the published currency list",
                ],
              ]}
            />

            <Note title="Currency documentation is not regulatory approval">
              These are general account-currency
              records. They do not establish
              that Exness or any particular
              account is authorised for use by
              residents of Thailand.
            </Note>
          </>
        )}

        <SubHeading>
          How currency conversion affects account value
        </SubHeading>

        <Paragraph>
          Changes in the USD/THB exchange
          rate can cause the Thai Baht
          equivalent of a USD-denominated
          balance to change, even when the
          USD balance remains constant.
        </Paragraph>

        <Table
          title="Illustrative THB value of an unchanged USD balance"
          headers={[
            "Hypothetical exchange rate",
            "USD balance",
            "THB equivalent",
          ]}
          rows={[
            ["฿32 per USD", "$1,000", "฿32,000"],
            ["฿34 per USD", "$1,000", "฿34,000"],
            ["฿36 per USD", "$1,000", "฿36,000"],
          ]}
        />

        <Paragraph>
          The example uses hypothetical exchange
          rates and excludes conversion charges.
          It demonstrates currency translation,
          not profits or losses from trading.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          PROMPTPAY AND LOCAL PAYMENT INFRASTRUCTURE
      ===================================================== */}

      <ArticleSection
        id="promptpay"
        eyebrow="Thai digital payments"
        title="PromptPay, Thai QR payments and forex-related transactions"
      >
        <Paragraph>
          Thailand has developed a widely
          used digital payment infrastructure
          that includes instant domestic
          transfers and QR-based merchant
          payments.
        </Paragraph>

        <Paragraph>
          This financial environment makes
          local payment terminology particularly
          important when researching international
          financial service providers.
        </Paragraph>

        <SubHeading>
          What is PromptPay?
        </SubHeading>

        <Paragraph>
          PromptPay is a Thai payment
          infrastructure introduced in 2016.
          It provides domestic transfer
          functionality using eligible registered
          identifiers and bank account information.
        </Paragraph>

        <Paragraph>
          PromptPay is used for various
          everyday financial activities,
          including transfers between
          individuals and payments to
          participating businesses.
        </Paragraph>

        <SubHeading>
          Thai QR Payment
        </SubHeading>

        <Paragraph>
          Thai QR Payment allows participating
          financial institutions and businesses
          to process payments using compatible
          QR codes.
        </Paragraph>

        <Paragraph>
          The presence of a QR code or a
          local bank account in a financial
          provider's payment interface does
          not establish the identity or
          regulatory permissions of the
          underlying service.
        </Paragraph>

        <Table
          title="Payment methods within Thailand's financial system"
          headers={[
            "Payment infrastructure",
            "General purpose",
          ]}
          rows={[
            [
              "PromptPay",
              "Domestic electronic transfers using registered identifiers",
            ],
            [
              "Thai QR Payment",
              "Compatible QR-based financial payments",
            ],
            [
              "Local bank transfers",
              "Transfers between eligible bank accounts",
            ],
            [
              "International bank transfers",
              "Cross-border transfers subject to banking and foreign exchange requirements",
            ],
            [
              "Debit and credit cards",
              "Eligible card transactions under issuer and merchant rules",
            ],
          ]}
        />

        <SubHeading>
          Thai banks and foreign currency services
        </SubHeading>

        <Paragraph>
          Thailand's banking sector includes
          institutions such as Bangkok Bank,
          Kasikornbank, Siam Commercial Bank
          and Krungthai Bank.
        </Paragraph>

        <Paragraph>
          Authorised banks may provide various
          foreign exchange services subject
          to applicable rules and customer
          eligibility.
        </Paragraph>

        <Paragraph>
          The availability of those services
          does not establish that payments
          to speculative online forex
          businesses are permitted.
        </Paragraph>

        <Note title="Payment availability does not establish permission">
          Bank of Thailand's June 2026 notice
          addresses unauthorised forex-related
          fund collection and transfer services.
          PromptPay, bank transfers, cards or
          other payment methods must not be
          treated as ways to bypass those
          restrictions.
        </Note>
      </ArticleSection>

      {/* =====================================================
          EXPATRIATES IN THAILAND
      ===================================================== */}

      <ArticleSection
        id="expat-trading"
        eyebrow="Expat financial considerations"
        title="Forex trading considerations for expatriates living in Thailand"
      >
        <Paragraph>
          Thailand attracts foreign residents
          with different employment, business,
          retirement and longer-term residence
          arrangements.
        </Paragraph>

        <Paragraph>
          Some expatriates may already maintain
          financial or investment accounts
          overseas before relocating to Thailand.
          Their circumstances can differ from
          those of individuals living in their
          original country of residence.
        </Paragraph>

        <SubHeading>
          Nationality and country of residence
        </SubHeading>

        <Paragraph>
          Financial service providers commonly
          assess customers using their current
          residential details, citizenship,
          tax residency and other account
          eligibility requirements.
        </Paragraph>

        <Paragraph>
          A British, Australian, European
          or Middle Eastern passport does
          not automatically remove Thai
          regulatory considerations when the
          person resides in Thailand.
        </Paragraph>

        <Table
          title="Financial considerations when relocating to Thailand"
          headers={[
            "Consideration",
            "Relevance",
          ]}
          rows={[
            [
              "Country of residence",
              "May affect account eligibility and regulatory conditions",
            ],
            [
              "Existing overseas accounts",
              "May require updates to residence and customer information",
            ],
            [
              "Tax residency",
              "Can change financial reporting and tax obligations",
            ],
            [
              "Account currency",
              "Affects financial reporting and currency translation",
            ],
            [
              "Banking arrangements",
              "Depend on local eligibility and foreign exchange rules",
            ],
            [
              "Contracting legal entity",
              "Determines the applicable contractual and regulatory framework",
            ],
          ]}
        />

        <SubHeading>
          Existing international brokerage accounts
        </SubHeading>

        <Paragraph>
          Relocating to Thailand may change
          the conditions under which an
          existing international financial
          service provider can continue to
          offer particular products.
        </Paragraph>

        <Paragraph>
          Customers may be required to update
          their residential address, identity
          information and tax declarations.
          Maintaining inaccurate residence
          details can create additional
          contractual and compliance problems.
        </Paragraph>

        <SubHeading>
          Foreign Currency Deposit accounts
        </SubHeading>

        <Paragraph>
          Foreign Currency Deposit accounts,
          commonly referred to as FCD accounts,
          are a recognised type of banking
          arrangement available subject to
          Thai foreign exchange requirements.
        </Paragraph>

        <Paragraph>
          An FCD bank account is different
          from a leveraged forex trading
          account. Holding foreign currency
          within an authorised banking
          arrangement does not establish
          permission for unrelated speculative
          trading services.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          FOREX TRADING COSTS
      ===================================================== */}

      <ArticleSection
        id="trading-costs"
        eyebrow="Trading fees and conversion"
        title="How forex spreads and commissions translate into Thai Baht"
      >
        <Paragraph>
          International brokers frequently
          publish trading commissions in
          US dollars, while residents of
          Thailand may evaluate their
          financial expenses in Thai Baht.
        </Paragraph>

        <Paragraph>
          This introduces a distinction
          between the original transaction
          cost and its equivalent value
          in the local currency.
        </Paragraph>

        <Table
          title="Main forex and CFD transaction costs"
          headers={[
            "Cost",
            "Explanation",
          ]}
          rows={[
            [
              "Spread",
              "Difference between bid and ask quotations",
            ],
            [
              "Commission",
              "A separate execution-related fee where applicable",
            ],
            [
              "Overnight financing",
              "Charges or credits associated with eligible overnight positions",
            ],
            [
              "Currency conversion",
              "Cost associated with exchanging one currency into another",
            ],
            [
              "Slippage",
              "Difference between expected and actual execution prices",
            ],
            [
              "Contract rollover",
              "Adjustments associated with applicable derivative contracts",
            ],
          ]}
        />

        <SubHeading>
          Illustrative Standard vs Raw Spread account costs
        </SubHeading>

        <Paragraph>
          The following calculation assumes
          a conventional EUR/USD position
          with a pip value of USD 10 per
          standard lot. The hypothetical
          conversion rate used is 35 Thai
          Baht per US dollar.
        </Paragraph>

        <Table
          title="Illustrative forex transaction costs in USD and THB"
          headers={[
            "Cost item",
            "Standard",
            "Raw Spread",
          ]}
          rows={[
            ["Spread", "1.2 pips", "0.3 pips"],
            ["Spread cost", "$12", "$3"],
            ["Round-turn commission", "$0", "$7"],
            ["Total illustrative cost", "$12", "$10"],
            ["THB equivalent", "฿420", "฿350"],
          ]}
        />

        <Paragraph>
          These figures are hypothetical
          and exclude slippage, financing
          and currency conversion fees.
          They do not represent current
          prices or the costs of a
          specific brokerage account.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <InternalLink href="/en/articles/standard-vs-raw-spread">
            Standard vs Raw Spread account guide
          </InternalLink>{" "}
          provides further information
          about the relationship between
          quoted spreads and commissions.
        </Paragraph>

        <SubHeading>
          Why the quoted minimum spread may be misleading
        </SubHeading>

        <Paragraph>
          Minimum spreads describe a lower
          advertised pricing level rather
          than guaranteeing a consistent
          executable price.
        </Paragraph>

        <Paragraph>
          Market activity, liquidity,
          economic announcements and contract
          specifications can affect actual
          transaction costs.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          THAI GOLD MARKET
      ===================================================== */}

      <ArticleSection
        id="thai-gold"
        eyebrow="Thai gold and international markets"
        title="Gold trading in Thailand: Thai gold, XAU/USD and Gold Futures"
      >
        <Paragraph>
          Gold has a distinctive role
          in Thailand's financial culture,
          with an established domestic
          market for gold bars, jewellery
          and financial products referencing
          gold prices.
        </Paragraph>

        <Paragraph>
          However, the traditional Thai
          gold market uses conventions
          that differ from those of
          international gold markets and
          online derivative platforms.
        </Paragraph>

        <SubHeading>
          What is a Thai Gold Baht?
        </SubHeading>

        <Paragraph>
          The term Baht is used both
          for Thailand's national currency
          and as a traditional unit of
          gold weight.
          These are completely different
          concepts.
        </Paragraph>

        <Paragraph>
          According to Thailand Futures
          Exchange's gold futures specifications,
          one Thai Gold Baht corresponds
          to 15.244 grams for the referenced
          gold bar convention.
        </Paragraph>

        <Paragraph>
          Traditional Thai gold products
          are commonly associated with
          96.5 percent gold purity.
          International gold products may
          use different purity standards.
        </Paragraph>

        <SubHeading>
          Thai Gold vs international XAU/USD prices
        </SubHeading>

        <Paragraph>
          XAU/USD is conventionally quoted
          in US dollars per troy ounce,
          whereas Thai gold prices may
          be expressed in Thai Baht
          per local gold-weight unit.
        </Paragraph>

        <Table
          title="Gold market units and pricing conventions"
          headers={[
            "Market convention",
            "Specification",
          ]}
          rows={[
            [
              "Thai Gold Baht",
              "15.244 grams under the TFEX gold bar convention",
            ],
            [
              "Troy ounce",
              "Approximately 31.1035 grams",
            ],
            [
              "Traditional Thai gold",
              "Commonly 96.5% purity",
            ],
            [
              "International XAU/USD quotation",
              "US dollars per troy ounce",
            ],
            [
              "Thai domestic gold quotation",
              "Commonly THB per local weight unit",
            ],
          ]}
        />

        <SubHeading>
          Why Thai gold prices can move differently from XAU/USD
        </SubHeading>

        <Paragraph>
          Thai domestic gold prices reflect
          international gold valuations
          alongside currency conversion,
          weight and purity conventions,
          dealer margins and other local
          considerations.
        </Paragraph>

        <Paragraph>
          A stronger Thai Baht can reduce
          the local-currency equivalent of
          an unchanged US dollar gold price.
          A weaker Thai Baht can have the
          opposite effect.
        </Paragraph>

        <SubHeading>
          Gold Futures and Gold Online Futures in Thailand
        </SubHeading>

        <Paragraph>
          Thailand Futures Exchange lists
          gold-related derivative contracts,
          including Gold Futures referencing
          96.5 percent gold and Gold Online
          Futures referencing 99.5 percent gold.
        </Paragraph>

        <Paragraph>
          These regulated exchange products
          have their own contract specifications,
          margin rules, settlement arrangements
          and trading hours.
        </Paragraph>

        <Table
          title="Different forms of gold exposure"
          headers={[
            "Product",
            "Main characteristics",
          ]}
          rows={[
            [
              "Physical Thai gold",
              "Ownership of a physical gold product",
            ],
            [
              "TFEX Gold Futures",
              "Exchange-traded contracts referencing 96.5% gold",
            ],
            [
              "TFEX Gold Online Futures",
              "Exchange-traded contracts referencing 99.5% gold",
            ],
            [
              "International gold CFDs",
              "Derivative exposure without direct physical ownership",
            ],
          ]}
        />

        <Paragraph>
          Our comparison of{" "}
          <InternalLink href="/en/articles/gold-trading-vs-physical-gold">
            gold trading and physical gold
          </InternalLink>{" "}
          explains the broader differences
          in asset ownership, leverage,
          financing and financial risk.
        </Paragraph>

        <Note title="Gold products have different legal and financial structures">
          Permission to buy physical gold
          or access a regulated exchange
          derivative does not establish
          permission to use unauthorised
          international gold CFD services.
        </Note>
      </ArticleSection>

      {/* =====================================================
          TFEX CURRENCY FUTURES
      ===================================================== */}

      <ArticleSection
        id="tfex-currency-futures"
        eyebrow="Thailand Futures Exchange"
        title="USD/THB futures and regulated currency derivatives in Thailand"
      >
        <Paragraph>
          The relationship between the
          US dollar and Thai Baht is
          relevant to international commerce,
          tourism, imports, exports and
          foreign currency valuations.
        </Paragraph>

        <Paragraph>
          Thailand Futures Exchange,
          commonly known as TFEX, lists
          regulated exchange-traded currency
          derivatives, including USD/THB
          futures.
        </Paragraph>

        <SubHeading>
          How currency futures differ from online forex
        </SubHeading>

        <Paragraph>
          A currency futures contract is
          governed by standardised exchange
          specifications relating to contract
          size, pricing, expiry and settlement.
        </Paragraph>

        <Paragraph>
          This differs from an international
          retail rolling forex account,
          where product terms may be
          established through the broker's
          own contractual arrangements.
        </Paragraph>

        <Table
          title="Exchange-traded currency futures vs rolling forex"
          headers={[
            "Characteristic",
            "Currency futures",
            "Rolling forex",
          ]}
          rows={[
            [
              "Trading environment",
              "Organised exchange",
              "Commonly broker-based arrangements",
            ],
            [
              "Contract specifications",
              "Standardised by the exchange",
              "Defined by the provider",
            ],
            [
              "Expiry",
              "Specified contract maturity",
              "May have rolling arrangements",
            ],
            [
              "Settlement",
              "Exchange-defined procedures",
              "Provider-specific contractual terms",
            ],
            [
              "Regulatory permissions",
              "Applicable local exchange and intermediary framework",
              "Dependent on the specific legal entity and permitted activity",
            ],
          ]}
        />

        <SubHeading>
          Exchange-traded USD/THB exposure
        </SubHeading>

        <Paragraph>
          TFEX publishes contract specifications
          for USD/THB futures, including
          trading sessions, price quotations
          and settlement procedures.
        </Paragraph>

        <Paragraph>
          Current specifications can be
          reviewed through the official{" "}
          <a
            href="https://www.tfex.co.th/en/products/currency/usd-thb-futures/contract-specification"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#176ac8] hover:underline"
          >
            TFEX USD/THB Futures documentation
          </a>
          .
        </Paragraph>

        <Paragraph>
          The existence of regulated currency
          futures should not be confused with
          a general authorisation of speculative
          online forex brokerage activity.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          ASIAN CURRENCIES AND MARKETS
      ===================================================== */}

      <ArticleSection
        id="asian-markets"
        eyebrow="Asian financial markets"
        title="Asian currency pairs and financial markets relevant to Thailand"
      >
        <Paragraph>
          Thailand's geographical position
          places its local business day
          within the Asian financial
          market session.
        </Paragraph>

        <Paragraph>
          Currency movements involving
          Japan, Australia, China and
          Southeast Asia can therefore
          be particularly relevant to
          local financial research and
          economic news coverage.
        </Paragraph>

        <Table
          title="International currency and commodity instruments"
          headers={[
            "Instrument",
            "Economic context",
          ]}
          rows={[
            [
              "USD/JPY",
              "US and Japanese monetary policy developments",
            ],
            [
              "AUD/USD",
              "Australian economic conditions and global commodity demand",
            ],
            [
              "AUD/JPY",
              "Australian and Japanese interest rate and currency developments",
            ],
            [
              "USD/CNH",
              "Offshore Chinese yuan pricing and Chinese economic developments",
            ],
            [
              "USD/SGD",
              "US dollar and Singapore financial market conditions",
            ],
            [
              "EUR/USD",
              "European and American monetary policy",
            ],
            [
              "XAU/USD",
              "International gold price movements",
            ],
            [
              "Crude oil",
              "Global energy supply, demand and economic developments",
            ],
          ]}
        />

        <SubHeading>
          Thailand's SET Index and SET50
        </SubHeading>

        <Paragraph>
          Thailand has an established
          domestic equity market represented
          by indices such as the SET
          Index and SET50.
        </Paragraph>

        <Paragraph>
          Regulated local securities and
          exchange-traded derivatives differ
          from international index CFDs
          with respect to ownership,
          contract characteristics and
          applicable regulatory protections.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          TRADING PLATFORMS
      ===================================================== */}

      <ArticleSection
        id="trading-platforms"
        eyebrow="Trading technology"
        title="Forex trading platforms and Thai-language support"
      >
        <Paragraph>
          International forex platforms
          provide different charting,
          account management and analytical
          capabilities.
        </Paragraph>

        <Paragraph>
          For users researching financial
          products in Thailand, local
          language access and the ability
          to understand contract terms
          can be as important as the
          technical functionality of the
          application.
        </Paragraph>

        <Table
          title="Common financial trading platforms"
          headers={[
            "Platform",
            "General capabilities",
          ]}
          rows={[
            [
              "MetaTrader 4",
              "Currency charting, technical analysis and order management",
            ],
            [
              "MetaTrader 5",
              "Multi-asset functionality and additional analytical features",
            ],
            [
              "cTrader",
              "Charting, order management and execution-related tools",
            ],
            [
              "TradingView",
              "Market charts, indicators, alerts and supported integrations",
            ],
            [
              "Proprietary platforms",
              "Provider-specific market access and account management features",
            ],
          ]}
        />

        <SubHeading>
          Thai-language support and legal documentation
        </SubHeading>

        <Paragraph>
          A financial provider may publish
          a Thai-language website or
          offer Thai customer support,
          while the binding customer
          agreement is written in another
          language.
        </Paragraph>

        <Paragraph>
          The language displayed within
          an application is separate
          from the language governing
          the contractual relationship.
        </Paragraph>

        <SubHeading>
          Mobile applications and account security
        </SubHeading>

        <Paragraph>
          Trading software should be
          distinguished from the financial
          institution responsible for the
          account.
          Fraudulent applications may copy
          established platform names and
          broker branding.
        </Paragraph>

        <Paragraph>
          Verified distribution channels,
          strong passwords and independent
          confirmation of the provider's
          identity are important security
          considerations.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          FOREX TRADING HOURS
      ===================================================== */}

      <ArticleSection
        id="trading-hours"
        eyebrow="Bangkok time — UTC+7"
        title="Forex trading sessions and market hours in Thailand"
      >
        <Paragraph>
          Thailand follows Indochina
          Time, corresponding to UTC+7,
          throughout the year.
          The country does not observe
          daylight saving time.
        </Paragraph>

        <Paragraph>
          As London, New York and
          Sydney change their seasonal
          clocks, the corresponding
          session times in Thailand
          change even though Bangkok
          remains on the same time zone.
        </Paragraph>

        <Table
          title="Conventional forex sessions in Thailand time"
          headers={[
            "Session",
            "Standard-time schedule",
            "Daylight-saving schedule",
          ]}
          rows={[
            ["Sydney", "05:00 – 14:00", "04:00 – 13:00"],
            ["Tokyo", "07:00 – 16:00", "07:00 – 16:00"],
            ["London", "15:00 – 00:00", "14:00 – 23:00"],
            ["New York", "20:00 – 05:00", "19:00 – 04:00"],
          ]}
        />

        <Note title="Session times are expressed in local Thailand time">
          These are conventional session estimates.
          Overnight sessions extend into the
          following calendar day.
          The exact schedule of a financial
          instrument depends on the exchange,
          provider, public holidays and
          maintenance arrangements.
        </Note>

        <SubHeading>
          Tokyo and Asian market hours
        </SubHeading>

        <Paragraph>
          The Tokyo forex session starts
          during the Thai morning at
          approximately 7:00 AM.
        </Paragraph>

        <Paragraph>
          This period coincides with
          business activity across much
          of East and Southeast Asia.
          Japanese, Australian and Chinese
          economic developments can
          influence currency and commodity
          price movements during the region's
          working day.
        </Paragraph>

        <SubHeading>
          London forex session in Thailand
        </SubHeading>

        <Paragraph>
          The London session generally
          starts at 3:00 PM Thailand
          time during UK standard time
          and at 2:00 PM during British
          Summer Time.
        </Paragraph>

        <SubHeading>
          New York forex session in Thailand
        </SubHeading>

        <Paragraph>
          The New York session generally
          begins at 8:00 PM Thailand
          time during US standard time
          and at 7:00 PM during US
          daylight saving time.
        </Paragraph>

        <Table
          title="London–New York overlap in Bangkok time"
          headers={[
            "International schedule",
            "Thailand time",
          ]}
          rows={[
            [
              "Both markets on standard time",
              "20:00 – 00:00",
            ],
            [
              "Both markets on daylight saving time",
              "19:00 – 23:00",
            ],
          ]}
        />

        <Paragraph>
          These periods can coincide with
          important international economic
          announcements and increased
          financial market activity.
          Higher activity does not eliminate
          volatility or execution risk.
        </Paragraph>

        <Paragraph>
          The{" "}
          <InternalLink href="/en/tools/market-hours">
            global market hours tool
          </InternalLink>{" "}
          provides additional information
          about session schedules and
          seasonal time changes.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          THAILAND TAX CONSIDERATIONS
      ===================================================== */}

      <ArticleSection
        id="forex-tax"
        eyebrow="Thai tax residency"
        title="Forex trading taxes and foreign income in Thailand"
      >
        <Paragraph>
          Tax considerations are particularly
          relevant to foreign residents
          who maintain financial accounts
          or receive investment income
          outside Thailand.
        </Paragraph>

        <SubHeading>
          Thailand's 180-day tax residency rule
        </SubHeading>

        <Paragraph>
          Under Thailand's Revenue Code,
          an individual spending periods
          totalling 180 days or more in
          Thailand during a tax year
          is generally treated as a
          Thai tax resident.
        </Paragraph>

        <Paragraph>
          Tax residency may differ from
          immigration status, citizenship
          or the type of visa held by
          the individual.
        </Paragraph>

        <SubHeading>
          Foreign-sourced income and remittances
        </SubHeading>

        <Paragraph>
          Thailand introduced updated
          administrative guidance concerning
          the treatment of qualifying
          foreign-sourced income arising
          from 1 January 2024 onward
          and subsequently brought into
          the country.
        </Paragraph>

        <Paragraph>
          The tax treatment of overseas
          financial income depends on
          its classification, the circumstances
          in which it arose, the person's
          tax residency and the rules
          applicable when that income
          is remitted.
        </Paragraph>

        <Table
          title="Financial questions relevant to Thai tax residency"
          headers={[
            "Consideration",
            "Why it matters",
          ]}
          rows={[
            [
              "Days spent in Thailand",
              "Relevant to general tax residency rules",
            ],
            [
              "Income classification",
              "Determines how particular income may be treated",
            ],
            [
              "Year the income arose",
              "Relevant to applicable legislation and transitional rules",
            ],
            [
              "Date of remittance",
              "May affect reporting and tax obligations",
            ],
            [
              "Applicable tax treaties",
              "May influence double-taxation treatment",
            ],
            [
              "Special tax arrangements",
              "May apply to eligible individuals under specific conditions",
            ],
          ]}
        />

        <SubHeading>
          Financial documentation
        </SubHeading>

        <Paragraph>
          Residents with international
          financial activity may need to
          distinguish original capital from
          income, realised gains and losses,
          and document the relevant currency
          conversion values.
        </Paragraph>

        <Paragraph>
          Overseas account statements,
          transaction histories, bank
          records and supporting currency
          conversion information may be
          relevant to establishing an
          accurate financial record.
        </Paragraph>

        <Note title="Tax treatment depends on individual circumstances">
          Foreign income rules, exemptions
          and special arrangements can
          change. A foreign brokerage
          account is not automatically
          tax-exempt. Consult current Thai
          Revenue Department guidance and
          an appropriately qualified local
          tax professional.
        </Note>
      </ArticleSection>

      {/* =====================================================
          BROKER VERIFICATION AND FRAUD
      ===================================================== */}

      <ArticleSection
        id="broker-verification"
        eyebrow="Financial safety"
        title="How to verify forex broker information and identify scams in Thailand"
      >
        <Paragraph>
          Online financial scams may
          involve unauthorised investment
          schemes, impersonation of regulated
          businesses, fabricated account
          statements or misleading promises
          of consistent trading returns.
        </Paragraph>

        <SubHeading>
          LINE groups and social media investment offers
        </SubHeading>

        <Paragraph>
          Financial offers can circulate
          through messaging applications,
          social media pages and online
          trading groups.
        </Paragraph>

        <Paragraph>
          An account using the logo or
          name of a well-known broker
          does not necessarily belong
          to that company.
        </Paragraph>

        <Table
          title="Warning signs of financial fraud"
          headers={[
            "Warning sign",
            "Potential concern",
          ]}
          rows={[
            [
              "Guaranteed daily profits",
              "Misrepresentation of financial market risk",
            ],
            [
              "Personal PromptPay or QR payment requests",
              "Unverified recipient and unclear fund custody",
            ],
            [
              "Unofficial LINE investment groups",
              "Potential impersonation or unauthorised solicitation",
            ],
            [
              "Foreign licences presented as Thai licences",
              "Misleading regulatory representations",
            ],
            [
              "Requests for verification codes",
              "Potential unauthorised account access",
            ],
            [
              "Fees demanded to unlock withdrawals",
              "Possible attempt to obtain additional funds",
            ],
            [
              "Trading robots promising risk-free returns",
              "Unsubstantiated performance claims",
            ],
            [
              "Recovery services requesting advance payment",
              "Potential secondary financial fraud",
            ],
          ]}
        />

        <SubHeading>
          Independent regulatory verification
        </SubHeading>

        <Paragraph>
          Broker verification involves more
          than checking whether a financial
          company publishes a licence number.
          The identity of the contracting
          entity, the official website and
          the activities covered by the
          regulatory permission must also
          be established.
        </Paragraph>

        <Paragraph>
          Our educational guide on{" "}
          <InternalLink href="/en/articles/how-to-verify-forex-broker-license">
            verifying a forex broker's licence
          </InternalLink>{" "}
          explains the differences between
          brokerage brands, regulated entities
          and misleading regulatory claims.
        </Paragraph>

        <SubHeading>
          Reporting suspicious activities in Thailand
        </SubHeading>

        <Paragraph>
          Suspected fraudulent financial
          transactions should be reported
          to the relevant payment institution
          or bank as soon as possible.
        </Paragraph>

        <Paragraph>
          Depending on the nature of
          the activity, reports may also
          be made to SEC Thailand,
          Bank of Thailand or the
          appropriate law enforcement
          authorities.
        </Paragraph>
      </ArticleSection>

    </CountryLayout>
  );
}