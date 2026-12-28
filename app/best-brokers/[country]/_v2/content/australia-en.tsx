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

/* =========================================================
   AUSTRALIA — ENGLISH COUNTRY PAGE V2
========================================================= */

export const AUSTRALIA_EN_TITLE =
  "Best Forex Brokers in Australia 2027";

export const AUSTRALIA_EN_DESCRIPTION =
  "Compare forex brokers in Australia by ASIC regulation, AUD trading accounts, spreads, commissions, trading platforms, leverage and local funding methods.";

export const AUSTRALIA_EN_UPDATED = "2026-12-27";

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const CONTENTS = [
  {
    id: "top-brokers",
    label: "Best forex brokers in Australia",
  },
  {
    id: "compare-accounts",
    label: "Compare forex trading accounts",
  },
  {
    id: "asic-regulation",
    label: "ASIC regulation and AFSL licences",
  },
  {
    id: "trading-costs",
    label: "Spreads and trading costs in AUD",
  },
  {
    id: "retail-wholesale",
    label: "Retail vs wholesale accounts",
  },
  {
    id: "leverage",
    label: "ASIC leverage limits",
  },
  {
    id: "aud-accounts",
    label: "AUD-denominated trading accounts",
  },
  {
    id: "payments",
    label: "PayID, BPAY and local funding",
  },
  {
    id: "platforms",
    label: "Forex trading platforms",
  },
  {
    id: "execution",
    label: "Scalping and trade execution",
  },
  {
    id: "australian-dollar",
    label: "Trading the Australian dollar",
  },
  {
    id: "financial-markets",
    label: "Forex, gold and global indices",
  },
  {
    id: "market-hours",
    label: "Forex trading hours in Australia",
  },
  {
    id: "account-opening",
    label: "Opening a forex account",
  },
  {
    id: "taxation",
    label: "Australian forex trading taxes",
  },
  {
    id: "client-protection",
    label: "Client protection and complaints",
  },
  {
    id: "methodology",
    label: "How we compare Australian brokers",
  },
  {
    id: "trading-resources",
    label: "Trading tools and educational guides",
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
   INTERNAL LINKS AND TABLE HELPERS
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
    name: "Australian Securities and Investments Commission (ASIC)",
    url: "https://www.asic.gov.au/online-services/search-asic-registers/professional-registers-search",
    description:
      "Official register for checking Australian financial services licensees, licence status and permitted financial activities.",
  },
  {
    name: "ASIC Moneysmart — Contracts for Difference",
    url: "https://moneysmart.gov.au/complex-investment-products/contracts-for-difference-cfds",
    description:
      "Australian Government consumer guidance on CFD risks, retail client protections, leverage and wholesale client classifications.",
  },
];

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQS = [
  {
    question: "What are the best forex brokers in Australia in 2027?",
    answer:
      "Australian forex broker comparisons should consider the legal entity serving the client, its AFSL permissions, account pricing, AUD funding options, available platforms and execution arrangements. The country ranking on this page brings together brokers and account information from our database. A higher editorial rating does not guarantee suitability or trading performance.",
  },
  {
    question: "Is forex trading legal in Australia?",
    answer:
      "Forex and CFD trading can be provided legally in Australia by financial services businesses holding the appropriate authorisation. The relevant Australian financial services licence must cover the activities and products being offered. Currency exchange through a bank is different from leveraged margin forex and CFD trading.",
  },
  {
    question: "How do I check whether a forex broker is ASIC regulated?",
    answer:
      "Search ASIC's professional registers using the broker's legal company name or Australian financial services licence number. Check that the licence is current, that the relevant services are authorised and that the entity matches the company named in your account agreement.",
  },
  {
    question: "What is the maximum forex leverage in Australia?",
    answer:
      "Under the current ASIC retail CFD intervention order, maximum leverage is 30:1 for major currency pairs and 20:1 for minor currency pairs. Lower limits apply to certain other markets. Individual brokers may impose stricter margin requirements.",
  },
  {
    question: "Can Australian traders open an account in AUD?",
    answer:
      "Some forex brokers offer Australian dollar base-currency accounts. An AUD account can reduce the need to convert domestic deposits into US dollars, although currency conversion may still apply to trading profits, commissions or instruments denominated in other currencies.",
  },
  {
    question: "Which forex brokers accept PayID in Australia?",
    answer:
      "PayID is available through some Australian brokerage entities, including Pepperstone according to its published Australian funding information. Availability depends on the provider, payment gateway and account terms. Confirm current deposit and withdrawal options before transferring money.",
  },
  {
    question:
      "What is the difference between a retail and wholesale forex account in Australia?",
    answer:
      "Retail and wholesale clients are legal classifications rather than simply different pricing plans. Wholesale clients must meet relevant legal eligibility requirements and may not receive the same protections that apply to retail CFD clients, including mandatory leverage restrictions and negative balance protection.",
  },
  {
    question: "Are raw spread accounts cheaper for Australian forex traders?",
    answer:
      "Not necessarily. Raw spread accounts typically charge a separate commission, while standard accounts often incorporate trading costs into the spread. Compare the combined spread and round-turn commission for the same currency pair, trade size and account currency. Other costs may also apply.",
  },
  {
    question: "Can Australian forex traders use international brokers?",
    answer:
      "Access to overseas websites does not establish that a provider is authorised to offer financial services to Australian residents. An overseas entity may not provide Australian retail client protections. Verify the applicable entity, licence permissions and legal availability of the service.",
  },
  {
    question: "Do Australian forex brokers offer Islamic accounts?",
    answer:
      "Some international brokerage groups advertise swap-free accounts, but their availability may differ across legal entities. A swap-free account advertised internationally may not be available through the Australian entity. Check instrument restrictions, holding periods and alternative charges.",
  },
  {
    question: "What time does the forex market open in Australia?",
    answer:
      "The global forex trading week usually begins around Monday morning in Australia and ends around Saturday morning. Exact times vary with the broker, international daylight saving changes and the trader's location, particularly between Sydney, Brisbane and Perth.",
  },
  {
    question: "Is forex trading taxable in Australia?",
    answer:
      "Tax treatment depends on the nature of the transactions and the taxpayer's circumstances. The Australian Taxation Office's TR 2005/15 ruling explains when gains from financial CFDs may be assessable income and when losses may be deductible. Individual circumstances should be reviewed with a qualified Australian tax professional.",
  },
  {
    question: "Are Australian forex traders protected from negative balances?",
    answer:
      "The ASIC retail CFD intervention order requires negative balance protection for covered retail CFD accounts. This limits covered CFD losses to the funds in the relevant trading account. It does not prevent the loss of the entire account balance or remove other financial risks.",
  },
  {
    question: "How can I complain about an Australian forex broker?",
    answer:
      "First contact the financial firm's internal complaints department. If the dispute remains unresolved and the firm and complaint are eligible, the Australian Financial Complaints Authority may provide an external dispute resolution process. ASIC also accepts reports of suspected financial misconduct.",
  },
];

