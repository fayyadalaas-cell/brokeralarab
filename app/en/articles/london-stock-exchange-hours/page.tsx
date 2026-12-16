import type { ReactNode } from "react";
import Link from "next/link";

import {
  ArrowRight,
  ArrowLeftRight,
  Clock3,
  CalendarDays,
  Landmark,
  Globe2,
  BarChart3,
  TrendingUp,
  TrendingDown,
  Building2,
  ShieldCheck,
  AlertTriangle,
  Info,
  ExternalLink,
  Layers3,
  Wallet,
  Calculator,
  CheckCircle2,
  BookOpen,
  Coins,
  ChartNoAxesCombined,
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
   LONDON STOCK EXCHANGE
   ENGLISH ARTICLE
========================================================= */

export const revalidate = 3600;

const SLUG = "london-stock-exchange-hours";

const HERO_IMAGE =
  "/articles/london-stock-exchange-hours.webp";

const CATEGORY = "Markets & Economy";

const CATEGORY_HREF =
  "/en/articles/category/markets-economy";

const ARTICLE = {
  title:
    "London Stock Exchange: Trading Hours and Indices",

  seoTitle:
    "London Stock Exchange Hours and Indices",

  shortTitle:
    "London Stock Exchange Hours",

  titleMain:
    "London Stock Exchange",

  titleHighlight:
    "Trading Hours and Major Indices",

  description:
    "Discover London Stock Exchange trading hours across international time zones, the 2027 market holiday calendar, major FTSE indices, British stocks and the difference between the LSE and London forex session.",

  subcategory: CATEGORY,

  articleType:
    "Global Stock Market Guide",

  breadcrumb:
    "London Stock Exchange",

  author:
    "Broker Alarab Editorial Team",

  published:
    "2026-12-16",

  modified:
    "2026-12-16",

  heroAlt:
    "London Stock Exchange trading hours, British stocks and FTSE equity market indices",

  heroCaption:
    "The London Stock Exchange connects domestic and international companies with global capital markets across a wide range of economic sectors.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  londonForex:
    "/en/articles/london-forex-session",

  newYorkForex:
    "/en/articles/new-york-forex-session",

  usStockMarket:
    "/en/articles/us-stock-market-hours",

  forexMarketHours:
    "/en/articles/forex-market-hours",

  marketHours:
    "/en/tools/market-hours",

  economicCalendar:
    "/en/tools/economic-calendar",

  interestRates:
    "/en/interest-rates",

  indicesBrokers:
    "/en/best-brokers/indices",

  brokers:
    "/en/brokers",

  compareAccounts:
    "/en/compare-accounts",

  licenses:
    "/en/licenses",

  swapFees:
    "/en/articles/forex-swap-fees-calculation",

  leverageRisk:
    "/en/articles/high-leverage-trading-risks",
};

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
    "London Stock Exchange",
    "LSE",
    "FTSE 100",
    "FTSE 250",
    "UK Stock Market",
    "Trading Hours",
    "Global Stock Exchanges",
  ],

  keywords: [
    "London Stock Exchange trading hours",
    "London Stock Exchange opening time",
    "London Stock Exchange closing time",
    "London stock market hours",
    "UK stock market trading hours",
    "London Stock Exchange hours EST",
    "London Stock Exchange hours New York",
    "London Stock Exchange hours Malaysia",
    "London Stock Exchange hours Indonesia",
    "London Stock Exchange hours Thailand",
    "London Stock Exchange hours Singapore",
    "London Stock Exchange hours India",
    "London Stock Exchange holidays 2027",
    "FTSE 100 trading hours",
    "FTSE 250 index",
    "FTSE All-Share index",
    "UK100 trading",
    "British stock market indices",
    "London forex session vs stock exchange",
    "UK stock market opening hours",
    "London Stock Exchange daylight saving",
    "British stocks trading",
  ],

  about: [
    {
      "@type": "Thing",
      name: "London Stock Exchange",
    },
    {
      "@type": "Thing",
      name: "FTSE 100 Index",
    },
    {
      "@type": "Thing",
      name: "FTSE 250 Index",
    },
    {
      "@type": "Thing",
      name: "United Kingdom Stock Market",
    },
    {
      "@type": "Thing",
      name: "Financial Market Trading Hours",
    },
    {
      "@type": "Thing",
      name: "Bank of England",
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
    id: "what-is-london-stock-exchange",
    label: "What Is the London Stock Exchange?",
  },
  {
    id: "london-stock-exchange-hours",
    label: "London Stock Exchange Opening and Closing Hours",
  },
  {
    id: "london-stock-exchange-international-times",
    label: "London Stock Exchange Hours Around the World",
  },
  {
    id: "london-stock-exchange-holidays",
    label: "Daylight Saving and 2027 Market Holidays",
  },
  {
    id: "london-stock-exchange-indices",
    label: "Major London Stock Exchange Indices",
  },
  {
    id: "major-british-stocks",
    label: "Major British Stocks and Listed Companies",
  },
  {
    id: "lse-vs-forex-session",
    label: "London Stock Exchange vs Forex Sessions",
  },
  {
    id: "how-to-trade-uk-indices",
    label: "How to Trade British Stocks and Indices",
  },
  {
    id: "economic-factors",
    label: "Economic Factors Affecting UK Stocks",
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
      width={small ? 26 : 42}
      height={small ? 18 : 28}
      loading="lazy"
      decoding="async"
      className={`!m-0 block shrink-0 object-contain ${
        small
          ? "h-[18px] w-[26px]"
          : "h-[28px] w-[42px]"
      }`}
    />
  );
}

/* =========================================================
   RESPONSIVE COMPARISON TABLE
========================================================= */

type ComparisonRow = {
  label: ReactNode;
  values: ReactNode[];
};

