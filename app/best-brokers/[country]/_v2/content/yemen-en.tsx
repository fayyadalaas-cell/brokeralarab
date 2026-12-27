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
   YEMEN — ENGLISH COUNTRY PAGE V2
========================================================= */

export const YEMEN_EN_TITLE =
  "Best Forex Brokers in Yemen 2027";

export const YEMEN_EN_DESCRIPTION =
  "Compare forex brokers accepting residents of Yemen in 2027, including regulation, trading accounts, spreads, Islamic accounts, platforms and funding options.";

export const YEMEN_EN_UPDATED = "2026-12-26";

/*
  Illustrative exchange rates based on historical
  observations in the World Bank's Fall 2026
  Yemen Economic Monitor.

  These are not live or executable exchange rates.
*/

const SANAA_USD_YER_RATE = 533;
const ADEN_USD_YER_RATE = 1600;

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const CONTENTS = [
  { id: "top-brokers", label: "Best forex brokers in Yemen" },
  { id: "compare-accounts", label: "Compare forex trading accounts" },
  { id: "broker-availability", label: "Forex brokers accepting Yemen residents" },
  { id: "selection-methodology", label: "How we compare Yemen forex brokers" },
  { id: "forex-regulation", label: "Is forex trading legal in Yemen?" },
  { id: "account-eligibility", label: "Opening an account as a Yemen resident" },
  { id: "banking-restrictions", label: "Banking restrictions and compliance" },
  { id: "funding-withdrawals", label: "Deposits and withdrawals in Yemen" },
  { id: "yer-exchange-rates", label: "YER exchange rates in Sana'a and Aden" },
  { id: "minimum-deposit", label: "Minimum deposits in Yemeni rials" },
  { id: "trading-costs", label: "Forex spreads and total trading costs" },
  { id: "yemeni-expatriates", label: "Forex trading for Yemenis living abroad" },
  { id: "trading-platforms", label: "Best forex trading platforms in Yemen" },
  { id: "connection-reliability", label: "Trading with unreliable internet access" },
  { id: "islamic-accounts", label: "Islamic and swap-free forex accounts" },
  { id: "financial-markets", label: "Gold, forex and international markets" },
  { id: "market-hours", label: "Forex trading hours in Yemen" },
  { id: "taxation", label: "Forex trading tax considerations" },
  { id: "investor-protection", label: "Forex broker safety and investor protection" },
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

function formatYER(value: number) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(value);
}

function usdToSanaaYER(value: number) {
  return value * SANAA_USD_YER_RATE;
}

function usdToAdenYER(value: number) {
  return value * ADEN_USD_YER_RATE;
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
    name: "Central Bank of Yemen (CBY)",
    url: "https://cby-ye.com/",
    description:
      "Official information on banking supervision, exchange institutions, remittance providers and electronic payment regulations within the authority's remit.",
  },
  {
    name: "World Bank — Yemen Economic Monitor",
    url: "https://documents1.worldbank.org/curated/en/099845012092620806/pdf/IDU-bf846931-9252-4108-9bba-9aebed05941f.pdf",
    description:
      "Fall 2026 economic assessment covering Yemen's monetary fragmentation, exchange rate developments and financial sector conditions.",
  },
];

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQS = [
  {
    question:
      "What are the best forex brokers in Yemen in 2027?",
    answer:
      "Broker Alarab's Yemen comparison features brokerage companies selected following a review of their policies concerning customers residing in Yemen. The comparison also considers regulation, account pricing, available platforms, Islamic account conditions and payment arrangements. Final account approval depends on the individual applicant and applicable requirements.",
  },
  {
    question:
      "Which forex brokers accept residents of Yemen?",
    answer:
      "The brokers displayed in this guide were selected following a review by the Broker Alarab team of their Yemen residency eligibility policies. Country availability can change, and individual applications remain subject to identity verification, compliance checks and applicable regulatory requirements.",
  },
  {
    question:
      "Why do some forex brokers not accept Yemeni residents?",
    answer:
      "Brokerage restrictions may arise from internal risk policies, financial compliance requirements, sanctions-related controls, banking limitations or the regulations applicable to the contracting legal entity. Yemeni nationality and residence within Yemen are separate eligibility considerations.",
  },
  {
    question:
      "Is forex trading legal in Yemen?",
    answer:
      "The legal position depends on the activity, financial institution and applicable rules. We have not verified an operational domestic retail forex and CFD brokerage licensing register in Yemen. International authorisation or acceptance of Yemeni residents does not independently establish local permission to provide financial services.",
  },
  {
    question:
      "Can I open a forex account while living in Sana'a or Aden?",
    answer:
      "Account eligibility depends on whether the brokerage entity accepts applicants residing in Yemen, the applicant's documentation and the relevant compliance requirements. Funding and withdrawal capabilities may also vary according to the payment provider and regional financial conditions.",
  },
  {
    question:
      "Can Yemeni citizens living abroad use international forex brokers?",
    answer:
      "Yemeni nationals residing abroad may be subject to different eligibility policies from people living in Yemen. Their actual country of residence, nationality, documentation and the broker's regulatory permissions determine whether an account is available.",
  },
  {
    question:
      "What is the best way to fund a forex account from Yemen?",
    answer:
      "There is no universally available payment method for Yemeni residents. The relevant factors are whether a channel is legally permitted, officially supported by the broker, available to the customer and compatible with withdrawal requirements. Banking eligibility and brokerage eligibility must be assessed separately.",
  },
  {
    question:
      "Can I use a Yemeni exchange company to deposit into a forex account?",
    answer:
      "A currency exchange or remittance licence does not automatically permit an institution to receive funds on behalf of a forex broker. Any payment arrangement must comply with the provider's authorised activities, applicable financial rules and the broker's official funding requirements.",
  },
  {
    question:
      "Are USD-denominated trading accounts available in Yemen?",
    answer:
      "Many international brokerage accounts use USD as a base currency. Account availability and the ability to fund an account in USD depend on the specific broker, customer's eligibility and authorised payment channels. USD account denomination does not establish access to unrestricted dollar transfers.",
  },
  {
    question:
      "How much is a USD 100 forex deposit in Yemeni rials?",
    answer:
      "Using the historical illustrative assumptions in this guide, USD 100 equals approximately YER 53,300 in the Sana'a example and YER 160,000 in the Aden example. Neither figure represents a live or guaranteed transaction rate, and both exclude payment and conversion charges.",
  },
  {
    question:
      "Why are exchange rates different in Sana'a and Aden?",
    answer:
      "Yemen's monetary fragmentation and differences in the circulation of banknote issues have contributed to substantially different exchange rate conditions. The actual value of a USD amount in Yemeni rials depends on the applicable currency market, payment arrangement and transaction restrictions.",
  },
  {
    question:
      "Are Islamic forex trading accounts available to Yemeni residents?",
    answer:
      "Some international forex brokers offer swap-free arrangements to eligible customers. The instruments included, holding periods, administrative charges and regional requirements vary. Swap-free status alone does not establish Sharia compliance for every financial instrument or transaction.",
  },
  {
    question:
      "Can I trade forex through MT4 or MT5 in Yemen?",
    answer:
      "Platform availability depends on the brokerage company and account type. MT4 and MT5 may be available through international providers, but access to trading software does not prove account eligibility or regulatory authorisation within Yemen.",
  },
  {
    question:
      "What happens to a forex trade if my internet connection fails?",
    answer:
      "An existing position does not normally close simply because the trader loses internet access. Accepted server-side orders may remain active, while locally operated automated strategies and certain trailing stop functions may stop updating. Exact behaviour depends on the broker, platform and order type.",
  },
  {
    question:
      "Can Yemeni traders fund forex accounts using USDT?",
    answer:
      "The Central Bank of Yemen has published a 2026 circular concerning restrictions on dealing in virtual assets, cryptocurrencies and their service providers. Availability through an overseas platform does not establish domestic permission. Alternative payment methods should not be used to circumvent financial restrictions.",
  },
  {
    question:
      "Can I trade gold online from Yemen?",
    answer:
      "International brokers may provide gold-related instruments such as XAU/USD CFDs, subject to the applicable legal framework and account conditions. CFDs provide contractual exposure to gold price movements and generally do not convey ownership of physical gold.",
  },
  {
    question:
      "What time does the forex market open in Yemen?",
    answer:
      "Under Yemen's UTC+3 time zone, the forex trading week generally begins around midnight or 1:00 a.m. on Monday, depending on US daylight saving time and the broker's schedule. The weekly close is typically around midnight or 1:00 a.m. on Saturday.",
  },
  {
    question:
      "Are forex trading profits taxable in Yemen?",
    answer:
      "Tax treatment depends on residence, income classification, source of funds and applicable legislation. Using an international brokerage account or holding a foreign currency balance does not automatically establish a tax exemption. Individual obligations should be reviewed with a qualified tax professional.",
  },
];

