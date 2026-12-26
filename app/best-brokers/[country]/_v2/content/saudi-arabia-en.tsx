import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleSection, SubHeading, Paragraph, Note, ArticleList } from "@/app/components/editorial/ArticleComponents";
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

export const SAUDI_EN_TITLE = "Best Forex Brokers in Saudi Arabia 2027";
export const SAUDI_EN_DESCRIPTION = "Compare forex brokers for Saudi residents in 2027: check regulation, trading fees, Islamic accounts, platforms, minimum deposits and SAR payment options.";
export const SAUDI_EN_UPDATED = "2026-12-26";

const CONTENTS = [
  { id: "top-brokers", label: "Best forex brokers" },
  { id: "compare-accounts", label: "Trading account comparison" },
  { id: "methodology", label: "How we compare brokers" },
  { id: "regulation", label: "Is forex trading legal?" },
  { id: "legal-entity", label: "Broker licenses and client protection" },
  { id: "local-vs-international", label: "Local vs international brokers" },
  { id: "platforms", label: "Trading platforms" },
  { id: "islamic-accounts", label: "Islamic forex accounts" },
  { id: "financial-markets", label: "Available markets" },
  { id: "payments", label: "Deposits and withdrawals" },
  { id: "minimum-deposit", label: "Minimum deposits in SAR" },
  { id: "trading-costs", label: "Spreads and trading fees" },
  { id: "trading-hours", label: "Trading hours in Riyadh" },
  { id: "open-account", label: "Opening a forex account" },
  { id: "risk-protection", label: "Avoiding scams and managing risk" },
  { id: "taxation", label: "Tax considerations" },
  { id: "faq", label: "Frequently asked questions" },
  { id: "official-sources", label: "Official sources" },
];

function InternalLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="font-bold text-[#176ac8] hover:underline">{children}</Link>;
}

const SOURCES = [
  { name: "Saudi Capital Market Authority (CMA) — authorized institutions", url: "https://cma.gov.sa/en/Market/AuthorisedPersons/Pages/default.aspx", description: "Check the official register and the scope of permitted activities." },
  { name: "Saudi CMA — unlicensed companies", url: "https://cma.gov.sa/en/Awareness/Pages/ForexN.aspx", description: "Investor warnings and the authority's non-exhaustive list of unlicensed websites." },
  { name: "Saudi Central Bank (SAMA) — unlicensed activities", url: "https://www.sama.gov.sa/en-US/Supervision/Pages/unlicensed_activities.aspx", description: "Official guidance on identifying unauthorized financial services and fraud." },
  { name: "SAMA — exchange rate policy", url: "https://www.sama.gov.sa/en-US/MediaCenter/News/Pages/news-557.aspx", description: "The official Saudi riyal exchange rate policy and USD/SAR reference of 3.75." },
  { name: "Saudi Exchange — trading cycle and times", url: "https://www.saudiexchange.sa/wps/portal/saudiexchange/rules-guidance/capital-market-overview/trading-cycle-and-times?locale=en", description: "Saudi market sessions, trading days and official schedules." },
  { name: "New York Stock Exchange — hours and calendars", url: "https://www.nyse.com/trade/hours-calendars", description: "US equity market sessions and holiday schedules." },
  { name: "Zakat, Tax and Customs Authority (ZATCA) — income tax regulations", url: "https://zatca.gov.sa/en/Pages/IncomeTax.aspx", description: "Official information on the scope of Saudi income tax rules." },
];