function ComparisonTable({
  headers,
  rows,
  compactMobile,
}: {
  headers: string[];
  rows: ComparisonRow[];
  compactMobile?: "hours" | "holidays" | "stocks";
}) {
  const mobileHeaders =
    compactMobile === "hours"
      ? ["Country / City", "UK Summer", "UK Winter"]
      : compactMobile === "holidays"
        ? ["Date", "Holiday", "Status"]
        : ["Company", "Ticker", "Sector"];

  const mobileColumns =
    compactMobile === "hours"
      ? "grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)]"
      : compactMobile === "holidays"
        ? "grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,0.85fr)]"
        : "grid-cols-[minmax(0,1.1fr)_minmax(0,0.7fr)_minmax(0,1.2fr)]";

  return (
    <>
      {/* DESKTOP — UNCHANGED */}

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
                  className="break-words border-b border-[#dce6ef] px-2.5 py-3 text-center text-[12px] font-black leading-6 text-[#102747]"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr
                key={index}
                className={`border-b border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f8fafc]"
                }`}
              >
                <th
                  scope="row"
                  className="break-words px-2.5 py-3.5 text-center text-[12px] font-black leading-6 text-[#102747]"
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

      {/* COMPACT MOBILE TABLE */}

      {compactMobile ? (
        <div
          dir="ltr"
          role="table"
          className="w-full overflow-hidden md:hidden"
        >
          {/* MOBILE HEADERS */}

          <div
            role="row"
            className={`grid ${mobileColumns} items-center gap-1 border-b border-[#dce6ef] bg-[#edf3f9] px-2 py-2.5`}
          >
            {mobileHeaders.map((header, index) => (
              <div
                key={header}
                role="columnheader"
                className={`min-w-0 break-words text-[11px] font-black leading-5 text-[#102747] ${
                  index === 0
                    ? "text-left"
                    : "text-center"
                }`}
              >
                {header}
              </div>
            ))}
          </div>

          {/* MOBILE ROWS */}

          {rows.map((row, index) => {
            const values =
              compactMobile === "hours" ||
              compactMobile === "holidays"
                ? row.values.slice(1)
                : row.values;

            return (
              <div
                key={index}
                role="row"
                className={`grid ${mobileColumns} items-center gap-1 border-b border-slate-200 px-2 py-3 last:border-b-0 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f8fafc]"
                }`}
              >
                {/* FIRST COLUMN */}

                <div
                  role="rowheader"
                  className="min-w-0 break-words text-left text-[11px] font-black leading-5 text-[#102747]"
                >
                  {row.label}

                  {(compactMobile === "hours" ||
                    compactMobile === "holidays") && (
                    <div className="mt-1 break-words text-[10px] font-medium leading-4 text-slate-500">
                      {row.values[0]}
                    </div>
                  )}
                </div>

                {/* SECOND AND THIRD COLUMNS */}

                {values.map((value, i) => (
                  <div
                    key={i}
                    role="cell"
                    className={`min-w-0 break-words text-center text-[11px] font-bold leading-5 text-[#102747] ${
                      compactMobile === "hours"
                        ? "whitespace-normal tabular-nums"
                        : ""
                    }`}
                  >
                    {value}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      ) : (
        /* ORIGINAL MOBILE CARDS — OTHER TABLES */

        <div
          dir="ltr"
          className="space-y-2.5 bg-[#f3f7fb] p-3 md:hidden"
        >
          {rows.map((row, index) => (
            <div
              key={index}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-3"
            >
              <div className="mb-2 text-[13px] font-black leading-6 text-[#102747]">
                {row.label}
              </div>

              <div className="divide-y divide-slate-100">
                {row.values.map((value, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] items-center gap-2 py-2.5"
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
      )}
    </>
  );
}

/* =========================================================
   REUSABLE INFORMATION CARDS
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
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg sm:h-11 sm:w-11 ${
                  warning
                    ? "bg-amber-50 text-amber-700"
                    : "bg-[#eaf2fb] text-[#176ac8]"
                }`}
              >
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
   LONDON STOCK EXCHANGE OVERVIEW
========================================================= */

function ExchangeOverview() {
  const items = [
    {
      icon: Clock3,
      title: "Market Opening",
      value: "08:00",
      description: "London local time",
    },
    {
      icon: Clock3,
      title: "Regular Session Ends",
      value: "16:30",
      description: "London local time",
    },
    {
      icon: CalendarDays,
      title: "Trading Days",
      value: "5 Days",
      description: "Monday to Friday",
    },
    {
      icon: BarChart3,
      title: "Main Trading Window",
      value: "8.5 Hours",
      description: "On a regular trading day",
    },
  ];

  return (
    <Panel
      title="London Stock Exchange at a Glance"
      subtitle="London Stock Exchange — LSE"
      icon={<Landmark size={26} />}
      footer={
        <>
          These are regular Main Market session
          reference hours. Auctions, individual
          securities and separate trading services
          may follow different schedules.
        </>
      }
    >
      <div className="mx-3 mt-3 flex items-center justify-center gap-3 rounded-xl bg-[#edf3f9] p-4 sm:mx-4 sm:mt-4 sm:p-5">
        <CountryFlag
          code="gb"
          name="United Kingdom"
        />

        <div className="min-w-0">
          <div className="text-[15px] font-black text-[#102747] sm:text-[20px]">
            London Stock Exchange
          </div>

          <div className="mt-1 text-[11px] font-bold text-slate-500 sm:text-[13px]">
            United Kingdom Equity Market
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-3 sm:p-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4"
            >
              <div className="flex min-w-0 items-center gap-2">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8] sm:h-11 sm:w-11">
                  <Icon size={22} />
                </div>

                <div className="min-w-0 flex-1 text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
                  {item.title}
                </div>
              </div>

              <div className="mt-3 text-center text-[21px] font-black text-[#176ac8] sm:text-[34px]">
                {item.value}
              </div>

              <div className="mt-auto pt-2 text-center text-[10px] leading-5 text-slate-500 sm:text-[12px]">
                {item.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   LONDON STOCK EXCHANGE TRADING DAY
========================================================= */

function TradingDayTimeline() {
  const stages = [
    {
      title: "Opening Auction",

      time: "07:50 – 08:00",

      description:
        "Buy and sell orders accumulate to determine opening prices for eligible securities.",

      color: "bg-[#d9a23b]",

      icon: Clock3,
    },
    {
      title: "Main Trading Session",

      time: "08:00 – 16:30",

      description:
        "Orders are matched and prices update throughout the regular trading window, subject to applicable auction rules.",

      color: "bg-[#176ac8]",

      icon: ChartNoAxesCombined,
    },
    {
      title: "Closing Auction",

      time: "16:30 – 16:35 approx.",

      description:
        "Eligible orders participate in an auction that helps establish official closing prices.",

      color: "bg-[#14876b]",

      icon: Landmark,
    },
  ];

  return (
    <Panel
      title="The London Stock Exchange Trading Day"
      subtitle="Illustrative schedule for securities using the SETS trading service"
      icon={<Clock3 size={25} />}
      footer={
        <>
          Some instruments have additional
          intraday auctions. Auction extensions,
          price monitoring mechanisms and
          post-close services may affect
          individual trading schedules.
        </>
      }
    >
      <div className="space-y-3 p-3 sm:p-4">
        {stages.map((stage, index) => {
          const Icon = stage.icon;

          return (
            <div
              key={stage.title}
              className="overflow-hidden rounded-xl border border-[#dce6ef] bg-[#f8fafc]"
            >
              <div className={`h-1.5 ${stage.color}`} />

              <div className="flex min-w-0 items-start gap-3 p-3 sm:p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#102747] text-[#e8bd64] sm:h-12 sm:w-12">
                  <Icon size={23} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                    {index + 1}. {stage.title}
                  </div>

                  <div className="mt-1 text-[19px] font-black text-[#176ac8] sm:text-[24px]">
                    {stage.time}
                  </div>

                  <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
                    {stage.description}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   INTERNATIONAL TRADING HOURS
========================================================= */

const INTERNATIONAL_MARKETS = [
  {
    name: "United Kingdom",
    code: "gb",
    zone: "GMT / BST",
    summer: "08:00 – 16:30",
    winter: "08:00 – 16:30",
  },
  {
    name: "United States — New York",
    code: "us",
    zone: "ET",
    summer: "03:00 – 11:30",
    winter: "03:00 – 11:30",
  },
  {
    name: "United States — Chicago",
    code: "us",
    zone: "CT",
    summer: "02:00 – 10:30",
    winter: "02:00 – 10:30",
  },
  {
    name: "United States — Los Angeles",
    code: "us",
    zone: "PT",
    summer: "00:00 – 08:30",
    winter: "00:00 – 08:30",
  },
  {
    name: "Indonesia — Jakarta",
    code: "id",
    zone: "WIB / UTC+7",
    summer: "14:00 – 22:30",
    winter: "15:00 – 23:30",
  },
  {
    name: "Malaysia",
    code: "my",
    zone: "MYT / UTC+8",
    summer: "15:00 – 23:30",
    winter: "16:00 – 00:30 (+1)",
  },
  {
    name: "Thailand",
    code: "th",
    zone: "ICT / UTC+7",
    summer: "14:00 – 22:30",
    winter: "15:00 – 23:30",
  },
  {
    name: "Singapore",
    code: "sg",
    zone: "SGT / UTC+8",
    summer: "15:00 – 23:30",
    winter: "16:00 – 00:30 (+1)",
  },
  {
    name: "Philippines",
    code: "ph",
    zone: "PHT / UTC+8",
    summer: "15:00 – 23:30",
    winter: "16:00 – 00:30 (+1)",
  },
  {
    name: "India",
    code: "in",
    zone: "IST / UTC+5:30",
    summer: "12:30 – 21:00",
    winter: "13:30 – 22:00",
  },
  {
    name: "Japan",
    code: "jp",
    zone: "JST / UTC+9",
    summer: "16:00 – 00:30 (+1)",
    winter: "17:00 – 01:30 (+1)",
  },
  {
    name: "Hong Kong",
    code: "hk",
    zone: "HKT / UTC+8",
    summer: "15:00 – 23:30",
    winter: "16:00 – 00:30 (+1)",
  },
  {
    name: "Saudi Arabia",
    code: "sa",
    zone: "UTC+3",
    summer: "10:00 – 18:30",
    winter: "11:00 – 19:30",
  },
  {
    name: "United Arab Emirates",
    code: "ae",
    zone: "UTC+4",
    summer: "11:00 – 19:30",
    winter: "12:00 – 20:30",
  },
  {
    name: "Kuwait",
    code: "kw",
    zone: "UTC+3",
    summer: "10:00 – 18:30",
    winter: "11:00 – 19:30",
  },
  {
    name: "South Africa",
    code: "za",
    zone: "SAST / UTC+2",
    summer: "09:00 – 17:30",
    winter: "10:00 – 18:30",
  },
];

function InternationalTradingHoursTable() {
  return (
    <Panel
      title="London Stock Exchange Hours by Country"
      subtitle="Regular Main Market trading hours in local time zones"
      icon={<Globe2 size={25} />}
      footer={
        <>
          Summer and winter refer to the UK
          daylight-saving schedule. US times
          assume both countries are observing
          their corresponding seasonal time
          regimes. Temporary one-hour differences
          occur during daylight-saving transitions.
          (+1) indicates the following calendar day.
        </>
      }
    >
      <ComparisonTable
        compactMobile="hours"
        headers={[
          "Country / City",
          "Local Time Zone",
          "UK Summer — BST",
          "UK Winter — GMT",
        ]}
        rows={INTERNATIONAL_MARKETS.map((market) => ({
          label: (
            <div className="flex min-w-0 items-center gap-1.5 md:gap-2">
              <CountryFlag
                code={market.code}
                name={market.name}
                small
              />

              <span className="min-w-0 break-words text-left text-[11px] font-black leading-5 text-[#102747] md:text-[12px] md:leading-6">
                {market.name}
              </span>
            </div>
          ),

          values: [
            <span
              key="zone"
              className="font-bold"
            >
              {market.zone}
            </span>,

            <span
              key="summer"
              dir="ltr"
              className="font-black text-[#176ac8]"
            >
              {market.summer}
            </span>,

            <span
              key="winter"
              dir="ltr"
              className="font-black text-[#102747]"
            >
              {market.winter}
            </span>,
          ],
        }))}
      />
    </Panel>
  );
}

/* =========================================================
   SOUTHEAST ASIAN TRADING HOURS
========================================================= */

function SoutheastAsianTradingHours() {
  const markets = [
    {
      name: "Indonesia",
      city: "Jakarta — WIB",
      code: "id",
      summer: "14:00 – 22:30",
      winter: "15:00 – 23:30",
    },
    {
      name: "Malaysia",
      city: "Kuala Lumpur — MYT",
      code: "my",
      summer: "15:00 – 23:30",
      winter: "16:00 – 00:30 (+1)",
    },
    {
      name: "Thailand",
      city: "Bangkok — ICT",
      code: "th",
      summer: "14:00 – 22:30",
      winter: "15:00 – 23:30",
    },
    {
      name: "Singapore",
      city: "Singapore — SGT",
      code: "sg",
      summer: "15:00 – 23:30",
      winter: "16:00 – 00:30 (+1)",
    },
  ];

  return (
    <Panel
      title="London Stock Exchange Hours in Southeast Asia"
      subtitle="Local opening and closing times for key Asian markets"
      icon={<Globe2 size={25} />}
      footer={
        <>
          Indonesia has multiple time zones.
          The Indonesian hours shown here
          refer specifically to Jakarta and
          Western Indonesia Time. (+1) denotes
          the following calendar day.
        </>
      }
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-4 sm:p-4">
        {markets.map((market) => (
          <div
            key={market.code}
            className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-[#f8fafc]"
          >
            <div className="flex flex-col items-center justify-center gap-2 border-b border-[#dce6ef] bg-white p-3 text-center sm:p-4">
              <CountryFlag
                code={market.code}
                name={market.name}
              />

              <div className="text-[13px] font-black text-[#102747] sm:text-[16px]">
                {market.name}
              </div>

              <div className="text-[10px] leading-5 text-slate-500 sm:text-[12px]">
                {market.city}
              </div>
            </div>

            <div className="divide-y divide-slate-200 px-2.5 sm:px-4">
              <div className="py-3 text-center">
                <div className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
                  UK Summer
                </div>

                <div className="mt-1 text-[13px] font-black text-[#176ac8] sm:text-[20px]">
                  {market.summer}
                </div>
              </div>

              <div className="py-3 text-center">
                <div className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
                  UK Winter
                </div>

                <div className="mt-1 text-[13px] font-black text-[#102747] sm:text-[20px]">
                  {market.winter}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   US TRADING HOURS AND DST DIFFERENCES
========================================================= */

function UnitedStatesTradingHours() {
  const cities = [
    {
      city: "New York",
      zone: "Eastern Time — ET",
      regular: "03:00 – 11:30",
      transition: "04:00 – 12:30",
    },
    {
      city: "Chicago",
      zone: "Central Time — CT",
      regular: "02:00 – 10:30",
      transition: "03:00 – 11:30",
    },
    {
      city: "Los Angeles",
      zone: "Pacific Time — PT",
      regular: "00:00 – 08:30",
      transition: "01:00 – 09:30",
    },
  ];

  return (
    <Panel
      title="London Stock Exchange Hours in the United States"
      subtitle="Eastern, Central and Pacific time zones"
      icon={<Clock3 size={25} />}
      footer={
        <>
          In 2027, the temporary differences
          occur from March 14 to March 27
          and October 31 to November 6,
          based on the scheduled US and
          UK daylight-saving transitions.
          Exchange holidays and weekends
          remain excluded.
        </>
      }
    >
      <div className="space-y-3 p-3 sm:p-4">
        {cities.map((city) => (
          <div
            key={city.city}
            className="overflow-hidden rounded-xl border border-[#dce6ef]"
          >
            <div className="flex items-center gap-3 bg-[#edf3f9] px-3 py-3">
              <CountryFlag
                code="us"
                name="United States"
              />

              <div className="min-w-0">
                <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                  {city.city}
                </div>

                <div className="text-[10px] text-slate-500 sm:text-[12px]">
                  {city.zone}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 divide-x divide-slate-200">
              <div className="min-w-0 p-3 text-center sm:p-4">
                <div className="text-[11px] font-bold leading-5 text-slate-500 sm:text-[13px]">
                  Most of the Year
                </div>

                <div className="mt-2 text-[15px] font-black text-[#102747] sm:text-[22px]">
                  {city.regular}
                </div>
              </div>

              <div className="min-w-0 bg-amber-50 p-3 text-center sm:p-4">
                <div className="text-[11px] font-bold leading-5 text-amber-800 sm:text-[13px]">
                  DST Transition
                </div>

                <div className="mt-2 text-[15px] font-black text-amber-700 sm:text-[22px]">
                  {city.transition}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   UK DAYLIGHT SAVING TIME
========================================================= */

function BritishDaylightSaving() {
  const seasons = [
    {
      title: "British Summer Time",

      abbreviation: "BST",

      offset: "UTC+1",

      date: "March 28, 2027",

      description:
        "Clocks move forward by one hour in the United Kingdom.",

      utc: "07:00 – 15:30",

      malaysia: "15:00 – 23:30",

      indonesia: "14:00 – 22:30",

      color: "text-[#176ac8]",
    },
    {
      title: "Greenwich Mean Time",

      abbreviation: "GMT",

      offset: "UTC+0",

      date: "October 31, 2027",

      description:
        "The United Kingdom returns to standard time by moving clocks back one hour.",

      utc: "08:00 – 16:30",

      malaysia: "16:00 – 00:30 (+1)",

      indonesia: "15:00 – 23:30",

      color: "text-[#102747]",
    },
  ];

  return (
    <Panel
      title="UK Daylight Saving Changes in 2027"
      icon={<Clock3 size={25} />}
      footer={
        <>
          Regular market hours remain unchanged
          in London local time. Corresponding
          hours in countries without daylight
          saving shift by one hour.
        </>
      }
    >
      <div className="grid grid-cols-1 items-stretch gap-3 p-3 sm:grid-cols-2 sm:p-4">
        {seasons.map((season) => (
          <div
            key={season.abbreviation}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 sm:p-4"
          >
            <div className="flex items-center gap-3">
              <CountryFlag
                code="gb"
                name="United Kingdom"
              />

              <div className="min-w-0 flex-1 text-[13px] font-black text-[#102747] sm:text-[15px]">
                {season.title}
              </div>
            </div>

            <div className={`mt-3 text-center text-[25px] font-black sm:text-[34px] ${season.color}`}>
              {season.abbreviation}
            </div>

            <div className="mt-1 text-center text-[13px] font-bold text-slate-500">
              {season.offset}
            </div>

            <div className="mt-3 rounded-lg bg-[#edf3f9] p-3 text-center text-[15px] font-black text-[#102747]">
              {season.date}
            </div>

            <div className="mt-3 flex-1 text-[12px] leading-6 text-slate-600">
              {season.description}
            </div>

            <div className="mt-4 divide-y divide-slate-200">
              <div className="flex items-center justify-between gap-2 py-2.5">
                <div className="flex items-center gap-2">
                  <Globe2
                    size={20}
                    className="shrink-0 text-[#176ac8]"
                  />

                  <span className="text-[12px] font-bold text-[#102747]">
                    UTC
                  </span>
                </div>

                <span className="text-[12px] font-black text-[#176ac8]">
                  {season.utc}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 py-2.5">
                <div className="flex items-center gap-2">
                  <CountryFlag
                    code="my"
                    name="Malaysia"
                    small
                  />

                  <span className="text-[12px] font-bold text-[#102747]">
                    Malaysia
                  </span>
                </div>

                <span className="text-right text-[12px] font-black text-[#176ac8]">
                  {season.malaysia}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 py-2.5">
                <div className="flex items-center gap-2">
                  <CountryFlag
                    code="id"
                    name="Indonesia"
                    small
                  />

                  <span className="text-[12px] font-bold text-[#102747]">
                    Jakarta
                  </span>
                </div>

                <span className="text-[12px] font-black text-[#176ac8]">
                  {season.indonesia}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   LONDON STOCK EXCHANGE HOLIDAYS 2027
========================================================= */

const LSE_HOLIDAYS_2027 = [
  {
    date: "January 1, 2027",
    day: "Friday",
    name: "New Year's Day",
    earlyClose: false,
  },
  {
    date: "March 26, 2027",
    day: "Friday",
    name: "Good Friday",
    earlyClose: false,
  },
  {
    date: "March 29, 2027",
    day: "Monday",
    name: "Easter Monday",
    earlyClose: false,
  },
  {
    date: "May 3, 2027",
    day: "Monday",
    name: "Early May Bank Holiday",
    earlyClose: false,
  },
  {
    date: "May 31, 2027",
    day: "Monday",
    name: "Spring Bank Holiday",
    earlyClose: false,
  },
  {
    date: "August 30, 2027",
    day: "Monday",
    name: "Summer Bank Holiday",
    earlyClose: false,
  },
  {
    date: "December 24, 2027",
    day: "Friday",
    name: "Christmas Holiday Half Day",
    earlyClose: true,
  },
  {
    date: "December 27, 2027",
    day: "Monday",
    name: "Christmas Day — Substitute",
    earlyClose: false,
  },
  {
    date: "December 28, 2027",
    day: "Tuesday",
    name: "Boxing Day — Substitute",
    earlyClose: false,
  },
  {
    date: "December 31, 2027",
    day: "Friday",
    name: "New Year's Holiday Half Day",
    earlyClose: true,
  },
];

function LondonHolidaysTable() {
  const closedDays = LSE_HOLIDAYS_2027.filter(
    (holiday) => !holiday.earlyClose
  ).length;

  const shortDays = LSE_HOLIDAYS_2027.filter(
    (holiday) => holiday.earlyClose
  ).length;

  return (
    <Panel
      title="London Stock Exchange Holiday Calendar 2027"
      subtitle="Based on the official LSE business days calendar"
      icon={<CalendarDays size={25} />}
      footer={
        <>
          On scheduled half days, the market
          closing process begins at 12:30
          London time. Dates remain subject
          to exchange updates. CFD broker
          holiday schedules may differ.
        </>
      }
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:gap-4 sm:p-4">
        <div className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-center sm:p-5">
          <div className="text-[12px] font-bold text-[#c34b45] sm:text-[14px]">
            Full Market Holidays
          </div>

          <div className="mt-2 text-[32px] font-black text-[#c34b45] sm:text-[42px]">
            {closedDays}
          </div>

          <div className="mt-1 text-[11px] text-slate-600">
            Excluding weekends
          </div>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-center sm:p-5">
          <div className="text-[12px] font-bold text-amber-800 sm:text-[14px]">
            Shortened Trading Days
          </div>

          <div className="mt-2 text-[32px] font-black text-amber-700 sm:text-[42px]">
            {shortDays}
          </div>

          <div className="mt-1 text-[11px] font-bold text-amber-800">
            08:00 – 12:30
          </div>
        </div>
      </div>

      <ComparisonTable
        compactMobile="holidays"
        headers={[
          "Date",
          "Day",
          "Holiday",
          "Market Status",
        ]}
        rows={LSE_HOLIDAYS_2027.map((holiday) => ({
          label: holiday.date,

          values: [
            holiday.day,

            holiday.name,

            <span
              key="status"
              className={`inline-flex max-w-full items-center justify-center rounded-md px-1.5 py-1 text-center text-[10px] font-black leading-4 md:px-2.5 md:text-[11px] md:leading-5 ${
                holiday.earlyClose
                  ? "bg-amber-100 text-amber-800"
                  : "bg-red-100 text-[#c34b45]"
              }`}
            >
              {holiday.earlyClose ? (
                <>
                  <span className="md:hidden">
                    Early Close
                    <span className="block">
                      12:30
                    </span>
                  </span>

                  <span className="hidden md:inline">
                    Early Close 12:30
                  </span>
                </>
              ) : (
                "Closed"
              )}
            </span>,
          ],
        }))}
      />
    </Panel>
  );
}

/* =========================================================
   EARLY CLOSING HOURS
========================================================= */

function EarlyClosingHours() {
  const countries = [
    {
      name: "United Kingdom",
      code: "gb",
      time: "12:30",
    },
    {
      name: "United States — ET",
      code: "us",
      time: "07:30",
    },
    {
      name: "Indonesia — WIB",
      code: "id",
      time: "19:30",
    },
    {
      name: "Malaysia",
      code: "my",
      time: "20:30",
    },
    {
      name: "Thailand",
      code: "th",
      time: "19:30",
    },
    {
      name: "Singapore",
      code: "sg",
      time: "20:30",
    },
    {
      name: "India",
      code: "in",
      time: "18:00",
    },
    {
      name: "Saudi Arabia",
      code: "sa",
      time: "15:30",
    },
    {
      name: "United Arab Emirates",
      code: "ae",
      time: "16:30",
    },
  ];

  return (
    <Panel
      title="LSE Early Closing Times Around the World"
      subtitle="December 24 and December 31, 2027"
      icon={<Clock3 size={25} />}
      footer={
        <>
          These times indicate the scheduled
          beginning of the market closing
          process, not necessarily the end
          of every auction or post-close service.
        </>
      }
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:grid-cols-3 sm:p-4">
        {countries.map((country) => (
          <div
            key={country.code}
            className="flex min-w-0 flex-col items-center rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 text-center sm:p-4"
          >
            <CountryFlag
              code={country.code}
              name={country.name}
            />

            <div className="mt-2 flex min-h-[40px] items-center justify-center text-[12px] font-black leading-5 text-[#102747] sm:text-[14px]">
              {country.name}
            </div>

            <div className="mt-auto pt-2 text-[24px] font-black text-amber-700 sm:text-[32px]">
              {country.time}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   MAJOR FTSE INDICES
========================================================= */

function BritishIndicesOverview() {
  const indices = [
    {
      symbol: "FTSE 100",

      title: "Large-Cap Companies",

      value: "100",

      description:
        "Tracks the largest 100 eligible companies in the FTSE UK Index Series according to FTSE Russell's methodology.",

      icon: Landmark,

      color: "text-[#176ac8]",
    },
    {
      symbol: "FTSE 250",

      title: "Mid-Cap Companies",

      value: "250",

      description:
        "Tracks the next 250 eligible companies beyond the FTSE 100 constituents.",

      icon: Building2,

      color: "text-[#14876b]",
    },
    {
      symbol: "FTSE 350",

      title: "Large and Mid-Cap Companies",

      value: "350",

      description:
        "Combines the FTSE 100 and FTSE 250 constituents into a broader equity index.",

      icon: BarChart3,

      color: "text-[#176ac8]",
    },
    {
      symbol: "FTSE All-Share",

      title: "Broad UK Market Coverage",

      value: "98–99%",

      description:
        "Combines large, mid and small-cap indices to represent most eligible UK equity market capitalization.",

      icon: Globe2,

      color: "text-amber-700",
    },
  ];

  return (
    <Panel
      title="Major British Stock Market Indices"
      subtitle="FTSE UK Index Series"
      icon={<BarChart3 size={25} />}
      footer={
        <>
          Constituent counts refer to index
          definitions rather than the total
          number of companies listed on the
          London Stock Exchange.
        </>
      }
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-4 sm:p-4">
        {indices.map((index) => {
          const Icon = index.icon;

          return (
            <div
              key={index.symbol}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4"
            >
              <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8] sm:h-11 sm:w-11">
                  <Icon size={22} />
                </div>

                <div className="min-w-0 flex-1 break-words text-[12px] font-black leading-5 text-[#102747] sm:text-[16px]">
                  {index.symbol}
                </div>
              </div>

              <div className={`mt-3 text-center text-[26px] font-black sm:text-[40px] ${index.color}`}>
                {index.value}
              </div>

              <div className="mt-2 flex min-h-[40px] items-center justify-center text-center text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                {index.title}
              </div>

              <div className="mt-3 flex-1 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
                {index.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   FTSE INDEX STRUCTURE
========================================================= */

function FTSEIndexStructure() {
  return (
    <Panel
      title="How Are the FTSE Indices Connected?"
      icon={<Layers3 size={25} />}
      footer={
        <>
          This illustration shows the
          relationship between index
          constituent groups, not their
          respective market-cap weights.
        </>
      }
    >
      <div className="mx-auto max-w-[850px] p-3 sm:p-5">
        <div className="rounded-xl bg-[#102747] p-4 text-center sm:p-5">
          <div className="text-[22px] font-black text-[#e8bd64] sm:text-[30px]">
            FTSE All-Share
          </div>

          <div className="mt-1 text-[11px] !text-slate-300 sm:text-[13px]">
            Broad UK Equity Market Coverage
          </div>
        </div>

        <div className="flex h-8 justify-center">
          <div className="h-full w-px bg-slate-300" />
        </div>

        <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)] items-stretch gap-2.5 sm:gap-4">
          <div className="min-w-0 rounded-xl border border-blue-200 bg-blue-50 p-2.5 text-center sm:p-4">
            <div className="text-[19px] font-black text-[#176ac8] sm:text-[26px]">
              FTSE 350
            </div>

            <div className="mt-1 text-[10px] leading-5 text-slate-600 sm:text-[12px]">
              Large and Mid-Cap Companies
            </div>

            <div className="flex h-6 justify-center">
              <div className="h-full w-px bg-blue-300" />
            </div>

            <div className="grid grid-cols-2 items-stretch gap-2">
              <div className="min-w-0 rounded-lg border border-blue-200 bg-white p-2.5 sm:p-3">
                <div className="text-[10px] font-black text-[#102747] sm:text-[15px]">
                  FTSE 100
                </div>

                <div className="mt-2 text-[23px] font-black text-[#176ac8] sm:text-[32px]">
                  100
                </div>
              </div>

              <div className="min-w-0 rounded-lg border border-emerald-200 bg-white p-2.5 sm:p-3">
                <div className="text-[10px] font-black text-[#102747] sm:text-[15px]">
                  FTSE 250
                </div>

                <div className="mt-2 text-[23px] font-black text-[#14876b] sm:text-[32px]">
                  250
                </div>
              </div>
            </div>
          </div>

          <div className="flex min-w-0 flex-col items-center justify-center rounded-xl border border-amber-200 bg-amber-50 p-2.5 text-center sm:p-4">
            <Building2
              size={30}
              className="text-amber-700"
            />

            <div className="mt-3 break-words text-[12px] font-black leading-5 text-amber-900 sm:text-[18px]">
              FTSE SmallCap
            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px]">
              Eligible Small-Cap Companies
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   MAJOR BRITISH STOCKS
========================================================= */

function BritishStocksTable() {
  const companies = [
    {
      name: "HSBC Holdings",
      symbol: "HSBA",
      sector: "Banking and Financial Services",
    },
    {
      name: "Shell",
      symbol: "SHEL",
      sector: "Oil, Gas and Energy",
    },
    {
      name: "AstraZeneca",
      symbol: "AZN",
      sector: "Pharmaceuticals and Healthcare",
    },
    {
      name: "Unilever",
      symbol: "ULVR",
      sector: "Consumer Goods",
    },
    {
      name: "BP",
      symbol: "BP.",
      sector: "Oil and Energy",
    },
    {
      name: "Barclays",
      symbol: "BARC",
      sector: "Banking and Financial Services",
    },
    {
      name: "Rio Tinto",
      symbol: "RIO",
      sector: "Mining and Materials",
    },
    {
      name: "GSK",
      symbol: "GSK",
      sector: "Pharmaceuticals and Healthcare",
    },
  ];

  return (
    <Panel
      title="Examples of Companies Listed on the London Stock Exchange"
      subtitle="Selected companies across major economic sectors"
      icon={<Building2 size={25} />}
      footer={
        <>
          These examples are educational
          and are not a market-cap ranking
          or stock recommendation. CFD
          instrument symbols may differ
          from official exchange tickers.
          Listings and index membership
          may change over time.
        </>
      }
    >
      <ComparisonTable
        compactMobile="stocks"
        headers={[
          "Company",
          "LSE Ticker",
          "Industry / Sector",
        ]}
        rows={companies.map((company) => ({
          label: (
            <span className="break-words text-[11px] font-black leading-5 text-[#102747] md:text-[12px] sm:text-[14px]">
              {company.name}
            </span>
          ),

          values: [
            <span
              key="symbol"
              dir="ltr"
              className="inline-flex max-w-full items-center justify-center rounded-md bg-[#eaf2fb] px-1.5 py-1 text-[11px] font-black text-[#176ac8] md:px-2.5 md:text-[12px]"
            >
              {company.symbol}
            </span>,

            company.sector,
          ],
        }))}
      />
    </Panel>
  );
}

/* =========================================================
   LONDON STOCK EXCHANGE VS LONDON FOREX SESSION
========================================================= */

function LondonMarketHoursComparison() {
  const axis = [
    { time: "08:00", position: 0 },
    { time: "10:00", position: 2 / 9 },
    { time: "12:00", position: 4 / 9 },
    { time: "14:00", position: 6 / 9 },
    { time: "16:00", position: 8 / 9 },
    { time: "17:00", position: 1 },
  ];

  return (
    <Panel
      title="London Stock Exchange vs London Forex Session"
      subtitle="All times shown in London local time"
      icon={<ArrowLeftRight size={25} />}
      footer={
        <>
          The London forex session is a
          conventional period of global
          currency market activity, not an
          official LSE trading session.
        </>
      }
    >
      <div dir="ltr" className="space-y-5 p-3.5 sm:p-5">
        <div>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[12px] font-black text-[#102747] sm:text-[14px]">
              London Forex Session
            </span>

            <span className="text-[12px] font-bold text-[#176ac8]">
              08:00 – 17:00
            </span>
          </div>

          <div className="flex h-11 items-center overflow-hidden rounded-lg bg-[#edf3f9]">
            <div className="flex h-full w-full items-center justify-center bg-[#176ac8] text-[12px] font-black !text-white">
              9 Hours
            </div>
          </div>
        </div>

        <div>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[12px] font-black text-[#102747] sm:text-[14px]">
              London Stock Exchange
            </span>

            <span className="text-[12px] font-bold text-amber-700">
              08:00 – 16:30
            </span>
          </div>

          <div className="flex h-11 items-center overflow-hidden rounded-lg bg-[#edf3f9]">
            <div
              className="flex h-full items-center justify-center rounded-r-lg bg-[#d9a23b] text-[12px] font-black !text-[#102747]"
              style={{
                width: `${8.5 / 9 * 100}%`,
              }}
            >
              8.5 Hours
            </div>
          </div>
        </div>

        <div className="relative h-8 border-t border-slate-200 pt-2 text-[9px] font-bold text-slate-500 sm:text-[11px]">
          {axis.map((item, index) => (
            <span
              key={item.time}
              className={`absolute top-2 whitespace-nowrap ${
                index === 0
                  ? ""
                  : index === axis.length - 1
                    ? "-translate-x-full"
                    : "-translate-x-1/2"
              }`}
              style={{
                left: `${item.position * 100}%`,
              }}
            >
              {item.time}
            </span>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   END OF PART ONE
========================================================= */
/* =========================================================
   STOCK EXCHANGE VS FOREX MARKET
========================================================= */

function StockExchangeForexComparison() {
  return (
    <Panel
      title="London Stock Exchange vs the Forex Market"
      icon={<ArrowLeftRight size={25} />}
    >
      <ComparisonTable
        headers={["Feature", "London Stock Exchange", "London Forex Session"]}
        rows={[
          {
            label: "Market Structure",
            values: [
              "Organized securities exchange",
              "Decentralized global currency market",
            ],
          },
          {
            label: "Trading Hours",
            values: [
              "08:00 – 16:30",
              "08:00 – 17:00",
            ],
          },
          {
            label: "Main Instruments",
            values: [
              "Stocks and securities",
              "Foreign exchange pairs",
            ],
          },
          {
            label: "Major Instruments",
            values: [
              "FTSE 100 / FTSE 250",
              "GBP/USD / EUR/USD / EUR/GBP",
            ],
          },
          {
            label: "Trading Days",
            values: [
              "Monday to Friday, excluding exchange holidays",
              "Generally five days per week",
            ],
          },
          {
            label: "Price Formation",
            values: [
              "Exchange orders and trading systems",
              "Banks, liquidity providers and global markets",
            ],
          },
          {
            label: "Key Market Drivers",
            values: [
              "Corporate earnings, interest rates and economic growth",
              "Monetary policy, inflation and currency flows",
            ],
          },
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   GLOBAL STOCK EXCHANGES COMPARISON
========================================================= */

function GlobalStockExchangesComparison() {
  const exchanges = [
    {
      name: "London Stock Exchange",
      code: "gb",
      country: "United Kingdom",
      symbol: "LSE",
      time: "08:00 – 16:30",
      index: "FTSE 100",
    },
    {
      name: "New York Stock Exchange",
      code: "us",
      country: "United States",
      symbol: "NYSE",
      time: "09:30 – 16:00",
      index: "Dow Jones / S&P 500",
    },
    {
      name: "Nasdaq",
      code: "us",
      country: "United States",
      symbol: "NASDAQ",
      time: "09:30 – 16:00",
      index: "Nasdaq Composite",
    },
    {
      name: "Tokyo Stock Exchange",
      code: "jp",
      country: "Japan",
      symbol: "TSE",
      time: "09:00 – 15:30",
      index: "Nikkei 225 / TOPIX",
    },
  ];

  return (
    <Panel
      title="London Stock Exchange vs Major Global Exchanges"
      subtitle="Regular trading hours in each exchange's local time zone"
      icon={<Globe2 size={25} />}
      footer={
        <>
          Extended-hours trading and auctions are excluded.
          Tokyo observes a midday break between 11:30 and
          12:30. Indices shown are examples associated
          with the respective equity markets.
        </>
      }
    >
      <ComparisonTable
        headers={["Exchange", "Regular Hours", "Associated Indices"]}
        rows={exchanges.map((exchange) => ({
          label: (
            <div className="flex min-w-0 items-center gap-2">
              <CountryFlag
                code={exchange.code}
                name={exchange.country}
                small
              />

              <div className="min-w-0 text-left">
                <div className="text-[12px] font-black leading-6 text-[#102747]">
                  {exchange.name}
                </div>

                <div className="text-[10px] font-bold text-slate-500">
                  {exchange.symbol}
                </div>
              </div>
            </div>
          ),
          values: [
            <span key="time" className="font-black text-[#176ac8]">
              {exchange.time}
            </span>,
            <span key="index" className="font-bold text-[#102747]">
              {exchange.index}
            </span>,
          ],
        }))}
      />

      <div className="p-3 sm:p-4">
        <Link
          href={LINKS.marketHours}
          className="!flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#cbdcec] bg-[#f8fafc] px-3 py-3 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:text-[13px]"
        >
          <Clock3 size={19} className="shrink-0" />
          View Global Market Trading Hours
          <ArrowRight size={16} className="shrink-0" />
        </Link>
      </div>
    </Panel>
  );
}

/* =========================================================
   LONDON AND NEW YORK STOCK MARKET OVERLAP
========================================================= */

function LondonNewYorkStockOverlap() {
  return (
    <Panel
      title="London and New York Stock Market Overlap"
      subtitle="Illustrative schedule in New York Eastern Time"
      icon={<Clock3 size={25} />}
      footer={
        <>
          This chart assumes the usual five-hour difference
          between London and New York. During daylight-saving
          transition periods, the overlap may increase from
          two to three hours.
        </>
      }
    >
      <div className="space-y-5 p-3.5 sm:p-5">
        {[
          {
            name: "London Stock Exchange",
            code: "gb",
            country: "United Kingdom",
            time: "03:00 – 11:30",
            start: 3,
            duration: 8.5,
            color: "bg-[#176ac8]",
            label: "8.5h",
          },
          {
            name: "NYSE / Nasdaq",
            code: "us",
            country: "United States",
            time: "09:30 – 16:00",
            start: 9.5,
            duration: 6.5,
            color: "bg-[#14876b]",
            label: "6.5h",
          },
          {
            name: "Stock Market Overlap",
            code: "",
            country: "",
            time: "09:30 – 11:30",
            start: 9.5,
            duration: 2,
            color: "bg-[#d9a23b]",
            label: "2h",
          },
        ].map((session) => (
          <div key={session.name}>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                {session.code ? (
                  <CountryFlag
                    code={session.code}
                    name={session.country}
                    small
                  />
                ) : (
                  <Globe2
                    size={20}
                    className="shrink-0 text-amber-700"
                  />
                )}

                <span className="text-[11px] font-black text-[#102747] sm:text-[13px]">
                  {session.name}
                </span>
              </div>

              <span className="text-[11px] font-bold text-slate-600 sm:text-[12px]">
                {session.time}
              </span>
            </div>

            <div className="relative h-10 overflow-hidden rounded-lg bg-[#edf3f9]">
              <div
                className={`absolute inset-y-0 flex items-center justify-center rounded-lg text-[11px] font-black !text-white ${session.color}`}
                style={{
                  left: `${session.start / 24 * 100}%`,
                  width: `${session.duration / 24 * 100}%`,
                }}
              >
                {session.label}
              </div>
            </div>
          </div>
        ))}

        <div className="flex justify-between border-t border-slate-200 pt-3 text-[9px] font-bold text-slate-500 sm:text-[11px]">
          {["00:00", "04:00", "08:00", "12:00", "16:00", "20:00", "24:00"].map(
            (time) => <span key={time}>{time}</span>
          )}
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-center">
          <div className="text-[26px] font-black text-amber-700 sm:text-[36px]">
            2 Hours
          </div>

          <div className="mt-1 text-[12px] font-bold text-[#102747] sm:text-[14px]">
            Typical simultaneous equity market trading
          </div>

          <div className="mt-2 text-[11px] leading-6 text-slate-600">
            European and US equity markets are both open
            during this period, allowing market developments
            to influence prices across both regions.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   UK STOCKS VS INDEX CFDS
========================================================= */

function BritishTradingMethods() {
  const methods = [
    {
      icon: Building2,
      title: "Buying British Stocks",
      english: "Direct Equity Trading",
      description:
        "Purchasing shares in companies listed on the London Stock Exchange through a broker offering access to the underlying equity market.",
      features: [
        "Share ownership under applicable custody arrangements",
        "Potential entitlement to dividend payments",
        "Exposure to individual company performance",
        "Possible trading and custody charges",
      ],
      color: "text-[#176ac8]",
      background: "bg-blue-50 border-blue-200",
    },
    {
      icon: BarChart3,
      title: "Trading UK Index CFDs",
      english: "Contracts for Difference",
      description:
        "Speculating on the price movements of an index such as the FTSE 100 without owning its underlying shares.",
      features: [
        "No ownership of underlying shares",
        "Long and short positions",
        "Potential use of financial leverage",
        "Possible overnight financing charges",
      ],
      color: "text-[#14876b]",
      background: "bg-emerald-50 border-emerald-200",
    },
  ];

  return (
    <Panel
      title="Ways to Access the British Equity Market"
      icon={<Layers3 size={25} />}
      footer={
        <>
          An index is a market benchmark rather than a
          directly owned share. Rights, costs and risks
          depend on the financial instrument, broker
          and account arrangements.
        </>
      }
    >
      <div className="grid grid-cols-1 items-stretch gap-3 p-3 sm:grid-cols-2 sm:p-4">
        {methods.map((method) => {
          const Icon = method.icon;

          return (
            <div
              key={method.title}
              className={`flex min-w-0 flex-col rounded-xl border p-3.5 sm:p-4 ${method.background}`}
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white sm:h-12 sm:w-12">
                  <Icon size={25} className={method.color} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-black leading-6 text-[#102747] sm:text-[15px]">
                    {method.title}
                  </div>

                  <div className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
                    {method.english}
                  </div>
                </div>
              </div>

              <div className="mt-3 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {method.description}
              </div>

              <div className="mt-4 flex-1 space-y-2.5">
                {method.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-2">
                    <CheckCircle2
                      size={17}
                      className={`mt-1 shrink-0 ${method.color}`}
                    />

                    <div className="text-[11px] font-bold leading-6 text-[#102747] sm:text-[12px]">
                      {feature}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   FTSE 100 CFD PROFIT AND LOSS EXAMPLE
========================================================= */

function FTSETradingExample() {
  const examples = [
    {
      title: "Entry Price",
      value: "9,000",
      color: "text-[#102747]",
    },
    {
      title: "Exit Price",
      value: "9,050",
      color: "text-[#102747]",
    },
    {
      title: "Index Movement",
      value: "50 Points",
      color: "text-[#176ac8]",
    },
  ];

  return (
    <Panel
      title="FTSE 100 CFD Profit and Loss Example"
      subtitle="Hypothetical position worth £1 per index point"
      icon={<Calculator size={25} />}
      footer={
        <>
          Prices and point values are hypothetical and
          do not represent live quotes or a specific
          broker's contract specifications. Results
          exclude spreads, commissions, financing
          charges and currency conversion costs.
        </>
      }
    >
      <div className="grid grid-cols-3 items-stretch gap-2 p-3 sm:gap-3 sm:p-4">
        {examples.map((item) => (
          <div
            key={item.title}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-2.5 text-center sm:p-4"
          >
            <div className="flex min-h-[40px] items-center justify-center text-[10px] font-bold leading-5 text-slate-600 sm:text-[13px]">
              {item.title}
            </div>

            <div className={`mt-2 break-words text-[17px] font-black sm:text-[27px] ${item.color}`}>
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <div className="mx-3 mb-3 rounded-xl bg-[#102747] p-4 text-center sm:mx-4 sm:mb-4 sm:p-5">
        <div className="text-[12px] font-bold leading-7 !text-white sm:text-[15px]">
          Long Position P/L = Price Change × Position Value per Point
        </div>

        <div className="mt-3 text-[27px] font-black text-[#e8bd64] sm:text-[38px]">
          50 × £1 = £50
        </div>
      </div>

      <div className="grid grid-cols-2 items-stretch gap-2.5 px-3 pb-3 sm:gap-4 sm:px-4 sm:pb-4">
        {[
          {
            title: "Buy Position",
            result: "+£50",
            icon: TrendingUp,
            color: "text-[#14876b]",
            background: "border-emerald-200 bg-emerald-50",
          },
          {
            title: "Sell Position",
            result: "−£50",
            icon: TrendingDown,
            color: "text-[#c34b45]",
            background: "border-red-200 bg-red-50",
          },
        ].map((position) => {
          const Icon = position.icon;

          return (
            <div
              key={position.title}
              className={`rounded-xl border p-3.5 text-center sm:p-5 ${position.background}`}
            >
              <div className="flex items-center justify-center gap-2">
                <Icon size={23} className={`shrink-0 ${position.color}`} />

                <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
                  {position.title}
                </div>
              </div>

              <div className={`mt-3 text-[29px] font-black sm:text-[38px] ${position.color}`}>
                {position.result}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   INDEX TRADING COSTS
========================================================= */

function IndexTradingCosts() {
  return (
    <Panel
      title="Key Costs of Trading British Stock Indices"
      icon={<Wallet size={25} />}
    >
      <InformationCards
        items={[
          {
            icon: ArrowLeftRight,
            title: "Spread",
            description:
              "The difference between the buy and sell prices, typically expressed in index points.",
          },
          {
            icon: Wallet,
            title: "Trading Commissions",
            description:
              "Separate transaction charges that may apply to stock or index trading.",
          },
          {
            icon: Clock3,
            title: "Overnight Financing",
            description:
              "Potential financing charges when cash index CFD positions remain open beyond the broker's rollover time.",
          },
          {
            icon: Coins,
            title: "Currency Conversion",
            description:
              "Potential costs when profits, losses or charges are converted from the contract currency into the account currency.",
          },
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   RISK CHECKLIST
========================================================= */

function IndexTradingRiskChecklist() {
  return (
    <Panel
      title="What to Check Before Trading UK Indices"
      icon={<ShieldCheck size={25} />}
    >
      <InformationCards
        warning
        items={[
          {
            icon: ShieldCheck,
            title: "Broker Regulation",
            description:
              "Verify the specific legal entity, regulatory permissions and availability in your country.",
          },
          {
            icon: Calculator,
            title: "Contract Specifications",
            description:
              "Review the contract size, point value, minimum position size and margin requirements.",
          },
          {
            icon: Clock3,
            title: "Trading Schedule",
            description:
              "Check the broker's trading hours, daily breaks, financing cutoffs and holiday adjustments.",
          },
          {
            icon: AlertTriangle,
            title: "Leverage and Market Gaps",
            description:
              "Understand how leverage, sudden price movements and execution gaps may increase losses.",
          },
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   COMMERCIAL BROKER CTA
========================================================= */

function IndexBrokersCTA() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl bg-gradient-to-r from-[#102747] via-[#173b60] to-[#165787] p-4 sm:p-6">
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 sm:h-16 sm:w-16">
          <ChartNoAxesCombined
            size={30}
            className="text-[#e8bd64] sm:h-10 sm:w-10"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-[16px] font-black leading-7 !text-white sm:text-[22px] sm:leading-9">
            Compare Global Index Trading Brokers
          </div>

          <div className="mt-2 text-[11px] leading-6 !text-slate-200 sm:text-[13px] sm:leading-7">
            Explore brokers offering access to British
            and international indices. Compare account
            types, regulatory information, trading
            costs and leverage conditions.
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 items-stretch gap-2.5 sm:grid-cols-2">
        <Link
          href={LINKS.indicesBrokers}
          className="!flex min-h-[48px] min-w-0 items-center justify-center gap-2 rounded-lg bg-[#e8bd64] px-3 py-3 text-center text-[12px] font-black !text-[#102747] !no-underline transition hover:bg-[#f1ce83] sm:text-[13px]"
        >
          <BarChart3 size={19} className="shrink-0" />
          Best Index Trading Brokers
          <ArrowRight size={16} className="shrink-0" />
        </Link>

        <Link
          href={LINKS.compareAccounts}
          className="!flex min-h-[48px] min-w-0 items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-3 py-3 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-white/20 sm:text-[13px]"
        >
          <ArrowLeftRight size={19} className="shrink-0" />
          Compare Trading Accounts
          <ArrowRight size={16} className="shrink-0" />
        </Link>
      </div>
    </div>
  );
}

/* =========================================================
   ECONOMIC FACTORS AFFECTING UK STOCKS
========================================================= */

function BritishMarketFactors() {
  return (
    <Panel
      title="Six Major Drivers of British Stock Market Performance"
      icon={<ChartNoAxesCombined size={25} />}
    >
      <InformationCards
        items={[
          {
            icon: Landmark,
            title: "Bank of England Decisions",
            description:
              "Interest rate changes influence borrowing costs, equity valuations and economic expectations.",
          },
          {
            icon: BarChart3,
            title: "UK Inflation",
            description:
              "Consumer price data can affect monetary policy expectations, company costs and household spending.",
          },
          {
            icon: Globe2,
            title: "British Pound Sterling",
            description:
              "Currency fluctuations can influence the sterling value of overseas earnings generated by multinational companies.",
          },
          {
            icon: Building2,
            title: "Corporate Earnings",
            description:
              "Revenue, earnings and forward guidance influence individual stock prices and broader index performance.",
          },
          {
            icon: Coins,
            title: "Commodity and Energy Prices",
            description:
              "Oil, gas and metal prices can affect major energy and mining companies listed in London.",
          },
          {
            icon: TrendingUp,
            title: "Global Equity Markets",
            description:
              "Changes in global risk sentiment and international economic developments can influence UK stock prices.",
          },
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   GBP AND FTSE RELATIONSHIP
========================================================= */

function SterlingMarketRelationship() {
  const scenarios = [
    {
      icon: TrendingDown,
      title: "Weaker British Pound",
      symbol: "GBP ↓",
      description:
        "Foreign-currency revenue may translate into a larger sterling amount for some multinational companies.",
      background: "border-blue-200 bg-blue-50",
      color: "text-[#176ac8]",
    },
    {
      icon: TrendingUp,
      title: "Stronger British Pound",
      symbol: "GBP ↑",
      description:
        "Foreign-currency revenue may translate into a smaller sterling amount for those companies.",
      background: "border-emerald-200 bg-emerald-50",
      color: "text-[#14876b]",
    },
  ];

  return (
    <Panel
      title="How Sterling Can Influence British Equities"
      subtitle="Potential effects of translating overseas earnings"
      icon={<ArrowLeftRight size={25} />}
      footer={
        <>
          This relationship is neither fixed nor guaranteed.
          Company costs, currency hedging, revenue exposure
          and broader economic conditions can influence
          the actual outcome.
        </>
      }
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-4 sm:p-4">
        {scenarios.map((scenario) => {
          const Icon = scenario.icon;

          return (
            <div
              key={scenario.title}
              className={`flex min-w-0 flex-col rounded-xl border p-3 sm:p-4 ${scenario.background}`}
            >
              <div className="flex min-w-0 items-center gap-2">
                <Icon size={23} className={`shrink-0 ${scenario.color}`} />

                <div className="min-w-0 flex-1 text-[12px] font-black leading-6 text-[#102747] sm:text-[15px]">
                  {scenario.title}
                </div>
              </div>

              <div className={`mt-3 text-center text-[26px] font-black sm:text-[36px] ${scenario.color}`}>
                {scenario.symbol}
              </div>

              <div className="mt-3 flex-1 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
                {scenario.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   BROKER ALARAB MARKET TOOLS
========================================================= */

function BritishMarketTools() {
  const tools = [
    {
      icon: Landmark,
      title: "Global Interest Rates",
      description:
        "Monitor Bank of England interest rates and central bank meeting schedules.",
      href: LINKS.interestRates,
    },
    {
      icon: CalendarDays,
      title: "Economic Calendar",
      description:
        "Follow UK inflation, employment, GDP and other economic releases.",
      href: LINKS.economicCalendar,
    },
    {
      icon: Clock3,
      title: "Global Market Hours",
      description:
        "Check international market opening and closing schedules in your time zone.",
      href: LINKS.marketHours,
    },
    {
      icon: ShieldCheck,
      title: "Broker Regulations",
      description:
        "Explore financial regulatory authorities and broker licensing information.",
      href: LINKS.licenses,
    },
  ];

  return (
    <Panel
      title="Broker Alarab Tools for Monitoring the UK Market"
      icon={<Layers3 size={25} />}
    >
      <div className="grid grid-cols-1 items-stretch gap-3 p-3 sm:grid-cols-2 sm:p-4">
        {tools.map((tool) => {
          const Icon = tool.icon;

          return (
            <Link
              key={tool.href}
              href={tool.href}
              className="flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 !no-underline transition hover:border-[#176ac8] hover:bg-blue-50"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8]">
                <Icon size={24} />
              </div>

              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-black leading-6 text-[#102747] sm:text-[15px]">
                  {tool.title}
                </div>

                <div className="mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">
                  {tool.description}
                </div>
              </div>

              <ArrowRight size={17} className="shrink-0 text-[#176ac8]" />
            </Link>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

function RelatedArticles() {
  const articles = [
    {
      icon: Clock3,
      title: "London Forex Session: Trading Hours and Currency Pairs",
      href: LINKS.londonForex,
    },
    {
      icon: Globe2,
      title: "New York Forex Session: Trading Hours",
      href: LINKS.newYorkForex,
    },
    {
      icon: Landmark,
      title: "US Stock Market Hours: Opening and Closing Times",
      href: LINKS.usStockMarket,
    },
    {
      icon: CalendarDays,
      title: "When Does the Forex Market Open and Close?",
      href: LINKS.forexMarketHours,
    },
    {
      icon: Wallet,
      title: "Forex Swap Fees and How to Calculate Them",
      href: LINKS.swapFees,
    },
    {
      icon: AlertTriangle,
      title: "The Risks of High-Leverage Trading",
      href: LINKS.leverageRisk,
    },
  ];

  return (
    <Panel
      title="Related Global Market and Trading Guides"
      icon={<BookOpen size={25} />}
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
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8]">
                <Icon size={22} />
              </div>

              <div className="min-w-0 flex-1 text-[12px] font-black leading-6 text-[#102747] sm:text-[13px]">
                {article.title}
              </div>

              <ArrowRight size={16} className="shrink-0 text-[#176ac8]" />
            </Link>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   OFFICIAL REFERENCES
========================================================= */

function ArticleReferences() {
  const sources = [
    {
      name: "London Stock Exchange",
      description:
        "Official business days calendar, exchange holiday schedules and early closing arrangements.",
      url: "https://www.londonstockexchange.com/en/resources/markets-products/business-days",
    },
    {
      name: "FTSE Russell — LSEG",
      description:
        "Official FTSE UK Index Series information, constituent groups and market coverage.",
      url: "https://www.lseg.com/en/ftse-russell/indices/uk",
    },
  ];

  return (
    <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 sm:p-4">
      <div className="mb-3 flex items-center gap-2 text-[13px] font-black text-[#102747] sm:text-[15px]">
        <Info size={20} className="shrink-0 text-[#176ac8]" />
        Official Sources and References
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
            <ExternalLink size={16} className="mt-1 shrink-0 text-[#176ac8]" />

            <div className="min-w-0">
              <div className="text-[12px] font-black leading-6 text-[#176ac8] sm:text-[13px]">
                {source.name}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-600">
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
    question: "What time does the London Stock Exchange open and close?",
    answer:
      "The regular London Stock Exchange Main Market trading window runs from 8:00 AM to 4:30 PM London local time, Monday through Friday, excluding exchange holidays and shortened trading days. Closing auctions may continue beyond 4:30 PM.",
  },
  {
    question: "What time does the London Stock Exchange open in New York?",
    answer:
      "The London Stock Exchange normally opens at 3:00 AM and ends its regular trading window at 11:30 AM Eastern Time. During temporary daylight-saving differences between the United States and United Kingdom, the corresponding hours are 4:00 AM to 12:30 PM Eastern Time.",
  },
  {
    question: "What are London Stock Exchange trading hours in Malaysia?",
    answer:
      "During British Summer Time, the regular London Stock Exchange trading window runs from 3:00 PM to 11:30 PM Malaysia time. During the UK winter schedule, it runs from 4:00 PM to 12:30 AM the following day.",
  },
  {
    question: "What time does the London Stock Exchange open in Indonesia and Thailand?",
    answer:
      "In Jakarta and Thailand, the regular London Stock Exchange trading window runs from 2:00 PM to 10:30 PM during British Summer Time and from 3:00 PM to 11:30 PM during the UK winter schedule. Other Indonesian time zones have different corresponding hours.",
  },
  {
    question: "Is the London Stock Exchange open on weekends?",
    answer:
      "The regular London Stock Exchange equity trading session is closed on Saturdays and Sundays. It normally operates Monday through Friday, excluding official exchange holidays. Some separate financial products may follow different trading schedules.",
  },
  {
    question: "Is the London forex session the same as the London Stock Exchange?",
    answer:
      "No. The London Stock Exchange is an organized securities exchange with formal market hours. The London forex session is a conventional period of activity in the decentralized global foreign exchange market, commonly referenced as 8:00 AM to 5:00 PM London time.",
  },
  {
    question: "What is the FTSE 100 and how can it be traded?",
    answer:
      "The FTSE 100 tracks 100 large eligible companies within the FTSE UK Index Series. Investors and traders may obtain exposure through financial products linked to the index, including funds and derivatives. Some CFD brokers offer instruments under symbols such as UK100 or FTSE100. Contract specifications, costs, trading hours and availability vary by provider.",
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
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default function LondonStockExchangePage() {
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
          <ArticleStructuredData config={ARTICLE_SEO} />
          <FAQStructuredData />
        </>
      }
      introduction={
        <>
          <Paragraph>
            The London Stock Exchange is a major international
            securities exchange and an important center for equity
            trading, capital raising and global investment.
            Its listed companies operate across banking, energy,
            healthcare, mining, consumer goods and other industries.
          </Paragraph>

          <Paragraph>
            The British equity market attracts interest from
            investors and traders across Europe, North America,
            Southeast Asia, the Middle East and other international
            markets. Its major benchmarks, including the FTSE 100,
            provide insight into the performance of UK-listed companies.
          </Paragraph>

          <Paragraph>
            This Broker Alarab guide explains{" "}
            <Strong>London Stock Exchange trading hours</Strong>,
            international time-zone conversions, the 2027 exchange
            holiday calendar, major FTSE indices and the distinction
            between the London equity market and the London forex session.
          </Paragraph>
        </>
      }
    >
      {/* SECTION 01 */}

      <ArticleSection
        id="what-is-london-stock-exchange"
        eyebrow="United Kingdom Equity Market"
        title="What Is the London Stock Exchange?"
      >
        <Paragraph>
          The London Stock Exchange, commonly abbreviated as LSE,
          is an organized securities exchange that enables companies
          to raise capital and investors to trade eligible listed
          securities through authorized market participants.
        </Paragraph>

        <Paragraph>
          London's securities trading history dates back to the
          seventeenth century, with the exchange formally established
          in 1801. Today, it operates as part of London Stock Exchange
          Group, known as LSEG.
        </Paragraph>

        <ExchangeOverview />

        <SubHeading>
          What Financial Instruments Trade on the LSE?
        </SubHeading>

        <Paragraph>
          The exchange provides access to various securities,
          including equities, exchange-traded funds, bonds and
          other listed instruments. Its markets include the Main
          Market and AIM, which serves growth-oriented companies
          under a distinct regulatory and admission framework.
        </Paragraph>

        <Note title="The LSE Is Not the London Forex Market">
          The London Stock Exchange is a securities exchange.
          The London forex session describes a period of activity
          in the global currency market. Although their reference
          opening times are similar, the two markets have different
          structures, instruments and trading arrangements.
        </Note>
      </ArticleSection>

      {/* SECTION 02 */}

      <ArticleSection
        id="london-stock-exchange-hours"
        eyebrow="Official Market Trading Hours"
        title="London Stock Exchange Opening and Closing Hours"
      >
        <Paragraph>
          The regular London Stock Exchange Main Market trading
          window begins at 08:00 and ends at 16:30 London local
          time, from Monday to Friday, excluding official exchange
          holidays and shortened trading days.
        </Paragraph>

        <Paragraph>
          This represents an eight-and-a-half-hour regular market
          window, excluding opening and closing auction periods.
          Some securities and trading services operate under
          additional auction or post-close arrangements.
        </Paragraph>

        <TradingDayTimeline />

        <SubHeading>
          Opening Auctions and Continuous Trading
        </SubHeading>

        <Paragraph>
          Opening auctions allow eligible orders to accumulate
          before an opening price is established. During continuous
          trading, prices respond to matched buy and sell orders
          submitted through the exchange's trading systems.
        </Paragraph>

        <Paragraph>
          At the end of the regular market window, eligible
          securities may enter a closing auction to establish
          official closing prices. The closing process can extend
          beyond the scheduled 16:30 session end.
        </Paragraph>

        <Note title="Exchange Hours vs Broker Trading Hours">
          Brokers offering UK equity index CFDs may provide
          trading hours that extend beyond the underlying
          exchange's regular market window. Always distinguish
          the official exchange schedule from the specific
          contract schedule published by your broker.
        </Note>
      </ArticleSection>

      {/* SECTION 03 */}

      <ArticleSection
        id="london-stock-exchange-international-times"
        eyebrow="International Time Zones"
        title="London Stock Exchange Trading Hours Around the World"
      >
        <Paragraph>
          International traders need to account for their local
          time zones when monitoring the London equity market.
          The United Kingdom changes between Greenwich Mean
          Time and British Summer Time, affecting corresponding
          opening and closing times in other countries.
        </Paragraph>

        <InternationalTradingHoursTable />

        <SubHeading>
          London Stock Exchange Hours in Southeast Asia
        </SubHeading>

        <Paragraph>
          For traders in Indonesia, Malaysia, Thailand and
          Singapore, the London equity market generally opens
          during the local afternoon and closes late in the
          evening or shortly after midnight.
        </Paragraph>

        <SoutheastAsianTradingHours />

        <Paragraph>
          In Malaysia and Singapore, the regular London market
          window runs from 15:00 to 23:30 during the UK summer
          schedule and from 16:00 to 00:30 the following day
          during the UK winter schedule.
        </Paragraph>

        <Paragraph>
          In Jakarta and Bangkok, the equivalent hours are
          14:00 to 22:30 during British Summer Time and
          15:00 to 23:30 during the UK winter period.
        </Paragraph>

        <SubHeading>
          London Stock Exchange Hours in the United States
        </SubHeading>

        <Paragraph>
          The London market normally opens several hours
          before the regular US equity trading session.
          However, British and American daylight-saving
          transitions occur on different dates, temporarily
          changing the time difference between the markets.
        </Paragraph>

        <UnitedStatesTradingHours />

        <SubHeading>
          London Stock Exchange Hours in India and the Gulf
        </SubHeading>

        <Paragraph>
          In India, the regular London trading window runs
          from 12:30 to 21:00 during British Summer Time
          and from 13:30 to 22:00 during the UK winter period.
        </Paragraph>

        <Paragraph>
          In Saudi Arabia, the corresponding opening time is
          10:00 AM in the UK summer and 11:00 AM in winter.
          In the United Arab Emirates, it is 11:00 AM in
          summer and 12:00 PM in winter.
        </Paragraph>

        <Paragraph>
          The Broker Alarab{" "}
          <InternalLink href={LINKS.marketHours}>
            global market hours tool
          </InternalLink>{" "}
          helps readers track scheduled exchange opening and
          closing times using their selected local time zone.
        </Paragraph>
      </ArticleSection>

      {/* SECTION 04 */}

      <ArticleSection
        id="london-stock-exchange-holidays"
        eyebrow="Exchange Calendar"
        title="Daylight Saving and London Stock Exchange Holidays 2027"
      >
        <Paragraph>
          The UK operates on GMT during its standard-time period
          and BST during daylight saving. Although the regular
          London market schedule remains unchanged in local time,
          its UTC reference shifts by one hour.
        </Paragraph>

        <BritishDaylightSaving />

        <SubHeading>
          London Stock Exchange Holiday Calendar 2027
        </SubHeading>

        <Paragraph>
          The published LSE business days calendar for 2027
          includes eight full weekday market holidays and two
          shortened trading days, excluding regular weekend closures.
        </Paragraph>

        <LondonHolidaysTable />

        <Paragraph>
          On December 24 and December 31, the scheduled
          market closing process begins at 12:30 London
          time, rather than the usual 16:30.
        </Paragraph>

        <EarlyClosingHours />

        <Note title="International Holiday Schedules May Differ">
          UK market holidays do not necessarily coincide with
          US, Asian or Middle Eastern exchange holidays.
          Forex markets and CFD instruments may remain
          available under different schedules, subject
          to liquidity conditions and broker arrangements.
        </Note>
      </ArticleSection>

      {/* SECTION 05 */}

      <ArticleSection
        id="london-stock-exchange-indices"
        eyebrow="FTSE UK Index Series"
        title="What Are the Major London Stock Exchange Indices?"
      >
        <Paragraph>
          The FTSE UK Index Series provides benchmarks
          representing different segments of the British
          equity market, including large-cap, mid-cap
          and eligible small-cap companies.
        </Paragraph>

        <BritishIndicesOverview />

        <SubHeading>FTSE 100 Index</SubHeading>

        <Paragraph>
          The FTSE 100 is a widely followed British equity
          benchmark. It tracks the 100 largest eligible
          companies selected under FTSE Russell's methodology,
          with constituent weights determined by applicable
          index rules.
        </Paragraph>

        <Paragraph>
          Many large companies included in the index generate
          substantial revenues outside the United Kingdom.
          As a result, the FTSE 100 responds to global economic
          developments, foreign exchange rates and commodity
          markets, in addition to domestic conditions.
        </Paragraph>

        <SubHeading>FTSE 250 Index</SubHeading>

        <Paragraph>
          The FTSE 250 tracks the next 250 eligible companies
          beyond the FTSE 100. It provides exposure to the
          mid-cap segment of the British equity market and
          can be more sensitive to domestic economic conditions.
        </Paragraph>

        <SubHeading>FTSE 350 and FTSE All-Share</SubHeading>

        <Paragraph>
          The FTSE 350 combines FTSE 100 and FTSE 250
          constituents. The FTSE All-Share also includes
          eligible FTSE SmallCap constituents, providing
          coverage of approximately 98–99% of UK market
          capitalization as defined by FTSE Russell.
        </Paragraph>

        <FTSEIndexStructure />

        <Note title="An Index Is Not the Exchange Itself">
          The FTSE 100 measures the performance of a defined
          group of eligible companies. The London Stock
          Exchange contains additional listed companies
          and instruments that are not necessarily
          included in this benchmark.
        </Note>
      </ArticleSection>

      {/* SECTION 06 */}

      <ArticleSection
        id="major-british-stocks"
        eyebrow="Listed Companies and Economic Sectors"
        title="Major British Stocks and Companies Listed in London"
      >
        <Paragraph>
          The London equity market includes internationally
          recognized companies operating across banking,
          energy, pharmaceuticals, mining, consumer goods
          and other major economic sectors.
        </Paragraph>

        <BritishStocksTable />

        <Paragraph>
          The performance of individual companies influences
          equity indices according to their respective weights.
          A significant price movement in a large constituent
          can have a greater index impact than the same
          percentage movement in a smaller constituent.
        </Paragraph>

        <Paragraph>
          FTSE index membership is reviewed periodically.
          Changes in market capitalization, corporate
          actions, listings and eligibility may result in
          additions or removals from individual indices.
        </Paragraph>

        <Note title="British Stock Prices Are Often Quoted in Pence">
          Many London-listed stocks are quoted in British
          pence, commonly identified as GBX. One hundred
          pence equals one British pound. A quoted share
          price of 500 GBX therefore represents £5 per
          share, rather than £500.
        </Note>
      </ArticleSection>

      {/* SECTION 07 */}

      <ArticleSection
        id="lse-vs-forex-session"
        eyebrow="Equity Markets vs Currency Markets"
        title="London Stock Exchange vs the London Forex Session"
      >
        <Paragraph>
          The London Stock Exchange and the London forex
          session are sometimes confused because both
          conventionally begin at 08:00 London time.
          However, they describe different financial
          markets with distinct trading arrangements.
        </Paragraph>

        <LondonMarketHoursComparison />

        <StockExchangeForexComparison />

        <Paragraph>
          Our{" "}
          <InternalLink href={LINKS.londonForex}>
            London forex session guide
          </InternalLink>{" "}
          covers currency market activity, major currency
          pairs and international forex trading schedules,
          rather than the formal opening hours of the
          London Stock Exchange.
        </Paragraph>

        <Paragraph>
          The same distinction applies to the{" "}
          <InternalLink href={LINKS.newYorkForex}>
            New York forex session
          </InternalLink>
          , which is separate from the official equity
          market hours of NYSE and Nasdaq.
        </Paragraph>

        <SubHeading>
          London Stock Exchange vs Other Global Exchanges
        </SubHeading>

        <GlobalStockExchangesComparison />

        <SubHeading>
          When Do the London and New York Stock Markets Overlap?
        </SubHeading>

        <Paragraph>
          Under the normal five-hour difference between
          London and New York, the London equity market
          closes at 11:30 AM Eastern Time, while the regular
          US equity trading session opens at 9:30 AM.
          This creates a typical two-hour overlap.
        </Paragraph>

        <LondonNewYorkStockOverlap />

        <Paragraph>
          This differs from the longer conventional
          London–New York forex session overlap. Read
          our separate{" "}
          <InternalLink href={LINKS.usStockMarket}>
            US stock market trading hours guide
          </InternalLink>{" "}
          for American equity schedules, extended trading
          sessions and exchange holidays.
        </Paragraph>
      </ArticleSection>

      {/* SECTION 08 */}

      <ArticleSection
        id="how-to-trade-uk-indices"
        eyebrow="British Stocks and Index Trading"
        title="How to Trade British Stocks and Indices"
      >
        <Paragraph>
          International market participants may access
          British equities through brokers offering direct
          share trading or financial derivatives linked
          to individual stocks and market indices.
          The available instruments depend on the
          provider and the customer's jurisdiction.
        </Paragraph>

        <BritishTradingMethods />

        <SubHeading>
          Trading the FTSE 100 Through Forex and CFD Brokers
        </SubHeading>

        <Paragraph>
          Some forex and CFD brokers offer contracts linked
          to the FTSE 100 under symbols such as UK100,
          FTSE100 or other platform-specific names.
          These instruments provide exposure to price
          movements without ownership of the underlying
          companies.
        </Paragraph>

        <Paragraph>
          Position value per index point, contract size,
          minimum trade size and margin requirements
          can differ substantially between brokers.
          A one-point movement does not necessarily
          produce the same financial result across
          different accounts and instruments.
        </Paragraph>

        <FTSETradingExample />

        <SubHeading>
          How Much Does It Cost to Trade British Indices?
        </SubHeading>

        <Paragraph>
          The total cost of trading index CFDs can include
          spreads, commissions, overnight financing and
          currency conversion charges. Cash index CFDs
          and contracts referencing futures prices may
          use different pricing and financing arrangements.
        </Paragraph>

        <IndexTradingCosts />

        <Paragraph>
          Our guide to{" "}
          <InternalLink href={LINKS.swapFees}>
            forex swap fees and overnight financing
          </InternalLink>{" "}
          explains the general concept of rollover costs.
          Index CFD financing should be calculated using
          the relevant broker's contract specifications.
        </Paragraph>

        <IndexBrokersCTA />

        <SubHeading>
          Choosing a Broker for UK Index Trading
        </SubHeading>

        <Paragraph>
          Traders comparing{" "}
          <InternalLink href={LINKS.brokers}>
            online trading brokers
          </InternalLink>{" "}
          should distinguish between direct equity access
          and derivative trading, verify the specific
          legal entity and review the instrument's
          contract terms.
        </Paragraph>

        <IndexTradingRiskChecklist />

        <Note title="Financial Leverage Increases Risk">
          Leveraged CFDs can magnify both profits and
          losses. Rapid market movements, price gaps and
          limited liquidity can result in losses that
          differ from expected execution outcomes.
          Learn more about the{" "}
          <InternalLink href={LINKS.leverageRisk}>
            risks of high-leverage trading
          </InternalLink>
          .
        </Note>
      </ArticleSection>

      {/* SECTION 09 */}

      <ArticleSection
        id="economic-factors"
        eyebrow="Economic and Monetary Policy Drivers"
        title="What Economic Factors Influence the London Stock Exchange?"
      >
        <Paragraph>
          British stocks and FTSE indices respond to
          domestic and international developments,
          including economic data, monetary policy,
          corporate earnings, currency fluctuations
          and commodity prices.
        </Paragraph>

        <BritishMarketFactors />

        <SubHeading>
          How Bank of England Interest Rates Affect UK Stocks
        </SubHeading>

        <Paragraph>
          Changes in interest rates can influence borrowing
          costs, household demand, investment decisions
          and equity valuations. Different industries
          may respond differently to monetary policy.
        </Paragraph>

        <Paragraph>
          Market reactions depend not only on whether
          interest rates rise or fall, but also on how
          the decision and accompanying guidance compare
          with expectations already reflected in asset prices.
        </Paragraph>

        <SubHeading>
          The Relationship Between the British Pound and the FTSE 100
        </SubHeading>

        <Paragraph>
          Many multinational companies listed in London
          generate revenue in foreign currencies. Changes
          in sterling can influence the reported value
          of their overseas earnings when converted into
          British pounds.
        </Paragraph>

        <SterlingMarketRelationship />

        <Paragraph>
          This does not establish a guaranteed inverse
          relationship between sterling and the FTSE 100.
          International demand, operating costs,
          hedging arrangements and wider market conditions
          can alter the relationship considerably.
        </Paragraph>

        <SubHeading>
          Monitoring British Economic Announcements
        </SubHeading>

        <Paragraph>
          Economic releases such as UK inflation,
          employment figures, GDP reports and Bank of
          England announcements can influence both
          currency and equity markets. Their timing
          can be particularly relevant during active
          European and American trading hours.
        </Paragraph>

        <BritishMarketTools />

        <SubHeading>Broker Alarab Summary</SubHeading>

        <Paragraph>
          The London Stock Exchange is an important
          component of the international financial
          system. Its major indices provide benchmarks
          for different segments of the British
          equity market.
        </Paragraph>

        <Paragraph>
          Understanding regular market hours, daylight-saving
          adjustments and exchange holidays helps international
          traders follow the market more accurately.
          Readers should also distinguish direct stock
          ownership from derivative exposure and formal
          stock exchange hours from conventional forex
          market sessions.
        </Paragraph>

        <RelatedArticles />
      </ArticleSection>

      {/* SECTION 10 */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="London Stock Exchange Trading Hours FAQ"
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
            This article is provided for educational and
            informational purposes and does not constitute
            an investment recommendation. Exchange trading
            hours, holiday schedules and index constituents
            may change. CFDs and leveraged financial
            instruments involve substantial risk and may
            result in the loss of invested capital.
            Product availability, regulatory protections
            and trading conditions depend on the broker,
            legal entity and customer jurisdiction.
          </div>
        </div>
      </ArticleSection>

    </ArticleLayout>
  );
}

/* =========================================================
   END OF ENGLISH ARTICLE
========================================================= */