/* =========================================================
   COUNTRY PAGE
========================================================= */

export default async function YemenEnglishPage() {
  const data = await getCountryV2Data("yemen");

  if (!data) notFound();

  const { page, rankings, accounts } = data;

  const sponsor = await getSponsoredPartner(
    page.slug,
    rankings
  );

  const deposits = rankings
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
      `YER ${formatYER(
        usdToSanaaYER(broker.min_deposit!)
      )}`,
      `YER ${formatYER(
        usdToAdenYER(broker.min_deposit!)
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
    "https://brokeralarab.com/en/best-brokers/yemen";

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl + "#webpage",
        url: pageUrl,
        name: YEMEN_EN_TITLE,
        description: YEMEN_EN_DESCRIPTION,
        inLanguage: "en-YE",
        dateModified: YEMEN_EN_UPDATED,
        spatialCoverage: {
          "@type": "Country",
          name: "Yemen",
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: "https://brokeralarab.com/countries/yemen.webp",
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
            name: "Yemen",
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
        title: YEMEN_EN_TITLE,
        description:
          "Compare forex brokers selected by Broker Alarab following a review of their policies for clients residing in Yemen. Compare regulation, trading accounts, spreads, minimum deposits, Islamic account conditions and platforms, alongside Yemen-specific guidance on international payments, banking restrictions and Yemeni rial conversion costs.",
        mobileDescription:
          "Compare forex brokers accepting Yemen residents, trading fees, Islamic accounts, platforms and funding options.",
        heroImage: "/countries/yemen.webp",
        heroImageAlt:
          "Forex broker comparison and international financial trading for residents of Yemen",
        author: "Broker Alarab Editorial Team",
        updatedAt: YEMEN_EN_UPDATED,
      }}
      contents={contents}
      faqs={FAQS}
      sources={SOURCES}
      riskWarning="Forex and CFD trading involves substantial financial risk. Leveraged products may result in the loss of your entire trading capital or more where negative balance protection does not apply. Inclusion in this comparison does not establish local authorisation in Yemen, guarantee individual account approval or confirm access to specific payment methods. Brokerage eligibility, banking restrictions and regulatory requirements may change. Independently verify the contracting entity, applicable legal requirements and account conditions. This content is provided for informational and educational purposes."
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
            "islamic-trading-accounts",
            "forex-cent-accounts",
            "gold-spread-trading-costs",
          ]}
        />
      }
    >

      {/* =================================================
          BROKERS ACCEPTING YEMEN RESIDENTS
      ================================================= */}

      <ArticleSection
        id="broker-availability"
        title="Forex brokers accepting residents of Yemen"
      >
        <Paragraph>
          One of the biggest challenges
          when researching forex brokers
          from Yemen is determining whether
          the brokerage company accepts
          applicants actually residing
          within the country.
        </Paragraph>

        <Paragraph>
          A broker may operate across
          several Middle Eastern markets
          and maintain an Arabic-language
          website while excluding Yemen
          from its supported residential
          jurisdictions.
        </Paragraph>

        <Paragraph>
          This is why Broker Alarab's Yemen
          broker comparison is based on a
          country-specific review of residency
          eligibility rather than a general
          international broker list.
        </Paragraph>

        <Paragraph>
          The companies featured above were
          selected following a review by
          our editorial team of their policies
          concerning customers residing in
          Yemen, alongside the relevant
          brokerage and account characteristics.
        </Paragraph>

        <SubHeading>
          Yemen residents versus Yemeni nationals
        </SubHeading>

        <Paragraph>
          Citizenship and residential location
          are separate considerations during
          brokerage account verification.
        </Paragraph>

        <Paragraph>
          A company may accept a Yemeni
          citizen legally residing overseas
          without providing the same account
          arrangements to an applicant
          residing in Yemen.
        </Paragraph>

        <Table
          headers={[
            "Applicant profile",
            "Primary eligibility consideration",
          ]}
          rows={[
            [
              "Yemeni citizen residing in Yemen",
              "Broker policies for residents within Yemen",
            ],
            [
              "Yemeni citizen residing overseas",
              "Nationality, actual residence and applicable brokerage entity",
            ],
            [
              "Foreign national residing in Yemen",
              "Residential jurisdiction and nationality requirements",
            ],
            [
              "Existing customer relocating to Yemen",
              "Whether the existing account remains eligible after relocation",
            ],
          ]}
        />

        <Note title="Country-specific broker selection">
          The companies listed on this page
          were selected with Yemen residency
          eligibility in mind. Individual
          applications remain subject to
          verification, and brokerage policies
          may change over time.
        </Note>

        <Paragraph>
          Explore the individual company
          profiles and trading account
          comparisons above for further
          information about available platforms,
          account conditions and documented
          regulatory arrangements.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SELECTION METHODOLOGY
      ================================================= */}

      <ArticleSection
        id="selection-methodology"
        title="How we compare forex brokers for Yemen"
      >
        <Paragraph>
          A broker's international reputation
          or advertised minimum spread is
          not sufficient to determine whether
          its services are relevant to
          someone living in Yemen.
        </Paragraph>

        <Paragraph>
          A country-specific comparison
          should first consider whether
          the proposed service can actually
          be provided to the relevant
          residential jurisdiction.
        </Paragraph>

        <Table
          title="Forex broker comparison priorities in Yemen"
          headers={[
            "Comparison criteria",
            "What we examine",
          ]}
          rows={[
            [
              "Yemen residency eligibility",
              "Published country policies and relevant account restrictions",
            ],
            [
              "Regulation",
              "Contracting entity and applicable financial authorisation",
            ],
            [
              "Account pricing",
              "Spreads, commissions and ongoing account charges",
            ],
            [
              "Payment accessibility",
              "Documented funding channels and withdrawal conditions",
            ],
            [
              "Minimum deposit",
              "Requirements for the specific account and payment arrangement",
            ],
            [
              "Trading platforms",
              "Desktop, mobile and web platform functionality",
            ],
            [
              "Islamic accounts",
              "Eligibility, instrument coverage and alternative charges",
            ],
            [
              "Customer support",
              "Accessible official communication and account assistance",
            ],
          ]}
        />

        <SubHeading>
          Why availability matters before pricing
        </SubHeading>

        <Paragraph>
          A low-cost brokerage account
          cannot be evaluated in isolation
          from the legal and practical
          conditions governing access to
          that account.
        </Paragraph>

        <Paragraph>
          For Yemen residents, identity
          verification, supported jurisdictions
          and payment accessibility may
          need to be established before
          detailed comparisons of spreads
          and commissions become meaningful.
        </Paragraph>

        <SubHeading>
          Comparing specific trading accounts
        </SubHeading>

        <Paragraph>
          Brokers frequently offer several
          trading account structures with
          different pricing models, minimum
          deposits and available instruments.
        </Paragraph>

        <Paragraph>
          The best-known account type within
          a brokerage group may not be
          available under every legal entity
          or in every supported country.
        </Paragraph>

        <Paragraph>
          For an account-level comparison,
          explore our{" "}
          <InternalLink href="/en/compare-accounts">
            forex trading account comparisons
          </InternalLink>{" "}
          and{" "}
          <InternalLink href="/en/compare">
            broker comparison tool
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          FOREX REGULATION
      ================================================= */}

      <ArticleSection
        id="forex-regulation"
        title="Is forex trading legal and regulated in Yemen?"
      >
        <Paragraph>
          Yemen's financial environment requires
          a distinction between regulated
          banking and currency exchange services,
          international securities brokerage
          and leveraged forex or CFD
          trading arrangements.
        </Paragraph>

        <Paragraph>
          We have not verified an operational,
          publicly accessible domestic licensing
          register specifically covering retail
          forex and CFD brokerage providers
          in Yemen.
        </Paragraph>

        <Paragraph>
          Consequently, an international broker
          accepting Yemeni residents should not
          automatically be described as locally
          authorised in Yemen.
        </Paragraph>

        <SubHeading>
          The role of the Central Bank of Yemen
        </SubHeading>

        <Paragraph>
          The Central Bank of Yemen publishes
          banking regulations, currency exchange
          requirements and instructions governing
          payment providers and remittance
          institutions within its remit.
        </Paragraph>

        <Paragraph>
          The authorisation of a company
          to exchange physical currencies or
          process financial transfers is different
          from authorisation to provide leveraged
          currency derivative accounts.
        </Paragraph>

        <Table
          headers={[
            "Activity",
            "Financial distinction",
          ]}
          rows={[
            [
              "Currency exchange",
              "Conversion between currencies within permitted activities",
            ],
            [
              "Banking",
              "Deposit-taking and other authorised banking services",
            ],
            [
              "Remittance services",
              "Money transfers within the provider's permitted scope",
            ],
            [
              "Electronic payments",
              "Payment processing and wallet services where authorised",
            ],
            [
              "Forex and CFDs",
              "Financial contracts involving exposure to market price movements",
            ],
          ]}
        />

        <SubHeading>
          International forex regulation
        </SubHeading>

        <Paragraph>
          An overseas brokerage group may
          hold licences issued by regulators
          in several jurisdictions.
        </Paragraph>

        <Paragraph>
          However, the protections available
          to a customer depend on the
          specific legal entity providing
          the account, rather than the
          group's entire collection of licences.
        </Paragraph>

        <Table
          headers={[
            "Regulatory authority",
            "Jurisdiction",
          ]}
          rows={[
            ["FCA", "United Kingdom"],
            ["ASIC", "Australia"],
            ["CySEC", "Cyprus"],
            ["FSCA", "South Africa"],
            ["FSA", "Seychelles, in this context"],
            ["FSC", "Mauritius, in this context"],
          ]}
        />

        <Paragraph>
          The authorities above are examples
          of international regulators and
          do not establish that every broker
          in the Yemen comparison holds
          all these licences.
        </Paragraph>

        <Paragraph>
          A broker regulated overseas does
          not automatically have permission
          to provide every financial service
          within Yemen.
        </Paragraph>

        <Paragraph>
          See our{" "}
          <InternalLink href="/en/licenses">
            financial regulation directory
          </InternalLink>{" "}
          and our guide to{" "}
          <InternalLink href="/en/articles/how-to-verify-forex-broker-license">
            verifying a forex broker licence
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          Local representatives and introducing arrangements
        </SubHeading>

        <Paragraph>
          A representative introducing potential
          customers to an international broker
          may not be the institution providing
          the trading account or administering
          client money.
        </Paragraph>

        <Paragraph>
          The representative's legal status
          and permitted activities should
          therefore be evaluated independently.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          ACCOUNT ELIGIBILITY
      ================================================= */}

      <ArticleSection
        id="account-eligibility"
        title="Opening a forex trading account as a Yemen resident"
      >
        <Paragraph>
          Account registration and account
          approval are not the same process.
          A brokerage website may allow a
          user to submit an application
          without guaranteeing that the account
          will pass all verification requirements.
        </Paragraph>

        <Paragraph>
          Yemeni applicants may be required
          to provide documentation relating
          to identity, residence, payment account
          ownership and the source of investment
          funds.
        </Paragraph>

        <Table
          headers={[
            "Verification stage",
            "What the institution may assess",
          ]}
          rows={[
            [
              "Country eligibility",
              "Whether the contracting entity serves Yemen residents",
            ],
            [
              "Identity verification",
              "Validity and acceptance of the applicant's identity documents",
            ],
            [
              "Residential address",
              "Evidence of the applicant's actual residence",
            ],
            [
              "Compliance review",
              "Applicable risk-based verification requirements",
            ],
            [
              "Payment verification",
              "Account ownership and authorised financial arrangements",
            ],
            [
              "Final approval",
              "Completion of the relevant onboarding requirements",
            ],
          ]}
        />

        <SubHeading>
          Documents commonly requested
        </SubHeading>

        <ArticleList
          items={[
            "A valid passport or accepted national identity document.",
            "Proof of residential address where required.",
            "Contact information associated with the applicant.",
            "Financial account ownership documentation.",
            "Source-of-funds information where applicable.",
            "Additional declarations requested under compliance policies.",
          ]}
        />

        <Paragraph>
          Accepted documents vary between
          brokerage entities. Requirements
          may also depend on the validity,
          language and issuing authority of
          the documentation provided.
        </Paragraph>

        <SubHeading>
          Reasons applications may be delayed or declined
        </SubHeading>

        <ArticleList
          items={[
            "The relevant entity does not support Yemen residents.",
            "The documentation does not meet the provider's requirements.",
            "The residential address cannot be verified.",
            "Additional compliance information is required.",
            "The institution's country policies have changed.",
            "Applicable financial restrictions prevent the proposed service.",
          ]}
        />

        <Paragraph>
          Applicants should provide accurate
          nationality and residency information.
          False addresses, borrowed documents
          and location masking should not be
          used to bypass eligibility restrictions.
        </Paragraph>

        <Paragraph>
          Further brokerage information is
          available through our{" "}
          <InternalLink href="/en/brokers">
            individual forex broker reviews
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          BANKING RESTRICTIONS AND COMPLIANCE
      ================================================= */}

      <ArticleSection
        id="banking-restrictions"
        title="Yemen banking restrictions and international financial compliance"
      >
        <Paragraph>
          International financial institutions
          may apply additional controls to
          transactions involving jurisdictions
          with elevated banking or compliance
          risks.
        </Paragraph>

        <Paragraph>
          As of the Financial Action Task
          Force's 30 October 2026 statement,
          Yemen remained among jurisdictions
          under increased monitoring, commonly
          referred to as the FATF grey list.
        </Paragraph>

        <Paragraph>
          Increased monitoring is not the
          same as a comprehensive prohibition
          on every transaction involving Yemeni
          citizens or residents.
        </Paragraph>

        <Paragraph>
          However, the country's financial
          environment can influence the risk
          policies applied by banks, brokerage
          groups and payment providers.
        </Paragraph>

        <SubHeading>
          Different types of financial restrictions
        </SubHeading>

        <Table
          headers={[
            "Restriction category",
            "Possible practical effect",
          ]}
          rows={[
            [
              "Broker country restrictions",
              "Limited availability of trading accounts in certain jurisdictions",
            ],
            [
              "Banking restrictions",
              "Limitations affecting particular international transfers",
            ],
            [
              "Payment provider policies",
              "Restrictions on supported countries or transaction categories",
            ],
            [
              "Compliance verification",
              "Requests for additional identity and financial documentation",
            ],
            [
              "Applicable sanctions",
              "Restrictions on specified persons, entities or transactions",
            ],
          ]}
        />

        <SubHeading>
          Account availability versus payment availability
        </SubHeading>

        <Paragraph>
          A brokerage company may accept
          an applicant's residential
          jurisdiction while a particular
          payment provider cannot process
          the customer's intended transaction.
        </Paragraph>

        <Paragraph>
          Similarly, a banking product
          capable of making international
          payments does not necessarily
          permit every financial trading-related
          transaction.
        </Paragraph>

        <Paragraph>
          These are separate components
          of the overall financial arrangement
          and need to be evaluated
          independently.
        </Paragraph>

        <SubHeading>
          Virtual asset and cryptocurrency restrictions
        </SubHeading>

        <Paragraph>
          The Central Bank of Yemen has
          published Circular No. 1 of 2026
          concerning restrictions on dealing
          in virtual assets, cryptocurrencies
          and their service providers.
        </Paragraph>

        <Paragraph>
          An international website offering
          cryptocurrency deposits does not
          establish that such transactions
          are permitted within Yemen.
        </Paragraph>

        <Paragraph>
          Alternative funding channels,
          stablecoins and third-party
          payment arrangements should not
          be used to circumvent applicable
          financial controls.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          FUNDING AND WITHDRAWALS
      ================================================= */}

      <ArticleSection
        id="funding-withdrawals"
        title="Forex deposits and withdrawals in Yemen"
      >
        <Paragraph>
          Payment accessibility is one of
          the most significant practical
          considerations when comparing
          international forex brokers for
          Yemeni residents.
        </Paragraph>

        <Paragraph>
          Rather than simply counting the
          payment methods displayed on a
          broker's global website, it is
          important to establish which
          arrangements are actually available
          to the relevant account and
          permitted under applicable rules.
        </Paragraph>

        <Table
          title="Payment considerations for Yemen residents"
          headers={[
            "Funding method",
            "What needs to be established",
          ]}
          rows={[
            [
              "International bank transfer",
              "Banking accessibility, permitted payment purpose and beneficiary requirements",
            ],
            [
              "Debit or credit card",
              "International transaction capability and issuer restrictions",
            ],
            [
              "Domestic electronic wallet",
              "Authorisation of the provider and permitted transaction categories",
            ],
            [
              "Exchange or remittance institution",
              "Scope of the institution's licence and the recipient's identity",
            ],
            [
              "International payment provider",
              "Country eligibility and documented brokerage payment support",
            ],
            [
              "Overseas bank account",
              "Legal account ownership and applicable financial requirements",
            ],
          ]}
        />

        <SubHeading>
          Funding through Yemeni financial institutions
        </SubHeading>

        <Paragraph>
          The international payment features
          available through a Yemeni bank
          or financial institution may depend
          on the particular account, currency
          and transaction requirements.
        </Paragraph>

        <Paragraph>
          The ability to hold US dollars
          in a bank account does not
          independently establish the ability
          to transfer those dollars to
          an overseas financial trading
          institution.
        </Paragraph>

        <Paragraph>
          Current banking permissions and
          the scope of the financial
          institution's activities should
          be checked through official
          information.
        </Paragraph>

        <SubHeading>
          Exchange companies and remittance providers
        </SubHeading>

        <Paragraph>
          Currency exchange and remittance
          providers perform important financial
          functions within Yemen.
        </Paragraph>

        <Paragraph>
          Their authorisation to provide
          exchange or remittance services,
          however, does not necessarily
          allow them to operate as brokerage
          representatives or hold customer
          trading funds.
        </Paragraph>

        <SubHeading>
          Electronic wallets and domestic payment services
        </SubHeading>

        <Paragraph>
          Domestic electronic payment services
          may support everyday financial
          transactions without providing
          access to international brokerage
          funding.
        </Paragraph>

        <Paragraph>
          The Central Bank of Yemen has
          issued instructions addressing
          unauthorised electronic payment
          entities and wallets.
        </Paragraph>

        <Paragraph>
          Payment arrangements should
          therefore be assessed according
          to the provider's current
          authorisation and the actual
          purpose of the transaction.
        </Paragraph>

        <SubHeading>
          Verifying the recipient of brokerage payments
        </SubHeading>

        <ArticleList
          items={[
            "Identify the legal entity receiving the payment.",
            "Confirm its relationship with the contracting broker.",
            "Review the provider's authorisation and permitted activities.",
            "Verify payment account ownership.",
            "Establish the applicable conversion and withdrawal conditions.",
            "Retain official transaction confirmations.",
          ]}
        />

        <Note title="Personal payment accounts are not official brokerage channels">
          Sending money to a representative's
          personal bank account or wallet
          does not establish that the
          transaction is an authorised
          brokerage deposit.
        </Note>

        <SubHeading>
          Withdrawal availability and account ownership
        </SubHeading>

        <Paragraph>
          Brokerage arrangements may require
          withdrawals to be returned to
          an original funding method or
          a verified financial account
          held in the customer's name.
        </Paragraph>

        <Paragraph>
          The ability to make an initial
          deposit should therefore not
          be confused with guaranteed
          access to every withdrawal
          method.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          YER EXCHANGE RATES
      ================================================= */}

      <ArticleSection
        id="yer-exchange-rates"
        title="Forex trading costs in Yemeni rials: Sana'a versus Aden"
      >
        <Paragraph>
          Most international forex account
          specifications are quoted in
          major currencies, particularly
          US dollars.
        </Paragraph>

        <Paragraph>
          For Yemen-based readers, translating
          these amounts into local currency
          requires greater care than a
          standard single-rate currency
          conversion.
        </Paragraph>

        <Paragraph>
          Yemen's monetary fragmentation
          has produced materially different
          exchange rate conditions in
          areas using different banknote
          issues.
        </Paragraph>

        <SubHeading>
          Historical exchange rate conditions in 2026
        </SubHeading>

        <Paragraph>
          The World Bank's Fall 2026
          Yemen Economic Monitor reported
          that the Aden rial had traded
          within a range of approximately
          YER 1,526 to 1,640 per US
          dollar during 2026 through October.
        </Paragraph>

        <Paragraph>
          In Sana'a, the reported rate
          applicable to older banknotes
          stood near YER 533 per US
          dollar during September and
          October.
        </Paragraph>

        <Table
          headers={[
            "Currency market",
            "Historical observation",
            "Illustrative rate used",
          ]}
          rows={[
            [
              "Sana'a",
              "Approximately YER 533 per USD in September and October",
              "533",
            ],
            [
              "Aden",
              "Approximately YER 1,526–1,640 per USD during 2026 through October",
              "1,600",
            ],
          ]}
        />

        <Paragraph>
          The calculations in this guide
          use separate illustrative assumptions
          to demonstrate the difference
          in nominal local currency equivalents.
        </Paragraph>

        <Table
          title="Illustrative USD to YER conversion"
          headers={[
            "USD amount",
            "Sana'a example",
            "Aden example",
          ]}
          rows={[
            ["$20", "YER 10,660", "YER 32,000"],
            ["$50", "YER 26,650", "YER 80,000"],
            ["$75", "YER 39,975", "YER 120,000"],
            ["$100", "YER 53,300", "YER 160,000"],
            ["$300", "YER 159,900", "YER 480,000"],
            ["$500", "YER 266,500", "YER 800,000"],
            ["$1,000", "YER 533,000", "YER 1,600,000"],
          ]}
        />

        <Note title="Historical assumptions, not live exchange quotes">
          These rates are educational reference
          assumptions rather than executable
          or guaranteed transaction prices.
          Actual conversion availability depends
          on banknote issues, location, the
          financial institution and applicable
          restrictions.
        </Note>

        <SubHeading>
          Why nominal rial balances are not directly interchangeable
        </SubHeading>

        <Paragraph>
          The difference between the two
          currency calculations does not
          create a guaranteed conversion
          opportunity between the regional
          markets.
        </Paragraph>

        <Paragraph>
          Banknote acceptance, movement of
          funds, local purchasing power and
          financial restrictions can differ
          materially between regions.
        </Paragraph>

        <SubHeading>
          Account denomination versus funding currency
        </SubHeading>

        <Table
          headers={[
            "Currency concept",
            "Meaning",
          ]}
          rows={[
            [
              "Funding currency",
              "Currency used to initiate the payment",
            ],
            [
              "Base currency",
              "Currency in which the trading account is maintained",
            ],
            [
              "Instrument currency",
              "Currency in which the market instrument is quoted",
            ],
            [
              "Withdrawal currency",
              "Currency delivered through the permitted payment arrangement",
            ],
          ]}
        />

        <Paragraph>
          These currencies may differ across
          the same financial arrangement,
          producing conversion costs at more
          than one stage.
        </Paragraph>

        <SubHeading>
          The impact of fixed payment fees
        </SubHeading>

        <Paragraph>
          A hypothetical USD 4 transaction
          charge has a different relative
          effect depending on the amount
          being processed.
        </Paragraph>

        <Table
          headers={[
            "Transaction amount",
            "Illustrative fee",
            "Percentage cost",
          ]}
          rows={[
            ["$40", "$4", "10%"],
            ["$80", "$4", "5%"],
            ["$200", "$4", "2%"],
            ["$400", "$4", "1%"],
          ]}
        />

        <Paragraph>
          The example demonstrates why
          payment costs can be particularly
          significant when comparing accounts
          involving small funding amounts.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          MINIMUM DEPOSITS
      ================================================= */}

      {deposits.length > 0 && (
        <ArticleSection
          id="minimum-deposit"
          title="Forex broker minimum deposits in Yemeni rials"
        >
          <Paragraph>
            International forex brokers frequently
            quote minimum deposit requirements
            in US dollars.
          </Paragraph>

          <Paragraph>
            The table below uses available
            broker information and provides
            two illustrative Yemeni rial
            equivalents reflecting the separate
            reference assumptions for Sana'a
            and Aden.
          </Paragraph>

          <Table
            headers={[
              "Forex broker",
              "Minimum deposit (USD)",
              "Sana'a example",
              "Aden example",
            ]}
            rows={deposits}
          />

          <Paragraph>
            Currency equivalents are calculated
            at YER 533 and YER 1,600 per
            dollar for illustrative purposes.
            They exclude transaction and
            exchange fees and do not establish
            actual funding availability.
          </Paragraph>

          <SubHeading>
            Minimum deposit versus required trading capital
          </SubHeading>

          <Paragraph>
            The minimum deposit represents
            an account entry requirement,
            not an assessment of suitable
            trading exposure.
          </Paragraph>

          <Paragraph>
            Contract size, available margin,
            minimum position volume and
            market volatility can significantly
            affect the financial exposure
            associated with an account.
          </Paragraph>

          <Paragraph>
            See our guide to{" "}
            <InternalLink href="/en/articles/how-much-money-to-start-forex-trading">
              forex minimum deposits and trading capital
            </InternalLink>{" "}
            for further information.
          </Paragraph>
        </ArticleSection>
      )}

      {/* =================================================
          TRADING COSTS
      ================================================= */}

      <ArticleSection
        id="trading-costs"
        title="Comparing forex spreads, commissions and fees in Yemen"
      >
        <Paragraph>
          An international forex account
          can involve several different
          types of transaction and account
          charges.
        </Paragraph>

        <Paragraph>
          For residents of Yemen, the
          total cost may also include
          currency conversion and payment
          processing expenses outside
          the trading platform.
        </Paragraph>

        <Table
          headers={[
            "Cost category",
            "Description",
          ]}
          rows={[
            [
              "Spread",
              "Difference between the buying and selling prices",
            ],
            [
              "Commission",
              "A separate execution charge where applicable",
            ],
            [
              "Overnight financing",
              "Instrument-specific holding adjustment",
            ],
            [
              "Slippage",
              "Difference between the requested and actual execution price",
            ],
            [
              "Currency conversion",
              "Conversion charges between the funding and account currencies",
            ],
            [
              "Payment fees",
              "Charges associated with permitted deposit and withdrawal transactions",
            ],
          ]}
        />

        <SubHeading>
          Standard accounts versus raw spread accounts
        </SubHeading>

        <Paragraph>
          Standard accounts often incorporate
          a larger proportion of the
          execution cost into the spread.
        </Paragraph>

        <Paragraph>
          Raw spread accounts may display
          narrower spreads while applying
          a separate commission charge.
        </Paragraph>

        <Paragraph>
          Consider the following hypothetical
          EUR/USD pricing example using
          a conventional 0.20 lot position,
          where one pip is approximately
          USD 2 in a USD-denominated
          account.
        </Paragraph>

        <Table
          title="Illustrative total trade cost"
          headers={[
            "Cost element",
            "Standard",
            "Raw spread",
          ]}
          rows={[
            ["Position size", "0.20 lot", "0.20 lot"],
            ["Example spread", "1.1 pips", "0.2 pips"],
            ["Spread cost", "$2.20", "$0.40"],
            ["Round-turn commission", "$0.00", "$1.40"],
            ["Total example cost", "$2.20", "$1.80"],
            ["Sana'a example", "YER 1,173", "YER 959"],
            ["Aden example", "YER 3,520", "YER 2,880"],
          ]}
        />

        <Paragraph>
          These figures are illustrative
          calculations rather than quotations
          from an individual brokerage.
          Financing, slippage and other
          charges are excluded.
        </Paragraph>

        <Paragraph>
          Read our{" "}
          <InternalLink href="/en/articles/standard-vs-raw-spread">
            standard versus raw spread account comparison
          </InternalLink>{" "}
          for more information about
          brokerage pricing structures.
        </Paragraph>

        <SubHeading>
          Forex pip values in Yemeni rials
        </SubHeading>

        <Table
          headers={[
            "Position size",
            "USD per pip",
            "Sana'a example",
            "Aden example",
          ]}
          rows={[
            ["0.01 lot", "$0.10", "YER 53", "YER 160"],
            ["0.10 lot", "$1.00", "YER 533", "YER 1,600"],
            ["0.25 lot", "$2.50", "YER 1,333", "YER 4,000"],
            ["1.00 lot", "$10.00", "YER 5,330", "YER 16,000"],
          ]}
        />

        <Paragraph>
          The examples assume conventional
          EUR/USD contract specifications.
          Other currency pairs and contract
          structures can have different
          pip values.
        </Paragraph>

        <Paragraph>
          Use our{" "}
          <InternalLink href="/en/tools/pip-calculator">
            forex pip value calculator
          </InternalLink>{" "}
          to understand how contract
          volume and currency pairs affect
          the financial value of market
          movements.
        </Paragraph>

        <SubHeading>
          Cent accounts and smaller nominal balances
        </SubHeading>

        <Paragraph>
          Some forex brokers offer
          cent-denominated accounts in
          which balances are expressed
          in cents rather than full
          currency units.
        </Paragraph>

        <Paragraph>
          For example, USD 25 is
          equivalent to 2,500 US cents.
          The larger displayed number
          does not increase the actual
          monetary value of the balance.
        </Paragraph>

        <Paragraph>
          Contract size and minimum order
          volume must be examined separately
          to establish the actual financial
          exposure.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <InternalLink href="/en/articles/forex-cent-accounts">
            forex cent account guide
          </InternalLink>{" "}
          explains these distinctions.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          YEMENI EXPATRIATES
      ================================================= */}

      <ArticleSection
        id="yemeni-expatriates"
        title="Forex trading for Yemeni nationals living abroad"
      >
        <Paragraph>
          Yemeni nationals living outside
          Yemen may encounter different
          account eligibility conditions
          from applicants residing within
          the country.
        </Paragraph>

        <Paragraph>
          The relevant brokerage entity
          may assess citizenship alongside
          legal residency, tax residency,
          payment account ownership and
          applicable country restrictions.
        </Paragraph>

        <Table
          headers={[
            "Comparison factor",
            "Resident of Yemen",
            "Yemeni resident abroad",
          ]}
          rows={[
            [
              "Residential documentation",
              "Evidence of actual residence within Yemen",
              "Valid documentation for the country of residence",
            ],
            [
              "Contracting broker entity",
              "Depends on eligibility for Yemen residents",
              "Depends on nationality and the supported jurisdiction",
            ],
            [
              "Funding arrangements",
              "Subject to applicable domestic and international restrictions",
              "Subject to local banking and brokerage requirements",
            ],
            [
              "Regulatory obligations",
              "Rules applicable to the proposed Yemen-related service",
              "Rules applicable in the actual country of residence",
            ],
          ]}
        />

        <SubHeading>
          Yemeni expatriates living in the Gulf
        </SubHeading>

        <Paragraph>
          A Yemeni citizen residing
          legally in Saudi Arabia,
          Oman or the United Arab
          Emirates may be assessed
          under different account
          arrangements from an applicant
          residing in Yemen.
        </Paragraph>

        <Paragraph>
          Legal residency abroad does
          not guarantee acceptance by
          every brokerage entity, and
          nationality-based restrictions
          may still apply.
        </Paragraph>

        <Paragraph>
          Country-specific information for
          people genuinely residing in
          these jurisdictions is available
          through our guides:
        </Paragraph>

        <ArticleList
          items={[
            <InternalLink
              key="saudi-arabia"
              href="/en/best-brokers/saudi-arabia"
            >
              Best forex brokers in Saudi Arabia
            </InternalLink>,
            <InternalLink
              key="uae"
              href="/en/best-brokers/uae"
            >
              Best forex brokers in the UAE
            </InternalLink>,
            <InternalLink
              key="oman"
              href="/en/best-brokers/oman"
            >
              Best forex brokers in Oman
            </InternalLink>,
            <InternalLink
              key="jordan"
              href="/en/best-brokers/jordan"
            >
              Best forex brokers in Jordan
            </InternalLink>,
          ]}
        />

        <SubHeading>
          Moving between residential jurisdictions
        </SubHeading>

        <Paragraph>
          Relocating to or from Yemen can
          affect the eligibility conditions
          of an existing brokerage account.
        </Paragraph>

        <Paragraph>
          Customers should keep their
          residential information accurate
          and establish whether a change
          of residence requires account
          reassessment or a different
          brokerage arrangement.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          TRADING PLATFORMS
      ================================================= */}

      <ArticleSection
        id="trading-platforms"
        title="Best forex trading platforms and apps in Yemen"
      >
        <Paragraph>
          Forex platform selection depends
          on software functionality, available
          instruments, account integration
          and the ability to manage
          trading orders.
        </Paragraph>

        <Paragraph>
          For Yemen-based users, accessibility
          across multiple devices and
          clarity of account information
          may be particularly relevant.
        </Paragraph>

        <Table
          headers={[
            "Trading platform",
            "Main comparison features",
          ]}
          rows={[
            [
              "MetaTrader 4",
              "Forex charting, indicators and MQL4 automation",
            ],
            [
              "MetaTrader 5",
              "Multi-asset tools, additional timeframes and MQL5 automation",
            ],
            [
              "cTrader",
              "Order management, charting and account analytics",
            ],
            [
              "TradingView",
              "Advanced chart analysis and supported broker integrations",
            ],
            [
              "WebTrader",
              "Browser-based access where supported",
            ],
            [
              "Proprietary mobile platforms",
              "Broker-specific account management and order functionality",
            ],
          ]}
        />

        <SubHeading>
          What to examine in a mobile trading app
        </SubHeading>

        <ArticleList
          items={[
            "Clear account balance and margin information.",
            "Visibility of open positions and pending orders.",
            "Access to instrument contract specifications.",
            "Secure sign-in and account recovery facilities.",
            "Accurate transaction history.",
            "Availability of official alternative access channels.",
          ]}
        />

        <Paragraph>
          The availability of a popular
          trading platform does not
          establish that the brokerage
          company is locally authorised
          or accepts every individual
          applying from Yemen.
        </Paragraph>

        <Paragraph>
          See our comparison of{" "}
          <InternalLink href="/en/articles/mt5-vs-ctrader">
            MetaTrader 5 and cTrader
          </InternalLink>{" "}
          for a more detailed look at
          the two platforms.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          INTERNET CONNECTIVITY
      ================================================= */}

      <ArticleSection
        id="connection-reliability"
        title="Forex trading with unreliable internet access in Yemen"
      >
        <Paragraph>
          Connectivity interruptions and
          power outages can affect the
          ability to monitor a trading
          account, receive updated quotes
          and transmit financial orders.
        </Paragraph>

        <Paragraph>
          Understanding the difference
          between functions operating on
          a broker's server and functions
          operating locally on a device
          is particularly important under
          these conditions.
        </Paragraph>

        <SubHeading>
          What happens when a trading platform disconnects?
        </SubHeading>

        <Table
          headers={[
            "Account function",
            "Possible effect of disconnection",
          ]}
          rows={[
            [
              "Existing open position",
              "Normally remains active on the broker's system",
            ],
            [
              "Accepted stop-loss order",
              "May remain active on the server subject to execution conditions",
            ],
            [
              "Accepted pending order",
              "May remain active until execution, cancellation or expiration",
            ],
            [
              "Unconfirmed order request",
              "May not have reached or been accepted by the broker",
            ],
            [
              "Locally operated trailing stop",
              "May cease updating while the platform remains disconnected",
            ],
            [
              "Locally running trading automation",
              "May stop processing quotes and transmitting new orders",
            ],
          ]}
        />

        <Paragraph>
          Exact behaviour depends on
          the platform, order type,
          brokerage infrastructure and
          whether the relevant function
          operates locally or on a
          remotely hosted service.
        </Paragraph>

        <SubHeading>
          Market exposure continues during a disconnection
        </SubHeading>

        <Paragraph>
          A loss of internet access
          does not normally stop market
          prices from moving or close
          an account's existing positions.
        </Paragraph>

        <Paragraph>
          Consequently, account equity
          and available margin may
          change while the trading
          device is disconnected.
        </Paragraph>

        <SubHeading>
          Stop-loss execution and connection reliability
        </SubHeading>

        <Paragraph>
          An accepted server-side stop-loss
          order may remain active even
          when the customer's device
          loses internet access.
        </Paragraph>

        <Paragraph>
          However, conventional stop-loss
          orders do not necessarily
          guarantee execution at the
          specified price during market
          gaps or periods of insufficient
          liquidity.
        </Paragraph>

        <Note title="Check order status after reconnection">
          Where an order has not been
          confirmed, its execution should
          not be assumed. Reviewing the
          account history and current
          positions can help identify
          whether the request reached
          the brokerage system.
        </Note>

        <SubHeading>
          Official account access alternatives
        </SubHeading>

        <Paragraph>
          Some brokers provide web-based
          access alongside desktop and
          mobile platforms. Others offer
          specific support procedures for
          technical account problems.
        </Paragraph>

        <Paragraph>
          The existence and scope of
          these services should be
          established through the broker's
          official documentation rather
          than assumed to be available.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          ISLAMIC ACCOUNTS
      ================================================= */}

      <ArticleSection
        id="islamic-accounts"
        title="Islamic and swap-free forex brokers in Yemen"
      >
        <Paragraph>
          Swap-free account conditions
          are an important research
          consideration for Yemeni
          customers seeking to avoid
          conventional overnight
          interest-related adjustments.
        </Paragraph>

        <Paragraph>
          Islamic account programmes
          differ between brokers and
          may include instrument-specific
          conditions, eligibility
          requirements and alternative
          administrative fees.
        </Paragraph>

        <Table
          headers={[
            "Islamic account feature",
            "What to review",
          ]}
          rows={[
            [
              "Country eligibility",
              "Whether the programme applies to the relevant Yemeni customer",
            ],
            [
              "Supported forex pairs",
              "Which currency instruments qualify for swap-free treatment",
            ],
            [
              "Precious metals",
              "Gold and silver holding conditions",
            ],
            [
              "Energy instruments",
              "Oil and commodity-specific financing arrangements",
            ],
            [
              "Indices and equities",
              "Eligible products and applicable restrictions",
            ],
            [
              "Holding periods",
              "Whether fees begin after a specified number of days",
            ],
            [
              "Alternative account fees",
              "Administrative charges replacing conventional financing",
            ],
          ]}
        />

        <SubHeading>
          Swap-free pricing and other account costs
        </SubHeading>

        <Paragraph>
          A swap-free account may
          continue to apply spreads,
          commissions and other
          contractual charges even
          where conventional overnight
          financing is removed.
        </Paragraph>

        <Paragraph>
          The relevant pricing comparison
          should include all charges
          applicable to the specific
          instrument and holding period.
        </Paragraph>

        <SubHeading>
          Islamic finance and product structure
        </SubHeading>

        <Paragraph>
          The description of an account
          as Islamic or swap-free does
          not independently establish
          the religious compliance of
          every underlying product.
        </Paragraph>

        <Paragraph>
          Ownership, settlement, leverage
          and the structure of derivative
          contracts remain separate
          considerations.
        </Paragraph>

        <Paragraph>
          Explore our{" "}
          <InternalLink href="/en/articles/islamic-trading-accounts">
            Islamic trading account guide
          </InternalLink>{" "}
          for further information about
          these arrangements and their
          potential costs.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          FINANCIAL MARKETS
      ================================================= */}

      <ArticleSection
        id="financial-markets"
        title="Gold, currency pairs and international markets in Yemen"
      >
        <Paragraph>
          Exchanging US dollars or
          Saudi riyals for domestic
          financial needs is fundamentally
          different from taking leveraged
          market exposure through a
          forex or CFD account.
        </Paragraph>

        <Paragraph>
          International brokerage products
          may include currency pairs,
          precious metals, energy
          instruments and global
          equity indices, depending on
          regulatory permissions and
          account conditions.
        </Paragraph>

        <Table
          headers={[
            "Market",
            "Common instruments",
          ]}
          rows={[
            [
              "Major forex pairs",
              "EUR/USD, GBP/USD and USD/JPY",
            ],
            [
              "Cross currency pairs",
              "EUR/JPY, GBP/JPY and EUR/GBP",
            ],
            [
              "Precious metals",
              "XAU/USD and XAG/USD",
            ],
            [
              "Energy",
              "Brent crude and WTI crude",
            ],
            [
              "Global indices",
              "US30, S&P 500 and Nasdaq 100",
            ],
            [
              "International stocks",
              "Direct equity investments or share CFDs depending on the service",
            ],
          ]}
        />

        <SubHeading>
          Online gold trading in Yemen
        </SubHeading>

        <Paragraph>
          Physical gold prices in Yemen
          can be influenced by international
          bullion prices, domestic exchange
          rates, gold purity and dealer
          pricing.
        </Paragraph>

        <Paragraph>
          The local currency price of
          gold may therefore differ
          considerably between Sana'a
          and Aden, even when the
          international USD quotation
          remains unchanged.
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
              "Ownership of the physical metal",
              "Contractual exposure to price movements",
            ],
            [
              "Pricing unit",
              "Local gram or retail weight units",
              "Usually US dollars per troy ounce",
            ],
            [
              "Local currency effect",
              "Influenced by local exchange rate conditions",
              "Depends on account and reporting currency",
            ],
            [
              "Transaction costs",
              "Dealer margin and fabrication costs",
              "Spread, commission and possible financing",
            ],
            [
              "Leverage",
              "Generally absent in outright purchases",
              "May apply under the trading conditions",
            ],
          ]}
        />

        <SubHeading>
          Example of gold price exposure in Yemeni rials
        </SubHeading>

        <Paragraph>
          Consider a hypothetical financial
          position representing four troy
          ounces of gold.
        </Paragraph>

        <Paragraph>
          A USD 15 movement per ounce
          would produce a USD 60 change
          in the value of this exposure
          before applicable transaction
          costs.
        </Paragraph>

        <Table
          headers={[
            "Illustrative calculation",
            "Value",
          ]}
          rows={[
            ["Gold exposure", "4 troy ounces"],
            ["Price movement per ounce", "$15"],
            ["Change in position value", "$60"],
            ["Sana'a currency example", "YER 31,980"],
            ["Aden currency example", "YER 96,000"],
          ]}
        />

        <Paragraph>
          The change can represent a
          gain or a loss depending
          on the direction of the
          position. This example does
          not represent a recommended
          contract size or a market
          forecast.
        </Paragraph>

        <Paragraph>
          Learn more through our guides:
        </Paragraph>

        <ArticleList
          items={[
            <InternalLink
              key="gold-spread"
              href="/en/articles/gold-spread-trading-costs"
            >
              Gold spreads and trading costs
            </InternalLink>,
            <InternalLink
              key="gold-physical"
              href="/en/articles/gold-trading-vs-physical-gold"
            >
              Gold trading versus physical gold ownership
            </InternalLink>,
          ]}
        />

        <SubHeading>
          US dollar and Saudi riyal exchange considerations
        </SubHeading>

        <Paragraph>
          The US dollar and Saudi riyal
          are relevant to Yemen's trade,
          remittance and local currency
          environment.
        </Paragraph>

        <Paragraph>
          However, the currencies frequently
          used for ordinary financial
          transfers are not necessarily
          available as leveraged trading
          pairs through international
          forex platforms.
        </Paragraph>

        <Paragraph>
          The availability of an exchange
          rate quotation should not be
          interpreted as evidence that
          a brokerage contract exists
          for that currency.
        </Paragraph>

        <SubHeading>
          Oil and global equity markets
        </SubHeading>

        <Paragraph>
          Some international platforms
          provide derivative instruments
          linked to crude oil benchmarks
          and international equity indices.
        </Paragraph>

        <Paragraph>
          Access to these instruments
          depends on the specific product,
          relevant legal permissions and
          account conditions.
        </Paragraph>

        <Paragraph>
          Explore our guide to{" "}
          <InternalLink href="/en/articles/how-to-trade-oil-online">
            online oil trading
          </InternalLink>{" "}
          and our comparison of{" "}
          <InternalLink href="/en/articles/stocks-vs-cfds">
            stocks versus CFDs
          </InternalLink>{" "}
          to understand the differences
          between direct asset ownership
          and derivative exposure.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          MARKET HOURS
      ================================================= */}

      <ArticleSection
        id="market-hours"
        title="Forex trading hours in Yemen: local time"
      >
        <Paragraph>
          Yemen uses UTC+3 throughout
          the year. International trading
          session times can nevertheless
          change relative to Yemen when
          overseas markets adjust their
          clocks seasonally.
        </Paragraph>

        <Table
          title="Forex market sessions in Yemen local time"
          headers={[
            "Trading session",
            "Overseas daylight saving time",
            "Overseas standard time",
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
          These figures represent indicative
          session conventions. US and UK
          daylight saving schedules change
          on different dates, which can
          temporarily affect session overlaps.
        </Paragraph>

        <SubHeading>
          Weekly forex market opening and closing
        </SubHeading>

        <Paragraph>
          The international forex trading
          week generally begins around
          midnight or 1:00 a.m. on
          Monday in Yemen.
        </Paragraph>

        <Paragraph>
          The market typically closes
          around midnight or 1:00 a.m.
          on Saturday, depending on
          daylight saving time and
          provider-specific schedules.
        </Paragraph>

        <SubHeading>
          When does the US stock market open in Yemen?
        </SubHeading>

        <Table
          headers={[
            "US seasonal period",
            "Regular session in Yemen",
          ]}
          rows={[
            [
              "US daylight saving time",
              "16:30 – 23:00",
            ],
            [
              "US standard time",
              "17:30 – 00:00",
            ],
          ]}
        />

        <Paragraph>
          Equity index CFDs, energy
          contracts and precious metal
          products may follow trading
          schedules that differ from the
          regular US equities session.
        </Paragraph>

        <SubHeading>
          Economic announcements and market liquidity
        </SubHeading>

        <Paragraph>
          Important US economic releases
          frequently occur during Yemen's
          afternoon and evening hours.
        </Paragraph>

        <Paragraph>
          Employment reports, inflation
          data and central bank decisions
          may produce rapid price changes
          and wider execution costs during
          periods of market uncertainty.
        </Paragraph>

        <Paragraph>
          Use our{" "}
          <InternalLink href="/en/tools/market-hours">
            global market hours tool
          </InternalLink>{" "}
          and read the{" "}
          <InternalLink href="/en/articles/new-york-forex-session">
            New York forex session guide
          </InternalLink>{" "}
          for additional information about
          market timing.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          TAXATION
      ================================================= */}

      <ArticleSection
        id="taxation"
        title="Forex trading taxes in Yemen"
      >
        <Paragraph>
          The tax treatment of financial
          trading income depends on
          applicable legislation, the
          nature of the activity, residential
          circumstances and income
          classification.
        </Paragraph>

        <Paragraph>
          Yemen's Income Tax Law No. 17
          of 2010 establishes provisions
          relating to taxable activities
          and categories of income.
        </Paragraph>

        <Paragraph>
          The existence of a foreign
          brokerage account or the
          maintenance of balances in
          US dollars does not automatically
          establish whether trading income
          is taxable or exempt.
        </Paragraph>

        <SubHeading>
          Financial records worth retaining
        </SubHeading>

        <ArticleList
          items={[
            "Annual and monthly account statements.",
            "Records of realised trading gains and losses.",
            "Payment and withdrawal documentation.",
            "Currency conversion records.",
            "Brokerage and transaction charges.",
            "Documentation of tax residency and source of funds where relevant.",
          ]}
        />

        <Note title="Tax treatment depends on individual circumstances">
          Do not assume that offshore
          trading income is automatically
          exempt from tax. Obtain qualified
          guidance concerning the rules
          applicable to the actual
          financial activity and residence.
        </Note>
      </ArticleSection>

      {/* =================================================
          INVESTOR PROTECTION
      ================================================= */}

      <ArticleSection
        id="investor-protection"
        title="Forex broker safety and investor protection in Yemen"
      >
        <Paragraph>
          Investors and traders in Yemen
          may encounter financial promotions
          promising foreign currency income,
          managed trading services or
          access to overseas markets.
        </Paragraph>

        <Paragraph>
          The identity and authority of
          the person promoting the service
          should be distinguished from
          the legal institution responsible
          for the financial account.
        </Paragraph>

        <SubHeading>
          How to verify a broker or local representative
        </SubHeading>

        <ArticleList
          items={[
            "Identify the broker's exact registered legal name.",
            "Check its regulatory status through official registers.",
            "Review the scope of its financial permissions.",
            "Verify the representative's documented relationship with the company.",
            "Confirm which institution administers customer funds.",
            "Use the company's official communication and payment channels.",
          ]}
        />

        <SubHeading>
          Common signs of unauthorised financial promotions
        </SubHeading>

        <Table
          headers={[
            "Warning sign",
            "Associated concern",
          ]}
          rows={[
            [
              "Guaranteed monthly USD income",
              "Unrealistic assurances regarding market-dependent returns",
            ],
            [
              "Requests for personal wallet payments",
              "Unclear beneficiary identity and payment authority",
            ],
            [
              "Promises to bypass banking restrictions",
              "Potential legal, compliance and financial risks",
            ],
            [
              "Unverifiable regulatory documents",
              "Possible impersonation or misrepresentation",
            ],
            [
              "Additional payments to release withdrawals",
              "Potential advance-fee fraud",
            ],
            [
              "Remote access to a personal device",
              "Risk to personal information and financial account security",
            ],
          ]}
        />

        <Paragraph>
          Our guide to{" "}
          <InternalLink href="/en/articles/how-to-detect-scam-brokers">
            identifying fraudulent forex brokers
          </InternalLink>{" "}
          explains regulatory impersonation,
          cloned websites and misleading
          investment offers.
        </Paragraph>

        <SubHeading>
          Understanding international client money protections
        </SubHeading>

        <Paragraph>
          Client money handling, negative
          balance protection and compensation
          arrangements vary between regulatory
          jurisdictions and individual brokerage
          entities.
        </Paragraph>

        <Table
          headers={[
            "Protection feature",
            "Relevant question",
          ]}
          rows={[
            [
              "Client money segregation",
              "Which rules govern the institution's handling of customer funds?",
            ],
            [
              "Negative balance protection",
              "Does the protection apply to the relevant customer and account?",
            ],
            [
              "Compensation arrangements",
              "Is the customer eligible under any applicable scheme?",
            ],
            [
              "Margin close-out rules",
              "When may the broker automatically close positions?",
            ],
            [
              "Complaint procedure",
              "Which organisation has jurisdiction over the dispute?",
            ],
          ]}
        />

        <Paragraph>
          A foreign brokerage licence
          does not guarantee reimbursement
          of losses or provide universal
          protection across every account
          operated by the brokerage group.
        </Paragraph>

        <SubHeading>
          Documenting account disputes
        </SubHeading>

        <Paragraph>
          In the event of a financial
          dispute, identifying the responsible
          institution and preserving
          relevant documentation are
          important first steps.
        </Paragraph>

        <ArticleList
          items={[
            "Retain the customer agreement.",
            "Preserve account statements and transaction history.",
            "Keep written communication with the institution.",
            "Document payment confirmations and withdrawal requests.",
            "Identify the competent regulator or dispute resolution body.",
            "Contact financial institutions and relevant authorities promptly where fraud is suspected.",
          ]}
        />

        <Paragraph>
          Read our guide to{" "}
          <InternalLink href="/en/articles/how-to-file-forex-broker-complaint">
            filing a forex broker complaint
          </InternalLink>{" "}
          for more information about
          preparing supporting documentation.
        </Paragraph>

        <SubHeading>
          Understanding leverage and account exposure
        </SubHeading>

        <Paragraph>
          The amount required as margin
          is not the same as the full
          financial exposure of a leveraged
          trading position.
        </Paragraph>

        <Paragraph>
          Changes in market prices can
          significantly affect account
          equity, particularly when
          exposure is large relative to
          available account funds.
        </Paragraph>

        <Paragraph>
          Trading calculators can illustrate
          these relationships mathematically
          but cannot guarantee execution
          prices or prevent market losses.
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
          Additional information is available
          through our{" "}
          <InternalLink href="/en/articles/high-leverage-trading-risks">
            high-leverage trading risk guide
          </InternalLink>{" "}
          and{" "}
          <InternalLink href="/en/learn-trading">
            Broker Alarab trading education centre
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

    </CountryLayout>
  );
}