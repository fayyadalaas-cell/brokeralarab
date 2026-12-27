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
   SEO
========================================================= */

export const LEBANON_EN_TITLE =
  "Best Forex Brokers in Lebanon 2027";

export const LEBANON_EN_DESCRIPTION =
  "Compare the best forex brokers in Lebanon for 2027. Explore trading accounts, regulations, USD deposits, withdrawal options, spreads, platforms and Islamic accounts.";

export const LEBANON_EN_UPDATED = "2026-12-26";

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const CONTENTS = [
  {
    id: "top-brokers",
    label: "Best Forex Brokers in Lebanon",
  },
  {
    id: "compare-accounts",
    label: "Compare Forex Trading Accounts",
  },
  {
    id: "choose-broker",
    label: "Choosing a Forex Broker in Lebanon",
  },
  {
    id: "usd-trading-accounts",
    label: "USD Trading Accounts and Fresh Dollars",
  },
  {
    id: "deposits-withdrawals",
    label: "Deposits and Withdrawals in Lebanon",
  },
  {
    id: "minimum-deposit",
    label: "Minimum Deposit Requirements",
  },
  {
    id: "regulation",
    label: "Forex Regulation in Lebanon",
  },
  {
    id: "local-vs-international",
    label: "Local vs International Forex Brokers",
  },
  {
    id: "trading-costs",
    label: "Spreads, Commissions and Trading Costs",
  },
  {
    id: "trading-platforms",
    label: "Best Forex Trading Platforms",
  },
  {
    id: "financial-markets",
    label: "Markets Available to Lebanese Traders",
  },
  {
    id: "islamic-accounts",
    label: "Islamic Forex Trading Accounts",
  },
  {
    id: "open-account",
    label: "How to Open a Forex Account in Lebanon",
  },
  {
    id: "trading-hours",
    label: "Forex Trading Hours in Lebanon",
  },
  {
    id: "investor-protection",
    label: "Investor Protection and Broker Safety",
  },
  {
    id: "taxation",
    label: "Forex Trading and Tax Considerations",
  },
  {
    id: "trading-resources",
    label: "Trading Tools and Resources",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
  {
    id: "official-sources",
    label: "Official Sources",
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

function formatAmount(value: number) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 2,
  }).format(value);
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
    name: "Capital Markets Authority of Lebanon (CMA)",
    url: "https://www.cma.gov.lb/approved-institutions-search/",
    description:
      "Official register of authorised institutions and their permitted capital market activities in Lebanon.",
  },
  {
    name: "Banque du Liban (BDL)",
    url: "https://www.bdl.gov.lb/basiccircular_detail.php?id=7254&langid=EN",
    description:
      "Basic Circular 165 and subsequent amendments concerning the electronic settlement of fresh funds.",
  },
];

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQS = [
  {
    question: "What are the best forex brokers in Lebanon in 2027?",
    answer:
      "The best forex broker depends on your trading experience, preferred platform, account size and funding requirements. The comparison above presents brokers selected for the Lebanese market. Before opening an account, confirm that the relevant legal entity accepts residents of Lebanon and supports a practical USD deposit and withdrawal method.",
  },
  {
    question: "Can residents of Lebanon open international forex accounts?",
    answer:
      "Some international forex brokers accept applications from residents of Lebanon. Eligibility depends on the broker's onboarding policies, legal entity, compliance checks and payment arrangements. Lebanese nationality alone does not determine whether an application will be approved.",
  },
  {
    question: "Is forex trading regulated in Lebanon?",
    answer:
      "Lebanese capital market activities and financial intermediation are subject to local regulatory requirements. The Capital Markets Authority maintains a register of approved institutions and permitted activities. A foreign forex licence should not be treated as proof of authorisation to provide regulated services in Lebanon.",
  },
  {
    question: "Can I open a forex trading account in US dollars from Lebanon?",
    answer:
      "Many international forex brokers offer USD-denominated trading accounts. Lebanese traders should confirm that the USD account can be funded and that withdrawals can be received through an available payment channel. A USD trading balance does not automatically mean that funds will be received as unrestricted fresh dollars in a Lebanese bank account.",
  },
  {
    question: "Can I fund a forex account using fresh dollars in Lebanon?",
    answer:
      "A fresh USD bank account or eligible international payment card may provide a funding option when accepted by the broker and payment provider. The availability of outgoing transfers, card payments and incoming withdrawals must be confirmed separately.",
  },
  {
    question: "Can I deposit into a forex broker using OMT or Whish Money?",
    answer:
      "Acceptance depends on the broker and payment provider. A locally issued card or wallet may be usable through an eligible card payment, but this does not mean that the broker directly supports OMT, Whish Money or wallet-to-broker transfers. Confirm both deposit and withdrawal compatibility.",
  },
  {
    question: "Can I fund a forex account in Lebanese pounds?",
    answer:
      "Most international forex brokers use major account currencies such as USD or EUR rather than LBP. If an eligible payment method allows funding from a Lebanese pound balance, currency conversion charges and exchange rates may apply.",
  },
  {
    question: "Can I withdraw forex profits to a Lebanese bank account?",
    answer:
      "It may be possible when the broker supports international bank withdrawals and the receiving bank accepts the transaction. Correspondent bank fees, documentation requirements and the classification of incoming USD funds should be confirmed before depositing.",
  },
  {
    question: "What is the minimum deposit for forex trading in Lebanon?",
    answer:
      "Minimum deposits vary between brokers, trading accounts and payment methods. The comparison on this page shows available broker-level minimum deposit information. The actual amount required to open a particular account may differ.",
  },
  {
    question: "Which forex trading platform is best for Lebanese traders?",
    answer:
      "MT4 remains suitable for many forex-focused traders, while MT5 provides additional analytical features and broader multi-asset functionality. cTrader may appeal to traders who prefer its order management and charting tools. Availability depends on the broker and account selected.",
  },
  {
    question: "Are Islamic forex trading accounts available in Lebanon?",
    answer:
      "Some forex brokers offer swap-free or Islamic account arrangements to eligible Lebanese residents. Traders should review holding-period restrictions, administrative charges and instrument-specific conditions rather than relying only on the swap-free label.",
  },
  {
    question: "Can I trade gold through a forex broker in Lebanon?",
    answer:
      "Many multi-asset forex brokers offer gold CFDs, generally represented by XAU/USD. A gold CFD provides exposure to price movements without ownership of physical gold. Contract size, margin and trading costs differ between brokers.",
  },
  {
    question: "Do international forex licences protect Lebanese traders?",
    answer:
      "Protection depends on the legal entity holding the account, its regulator and the applicable client agreement. A broker group's European, British or Australian licence may not apply to an account registered under another subsidiary.",
  },
  {
    question: "Can Lebanese citizens living abroad use the same forex brokers?",
    answer:
      "Broker eligibility is generally assessed using the applicant's actual country of residence, identification documents and regulatory restrictions. Lebanese citizens residing abroad should compare the rules and account options applicable to their current residence.",
  },
  {
    question: "What time does the forex market open in Lebanon?",
    answer:
      "The global forex trading week generally begins around midnight between Sunday and Monday in Beirut. Opening times may temporarily shift to 11 PM on Sunday during differences between US and Lebanese daylight-saving schedules. Individual broker hours may vary.",
  },
  {
    question: "Are forex trading profits tax-free in Lebanon?",
    answer:
      "There is no universal tax conclusion that applies to every Lebanese forex trader. Tax treatment depends on residency, income classification, trading activity and applicable reporting obligations. Individual circumstances should be reviewed with a qualified Lebanese tax professional.",
  },
];