/* =========================================================
   COUNTRY PAGE
========================================================= */

export default async function AustraliaEnglishPage() {
  const data = await getCountryV2Data("australia");

  if (!data) {
    notFound();
  }

  const { page, rankings, accounts } = data;

  /*
   * Use existing country rankings and trading accounts.
   * Australian broker selection is managed through Supabase.
   * No broker names, ratings or ranking positions are hardcoded.
   */

  const sponsor = null;

  const contents = CONTENTS.filter(({ id }) => {
    if (id === "top-brokers") {
      return rankings.length > 0;
    }

    if (id === "compare-accounts") {
      return rankings.length > 0 && accounts.length > 0;
    }

    return true;
  });

  const pageUrl =
    "https://brokeralarab.com/en/best-brokers/australia";

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: AUSTRALIA_EN_TITLE,
        description: AUSTRALIA_EN_DESCRIPTION,
        inLanguage: "en-AU",
        dateModified: AUSTRALIA_EN_UPDATED,
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: "https://brokeralarab.com/countries/australia.webp",
        },
        breadcrumb: {
          "@id": `${pageUrl}#breadcrumb`,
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
            name: "Best Forex Brokers",
            item: "https://brokeralarab.com/en/best-brokers",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Australia",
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
        title: AUSTRALIA_EN_TITLE,
        description:
          "Compare forex brokers available to Australian traders, including regulation, AUD account options, raw spreads, commissions, trading platforms and local funding methods. Understand the differences between Australian-regulated retail accounts, wholesale accounts and international brokerage entities before assessing trading conditions.",
        mobileDescription:
          "Compare Australian forex brokers by ASIC regulation, trading costs, AUD accounts, platforms and local payment methods.",
        heroImage: "/countries/australia.webp",
        heroImageAlt:
          "Australian forex broker comparison, trading platforms, Australian dollar markets and ASIC regulation",
        author: "Broker Alarab Editorial Team",
        updatedAt: AUSTRALIA_EN_UPDATED,
      }}
      contents={contents}
      faqs={FAQS}
      sources={SOURCES}
      riskWarning="Forex and CFD trading involves substantial risk. Most retail CFD clients lose money. Leverage can magnify losses, and negative balance protection does not prevent the loss of all funds in a trading account. Broker ratings, account comparisons and general educational information are not personal financial advice. Verify the Australian legal entity, licence permissions, product disclosures and account conditions before making any financial decision."
      overview={
        <>
          <div className="mb-6">
            <Note title="Australian account conditions">
              Broker information may include group-level licences
              and international account conditions. Confirm that the
              selected account is available through the Australian
              entity and that the applicable retail trading conditions
              are correctly identified. Broker Alarab may have
              commercial relationships with some listed providers.
            </Note>
          </div>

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
            "fixed-vs-variable-spread",
            "mt5-vs-ctrader",
            "forex-market-hours",
            "stocks-vs-cfds",
            "how-to-trade-us30",
          ]}
        />
      }
    >
      {/* =====================================================
          ASIC REGULATION
      ===================================================== */}

      <ArticleSection
        id="asic-regulation"
        eyebrow="Australian forex regulation"
        title="How to identify an ASIC-regulated forex broker in Australia"
      >
        <Paragraph>
          Australia has an established financial services framework
          and is home to several internationally recognised forex
          brokerage businesses. Australian residents can access margin
          foreign exchange and other leveraged products through
          appropriately authorised financial services providers.
        </Paragraph>

        <Paragraph>
          However, a broker&apos;s Australian origins or international
          reputation do not establish which company will provide your
          trading account. International brokerage groups frequently
          operate separate legal entities across Australia, Europe,
          Asia and offshore jurisdictions.
        </Paragraph>

        <SubHeading>
          What is the difference between ASIC and AFSL?
        </SubHeading>

        <Paragraph>
          The Australian Securities and Investments Commission,
          commonly known as ASIC, regulates financial services and
          markets within its statutory responsibilities.
          An Australian Financial Services Licence, or AFSL, is a
          licence that authorises specified financial services.
        </Paragraph>

        <Paragraph>
          A financial services licence is not a blanket permission
          to provide every financial product. The licence conditions,
          authorised activities and client categories must match
          the services being offered.
        </Paragraph>

        <Table
          title="Australian forex broker verification"
          headers={["Information", "What it establishes"]}
          rows={[
            [
              "Legal company name",
              "Identifies the entity entering into the customer agreement.",
            ],
            [
              "AFSL number",
              "Allows the licence to be checked against ASIC's official register.",
            ],
            [
              "Authorised activities",
              "Shows the financial services the licensee is permitted to provide.",
            ],
            [
              "Licence status",
              "Identifies whether the licence is current and subject to conditions.",
            ],
            [
              "Client classification",
              "Establishes whether retail or wholesale account conditions apply.",
            ],
            [
              "Product documentation",
              "Explains the characteristics, costs and risks of the financial product.",
            ],
          ]}
        />

        <SubHeading>
          Important Australian broker documents: PDS and TMD
        </SubHeading>

        <Paragraph>
          Australian retail financial products commonly involve
          documentation that may be less familiar to traders using
          international brokerage accounts.
        </Paragraph>

        <ArticleList
          items={[
            "Product Disclosure Statement (PDS): describes the product, material risks, fees and relevant conditions.",
            "Target Market Determination (TMD): describes the class of consumers for whom the product is designed, where required.",
            "Financial Services Guide (FSG): explains relevant financial services, remuneration and complaint arrangements, where applicable.",
            "Client agreement: establishes the contractual relationship and detailed account conditions.",
          ]}
        />

        <Paragraph>
          These documents provide more useful information about an
          actual Australian trading account than a regulatory badge
          displayed on the broker&apos;s homepage.
        </Paragraph>

        <Paragraph>
          Use the official{" "}
          <ExternalLink href="https://www.asic.gov.au/online-services/search-asic-registers/professional-registers-search">
            ASIC professional registers
          </ExternalLink>{" "}
          and our guide to{" "}
          <InternalLink href="/en/articles/how-to-verify-forex-broker-license">
            verifying a forex broker&apos;s licence
          </InternalLink>{" "}
          when examining the relationship between a broker&apos;s
          brand and its operating companies.
        </Paragraph>

        <Note title="Australian brand names and offshore accounts">
          A brokerage group holding an Australian financial services
          licence may also operate international entities. An account
          opened through another entity does not automatically receive
          Australian regulatory protections.
        </Note>
      </ArticleSection>

      {/* =====================================================
          TRADING COSTS
      ===================================================== */}

      <ArticleSection
        id="trading-costs"
        eyebrow="Forex pricing"
        title="Compare Australian forex trading costs: spreads, commissions and AUD pricing"
      >
        <Paragraph>
          Price-sensitive Australian forex traders often compare
          standard accounts against raw spread accounts. The important
          measurement is not simply the lowest advertised spread,
          but the combined cost of opening and closing a position.
        </Paragraph>

        <Paragraph>
          Brokerage accounts advertised with spreads starting from
          zero pips typically charge a separate commission. A standard
          account may have a wider spread but no separate forex
          commission for the relevant instruments.
        </Paragraph>

        <Table
          title="Standard vs raw spread accounts"
          headers={[
            "Pricing feature",
            "Standard account",
            "Raw spread account",
          ]}
          rows={[
            [
              "Spread",
              "Usually includes a pricing markup",
              "Often narrower, depending on market conditions",
            ],
            [
              "Separate forex commission",
              "Often not charged",
              "Typically charged",
            ],
            [
              "Cost calculation",
              "Spread cost plus other applicable fees",
              "Spread plus round-turn commission and other fees",
            ],
            [
              "Price comparison",
              "Actual spread across normal market conditions",
              "Actual spread and total commission together",
            ],
          ]}
        />

        <SubHeading>
          How to calculate total trading costs in Australian dollars
        </SubHeading>

        <Paragraph>
          A commission can be quoted per side or for the full
          round-turn transaction. A per-side charge applies separately
          when opening and closing a position.
        </Paragraph>

        <Paragraph>
          The difference is material when comparing accounts. An
          advertised A$3.50 commission per side represents a total
          commission of A$7.00 for an opening and closing transaction
          of the specified size.
        </Paragraph>

        <Table
          title="Illustrative AUD trading cost comparison"
          headers={[
            "Cost component",
            "Standard example",
            "Raw spread example",
          ]}
          rows={[
            [
              "Illustrative trade size",
              "1 standard lot",
              "1 standard lot",
            ],
            [
              "Spread",
              "1.0 pip",
              "0.2 pips",
            ],
            [
              "Assumed AUD value per pip",
              "A$15",
              "A$15",
            ],
            [
              "Calculated spread cost",
              "A$15",
              "A$3",
            ],
            [
              "Round-turn commission",
              "A$0",
              "A$7",
            ],
            [
              "Combined illustrative cost",
              "A$15",
              "A$10",
            ],
          ]}
          caption="Hypothetical educational example, not actual broker pricing. Pip values depend on the currency pair, contract size, account currency and exchange rate. Financing, slippage and other costs are excluded."
        />

        <Paragraph>
          In this example, the raw spread structure has a lower
          combined transaction cost. Different spreads, commissions
          or market conditions could reverse that result.
        </Paragraph>

        <SubHeading>
          Other charges that may affect Australian trading accounts
        </SubHeading>

        <ArticleList
          items={[
            "Overnight financing charges for positions maintained beyond the relevant daily rollover.",
            "Currency conversion when the instrument and account use different currencies.",
            "Minimum commissions and platform-specific pricing.",
            "Market-related slippage between requested and executed order prices.",
            "Banking, international transfer or account administration fees, where applicable.",
            "Product-specific charges on share CFDs or other financial instruments.",
          ]}
        />

        <Paragraph>
          Our{" "}
          <InternalLink href="/en/compare-accounts">
            trading account comparison
          </InternalLink>{" "}
          provides account-level information rather than relying only
          on a brokerage group&apos;s headline pricing. For additional
          context, read our explanation of{" "}
          <InternalLink href="/en/articles/fixed-vs-variable-spread">
            fixed and variable forex spreads
          </InternalLink>.
        </Paragraph>

        <Note title="Published spreads are not execution guarantees">
          Minimum spreads and published pricing ranges may differ
          from actual spreads during market announcements, daily
          rollover periods and periods of reduced liquidity.
          Account data should not be interpreted as an independent
          live execution test.
        </Note>
      </ArticleSection>

      {/* =====================================================
          RETAIL VS WHOLESALE ACCOUNTS
      ===================================================== */}

      <ArticleSection
        id="retail-wholesale"
        eyebrow="Australian account classifications"
        title="Retail vs wholesale forex trading accounts in Australia"
      >
        <Paragraph>
          Australian forex broker websites may distinguish between
          retail clients and wholesale or professional clients.
          This distinction concerns a client&apos;s legal classification,
          not simply their choice of trading platform, deposit amount
          or account pricing model.
        </Paragraph>

        <Paragraph>
          A trader can hold a commission-based raw spread account
          while remaining a retail client. Likewise, the word
          professional in an account&apos;s commercial name does not
          necessarily establish wholesale status.
        </Paragraph>

        <Table
          title="Australian retail and wholesale account differences"
          headers={[
            "Feature",
            "Retail client",
            "Wholesale client",
          ]}
          rows={[
            [
              "Eligibility",
              "Retail onboarding and relevant product requirements",
              "Must satisfy applicable legal classification criteria",
            ],
            [
              "CFD leverage",
              "Subject to ASIC retail CFD limits",
              "Retail limits may not apply",
            ],
            [
              "Negative balance protection",
              "Required for covered retail CFD accounts",
              "May not be required",
            ],
            [
              "Margin close-out protection",
              "Subject to the retail intervention rules",
              "Depends on applicable requirements and contract terms",
            ],
            [
              "Product disclosure",
              "Retail disclosure requirements apply",
              "Different disclosure requirements may apply",
            ],
            [
              "Dispute resolution",
              "Applicable retail complaint protections and eligibility",
              "Eligibility may differ",
            ],
          ]}
        />

        <SubHeading>
          Does a wholesale account offer the same protections?
        </SubHeading>

        <Paragraph>
          No. ASIC&apos;s consumer guidance specifically highlights
          the protections that can be lost when an individual
          becomes classified as a wholesale client.
        </Paragraph>

        <Paragraph>
          The possibility of higher leverage is only one characteristic
          of wholesale arrangements. The client must also understand
          potential differences in disclosure, dispute resolution and
          liability for losses.
        </Paragraph>

        <Note title="Account names can be misleading" tone="amber">
          Raw, Razor, ECN, Pro and VIP are commercial account labels.
          They do not by themselves determine whether an Australian
          customer is legally classified as retail or wholesale.
        </Note>
      </ArticleSection>

      {/* =====================================================
          ASIC LEVERAGE LIMITS
      ===================================================== */}

      <ArticleSection
        id="leverage"
        title="What are the ASIC forex and CFD leverage limits in Australia?"
      >
        <Paragraph>
          ASIC introduced product intervention restrictions for retail
          CFDs in March 2021. These rules limit leverage and establish
          additional protections for covered retail CFD accounts.
        </Paragraph>

        <Table
          title="Australian maximum retail CFD leverage"
          headers={[
            "Financial instrument",
            "Maximum leverage",
            "Equivalent initial margin",
          ]}
          rows={[
            [
              "Major currency pairs",
              "30:1",
              "3.33%",
            ],
            [
              "Minor currency pairs",
              "20:1",
              "5%",
            ],
            [
              "Gold",
              "20:1",
              "5%",
            ],
            [
              "Major stock indices",
              "20:1",
              "5%",
            ],
            [
              "Other commodities",
              "10:1",
              "10%",
            ],
            [
              "Minor stock indices",
              "10:1",
              "10%",
            ],
            [
              "Share CFDs and other covered assets",
              "5:1",
              "20%",
            ],
            [
              "Cryptocurrency CFDs",
              "2:1",
              "50%",
            ],
          ]}
          caption="Current ASIC retail CFD intervention limits as reviewed in December 2026. Brokers may impose stricter requirements."
        />

        <SubHeading>
          What does 30:1 leverage mean in Australian dollars?
        </SubHeading>

        <Paragraph>
          For a hypothetical position with an Australian dollar
          equivalent value of A$30,000, a 30:1 maximum leverage ratio
          corresponds to an initial margin requirement of approximately
          A$1,000.
        </Paragraph>

        <Paragraph>
          The position&apos;s financial exposure is still A$30,000.
          A one per cent adverse price movement would therefore
          correspond to an approximate A$300 loss before trading
          charges or currency effects.
        </Paragraph>

        <Paragraph>
          This illustrates the distinction between required margin
          and total market exposure. The amount of margin needed
          to establish a position does not define the amount that
          can be lost before the position is closed.
        </Paragraph>

        <SubHeading>
          Australian retail CFD protections
        </SubHeading>

        <ArticleList
          items={[
            "Maximum leverage restrictions by asset category.",
            "Standardised margin close-out arrangements.",
            "Negative balance protection for covered retail CFD accounts.",
            "Restrictions on certain trading inducements.",
          ]}
        />

        <Note title="ASIC regulatory update for 2027">
          The existing CFD intervention order is scheduled to remain
          in force until 23 May 2027. ASIC has proposed extending it,
          subject to the relevant approval process, until 1 April 2031.
          The proposed extension should not be treated as a final
          regulatory decision.
        </Note>

        <Paragraph>
          The latest proposal is described in{" "}
          <ExternalLink href="https://www.asic.gov.au/regulatory-resources/find-a-document/consultations/cs-64-protecting-retail-investors-proposed-extension-and-amendments-to-the-cfd-product-intervention-order">
            ASIC Consultation Paper CS 64
          </ExternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          AUD TRADING ACCOUNTS
      ===================================================== */}

      <ArticleSection
        id="aud-accounts"
        eyebrow="Australian dollar accounts"
        title="Forex brokers with AUD trading accounts: why the account currency matters"
      >
        <Paragraph>
          Australian residents typically receive employment income
          and hold domestic bank balances in Australian dollars.
          Opening a trading account denominated in another currency
          introduces an additional exchange-rate consideration,
          even before a forex position is established.
        </Paragraph>

        <Paragraph>
          A broker accepting AUD deposits does not necessarily offer
          an AUD-denominated trading account. Deposit currency and
          account base currency are separate characteristics.
        </Paragraph>

        <Table
          title="AUD vs USD trading accounts"
          headers={[
            "Account consideration",
            "AUD base currency",
            "USD base currency",
          ]}
          rows={[
            [
              "Domestic AUD deposit",
              "May avoid initial AUD-to-USD conversion",
              "Usually requires conversion into USD",
            ],
            [
              "Account balance",
              "Displayed in Australian dollars",
              "Displayed in US dollars",
            ],
            [
              "Trading results",
              "Foreign-currency results may be translated into AUD",
              "Non-USD results may require translation",
            ],
            [
              "Withdrawal to AUD bank account",
              "May avoid final currency conversion",
              "Typically requires USD-to-AUD conversion",
            ],
            [
              "Currency exposure",
              "Depends on positions and cash arrangements",
              "Includes exchange-rate exposure on USD balances measured in AUD",
            ],
          ]}
        />

        <SubHeading>
          Currency conversion can affect account performance
        </SubHeading>

        <Paragraph>
          Consider an educational example involving an Australian
          dollar deposit of A$1,000.
          If the hypothetical AUD/USD exchange rate is 0.65,
          the amount converts to US$650 before fees.
        </Paragraph>

        <Paragraph>
          If that same US$650 is converted back at a hypothetical
          AUD/USD rate of 0.70, it returns approximately A$928.57
          before fees.
        </Paragraph>

        <Paragraph>
          No trading profit or loss occurred within the USD account
          in this example. The change in Australian dollar value
          arose entirely from the difference in exchange rates.
        </Paragraph>

        <Note title="Funding currency is not always account currency">
          Before assessing foreign currency costs, establish the
          deposit currency, account base currency, commission
          currency and currency used when withdrawing funds.
          An AUD account does not eliminate all conversion expenses.
        </Note>
      </ArticleSection>

      {/* =====================================================
          PAYMENT METHODS
      ===================================================== */}

      <ArticleSection
        id="payments"
        eyebrow="Australian payment methods"
        title="Forex deposits and withdrawals in Australia: PayID, BPAY and bank transfers"
      >
        <Paragraph>
          The Australian banking system offers domestic electronic
          payment methods that are less commonly available in
          international forex markets.
        </Paragraph>

        <Paragraph>
          Depending on the Australian brokerage entity, account
          holders may have access to local bank transfers, PayID,
          BPAY, cards and other approved payment channels.
        </Paragraph>

        <Table
          title="Australian forex broker funding options"
          headers={[
            "Payment method",
            "Important considerations",
          ]}
          rows={[
            [
              "PayID",
              "Local support, correct beneficiary details and withdrawal availability.",
            ],
            [
              "BPAY",
              "Broker biller details, customer reference and processing policy.",
            ],
            [
              "Domestic bank transfer",
              "Australian beneficiary account, identification requirements and transfer timing.",
            ],
            [
              "Visa and Mastercard",
              "Card issuer policies, currency charges and refund arrangements.",
            ],
            [
              "Digital wallets",
              "Availability through the Australian entity and same-name account rules.",
            ],
            [
              "International bank transfer",
              "Currency conversion, intermediary banking fees and processing times.",
            ],
          ]}
        />

        <SubHeading>
          Can Australian forex accounts be funded through PayID?
        </SubHeading>

        <Paragraph>
          PayID allows payments using registered identifiers rather
          than requiring the payer to enter traditional account
          details for every supported transaction.
        </Paragraph>

        <Paragraph>
          Some Australian forex brokerage entities offer PayID
          payments. For example, Pepperstone lists PayID among
          its published Australian funding methods.
          This does not establish availability through every entity
          operated by the group or through other forex providers.
        </Paragraph>

        <SubHeading>
          Using Australian bank accounts
        </SubHeading>

        <Paragraph>
          Residents may hold accounts with institutions such as
          Commonwealth Bank, ANZ, Westpac, NAB or Australian
          digital banking providers.
        </Paragraph>

        <Paragraph>
          The availability of a particular payment method depends
          on the issuing bank, the financial institution receiving
          funds and the broker&apos;s current payment arrangements.
          Do not assume that every Australian bank supports every
          brokerage payment transaction.
        </Paragraph>

        <SubHeading>
          Deposits and withdrawals are not always symmetrical
        </SubHeading>

        <Paragraph>
          A payment method available for deposits may have different
          limits or processing arrangements when withdrawing money.
          Financial institutions may also apply identification,
          account ownership and source-of-funds checks.
        </Paragraph>

        <ArticleList
          items={[
            "Check whether payments are accepted in AUD.",
            "Identify the authorised beneficiary before sending money.",
            "Review the provider's published withdrawal policy.",
            "Confirm whether funds must return to their original payment source.",
            "Check broker charges and potential third-party banking fees separately.",
            "Retain confirmation records for deposits and withdrawals.",
          ]}
        />

        <Note title="Payment safety" tone="amber">
          A request to send investment funds to an unrelated personal
          account or an unexplained third-party beneficiary is a
          warning sign. Verify payment instructions directly through
          the authorised financial institution.
        </Note>
      </ArticleSection>

      {/* =====================================================
          TRADING PLATFORMS
      ===================================================== */}

      <ArticleSection
        id="platforms"
        eyebrow="Trading technology"
        title="Best forex trading platforms for Australian traders: MT4, MT5, cTrader and TradingView"
      >
        <Paragraph>
          Australian forex brokers compete across both third-party
          trading platforms and proprietary web and mobile
          applications.
        </Paragraph>

        <Paragraph>
          Platform availability deserves particular attention when
          comparing raw spread accounts, algorithmic trading
          facilities and multi-asset CFD products.
        </Paragraph>

        <Table
          title="Forex trading platform comparison"
          headers={[
            "Platform",
            "Important features to compare",
          ]}
          rows={[
            [
              "MetaTrader 4",
              "Forex charting, Expert Advisors, order management and established automation tools.",
            ],
            [
              "MetaTrader 5",
              "Expanded timeframes, multi-asset functionality, strategy testing and automated trading.",
            ],
            [
              "cTrader",
              "Trade management, market depth where available, charting and algorithmic trading tools.",
            ],
            [
              "TradingView",
              "Chart analysis, alerts and supported broker integrations.",
            ],
            [
              "Proprietary platforms",
              "Web and mobile functionality, reporting, instrument coverage and account management.",
            ],
          ]}
        />

        <SubHeading>
          TradingView integration vs TradingView charting
        </SubHeading>

        <Paragraph>
          A broker displaying TradingView-powered charts may not
          necessarily support direct order execution through the
          TradingView platform.
        </Paragraph>

        <Paragraph>
          The distinction matters for traders who manage chart
          analysis, alerts and order execution through a single
          application. Confirm whether the specific Australian account
          supports native integration or only embedded charts.
        </Paragraph>

        <SubHeading>
          Automated trading and platform compatibility
        </SubHeading>

        <Paragraph>
          Traders using Expert Advisors or automated strategies may
          need to consider the platform&apos;s programming environment,
          supported order types, contract specifications and broker
          restrictions.
        </Paragraph>

        <Paragraph>
          A strategy operating on one international account may
          behave differently on an Australian account due to
          differences in leverage, margin requirements, execution
          conditions and maximum exposure.
        </Paragraph>

        <Paragraph>
          Read our detailed{" "}
          <InternalLink href="/en/articles/mt5-vs-ctrader">
            MetaTrader 5 vs cTrader comparison
          </InternalLink>{" "}
          for an explanation of charting, automation, market depth
          and order management features.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          EXECUTION AND SCALPING
      ===================================================== */}

      <ArticleSection
        id="execution"
        title="Australian forex brokers for scalping, automated trading and execution"
      >
        <Paragraph>
          Active forex traders frequently examine execution
          arrangements alongside published spreads and commission
          structures.
        </Paragraph>

        <Paragraph>
          For a short-duration trading strategy, small differences
          in transaction costs and execution prices can affect the
          overall result.
          However, a broker&apos;s advertised execution model does not
          guarantee that an order will be filled at its requested
          price.
        </Paragraph>

        <Table
          title="Execution characteristics worth examining"
          headers={[
            "Execution factor",
            "Why it matters",
          ]}
          rows={[
            [
              "Average and variable spreads",
              "Provide context beyond the minimum advertised spread.",
            ],
            [
              "Slippage",
              "Reflects differences between expected and actual execution prices.",
            ],
            [
              "Order rejection",
              "May affect strategies requiring frequent order submission.",
            ],
            [
              "Server connectivity",
              "Network latency may differ by location and infrastructure.",
            ],
            [
              "Contract specifications",
              "Determine trade sizes, margin and product characteristics.",
            ],
            [
              "Automation restrictions",
              "Identify whether particular strategies or tools are permitted.",
            ],
          ]}
        />

        <SubHeading>
          VPS infrastructure and Australian trading accounts
        </SubHeading>

        <Paragraph>
          Automated trading systems may operate through a virtual
          private server rather than a home computer.
          Server location, network connectivity and reliability affect
          the environment in which the trading software operates.
        </Paragraph>

        <Paragraph>
          A VPS can reduce interruptions caused by local internet
          connectivity or computer shutdowns, but cannot eliminate
          order slippage, broker-side problems or market risk.
        </Paragraph>

        <Note title="Execution claims require supporting evidence">
          A broker's advertised raw spread, ECN label or server
          location does not independently establish superior execution.
          This guide does not claim to have measured live order
          execution speeds for every listed broker.
        </Note>
      </ArticleSection>

      {/* =====================================================
          THE AUSTRALIAN DOLLAR
      ===================================================== */}

      <ArticleSection
        id="australian-dollar"
        eyebrow="Australian currency markets"
        title="Trading AUD/USD, AUD/JPY and other Australian dollar currency pairs"
      >
        <Paragraph>
          The Australian dollar is internationally traded and is
          particularly interesting because of Australia&apos;s economic
          relationship with global commodity markets and the
          Asia-Pacific region.
        </Paragraph>

        <Paragraph>
          Australian dollar pairs offer different exposures depending
          on the currency used on the opposite side of the exchange
          rate.
        </Paragraph>

        <Table
          title="Australian dollar forex pairs"
          headers={[
            "Currency pair",
            "Important market influences",
          ]}
          rows={[
            [
              "AUD/USD",
              "RBA and Federal Reserve policy, US dollar conditions and Australian economic data.",
            ],
            [
              "AUD/JPY",
              "Australian and Japanese interest rates, regional markets and global risk sentiment.",
            ],
            [
              "AUD/NZD",
              "Relative Australian and New Zealand economic conditions and monetary policy.",
            ],
            [
              "EUR/AUD",
              "European and Australian interest rates and economic developments.",
            ],
            [
              "GBP/AUD",
              "UK and Australian economic conditions and relative monetary policy.",
            ],
          ]}
        />

        <SubHeading>
          What moves the Australian dollar?
        </SubHeading>

        <Paragraph>
          The Reserve Bank of Australia identifies international
          interest-rate differences, capital flows, export prices
          and the terms of trade as important drivers of the
          Australian dollar.
        </Paragraph>

        <Paragraph>
          Australia&apos;s commodity exports mean that changes in
          global demand and commodity prices can influence its
          economic outlook and exchange rate.
        </Paragraph>

        <ArticleList
          items={[
            "Reserve Bank of Australia interest rate decisions and monetary policy statements.",
            "Australian inflation, employment and economic growth releases.",
            "US Federal Reserve policy and US dollar movements.",
            "Chinese economic activity and demand for Australian exports.",
            "Iron ore, energy and other important commodity markets.",
            "Global investor risk appetite and international capital flows.",
          ]}
        />

        <Paragraph>
          These relationships are not mechanical trading signals.
          A rise in iron ore prices or a change in interest-rate
          expectations does not guarantee a particular AUD/USD
          movement.
        </Paragraph>

        <Paragraph>
          The{" "}
          <ExternalLink href="https://www.rba.gov.au/education/resources/explainers/drivers-of-the-aud-exchange-rate.html">
            Reserve Bank of Australia&apos;s exchange rate explainer
          </ExternalLink>{" "}
          provides additional context on the economic forces
          affecting the currency.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          FINANCIAL MARKETS
      ===================================================== */}

      <ArticleSection
        id="financial-markets"
        title="What markets can Australian forex and CFD traders access?"
      >
        <Paragraph>
          Forex brokerage accounts may offer exposure beyond
          traditional currency pairs, including precious metals,
          Australian and international stock indices, commodities
          and share CFDs.
        </Paragraph>

        <Paragraph>
          The available instruments depend on the Australian legal
          entity, product permissions and account configuration.
          Instrument naming conventions can differ between brokers.
        </Paragraph>

        <Table
          headers={[
            "Market",
            "Examples",
            "Important consideration",
          ]}
          rows={[
            [
              "Forex",
              "AUD/USD, EUR/USD, AUD/JPY",
              "Currency exposure and transaction costs",
            ],
            [
              "Precious metals",
              "XAU/USD, XAG/USD",
              "Contract size, leverage and price volatility",
            ],
            [
              "Australian stock indices",
              "ASX 200-linked products, often labelled AUS200",
              "Local trading sessions and index contract specifications",
            ],
            [
              "US stock indices",
              "US30, US500, US100",
              "Overnight Australian trading hours and US economic announcements",
            ],
            [
              "Commodities",
              "Oil and other available price-linked contracts",
              "Financing, rollover and contract terms",
            ],
            [
              "Share CFDs",
              "Australian or international listed shares",
              "Product-specific margin and financing costs",
            ],
          ]}
        />

        <SubHeading>
          Trading Australia 200 CFDs vs investing in ASX shares
        </SubHeading>

        <Paragraph>
          An Australia 200 CFD typically provides price exposure
          to an Australian equity index. It does not give the
          account holder ownership of the companies included in
          that index.
        </Paragraph>

        <Paragraph>
          Buying shares or exchange-traded funds through a securities
          broker involves different ownership rights, settlement
          arrangements and financial risks.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <InternalLink href="/en/articles/stocks-vs-cfds">
            stocks vs CFDs guide
          </InternalLink>{" "}
          explains those differences in greater detail.
        </Paragraph>

        <SubHeading>
          Gold trading through an Australian forex broker
        </SubHeading>

        <Paragraph>
          Gold CFDs commonly use a US dollar quotation, meaning
          an Australian dollar account may involve both changes
          in the gold price and currency translation when reporting
          trading results.
        </Paragraph>

        <Paragraph>
          Read our{" "}
          <InternalLink href="/en/articles/gold-trading-vs-physical-gold">
            gold trading vs physical gold guide
          </InternalLink>{" "}
          for a comparison of derivative exposure and direct
          ownership.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          MARKET HOURS
      ===================================================== */}

      <ArticleSection
        id="market-hours"
        eyebrow="Australian time zones"
        title="Forex trading hours in Australia: Sydney, Melbourne, Brisbane and Perth"
      >
        <Paragraph>
          Australia presents a different trading-hours challenge
          from European and Middle Eastern markets.
          Much of the regular New York trading session occurs
          at night or during the early morning for Australian
          traders.
        </Paragraph>

        <Paragraph>
          The country also uses multiple time zones, and not
          every state observes daylight saving time.
          Consequently, a single fixed Australian forex session
          table may become inaccurate during the year.
        </Paragraph>

        <Table
          title="Time zones across major Australian cities"
          headers={[
            "City",
            "Standard time",
            "Daylight saving time",
          ]}
          rows={[
            [
              "Sydney",
              "AEST — UTC+10",
              "AEDT — UTC+11",
            ],
            [
              "Melbourne",
              "AEST — UTC+10",
              "AEDT — UTC+11",
            ],
            [
              "Canberra",
              "AEST — UTC+10",
              "AEDT — UTC+11",
            ],
            [
              "Brisbane",
              "AEST — UTC+10",
              "No seasonal clock change",
            ],
            [
              "Adelaide",
              "ACST — UTC+9:30",
              "ACDT — UTC+10:30",
            ],
            [
              "Perth",
              "AWST — UTC+8",
              "No seasonal clock change",
            ],
          ]}
        />

        <SubHeading>
          When do London and New York open in Sydney?
        </SubHeading>

        <Paragraph>
          Sydney and Melbourne change their clocks at different
          times of the year from London and New York.
          The following ranges illustrate how selected international
          market opening times can appear in Sydney during the year.
        </Paragraph>

        <Table
          title="International market sessions in Sydney time"
          headers={[
            "Market or session",
            "Typical Sydney opening range",
          ]}
          rows={[
            [
              "Tokyo forex activity",
              "Approximately 10:00–11:00 am",
            ],
            [
              "London forex session",
              "Approximately 5:00–7:00 pm",
            ],
            [
              "New York forex session",
              "Approximately 10:00 pm–12:00 midnight",
            ],
            [
              "US stock market regular session",
              "Approximately 11:30 pm–1:30 am",
            ],
          ]}
          caption="Illustrative session ranges using conventional forex session definitions and regular equity market hours. Actual broker hours, daylight saving transition weeks, holidays and maintenance breaks may differ."
        />

        <SubHeading>
          When does the forex market close in Australia?
        </SubHeading>

        <Paragraph>
          Because the global trading week typically ends on
          Friday evening in New York, the equivalent closing
          time in Australia is usually Saturday morning.
        </Paragraph>

        <Paragraph>
          Broker-specific instrument hours may differ, particularly
          around the weekend, public holidays and daily financing
          rollover periods.
        </Paragraph>

        <Paragraph>
          Use our{" "}
          <InternalLink href="/en/tools/market-hours">
            global market hours tool
          </InternalLink>{" "}
          to view scheduled sessions according to the relevant
          local time zone, and read our{" "}
          <InternalLink href="/en/articles/forex-market-hours">
            forex market hours guide
          </InternalLink>{" "}
          for further context.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          ACCOUNT OPENING
      ===================================================== */}

      <ArticleSection
        id="account-opening"
        title="What is required to open an Australian forex trading account?"
      >
        <Paragraph>
          Australian financial services providers may request
          identification, residential address information and
          additional documents when assessing an account application.
        </Paragraph>

        <Paragraph>
          Retail CFD providers may also assess whether the product
          falls within the appropriate target market and whether
          the applicant meets their onboarding conditions.
        </Paragraph>

        <Table
          headers={[
            "Application information",
            "Typical purpose",
          ]}
          rows={[
            [
              "Passport or driver's licence",
              "Identity verification",
            ],
            [
              "Residential address information",
              "Residence and identity checks",
            ],
            [
              "Financial and trading experience",
              "Assessment under relevant onboarding requirements",
            ],
            [
              "Tax residency information",
              "Applicable reporting and compliance obligations",
            ],
            [
              "Bank account information",
              "Payment ownership and withdrawal verification",
            ],
            [
              "Additional supporting documents",
              "Source-of-funds, eligibility or compliance checks where required",
            ],
          ]}
        />

        <SubHeading>
          Minimum deposit requirements in Australia
        </SubHeading>

        <Paragraph>
          A broker may advertise no mandatory account minimum
          while imposing a minimum amount for a particular
          payment method or account category.
        </Paragraph>

        <Paragraph>
          The country comparison above displays published broker
          information from our database. Confirm whether an amount
          is denominated in Australian dollars or US dollars and
          whether it applies to the Australian account.
        </Paragraph>

        <Note title="Minimum deposit and trading capital are different">
          A small minimum deposit does not establish that a
          leveraged trading account is suitable for an individual.
          Deposit thresholds, margin requirements and the ability
          to absorb financial losses are separate considerations.
        </Note>
      </ArticleSection>

      {/* =====================================================
          TAXATION
      ===================================================== */}

      <ArticleSection
        id="taxation"
        eyebrow="Australian taxation"
        title="How is forex and CFD trading taxed in Australia?"
      >
        <Paragraph>
          Australian forex and CFD taxation cannot be reduced
          to a single universal tax rate.
          The treatment of gains and losses depends on the
          financial instrument, applicable legislation and the
          taxpayer&apos;s circumstances.
        </Paragraph>

        <Paragraph>
          The Australian Taxation Office provides guidance
          concerning financial contracts for difference in
          Taxation Ruling TR 2005/15.
        </Paragraph>

        <Paragraph>
          Under that guidance, gains from financial CFDs may
          constitute assessable income when transactions form
          part of a business or a commercial profit-making
          activity. Relevant losses may be deductible when the
          applicable legal requirements are satisfied.
        </Paragraph>

        <SubHeading>
          CFD trading is not automatically treated as capital gains
        </SubHeading>

        <Paragraph>
          Do not assume that profits from short-term forex or
          CFD transactions automatically receive the same treatment
          as gains from purchasing and holding ordinary shares.
        </Paragraph>

        <Paragraph>
          The legal characteristics of the instrument and the
          circumstances of the transaction matter when deciding
          which tax provisions apply.
        </Paragraph>

        <SubHeading>
          Trading records for Australian tax purposes
        </SubHeading>

        <ArticleList
          items={[
            "Annual and monthly brokerage account statements.",
            "Realised trading gains and losses.",
            "Commissions and applicable financing charges.",
            "Details of currency conversions and exchange rates.",
            "Deposit and withdrawal records.",
            "Records relevant to the nature of the trading activity.",
          ]}
        />

        <Paragraph>
          The standard Australian individual income year generally
          runs from 1 July to 30 June.
          Account holders should retain sufficient information
          to determine which transactions and amounts fall within
          the relevant reporting period.
        </Paragraph>

        <Paragraph>
          Further information is available in{" "}
          <ExternalLink href="https://www.ato.gov.au/law/view/document?DocID=TXR%2FTR200515%2FNAT%2FATO%2F00001&PiT=99991231235958">
            ATO Taxation Ruling TR 2005/15
          </ExternalLink>
          .
        </Paragraph>

        <Note title="Individual taxation">
          This section provides general educational information.
          Consult a qualified Australian tax professional to
          determine the treatment of your specific financial
          instruments, trading activity and tax residency.
        </Note>
      </ArticleSection>

      {/* =====================================================
          CLIENT PROTECTION AND COMPLAINTS
      ===================================================== */}

      <ArticleSection
        id="client-protection"
        title="Client money protection, broker complaints and forex scams in Australia"
      >
        <Paragraph>
          Australian-regulated financial services providers operate
          under requirements concerning financial resources,
          risk management, client money and compliance.
        </Paragraph>

        <Paragraph>
          These requirements are important but do not guarantee
          the return of every deposit or eliminate the possibility
          of a financial institution failing to meet its obligations.
        </Paragraph>

        <SubHeading>
          Is a forex trading account protected like a bank account?
        </SubHeading>

        <Paragraph>
          Do not assume that funds held with a CFD issuer
          receive the same government guarantee as eligible
          deposits held directly with an Australian authorised
          deposit-taking institution.
        </Paragraph>

        <Paragraph>
          Segregation of client money, financial services licensing
          and bank deposit protection are different concepts.
        </Paragraph>

        <SubHeading>
          Australian Financial Complaints Authority — AFCA
        </SubHeading>

        <Paragraph>
          AFCA provides an external financial dispute resolution
          service for eligible complaints involving relevant
          financial firms.
        </Paragraph>

        <Paragraph>
          A complaint about an Australian forex provider will
          ordinarily begin with the provider&apos;s internal complaint
          procedure. If the dispute remains unresolved, AFCA may
          consider it where the firm and complaint fall within
          its jurisdiction.
        </Paragraph>

        <Table
          title="Australian financial complaint channels"
          headers={[
            "Organisation or process",
            "Relevant function",
          ]}
          rows={[
            [
              "Broker's internal dispute resolution",
              "Initial assessment of a complaint involving account terms, charges or services.",
            ],
            [
              "AFCA",
              "External dispute resolution for eligible complaints.",
            ],
            [
              "ASIC",
              "Financial services regulation and reports of suspected misconduct.",
            ],
            [
              "Bank or payment provider",
              "Investigation of relevant payment or transfer disputes.",
            ],
          ]}
        />

        <Paragraph>
          AFCA provides a{" "}
          <ExternalLink href="https://my.afca.org.au/ff-search/">
            financial firm membership search
          </ExternalLink>{" "}
          for checking whether a particular business is listed.
          Membership does not establish that every complaint will
          be accepted or decided in the customer's favour.
        </Paragraph>

        <SubHeading>
          Common warning signs of investment and forex scams
        </SubHeading>

        <ArticleList
          items={[
            "Guaranteed returns or promises of risk-free leveraged trading.",
            "Websites imitating the legal name or domain of a licensed Australian firm.",
            "Claims of Australian regulation without identifiable licence details.",
            "Unexpected requests for payments to private or unrelated accounts.",
            "Pressure to install remote-access software.",
            "Demanding additional unexplained fees to release a withdrawal.",
          ]}
        />

        <Note title="Check the actual legal entity" tone="amber">
          A fraudulent website may copy a legitimate Australian
          firm's licence number. Verify the company name, domain
          and contact details independently rather than relying
          on information supplied exclusively by an account manager.
        </Note>
      </ArticleSection>

      {/* =====================================================
          METHODOLOGY
      ===================================================== */}

      <ArticleSection
        id="methodology"
        eyebrow="Broker Alarab research"
        title="How we compare forex brokers for Australian traders"
      >
        <Paragraph>
          Australian forex broker comparisons require more
          than a review of international trading conditions.
          Local pricing, account currency, client classification
          and the legal entity all affect the relevance of a
          brokerage account to Australian residents.
        </Paragraph>

        <Table
          title="Australian broker comparison criteria"
          headers={[
            "Evaluation area",
            "Relevant Australian considerations",
          ]}
          rows={[
            [
              "Financial services regulation",
              "Contracting legal entity, licence scope and applicable protections.",
            ],
            [
              "Local availability",
              "Account eligibility and product availability for Australian residents.",
            ],
            [
              "Forex trading costs",
              "Spreads, commissions, overnight charges and currency conversion.",
            ],
            [
              "Account conditions",
              "Retail classification, account currencies and trading restrictions.",
            ],
            [
              "Funding options",
              "AUD deposits, local payment methods and withdrawal arrangements.",
            ],
            [
              "Platforms and technology",
              "Trading software, charting, order management and automation.",
            ],
            [
              "Financial markets",
              "Available currency pairs, commodities, global indices and other instruments.",
            ],
            [
              "Client support",
              "Relevant support availability and complaint-handling processes.",
            ],
          ]}
        />

        <Paragraph>
          Information in the broker comparison and account
          comparison sections is drawn from our structured broker
          database.
          Account pricing and eligibility can change, and an
          international brokerage group's published terms may
          differ from those applicable to its Australian entity.
        </Paragraph>

        <Paragraph>
          Additional information about individual providers is
          available through our{" "}
          <InternalLink href="/en/brokers">
            forex broker reviews
          </InternalLink>
          ,{" "}
          <InternalLink href="/en/compare">
            broker comparison tool
          </InternalLink>{" "}
          and{" "}
          <InternalLink href="/en/licenses">
            financial regulation directory
          </InternalLink>
          .
        </Paragraph>

        <Note title="Commercial relationships and editorial ratings">
          Broker Alarab may receive remuneration through certain
          commercial relationships. These relationships do not
          constitute regulatory authorisation, guarantee trading
          results or remove the need to verify the applicable
          Australian account conditions.
        </Note>
      </ArticleSection>

      {/* =====================================================
          TRADING RESOURCES
      ===================================================== */}

      <ArticleSection
        id="trading-resources"
        title="Forex trading tools and educational resources for Australian traders"
      >
        <Paragraph>
          Understanding contract size, margin and financial
          exposure is particularly relevant under Australia's
          retail leverage framework.
          Our educational calculators provide illustrative
          calculations using the inputs supplied by the user.
        </Paragraph>

        <div className="hidden sm:block">
          <ArticleList
            items={[
              <InternalLink
                key="margin"
                href="/en/tools/margin-calculator"
              >
                Margin calculator
              </InternalLink>,

              <InternalLink
                key="leverage"
                href="/en/tools/leverage-calculator"
              >
                Leverage calculator
              </InternalLink>,

              <InternalLink
                key="lot-size"
                href="/en/tools/lot-size-calculator"
              >
                Lot size calculator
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
                Profit calculator
              </InternalLink>,

              <InternalLink
                key="market-hours"
                href="/en/tools/market-hours"
              >
                Global market hours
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
                title: "Leverage calculator",
                href: "/en/tools/leverage-calculator",
                icon: "scale",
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
            ]}
          />
        </div>

        <Paragraph>
          These tools do not predict market movements or guarantee
          that calculated results will match live execution outcomes.
          Calculations may also require translation into Australian
          dollars depending on the instrument and account currency.
        </Paragraph>

        <Paragraph>
          Traders learning about financial markets can explore our{" "}
          <InternalLink href="/en/learn-trading">
            trading education section
          </InternalLink>{" "}
          for additional explanations of technical analysis,
          market orders, risk management and account mechanics.
        </Paragraph>
      </ArticleSection>
    </CountryLayout>
  );
}