const FAQS = [
  { question: "What are the best forex brokers in Saudi Arabia in 2027?", answer: "There is no single best broker for every Saudi resident. Compare the actual contracting entity, authorization, account costs, platforms, Islamic account terms, payment options and withdrawal conditions. The broker table above provides a starting point, not a guarantee of suitability or local approval." },
  { question: "Is forex trading legal in Saudi Arabia?", answer: "Currency exchange through authorized financial institutions is different from leveraged retail forex and CFD brokerage. The legality of a particular service depends on the activity, provider and applicable permissions. Accepting Saudi residents does not prove that a broker is authorized to provide or promote its services in the Kingdom." },
  { question: "How can I check whether a forex broker is authorized in Saudi Arabia?", answer: "Consult the CMA's authorized institutions register and warnings. Match the legal name, website and permitted activities to the entity named in your customer agreement. A foreign regulatory license alone is not evidence of Saudi authorization." },
  { question: "Can expatriates living in Saudi Arabia open a forex trading account?", answer: "Eligibility depends on residency, nationality, the financial institution, its permitted geographic scope and identity checks. Some institutions may request an Iqama or other proof of residence, but the precise requirements vary." },
  { question: "Do FCA or ASIC licenses protect Saudi-based forex traders?", answer: "Only the actual contracting entity and applicable rules establish the protections for an account. A brokerage group may hold several licenses while placing different clients with different entities." },
  { question: "Which brokers offer Islamic forex accounts in Saudi Arabia?", answer: "Some brokerage groups offer swap-free account options, subject to eligibility. Review the available instruments, holding periods, administrative charges and whether the specific entity offers the account to Saudi residents." },
  { question: "Can I fund a forex account in Saudi riyals?", answer: "Some payment services may accept SAR, but the trading account's base currency may still be USD or another currency. Check conversion rates, processing charges and withdrawal currencies before transferring money." },
  { question: "Are mada and Apple Pay accepted for forex deposits?", answer: "Availability depends on the broker's entity, payment gateway, issuing bank and account region. A Visa or Mastercard logo does not establish direct mada support. Check the official account portal and applicable permissions." },
  { question: "How much money do I need to open a forex account in Saudi Arabia?", answer: "Minimum deposits vary by broker, account type and payment channel. The amount required to open an account is not an indication of adequate trading capital or acceptable risk." },
  { question: "Can I buy Saudi shares through an international forex broker?", answer: "Access to Saudi-listed shares and access to CFDs on international shares are different services. A CFD does not give you ownership of the underlying shares. Verify the product type and the provider's permissions." },
  { question: "When does the US stock market open in Riyadh?", answer: "The regular New York equity session starts at 4:30 pm Riyadh time during US daylight saving time and 5:30 pm during US standard time, subject to market holidays and special sessions." },
  { question: "Are forex trading profits taxable in Saudi Arabia?", answer: "Tax treatment depends on residency, nationality, the nature of the activity, the source of income and the financial instrument. Do not assume that rules for Saudi-listed equities apply to leveraged foreign exchange or CFDs. Consult ZATCA or a qualified tax professional." },
];

const formatAmount = (value: number) => new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(value);

type TableProps = Omit<Parameters<typeof CountryDataTable>[0], "language">;
function Table(props: TableProps) {
  return <CountryDataTable {...props} language="en" />;
}

