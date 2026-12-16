import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  TrendingUp,
  TrendingDown,
  Wallet,
  Calculator,
  CalendarDays,
  Clock3,
  Landmark,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  BarChart3,
  ExternalLink,
  Scale,
  Star,
  Info,
  Layers3,
  Moon,
  CircleDollarSign,
  Coins,
  Globe2,
  ArrowLeftRight,
  FileCheck,
  BookOpen,
} from "lucide-react";

import ArticleLayout from "@/app/components/editorial/ArticleLayout";

import {
  ArticleSection,
  SubHeading,
  Paragraph,
  Strong,
  Note,
  FAQItem,
} from "@/app/components/editorial/ArticleComponents";

import {
  createArticleMetadata,
  ArticleStructuredData,
  type ArticleSEOConfig,
} from "@/app/components/editorial/ArticleSEO";

/* =========================================================
   BROKER ALARAB
   GOLD TRADING IN SAUDI ARABIA
   ENGLISH ARTICLE
========================================================= */

export const revalidate = 3600;

const SLUG = "gold-trading-in-saudi-arabia";

const HERO_IMAGE =
  "/articles/gold-trading-in-saudi-arabia.webp";

const CATEGORY = "Trading Guides";

const CATEGORY_HREF =
  "/en/articles/category/trading-guides";

const ARTICLE = {
  title: "Gold Trading in Saudi Arabia: Methods and Costs",

  seoTitle: "Gold Trading in Saudi Arabia",

  shortTitle: "Gold Trading in Saudi Arabia",

  titleMain: "Gold Trading in Saudi Arabia",

  titleHighlight: "Methods and Costs",

  description:
    "Learn how gold trading works in Saudi Arabia through forex and CFD brokers, calculate XAU/USD profits and margin in Saudi riyals, compare trading costs and understand regulatory requirements.",

  subcategory: CATEGORY,

  articleType: "Saudi Arabia Trading Guide",

  breadcrumb: "Gold Trading in Saudi Arabia",

  author: "Broker Alarab Editorial Team",

  published: "2026-12-16",

  modified: "2026-12-16",

  heroAlt:
    "Gold trading in Saudi Arabia through online forex platforms and calculating XAUUSD trading costs in Saudi riyals",

  heroCaption:
    "Gold trading through forex brokers involves exposure to the price of gold against the US dollar, with trading costs and contract specifications varying between brokers.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers: "/en/brokers",

  compare: "/en/compare",

  compareAccounts: "/en/compare-accounts",

  bestGoldBrokers: "/en/best-brokers/gold",

  saudiBrokers: "/best-brokers/saudi-arabia",

  licenses: "/en/licenses",

  marginCalculator: "/en/tools/margin-calculator",

  marketHours: "/en/tools/market-hours",

  economicCalendar: "/en/tools/economic-calendar",

  goldBeginners:
    "/en/articles/gold-trading-for-beginners",

  goldProfitLoss:
    "/en/articles/gold-trading-profit-loss-calculation",

  goldTradingHours:
    "/en/articles/best-time-to-trade-gold",

  saudiForexLegal:
    "/en/articles/is-forex-trading-legal-in-saudi-arabia",

  openSaudiAccount:
    "/en/articles/open-forex-account-saudi-arabia",

  verifyLicense:
    "/en/articles/how-to-verify-forex-broker-license",

  swapFees:
    "/en/articles/forex-swap-fees-calculation",

  leverageRisk:
    "/en/articles/high-leverage-trading-risks",

  goldForecast:
    "/en/articles/gold-price-forecast-2027",

  treasuryYields:
    "/en/articles/us-treasury-yields-impact-on-gold",
};

/* =========================================================
   EDUCATIONAL CALCULATION ASSUMPTIONS
========================================================= */

const USD_TO_SAR = 3.75;

const GOLD_CONTRACT_SIZE = 100;

const EXAMPLE_GOLD_PRICE = 4000;

function usd(value: number) {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function sar(value: number) {
  return (value * USD_TO_SAR).toLocaleString(
    "en-US",
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }
  );
}

/* =========================================================
   SELECTED COMMERCIAL BROKERS
========================================================= */

const SELECTED_BROKERS = [
  {
    name: "Exness",

    aliases: ["exness"],

    description:
      "Offers gold trading across multiple account structures, with spreads, commissions and financing conditions varying by account type.",
  },
  {
    name: "XS",

    aliases: ["xs", "xs-com", "xscom"],

    description:
      "Provides exposure to precious metals through its trading instruments, with different account conditions and contract specifications.",
  },
  {
    name: "Equiti",

    aliases: [
      "equiti",
      "equitigroup",
      "equiti-group",
    ],

    description:
      "Offers gold and other metals within its trading product range, with account and platform conditions depending on the relevant legal entity.",
  },
];