/* =========================================================
   COUNTRY PAGE
========================================================= */

export default async function LebanonEnglishPage() {
  const data = await getCountryV2Data("lebanon");

  if (!data) {
    notFound();
  }

  const { page, rankings, accounts } = data;

  const sponsor = await getSponsoredPartner(
    page.slug,
    rankings
  );

  const pageUrl =
    "https://brokeralarab.com/en/best-brokers/lebanon";

  /* =========================================================
     DYNAMIC MINIMUM DEPOSITS
  ========================================================= */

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
      "Varies by account and funding method",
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

    if (id === "minimum-deposit") {
      return deposits.length > 0;
    }

    return true;
  });

  /* =========================================================
     STRUCTURED DATA
  ========================================================= */

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: LEBANON_EN_TITLE,
        description: LEBANON_EN_DESCRIPTION,
        inLanguage: "en-LB",
        dateModified: LEBANON_EN_UPDATED,
        spatialCoverage: {
          "@type": "Country",
          name: "Lebanon",
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: "https://brokeralarab.com/countries/lebanon.webp",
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
            name: "Best Brokers",
            item: "https://brokeralarab.com/en/best-brokers",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Lebanon",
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
        title: LEBANON_EN_TITLE,
        description:
          "Compare forex and CFD brokers available to traders in Lebanon. Explore trading conditions, regulatory licences, USD account options, minimum deposits, trading platforms and Islamic accounts. Our Lebanon-specific broker guide also examines fresh-dollar funding, local payment considerations and international withdrawals to help you make a more informed broker comparison.",
        mobileDescription:
          "Compare forex brokers in Lebanon by regulation, spreads, USD deposits, trading accounts and platforms.",
        heroImage: "/countries/lebanon.webp",
        heroImageAlt:
          "Beirut Lebanon forex trading and international broker comparison",
        heroImageCaption:
          "Forex trading and international financial markets for traders in Lebanon",
        author: "Broker Alarab Editorial Team",
        updatedAt: LEBANON_EN_UPDATED,
      }}
      contents={contents}
      faqs={FAQS}
      sources={SOURCES}
      riskWarning="Forex and CFD trading involves substantial financial risk. Leverage can magnify both profits and losses, and you may lose all of your invested capital. Broker availability, regulatory protection, payment methods and trading conditions can differ according to your residence and the legal entity providing the service. Broker Alarab provides independent information and comparisons, not personalised investment advice. Trade only with money you can afford to lose."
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
            "standard-vs-raw-spread",
            "how-to-verify-forex-broker-license",
            "mt5-vs-ctrader",
            "gold-trading-vs-physical-gold",
          ]}
        />
      }
    >
      {/* =====================================================
          CHOOSING A BROKER
      ====================================================== */}

      <ArticleSection
        id="choose-broker"
        eyebrow="Forex Broker Selection"
        title="How to Choose the Best Forex Broker in Lebanon"
      >
        <Paragraph>
          Choosing a forex broker from Lebanon involves more
          than comparing spreads, leverage or the minimum
          deposit advertised on a broker's website. Lebanese
          traders also need to consider whether their
          application will be accepted, how their account can
          be funded in US dollars and how withdrawals will reach
          them after trading.
        </Paragraph>

        <Paragraph>
          A broker offering competitive trading conditions may
          still be unsuitable if its available payment methods
          create expensive currency conversions, complicated
          withdrawals or restrictions on transactions involving
          Lebanese financial institutions.
        </Paragraph>

        <Paragraph>
          The brokers compared on this page provide a starting
          point for evaluating forex trading opportunities from
          Lebanon. Use the country rankings, individual broker
          reviews and account comparison tables together rather
          than selecting a company based on one feature alone.
        </Paragraph>

        <SubHeading>
          What Lebanese Forex Traders Should Compare First
        </SubHeading>

        <Table
          headers={[
            "Selection Criteria",
            "Why It Matters in Lebanon",
          ]}
          rows={[
            [
              "Country eligibility",
              "Confirms whether the broker accepts your actual country of residence.",
            ],
            [
              "Account entity",
              "Determines which regulator, legal agreement and investor protections apply.",
            ],
            [
              "USD funding",
              "Helps assess whether accessible dollar funds can be transferred to the trading account.",
            ],
            [
              "Withdrawal arrangements",
              "Determines how capital and trading proceeds can be received in Lebanon.",
            ],
            [
              "Trading costs",
              "Spreads, commissions and financing charges affect net trading results.",
            ],
            [
              "Platform availability",
              "Your preferred trading software must be supported by the selected account.",
            ],
            [
              "Customer support",
              "Accessible support is important for verification and international payment enquiries.",
            ],
          ]}
        />

        <SubHeading>
          Which Type of Forex Broker Is Suitable for You?
        </SubHeading>

        <Paragraph>
          Different trading styles require different account
          features. A beginner learning position sizing does not
          necessarily need the same account as an experienced
          trader running automated strategies or trading gold
          during major US economic announcements.
        </Paragraph>

        <Table
          headers={[
            "Trader Profile",
            "Features to Prioritise",
          ]}
          rows={[
            [
              "First-time forex trader",
              "Demo account, transparent pricing, small position sizes and educational resources.",
            ],
            [
              "Active day trader",
              "Competitive total transaction costs, execution quality and stable trading platforms.",
            ],
            [
              "Gold trader",
              "XAU/USD contract size, margin requirements and spread behaviour.",
            ],
            [
              "Automated trader",
              "Expert Advisor compatibility, platform stability and execution conditions.",
            ],
            [
              "Multi-day trader",
              "Overnight financing, swap-free conditions and weekend exposure.",
            ],
          ]}
        />

        <Paragraph>
          Before making a final decision, explore our{" "}
          <InternalLink href="/en/brokers">
            independent forex broker reviews
          </InternalLink>{" "}
          and use the{" "}
          <InternalLink href="/en/compare">
            broker comparison tool
          </InternalLink>{" "}
          to examine competing companies side by side.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          USD ACCOUNTS AND FRESH DOLLARS
      ====================================================== */}

      <ArticleSection
        id="usd-trading-accounts"
        eyebrow="Trading Account Currencies"
        title="USD Forex Trading Accounts and Fresh Dollars in Lebanon"
      >
        <Paragraph>
          For traders based in Lebanon, a USD-denominated forex
          account may simplify the calculation of trading
          costs, balances and profit or loss when funding is
          already available in US dollars.
        </Paragraph>

        <Paragraph>
          However, the Lebanese banking environment introduces
          an important distinction that does not normally appear
          in standard international forex broker comparisons:
          the difference between accessible fresh dollars,
          physical US dollar cash, older bank deposits and the
          electronic USD balance held with a forex broker.
        </Paragraph>

        <SubHeading>
          Understanding the Different Types of USD Funds
        </SubHeading>

        <Table
          headers={[
            "Type of Funds",
            "Practical Meaning for Forex Trading",
          ]}
          rows={[
            [
              "Fresh USD bank balance",
              "May support international transactions depending on the bank's services and applicable rules.",
            ],
            [
              "Physical USD cash",
              "Requires an eligible, documented funding channel before being transferred to a broker.",
            ],
            [
              "Legacy USD bank deposits",
              "May be subject to access and transfer restrictions; should not be assumed to be freely transferable.",
            ],
            [
              "USD payment card balance",
              "May support broker deposits if the issuer, broker and payment processor permit the transaction.",
            ],
            [
              "USD forex account balance",
              "Represents funds recorded with the broker under its client agreement, not a Lebanese bank deposit.",
            ],
          ]}
        />

        <Paragraph>
          Banque du Liban's Basic Circular 165 addresses the
          electronic settlement of fresh funds. Its framework
          is relevant when assessing how accessible dollar
          balances differ from restricted historical deposits.
          It does not, however, establish automatic eligibility
          for international forex broker payments.
        </Paragraph>

        <SubHeading>
          Is a USD Account Better Than an EUR Account?
        </SubHeading>

        <Paragraph>
          USD may be a convenient account currency for Lebanese
          residents whose available trading capital is already
          held in dollars. Funding an EUR account with USD can
          introduce a conversion at the time of deposit and
          potentially another conversion when withdrawing funds.
        </Paragraph>

        <Paragraph>
          An EUR account can still be appropriate for someone
          receiving income or holding accessible savings in
          euros. The relevant comparison is the complete cost
          of moving money into and out of the account.
        </Paragraph>

        <Note title="A USD Trading Balance Is Not a Fresh USD Bank Account">
          Request confirmation from both the forex broker and
          your receiving financial institution about how an
          international USD withdrawal would be processed. The
          account currency displayed on a trading platform does
          not determine the banking classification of the funds
          after withdrawal.
        </Note>
      </ArticleSection>

      {/* =====================================================
          PAYMENT METHODS
      ====================================================== */}

      <ArticleSection
        id="deposits-withdrawals"
        eyebrow="Funding and Payments"
        title="How to Deposit and Withdraw Money from Forex Brokers in Lebanon"
      >
        <Paragraph>
          Payment compatibility can be a deciding factor when
          comparing international forex brokers in Lebanon. A
          deposit method that works for another Middle Eastern
          country may not be available under the same conditions
          to a Lebanese resident.
        </Paragraph>

        <Paragraph>
          The most relevant questions are whether the broker
          accepts the proposed payment method, whether the
          Lebanese provider authorises the transaction and
          whether the same arrangement supports withdrawals.
        </Paragraph>

        <SubHeading>
          Forex Funding Methods for Lebanese Residents
        </SubHeading>

        <Table
          headers={[
            "Payment Method",
            "What to Check",
            "Potential Costs or Limitations",
          ]}
          rows={[
            [
              "Fresh USD bank transfer",
              "Bank approval, broker beneficiary details and receiving arrangements.",
              "Outgoing transfer fees and intermediary bank charges.",
            ],
            [
              "International debit card",
              "Issuer approval for international financial services transactions.",
              "Foreign transaction charges and card refund restrictions.",
            ],
            [
              "Prepaid USD card",
              "Whether prepaid cards are accepted by the broker and its payment processor.",
              "Card limits and possible withdrawal restrictions.",
            ],
            [
              "Electronic wallet",
              "Broker support and eligibility for Lebanese customers.",
              "Wallet funding, transfer and withdrawal fees.",
            ],
            [
              "International SWIFT transfer",
              "Correct beneficiary information and the receiving bank's requirements.",
              "Correspondent bank fees and additional compliance checks.",
            ],
          ]}
        />

        <SubHeading>
          Can You Use OMT or Whish Money for Forex Trading?
        </SubHeading>

        <Paragraph>
          OMT and Whish Money are familiar payment services for
          many residents of Lebanon. Their card or wallet
          products may be relevant to international online
          transactions, subject to their individual terms.
        </Paragraph>

        <Paragraph>
          OMT, for example, provides a Visa card with separate
          USD and LBP balances. Its international payment
          functionality does not establish that every forex
          broker will accept the card.
        </Paragraph>

        <Paragraph>
          The correct approach is to distinguish a broker
          supporting a Visa card payment from a broker directly
          supporting a particular Lebanese electronic wallet.
          These are separate payment arrangements and can have
          different withdrawal conditions.
        </Paragraph>

        <ArticleList
          items={[
            "Confirm whether cards issued in Lebanon are accepted.",
            "Check whether prepaid and virtual cards are eligible.",
            "Use a payment account registered in your own name.",
            "Ask whether withdrawals can be returned to the same payment method.",
            "Review how amounts exceeding the original deposit can be withdrawn.",
            "Confirm transaction limits, processing times and applicable fees.",
          ]}
        />

        <SubHeading>
          Withdrawing Forex Profits to a Lebanese Bank
        </SubHeading>

        <Paragraph>
          International bank withdrawals may require more
          information than a standard domestic transfer.
          Depending on the financial institution, you could be
          asked to provide account statements, proof of the
          original funding transaction or information about
          the source of the withdrawn funds.
        </Paragraph>

        <Paragraph>
          The amount received may also be reduced by intermediary
          or receiving bank charges even when a broker advertises
          withdrawals without its own processing fee.
        </Paragraph>

        <Table
          headers={[
            "Question",
            "Why You Should Ask Before Funding",
          ]}
          rows={[
            [
              "Can I receive USD from this broker?",
              "Establishes basic compatibility with the receiving institution.",
            ],
            [
              "How will incoming dollars be classified?",
              "Helps identify restrictions or conditions on the resulting balance.",
            ],
            [
              "Are intermediary banks involved?",
              "International transfers may incur additional charges.",
            ],
            [
              "What documents may be required?",
              "Avoids delays caused by missing source-of-funds information.",
            ],
            [
              "Can profits use the same withdrawal channel?",
              "Deposit refunds and profit withdrawals may follow different procedures.",
            ],
          ]}
        />

        <SubHeading>
          Example of Total Funding and Withdrawal Costs
        </SubHeading>

        <Paragraph>
          Consider a hypothetical trader transferring $500 to
          a forex broker and later withdrawing the remaining
          $500 without any trading profit or loss.
        </Paragraph>

        <Table
          headers={[
            "Transaction",
            "Illustrative Amount",
          ]}
          rows={[
            ["Starting amount", "$500"],
            ["Outgoing payment charge", "$10"],
            ["Amount reaching the broker", "$490"],
            ["Withdrawal and receiving charges", "$15"],
            ["Final amount received", "$475"],
            ["Total payment-related cost", "$25"],
          ]}
        />

        <Paragraph>
          In this hypothetical example, moving funds into and
          out of the broker costs 5% of the starting amount
          before any trading fees. Actual charges depend on
          the payment services used.
        </Paragraph>

        <Note title="Check Withdrawals Before Making a Large Deposit">
          Once the account is verified, review the withdrawal
          conditions and consider testing an eligible small
          transaction before transferring a larger amount of
          capital. Never send trading funds through personal
          accounts belonging to agents or unverified
          intermediaries.
        </Note>
      </ArticleSection>

      {/* =====================================================
          DYNAMIC MINIMUM DEPOSIT COMPARISON
      ====================================================== */}

      {deposits.length > 0 && (
        <ArticleSection
          id="minimum-deposit"
          eyebrow="Trading Capital"
          title="Minimum Deposits for Forex Brokers in Lebanon"
        >
          <Paragraph>
            The minimum advertised deposit is useful for
            comparing account accessibility, particularly
            when you are evaluating several international
            brokers from Lebanon.
          </Paragraph>

          <Paragraph>
            A broker's general minimum deposit may not apply
            to every trading account, legal entity or payment
            method. Raw spread, professional and other
            specialised accounts may have different
            requirements.
          </Paragraph>

          <Table
            headers={[
              "Forex Broker",
              "Minimum Deposit",
              "Account Conditions",
            ]}
            rows={deposits}
          />

          <SubHeading>
            Understanding USD Deposit Amounts in Lebanese Pounds
          </SubHeading>

          <Paragraph>
            The following examples use an exchange rate of
            89,500 LBP per US dollar, as recorded in Banque
            du Liban's September 2026 exchange-rate series.
            They illustrate the approximate LBP equivalent
            of common USD account amounts rather than
            providing a live currency conversion.
          </Paragraph>

          <Table
            headers={[
              "USD Amount",
              "Illustrative LBP Equivalent",
            ]}
            rows={[
              ["$50", "4,475,000 LBP"],
              ["$100", "8,950,000 LBP"],
              ["$250", "22,375,000 LBP"],
              ["$500", "44,750,000 LBP"],
              ["$1,000", "89,500,000 LBP"],
            ]}
          />

          <Paragraph>
            Actual conversion rates and transaction charges
            may differ. These amounts are not recommended
            starting deposits and do not indicate that a
            broker accepts funding directly in Lebanese pounds.
          </Paragraph>

          <SubHeading>
            Minimum Deposit vs Practical Trading Capital
          </SubHeading>

          <Paragraph>
            An account may be opened with a small deposit,
            but the amount required to manage trading exposure
            depends on contract size, leverage, stop-loss
            distance and the margin requirements of your
            chosen instruments.
          </Paragraph>

          <Paragraph>
            Use our{" "}
            <InternalLink href="/en/tools/margin-calculator">
              forex margin calculator
            </InternalLink>{" "}
            and{" "}
            <InternalLink href="/en/tools/lot-size-calculator">
              position size calculator
            </InternalLink>{" "}
            to understand how trading volume affects the
            funds required for a position.
          </Paragraph>

          <Note title="Low Minimum Deposit Does Not Mean Low Trading Risk">
            Leverage can allow a relatively small account to
            control a significantly larger market position.
            This increases the potential impact of adverse
            price movements on the account.
          </Note>
        </ArticleSection>
      )}

      {/* =====================================================
          FOREX REGULATION
      ====================================================== */}

      <ArticleSection
        id="regulation"
        eyebrow="Forex Regulation"
        title="Is Forex Trading Regulated in Lebanon?"
      >
        <Paragraph>
          Lebanon has a domestic regulatory framework for
          capital markets and financial intermediation.
          The relevant institutions include the Capital
          Markets Authority of Lebanon and Banque du Liban,
          each with responsibilities within its respective
          regulatory framework.
        </Paragraph>

        <Paragraph>
          Capital Markets Law No. 161 of 2011 and Financial
          Intermediation Law No. 234 of 2000 form important
          parts of the legal framework. Whether specific
          activities require local authorisation depends
          on the nature of the services being provided.
        </Paragraph>

        <SubHeading>
          Capital Markets Authority of Lebanon (CMA)
        </SubHeading>

        <Paragraph>
          The CMA maintains a public register of approved
          institutions in Lebanon. The register provides
          information about the activities that an
          institution has been authorised to conduct.
        </Paragraph>

        <Paragraph>
          These activities may include dealing, arranging,
          managing, advising and custody. The appearance of
          an institution in the register should therefore
          be checked alongside its permitted activities,
          rather than interpreted as unrestricted approval
          for every financial product.
        </Paragraph>

        <SubHeading>
          Banque du Liban (BDL)
        </SubHeading>

        <Paragraph>
          Banque du Liban is Lebanon's central bank and
          plays an important role in banking, monetary and
          financial sector regulation. Its rules can also
          be relevant to the payment arrangements used
          by residents funding international trading accounts.
        </Paragraph>

        <Table
          headers={[
            "Authority",
            "Relevant Role",
          ]}
          rows={[
            [
              "Capital Markets Authority",
              "Capital market oversight and authorisation of designated activities.",
            ],
            [
              "Banque du Liban",
              "Central banking, banking regulation and relevant financial settlement arrangements.",
            ],
            [
              "Foreign forex regulators",
              "Supervision of brokers licensed within their respective jurisdictions.",
            ],
          ]}
        />

        <SubHeading>
          Does International Regulation Equal Lebanese Authorisation?
        </SubHeading>

        <Paragraph>
          No. A forex broker regulated by a recognised
          international authority does not automatically
          hold authorisation to provide regulated financial
          services in Lebanon.
        </Paragraph>

        <Paragraph>
          International broker groups may operate through
          several subsidiaries, each with its own licence,
          jurisdiction, client agreement and regulatory
          obligations.
        </Paragraph>

        <Paragraph>
          Lebanese residents should establish which legal
          entity will hold their account before relying on
          a licence displayed on the broker group's website.
        </Paragraph>

        <Paragraph>
          Visit our{" "}
          <InternalLink href="/en/licenses">
            forex regulatory authorities directory
          </InternalLink>{" "}
          to understand the differences between international
          regulatory frameworks.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          LOCAL VS INTERNATIONAL BROKERS
      ====================================================== */}

      <ArticleSection
        id="local-vs-international"
        eyebrow="Broker Operating Models"
        title="Local Forex Brokers vs International Brokers in Lebanon"
      >
        <Paragraph>
          Lebanese traders may encounter financial
          intermediaries established locally, international
          online brokers and international trading brands
          represented by regional offices or business
          partners.
        </Paragraph>

        <Paragraph>
          Understanding the legal structure behind these
          businesses is more useful than assuming that
          the presence or absence of an office in Beirut
          determines the quality or regulatory status of
          a trading account.
        </Paragraph>

        <Table
          headers={[
            "Comparison",
            "Locally Authorised Institution",
            "International Forex Broker",
          ]}
          rows={[
            [
              "Regulation",
              "Lebanese authorisation for the relevant activities.",
              "Regulation depends on the account's contracting entity.",
            ],
            [
              "Client agreement",
              "Confirm the local institution and applicable terms.",
              "Confirm the foreign subsidiary providing the account.",
            ],
            [
              "Trading platforms",
              "Depends on the institution's offering.",
              "May include MT4, MT5, cTrader or proprietary software.",
            ],
            [
              "Payment arrangements",
              "May include local financial channels.",
              "Often relies on international payment services.",
            ],
            [
              "Complaint handling",
              "Local channels may apply within the regulator's jurisdiction.",
              "Depends on the contractual entity and overseas jurisdiction.",
            ],
          ]}
        />

        <SubHeading>
          Does a Beirut Office Mean the Broker Is Locally Licensed?
        </SubHeading>

        <Paragraph>
          Not necessarily. A physical office, local telephone
          number, Arabic-speaking representative or Lebanese
          business partnership may provide customer support
          or marketing services without being the entity
          responsible for the trading account.
        </Paragraph>

        <Paragraph>
          Verify both the legal status of the local business
          and the identity of the company that will receive
          funds, execute trades and maintain the account.
        </Paragraph>

        <Paragraph>
          The ultimate comparison should consider account
          accessibility, trading conditions, applicable
          protections and payment arrangements together.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SPREADS AND TRADING COSTS
      ====================================================== */}

      <ArticleSection
        id="trading-costs"
        eyebrow="Forex Account Comparison"
        title="Forex Spreads, Commissions and Trading Costs in Lebanon"
      >
        <Paragraph>
          Once a broker's account eligibility and funding
          arrangements have been established, the next
          priority is comparing its actual cost of trading.
        </Paragraph>

        <Paragraph>
          Forex brokers may offer standard spread-based
          accounts, commission-based raw spread accounts
          and other pricing structures. The most suitable
          model depends on the instruments traded, position
          sizes and trading frequency.
        </Paragraph>

        <Table
          headers={[
            "Cost Component",
            "What It Represents",
          ]}
          rows={[
            [
              "Spread",
              "Difference between the quoted buying and selling prices.",
            ],
            [
              "Commission",
              "A separate trading charge, often calculated according to volume.",
            ],
            [
              "Swap or financing",
              "Potential cost or credit associated with holding positions overnight.",
            ],
            [
              "Administrative fee",
              "May apply to certain account types or extended holding periods.",
            ],
            [
              "Currency conversion",
              "Cost of converting funds between account and payment currencies.",
            ],
            [
              "Transfer fees",
              "Charges imposed by payment providers, brokers or banks.",
            ],
          ]}
        />

        <SubHeading>
          Standard Accounts vs Raw Spread Accounts
        </SubHeading>

        <Paragraph>
          A standard account commonly incorporates part
          or all of the broker's transaction pricing into
          the spread. A raw spread account may offer
          narrower quoted spreads alongside a separate
          trading commission.
        </Paragraph>

        <Paragraph>
          The relevant measure is the combined transaction
          cost, rather than simply choosing the smallest
          advertised spread.
        </Paragraph>

        <Table
          headers={[
            "Illustrative EUR/USD Trade",
            "Standard Account",
            "Raw Spread Account",
          ]}
          rows={[
            ["Trade volume", "0.10 lot", "0.10 lot"],
            ["Spread", "1.4 pips", "0.3 pips"],
            ["Spread cost", "$1.40", "$0.30"],
            ["Round-trip commission", "$0.00", "$0.70"],
            ["Total transaction cost", "$1.40", "$1.00"],
            [
              "Cost of 10 comparable trades",
              "$14.00",
              "$10.00",
            ],
          ]}
        />

        <Paragraph>
          These hypothetical figures assume a USD account,
          a EUR/USD position of 10,000 units and unchanged
          pricing conditions. They do not represent live
          pricing from any particular broker.
        </Paragraph>

        <Paragraph>
          Explore the full{" "}
          <InternalLink href="/en/articles/standard-vs-raw-spread">
            standard vs raw spread account guide
          </InternalLink>{" "}
          for a detailed explanation of these pricing models.
        </Paragraph>

        <Paragraph>
          You can also use our{" "}
          <InternalLink href="/en/compare-accounts">
            forex trading account comparison
          </InternalLink>{" "}
          to examine individual account conditions rather than
          relying on broker-level marketing claims.
        </Paragraph>

        <SubHeading>
          Why Execution Quality Matters Alongside Spreads
        </SubHeading>

        <Paragraph>
          Effective trading costs can differ from advertised
          spreads when market volatility increases. Slippage,
          changing liquidity and execution conditions can affect
          the price at which an order is filled.
        </Paragraph>

        <ArticleList
          items={[
            "Compare typical spreads rather than minimum advertised spreads alone.",
            "Review round-trip commissions at your intended position size.",
            "Check pricing behaviour during major economic announcements.",
            "Understand whether the account supports your preferred order types.",
            "Consider overnight financing when comparing multi-day trading strategies.",
          ]}
        />
      </ArticleSection>

      {/* =====================================================
          TRADING PLATFORMS
      ====================================================== */}

      <ArticleSection
        id="trading-platforms"
        eyebrow="Trading Technology"
        title="Best Forex Trading Platforms for Traders in Lebanon"
      >
        <Paragraph>
          Forex traders in Lebanon can compare the trading
          platforms offered by the brokers listed above,
          including desktop terminals, mobile applications
          and browser-based trading environments.
        </Paragraph>

        <Paragraph>
          Platform selection should reflect your actual
          trading requirements. An experienced forex trader
          using Expert Advisors may prioritise software
          compatibility, whereas a discretionary trader
          may prefer intuitive charting and order management.
        </Paragraph>

        <Table
          headers={[
            "Platform",
            "Main Strengths",
            "Suitable For",
          ]}
          rows={[
            [
              "MetaTrader 4 (MT4)",
              "Established forex environment, indicators and Expert Advisors.",
              "Forex-focused and automated traders.",
            ],
            [
              "MetaTrader 5 (MT5)",
              "Additional analytical features, order types and multi-asset functionality.",
              "Traders seeking broader instrument coverage.",
            ],
            [
              "cTrader",
              "Advanced charting, order management and automation capabilities.",
              "Active and execution-focused traders.",
            ],
            [
              "TradingView",
              "Chart analysis, alerts and supported broker connections.",
              "Technical analysis and chart-driven trading.",
            ],
            [
              "Broker mobile applications",
              "Account management and trading from smartphones.",
              "Monitoring positions and managing orders while away from a desktop.",
            ],
          ]}
        />

        <Paragraph>
          Some brokers provide several platforms, but
          platform availability can differ according to
          the selected account, country of residence and
          contracting entity.
        </Paragraph>

        <SubHeading>
          Trading During Internet or Power Interruptions
        </SubHeading>

        <Paragraph>
          Traders who experience intermittent connectivity
          should understand how their trading platform and
          broker handle disconnected sessions, pending
          orders and existing positions.
        </Paragraph>

        <Paragraph>
          Closing the trading application does not normally
          close open market positions. Server-side protective
          orders may remain active, while tools operating
          only from a local terminal may require continuous
          connectivity.
        </Paragraph>

        <ArticleList
          items={[
            "Test the broker's mobile and web trading alternatives.",
            "Understand which protective orders remain active when the terminal is offline.",
            "Keep account recovery and customer support information accessible.",
            "Review the requirements for automated strategies before using a VPS.",
            "Avoid installing unofficial trading applications or remote-access software.",
          ]}
        />

        <Paragraph>
          If choosing between MetaTrader and cTrader, read
          our{" "}
          <InternalLink href="/en/articles/mt5-vs-ctrader">
            MT5 vs cTrader platform comparison
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          AVAILABLE MARKETS
      ====================================================== */}

      <ArticleSection
        id="financial-markets"
        eyebrow="Financial Instruments"
        title="What Can Lebanese Traders Trade Through Forex Brokers?"
      >
        <Paragraph>
          International multi-asset forex brokers can provide
          access to several financial markets from one
          trading account, depending on the broker's
          available products and the regulations applicable
          to the contracting entity.
        </Paragraph>

        <Table
          headers={[
            "Market",
            "Examples",
            "Product Considerations",
          ]}
          rows={[
            [
              "Major currency pairs",
              "EUR/USD, GBP/USD, USD/JPY",
              "Spread, execution and position size.",
            ],
            [
              "Cross currency pairs",
              "EUR/GBP, GBP/JPY, EUR/JPY",
              "Different pip values and volatility characteristics.",
            ],
            [
              "Precious metals",
              "Gold and silver CFDs",
              "Contract size, margin and price movement.",
            ],
            [
              "US equity indices",
              "US30, US500, NAS100",
              "Trading sessions, financing and index contract specifications.",
            ],
            [
              "Energy markets",
              "Crude oil and natural gas CFDs",
              "Volatility, rollover arrangements and product pricing.",
            ],
            [
              "Share CFDs",
              "Selected international companies",
              "Price exposure without direct ownership of the underlying shares.",
            ],
          ]}
        />

        <SubHeading>
          Gold Trading in Lebanon Through Forex Brokers
        </SubHeading>

        <Paragraph>
          Lebanese traders evaluating gold should distinguish
          between buying physical gold and trading XAU/USD
          through a forex or CFD broker.
        </Paragraph>

        <Paragraph>
          Physical gold represents ownership of a tangible
          asset. A gold CFD instead provides contractual
          exposure to changes in the price of gold and may
          involve leverage, financing charges and margin
          requirements.
        </Paragraph>

        <Paragraph>
          Gold contract specifications can vary. For example,
          if one standard lot represents 100 troy ounces,
          a 0.10 lot position represents exposure to 10
          ounces. A $1 movement in the gold price would
          produce approximately $10 of profit or loss
          before costs.
        </Paragraph>

        <Paragraph>
          Always verify the contract size directly on your
          selected platform and account.
        </Paragraph>

        <Paragraph>
          Read our{" "}
          <InternalLink href="/en/articles/gold-trading-vs-physical-gold">
            gold trading vs physical gold guide
          </InternalLink>{" "}
          for a detailed comparison of the two approaches.
        </Paragraph>

        <SubHeading>
          Trading US Stock Indices from Lebanon
        </SubHeading>

        <Paragraph>
          Contracts linked to the Dow Jones, Nasdaq 100 and
          S&amp;P 500 allow eligible forex broker clients to
          obtain exposure to international equity index
          price movements.
        </Paragraph>

        <Paragraph>
          These products differ from currency pairs in
          their trading schedules, contract values and
          margin calculations. The relatively convenient
          afternoon opening of the US stock market in
          Beirut can make it easier for local residents
          to monitor the session.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <InternalLink href="/en/articles/how-to-trade-us30">
            US30 trading guide
          </InternalLink>{" "}
          explains the instrument and its principal trading
          characteristics.
        </Paragraph>

        <SubHeading>
          Can You Trade the Lebanese Pound Against the US Dollar?
        </SubHeading>

        <Paragraph>
          USD/LBP is not a standard retail forex instrument
          on most major international trading platforms.
          A broker accepting Lebanese residents does not
          necessarily offer speculative trading in the
          Lebanese pound.
        </Paragraph>

        <Paragraph>
          Lebanese traders seeking international forex
          exposure will generally encounter major and
          cross currency pairs rather than a direct
          USD/LBP trading market.
        </Paragraph>

        <SubHeading>
          International CFDs vs the Beirut Stock Exchange
        </SubHeading>

        <Paragraph>
          The Beirut Stock Exchange serves a different
          investment purpose from international leveraged
          forex and CFD trading. Local share transactions
          should be evaluated through the relevant authorised
          market intermediaries and ownership arrangements.
        </Paragraph>

        <Paragraph>
          Trading a share or index CFD through an
          international broker does not normally provide
          direct ownership of the underlying securities.
        </Paragraph>

        <Paragraph>
          Learn more in our comparison of{" "}
          <InternalLink href="/en/articles/stocks-vs-cfds">
            stocks versus CFDs
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          ISLAMIC ACCOUNTS
      ====================================================== */}

      <ArticleSection
        id="islamic-accounts"
        eyebrow="Swap-Free Trading"
        title="Islamic Forex Accounts for Lebanese Traders"
      >
        <Paragraph>
          Traders in Lebanon looking for swap-free forex
          accounts can compare the Islamic account options
          displayed in the broker ranking and trading
          account tables above.
        </Paragraph>

        <Paragraph>
          A swap-free account generally removes or modifies
          conventional overnight swap charges on eligible
          instruments. It does not necessarily eliminate
          every cost associated with holding a position
          over several trading days.
        </Paragraph>

        <Table
          headers={[
            "Account Feature",
            "What to Verify",
          ]}
          rows={[
            [
              "Eligibility",
              "Whether Lebanese residents qualify for the arrangement.",
            ],
            [
              "Account activation",
              "Whether swap-free status is automatic or requires approval.",
            ],
            [
              "Holding period",
              "Whether the account limits the duration of swap-free positions.",
            ],
            [
              "Administrative charges",
              "Whether additional costs apply after a specified period.",
            ],
            [
              "Eligible instruments",
              "Whether forex, gold, indices and other CFDs receive the same treatment.",
            ],
            [
              "Account pricing",
              "Whether spreads or commissions differ from ordinary accounts.",
            ],
          ]}
        />

        <Paragraph>
          Two forex brokers advertising Islamic accounts
          may apply substantially different conditions.
          A comparison should therefore examine the complete
          account agreement rather than the account label alone.
        </Paragraph>

        <Note title="Swap-Free Does Not Automatically Establish Religious Compliance">
          The absence of conventional swap charges does not
          independently establish that every instrument or
          trading arrangement meets an individual's religious
          requirements. Seek suitable guidance when assessing
          these matters.
        </Note>
      </ArticleSection>

      {/* =====================================================
          ACCOUNT OPENING
      ====================================================== */}

      <ArticleSection
        id="open-account"
        eyebrow="Getting Started"
        title="How to Open a Forex Trading Account in Lebanon"
      >
        <Paragraph>
          Opening an international forex trading account
          from Lebanon usually involves online registration,
          identity verification, selection of a trading
          account and confirmation of an eligible payment
          method.
        </Paragraph>

        <SubHeading>
          Step 1: Select a Broker That Accepts Lebanese Residents
        </SubHeading>

        <Paragraph>
          Compare the companies listed above and review
          their full broker profiles. Country acceptance
          policies can change, so confirm that the current
          registration process supports your actual Lebanese
          residence.
        </Paragraph>

        {rankings.length > 0 && (
          <>
            <Paragraph>
              Explore the broker reviews for the leading
              companies currently included in our Lebanon
              comparison:
            </Paragraph>

            <ArticleList
              items={rankings
                .slice(0, 5)
                .map(({ broker }) => (
                  <InternalLink
                    key={broker.id}
                    href={brokerHref(broker, "en")}
                  >
                    {broker.name} review and trading conditions
                  </InternalLink>
                ))}
            />
          </>
        )}

        <SubHeading>
          Step 2: Identify the Company Holding Your Account
        </SubHeading>

        <Paragraph>
          Review the client agreement and confirm the full
          legal name, jurisdiction and regulatory licence
          of the company you will contract with.
        </Paragraph>

        <Paragraph>
          This information could differ from the international
          licences displayed elsewhere on the broker group's
          website.
        </Paragraph>

        <SubHeading>
          Step 3: Prepare Your Verification Documents
        </SubHeading>

        <Paragraph>
          The broker may request documents to establish your
          identity, residential address and source of funds.
          Requirements differ between companies and legal
          entities.
        </Paragraph>

        <Table
          headers={[
            "Verification Requirement",
            "Possible Documentation",
          ]}
          rows={[
            [
              "Identity",
              "Valid passport or accepted national identity document.",
            ],
            [
              "Residential address",
              "Eligible utility bill, bank statement or another approved document.",
            ],
            [
              "Payment ownership",
              "Evidence showing that the funding method belongs to the account holder.",
            ],
            [
              "Source of funds",
              "Income, employment or financial documentation if requested.",
            ],
            [
              "Trading experience",
              "Suitability and experience questionnaire.",
            ],
          ]}
        />

        <Paragraph>
          Use accurate personal details and provide genuine
          documentation. Do not register using another
          person's address, identity or payment account.
        </Paragraph>

        <SubHeading>
          Step 4: Choose the Trading Account and Currency
        </SubHeading>

        <Paragraph>
          Compare standard and commission-based accounts,
          available platforms, contract sizes and accepted
          account currencies.
        </Paragraph>

        <Paragraph>
          Where funding is available in USD, a USD trading
          account may reduce unnecessary currency conversions.
          Review account-specific conditions before completing
          account selection.
        </Paragraph>

        <SubHeading>
          Step 5: Confirm Your Deposit and Withdrawal Method
        </SubHeading>

        <Paragraph>
          Identify a payment arrangement supported by both
          the broker and the relevant Lebanese financial
          institution. Confirm the total charges, required
          documents and how funds can subsequently be withdrawn.
        </Paragraph>

        <SubHeading>
          Step 6: Test the Trading Platform
        </SubHeading>

        <Paragraph>
          A demo account can help you examine available
          instruments, order types, lot sizes and platform
          features without risking real money.
        </Paragraph>

        <Paragraph>
          Demo pricing and execution do not necessarily
          reproduce all live account conditions.
        </Paragraph>

        <SubHeading>
          Before You Place Your First Live Trade
        </SubHeading>

        <ArticleList
          items={[
            "Understand the contract size of the selected instrument.",
            "Calculate how much margin the position requires.",
            "Identify the potential loss associated with your position size.",
            "Understand stop-loss and take-profit instructions.",
            "Check the trading schedule and relevant financing charges.",
            "Confirm that your intended withdrawal method remains available.",
          ]}
        />

        <Paragraph>
          New traders can explore our{" "}
          <InternalLink href="/en/learn-trading">
            forex trading education centre
          </InternalLink>{" "}
          before deciding whether leveraged trading is suitable
          for them.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          TRADING HOURS
      ====================================================== */}

      <ArticleSection
        id="trading-hours"
        eyebrow="Beirut Local Time"
        title="Forex Trading Hours in Lebanon"
      >
        <Paragraph>
          Lebanon uses Eastern European Time during standard
          time, corresponding to UTC+2, and normally UTC+3
          during daylight-saving time.
        </Paragraph>

        <Paragraph>
          International forex trading is available throughout
          most of the working week, with market activity
          changing as the Sydney, Tokyo, London and New York
          trading sessions open and close.
        </Paragraph>

        <Table
          headers={[
            "Trading Session",
            "Lebanon Winter Time",
            "Lebanon Summer Time",
          ]}
          rows={[
            [
              "Sydney",
              "11:00 PM – 8:00 AM",
              "1:00 AM – 10:00 AM",
            ],
            [
              "Tokyo",
              "2:00 AM – 11:00 AM",
              "3:00 AM – 12:00 PM",
            ],
            [
              "London",
              "10:00 AM – 7:00 PM",
              "10:00 AM – 7:00 PM",
            ],
            [
              "New York",
              "3:00 PM – 12:00 AM",
              "3:00 PM – 12:00 AM",
            ],
            [
              "London–New York overlap",
              "3:00 PM – 7:00 PM",
              "3:00 PM – 7:00 PM",
            ],
          ]}
        />

        <Paragraph>
          The table shows representative forex session
          times during the main coordinated winter and
          summer periods. Temporary differences occur
          because the United States, Europe, Australia
          and Lebanon do not always change their clocks
          on the same dates.
        </Paragraph>

        <SubHeading>
          When Does the US Stock Market Open in Lebanon?
        </SubHeading>

        <Paragraph>
          The regular US stock exchange session generally
          runs from 9:30 AM to 4:00 PM New York time.
          This normally corresponds to 4:30 PM to
          11:00 PM in Beirut when both locations are
          observing their corresponding winter or summer time.
        </Paragraph>

        <Paragraph>
          During periods when the United States observes
          daylight-saving time and Lebanon remains on
          standard time, the regular US session can
          instead run from 3:30 PM to 10:00 PM Beirut time.
        </Paragraph>

        <Table
          headers={[
            "Instrument or Market",
            "Schedule Consideration",
          ]}
          rows={[
            [
              "Forex",
              "Generally trades around the clock during the trading week.",
            ],
            [
              "Gold CFDs",
              "May include a daily trading interruption.",
            ],
            [
              "US share CFDs",
              "Regular or extended trading hours depend on the broker.",
            ],
            [
              "US index CFDs",
              "May trade outside the underlying stock exchange's regular session.",
            ],
            [
              "Oil CFDs",
              "Product-specific opening, closing and maintenance periods.",
            ],
          ]}
        />

        <Note title="Check the Broker's Symbol Trading Hours">
          A platform's server clock may differ from Beirut
          local time. Public holidays, market maintenance and
          daylight-saving transitions can also affect the
          availability of individual instruments.
        </Note>

        <Paragraph>
          Track global forex sessions using our{" "}
          <InternalLink href="/en/tools/market-hours">
            forex market hours tool
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          INVESTOR PROTECTION
      ====================================================== */}

      <ArticleSection
        id="investor-protection"
        eyebrow="Broker Due Diligence"
        title="Investor Protection and Safe Forex Broker Selection in Lebanon"
      >
        <Paragraph>
          Forex broker safety involves more than recognised
          brand names and international regulatory logos.
          The key question is whether the specific entity
          responsible for your trading account offers
          appropriate oversight and clearly documented
          arrangements for client funds.
        </Paragraph>

        <SubHeading>
          Which Regulatory Protections Apply to Your Account?
        </SubHeading>

        <Table
          headers={[
            "Protection Measure",
            "What to Confirm",
          ]}
          rows={[
            [
              "Client money segregation",
              "How the contracting entity handles client funds under applicable rules.",
            ],
            [
              "Negative balance protection",
              "Whether it applies to your account classification and entity.",
            ],
            [
              "Investor compensation",
              "Whether the account is eligible for a recognised compensation arrangement.",
            ],
            [
              "Dispute resolution",
              "The regulator, ombudsman or legal forum responsible for complaints.",
            ],
            [
              "Margin close-out",
              "The broker's rules for reducing or closing positions when margin is insufficient.",
            ],
          ]}
        />

        <Paragraph>
          A broker may advertise regulatory authorisations
          held by multiple subsidiaries. These licences
          should not be combined and treated as though
          they all protect the same trading account.
        </Paragraph>

        <Paragraph>
          Read our guide on{" "}
          <InternalLink href="/en/articles/how-to-verify-forex-broker-license">
            how to verify a forex broker's licence
          </InternalLink>{" "}
          before transferring funds.
        </Paragraph>

        <SubHeading>
          Forex Scam Warning Signs Relevant to Lebanese Traders
        </SubHeading>

        <Paragraph>
          Offers promising guaranteed dollar income,
          recovery of financial losses or unusually high
          fixed monthly returns should be treated with
          particular caution.
        </Paragraph>

        <Paragraph>
          Legitimate forex accounts do not provide guaranteed
          profits, and a regulated trading platform cannot
          eliminate market risk.
        </Paragraph>

        <ArticleList
          items={[
            "Promises of guaranteed monthly USD returns.",
            "Claims that forex trading can reliably replace restricted bank deposits.",
            "Requests to transfer money to a private individual instead of the broker's verified payment channel.",
            "Unsolicited account managers asking for remote access to your computer.",
            "Additional payments demanded to release existing trading balances.",
            "Unverifiable claims of local or international financial regulation.",
            "Pressure to deposit immediately before reviewing the client agreement.",
          ]}
        />

        <SubHeading>
          What to Do if You Have a Broker Dispute
        </SubHeading>

        <Paragraph>
          Preserve trading statements, payment records,
          account agreements and communications related
          to the complaint. Contact the broker through its
          official complaints procedure and identify the
          regulator responsible for the contracting entity.
        </Paragraph>

        <Paragraph>
          For relevant locally authorised institutions,
          the Lebanese Capital Markets Authority may be
          an appropriate point of contact within its
          jurisdiction. Complaints involving an overseas
          entity may instead fall under its foreign
          regulatory framework.
        </Paragraph>

        <Note title="Regulation Cannot Prevent Trading Losses">
          Regulatory oversight may provide important conduct
          and operational safeguards, but it cannot guarantee
          profitable trading or recovery of capital lost
          through ordinary market movements.
        </Note>
      </ArticleSection>

      {/* =====================================================
          TAXATION
      ====================================================== */}

      <ArticleSection
        id="taxation"
        eyebrow="Tax and Record Keeping"
        title="Forex Trading Tax Considerations in Lebanon"
      >
        <Paragraph>
          The tax treatment of international forex and CFD
          trading should be assessed according to the
          trader's tax residence, the nature of the activity
          and applicable Lebanese income reporting rules.
        </Paragraph>

        <Paragraph>
          Foreign investment income, interest, dividends and
          gains from derivative trading should not automatically
          be treated as identical categories of income.
        </Paragraph>

        <Paragraph>
          Holding an account with an overseas forex broker
          or withdrawing funds through a fresh USD account
          does not independently establish an exemption
          from applicable tax or reporting obligations.
        </Paragraph>

        <SubHeading>
          Records Lebanese Forex Traders Should Maintain
        </SubHeading>

        <ArticleList
          items={[
            "Annual and monthly broker account statements.",
            "Records of deposits and withdrawals.",
            "Realised trading profits and losses.",
            "Trading commissions and financing charges.",
            "Bank transfer confirmations and transaction costs.",
            "Relevant currency conversion records.",
          ]}
        />

        <Paragraph>
          Lebanese citizens residing outside Lebanon should
          also consider the tax obligations associated with
          their actual place of residence. Nationality,
          broker location and tax residence are not always
          the same.
        </Paragraph>

        <Note title="Individual Tax Circumstances Differ">
          Consult a suitably qualified tax professional
          familiar with Lebanese tax law and international
          financial transactions before making assumptions
          about the taxation of forex trading profits.
        </Note>
      </ArticleSection>

      {/* =====================================================
          TRADING TOOLS
      ====================================================== */}

      <ArticleSection
        id="trading-resources"
        eyebrow="Trading Resources"
        title="Forex Trading Tools for Lebanese Traders"
      >
        <Paragraph>
          Comparing forex brokers is only one part of
          preparing for leveraged trading. Understanding
          position exposure, margin, trading costs and
          potential losses is equally important.
        </Paragraph>

        <div className="hidden sm:block">
          <Table
            headers={[
              "Trading Tool",
              "Purpose",
            ]}
            rows={[
              [
                <InternalLink
                  key="risk"
                  href="/en/tools/risk-calculator"
                >
                  Forex Risk Calculator
                </InternalLink>,
                "Estimate potential financial exposure for a planned trade.",
              ],
              [
                <InternalLink
                  key="margin"
                  href="/en/tools/margin-calculator"
                >
                  Margin Calculator
                </InternalLink>,
                "Calculate required margin for a position.",
              ],
              [
                <InternalLink
                  key="lot"
                  href="/en/tools/lot-size-calculator"
                >
                  Lot Size Calculator
                </InternalLink>,
                "Evaluate position size using account and risk assumptions.",
              ],
              [
                <InternalLink
                  key="pip"
                  href="/en/tools/pip-calculator"
                >
                  Pip Value Calculator
                </InternalLink>,
                "Understand the monetary value of currency price movements.",
              ],
              [
                <InternalLink
                  key="profit"
                  href="/en/tools/profit-calculator"
                >
                  Forex Profit Calculator
                </InternalLink>,
                "Estimate hypothetical profit or loss from a price movement.",
              ],
              [
                <InternalLink
                  key="leverage"
                  href="/en/tools/leverage-calculator"
                >
                  Leverage Calculator
                </InternalLink>,
                "Understand the relationship between capital and market exposure.",
              ],
              [
                <InternalLink
                  key="hours"
                  href="/en/tools/market-hours"
                >
                  Forex Market Hours
                </InternalLink>,
                "Monitor the main international trading sessions.",
              ],
              [
                <InternalLink
                  key="compare"
                  href="/en/compare"
                >
                  Forex Broker Comparison
                </InternalLink>,
                "Compare broker features and trading conditions.",
              ],
              [
                <InternalLink
                  key="accounts"
                  href="/en/compare-accounts"
                >
                  Trading Account Comparison
                </InternalLink>,
                "Compare the individual trading accounts available from different brokers.",
              ],
            ]}
          />
        </div>

        <div className="sm:hidden">
          <CountryResourceGrid
            items={[
              {
                title: "Risk Calculator",
                href: "/en/tools/risk-calculator",
                icon: "shield",
              },
              {
                title: "Margin Calculator",
                href: "/en/tools/margin-calculator",
                icon: "calculator",
              },
              {
                title: "Lot Size Calculator",
                href: "/en/tools/lot-size-calculator",
                icon: "calculator",
              },
              {
                title: "Pip Value Calculator",
                href: "/en/tools/pip-calculator",
                icon: "calculator",
              },
              {
                title: "Profit Calculator",
                href: "/en/tools/profit-calculator",
                icon: "calculator",
              },
              {
                title: "Market Hours",
                href: "/en/tools/market-hours",
                icon: "layers",
              },
              {
                title: "Compare Brokers",
                href: "/en/compare",
                icon: "scale",
              },
              {
                title: "Compare Accounts",
                href: "/en/compare-accounts",
                icon: "scale",
              },
            ]}
          />
        </div>

        <Paragraph>
          Before making a final broker selection, return
          to the Lebanon broker comparison at the top
          of this page and consider account eligibility,
          USD funding arrangements, execution conditions,
          total trading costs and applicable regulatory
          protections together.
        </Paragraph>
      </ArticleSection>
    </CountryLayout>
  );
}