export default async function SaudiArabiaEnglishPage() {
  // Deliberately use the published Saudi Arabic data. The English page is a
  // searchable companion, not a new country in the primary English menu.
  const data = await getCountryV2Data("saudi-arabia");
  if (!data) notFound();
  const { page, rankings, accounts } = data;
  const sponsor = await getSponsoredPartner(page.slug, rankings);

  const deposits = rankings.slice(0, 5).filter(({ broker }) =>
    typeof broker.min_deposit === "number" && Number.isFinite(broker.min_deposit) && broker.min_deposit >= 0
  ).map(({ broker }) => [
    <InternalLink key={broker.id} href={brokerHref(broker, "en")}>{broker.name}</InternalLink>,
    `$${formatAmount(broker.min_deposit!)}`,
    `SAR ${formatAmount(broker.min_deposit! * 3.75)}`,
  ]);

  const contents = CONTENTS.filter(({ id }) => {
    if (id === "top-brokers") return rankings.length > 0;
    if (id === "minimum-deposit") return deposits.length > 0;
    return true;
  });

  const pageUrl = "https://brokeralarab.com/en/best-brokers/saudi-arabia";
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl + "#webpage",
        url: pageUrl,
        name: SAUDI_EN_TITLE,
        description: SAUDI_EN_DESCRIPTION,
        inLanguage: "en-SA",
        dateModified: SAUDI_EN_UPDATED,
        primaryImageOfPage: { "@type": "ImageObject", url: "https://brokeralarab.com/countries/saudi-arabia.webp", width: 1800, height: 600 },
        breadcrumb: { "@id": pageUrl + "#breadcrumb" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": pageUrl + "#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://brokeralarab.com/en" },
          { "@type": "ListItem", position: 2, name: "Best Brokers", item: "https://brokeralarab.com/en/best-brokers" },
          { "@type": "ListItem", position: 3, name: "Saudi Arabia", item: pageUrl },
        ],
      },
    ],
  };

  return (
    <CountryLayout
      structuredData={<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />}
      hero={{
        page, language: "en", title: SAUDI_EN_TITLE,
        description: "Compare forex and CFD brokers available to traders in Saudi Arabia. This guide covers the legal entity behind each account, broker regulation, Islamic account terms, spreads, trading platforms and local payment considerations for Saudi nationals and expatriate residents.",
        mobileDescription: "Compare forex brokers in Saudi Arabia, including licenses, Islamic accounts, trading fees and SAR funding options.",
        heroImage: "/countries/saudi-arabia.webp",
        heroImageAlt: "Forex broker comparison, financial trading platforms and regulatory checks in Saudi Arabia",
        author: "Broker Alarab Editorial Team",
        updatedAt: SAUDI_EN_UPDATED,
      }}
      contents={contents}
      faqs={FAQS}
      sources={SOURCES}
      riskWarning="Forex and CFD trading involves substantial financial risk. Leverage can magnify losses and may result in the loss of your capital. Acceptance of Saudi residents or a group-level foreign license does not by itself establish authorization to provide financial services in Saudi Arabia."
      overview={<>
        <BrokerRanking language="en" rankings={rankings} countryName={page.country_name_en} sponsor={sponsor} />
        <AccountComparison language="en" rankings={rankings} accounts={accounts} countryName={page.country_name_en} sponsor={sponsor} />
      </>}
      beforeFaq={<CountryTopThree language="en" rankings={rankings} countryName={page.country_name_en} sponsor={sponsor} />}
      footer={<CountryRelatedArticles countryCode={page.country_code} countryName={page.country_name_en} language="en" fallbackSlugs={["forex-deposit-withdrawal-saudi-arabia", "gold-trading-in-saudi-arabia", "open-forex-account-saudi-arabia", "how-to-trade-us30"]} />}
    >
      <ArticleSection id="methodology" eyebrow="Our comparison criteria" title="How we compare forex brokers for Saudi residents">
        <Paragraph>A global forex broker may advertise the same trading platform or brand across several countries while offering different account terms in each market. For a resident of Saudi Arabia, the relevant comparison therefore begins with the legal entity that would open the account, rather than the size of the group or the number of licenses displayed on its website.</Paragraph>
        <Paragraph>Broker Alarab organizes broker and account information around practical differences that affect local traders. The table above brings together published information and country ratings where available. Use our <InternalLink href="/en/brokers">forex broker reviews</InternalLink> and <InternalLink href="/en/compare">broker comparison tool</InternalLink> for a closer look at the specific providers and their trading conditions.</Paragraph>
        <Table title="Forex broker comparison criteria" headers={["Criterion", "What to examine"]} rows={[
          ["Regulation", "Contracting entity, permissions and client protections"],
          ["Trading costs", "Spreads, commissions, overnight funding and conversion costs"],
          ["Account types", "Minimum deposits, account currencies and swap-free conditions"],
          ["Platforms", "Order types, charting, execution and risk-management tools"],
          ["Payments", "SAR conversions, available funding methods and withdrawal terms"],
          ["Local accessibility", "Eligibility for Saudi residents, documentation and language support"],
        ]} />
        <Paragraph>Where a commercial partner is displayed, its placement is disclosed separately. Sponsorship does not establish local regulatory authorization or replace independent editorial assessment. Neither a high score nor a low advertised spread is a guarantee of performance or withdrawal outcomes.</Paragraph>
        <Note title="Understand the rating">A country rating is an editorial comparison indicator. It should be interpreted alongside the relevant entity, account agreement and product risk, rather than as an instruction to open an account.</Note>
      </ArticleSection>
      <ArticleSection id="regulation" eyebrow="Saudi regulatory framework" title="Is forex trading legal in Saudi Arabia?">
        <Paragraph>The answer depends on what is being traded, how the service is offered and which institution provides it. Exchanging currency through an authorized bank or money exchange business is not equivalent to opening a leveraged forex or CFD account with an overseas brokerage. The two activities have different financial characteristics and may be subject to different permissions.</Paragraph>
        <Paragraph>The Capital Market Authority (CMA) regulates securities activities within its remit, maintains a register of authorized institutions and publishes warnings about unauthorized sites. The Saudi Central Bank (SAMA) supervises financial activities within its own mandate and warns against providers operating without the necessary licenses. The scope of each regulator matters when examining a specific product.</Paragraph>
        <SubHeading>Can international forex brokers serve Saudi residents?</SubHeading>
        <Paragraph>An international broker may accept an application from someone living in Saudi Arabia. That fact alone does not establish that the broker has permission to offer or promote the service locally. Review the contracting company's legal name, jurisdiction, product permissions and any local restrictions independently of its marketing claims.</Paragraph>
        <Paragraph>Our dedicated guide to <InternalLink href="/en/articles/is-forex-trading-legal-in-saudi-arabia">the legal status of forex trading in Saudi Arabia</InternalLink> explains the differences between local authorization and overseas regulation in greater detail.</Paragraph>
        <Note title="Local authorization is a separate question" tone="amber">Do not treat an offshore license, an Arabic-language website, a Saudi phone number or SAR payment support as proof that an institution is authorized to operate in Saudi Arabia.</Note>
      </ArticleSection>
      <ArticleSection id="legal-entity" title="How to verify a forex broker's license and the protection of your money">
        <Paragraph>International brokerage groups frequently operate through multiple legal entities. A license issued to one entity in the United Kingdom or Australia does not automatically apply to an account registered under a different company within the same group. The customer agreement, not merely the broker's brand name, is the starting point for determining applicable protections.</Paragraph>
        <Table title="Broker license verification checklist" headers={["Check", "Why it matters"]} rows={[
          ["Legal entity", "Identifies the company that will hold the account and contract with the client"],
          ["License number", "Allows the institution to be matched to an official regulatory register"],
          ["Scope of activity", "Establishes whether the particular product and service fall within permitted activities"],
          ["Client funds", "Clarifies applicable segregation and custody arrangements"],
          ["Negative balance protection", "Depends on entity, client classification and applicable rules"],
          ["Complaints and compensation", "Identifies potential channels for a dispute and eligibility for any compensation"],
        ]} />
        <Paragraph>Look up the institution directly using the regulator's website rather than a link supplied exclusively by a salesperson. Check whether the listed domain and name match those in the contract. A warning list is not exhaustive, so an absence from such a list is not itself a sign of authorization.</Paragraph>
        <Paragraph>The Broker Alarab <InternalLink href="/en/licenses">forex broker regulation directory</InternalLink> introduces international regulatory bodies. Use the official registers for entity-level verification and confirm any protection against the account you would actually hold.</Paragraph>
      </ArticleSection>
      <ArticleSection id="local-vs-international" title="Saudi trading companies vs international forex and CFD brokers">
        <Paragraph>Someone searching for a trading company in Saudi Arabia may be looking for a local securities firm that offers access to Tadawul-listed shares, or an international platform that provides leveraged exposure to currencies, gold or US indices. These are distinct services with different ownership rights, risks and regulatory arrangements.</Paragraph>
        <Table headers={["Feature", "Local securities firms", "International CFD brokers"]} rows={[
          ["Legal framework", "Saudi authorization for the relevant activities", "Depends on the contracting entity and applicable permissions"],
          ["Products", "May include direct Saudi-listed securities", "May include leveraged forex, index and share CFDs"],
          ["Ownership", "Direct shares may confer shareholder rights", "CFDs generally do not confer ownership of the underlying asset"],
          ["Currency", "Local settlement arrangements may apply", "Often a foreign account currency with conversion costs"],
          ["Complaints", "Applicable local channels", "Depends on the entity and relevant jurisdiction"],
        ]} />
        <Paragraph>When comparing products, distinguish actual ownership of securities from derivatives that track their prices. Our guide to <InternalLink href="/en/articles/stocks-vs-cfds">stocks versus CFDs</InternalLink> explains the difference in ownership, pricing and risk.</Paragraph>
      </ArticleSection>
      <ArticleSection id="platforms" title="Forex trading platforms available in Saudi Arabia">
        <Paragraph>MetaTrader 4, MetaTrader 5 and cTrader are common platform options across international brokerage groups. Other providers offer proprietary web and mobile platforms. Platform availability depends on the broker, account type and legal entity; the same provider may not offer every platform to every client.</Paragraph>
        <Table headers={["Platform", "Features to compare"]} rows={[
          ["MetaTrader 4 (MT4)", "Forex charting, order types, indicators and Expert Advisor support"],
          ["MetaTrader 5 (MT5)", "Multi-asset platform features, additional timeframes and order functionality"],
          ["cTrader", "Charting, execution controls and market-depth features when supported"],
          ["TradingView", "Charting and analysis; live trading depends on broker integration"],
          ["Proprietary web or mobile platform", "Ease of use, available orders, reporting and account-management controls"],
        ]} />
        <Paragraph>For a Saudi resident trading in English, also check the platform's language settings, local time display, technical support hours and availability of downloadable account statements. Test the interface using a demonstration environment where available. A demo does not guarantee identical live execution.</Paragraph>
        <Paragraph>Read our <InternalLink href="/en/articles/mt5-vs-ctrader">MT5 vs cTrader comparison</InternalLink> and compare actual <InternalLink href="/en/compare-accounts">forex account types</InternalLink> before judging a broker based on its platform alone.</Paragraph>
      </ArticleSection>
      <ArticleSection id="islamic-accounts" title="Islamic forex accounts in Saudi Arabia: swap-free terms and charges">
        <Paragraph>Swap-free accounts are of particular interest to many Saudi residents. Some brokers advertise an account without conventional overnight swap charges on eligible instruments. The label alone does not determine whether the account meets an individual's religious requirements or whether all costs have been removed.</Paragraph>
        <ArticleList items={["Check whether the swap-free option is available under the entity serving Saudi residents.", "Confirm which instruments and holding periods are covered.", "Review administrative or alternative overnight charges.", "Check whether the arrangement can be withdrawn and on what conditions.", "Read spread, commission and conversion costs separately from swap charges."]} />
        <Paragraph>A broker advertising an Islamic account may offer different conditions across its Standard, Cent and Raw Spread account categories. The comparison above summarizes published account information, but eligibility should be confirmed in the applicable agreement. See our explanation of <InternalLink href="/en/articles/forex-swap-fees-calculation">how forex swap fees are calculated</InternalLink>.</Paragraph>
        <Note title="Swap-free does not mean cost-free">An account may still have spreads, commissions, conversion fees or administration charges. This guide does not provide a religious ruling.</Note>
      </ArticleSection>
      <ArticleSection id="financial-markets" title="What financial markets can Saudi residents access?">
        <Paragraph>Different financial services provide access to different instruments. Availability depends on the institution's permissions, customer eligibility and product list. The distinction between a direct investment and a leveraged derivative is especially important for currencies, gold, equities and stock indices.</Paragraph>
        <Table headers={["Market", "Examples", "Considerations"]} rows={[
          ["Foreign exchange", "EUR/USD, GBP/USD", "Spread, leverage, funding and counterparty exposure"],
          ["Gold", "Physical bullion or gold price-linked products", "Ownership, storage or derivative-specific risks"],
          ["Saudi equities", "Shares listed on Saudi Exchange", "Local market access, settlement and shareholder rights"],
          ["International equities", "US-listed shares and share CFDs", "Ownership, currency conversion and market hours"],
          ["Stock indices", "US30, US500 or similar reference indices", "Contract specifications, volatility and trading sessions"],
          ["Other commodities", "Oil and other price-linked contracts", "Rollover, pricing and product-specific margin rules"],
        ]} />
        <SubHeading>Gold trading in Saudi Arabia</SubHeading>
        <Paragraph>Gold has both a physical investment market and a market for price-linked financial instruments. An XAU/USD CFD is not the same as owning physical gold. Review contract size, spread, leverage and the provider's permissions. Learn more in our local <InternalLink href="/en/articles/gold-trading-in-saudi-arabia">gold trading in Saudi Arabia guide</InternalLink> and <InternalLink href="/en/articles/gold-trading-vs-physical-gold">physical gold vs gold trading comparison</InternalLink>.</Paragraph>
        <SubHeading>US stock indices from Riyadh</SubHeading>
        <Paragraph>Traders following US indices from Saudi Arabia should consider the difference between Riyadh time and New York time, event-driven volatility and the market or broker hours for each product. Our <InternalLink href="/en/articles/how-to-trade-us30">US30 trading guide</InternalLink> explains contract characteristics and educational examples.</Paragraph>
      </ArticleSection>
      <ArticleSection id="payments" title="Forex deposits and withdrawals in Saudi Arabia">
        <Paragraph>A Saudi-based client may receive income in SAR while holding a trading account denominated in USD. Even when a payment method accepts Saudi riyals, the money may be converted before reaching the account. Review the funding currency, conversion rate, fees, payment ownership requirements and withdrawal method.</Paragraph>
        <Table title="Payment methods to verify" headers={["Method", "What to check"]} rows={[
          ["Bank transfer", "Beneficiary institution, international transfer fees and processing time"],
          ["Visa and Mastercard", "Issuing bank approval, network support and refund conditions"],
          ["mada", "Direct gateway support or supported international card network"],
          ["Apple Pay", "Entity, linked card, account region and gateway eligibility"],
          ["Digital wallets", "Local availability, identity matching and withdrawal conditions"],
        ]} />
        <SubHeading>Funding in SAR vs trading in USD</SubHeading>
        <Paragraph>The Saudi Central Bank maintains a USD/SAR reference of 3.75. That does not establish the final exchange rate offered by a bank, payment provider or broker. For example, USD 100 corresponds to SAR 375 at the reference rate, before any conversion or transaction charges.</Paragraph>
        <Paragraph>Deposits and withdrawals may be subject to AML identity and source-of-funds checks. Do not transfer to a private individual or a bank account you cannot match to the authorized provider. Review the broker's published processing policy and confirm payment details through its official portal.</Paragraph>
        <Paragraph>Our <InternalLink href="/en/articles/forex-deposit-withdrawal-saudi-arabia">Saudi forex deposit and withdrawal guide</InternalLink> covers local payment methods, currency conversion and withdrawal considerations in more detail.</Paragraph>
      </ArticleSection>
      {deposits.length > 0 && <ArticleSection id="minimum-deposit" title="Forex broker minimum deposits in Saudi riyals (SAR)">
        <Paragraph>Minimum deposit requirements are typically published in the account's currency. The following approximate SAR equivalents use the official 3.75 SAR per USD reference rate, based on the displayed broker minimums for the ranked list. Actual requirements may vary by account type, entity and payment method.</Paragraph>
        <Table headers={["Broker", "Min. deposit (USD)", "Approx. SAR"]} rows={deposits} caption="Illustrative conversion only; excludes fees and conversion spreads. A broker minimum is not an assessment of suitable trading capital." />
        <Paragraph>A low deposit threshold does not make leverage less risky. Account funding requirements, margin requirements and the ability to absorb losses are separate questions. For an educational discussion, see <InternalLink href="/en/articles/how-much-money-to-start-forex-trading">how much money is needed to start forex trading</InternalLink>.</Paragraph>
      </ArticleSection>}
      <ArticleSection id="trading-costs" title="Compare forex spreads, commission and trading costs in Saudi Arabia">
        <Paragraph>The cost of a position is not limited to the advertised spread. Some accounts incorporate costs into a wider spread; others publish a lower spread and add a separate commission. Overnight financing, conversion, execution differences and withdrawal charges may also affect the total cost.</Paragraph>
        <Table title="Illustrative EUR/USD trading cost comparison" headers={["Cost component", "Account A", "Account B"]} rows={[
          ["Spread", "1.0 pip", "0.2 pips"],
          ["Round-turn commission", "$0", "$7"],
          ["Spread cost (1 standard lot)", "$10", "$2"],
          ["Illustrative combined cost", "$10", "$9"],
        ]} caption="Hypothetical example: 100,000 EUR notional, USD quote currency, $10 per pip. Does not include slippage, financing or conversion; not live broker pricing." />
        <Paragraph>The calculation illustrates why simply comparing spreads can be misleading. The spread changes with market conditions, and the commission may be quoted per side or per round turn. Compare similar account categories using the same position size and currency.</Paragraph>
        <Paragraph>Explore <InternalLink href="/en/articles/fixed-vs-variable-spread">fixed vs variable spreads</InternalLink>, <InternalLink href="/en/articles/forex-slippage">forex slippage</InternalLink>, the <InternalLink href="/en/tools/pip-calculator">pip calculator</InternalLink> and <InternalLink href="/en/tools/profit-calculator">profit calculator</InternalLink> for educational calculations.</Paragraph>
      </ArticleSection>
      <ArticleSection id="trading-hours" title="Forex and stock market trading hours in Saudi Arabia (Riyadh time)">
        <Paragraph>Saudi Arabia uses UTC+3 throughout the year. New York and London may change their clocks seasonally, so global market session times in Riyadh can shift even though Saudi clocks do not. Local equity trading days also differ from the usual Monday-to-Friday schedule of many international markets.</Paragraph>
        <Table headers={["Market or session", "Riyadh time (UTC+3)"]} mobileStack rows={[
          ["Saudi Exchange equities (continuous trading)", "10:00 am–3:00 pm, Sunday to Thursday"],
          ["NYSE regular session — US daylight saving time", "4:30 pm–11:00 pm"],
          ["NYSE regular session — US standard time", "5:30 pm–12:00 midnight"],
          ["Global forex market", "Generally throughout the international business week; exact broker hours vary"],
          ["Gold and index CFDs", "Depends on instrument, market, provider and daily maintenance breaks"],
        ]} caption="Regular sessions only; holidays, auctions, early closes and contract-specific schedules may differ." />
        <Paragraph>Use our <InternalLink href="/en/tools/market-hours">global market hours tool</InternalLink> and <InternalLink href="/en/articles/us-stock-market-hours">US stock market hours guide</InternalLink> for additional context. Always confirm the contract's exact session in the provider's published instrument schedule.</Paragraph>
      </ArticleSection>
      <ArticleSection id="open-account" title="How to open a forex account as a Saudi resident">
        <Paragraph>Account opening requirements differ between institutions and products. Saudi citizens and expatriates may be asked for different identity or residency documents, and the provider may assess nationality, tax residency, source of funds and eligibility for leveraged products. An Iqama or National Address document may be relevant for residence verification, but neither is a universal requirement for every provider.</Paragraph>
        <ArticleList items={["Verify the provider's applicable authorization and legal identity.", "Confirm product availability for your country of residence and citizenship.", "Review the account agreement, risk disclosures and complaint process.", "Check identity and address documentation requirements.", "Understand the account type, settlement currency, margin and applicable charges.", "Confirm funding and withdrawal conditions through official channels."]} />
        <Paragraph>For an expanded local document and eligibility discussion, see our guide to <InternalLink href="/en/articles/open-forex-account-saudi-arabia">opening a forex account in Saudi Arabia</InternalLink>. Where available, a demo account can help explain platform mechanics without depositing real money; it does not replicate every live-market condition.</Paragraph>
      </ArticleSection>
      <ArticleSection id="risk-protection" title="How to avoid unauthorized forex brokers and investment scams in Saudi Arabia">
        <Paragraph>Official Saudi warnings emphasize verifying financial service providers before sending money. Fraudulent websites can imitate legitimate institutions, use convincing advertisements or show fabricated account balances. A social media endorsement, a local telephone number or claim of a guaranteed return should not be treated as evidence of permission to operate.</Paragraph>
        <ArticleList items={["Promises of guaranteed returns or unusually consistent profits.", "Requests to transfer money to personal accounts or unexplained third parties.", "Names or web domains that imitate an authorized institution.", "Pressure to deposit immediately without providing clear contractual information.", "Requests for bank passwords, verification codes or remote access to devices.", "Unexplained charges that supposedly must be paid to release withdrawals."]} />
        <SubHeading>Understanding margin and leveraged trading risks</SubHeading>
        <Paragraph>Leverage increases market exposure relative to the funds used as margin. Small adverse price changes can produce large losses, and orders may not be executed at the requested price. Educational calculators illustrate how contract size, margin and price movements interact; they cannot remove those risks.</Paragraph>
        <div className="hidden sm:block"><ArticleList items={[
          <InternalLink key="margin" href="/en/tools/margin-calculator">Margin calculator</InternalLink>,
          <InternalLink key="lot" href="/en/tools/lot-size-calculator">Lot size calculator</InternalLink>,
          <InternalLink key="leverage" href="/en/tools/leverage-calculator">Leverage calculator</InternalLink>,
          <InternalLink key="risk" href="/en/tools/risk-calculator">Risk calculator</InternalLink>,
        ]} /></div>
        <div className="sm:hidden"><CountryResourceGrid items={[
          { title: "Margin calculator", href: "/en/tools/margin-calculator", icon: "calculator" },
          { title: "Lot size calculator", href: "/en/tools/lot-size-calculator", icon: "layers" },
          { title: "Leverage calculator", href: "/en/tools/leverage-calculator", icon: "scale" },
          { title: "Risk calculator", href: "/en/tools/risk-calculator", icon: "shield" },
        ]} /></div>
        <Paragraph>Read our explanation of <InternalLink href="/en/articles/high-leverage-trading-risks">the risks of high-leverage trading</InternalLink> and visit the <InternalLink href="/en/learn-trading">trading education section</InternalLink> for information about order types, margin and risk controls.</Paragraph>
      </ArticleSection>
      <ArticleSection id="taxation" title="Tax and financial considerations for Saudi-based forex traders">
        <Paragraph>Saudi tax treatment cannot be summarized by a single rule for every trader. Relevant factors can include residency, citizenship, the source of income, the type of entity conducting the activity and the nature of the financial instrument. Saudi-listed securities and leveraged foreign exchange derivatives are different products; tax treatment for one category should not automatically be applied to the other.</Paragraph>
        <Paragraph>ZATCA publishes information on the scope of income tax rules and related obligations. International residents may also have reporting or tax obligations in other jurisdictions depending on their circumstances. This guide does not determine individual tax residency or liability.</Paragraph>
        <Note title="Record keeping">Retain account statements, trading and financing records, exchange-rate information and transfer receipts. For questions about personal obligations, consult the relevant tax authority or a qualified professional.</Note>
      </ArticleSection>
    </CountryLayout>
  );
}