type BrokerData = {
  id: number;
  name: string | null;
  name_en: string | null;
  slug: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

type PreparedBroker = BrokerData & {
  displayName: string;
  description: string;
};

function normalizeName(
  value: string | null | undefined
) {
  return (value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function formatRating(
  value: number | string | null
) {
  if (
    value === null ||
    String(value).trim() === "" ||
    !Number.isFinite(Number(value))
  ) {
    return "—";
  }

  return Number(value).toFixed(2);
}

function hasValidReferral(
  broker: PreparedBroker
) {
  if (
    !broker.slug ||
    !broker.real_account_url?.trim()
  ) {
    return false;
  }

  try {
    const url = new URL(
      broker.real_account_url
    );

    return (
      url.protocol === "https:" ||
      url.protocol === "http:"
    );
  } catch {
    return false;
  }
}

/* =========================================================
   FETCH BROKERS FROM SUPABASE
========================================================= */

async function getSelectedBrokers():
  Promise<PreparedBroker[]> {
  try {
    const supabase = await createClient();

    const result = await supabase
      .from("brokers")
      .select(`
        id,
        name,
        name_en,
        slug,
        logo,
        rating,
        real_account_url
      `);

    if (result.error) {
      console.error(
        "Saudi gold article EN: broker query failed",
        result.error.message
      );

      return [];
    }

    const brokers =
      (result.data || []) as BrokerData[];

    return SELECTED_BROKERS.flatMap((item) => {
      const broker = brokers.find((broker) => {
        const slug =
          normalizeName(broker.slug);

        const name =
          normalizeName(broker.name);

        const nameEn =
          normalizeName(broker.name_en);

        return (
          Boolean(broker.slug) &&
          (
            item.aliases.some(
              (alias) =>
                normalizeName(alias) === slug
            ) ||
            name === normalizeName(item.name) ||
            nameEn === normalizeName(item.name)
          )
        );
      });

      if (!broker) {
        return [];
      }

      return [
        {
          ...broker,
          displayName: item.name,
          description: item.description,
        },
      ];
    });
  } catch (error) {
    console.error(
      "Saudi gold article EN: broker data error",
      error
    );

    return [];
  }
}

/* =========================================================
   SEO CONFIGURATION
========================================================= */

const ARTICLE_SEO: ArticleSEOConfig = {
  language: "en",

  slug: SLUG,

  title: ARTICLE.title,

  seoTitle: ARTICLE.seoTitle,

  description: ARTICLE.description,

  category: CATEGORY,

  categoryName: CATEGORY,

  categoryHref: CATEGORY_HREF,

  author: ARTICLE.author,

  published: ARTICLE.published,

  modified: ARTICLE.modified,

  image: HERO_IMAGE,

  imageAlt: ARTICLE.heroAlt,

  imageWidth: 1774,

  imageHeight: 887,

  hasTranslation: true,

  indexable: true,

  tags: [
    "Gold Trading",
    "Saudi Arabia",
    "XAUUSD",
    "Forex Brokers",
    "Gold Trading Costs",
    "CFD Trading",
  ],

  keywords: [
    "gold trading in Saudi Arabia",
    "how to trade gold in Saudi Arabia",
    "gold trading platforms Saudi Arabia",
    "gold trading brokers Saudi Arabia",
    "online gold trading Saudi Arabia",
    "XAUUSD trading Saudi Arabia",
    "gold trading costs Saudi Arabia",
    "gold trading fees",
    "gold trading in Saudi riyals",
    "gold profit calculation SAR",
    "gold trading for beginners Saudi Arabia",
    "is gold trading legal in Saudi Arabia",
    "gold trading hours Saudi Arabia",
    "best time to trade gold Saudi Arabia",
    "gold CFD trading Saudi Arabia",
    "gold lot size calculation",
    "gold trading margin requirements",
    "gold spread and commission",
    "gold overnight financing costs",
    "minimum deposit for gold trading",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Gold Trading",
    },
    {
      "@type": "Thing",
      name: "Saudi Arabia",
    },
    {
      "@type": "Thing",
      name: "Contracts for Difference",
    },
    {
      "@type": "Thing",
      name: "Saudi Riyal",
    },
    {
      "@type": "Thing",
      name: "Trading Costs",
    },
    {
      "@type": "Thing",
      name: "Forex Brokers",
    },
  ],
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS — 10 SECTIONS
========================================================= */

const contents = [
  {
    id: "gold-trading-saudi",
    label: "What Is Gold Trading in Saudi Arabia?",
  },
  {
    id: "gold-trading-methods",
    label: "Ways to Trade Gold Through Forex Brokers",
  },
  {
    id: "gold-trading-regulation",
    label: "Is Gold Trading Legal in Saudi Arabia?",
  },
  {
    id: "how-to-trade-gold",
    label: "How to Trade XAU/USD and Calculate Lot Size",
  },
  {
    id: "gold-trading-capital",
    label: "How Much Money Do You Need to Trade Gold?",
  },
  {
    id: "gold-trading-costs",
    label: "Gold Trading Costs in Saudi Arabia",
  },
  {
    id: "gold-trading-hours",
    label: "Best Gold Trading Hours in Saudi Arabia",
  },
  {
    id: "gold-trading-brokers",
    label: "Gold Trading Brokers and Account Conditions",
  },
  {
    id: "gold-trading-costs-and-risk",
    label: "Managing Gold Trading Costs and Risks",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
];

/* =========================================================
   SHARED DESIGN COMPONENTS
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
      className="font-bold text-[#176ac8] underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  );
}

function Panel({
  title,
  subtitle,
  icon,
  footer,
  children,
}: {
  title: string;
  subtitle?: string;
  icon: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <div className="flex items-start gap-3 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <div className="mt-0.5 shrink-0 text-[#e8bd64]">
          {icon}
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-[13px] font-black leading-6 !text-white sm:text-[17px]">
            {title}
          </div>

          {subtitle && (
            <div className="mt-1 text-[11px] leading-5 !text-slate-300 sm:text-[12px] sm:leading-6">
              {subtitle}
            </div>
          )}
        </div>
      </div>

      {children}

      {footer && (
        <div className="border-t border-slate-200 bg-[#f8fafc] px-3 py-2.5 text-[11px] leading-6 text-slate-600 sm:px-4 sm:text-[12px]">
          {footer}
        </div>
      )}
    </div>
  );
}

function WarningBox({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="!my-5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 sm:p-4">
      <div className="flex items-center gap-2 text-[13px] font-black text-amber-900 sm:text-[15px]">
        <AlertTriangle
          size={21}
          className="shrink-0"
        />

        <span>{title}</span>
      </div>

      <div className="mt-2 text-[12px] leading-7 text-amber-900 sm:text-[13px]">
        {children}
      </div>
    </div>
  );
}

/* =========================================================
   COUNTRY FLAG COMPONENT
========================================================= */

function CountryFlag({
  code,
  name,
  small = false,
}: {
  code: string;
  name: string;
  small?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://flagcdn.com/w80/${code}.png`}
      alt={`${name} flag`}
      width={small ? 24 : 42}
      height={small ? 16 : 28}
      loading="lazy"
      decoding="async"
      className={`!m-0 block shrink-0 object-contain ${
        small
          ? "h-[16px] w-[24px]"
          : "h-[28px] w-[42px]"
      }`}
    />
  );
}

/* =========================================================
   RESPONSIVE COMPARISON TABLE
========================================================= */

type ComparisonRow = {
  label: string;
  values: ReactNode[];
};

function ComparisonTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: ComparisonRow[];
}) {
  return (
    <>
      {/* Desktop and tablet */}

      <div
        dir="ltr"
        className="hidden overflow-x-auto md:block"
      >
        <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">
          <thead>
            <tr className="bg-[#edf3f9]">
              {headers.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="break-words border-b border-[#dce6ef] px-3 py-3 text-center text-[12px] font-black leading-6 text-[#102747]"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr
                key={row.label}
                className={`border-b border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f8fafc]"
                }`}
              >
                <th
                  scope="row"
                  className="break-words px-3 py-3.5 text-center text-[12px] font-black leading-6 text-[#102747]"
                >
                  {row.label}
                </th>

                {row.values.map((value, i) => (
                  <td
                    key={i}
                    className="break-words px-2 py-3.5 text-center text-[12px] leading-6 text-slate-700"
                  >
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile */}

      <div
        dir="ltr"
        className="space-y-2.5 bg-[#f3f7fb] p-3 md:hidden"
      >
        {rows.map((row) => (
          <div
            key={row.label}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-3"
          >
            <div className="mb-2 text-[13px] font-black leading-6 text-[#102747]">
              {row.label}
            </div>

            <div className="divide-y divide-slate-100">
              {row.values.map((value, i) => (
                <div
                  key={i}
                  className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] items-center gap-3 py-2.5"
                >
                  <div className="break-words text-[11px] font-bold leading-6 text-slate-500">
                    {headers[i + 1]}
                  </div>

                  <div className="min-w-0 break-words text-right text-[12px] font-bold leading-6 text-[#102747]">
                    {value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* =========================================================
   GOLD QUOTE EXPLANATION
========================================================= */

function GoldQuoteIllustration() {
  return (
    <Panel
      title="How Is Gold Priced on Trading Platforms?"
      subtitle="Illustrative gold price in US dollars per troy ounce"
      icon={<Coins size={25} />}
      footer={
        <>
          The displayed gold price is hypothetical,
          not a live market quote. The illustrative
          currency conversion rate is 3.75 SAR
          per US dollar.
        </>
      }
    >
      <div className="p-3 sm:p-5">
        <div className="rounded-xl bg-gradient-to-r from-[#102747] to-[#173b60] p-4 text-center sm:p-6">
          <div className="flex items-center justify-center gap-3">
            <Coins
              size={31}
              className="shrink-0 text-[#e8bd64]"
            />

            <div className="text-[24px] font-black !text-white sm:text-[34px]">
              XAU/USD
            </div>

            <CountryFlag
              code="us"
              name="United States"
            />
          </div>

          <div className="mt-2 text-[11px] !text-slate-300 sm:text-[13px]">
            Gold Price per Troy Ounce
          </div>

          <div className="mt-3 text-[35px] font-black text-[#e8bd64] sm:text-[48px]">
            {usd(EXAMPLE_GOLD_PRICE)}
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 items-stretch gap-2.5 sm:gap-4">
          {[
            {
              code: "us",
              name: "United States",
              title: "US Dollars",
              value: "$4,000",
              color: "text-[#102747]",
            },
            {
              code: "sa",
              name: "Saudi Arabia",
              title: "Saudi Riyals",
              value: "15,000 SAR",
              color: "text-[#14876b]",
            },
          ].map((item) => (
            <div
              key={item.code}
              className="flex min-w-0 flex-col items-center justify-center rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 text-center sm:p-4"
            >
              <CountryFlag
                code={item.code}
                name={item.name}
              />

              <div className="mt-2 text-[11px] font-bold text-slate-500 sm:text-[13px]">
                {item.title}
              </div>

              <div className={`mt-2 text-[18px] font-black sm:text-[28px] ${item.color}`}>
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   GOLD BUY AND SELL POSITIONS
========================================================= */

function BuySellGold() {
  const positions = [
    {
      title: "Buy Gold",

      action: "BUY",

      icon: TrendingUp,

      entry: "$4,000",

      exit: "$4,010",

      profit: "+$100",

      sarProfit: "+375 SAR",

      description:
        "A long position profits from rising prices and loses value when gold prices fall.",

      background:
        "border-emerald-200 bg-emerald-50",

      color: "text-[#14876b]",
    },
    {
      title: "Sell Gold",

      action: "SELL",

      icon: TrendingDown,

      entry: "$4,000",

      exit: "$3,990",

      profit: "+$100",

      sarProfit: "+375 SAR",

      description:
        "A short position profits from falling prices and loses value when gold prices rise.",

      background:
        "border-blue-200 bg-blue-50",

      color: "text-[#176ac8]",
    },
  ];

  return (
    <Panel
      title="Buying vs Selling Gold CFDs"
      subtitle="Two hypothetical positions of 0.10 lot each"
      icon={<ArrowLeftRight size={25} />}
      footer={
        <>
          The assumed contract size is 100 troy
          ounces per standard lot. A 0.10-lot
          position therefore represents exposure
          to 10 ounces. Results exclude trading
          costs and assume the stated prices.
        </>
      }
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-4 sm:p-4">
        {positions.map((position) => {
          const Icon = position.icon;

          return (
            <div
              key={position.action}
              className={`flex min-w-0 flex-col rounded-xl border p-3 sm:p-4 ${position.background}`}
            >
              <div className="flex min-h-[42px] items-center gap-2">
                <Icon
                  size={26}
                  className={`shrink-0 ${position.color}`}
                />

                <div className="min-w-0 text-[12px] font-black leading-6 text-[#102747] sm:text-[15px]">
                  {position.title}
                </div>
              </div>

              <div className={`mt-2 text-center text-[23px] font-black sm:text-[32px] ${position.color}`}>
                {position.action}
              </div>

              <div className="mt-3 divide-y divide-slate-200 rounded-lg border border-white bg-white/80 px-2.5">
                <div className="py-2 text-center">
                  <div className="text-[10px] text-slate-500 sm:text-[12px]">
                    Entry Price
                  </div>

                  <div className="font-black text-[#102747]">
                    {position.entry}
                  </div>
                </div>

                <div className="py-2 text-center">
                  <div className="text-[10px] text-slate-500 sm:text-[12px]">
                    Exit Price
                  </div>

                  <div className="font-black text-[#102747]">
                    {position.exit}
                  </div>
                </div>
              </div>

              <div className="mt-3 text-center text-[24px] font-black text-[#14876b] sm:text-[32px]">
                {position.profit}
              </div>

              <div className="mt-1 text-center text-[13px] font-black text-[#14876b] sm:text-[16px]">
                {position.sarProfit}
              </div>

              <div className="mt-auto pt-3 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                {position.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   SHARED INFORMATION CARDS
========================================================= */

type InformationCard = {
  icon: typeof Landmark;
  title: string;
  description: string;
};

function InformationCards({
  items,
  warning = false,
}: {
  items: InformationCard[];
  warning?: boolean;
}) {
  return (
    <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-3 sm:p-4">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4"
          >
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
              <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg sm:h-11 sm:w-11 ${
                warning
                  ? "bg-amber-50 text-amber-700"
                  : "bg-[#eaf2fb] text-[#176ac8]"
              }`}>
                <Icon
                  size={22}
                  className="sm:h-6 sm:w-6"
                />
              </div>

              <div className="min-w-0 flex-1 break-words text-[11px] font-black leading-5 text-[#102747] sm:text-[14px] sm:leading-6">
                {item.title}
              </div>
            </div>

            <div className="mt-3 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
              {item.description}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   REGULATORY VERIFICATION
========================================================= */

function LicenseChecklist() {
  const items = [
    {
      icon: Landmark,

      title: "Local Authorization",

      description:
        "Check official Saudi regulatory registers and confirm which financial activities the firm is authorized to conduct.",
    },
    {
      icon: FileCheck,

      title: "Legal Entity",

      description:
        "Identify the exact legal entity that will issue your trading account agreement.",
    },
    {
      icon: Globe2,

      title: "International Regulation",

      description:
        "Verify foreign regulatory licenses directly with the relevant supervisory authority.",
    },
    {
      icon: ShieldCheck,

      title: "Client Protection",

      description:
        "Review client money protection, complaint procedures and the applicable dispute resolution framework.",
    },
  ];

  return (
    <Panel
      title="Four Steps to Verify a Gold Trading Broker"
      icon={<ShieldCheck size={25} />}
    >
      <InformationCards items={items} />
    </Panel>
  );
}

/* =========================================================
   GOLD LOT SIZES
========================================================= */

function GoldLotSizeTable() {
  const sizes = [0.01, 0.10, 0.50, 1.00];

  return (
    <Panel
      title="Gold Lot Sizes and Contract Values in Saudi Riyals"
      subtitle="Example using a standard contract size of 100 ounces per lot"
      icon={<Layers3 size={25} />}
      footer={
        <>
          Notional position value is not the
          same as required margin or minimum
          deposit. Actual gold contract sizes
          may vary across brokers.
        </>
      }
    >
      <ComparisonTable
        headers={[
          "Lot Size",
          "Ounces",
          "Value in USD",
          "Value in SAR",
        ]}
        rows={sizes.map((lots) => {
          const ounces =
            lots * GOLD_CONTRACT_SIZE;

          const value =
            ounces * EXAMPLE_GOLD_PRICE;

          return {
            label: `${lots.toFixed(2)} Lot`,

            values: [
              ounces,

              <span
                key="usd"
                className="font-bold"
              >
                {usd(value)}
              </span>,

              <span
                key="sar"
                className="font-black text-[#176ac8]"
              >
                {sar(value)} SAR
              </span>,
            ],
          };
        })}
      />
    </Panel>
  );
}

/* =========================================================
   GOLD PROFIT AND LOSS CHART
========================================================= */

function GoldProfitLossChart() {
  const lots = [0.01, 0.10, 0.50, 1.00];

  const priceMovement = 10;

  const maxValue =
    GOLD_CONTRACT_SIZE *
    priceMovement *
    USD_TO_SAR;

  return (
    <Panel
      title="Gold Profit and Loss in Saudi Riyals"
      subtitle="Impact of a $10 gold price movement per ounce"
      icon={<BarChart3 size={25} />}
      footer={
        <>
          Values represent the magnitude of
          potential gross profit or loss,
          depending on trade direction.
          Spreads, commissions and financing
          charges are excluded.
        </>
      }
    >
      <div className="mx-3 mt-3 rounded-xl bg-[#102747] p-4 text-center sm:mx-5 sm:mt-5">
        <div className="text-[12px] font-bold leading-7 !text-white sm:text-[15px]">
          Profit or Loss = Signed Price
          Difference × Number of Ounces
        </div>

        <div className="mt-2 text-[22px] font-black text-[#e8bd64] sm:text-[32px]">
          $10 × 10 oz = $100
        </div>

        <div className="mt-1 text-[20px] font-black !text-white sm:text-[30px]">
          $100 × 3.75 = 375 SAR
        </div>
      </div>

      <div className="space-y-4 p-3.5 sm:space-y-5 sm:p-5">
        {lots.map((lot) => {
          const profit =
            lot *
            GOLD_CONTRACT_SIZE *
            priceMovement;

          const sarValue =
            profit * USD_TO_SAR;

          return (
            <div key={lot}>
              <div className="mb-2 flex items-center justify-between gap-2">
                <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
                  {lot.toFixed(2)} Lot
                </div>

                <div className="text-right">
                  <div className="text-[15px] font-black text-[#102747] sm:text-[18px]">
                    {sar(profit)} SAR
                  </div>

                  <div className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
                    {usd(profit)}
                  </div>
                </div>
              </div>

              <div className="h-4 overflow-hidden rounded-md bg-[#edf3f9] sm:h-5">
                <div
                  className="h-full min-w-[3px] rounded-md bg-gradient-to-r from-[#c38f2c] to-[#e8bd64]"
                  style={{
                    width: `${
                      sarValue / maxValue * 100
                    }%`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   GOLD MARGIN REQUIREMENTS
========================================================= */

function GoldMarginComparison() {
  const lots = 0.10;

  const ounces =
    lots * GOLD_CONTRACT_SIZE;

  const positionValue =
    ounces * EXAMPLE_GOLD_PRICE;

  const leverage = [20, 50, 100, 200];

  return (
    <Panel
      title="How Much Margin Is Required to Trade Gold?"
      subtitle="A 0.10-lot position at a hypothetical gold price of $4,000"
      icon={<Calculator size={25} />}
      footer={
        <>
          Leverage ratios are illustrative and
          do not represent an offer or a ratio
          necessarily available to Saudi residents.
          Brokers may apply additional margin
          requirements or fixed margin rules.
        </>
      }
    >
      <div className="mx-3 mt-3 rounded-xl bg-[#edf3f9] p-4 text-center sm:mx-4 sm:mt-4">
        <div className="text-[12px] font-black text-slate-600 sm:text-[14px]">
          Notional Position Value
        </div>

        <div className="mt-2 text-[30px] font-black text-[#102747] sm:text-[38px]">
          {usd(positionValue)}
        </div>

        <div className="mt-1 text-[14px] font-bold text-[#176ac8] sm:text-[17px]">
          {sar(positionValue)} SAR
        </div>

        <div className="mt-2 text-[11px] font-bold text-slate-500">
          Required Margin = Position Value ÷
          Leverage Ratio
        </div>
      </div>

      <div className="py-3">
        <ComparisonTable
          headers={[
            "Illustrative Leverage",
            "Margin in USD",
            "Margin in SAR",
          ]}
          rows={leverage.map((ratio) => ({
            label: `1:${ratio}`,

            values: [
              usd(positionValue / ratio),

              <span
                key="sar"
                className="font-black text-[#176ac8]"
              >
                {sar(positionValue / ratio)} SAR
              </span>,
            ],
          }))}
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   CAPITAL VS MARGIN
========================================================= */

function CapitalAndMarginExample() {
  return (
    <Panel
      title="Account Capital, Required Margin and Trading Risk"
      subtitle="Educational example using an account balance of $1,000"
      icon={<Wallet size={25} />}
      footer={
        <>
          This example is not a recommended
          deposit amount, leverage ratio or
          position size. Actual losses can differ
          because of slippage, price gaps and
          trading expenses.
        </>
      }
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-3 sm:p-4">
        {[
          {
            title: "Account Balance",
            value: "$1,000",
            sar: "3,750 SAR",
            color: "text-[#102747]",
          },
          {
            title: "Required Margin",
            value: "$400",
            sar: "1,500 SAR",
            color: "text-[#176ac8]",
          },
          {
            title: "Initial Free Margin",
            value: "$600",
            sar: "2,250 SAR",
            color: "text-[#102747]",
          },
          {
            title: "Loss From a $10 Adverse Move",
            value: "$100",
            sar: "375 SAR",
            color: "text-[#c34b45]",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="flex min-w-0 flex-col items-center rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 text-center sm:p-4"
          >
            <div className="flex min-h-[60px] items-center justify-center text-[11px] font-bold leading-5 text-slate-600 sm:min-h-[48px] sm:text-[13px]">
              {item.title}
            </div>

            <div className={`mt-2 text-[24px] font-black sm:text-[34px] ${item.color}`}>
              {item.value}
            </div>

            <div className="mt-auto pt-2 text-[12px] font-bold text-slate-500 sm:text-[14px]">
              {item.sar}
            </div>
          </div>
        ))}
      </div>

      <div className="mx-3 mb-3 rounded-xl border border-red-200 bg-red-50 p-3.5 sm:mx-4 sm:mb-4">
        <div className="flex items-center gap-2">
          <AlertTriangle
            size={22}
            className="shrink-0 text-[#c34b45]"
          />

          <div className="text-[13px] font-black text-[#c34b45]">
            Loss Equal to 10% of Account Balance
          </div>
        </div>

        <div className="mt-3 h-4 overflow-hidden rounded-lg bg-red-100">
          <div className="h-full w-[10%] rounded-lg bg-[#c34b45]" />
        </div>

        <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
          Based on a 0.10-lot position and
          hypothetical leverage of 1:100,
          before trading costs.
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   GOLD TRADING COSTS
========================================================= */

function GoldCostBreakdown() {
  const costs = [
    {
      icon: ArrowLeftRight,

      title: "Spread",

      description:
        "The difference between the bid and ask price of gold on the trading platform.",
    },
    {
      icon: CircleDollarSign,

      title: "Commission",

      description:
        "A separate execution charge that may apply when opening and closing positions.",
    },
    {
      icon: Moon,

      title: "Overnight Financing",

      description:
        "A financing adjustment applied when a position remains open beyond the daily rollover time.",
    },
    {
      icon: Wallet,

      title: "Currency Conversion",

      description:
        "Potential expenses when converting Saudi riyals into the trading account's base currency.",
    },
  ];

  return (
    <Panel
      title="The Main Costs of Gold Trading in Saudi Arabia"
      icon={<Coins size={25} />}
    >
      <InformationCards items={costs} />
    </Panel>
  );
}

/* =========================================================
   GOLD SPREAD EXAMPLE
========================================================= */

function GoldSpreadExample() {
  return (
    <Panel
      title="How to Calculate the Gold Spread Cost"
      subtitle="Hypothetical example using a 0.10-lot position"
      icon={<Calculator size={25} />}
      footer={
        <>
          The example assumes the displayed
          spread is available at execution.
          Spreads can widen during economic
          announcements or periods of reduced
          liquidity.
        </>
      }
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-4 sm:p-4">
        <div className="flex min-w-0 flex-col items-center justify-center rounded-xl border border-red-200 bg-red-50 p-3.5 text-center sm:p-5">
          <div className="text-[12px] font-black text-[#c34b45] sm:text-[14px]">
            Sell Price — Bid
          </div>

          <div className="mt-2 text-[19px] font-black text-[#102747] sm:text-[32px]">
            $4,000.00
          </div>
        </div>

        <div className="flex min-w-0 flex-col items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-center sm:p-5">
          <div className="text-[12px] font-black text-[#14876b] sm:text-[14px]">
            Buy Price — Ask
          </div>

          <div className="mt-2 text-[19px] font-black text-[#102747] sm:text-[32px]">
            $4,000.30
          </div>
        </div>
      </div>

      <div className="mx-3 mb-3 rounded-xl bg-[#102747] p-4 text-center sm:mx-4 sm:mb-4 sm:p-5">
        <div className="text-[12px] font-bold !text-white sm:text-[15px]">
          Spread Cost = Price Difference
          × Number of Ounces
        </div>

        <div className="mt-2 text-[24px] font-black text-[#e8bd64] sm:text-[34px]">
          $0.30 × 10 = $3
        </div>

        <div className="mt-2 text-[25px] font-black !text-white sm:text-[34px]">
          11.25 SAR
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   TOTAL TRADING COST EXAMPLE
========================================================= */

function TotalGoldCostExample() {
  const grossProfit = 100;

  const spread = 3;

  const commission = 0.70;

  const swap = 4;

  const totalCost =
    spread + commission + swap;

  const netProfit =
    grossProfit - totalCost;

  const rows = [
    {
      label: "Spread",
      value: spread,
    },
    {
      label: "Round-Trip Commission",
      value: commission,
    },
    {
      label: "Overnight Financing",
      value: swap,
    },
    {
      label: "Total Trading Cost",
      value: totalCost,
    },
  ];

  return (
    <Panel
      title="What Is the Actual Cost of a Gold Trade?"
      subtitle="Illustrative example including spread, commission and financing"
      icon={<Wallet size={25} />}
      footer={
        <>
          Gross profit is calculated before
          spread in this example. If profit
          is already calculated using actual
          execution prices, do not deduct
          the spread twice. These figures
          are not published rates from
          the featured brokers.
        </>
      }
    >
      <ComparisonTable
        headers={[
          "Cost Component",
          "Amount in USD",
          "Amount in SAR",
        ]}
        rows={rows.map((row) => ({
          label: row.label,

          values: [
            <span
              key="usd"
              className={`font-bold ${
                row.label === "Total Trading Cost"
                  ? "text-[#c34b45]"
                  : "text-[#102747]"
              }`}
            >
              {usd(row.value)}
            </span>,

            <span
              key="sar"
              className={`font-bold ${
                row.label === "Total Trading Cost"
                  ? "text-[#c34b45]"
                  : "text-[#102747]"
              }`}
            >
              {sar(row.value)} SAR
            </span>,
          ],
        }))}
      />

      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-4 sm:p-4">
        <div className="flex min-w-0 flex-col items-center justify-center rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 text-center sm:p-5">
          <div className="text-[11px] font-bold leading-6 text-slate-600 sm:text-[14px]">
            Gross Profit
          </div>

          <div className="mt-2 text-[25px] font-black text-[#102747] sm:text-[36px]">
            {usd(grossProfit)}
          </div>

          <div className="mt-1 text-[12px] font-bold text-slate-500 sm:text-[15px]">
            {sar(grossProfit)} SAR
          </div>
        </div>

        <div className="flex min-w-0 flex-col items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-center sm:p-5">
          <div className="text-[11px] font-bold leading-6 text-slate-600 sm:text-[14px]">
            Net Profit
          </div>

          <div className="mt-2 text-[25px] font-black text-[#14876b] sm:text-[36px]">
            {usd(netProfit)}
          </div>

          <div className="mt-1 text-[12px] font-bold text-[#14876b] sm:text-[15px]">
            {sar(netProfit)} SAR
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   GOLD TRADING HOURS IN SAUDI ARABIA
========================================================= */

function SaudiGoldTradingHours() {
  const sessions = [
    {
      name: "Tokyo Session",
      flag: "jp",
      country: "Japan",
      winter: "03:00 – 12:00",
      summer: "03:00 – 12:00",
      description: "Asian Trading Session",
    },
    {
      name: "London Session",
      flag: "gb",
      country: "United Kingdom",
      winter: "11:00 – 20:00",
      summer: "10:00 – 19:00",
      description: "European Trading Session",
    },
    {
      name: "New York Session",
      flag: "us",
      country: "United States",
      winter: "16:00 – 01:00",
      summer: "15:00 – 00:00",
      description: "American Trading Session",
    },
  ];

  return (
    <Panel
      title="Global Trading Sessions in Saudi Arabia Time"
      subtitle="Riyadh local time — UTC+3"
      icon={<Clock3 size={25} />}
      footer={
        <>
          These are conventional global forex
          session times, not the exact opening
          and closing times of a broker's gold
          contract. New York session end times
          of 00:00 or 01:00 refer to the next
          calendar day. Overlap periods can
          change temporarily when US and
          European daylight-saving transitions
          occur on different dates.
        </>
      }
    >
      <div className="space-y-3 p-3 sm:p-4">
        {sessions.map((session) => (
          <div
            key={session.name}
            className="overflow-hidden rounded-xl border border-[#dce6ef]"
          >
            <div className="flex items-center gap-3 bg-[#edf3f9] px-3 py-3">
              <CountryFlag
                code={session.flag}
                name={session.country}
              />

              <div className="min-w-0">
                <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                  {session.name}
                </div>

                <div className="text-[10px] text-slate-500 sm:text-[12px]">
                  {session.description}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 divide-x divide-slate-200 bg-white">
              <div className="min-w-0 p-3 text-center sm:p-4">
                <div className="text-[11px] font-bold text-slate-500 sm:text-[13px]">
                  Winter Schedule
                </div>

                <div className="mt-2 text-[14px] font-black text-[#102747] sm:text-[21px]">
                  {session.winter}
                </div>
              </div>

              <div className="min-w-0 p-3 text-center sm:p-4">
                <div className="text-[11px] font-bold text-slate-500 sm:text-[13px]">
                  Summer Schedule
                </div>

                <div className="mt-2 text-[14px] font-black text-[#176ac8] sm:text-[21px]">
                  {session.summer}
                </div>
              </div>
            </div>
          </div>
        ))}

        <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 sm:p-4">
          <div className="flex items-center gap-2">
            <Clock3
              size={22}
              className="shrink-0 text-amber-700"
            />

            <div className="text-[13px] font-black text-amber-900 sm:text-[15px]">
              London and New York Session Overlap
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 items-stretch gap-3">
            <div className="min-w-0 text-center">
              <div className="text-[11px] font-bold text-amber-800">
                Winter
              </div>

              <div className="mt-1 text-[16px] font-black text-amber-900 sm:text-[25px]">
                16:00 – 20:00
              </div>
            </div>

            <div className="min-w-0 text-center">
              <div className="text-[11px] font-bold text-amber-800">
                Summer
              </div>

              <div className="mt-1 text-[16px] font-black text-amber-900 sm:text-[25px]">
                15:00 – 19:00
              </div>
            </div>
          </div>

          <div className="mt-3 text-[11px] leading-6 text-amber-900 sm:text-[12px]">
            These overlap periods are often
            associated with greater market
            activity. Higher volatility does
            not necessarily mean lower risk
            or better trading results.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   BROKER ALARAB HISTORICAL GOLD RESEARCH
========================================================= */

function GoldResearchHighlight() {
  const hours = [
    {
      time: "16:00 – 17:00",
      range: 0.475,
    },
    {
      time: "17:00 – 18:00",
      range: 0.463,
    },
    {
      time: "18:00 – 19:00",
      range: 0.460,
    },
  ];

  return (
    <Panel
      title="Historical Gold Price Activity in Saudi Arabia"
      subtitle="Broker Alarab research — 2010 to 2025"
      icon={<BarChart3 size={25} />}
      footer={
        <>
          Historical averages are not expected
          returns, price forecasts or trading
          signals. The research measures average
          hourly high-low price ranges relative
          to opening prices.
        </>
      }
    >
      <div className="p-3.5 sm:p-5">
        <div className="flex items-center justify-center gap-3 rounded-xl bg-[#edf3f9] p-4">
          <CountryFlag
            code="sa"
            name="Saudi Arabia"
          />

          <div>
            <div className="text-[11px] font-bold text-slate-500 sm:text-[13px]">
              Historically Most Active Period
            </div>

            <div className="mt-1 text-[24px] font-black text-[#102747] sm:text-[32px]">
              16:00 – 19:00
            </div>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {hours.map((hour) => (
            <div key={hour.time}>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-[12px] font-bold text-[#102747] sm:text-[14px]">
                  {hour.time}
                </span>

                <span className="text-[15px] font-black text-[#176ac8] sm:text-[18px]">
                  {hour.range.toFixed(3)}%
                </span>
              </div>

              <div className="h-4 overflow-hidden rounded-md bg-[#edf3f9] sm:h-5">
                <div
                  className="h-full rounded-md bg-gradient-to-r from-[#176ac8] to-[#64b5f6]"
                  style={{
                    width: `${hour.range / 0.5 * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <Link
          href={LINKS.goldTradingHours}
          className="mt-5 !flex min-h-[45px] items-center justify-center gap-2 rounded-lg border border-[#cbdcec] bg-[#f8fafc] px-3 py-3 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:text-[13px]"
        >
          <BarChart3
            size={18}
            className="shrink-0"
          />

          View the Full Gold Trading Hours Study

          <ArrowRight
            size={16}
            className="shrink-0"
          />
        </Link>
      </div>
    </Panel>
  );
}

/* =========================================================
   SELECTED BROKER LOGOS
========================================================= */

function BrokerLogo({
  broker,
}: {
  broker: PreparedBroker;
}) {
  return (
    <div className="flex h-[90px] w-full min-w-0 items-center justify-center overflow-hidden rounded-xl bg-white px-1 sm:h-[105px] sm:px-2">
      {broker.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={broker.logo}
          alt={`${broker.displayName} logo`}
          loading="lazy"
          decoding="async"
          className="!m-0 block h-full w-full max-w-[235px] object-contain"
        />
      ) : (
        <span className="text-center text-[20px] font-black text-[#102747]">
          {broker.displayName}
        </span>
      )}
    </div>
  );
}

/* =========================================================
   FIRST COMMERCIAL PLACEMENT
   EXNESS — XS — EQUITI
========================================================= */

function FeaturedGoldBrokers({
  brokers,
}: {
  brokers: PreparedBroker[];
}) {
  if (brokers.length === 0) {
    return null;
  }

  return (
    <Panel
      title="International Brokers Offering Gold Trading"
      subtitle="Selected brokers from the Broker Alarab review directory"
      icon={<Coins size={26} />}
    >
      <div className="border-b border-amber-200 bg-amber-50 p-3 sm:p-4">
        <div className="flex items-start gap-2">
          <Info
            size={19}
            className="mt-1 shrink-0 text-amber-700"
          />

          <div className="text-[11px] leading-6 text-amber-900 sm:text-[12px]">
            Inclusion in this section does not
            establish Saudi regulatory authorization
            or eligibility to serve Saudi residents.
            Verify the relevant local permissions,
            legal entity and account eligibility
            before using registration links.
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-3 bg-[#f3f7fb] p-3 sm:p-4 lg:grid-cols-3">
        {brokers.map((broker) => (
          <div
            key={broker.id}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >
            <div className="flex min-w-0 items-center gap-3 lg:flex-col lg:gap-2">
              <div className="w-[53%] min-w-0 shrink-0 lg:w-full">
                <BrokerLogo broker={broker} />
              </div>

              <div className="min-w-0 flex-1 text-center">
                <div className="break-words text-[17px] font-black leading-6 text-[#102747] sm:text-[19px]">
                  {broker.displayName}
                </div>

                <div className="mt-1 text-[10px] text-slate-500 sm:text-[11px]">
                  Broker Alarab Rating
                </div>

                <div className="mt-2 flex items-center justify-center gap-1.5">
                  <Star
                    size={21}
                    className="shrink-0 fill-[#e5aa37] text-[#e5aa37]"
                  />

                  <span className="text-[29px] font-black leading-none text-[#102747] sm:text-[32px]">
                    {formatRating(broker.rating)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-2 text-center text-[11px] font-black leading-5 text-amber-800 sm:text-[12px]">
              <Coins
                size={17}
                className="shrink-0"
              />

              Gold and Metals Trading
            </div>

            <div className="mt-3 flex-1 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
              {broker.description}
            </div>

            <div className="mt-auto pt-4">
              <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className="!flex min-h-[45px] min-w-0 items-center justify-center gap-1.5 rounded-lg border border-[#cbdcec] px-2.5 py-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50"
                >
                  Read Review

                  <ArrowRight
                    size={15}
                    className="shrink-0"
                  />
                </Link>

                {hasValidReferral(broker) ? (
                  <a
                    href={`/go/${broker.slug}?type=real&source=${SLUG}`}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    aria-label={`Open an account with ${broker.displayName}, subject to verified authorization and eligibility`}
                    className="!flex min-h-[45px] min-w-0 items-center justify-center gap-1.5 rounded-lg bg-[#14876b] px-2.5 py-2 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#10735b]"
                  >
                    Open Account

                    <ExternalLink
                      size={14}
                      className="shrink-0"
                    />
                  </a>
                ) : (
                  <span className="flex min-h-[45px] items-center justify-center rounded-lg bg-slate-100 px-2 text-center text-[11px] font-bold text-slate-500">
                    Link Unavailable
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 p-3 sm:p-4">
        <div className="flex items-start gap-2">
          <Info
            size={17}
            className="mt-1 shrink-0 text-slate-400"
          />

          <div className="text-[10px] leading-6 text-slate-500 sm:text-[11px]">
            Commercial disclosure: Broker Alarab
            may receive compensation through
            affiliate links. These are selected
            commercial placements, not a ranking
            based on gold trading costs. Displayed
            ratings are overall broker ratings.
            Regulatory permissions, product
            availability and account conditions
            depend on the relevant legal entity
            and country of residence.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   SECOND COMMERCIAL PLACEMENT
========================================================= */

function GoldBrokersCTA() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl bg-gradient-to-r from-[#102747] via-[#173b60] to-[#165787] p-4 sm:p-6">
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 sm:h-16 sm:w-16">
          <Coins
            size={31}
            className="text-[#e8bd64] sm:h-10 sm:w-10"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-[16px] font-black leading-7 !text-white sm:text-[22px] sm:leading-9">
            Compare Gold Trading Brokers
            and Account Conditions
          </div>

          <div className="mt-1 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">
            Explore broker reviews, account
            structures, trading conditions
            and regulatory information before
            evaluating a gold trading account.
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 items-stretch gap-2.5 sm:grid-cols-2">
        <Link
          href={LINKS.bestGoldBrokers}
          className="!flex min-h-[48px] min-w-0 items-center justify-center gap-2 rounded-lg bg-[#e8bd64] px-3 py-3 text-center text-[12px] font-black !text-[#102747] !no-underline transition hover:bg-[#f1ce83] sm:text-[13px]"
        >
          <Coins
            size={18}
            className="shrink-0"
          />

          Best Gold Trading Brokers

          <ArrowRight
            size={16}
            className="shrink-0"
          />
        </Link>

        <Link
          href={LINKS.saudiBrokers}
          className="!flex min-h-[48px] min-w-0 items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-3 py-3 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-white/20 sm:text-[13px]"
        >
          <CountryFlag
            code="sa"
            name="Saudi Arabia"
            small
          />

          Best Forex Brokers in Saudi Arabia (Arabic)

          <ArrowRight
            size={16}
            className="shrink-0"
          />
        </Link>
      </div>
    </div>
  );
}

/* =========================================================
   SHORT-TERM VS LONGER-TERM TRADING COSTS
========================================================= */

function GoldHoldingCostComparison() {
  return (
    <Panel
      title="Intraday vs Longer-Term Gold Trading Costs"
      subtitle="Hypothetical positions of identical size"
      icon={<Scale size={25} />}
      footer={
        <>
          Examples assume a $3 spread cost,
          $0.70 round-trip commission and
          $4 per financing unit. Actual
          financing rates and rollover
          multipliers vary. Multiple intraday
          trades would generate additional
          execution costs.
        </>
      }
    >
      <ComparisonTable
        headers={[
          "Cost Component",
          "Intraday Position",
          "Position Held for 7 Financing Units",
        ]}
        rows={[
          {
            label: "Spread Cost",
            values: ["$3.00", "$3.00"],
          },
          {
            label: "Round-Trip Commission",
            values: ["$0.70", "$0.70"],
          },
          {
            label: "Overnight Financing",
            values: ["$0.00", "$28.00"],
          },
          {
            label: "Total Trading Cost",
            values: ["$3.70", "$31.70"],
          },
          {
            label: "Total Cost in SAR",
            values: [
              <span
                key="a"
                className="font-black text-[#102747]"
              >
                13.88 SAR
              </span>,

              <span
                key="b"
                className="font-black text-[#c34b45]"
              >
                118.88 SAR
              </span>,
            ],
          },
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   GOLD TRADING RISK CHECKLIST
========================================================= */

function GoldRiskChecklist() {
  const items = [
    {
      icon: Layers3,

      title: "Position Size",

      description:
        "Understand the contract size, number of ounces and financial exposure associated with each trade.",
    },
    {
      icon: AlertTriangle,

      title: "Leverage Risk",

      description:
        "Large positions relative to account equity can produce rapid and substantial losses.",
    },
    {
      icon: CalendarDays,

      title: "Economic Announcements",

      description:
        "Gold volatility and trading spreads may increase sharply around important economic releases.",
    },
    {
      icon: ShieldCheck,

      title: "Execution Risk",

      description:
        "Stop-loss orders do not necessarily guarantee execution at the requested price.",
    },
  ];

  return (
    <Panel
      title="Four Important Gold Trading Risks"
      icon={<AlertTriangle size={25} />}
    >
      <InformationCards
        items={items}
        warning
      />
    </Panel>
  );
}

/* =========================================================
   RELATED ARTICLES AND TOOLS
========================================================= */

function RelatedArticles() {
  const articles = [
    {
      title: "How to Trade Gold for Beginners",

      href: LINKS.goldBeginners,

      icon: BookOpen,
    },
    {
      title: "Gold Profit and Loss Calculation",

      href: LINKS.goldProfitLoss,

      icon: Calculator,
    },
    {
      title: "Gold Price Forecast 2027",

      href: LINKS.goldForecast,

      icon: TrendingUp,
    },
    {
      title: "How US Treasury Yields Affect Gold Prices",

      href: LINKS.treasuryYields,

      icon: Landmark,
    },
    {
      title: "Best Time to Trade Gold",

      href: LINKS.goldTradingHours,

      icon: Clock3,
    },
    {
      title: "Compare Forex Trading Accounts",

      href: LINKS.compareAccounts,

      icon: Scale,
    },
  ];

  return (
    <Panel
      title="Related Gold Trading Guides and Tools"
      icon={<Layers3 size={25} />}
    >
      <div className="grid grid-cols-1 items-stretch gap-2.5 p-3 sm:grid-cols-2 sm:p-4">
        {articles.map((article) => {
          const Icon = article.icon;

          return (
            <Link
              key={article.href}
              href={article.href}
              className="flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 !no-underline transition hover:border-[#176ac8] hover:bg-blue-50"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8]">
                <Icon size={22} />
              </span>

              <span className="min-w-0 flex-1 text-[12px] font-black leading-6 text-[#102747] sm:text-[13px]">
                {article.title}
              </span>

              <ArrowRight
                size={16}
                className="shrink-0 text-[#176ac8]"
              />
            </Link>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   SAUDI ACCOUNT OPENING GUIDE
========================================================= */

function SaudiAccountGuideCTA() {
  return (
    <Link
      href={LINKS.openSaudiAccount}
      className="!my-5 flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 !no-underline transition hover:border-[#176ac8] hover:bg-blue-50 sm:p-4"
    >
      <CountryFlag
        code="sa"
        name="Saudi Arabia"
      />

      <div className="min-w-0 flex-1">
        <div className="text-[13px] font-black leading-6 text-[#102747] sm:text-[15px]">
          Opening a Forex Account in Saudi Arabia
        </div>

        <div className="mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">
          Explore account requirements,
          identity verification and
          regulatory checks.
        </div>
      </div>

      <ArrowRight
        size={18}
        className="shrink-0 text-[#176ac8]"
      />
    </Link>
  );
}

/* =========================================================
   GOLD MARKET TOOLS
========================================================= */

function GoldMarketTools() {
  const tools = [
    {
      title: "Economic Calendar",

      description:
        "Monitor economic releases that may influence gold prices.",

      href: LINKS.economicCalendar,

      icon: CalendarDays,
    },
    {
      title: "US Treasury Yields and Gold",

      description:
        "Understand how bond yields can influence gold market conditions.",

      href: LINKS.treasuryYields,

      icon: Landmark,
    },
  ];

  return (
    <div className="!my-5 grid grid-cols-1 items-stretch gap-2.5 sm:grid-cols-2">
      {tools.map((tool) => {
        const Icon = tool.icon;

        return (
          <Link
            key={tool.href}
            href={tool.href}
            className="flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 !no-underline transition hover:bg-blue-50"
          >
            <Icon
              size={27}
              className="shrink-0 text-[#176ac8]"
            />

            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-black leading-6 text-[#102747]">
                {tool.title}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-500">
                {tool.description}
              </div>
            </div>

            <ArrowRight
              size={17}
              className="shrink-0 text-[#176ac8]"
            />
          </Link>
        );
      })}
    </div>
  );
}

/* =========================================================
   OFFICIAL REFERENCES
========================================================= */

function ArticleReferences() {
  const sources = [
    {
      name: "Saudi Capital Market Authority (CMA)",

      description:
        "Official regulatory warnings and information concerning unauthorized securities activities.",

      url:
        "https://cma.gov.sa/en/MediaCenter/PR/Pages/FOREX_en.aspx",
    },
    {
      name: "Saudi Central Bank (SAMA)",

      description:
        "Official foreign exchange rates for the Saudi riyal.",

      url:
        "https://www.sama.gov.sa/en-US/Currency/FinExc/pages/currency.aspx",
    },
  ];

  return (
    <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 sm:p-4">
      <div className="mb-3 flex items-center gap-2 text-[13px] font-black text-[#102747] sm:text-[15px]">
        <Info
          size={19}
          className="shrink-0 text-[#176ac8]"
        />

        Official References
      </div>

      <div className="space-y-3">
        {sources.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-w-0 items-start gap-2 !no-underline"
          >
            <ExternalLink
              size={15}
              className="mt-1 shrink-0 text-[#176ac8]"
            />

            <div className="min-w-0">
              <div className="text-[12px] font-black leading-6 text-[#176ac8]">
                {source.name}
              </div>

              <div className="text-[11px] leading-6 text-slate-600">
                {source.description}
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "How can I trade gold online in Saudi Arabia?",

    answer:
      "Online gold trading through forex brokers commonly involves contracts for difference based on XAU/USD. Before opening an account, verify the broker's authorization to provide the relevant services in Saudi Arabia, then examine contract specifications, margin requirements, trading costs and financial risks.",
  },
  {
    question:
      "How much money do I need to start trading gold in Saudi Arabia?",

    answer:
      "There is no universal minimum amount. Deposit requirements and required margin vary by broker, contract size, account type and leverage. A low margin requirement does not mean that a small account balance is sufficient to withstand gold price fluctuations or trading expenses.",
  },
  {
    question:
      "How much is 0.01 lot of gold worth?",

    answer:
      "If one standard gold lot represents 100 troy ounces, a 0.01-lot position represents exposure to one ounce. A $1 gold price movement would therefore produce a gross profit or loss of $1, equivalent to approximately 3.75 SAR before costs. Actual contract sizes should be verified with the broker.",
  },
  {
    question:
      "Is gold CFD trading legal in Saudi Arabia?",

    answer:
      "The relevant regulatory requirements depend on the product and the entity providing the service. Saudi authorities warn against dealing with unauthorized financial service providers. An international license does not automatically establish permission to offer gold CFDs or other financial services in Saudi Arabia.",
  },
  {
    question:
      "What is the best time to trade gold in Saudi Arabia?",

    answer:
      "Broker Alarab's historical gold research covering 2010 to 2025 identified relatively high average hourly price ranges between 16:00 and 19:00 Saudi Arabia time. These historical patterns measure volatility rather than profitability. Actual trading hours and execution conditions vary by broker.",
  },
  {
    question:
      "Do gold trading brokers charge overnight financing fees?",

    answer:
      "Many gold CFD brokers apply overnight financing adjustments when positions remain open beyond the scheduled daily rollover. Rates may vary according to position direction, contract specifications, account type and holding duration. Traders should review the current financing schedule before estimating their costs.",
  },
  {
    question:
      "How do I calculate gold trading profits in Saudi riyals?",

    answer:
      "For a gold CFD quoted in US dollars, calculate the signed price difference between entry and exit, multiply it by the number of ounces, and account for any trading costs not already reflected in execution prices. Convert the resulting amount into Saudi riyals using the applicable exchange rate. Educational estimates can use 3.75 SAR per US dollar.",
  },
];

/* =========================================================
   FAQ STRUCTURED DATA
========================================================= */

function FAQStructuredData() {
  const schema = {
    "@context": "https://schema.org",

    "@type": "FAQPage",

    mainEntity: FAQs.map((faq) => ({
      "@type": "Question",

      name: faq.question,

      acceptedAnswer: {
        "@type": "Answer",

        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(
          schema
        ).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function GoldTradingSaudiPage() {
  const brokers =
    await getSelectedBrokers();

  return (
    <ArticleLayout
      language="en"
      slug={SLUG}
      title={ARTICLE.titleMain}
      titleHighlight={ARTICLE.titleHighlight}
      description={ARTICLE.description}
      category={CATEGORY}
      categoryHref={CATEGORY_HREF}
      subcategory={ARTICLE.subcategory}
      articleType={ARTICLE.articleType}
      breadcrumbTitle={ARTICLE.breadcrumb}
      author={ARTICLE.author}
      published={ARTICLE.published}
      modified={ARTICLE.modified}
      heroImage={HERO_IMAGE}
      heroImageAlt={ARTICLE.heroAlt}
      heroImageCaption={ARTICLE.heroCaption}
      contents={contents}
      structuredData={
        <>
          <ArticleStructuredData
            config={ARTICLE_SEO}
          />

          <FAQStructuredData />
        </>
      }
      introduction={
        <>
          <Paragraph>
            Gold is a closely followed
            financial instrument among
            traders in Saudi Arabia,
            particularly because of its
            relationship with global
            financial markets, US monetary
            policy, inflation and movements
            in the US dollar.
          </Paragraph>

          <Paragraph>
            Forex and CFD trading platforms
            provide exposure to changes in
            the price of gold without
            requiring traders to purchase
            or store physical metal.
            However, understanding gold
            trading requires more than
            forecasting price direction.
          </Paragraph>

          <Paragraph>
            This Broker Alarab guide explains{" "}
            <Strong>
              how gold trading works in
              Saudi Arabia
            </Strong>
            , including XAU/USD contract
            sizes, margin requirements,
            trading costs, regulatory
            considerations and practical
            calculations in US dollars
            and Saudi riyals.
          </Paragraph>
        </>
      }
    >

      {/* =================================================
          SECTION 01
      ================================================= */}

      <ArticleSection
        id="gold-trading-saudi"
        eyebrow="Gold Trading Fundamentals"
        title="What Is Gold Trading in Saudi Arabia?"
      >
        <Paragraph>
          Gold trading through online
          forex brokers commonly involves
          contracts for difference, or CFDs,
          that track the price of gold
          against the US dollar under the
          symbol XAU/USD.
        </Paragraph>

        <Paragraph>
          XAU represents gold, while USD
          represents the US dollar. The
          displayed price generally reflects
          the value of one troy ounce of
          gold in dollars, according to
          the broker's instrument specifications.
        </Paragraph>

        <GoldQuoteIllustration />

        <Paragraph>
          When trading gold CFDs, traders
          do not obtain ownership of the
          underlying metal. Instead, their
          financial result depends on
          movements in the quoted price,
          trade direction, position size
          and applicable trading costs.
        </Paragraph>

        <Paragraph>
          For a broader introduction
          to the instrument, see our guide
          on{" "}
          <InternalLink href={LINKS.goldBeginners}>
            how to trade gold for beginners
          </InternalLink>
          .
        </Paragraph>

        <Note title="Gold Trading Is Different From Physical Gold Ownership">
          A gold CFD provides price
          exposure without transferring
          ownership of physical gold.
          This article focuses exclusively
          on gold trading through forex
          and CFD brokers.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 02
      ================================================= */}

      <ArticleSection
        id="gold-trading-methods"
        eyebrow="Gold Trading Methods"
        title="Ways to Trade Gold Through Forex Brokers"
      >
        <Paragraph>
          Gold CFD platforms typically
          allow traders to establish long
          or short positions, subject to
          the product's trading conditions.
          This creates exposure to both
          rising and falling gold prices,
          with the potential for losses
          in either direction.
        </Paragraph>

        <BuySellGold />

        <SubHeading>
          Intraday Gold Trading
        </SubHeading>

        <Paragraph>
          Intraday trading involves
          opening and closing positions
          within relatively short periods.
          Positions closed before the
          broker's rollover cutoff may
          avoid conventional overnight
          financing charges, although
          frequent trading can increase
          spreads and commission expenses.
        </Paragraph>

        <SubHeading>
          Swing Trading and Longer Holding Periods
        </SubHeading>

        <Paragraph>
          Gold positions may also be held
          for several days or weeks.
          In this case, overnight financing,
          changes in margin requirements
          and exposure to economic news
          become increasingly important.
        </Paragraph>

        <SubHeading>
          Gold Trading Platforms
        </SubHeading>

        <Paragraph>
          Forex brokers may offer platforms
          such as MetaTrader 4, MetaTrader 5
          or proprietary trading applications.
          These platforms allow traders to
          view gold prices, examine contract
          specifications and manage orders.
        </Paragraph>

        <Paragraph>
          Demo accounts can help users
          understand platform features and
          contract sizes without immediately
          exposing real capital to market
          risk. Demo execution conditions
          may differ from those on live accounts.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 03
      ================================================= */}

      <ArticleSection
        id="gold-trading-regulation"
        eyebrow="Saudi Financial Regulation"
        title="Is Gold Trading Legal in Saudi Arabia?"
      >
        <Paragraph>
          Financial services and securities
          activities in Saudi Arabia are
          subject to the applicable
          regulatory framework. Saudi
          authorities have issued warnings
          concerning unauthorized providers
          of forex and securities-related
          services.
        </Paragraph>

        <Paragraph>
          International forex brokers may
          hold licenses from overseas
          financial regulators. However,
          an overseas license does not
          automatically establish authorization
          to provide financial services
          within Saudi Arabia.
        </Paragraph>

        <LicenseChecklist />

        <Paragraph>
          Saudi residents should identify
          the specific legal entity offering
          the account, verify its regulatory
          permissions and establish whether
          it is authorized to provide the
          relevant product in the Kingdom.
        </Paragraph>

        <Paragraph>
          Our dedicated guide on{" "}
          <InternalLink href={LINKS.saudiForexLegal}>
            whether forex trading is legal
            in Saudi Arabia
          </InternalLink>{" "}
          explains the regulatory context
          in greater detail. Additional
          information is available through
          Broker Alarab's{" "}
          <InternalLink href={LINKS.licenses}>
            financial regulator and license directory
          </InternalLink>
          .
        </Paragraph>

        <SaudiAccountGuideCTA />

        <WarningBox title="International Regulation Does Not Equal Saudi Authorization">
          A broker's international license,
          availability of online registration
          or support for Saudi customers
          does not independently establish
          the required local regulatory
          permissions. Confirm authorization
          through the relevant official
          authorities before registering.
        </WarningBox>
      </ArticleSection>

      {/* =================================================
          SECTION 04
      ================================================= */}

      <ArticleSection
        id="how-to-trade-gold"
        eyebrow="XAU/USD Contract Specifications"
        title="How to Trade Gold and Calculate XAU/USD Lot Sizes"
      >
        <Paragraph>
          Gold positions are commonly
          measured in lots. A standard
          gold contract often represents
          100 troy ounces, although
          specifications may differ
          depending on the broker and
          trading instrument.
        </Paragraph>

        <GoldLotSizeTable />

        <SubHeading>
          How to Check Gold Contract Specifications
        </SubHeading>

        <Paragraph>
          On desktop MetaTrader platforms,
          traders can usually open Market
          Watch, select the relevant gold
          symbol and review its Specification
          window. Important fields include
          contract size, minimum trade size,
          tick value and financing conditions.
        </Paragraph>

        <SubHeading>
          Calculating Gold Trading Profits in Saudi Riyals
        </SubHeading>

        <Paragraph>
          Assume a 0.10-lot gold position
          with a contract size of 100 ounces
          per standard lot. The position
          represents exposure to 10 ounces.
          A price movement of $10 per ounce
          produces a gross profit or loss
          of $100, equivalent to approximately
          375 SAR at the illustrative
          exchange rate.
        </Paragraph>

        <GoldProfitLossChart />

        <Paragraph>
          For additional examples involving
          different lot sizes, price movements
          and stop-loss distances, see our{" "}
          <InternalLink href={LINKS.goldProfitLoss}>
            gold profit and loss calculation guide
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 05
      ================================================= */}

      <ArticleSection
        id="gold-trading-capital"
        eyebrow="Trading Capital and Margin"
        title="How Much Money Do You Need to Trade Gold in Saudi Arabia?"
      >
        <Paragraph>
          The minimum deposit required
          to open a trading account is
          different from the margin needed
          to establish a gold position.
          Both figures also differ from
          the capital necessary to absorb
          potential market losses.
        </Paragraph>

        <Paragraph>
          Leverage allows traders to
          establish positions with a
          notional value greater than
          their account balance. Required
          margin represents the collateral
          allocated to the position.
        </Paragraph>

        <GoldMarginComparison />

        <Paragraph>
          In the hypothetical example,
          a gold position with a notional
          value of $40,000 requires $400
          in margin at a leverage ratio
          of 1:100. This does not mean
          the potential loss is limited
          to the margin amount.
        </Paragraph>

        <CapitalAndMarginExample />

        <Paragraph>
          Broker Alarab's{" "}
          <InternalLink href={LINKS.marginCalculator}>
            trading margin calculator
          </InternalLink>{" "}
          can help estimate margin
          requirements using the relevant
          instrument specifications and
          applicable leverage conditions.
        </Paragraph>

        <Note title="A Low Minimum Deposit Does Not Establish Suitable Trading Capital">
          A broker may allow an account
          to be opened with a small
          deposit. Gold price fluctuations
          can nevertheless produce losses
          that are substantial relative
          to that balance. There is no
          universal deposit amount that
          guarantees successful or safe
          gold trading.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 06
      ================================================= */}

      <ArticleSection
        id="gold-trading-costs"
        eyebrow="Gold Trading Fees"
        title="What Are the Costs of Gold Trading in Saudi Arabia?"
      >
        <Paragraph>
          Gold trading costs depend on
          the broker, account structure,
          position size, execution prices
          and the duration of the trade.
          The advertised spread alone
          does not represent the total
          cost of trading gold.
        </Paragraph>

        <GoldCostBreakdown />

        <SubHeading>
          1. Gold Spreads
        </SubHeading>

        <Paragraph>
          The spread is the difference
          between the bid and ask price.
          Its approximate monetary cost
          can be calculated by multiplying
          the quoted price difference
          by the number of ounces
          represented by the position.
        </Paragraph>

        <GoldSpreadExample />

        <SubHeading>
          2. Trading Commissions
        </SubHeading>

        <Paragraph>
          Some account structures include
          execution costs primarily within
          the spread, while others charge
          a separate commission. Traders
          should confirm whether commissions
          apply per side or on a complete
          round-trip transaction.
        </Paragraph>

        <SubHeading>
          3. Gold Overnight Financing Fees
        </SubHeading>

        <Paragraph>
          Positions held beyond the broker's
          daily rollover cutoff may incur
          financing charges or credits.
          Applicable rates can change
          according to market funding
          conditions, position direction
          and contract specifications.
        </Paragraph>

        <Paragraph>
          Read our guide on{" "}
          <InternalLink href={LINKS.swapFees}>
            forex swap fees and overnight
            financing calculations
          </InternalLink>{" "}
          to understand the underlying
          principles. Gold contracts may
          use different financing schedules
          and calculation methods from
          currency pairs.
        </Paragraph>

        <SubHeading>
          4. Saudi Riyal Currency Conversion Costs
        </SubHeading>

        <Paragraph>
          Saudi residents using a
          USD-denominated account may
          encounter currency conversion
          expenses when depositing or
          withdrawing funds. The official
          exchange rate provides a useful
          reference, but the actual amount
          received can depend on payment
          providers and banking charges.
        </Paragraph>

        <TotalGoldCostExample />

        <Paragraph>
          You can explore different
          account structures through our{" "}
          <InternalLink href={LINKS.compareAccounts}>
            trading account comparison directory
          </InternalLink>
          . Confirm current gold-specific
          trading costs directly with the
          relevant broker.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 07
      ================================================= */}

      <ArticleSection
        id="gold-trading-hours"
        eyebrow="Global Market Sessions"
        title="Best Times to Trade Gold in Saudi Arabia"
      >
        <Paragraph>
          Gold CFDs are commonly available
          during most weekday trading
          hours, subject to broker-specific
          maintenance breaks, market
          holidays and weekly opening
          and closing schedules.
        </Paragraph>

        <Paragraph>
          Saudi Arabia remains on UTC+3
          throughout the year. However,
          trading sessions in London
          and New York shift relative to
          Saudi local time when daylight-saving
          schedules change.
        </Paragraph>

        <SaudiGoldTradingHours />

        <SubHeading>
          What Does Historical Gold Market Data Show?
        </SubHeading>

        <Paragraph>
          Broker Alarab's historical gold
          research covering 2010 to 2025
          identified the period from
          16:00 to 19:00 Saudi Arabia time
          as particularly active based
          on average hourly price ranges
          among hours with adequate samples.
        </Paragraph>

        <GoldResearchHighlight />

        <Paragraph>
          These results describe historical
          volatility rather than the
          profitability of a particular
          trading strategy. Higher price
          activity can also introduce
          greater execution and market risk.
        </Paragraph>

        <Paragraph>
          Use our{" "}
          <InternalLink href={LINKS.marketHours}>
            global market hours tool
          </InternalLink>{" "}
          to review international trading
          sessions in the relevant local
          time zone.
        </Paragraph>

        <SubHeading>
          Which Economic Events Affect Gold Prices?
        </SubHeading>

        <Paragraph>
          Federal Reserve decisions,
          inflation reports, US employment
          data, movements in the US dollar
          and changes in Treasury yields
          can influence gold market
          conditions. Unexpected economic
          results may produce rapid
          changes in price and volatility.
        </Paragraph>

        <GoldMarketTools />
      </ArticleSection>

      {/* =================================================
          SECTION 08
      ================================================= */}

      <ArticleSection
        id="gold-trading-brokers"
        eyebrow="Gold Trading Brokers"
        title="Comparing Gold Trading Brokers and Account Conditions"
      >
        <Paragraph>
          When comparing gold brokers,
          examine XAU/USD contract
          specifications separately from
          the broker's general forex
          conditions. Gold spreads,
          commissions, financing rates
          and margin rules can differ
          significantly from those
          applied to currency pairs.
        </Paragraph>

        <Paragraph>
          Regulatory authorization,
          product availability, legal
          entity, execution conditions
          and client protection arrangements
          are also important considerations
          for Saudi residents.
        </Paragraph>

        <FeaturedGoldBrokers
          brokers={brokers}
        />

        <SubHeading>
          What Should You Check Before Opening an Account?
        </SubHeading>

        <div className="!my-5 space-y-2.5">
          {[
            "Local regulatory authorization and permitted financial activities.",
            "The exact legal entity issuing the trading account.",
            "Gold contract size and minimum position size.",
            "Current XAU/USD spreads and commissions.",
            "Gold-specific leverage and margin requirements.",
            "Overnight financing rates and rollover multipliers.",
            "Deposit, withdrawal and currency conversion costs.",
          ].map((item) => (
            <div
              key={item}
              className="flex items-start gap-2.5 rounded-lg border border-[#dce6ef] bg-[#f8fafc] p-3"
            >
              <CheckCircle2
                size={19}
                className="mt-0.5 shrink-0 text-[#14876b]"
              />

              <span className="text-[12px] font-bold leading-6 text-[#102747] sm:text-[13px]">
                {item}
              </span>
            </div>
          ))}
        </div>

        <GoldBrokersCTA />

        <Paragraph>
          The lowest advertised spread
          does not necessarily establish
          the lowest total trading cost.
          A broker with relatively low
          execution expenses may have
          higher overnight financing
          charges, affecting longer-term
          positions differently.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 09
      ================================================= */}

      <ArticleSection
        id="gold-trading-costs-and-risk"
        eyebrow="Cost Management and Trading Risk"
        title="Managing Gold Trading Costs and Risks"
      >
        <Paragraph>
          The cost structure of a gold
          trading account can affect
          intraday and longer-term
          strategies differently.
          Financing charges become
          more significant when
          positions remain open across
          multiple rollover periods.
        </Paragraph>

        <GoldHoldingCostComparison />

        <Paragraph>
          In this hypothetical comparison,
          a position closed before
          rollover costs $3.70 in
          spread and commissions.
          An otherwise identical position
          held across seven financing
          units costs $31.70 when
          overnight charges are included.
        </Paragraph>

        <SubHeading>
          Understanding Gold Leverage and Market Risk
        </SubHeading>

        <Paragraph>
          Gold can experience significant
          price fluctuations during short
          periods. When a position is
          large relative to account
          equity, even a relatively small
          adverse movement can produce
          substantial losses.
        </Paragraph>

        <GoldRiskChecklist />

        <Paragraph>
          Our guide to the{" "}
          <InternalLink href={LINKS.leverageRisk}>
            risks of high leverage in forex trading
          </InternalLink>{" "}
          explains the relationship between
          financial exposure, margin
          requirements and potential
          forced position closures.
        </Paragraph>

        <Note title="Consider Total Costs Rather Than One Individual Fee">
          Closing and reopening positions
          solely to avoid overnight financing
          may create additional spreads,
          commissions, slippage and market
          exposure risks. Compare all relevant
          costs rather than focusing on
          a single charge.
        </Note>

        <SubHeading>
          Broker Alarab's Conclusion
        </SubHeading>

        <Paragraph>
          Gold trading in Saudi Arabia
          requires an understanding of
          the relevant regulatory framework,
          product specifications, trading
          expenses and financial risks.
          Low spreads and high available
          leverage are not sufficient
          indicators of account suitability.
        </Paragraph>

        <Paragraph>
          Broker Alarab provides
          educational guides, broker
          reviews and comparison resources
          to help traders understand these
          differences. Economic research
          and our{" "}
          <InternalLink href={LINKS.goldForecast}>
            gold price forecast for 2027
          </InternalLink>{" "}
          can provide additional market
          context, but cannot guarantee
          future price movements.
        </Paragraph>

        <RelatedArticles />
      </ArticleSection>

      {/* =================================================
          SECTION 10
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Frequently Asked Questions About Gold Trading in Saudi Arabia"
      >
        <div className="space-y-3">
          {FAQs.map((faq) => (
            <FAQItem
              key={faq.question}
              question={faq.question}
            >
              {faq.answer}
            </FAQItem>
          ))}
        </div>

        <ArticleReferences />

        <div className="!my-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 sm:p-4">
          <AlertTriangle
            size={22}
            className="mt-1 shrink-0 text-amber-700"
          />

          <div className="text-[11px] leading-6 text-amber-900 sm:text-[12px] sm:leading-7">
            <strong>Risk Disclaimer:</strong>{" "}

            All price, leverage, spread,
            commission and financing
            calculations in this article
            are hypothetical educational
            examples unless identified
            as historical research.
            They do not represent live
            market quotes or actual
            offers from the featured
            brokers. Leveraged gold
            CFD trading involves significant
            financial risk and may result
            in losses of some or all
            invested capital, or more
            where applicable protections
            do not prevent negative balances.
            Broker Alarab does not provide
            brokerage services. Commercial
            listings do not constitute
            confirmation of Saudi
            regulatory authorization or
            a recommendation to open
            a trading account.
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}

/* =========================================================
   END ARTICLE
========================================================= */