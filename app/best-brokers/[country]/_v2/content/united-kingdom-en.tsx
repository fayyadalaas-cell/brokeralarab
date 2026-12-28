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
   UNITED KINGDOM — ENGLISH COUNTRY PAGE V2

   Preserve the existing published SEO title,
   description, slug and canonical URL.
========================================================= */

export const UNITED_KINGDOM_EN_TITLE =
  "Best Forex Brokers in United Kingdom 2027";

export const UNITED_KINGDOM_EN_DOCUMENT_TITLE =
  "Best Forex Brokers in United Kingdom 2027 | Broker Alarab";

export const UNITED_KINGDOM_EN_DESCRIPTION =
  "Compare the best forex brokers in United Kingdom for 2027. Review regulation, trading accounts, spreads, fees, platforms, minimum deposits and local payment methods.";

export const UNITED_KINGDOM_EN_UPDATED = "2026-12-27";

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const CONTENTS = [
  {
    id: "top-brokers",
    label: "Best forex brokers in the UK",
  },
  {
    id: "compare-accounts",
    label: "Compare forex trading accounts",
  },
  {
    id: "broker-selection",
    label: "How we compare UK forex brokers",
  },
  {
    id: "forex-regulation",
    label: "Is forex trading legal in the UK?",
  },
  {
    id: "fca-regulation",
    label: "FCA-regulated forex brokers",
  },
  {
    id: "investor-protection",
    label: "FSCS and investor protection",
  },
  {
    id: "spread-betting",
    label: "Spread betting vs CFD trading",
  },
  {
    id: "capital-com-uk",
    label: "Capital.com UK account types",
  },
  {
    id: "forex-tax",
    label: "Forex trading taxes in the UK",
  },
  {
    id: "leverage",
    label: "FCA leverage and margin restrictions",
  },
  {
    id: "professional-accounts",
    label: "Retail vs professional trading accounts",
  },
  {
    id: "gbp-accounts",
    label: "GBP trading accounts",
  },
  {
    id: "funding-withdrawals",
    label: "UK deposits and withdrawals",
  },
  {
    id: "trading-costs",
    label: "Forex spreads and trading fees",
  },
  {
    id: "trading-platforms",
    label: "Best forex trading platforms in the UK",
  },
  {
    id: "uk-markets",
    label: "GBP pairs and British financial markets",
  },
  {
    id: "market-hours",
    label: "Forex trading hours in London",
  },
  {
    id: "beginners",
    label: "Forex trading for beginners in the UK",
  },
  {
    id: "broker-scams",
    label: "Avoiding forex broker scams",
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
    name:
      "Financial Conduct Authority — COBS 22.5: Retail CFD and Speculative Investment Restrictions",
    url:
      "https://handbook.fca.org.uk/handbook/cobs22/cobs22s5/",
    description:
      "Official FCA rules covering retail leverage, margin close-out, negative balance protection, risk warnings and restrictions on trading incentives.",
  },
  {
    name:
      "HM Revenue & Customs — Contracts for Differences and Spread Betting",
    url:
      "https://www.gov.uk/hmrc-internal-manuals/business-income-manual/bim56900",
    description:
      "Official HMRC guidance on the tax treatment and classification of CFDs and financial spread betting.",
  },
];

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQS = [
  {
    question:
      "What are the best forex brokers in the UK in 2027?",
    answer:
      "A meaningful UK forex broker comparison should consider FCA permissions, the contracting legal entity, GBP account availability, trading costs, execution, trading platforms, withdrawal arrangements and whether spread betting is available. Broker Alarab provides country-specific broker and account information to help readers understand these differences.",
  },
  {
    question:
      "Is forex trading legal in the United Kingdom?",
    answer:
      "Yes. Forex and regulated derivative services can be offered legally in the UK by firms with the appropriate permissions. Retail leveraged forex and CFD products are subject to FCA restrictions, including leverage limits, margin close-out requirements and negative balance protection.",
  },
  {
    question:
      "Do forex brokers need FCA authorisation in the UK?",
    answer:
      "A firm carrying out regulated financial activities in the UK generally needs the relevant authorisation or another applicable legal basis. An international regulatory licence does not automatically establish permission to provide regulated forex or CFD services to UK residents.",
  },
  {
    question:
      "What is the maximum forex leverage in the UK?",
    answer:
      "The FCA generally limits leverage for retail customers to 30:1 on major currency pairs and 20:1 on other currency pairs. Different limits apply to gold, other commodities, equity indices and individual shares.",
  },
  {
    question:
      "Are UK forex broker accounts protected by the FSCS?",
    answer:
      "Eligible investment claims involving an authorised firm that has failed may qualify for FSCS compensation of up to £85,000 per eligible person, per firm. Eligibility depends on the institution, product and nature of the claim. The FSCS does not compensate individuals for ordinary trading losses.",
  },
  {
    question:
      "What is the difference between spread betting and CFD trading?",
    answer:
      "Financial spread betting typically uses a monetary stake per point of market movement, while CFDs are commonly expressed through contract quantities or units. Neither normally provides ownership of the underlying asset. Fees, market availability and UK tax treatment can differ.",
  },
  {
    question:
      "Is financial spread betting tax-free in the UK?",
    answer:
      "HMRC generally treats ordinary individual spread betting winnings as gambling winnings, so they do not normally generate taxable capital gains or trading income. Exceptions can arise, including certain commercial arrangements. Tax treatment depends on individual circumstances and may change.",
  },
  {
    question:
      "Do UK traders pay tax on CFD profits?",
    answer:
      "Retail CFD gains generally fall within the UK capital gains regime unless the circumstances make the profits taxable as trading income. Applicable allowances, losses and individual tax circumstances may affect the final liability.",
  },
  {
    question:
      "Does Capital.com offer spread betting in the UK?",
    answer:
      "Capital.com publishes a financial spread betting offering for eligible UK customers through its UK business. Its spread betting accounts, leveraged CFD accounts and 1X accounts have different product characteristics and should not be treated as interchangeable.",
  },
  {
    question:
      "What is the Capital.com 1X account?",
    answer:
      "Capital.com's 1X product provides exposure to supported CFD markets at 1:1 leverage, with a spread-based pricing model and no overnight funding charge under its published 1X terms. It remains a derivative product rather than direct ownership of the underlying asset, and its instrument range differs from conventional leveraged CFD accounts.",
  },
  {
    question:
      "Can I open a forex account in British pounds?",
    answer:
      "Many international brokers offer GBP as an account base currency for eligible UK customers. Availability depends on the broker and legal entity. A GBP-denominated account does not necessarily eliminate conversion charges on instruments priced in other currencies.",
  },
  {
    question:
      "What is the minimum deposit for forex trading in the UK?",
    answer:
      "There is no universal UK minimum deposit for forex or CFD accounts. Requirements vary between firms, account types and payment methods. The minimum deposit is separate from the margin required for market exposure and should not be interpreted as an appropriate trading budget.",
  },
  {
    question:
      "Can UK retail clients trade cryptocurrency CFDs?",
    answer:
      "The FCA prohibits the sale of derivatives referencing certain cryptoassets, including Bitcoin and Ether, to retail consumers. A financial product available through an overseas subsidiary is not necessarily available to a UK retail client.",
  },
  {
    question:
      "What is the difference between a retail and professional forex account?",
    answer:
      "Eligible professional clients may receive different trading conditions, including higher leverage where offered. However, changing client classification can remove important protections that apply to retail clients. Professional status depends on regulatory assessment and eligibility requirements.",
  },
  {
    question:
      "What time does the London forex session open?",
    answer:
      "The conventional London forex session starts at approximately 8:00 AM and ends at 5:00 PM local London time. The UTC equivalent changes when the UK switches between Greenwich Mean Time and British Summer Time.",
  },
  {
    question:
      "When do the London and New York forex sessions overlap?",
    answer:
      "The two sessions generally overlap between 1:00 PM and 5:00 PM London time when the UK and US are both on their respective standard or daylight saving schedules. During clock-change transition weeks, the overlap can begin an hour earlier.",
  },
  {
    question:
      "Can UK forex traders use MetaTrader 4 and MetaTrader 5?",
    answer:
      "Yes. Some UK-authorised brokerage firms provide MetaTrader 4, MetaTrader 5 or both. Others offer proprietary web platforms, mobile applications, cTrader or TradingView integrations. Product eligibility and account conditions depend on the firm providing the service.",
  },
  {
    question:
      "How can I verify an FCA-regulated forex broker?",
    answer:
      "Use the FCA Firm Checker or Financial Services Register to verify the legal entity, firm reference number, relevant permissions and official contact details. Compare those details with the actual broker website and customer agreement, because fraudulent websites may copy genuine licence information.",
  },
];

/* =========================================================
   UNITED KINGDOM — COUNTRY PAGE
========================================================= */

export default async function UnitedKingdomEnglishPage() {
  const data = await getCountryV2Data("united-kingdom");

  if (!data) notFound();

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

    if (id === "capital-com-uk") {
      return hasCapitalCom;
    }

    return true;
  });

  const pageUrl =
    "https://brokeralarab.com/en/best-brokers/united-kingdom";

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
        name: UNITED_KINGDOM_EN_TITLE,
        description: UNITED_KINGDOM_EN_DESCRIPTION,
        inLanguage: "en-GB",
        dateModified: UNITED_KINGDOM_EN_UPDATED,
        spatialCoverage: {
          "@type": "Country",
          name: "United Kingdom",
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url:
            "https://brokeralarab.com/countries/united-kingdom.webp",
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
            name: "United Kingdom",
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
        title: "Best Forex Brokers in the UK 2027",
        description:
          "Compare forex brokers for UK residents by regulation, trading accounts, spreads, commissions, GBP funding and trading platforms. Explore FCA rules, financial spread betting, CFD trading, FSCS protection, UK tax considerations and the account features that distinguish the British forex market.",
        mobileDescription:
          "Compare UK forex brokers, FCA regulation, GBP accounts, trading fees, spread betting and CFD platforms.",
        heroImage: "/countries/united-kingdom.webp",
        heroImageAlt:
          "Forex broker comparison, FCA regulation and financial trading in the United Kingdom",
        author: "Broker Alarab Editorial Team",
        updatedAt: UNITED_KINGDOM_EN_UPDATED,
      }}
      contents={contents}
      faqs={FAQS}
      sources={SOURCES}
      riskWarning="Forex, financial spread betting and CFDs are high-risk products. Leverage can amplify losses, and you may lose all the funds committed to trading. Retail protections depend on the applicable legal entity, product and regulatory framework. Professional clients may lose protections available to retail customers. Broker Alarab provides comparative and educational information and may receive compensation through commercial or referral relationships. Tax treatment depends on individual circumstances and may change."
      overview={
        <>
          <Note title="Important information for UK readers">
            Broker Alarab may receive compensation
            through commercial and referral relationships.
            Broker ratings and account information are
            not individual investment recommendations
            or confirmation that every account is
            available through an FCA-authorised entity.
            Leveraged CFDs and spread bets involve a
            high risk of financial loss.
          </Note>

          <BrokerRanking
            language="en"
            rankings={rankings}
            countryName={page.country_name_en}
            sponsor={null}
          />

          {hasCapitalCom && (
            <Note title="Islamic account availability">
              The table reflects general broker offerings. Swap-free accounts may not be available through UK-regulated entities. In particular, Capital.com's Swap-Free account is offered through its SCB and CMA-regulated entities, not its UK entity.
            </Note>
          )}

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
            "how-to-verify-forex-broker-license",
            "standard-vs-raw-spread",
            "london-forex-session",
            "high-leverage-trading-risks",
          ]}
        />
      }
    >

      {/* =====================================================
          UK BROKER COMPARISON METHODOLOGY
      ===================================================== */}

      <ArticleSection
        id="broker-selection"
        eyebrow="UK forex broker comparison"
        title="How we compare forex brokers for UK traders"
      >
        <Paragraph>
          The United Kingdom is a major international
          financial centre with an established regulatory
          framework for financial services. For UK
          residents, evaluating a forex broker involves
          more than comparing the lowest advertised
          spread or the largest selection of currency
          pairs.
        </Paragraph>

        <Paragraph>
          The legal entity providing the account,
          FCA permissions, applicable retail protections
          and UK-specific account conditions are central
          considerations. Financial spread betting also
          distinguishes the British market from many
          other retail forex markets.
        </Paragraph>

        <Table
          title="UK forex broker comparison criteria"
          headers={[
            "Comparison factor",
            "What matters in the UK",
          ]}
          rows={[
            [
              "Regulatory status",
              "FCA permissions and the contracting UK entity",
            ],
            [
              "Account eligibility",
              "Availability to UK residents under the applicable entity",
            ],
            [
              "Trading costs",
              "Spreads, commissions and overnight funding",
            ],
            [
              "Spread betting",
              "Availability, stake sizes and product conditions",
            ],
            [
              "GBP accounts",
              "British pound balances and conversion charges",
            ],
            [
              "Trading technology",
              "Platform functionality and order management",
            ],
            [
              "Investor protection",
              "Client money arrangements and eligible FSCS coverage",
            ],
            [
              "Payment services",
              "Local bank transfers, cards and withdrawal policies",
            ],
            [
              "Customer support",
              "Service accessibility during UK market hours",
            ],
          ]}
        />

        <SubHeading>
          Why the UK entity matters more than the global brand
        </SubHeading>

        <Paragraph>
          International brokerage groups often operate
          several companies under the same brand. A firm
          may advertise a UK licence alongside licences
          from Australia, Cyprus or offshore jurisdictions.
        </Paragraph>

        <Paragraph>
          These licences are not interchangeable. The
          regulatory conditions experienced by a customer
          depend on the entity specified in the account
          agreement, the permissions of that entity and
          the financial products being provided.
        </Paragraph>

        <Paragraph>
          Broker Alarab's comparison draws on the
          brokerage and account records maintained in
          our database. Product-specific availability
          and regulatory conditions must be confirmed
          against the relevant UK documentation.
        </Paragraph>

        <Note title="Understanding country ratings">
          A country rating is a comparative editorial
          assessment. It is not a regulatory approval,
          a guarantee of performance or confirmation
          that all globally advertised account types
          are available to UK residents.
        </Note>
      </ArticleSection>

      {/* =====================================================
          LEGALITY OF FOREX IN THE UNITED KINGDOM
      ===================================================== */}

      <ArticleSection
        id="forex-regulation"
        eyebrow="UK financial regulation"
        title="Is forex trading legal in the UK?"
      >
        <Paragraph>
          Forex trading and regulated financial derivative
          services are permitted in the United Kingdom
          within the applicable legal and regulatory
          framework.
        </Paragraph>

        <Paragraph>
          The Financial Conduct Authority supervises
          relevant regulated activities, including the
          provision of retail contracts for differences
          and rolling spot forex products by firms
          holding the necessary permissions.
        </Paragraph>

        <SubHeading>
          Foreign currency exchange versus leveraged forex
        </SubHeading>

        <Paragraph>
          Buying foreign currency through a bank or
          currency exchange service is different from
          entering a leveraged forex derivative position,
          even when both transactions reference the
          same currency pair.
        </Paragraph>

        <Table
          title="Financial products and activities in the UK"
          headers={[
            "Activity",
            "Main characteristic",
          ]}
          rows={[
            [
              "Currency exchange",
              "Conversion of one currency into another",
            ],
            [
              "Rolling spot forex",
              "Speculative currency exposure under regulated product rules",
            ],
            [
              "CFD trading",
              "Derivative exposure to market price movements",
            ],
            [
              "Financial spread betting",
              "Monetary stake based on movements in a financial market",
            ],
            [
              "Share dealing",
              "Purchase or sale of actual securities",
            ],
            [
              "Professional brokerage",
              "Services under a separate client classification",
            ],
          ]}
        />

        <Paragraph>
          The UK does not apply identical rules to
          every financial instrument. An authorisation
          covering one activity does not automatically
          permit the firm to provide every other
          investment service.
        </Paragraph>

        <SubHeading>
          Cryptocurrency derivatives for UK retail clients
        </SubHeading>

        <Paragraph>
          The FCA prohibits the sale of derivatives
          referencing certain cryptoassets to retail
          consumers. This includes relevant CFDs
          referencing assets such as Bitcoin and Ether.
        </Paragraph>

        <Paragraph>
          Consequently, an international broker's global
          cryptocurrency offering may be unavailable
          through its UK retail entity.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          FCA REGULATION
      ===================================================== */}

      <ArticleSection
        id="fca-regulation"
        eyebrow="Financial Conduct Authority"
        title="FCA-regulated forex brokers in the UK"
      >
        <Paragraph>
          The Financial Conduct Authority, generally
          known as the FCA, is responsible for supervising
          the conduct of financial services firms within
          its regulatory remit.
        </Paragraph>

        <Paragraph>
          Its role in the retail forex and CFD market
          includes financial promotion standards,
          product restrictions, business conduct and
          requirements designed to protect customers.
        </Paragraph>

        <SubHeading>
          How FCA authorisation can be checked
        </SubHeading>

        <Table
          title="FCA broker verification checklist"
          headers={[
            "Information to verify",
            "Reason it matters",
          ]}
          rows={[
            [
              "Legal company name",
              "Identifies the firm responsible for the account",
            ],
            [
              "Firm Reference Number",
              "Identifies the relevant FCA register record",
            ],
            [
              "Authorisation status",
              "Shows the firm's current regulatory status",
            ],
            [
              "Regulated permissions",
              "Identifies the activities the firm is permitted to undertake",
            ],
            [
              "Official domain and contact details",
              "Helps distinguish genuine firms from cloned websites",
            ],
            [
              "Client money permissions",
              "Clarifies the firm's relevant handling of customer money",
            ],
            [
              "Restrictions and requirements",
              "Identifies conditions attached to the firm's permissions",
            ],
          ]}
        />

        <Paragraph>
          The FCA Firm Checker and Financial Services
          Register provide routes to official firm
          information. Matching the firm's reference
          number alone is insufficient because
          unauthorised websites can reproduce genuine
          regulatory details.
        </Paragraph>

        <Paragraph>
          Further information is available in our{" "}
          <InternalLink href="/en/licenses/fca">
            FCA regulation guide
          </InternalLink>{" "}
          and our educational article explaining{" "}
          <InternalLink href="/en/articles/how-to-verify-forex-broker-license">
            how to verify a forex broker's licence
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          FCA regulation versus international regulation
        </SubHeading>

        <Paragraph>
          An Australian ASIC licence or a Cyprus CySEC
          licence may be relevant to the corresponding
          overseas company, but it does not automatically
          authorise a separate foreign entity to deliver
          the same services in the UK.
        </Paragraph>

        <Note title="Check the contracting entity">
          Regulatory protections depend on the company
          named in the customer agreement, not simply
          the international brand's strongest advertised
          licence.
        </Note>
      </ArticleSection>

      {/* =====================================================
          INVESTOR PROTECTION AND FSCS
      ===================================================== */}

      <ArticleSection
        id="investor-protection"
        eyebrow="UK investor protection"
        title="FSCS protection and forex client fund safety"
      >
        <Paragraph>
          One of the distinctive features of the UK
          financial services market is its established
          system of regulatory supervision, customer
          complaints and eligible compensation arrangements.
        </Paragraph>

        <Paragraph>
          FCA authorisation, client money segregation,
          the Financial Ombudsman Service and the
          Financial Services Compensation Scheme perform
          different functions and should not be described
          as a single guarantee.
        </Paragraph>

        <Table
          title="UK financial protection framework"
          headers={[
            "Protection mechanism",
            "Main purpose",
          ]}
          rows={[
            [
              "FCA supervision",
              "Regulatory oversight and financial conduct requirements",
            ],
            [
              "Client money segregation",
              "Separation of eligible customer money under applicable rules",
            ],
            [
              "Negative balance protection",
              "Limits retail liability for covered leveraged products",
            ],
            [
              "Financial Ombudsman Service",
              "Resolution of eligible financial complaints",
            ],
            [
              "FSCS",
              "Compensation for qualifying claims involving failed firms",
            ],
          ]}
        />

        <SubHeading>
          What does the £85,000 FSCS limit mean?
        </SubHeading>

        <Paragraph>
          For eligible investment claims involving
          relevant firms that fail on or after
          1 April 2019, the FSCS compensation limit
          is generally up to £85,000 per eligible
          person, per firm.
        </Paragraph>

        <Paragraph>
          This is a conditional investment compensation
          limit, not an automatic guarantee of every
          balance shown in a trading account.
        </Paragraph>

        <Paragraph>
          Coverage depends on the firm, the activity,
          the nature of the claim and other eligibility
          requirements. The FSCS does not compensate
          traders whose positions lose value because
          financial markets move against them.
        </Paragraph>

        <SubHeading>
          Complaints against UK financial firms
        </SubHeading>

        <Paragraph>
          Customers generally raise concerns directly
          with the financial firm first. Eligible
          unresolved complaints may subsequently be
          considered by the Financial Ombudsman Service,
          subject to its jurisdiction and time limits.
        </Paragraph>

        <Note title="Market losses are not insured">
          Regulation and compensation arrangements
          are not insurance against unsuccessful
          forex trades, CFD losses or adverse market
          movements.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SPREAD BETTING VS CFD TRADING
      ===================================================== */}

      <ArticleSection
        id="spread-betting"
        eyebrow="A distinctive UK trading product"
        title="Spread betting vs CFD trading in the UK"
      >
        <Paragraph>
          Financial spread betting is an important
          part of the British retail trading market.
          Alongside conventional CFDs, it allows
          customers to obtain derivative exposure
          to currencies, equity indices, shares and
          other supported markets.
        </Paragraph>

        <Paragraph>
          The two products can reference identical
          market prices but use different transaction
          structures, position denominations and tax
          considerations.
        </Paragraph>

        <Table
          title="Spread betting and CFD trading compared"
          headers={[
            "Feature",
            "Spread betting",
            "CFD trading",
          ]}
          rows={[
            [
              "Position measurement",
              "Monetary stake per point",
              "Units or contracts",
            ],
            [
              "Underlying ownership",
              "No direct ownership",
              "No direct ownership",
            ],
            [
              "Opening margin",
              "May apply",
              "May apply",
            ],
            [
              "Trading costs",
              "Spread and possible overnight charges",
              "Spread, commission and possible financing",
            ],
            [
              "UK capital gains treatment",
              "Ordinary qualifying betting winnings are generally outside CGT",
              "Gains may fall within the capital gains regime",
            ],
            [
              "Treatment of losses",
              "Generally no tax relief for ordinary betting losses",
              "Allowable losses may be recognised under applicable rules",
            ],
            [
              "Availability",
              "Subject to UK product and customer eligibility",
              "Subject to entity and product eligibility",
            ],
          ]}
        />

        <SubHeading>
          How financial spread betting works
        </SubHeading>

        <Paragraph>
          With financial spread betting, the size of
          a position is commonly expressed as a
          monetary stake for each point of movement
          in the underlying market.
        </Paragraph>

        <Paragraph>
          The resulting gain or loss depends on the
          price movement, the direction of the position
          and any associated trading charges.
        </Paragraph>

        <Table
          title="Illustrative spread betting price exposure"
          headers={[
            "Hypothetical market movement",
            "Stake per point",
            "Gross outcome",
          ]}
          rows={[
            [
              "20 points in favour of the position",
              "£1",
              "+£20",
            ],
            [
              "20 points against the position",
              "£1",
              "-£20",
            ],
            [
              "50 points in favour of the position",
              "£2",
              "+£100",
            ],
            [
              "50 points against the position",
              "£2",
              "-£100",
            ],
          ]}
        />

        <Paragraph>
          These examples exclude spread and other
          charges and are intended to explain the
          pricing structure. They are not a forecast,
          recommended stake size or trading strategy.
        </Paragraph>

        <SubHeading>
          Spread betting costs beyond the tax treatment
        </SubHeading>

        <Paragraph>
          A spread betting account can have wider
          spreads or different overnight funding
          arrangements from a CFD account offered
          by the same brokerage group.
        </Paragraph>

        <Paragraph>
          Therefore, product comparisons should
          consider the complete fee structure,
          execution arrangements, available markets
          and applicable risk protections, rather than
          relying exclusively on differences in tax.
        </Paragraph>

        <Note title="Tax treatment is not guaranteed">
          Financial spread betting remains a high-risk
          activity. The commonly discussed UK tax
          treatment depends on individual circumstances
          and the nature of the arrangement and may
          change under future legislation.
        </Note>
      </ArticleSection>

      {/* =====================================================
          CAPITAL.COM UK ACCOUNT TYPES
      ===================================================== */}

      {hasCapitalCom && (
        <ArticleSection
          id="capital-com-uk"
          eyebrow="UK-specific account example"
          title="Capital.com UK: CFD, spread betting and 1X accounts"
        >
          <Paragraph>
            Capital.com is an example of how the
            same international brokerage brand can
            provide different financial products
            depending on the customer's jurisdiction
            and account eligibility.
          </Paragraph>

          <Paragraph>
            The UK entity is Capital Com (UK) Limited,
            listed on the FCA register under Firm
            Reference Number 793714. Its UK product
            offering includes CFDs, financial spread
            betting and a separate unleveraged 1X
            CFD product.
          </Paragraph>

          <Table
            title="Capital.com account structures relevant to the UK"
            headers={[
              "Account or product",
              "Main characteristics",
              "Important distinction",
            ]}
            rows={[
              [
                "CFD",
                "Leveraged derivative trading",
                "Market-specific margin and financing conditions",
              ],
              [
                "Spread Betting",
                "Financial exposure expressed through a monetary stake per point",
                "Available to eligible UK customers",
              ],
              [
                "1X",
                "Supported CFD markets at 1:1 leverage",
                "Separate instrument range and pricing conditions",
              ],
              [
                "Swap-Free",
                "Entity-specific alternative financing conditions",
                "The SCB and CMA account offering shown in our database is not a UK account offering",
              ],
            ]}
          />

          <a
          href="/en/brokers/capital-com/accounts/spread-betting-uk-clients-only"
          target="_blank"
          rel="noopener noreferrer"
          className="block w-fit underline decoration-blue-700 underline-offset-4 hover:decoration-2"
        >
          <SubHeading>
            Capital.com spread betting account
          </SubHeading>
        </a>

          <Paragraph>
            The spread betting product is intended
            for eligible UK clients and provides
            derivative exposure to supported markets
            through a stake-based transaction structure.
          </Paragraph>

          <Paragraph>
            Account conditions, instrument availability,
            minimum stake sizes, margin requirements
            and overnight funding can differ from
            Capital.com's conventional CFD account.
          </Paragraph>

          <a
          href="/en/brokers/capital-com/accounts/1x-uk-clients-only"
          target="_blank"
          rel="noopener noreferrer"
          className="block w-fit underline decoration-blue-700 underline-offset-4 hover:decoration-2"
        >
          <SubHeading>
            What makes the Capital.com 1X account different?
          </SubHeading>
        </a>

          <Paragraph>
            Capital.com's 1X product is designed around
            unleveraged CFD exposure. Its published
            conditions describe a 1:1 exposure structure,
            spread-based pricing and no overnight funding
            charge for the dedicated 1X product.
          </Paragraph>

          <Paragraph>
            Unlike a conventional forex margin account,
            the 1X product does not multiply exposure
            through leverage. However, the customer is
            still using derivative contracts and does
            not necessarily own the underlying asset.
          </Paragraph>

          <Paragraph>
            The product should not be presented as
            a standard forex account. Its supported
            market range may differ from the instruments
            available through leveraged CFDs and
            spread betting.
          </Paragraph>

          <SubHeading>
            Why Capital.com's account types must be compared separately
          </SubHeading>

          <Paragraph>
            Spread ranges are only comparable when
            the underlying instruments, measurement
            units, trading conditions and relevant
            observation periods are understood.
            Forex spreads expressed in pips should
            not be directly compared with index
            spreads expressed in points.
          </Paragraph>

          <Paragraph>
            Our full{" "}
            <InternalLink href="/en/brokers/capital-com">
              Capital.com review
            </InternalLink>{" "}
            contains additional brokerage and account
            information, including the account
            distinctions maintained in our database.
          </Paragraph>

          <Note title="Commercial disclosure and product risk">
            Broker Alarab has a referral relationship
            with Capital.com and may receive compensation.
            This commercial relationship is not evidence
            of regulatory approval, product suitability
            or superior investment performance. The
            provider's current UK terms and risk
            disclosures should be consulted for each
            relevant product.
          </Note>
        </ArticleSection>
      )}

      {/* =====================================================
          UK FOREX TAXATION
      ===================================================== */}

      <ArticleSection
        id="forex-tax"
        eyebrow="HMRC and UK tax considerations"
        title="Do UK residents pay tax on forex trading profits?"
      >
        <Paragraph>
          The tax treatment of forex-related income
          in the UK depends on the financial product,
          the nature of the transaction and the
          individual's circumstances.
        </Paragraph>

        <Paragraph>
          Financial spread betting, CFD trading,
          direct share ownership and commercial
          currency transactions can receive different
          treatment under UK tax legislation.
        </Paragraph>

        <SubHeading>
          Tax treatment of retail CFDs
        </SubHeading>

        <Paragraph>
          HMRC guidance indicates that retail contracts
          for differences generally fall within the
          capital gains regime unless the profits
          are taxable as trading income.
        </Paragraph>

        <Paragraph>
          The computation of a chargeable gain or
          allowable loss may incorporate relevant
          account movements, commissions and financing
          adjustments associated with closing the
          contract.
        </Paragraph>

        <SubHeading>
          Tax treatment of financial spread betting
        </SubHeading>

        <Paragraph>
          Ordinary individual financial spread betting
          is generally treated differently from
          conventional investment transactions.
          Qualifying betting winnings do not normally
          create chargeable capital gains.
        </Paragraph>

        <Paragraph>
          Corresponding losses do not normally create
          allowable capital losses. Commercial hedging
          arrangements and activities associated with
          an existing trade can raise different tax
          questions.
        </Paragraph>

        <Table
          title="UK financial product tax considerations"
          headers={[
            "Product or activity",
            "General tax consideration",
          ]}
          rows={[
            [
              "Retail CFDs",
              "Usually capital gains treatment unless taxable as trading income",
            ],
            [
              "Ordinary individual spread betting",
              "Normally outside the capital gains regime",
            ],
            [
              "Direct share ownership",
              "Capital gains and dividend rules may apply",
            ],
            [
              "Commercial currency transactions",
              "May be assessed under the relevant business tax rules",
            ],
            [
              "Professional or business activity",
              "Income tax or other business treatment may be relevant",
            ],
          ]}
        />

        <SubHeading>
          Does a GBP account change the tax treatment?
        </SubHeading>

        <Paragraph>
          An account denominated in pounds sterling
          may simplify aspects of financial
          record-keeping for a UK resident, but
          it does not determine the tax classification
          of the underlying transactions.
        </Paragraph>

        <Paragraph>
          Individuals with foreign currency accounts,
          overseas income or complex financial
          arrangements may have additional reporting
          considerations.
        </Paragraph>

        <Note title="Individual tax circumstances">
          There is no universal tax outcome for all
          forex-related activities. UK allowances,
          income classification and individual
          circumstances should be assessed under
          current HMRC guidance, with professional
          assistance where appropriate.
        </Note>
      </ArticleSection>

      {/* =====================================================
          FCA LEVERAGE LIMITS
      ===================================================== */}

      <ArticleSection
        id="leverage"
        eyebrow="Retail trading restrictions"
        title="Maximum forex leverage in the UK"
      >
        <Paragraph>
          UK retail CFD and leveraged forex accounts
          are subject to FCA product restrictions.
          These rules distinguish instruments according
          to their underlying asset categories and
          establish maximum permitted leverage.
        </Paragraph>

        <Table
          title="UK retail leverage and initial margin limits"
          headers={[
            "Underlying asset",
            "Maximum leverage",
            "Minimum initial margin",
          ]}
          rows={[
            [
              "Major currency pairs",
              "30:1",
              "3.33%",
            ],
            [
              "Other currency pairs",
              "20:1",
              "5%",
            ],
            [
              "Gold",
              "20:1",
              "5%",
            ],
            [
              "Major equity indices",
              "20:1",
              "5%",
            ],
            [
              "Other commodities",
              "10:1",
              "10%",
            ],
            [
              "Other equity indices",
              "10:1",
              "10%",
            ],
            [
              "Individual shares",
              "5:1",
              "20%",
            ],
          ]}
        />

        <Paragraph>
          These are regulatory maximum leverage
          levels for the relevant retail products,
          not a guarantee that every provider
          will make the maximum available.
          Firms may impose stricter margin
          requirements for specific instruments.
        </Paragraph>

        <SubHeading>
          The FCA margin close-out rule
        </SubHeading>

        <Paragraph>
          The FCA's retail restrictions include
          a margin close-out requirement when
          the funds in the relevant account
          fall below 50% of the total initial
          margin required for open restricted
          speculative positions.
        </Paragraph>

        <Paragraph>
          This protection can result in one
          or more positions being closed.
          It is not a guarantee that a particular
          position will be closed at its expected
          market price.
        </Paragraph>

        <SubHeading>
          How leverage changes capital exposure
        </SubHeading>

        <Table
          title="Educational illustration of margin requirements"
          headers={[
            "Leverage",
            "Hypothetical exposure",
            "Illustrative margin",
          ]}
          rows={[
            ["1:1", "£3,000", "£3,000"],
            ["10:1", "£3,000", "£300"],
            ["20:1", "£3,000", "£150"],
            ["30:1", "£3,000", "£100"],
          ]}
        />

        <Paragraph>
          The example demonstrates that leverage
          changes the margin required for a given
          exposure, rather than the effect of
          market price movements on the position.
          A smaller margin requirement is not
          equivalent to a smaller financial risk.
        </Paragraph>

        <Paragraph>
          Learn more about these relationships
          using our{" "}
          <InternalLink href="/en/tools/margin-calculator">
            margin calculator
          </InternalLink>{" "}
          and guide to{" "}
          <InternalLink href="/en/articles/high-leverage-trading-risks">
            the risks of high leverage
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          RETAIL VS PROFESSIONAL ACCOUNTS
      ===================================================== */}

      <ArticleSection
        id="professional-accounts"
        eyebrow="UK client classification"
        title="Retail vs professional forex trading accounts in the UK"
      >
        <Paragraph>
          FCA-regulated firms distinguish between
          different categories of clients. Retail
          clients benefit from protections specifically
          designed for consumers, while eligible
          professional clients may be treated under
          different regulatory arrangements.
        </Paragraph>

        <Paragraph>
          Professional client status is not established
          solely by trading experience, account size
          or a customer's preference for higher
          leverage. Regulatory criteria and a
          suitability assessment of the classification
          must be satisfied.
        </Paragraph>

        <Table
          title="Retail and professional account considerations"
          headers={[
            "Feature",
            "Retail client",
            "Professional client",
          ]}
          rows={[
            [
              "Client classification",
              "Standard consumer classification",
              "Subject to regulatory eligibility and assessment",
            ],
            [
              "Leverage",
              "Retail regulatory limits apply",
              "Different limits may be available",
            ],
            [
              "Negative balance protection",
              "Required for covered retail products",
              "May not apply",
            ],
            [
              "Product restrictions",
              "Retail restrictions apply",
              "Different rules may apply",
            ],
            [
              "Risk disclosures",
              "Retail information requirements",
              "Professional disclosure arrangements may differ",
            ],
            [
              "Compensation eligibility",
              "Subject to the relevant scheme rules",
              "May differ according to the claim and classification",
            ],
          ]}
        />

        <SubHeading>
          Why higher leverage is not the only consideration
        </SubHeading>

        <Paragraph>
          A change in client classification can
          affect more than margin requirements.
          It may also remove protections or
          alter the information and services
          that the financial firm is required
          to provide.
        </Paragraph>

        <Note title="Professional status can reduce protections">
          Classification as a professional client
          may result in the loss of important
          retail protections, including mandatory
          negative balance protection for covered
          transactions.
        </Note>
      </ArticleSection>

      {/* =====================================================
          GBP TRADING ACCOUNTS
      ===================================================== */}

      <ArticleSection
        id="gbp-accounts"
        eyebrow="British pound account currency"
        title="Forex brokers offering GBP trading accounts"
      >
        <Paragraph>
          The British pound sterling, GBP, is
          particularly important when comparing
          forex accounts for UK residents whose
          income, savings and everyday financial
          obligations are denominated in pounds.
        </Paragraph>

        <Paragraph>
          Some brokers allow the trading account
          itself to be denominated in GBP, rather
          than requiring customers to maintain
          their account balance in US dollars.
        </Paragraph>

        <Table
          title="Account currency considerations"
          headers={[
            "Account feature",
            "Why it matters",
          ]}
          rows={[
            [
              "GBP base currency",
              "Balances and account statements may be expressed in pounds",
            ],
            [
              "USD base currency",
              "May involve conversion between pounds and dollars",
            ],
            [
              "Multi-currency arrangements",
              "Different balances or sub-accounts may be available",
            ],
            [
              "Currency conversion markup",
              "Can affect the cost of transacting in another currency",
            ],
            [
              "Commission currency",
              "Determines how transaction charges are deducted",
            ],
            [
              "Instrument quotation currency",
              "Can influence the currency in which gains and losses arise",
            ],
          ]}
        />

        <SubHeading>
          GBP accounts do not eliminate every conversion fee
        </SubHeading>

        <Paragraph>
          A broker may maintain an account balance
          in pounds while offering instruments
          priced in US dollars, euros or other
          currencies.
        </Paragraph>

        <Paragraph>
          Depending on the firm's pricing policies,
          profits, losses, financing adjustments
          or commissions may still require conversion.
          Account currency and instrument currency
          should therefore be examined separately.
        </Paragraph>

        <SubHeading>
          Illustrating currency conversion charges
        </SubHeading>

        <Table
          title="Hypothetical currency conversion costs"
          headers={[
            "Amount converted",
            "Illustrative markup",
            "Illustrative cost",
          ]}
          rows={[
            ["£100", "0.5%", "£0.50"],
            ["£500", "0.5%", "£2.50"],
            ["£1,000", "0.5%", "£5.00"],
            ["£5,000", "0.5%", "£25.00"],
          ]}
        />

        <Paragraph>
          These figures illustrate a hypothetical
          percentage-based conversion charge.
          Actual costs depend on provider terms,
          exchange rates and transaction structures.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          UK BANKING AND PAYMENTS
      ===================================================== */}

      <ArticleSection
        id="funding-withdrawals"
        eyebrow="UK banking and payments"
        title="Forex deposits and withdrawals in the United Kingdom"
      >
        <Paragraph>
          UK traders have access to an established
          domestic banking infrastructure that
          includes traditional bank transfers,
          mobile banking, card payments and
          Open Banking services.
        </Paragraph>

        <Paragraph>
          Forex broker funding and withdrawal
          arrangements depend on the financial
          institution, brokerage entity, supported
          payment provider and account currency.
        </Paragraph>

        <Table
          title="Payment channels relevant to UK broker accounts"
          headers={[
            "Payment channel",
            "Characteristics",
          ]}
          rows={[
            [
              "UK bank transfer",
              "Domestic money transfers through supported banking arrangements",
            ],
            [
              "Faster Payments",
              "UK infrastructure for eligible domestic payments",
            ],
            [
              "Open Banking",
              "Authorised account-based payment initiation where supported",
            ],
            [
              "Debit card",
              "Subject to the provider's accepted card and payment policies",
            ],
            [
              "International bank transfer",
              "May involve additional documentation, currency conversion and fees",
            ],
            [
              "Supported electronic wallets",
              "Availability varies by financial institution and broker",
            ],
          ]}
        />

        <SubHeading>
          British banks and financial institutions
        </SubHeading>

        <Paragraph>
          UK residents may use financial
          institutions such as Barclays, HSBC,
          Lloyds Bank, NatWest and other regulated
          banking or payment providers.
        </Paragraph>

        <Paragraph>
          Mentioning these institutions does not
          establish a direct partnership with any
          forex broker or guarantee that a
          particular payment will be accepted.
        </Paragraph>

        <SubHeading>
          Withdrawal policies and identity checks
        </SubHeading>

        <Paragraph>
          Financial institutions may require
          identity verification, proof of residence,
          source-of-funds information and confirmation
          of the ownership of payment accounts.
        </Paragraph>

        <Paragraph>
          Withdrawal processing can also depend
          on payment method, compliance reviews,
          settlement arrangements and whether
          funds are committed to open positions.
        </Paragraph>

        <Note title="Payment security">
          A bank transfer request from an
          unfamiliar individual or an unverified
          brokerage representative should not be
          treated as equivalent to an official
          financial institution's payment process.
        </Note>
      </ArticleSection>

      {/* =====================================================
          UK FOREX TRADING COSTS
      ===================================================== */}

      <ArticleSection
        id="trading-costs"
        eyebrow="Spreads and commissions"
        title="Comparing forex broker trading costs in the UK"
      >
        <Paragraph>
          A forex broker advertising the lowest
          headline spread is not necessarily
          the provider with the lowest complete
          trading cost.
        </Paragraph>

        <Paragraph>
          A meaningful comparison takes account
          of spread, commission, currency
          conversion, financing charges and
          potential execution differences.
        </Paragraph>

        <Table
          title="Common forex account pricing structures"
          headers={[
            "Pricing structure",
            "What the customer pays",
          ]}
          rows={[
            [
              "Standard spread pricing",
              "Trading costs generally incorporated into the spread",
            ],
            [
              "Raw Spread pricing",
              "Narrower quoted spreads plus a separate commission",
            ],
            [
              "Spread betting",
              "Spread and applicable financing or other charges",
            ],
            [
              "Unleveraged CFD products",
              "Product-specific spreads and applicable fees",
            ],
            [
              "Overnight financing",
              "Charges or credits associated with covered open positions",
            ],
          ]}
        />

        <SubHeading>
          Why GBP/USD and EUR/GBP spreads matter
        </SubHeading>

        <Paragraph>
          A broker comparison based exclusively
          on EUR/USD may overlook pricing
          differences on currency pairs with
          direct relevance to the British economy.
        </Paragraph>

        <Table
          title="Key currency pairs for UK spread comparisons"
          headers={[
            "Currency pair",
            "Comparison consideration",
          ]}
          rows={[
            [
              "EUR/USD",
              "Benchmark for major currency market pricing",
            ],
            [
              "GBP/USD",
              "Sterling exposure against the US dollar",
            ],
            [
              "EUR/GBP",
              "Pricing of the euro against sterling",
            ],
            [
              "GBP/JPY",
              "Sterling exposure against the Japanese yen",
            ],
            [
              "GBP/CHF",
              "Sterling exposure against the Swiss franc",
            ],
          ]}
        />

        <SubHeading>
          Standard versus commission-based pricing
        </SubHeading>

        <Paragraph>
          Consider a hypothetical forex transaction
          with a pip value of £10. Assume standard
          pricing has a spread of 1.2 pips, while
          raw pricing has a spread of 0.3 pips
          and a £5 round-trip commission.
        </Paragraph>

        <Table
          title="Illustrative round-trip forex costs"
          headers={[
            "Cost component",
            "Standard",
            "Raw Spread",
          ]}
          rows={[
            ["Spread", "1.2 pips", "0.3 pips"],
            ["Spread cost", "£12", "£3"],
            ["Round-trip commission", "£0", "£5"],
            ["Illustrated total", "£12", "£8"],
          ]}
        />

        <Paragraph>
          This is a hypothetical cost illustration,
          not a measured comparison of the providers
          in our UK broker ranking. Actual pricing
          varies by account, market and transaction.
        </Paragraph>

        <SubHeading>
          Non-trading charges
        </SubHeading>

        <Paragraph>
          Currency conversion markups, inactivity
          charges, minimum withdrawal requirements
          and account-related administrative fees
          can affect overall costs independently
          of the spread quoted on a currency pair.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <InternalLink href="/en/articles/standard-vs-raw-spread">
            Standard versus Raw Spread account guide
          </InternalLink>{" "}
          explains these pricing differences in
          more detail, while the{" "}
          <InternalLink href="/en/tools/pip-calculator">
            pip calculator
          </InternalLink>{" "}
          illustrates monetary price exposure.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          TRADING PLATFORMS
      ===================================================== */}

      <ArticleSection
        id="trading-platforms"
        eyebrow="Desktop, web and mobile trading"
        title="Best forex trading platforms in the UK"
      >
        <Paragraph>
          The British brokerage market includes firms
          offering specialist forex platforms,
          proprietary multi-asset systems and
          browser-based charting applications.
        </Paragraph>

        <Paragraph>
          Platform comparisons should distinguish
          between software capabilities, actual
          broker execution arrangements and the
          products available under a UK account.
        </Paragraph>

        <Table
          title="Forex trading platform comparison"
          headers={[
            "Platform",
            "Main characteristics",
          ]}
          rows={[
            [
              "MetaTrader 4",
              "Forex charting, indicators and Expert Advisors",
            ],
            [
              "MetaTrader 5",
              "Multi-asset tools, strategy testing and MQL5",
            ],
            [
              "cTrader",
              "Advanced order management and charting",
            ],
            [
              "TradingView",
              "Market analysis, charting and supported broker integrations",
            ],
            [
              "Proprietary web platforms",
              "Broker-specific market access and account functions",
            ],
            [
              "Mobile trading applications",
              "Market monitoring and account management on mobile devices",
            ],
          ]}
        />

        <SubHeading>
          Platforms for financial spread betting
        </SubHeading>

        <Paragraph>
          Spread betting functionality may differ
          from conventional CFD functionality within
          the same platform. Position sizes can be
          expressed as stakes per point rather than
          lots or units.
        </Paragraph>

        <Paragraph>
          Not every MetaTrader or TradingView
          integration made available by an
          international broker necessarily supports
          the firm's UK spread betting product.
        </Paragraph>

        <SubHeading>
          Automated trading and execution
        </SubHeading>

        <Paragraph>
          MetaTrader Expert Advisors and other
          automation tools can process instructions
          according to programmed rules. Their
          results remain sensitive to market
          conditions, liquidity, costs, technical
          errors and execution limitations.
        </Paragraph>

        <Note title="Software is not a guarantee of execution">
          Platform speed, chart appearance and
          available indicators do not independently
          establish the quality of a firm's
          actual execution or regulatory permissions.
        </Note>
      </ArticleSection>

      {/* =====================================================
          GBP AND BRITISH FINANCIAL MARKETS
      ===================================================== */}

      <ArticleSection
        id="uk-markets"
        eyebrow="British and international markets"
        title="GBP currency pairs and UK financial markets"
      >
        <Paragraph>
          The United Kingdom is closely connected
          to international currency, equity and
          commodity markets. Sterling-related
          instruments respond to both British
          economic conditions and global financial
          developments.
        </Paragraph>

        <Table
          title="Financial instruments relevant to the UK"
          headers={[
            "Instrument",
            "Main market drivers",
          ]}
          rows={[
            [
              "GBP/USD",
              "Bank of England and Federal Reserve policy",
            ],
            [
              "EUR/GBP",
              "British and eurozone monetary and economic conditions",
            ],
            [
              "GBP/JPY",
              "Sterling sentiment, Japanese policy and global risk appetite",
            ],
            [
              "FTSE 100",
              "Large listed companies, global revenues and sector performance",
            ],
            [
              "FTSE 250",
              "Mid-cap company performance and domestic economic conditions",
            ],
            [
              "Brent crude oil",
              "Global energy supply, demand and production decisions",
            ],
            [
              "XAU/USD",
              "US dollar, real yields and international risk sentiment",
            ],
            [
              "S&P 500",
              "US economic conditions and company earnings",
            ],
          ]}
        />

        <SubHeading>
          Bank of England decisions and sterling
        </SubHeading>

        <Paragraph>
          Monetary policy decisions by the Bank
          of England can influence sterling through
          changes in interest rate expectations,
          inflation forecasts and financial
          market sentiment.
        </Paragraph>

        <Paragraph>
          The currency market frequently responds
          not only to the Bank Rate decision
          itself but also to differences between
          the announcement and expectations
          already reflected in market prices.
        </Paragraph>

        <Table
          title="Economic releases relevant to sterling"
          headers={[
            "Economic event",
            "Potential market relevance",
          ]}
          rows={[
            [
              "Bank of England rate decision",
              "Interest rate expectations",
            ],
            [
              "Consumer Price Index",
              "Inflation and future monetary policy expectations",
            ],
            [
              "Employment statistics",
              "Labour market conditions and wage pressures",
            ],
            [
              "Gross Domestic Product",
              "Economic growth and business activity",
            ],
            [
              "Retail sales",
              "Household spending conditions",
            ],
            [
              "Purchasing Managers' Indices",
              "Business activity and sector sentiment",
            ],
            [
              "UK fiscal announcements",
              "Public borrowing, taxation and economic expectations",
            ],
          ]}
        />

        <SubHeading>
          FTSE 100 is not simply a sterling indicator
        </SubHeading>

        <Paragraph>
          Many FTSE 100 constituents generate
          significant revenue outside the United
          Kingdom. Consequently, exchange rate
          movements can influence the sterling
          value of overseas earnings.
        </Paragraph>

        <Paragraph>
          The FTSE 100 and the pound may not
          move in the same direction following
          a particular economic announcement.
          Sector composition, company earnings
          and global market sentiment also matter.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          LONDON FOREX SESSION
      ===================================================== */}

      <ArticleSection
        id="market-hours"
        eyebrow="London trading hours"
        title="Forex market opening hours in the UK"
      >
        <Paragraph>
          London is one of the major global
          centres for foreign exchange market
          activity. Its trading session overlaps
          with Asian market activity in the
          morning and US market activity in
          the afternoon.
        </Paragraph>

        <Paragraph>
          The United Kingdom uses Greenwich
          Mean Time during the winter and
          British Summer Time during the
          summer months.
        </Paragraph>

        <Table
          title="Major forex sessions in London local time"
          headers={[
            "Forex session",
            "UK winter (GMT)",
            "UK summer (BST)",
          ]}
          rows={[
            [
              "Tokyo",
              "00:00 – 09:00",
              "01:00 – 10:00",
            ],
            [
              "London",
              "08:00 – 17:00",
              "08:00 – 17:00",
            ],
            [
              "New York",
              "13:00 – 22:00",
              "13:00 – 22:00",
            ],
            [
              "London–New York overlap",
              "13:00 – 17:00",
              "13:00 – 17:00",
            ],
          ]}
        />

        <Paragraph>
          The table assumes that the UK and US
          are both on their respective standard
          or daylight saving schedules.
          Transition weeks can produce different
          corresponding local hours.
        </Paragraph>

        <SubHeading>
          London Stock Exchange opening hours
        </SubHeading>

        <Table
          title="Regular equity market hours in London"
          headers={[
            "Market",
            "Opening",
            "Closing",
          ]}
          rows={[
            [
              "London Stock Exchange",
              "08:00",
              "16:30",
            ],
            [
              "US equity markets",
              "14:30",
              "21:00",
            ],
          ]}
        />

        <Paragraph>
          These are conventional regular
          trading hours. Opening and closing
          auctions, public holidays, instrument
          schedules and seasonal clock-change
          differences may affect actual
          availability.
        </Paragraph>

        <SubHeading>
          London–New York liquidity overlap
        </SubHeading>

        <Paragraph>
          The London and New York overlap
          combines trading activity from two
          major international financial centres.
          This can increase liquidity in major
          currency pairs, but important economic
          releases may also increase volatility
          and widen spreads.
        </Paragraph>

        <Paragraph>
          Read our{" "}
          <InternalLink href="/en/articles/london-forex-session">
            London forex trading session guide
          </InternalLink>{" "}
          and{" "}
          <InternalLink href="/en/articles/new-york-forex-session">
            New York forex session guide
          </InternalLink>
          . The{" "}
          <InternalLink href="/en/tools/market-hours">
            global market hours tool
          </InternalLink>{" "}
          provides additional information on
          financial market schedules.
        </Paragraph>

        <Note title="UK and US clock changes">
          British Summer Time and US daylight
          saving time do not begin and end
          on identical dates. During transition
          periods, New York market opening
          times in London can shift by one hour.
        </Note>
      </ArticleSection>

      {/* =====================================================
          BEGINNER EDUCATION
      ===================================================== */}

      <ArticleSection
        id="beginners"
        eyebrow="Understanding forex terminology"
        title="Forex trading for beginners in the UK"
      >
        <Paragraph>
          New traders researching the UK forex
          market will encounter unfamiliar
          terminology relating to contract
          sizes, quoted prices, margin, spread
          betting stakes and account balances.
        </Paragraph>

        <Paragraph>
          Understanding these concepts is
          particularly important when comparing
          leveraged products that can produce
          substantial losses relative to the
          opening margin.
        </Paragraph>

        <Table
          title="Essential forex and spread betting terminology"
          headers={[
            "Term",
            "Meaning",
          ]}
          rows={[
            [
              "Pip",
              "A conventional unit of currency price movement",
            ],
            [
              "Spread",
              "Difference between quoted buying and selling prices",
            ],
            [
              "Lot",
              "A conventional forex contract size",
            ],
            [
              "Stake per point",
              "Monetary exposure to each point of movement in spread betting",
            ],
            [
              "Margin",
              "Funds required to support leveraged exposure",
            ],
            [
              "Leverage",
              "Relationship between exposure and required margin",
            ],
            [
              "Equity",
              "Account balance adjusted for unrealised trading results",
            ],
            [
              "Stop-loss order",
              "An instruction intended to close a position under specified conditions",
            ],
          ]}
        />

        <SubHeading>
          Demo accounts and their limitations
        </SubHeading>

        <Paragraph>
          Demo accounts use virtual funds to
          demonstrate platform functions,
          market quotations and order types.
          They do not necessarily reproduce
          live market execution, emotional
          responses, liquidity or every
          applicable transaction cost.
        </Paragraph>

        <SubHeading>
          Understanding minimum deposits
        </SubHeading>

        <Paragraph>
          A broker's advertised minimum deposit
          is an account access condition. It
          does not establish a suitable trading
          budget, the amount that can be safely
          exposed to risk or the funds needed
          for a particular transaction.
        </Paragraph>

        <Paragraph>
          Educational tools such as the{" "}
          <InternalLink href="/en/tools/lot-size-calculator">
            lot size calculator
          </InternalLink>{" "}
          and{" "}
          <InternalLink href="/en/tools/margin-calculator">
            margin calculator
          </InternalLink>{" "}
          can help explain the mathematical
          relationship between account funds,
          position exposure and margin requirements.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          UK FOREX SCAMS AND CLONE FIRMS
      ===================================================== */}

      <ArticleSection
        id="broker-scams"
        eyebrow="Financial fraud awareness"
        title="How to identify forex broker scams in the UK"
      >
        <Paragraph>
          Fraudulent trading websites can impersonate
          genuine UK financial services firms.
          These so-called clone firms may copy
          a legitimate broker's name, FCA reference
          number, logo and registered office details.
        </Paragraph>

        <Paragraph>
          Some fraudulent operators also use
          messaging applications, unsolicited
          telephone calls or advertisements
          promising unusually consistent
          investment returns.
        </Paragraph>

        <Table
          title="Common warning signs of forex investment fraud"
          headers={[
            "Warning sign",
            "Potential concern",
          ]}
          rows={[
            [
              "Guaranteed monthly profits",
              "Misrepresentation of investment returns",
            ],
            [
              "A copied FCA reference number",
              "Possible impersonation of a genuine regulated firm",
            ],
            [
              "Unrecognised website domain",
              "The website may not belong to the genuine broker",
            ],
            [
              "Pressure to make an immediate deposit",
              "Aggressive or misleading financial solicitation",
            ],
            [
              "Payment to a personal bank account",
              "Unclear recipient identity and fund custody",
            ],
            [
              "Additional payments to release withdrawals",
              "Possible attempt to obtain further funds",
            ],
            [
              "Remote access requests",
              "Risk of unauthorised access to personal or banking information",
            ],
            [
              "Unsolicited recovery services",
              "Possible secondary fraud targeting previous victims",
            ],
          ]}
        />

        <SubHeading>
          What information does the FCA register establish?
        </SubHeading>

        <Paragraph>
          The FCA register identifies regulated
          firms and relevant details about their
          status and permissions. Fraudulent
          websites can reproduce some of these
          details while changing the contact
          number, email address or online domain.
        </Paragraph>

        <Paragraph>
          The presence of a genuine firm's name
          in a fraudulent communication does
          not mean that the communication
          originated from that authorised firm.
        </Paragraph>

        <SubHeading>
          Reporting suspected financial fraud
        </SubHeading>

        <Paragraph>
          Suspected fraudulent transactions
          should be reported promptly to the
          relevant bank or payment provider
          and, where appropriate, the FCA
          and competent UK fraud-reporting
          or law enforcement services.
        </Paragraph>

        <Note title="Regulation does not eliminate every risk">
          Even properly regulated forex and CFD
          services involve significant market
          risk. Regulatory verification addresses
          the identity and permissions of the
          provider, not the likely profitability
          of financial transactions.
        </Note>
      </ArticleSection>

    </CountryLayout>
  );
}