import type { ReactNode } from "react";
import Link from "next/link";

import {
  CalendarDays,
  Clock3,
  Globe2,
  Coins,
  ArrowLeftRight,
  ArrowRight,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
  Wallet,
  BookOpen,
  Info,
  Building2,
  CalendarClock,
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
   GOLD AND FOREX HOLIDAY TRADING HOURS 2026
   ENGLISH ARTICLE
========================================================= */

export const revalidate = 3600;

const SLUG = "gold-forex-holiday-trading-hours-2026";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const CATEGORY = "Markets & Economy";

const CATEGORY_HREF = "/en/articles/category/markets-economy";

const ARTICLE = {
  title: "Gold and Forex Holiday Trading Hours 2026",

  seoTitle: "Gold and Forex Holiday Trading Hours 2026",

  shortTitle: "Gold and Forex Holiday Trading Hours",

  titleMain: "Gold and Forex",

  titleHighlight: "Holiday Trading Hours 2026",

  description:
    "Check gold and forex holiday trading hours for Christmas 2026 and New Year 2027, including market closures, reopening times and international local time conversions.",

  subcategory: CATEGORY,

  articleType: "Financial Market Trading Hours",

  breadcrumb: "Holiday Trading Hours 2026",

  author: "Broker Alarab Editorial Team",

  published: "2026-12-17",

  modified: "2026-12-17",

  heroAlt:
    "Gold and forex market trading hours during Christmas 2026 and New Year 2027 holidays",

  heroCaption:
    "Gold and forex trading schedules may change during year-end holidays as financial institutions close and global market liquidity declines.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  marketHours: "/en/tools/market-hours",

  economicCalendar: "/en/tools/economic-calendar",

  londonForex: "/en/articles/london-forex-session",

  newYorkForex: "/en/articles/new-york-forex-session",

  londonStockExchange:
    "/en/articles/london-stock-exchange-hours",

  usStockMarket: "/en/articles/us-stock-market-hours",

  swapFees: "/en/articles/forex-swap-fees-calculation",

  leverageRisk: "/en/articles/high-leverage-trading-risks",

  brokers: "/en/brokers",

  bestBrokers: "/en/best-brokers",

  compareAccounts: "/en/compare-accounts",

  xs: "/en/brokers/xs",

  pepperstone: "/en/brokers/pepperstone",
};

const SOURCES = {
  xs: "https://www.xs.com/en/accounts/trading-hours/normal/",

  pepperstone:
    "https://pepperstone.com/en-gb/about-us/trading-hours/",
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
    "Gold Trading",
    "Forex Market",
    "Christmas Trading Hours",
    "New Year Trading Hours",
    "Market Holidays",
    "XAUUSD",
  ],

  keywords: [
    "gold and forex holiday trading hours 2026",
    "Christmas forex trading hours 2026",
    "Christmas gold trading hours 2026",
    "XAUUSD Christmas trading hours",
    "gold market opening after Christmas",
    "forex market holidays December 2026",
    "gold market holidays 2026",
    "forex New Year trading hours 2027",
    "gold New Year trading hours 2027",
    "is forex open on Christmas Eve",
    "is gold market closed on Christmas Day",
    "when does forex reopen after Christmas",
    "when does gold market reopen after New Year",
    "gold trading hours Malaysia",
    "gold trading hours Indonesia",
    "gold trading hours Thailand",
    "gold trading hours Vietnam",
    "gold trading hours Australia",
    "gold trading hours UK",
    "forex holiday trading hours South Africa",
    "forex holiday trading hours Nigeria",
    "forex holiday trading hours Kenya",
    "December 2026 trading schedule",
    "January 2027 forex market opening",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Foreign Exchange Market",
    },
    {
      "@type": "Thing",
      name: "Gold Trading XAUUSD",
    },
    {
      "@type": "Thing",
      name: "Financial Market Holidays",
    },
    {
      "@type": "Thing",
      name: "Forex Trading Hours",
    },
    {
      "@type": "Thing",
      name: "Christmas and New Year",
    },
  ],
};

export const metadata = createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "holiday-trading-summary",
    label: "Gold and Forex Holiday Trading Summary",
  },
  {
    id: "december-2026-holiday-calendar",
    label: "December 2026 Market Holiday Calendar",
  },
  {
    id: "gold-christmas-trading-hours",
    label: "Gold Trading Hours During Christmas",
  },
  {
    id: "forex-christmas-trading-hours",
    label: "Forex Trading Hours During Christmas",
  },
  {
    id: "new-year-trading-hours",
    label: "New Year 2027 Trading Hours",
  },
  {
    id: "international-trading-hours",
    label: "Holiday Trading Hours by Country",
  },
  {
    id: "broker-holiday-trading-hours",
    label: "Broker Holiday Trading Schedules",
  },
  {
    id: "holiday-liquidity-and-spreads",
    label: "Holiday Liquidity, Spreads and Risks",
  },
  {
    id: "open-positions-during-holidays",
    label: "Managing Open Positions During Holidays",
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
      <div className="flex items-center gap-3 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <div className="shrink-0 text-[#e8bd64]">
          {icon}
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-[13px] font-black leading-6 !text-white sm:text-[17px]">
            {title}
          </div>

          {subtitle && (
            <div className="mt-1 text-[10px] leading-5 !text-slate-300 sm:text-[12px]">
              {subtitle}
            </div>
          )}
        </div>
      </div>

      {children}

      {footer && (
        <div className="border-t border-slate-200 bg-[#f8fafc] px-3 py-2.5 text-[10px] leading-6 text-slate-600 sm:px-4 sm:text-[12px]">
          {footer}
        </div>
      )}
    </div>
  );
}

function CountryFlag({
  code,
  name,
}: {
  code: string;
  name: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://flagcdn.com/w80/${code}.png`}
      alt={`${name} flag`}
      width={34}
      height={23}
      loading="lazy"
      decoding="async"
      className="!m-0 h-[18px] w-[27px] shrink-0 rounded-sm object-contain sm:h-[23px] sm:w-[34px]"
    />
  );
}

type Status = "closed" | "normal" | "early" | "expected";

function TradingStatus({
  status,
  children,
}: {
  status: Status;
  children: ReactNode;
}) {
  const colors = {
    closed: "bg-red-50 text-red-700",
    normal: "bg-emerald-50 text-emerald-700",
    early: "bg-amber-50 text-amber-700",
    expected: "bg-blue-50 text-blue-700",
  };

  return (
    <span
      className={`inline-flex items-center justify-center rounded-md px-1.5 py-1 text-center text-[10px] font-black leading-5 sm:px-2.5 sm:text-[12px] ${colors[status]}`}
    >
      {children}
    </span>
  );
}

/* =========================================================
   LAST VERIFIED DATE
========================================================= */

function LastVerifiedNotice() {
  return (
    <div className="!my-4 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-3 sm:px-4">
      <CheckCircle2
        size={22}
        className="mt-0.5 shrink-0 text-emerald-700"
      />

      <div className="min-w-0">
        <div className="text-[12px] font-black text-emerald-800 sm:text-[14px]">
          Schedule last verified: December 17, 2026
        </div>

        <div className="mt-1 text-[11px] leading-6 text-emerald-800 sm:text-[12px]">
          Trading hours are based on the published holiday
          schedules of the brokers referenced in this
          article. Additional changes may be announced
          before the holidays.
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   HOLIDAY QUICK SUMMARY
========================================================= */

function HolidayQuickSummary() {
  const items = [
    {
      date: "Dec 24",
      title: "Christmas Eve",
      value: "Gold closes early",
      description: "XS and Pepperstone",
      icon: Clock3,
      color: "border-amber-200 bg-amber-50",
      text: "text-amber-700",
    },
    {
      date: "Dec 25",
      title: "Christmas Day",
      value: "Gold and forex closed",
      description: "According to XS",
      icon: CalendarDays,
      color: "border-red-200 bg-red-50",
      text: "text-red-700",
    },
    {
      date: "Dec 31",
      title: "New Year's Eve",
      value: "Trading hours vary",
      description: "Broker-specific hours",
      icon: CalendarClock,
      color: "border-blue-200 bg-blue-50",
      text: "text-[#176ac8]",
    },
    {
      date: "Jan 1, 2027",
      title: "New Year's Day",
      value: "Gold and forex closed",
      description: "According to XS",
      icon: CalendarDays,
      color: "border-red-200 bg-red-50",
      text: "text-red-700",
    },
  ];

  return (
    <Panel
      title="Key Trading Dates During the Year-End Holidays"
      icon={<CalendarDays size={25} />}
    >
      <div className="grid grid-cols-2 items-stretch gap-2 p-2.5 sm:gap-3 sm:p-4 xl:grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.date}
              className={`flex min-w-0 flex-col rounded-xl border p-2.5 sm:p-4 ${item.color}`}
            >
              <div className="flex items-center gap-2">
                <Icon
                  size={19}
                  className={`shrink-0 ${item.text}`}
                />

                <div className="min-w-0 text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
                  {item.title}
                </div>
              </div>

              <div
                className={`mt-3 text-[19px] font-black leading-7 sm:text-[24px] ${item.text}`}
              >
                {item.date}
              </div>

              <div className="mt-1 text-[11px] font-bold leading-5 text-[#102747] sm:text-[13px]">
                {item.value}
              </div>

              <div className="mt-auto pt-1.5 text-[10px] leading-5 text-slate-600 sm:text-[11px]">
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
   HOLIDAY CALENDAR
========================================================= */

const HOLIDAY_DATES = [
  {
    day: "Thursday",
    date: "Dec 24",
    gold: "Closes 20:45",
    goldStatus: "early",
    forex: "Normal",
    forexStatus: "normal",
  },
  {
    day: "Friday",
    date: "Dec 25",
    gold: "Closed",
    goldStatus: "closed",
    forex: "Closed",
    forexStatus: "closed",
  },
  {
    day: "Sat–Sun",
    date: "Dec 26–27",
    gold: "Weekend",
    goldStatus: "closed",
    forex: "Weekend",
    forexStatus: "closed",
  },
  {
    day: "Monday",
    date: "Dec 28",
    gold: "Normal",
    goldStatus: "normal",
    forex: "Normal",
    forexStatus: "normal",
  },
  {
    day: "Tuesday",
    date: "Dec 29",
    gold: "Normal",
    goldStatus: "normal",
    forex: "Normal",
    forexStatus: "normal",
  },
  {
    day: "Wednesday",
    date: "Dec 30",
    gold: "Expected normal",
    goldStatus: "expected",
    forex: "Expected normal",
    forexStatus: "expected",
  },
  {
    day: "Thursday",
    date: "Dec 31",
    gold: "Normal",
    goldStatus: "normal",
    forex: "Normal",
    forexStatus: "normal",
  },
  {
    day: "Friday",
    date: "Jan 1, 2027",
    gold: "Closed",
    goldStatus: "closed",
    forex: "Closed",
    forexStatus: "closed",
  },
  {
    day: "Sat–Sun",
    date: "Jan 2–3",
    gold: "Weekend",
    goldStatus: "closed",
    forex: "Weekend",
    forexStatus: "closed",
  },
  {
    day: "Monday",
    date: "Jan 4",
    gold: "Expected open",
    goldStatus: "expected",
    forex: "Expected open",
    forexStatus: "expected",
  },
] as const;

function HolidayCalendar() {
  return (
    <Panel
      title="Gold and Forex Holiday Trading Schedule"
      subtitle="Based on the XS holiday schedule — GMT+2 server time"
      icon={<CalendarDays size={25} />}
      footer={
        <>
          Dates not specifically listed in the holiday
          announcement are marked according to the expected
          regular weekly schedule. Trading may reopen on
          Sunday evening in some time zones. These hours
          apply to XS and are not universal broker hours.
        </>
      }
    >
      <div dir="ltr" className="overflow-hidden">
        <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">
          <thead>
            <tr className="bg-[#edf3f9]">
              <th
                scope="col"
                className="w-[36%] px-1.5 py-3 text-center text-[11px] font-black text-[#102747] sm:text-[13px]"
              >
                Date
              </th>

              <th
                scope="col"
                className="w-[32%] px-1.5 py-3 text-center text-[11px] font-black text-[#102747] sm:text-[13px]"
              >
                Gold
              </th>

              <th
                scope="col"
                className="w-[32%] px-1.5 py-3 text-center text-[11px] font-black text-[#102747] sm:text-[13px]"
              >
                Forex
              </th>
            </tr>
          </thead>

          <tbody>
            {HOLIDAY_DATES.map((row, index) => (
              <tr
                key={row.date}
                className={`border-b border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f8fafc]"
                }`}
              >
                <th
                  scope="row"
                  className="px-1 py-2.5 text-center sm:py-3.5"
                >
                  <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                    {row.date}
                  </div>

                  <div className="text-[9px] font-medium leading-4 text-slate-500 sm:text-[11px]">
                    {row.day}
                  </div>
                </th>

                <td className="px-1 py-2 text-center">
                  <TradingStatus status={row.goldStatus}>
                    {row.gold}
                  </TradingStatus>
                </td>

                <td className="px-1 py-2 text-center">
                  <TradingStatus status={row.forexStatus}>
                    {row.forex}
                  </TradingStatus>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

/* =========================================================
   CHRISTMAS GOLD CLOSING HOURS
========================================================= */

function ChristmasGoldHours() {
  const hours = [
    {
      title: "London",
      value: "18:45",
      date: "Dec 24",
      code: "gb",
    },
    {
      title: "New York",
      value: "13:45",
      date: "Dec 24",
      code: "us",
    },
    {
      title: "Jakarta",
      value: "01:45",
      date: "Dec 25",
      code: "id",
    },
    {
      title: "Malaysia",
      value: "02:45",
      date: "Dec 25",
      code: "my",
    },
  ];

  return (
    <Panel
      title="Gold Market Closing Time on Christmas Eve"
      subtitle="Based on the published XS and Pepperstone schedules"
      icon={<Coins size={25} />}
      footer={
        <>
          The closing time of 18:45 UTC on December 24
          falls on December 25 in several Asian and
          Pacific time zones.
        </>
      }
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:grid-cols-4 sm:p-4">
        {hours.map((item) => (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-amber-100 bg-[#fffbeb] p-3 text-center sm:p-4"
          >
            <div className="flex min-h-[23px] items-center justify-center gap-1.5">
              <CountryFlag
                code={item.code}
                name={item.title}
              />

              <div className="text-[11px] font-black text-[#102747] sm:text-[13px]">
                {item.title}
              </div>
            </div>

            <div className="mt-2 text-[25px] font-black text-[#ae761e] sm:text-[32px]">
              {item.value}
            </div>

            <div className="mt-1 text-[10px] font-bold text-slate-600 sm:text-[12px]">
              {item.date}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   EXPECTED MARKET REOPENING
========================================================= */

function MarketReopening({
  date,
  confirmed,
}: {
  date: string;
  confirmed: boolean;
}) {
  const markets = [
    {
      icon: ArrowLeftRight,
      title: "Forex",
      server: "00:05",
      utc: "22:05",
      indonesia: "05:05",
      malaysia: "06:05",
    },
    {
      icon: Coins,
      title: "Gold XAUUSD",
      server: "01:05",
      utc: "23:05",
      indonesia: "06:05",
      malaysia: "07:05",
    },
  ];

  return (
    <Panel
      title={`Expected Market Reopening — ${date}`}
      subtitle={
        confirmed
          ? "Based on the return to normal XS trading hours"
          : "Estimated from the regular XS weekly schedule"
      }
      icon={<Clock3 size={25} />}
      footer={
        <>
          UTC reopening times fall on the preceding
          Sunday. Jakarta and Malaysia times fall on
          Monday morning. Any subsequent broker schedule
          changes take precedence.
        </>
      }
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-4 sm:p-4">
        {markets.map((market) => {
          const Icon = market.icon;

          return (
            <div
              key={market.title}
              className="min-w-0 rounded-xl border border-emerald-200 bg-emerald-50 p-2.5 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <Icon
                  size={22}
                  className="shrink-0 text-[#14876b]"
                />

                <div className="text-[12px] font-black text-[#102747] sm:text-[16px]">
                  {market.title}
                </div>
              </div>

              <div className="mt-3 text-center text-[28px] font-black text-[#14876b] sm:text-[38px]">
                {market.server}
              </div>

              <div className="text-center text-[10px] text-slate-600 sm:text-[12px]">
                GMT+2 server time
              </div>

              <div className="mt-3 space-y-2 border-t border-emerald-200 pt-3">
                <div className="flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1.5">
                    <Globe2
                      size={16}
                      className="shrink-0 text-slate-600"
                    />

                    <span className="text-[10px] font-bold text-slate-700 sm:text-[12px]">
                      UTC (Sun)
                    </span>
                  </div>

                  <span className="text-[12px] font-black text-[#102747] sm:text-[15px]">
                    {market.utc}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1.5">
                    <CountryFlag
                      code="id"
                      name="Indonesia"
                    />

                    <span className="text-[10px] font-bold text-slate-700 sm:text-[12px]">
                      Jakarta
                    </span>
                  </div>

                  <span className="text-[12px] font-black text-[#102747] sm:text-[15px]">
                    {market.indonesia}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1.5">
                    <CountryFlag
                      code="my"
                      name="Malaysia"
                    />

                    <span className="text-[10px] font-bold text-slate-700 sm:text-[12px]">
                      Malaysia
                    </span>
                  </div>

                  <span className="text-[12px] font-black text-[#102747] sm:text-[15px]">
                    {market.malaysia}
                  </span>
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
   NEW YEAR GOLD HOURS
========================================================= */

function NewYearGoldHours() {
  const brokers = [
    {
      name: "XS",
      status: "Normal Hours",
      statusColor: "text-[#14876b]",
      description:
        "No additional early closure for gold is specified in the December 31 holiday schedule.",
    },
    {
      name: "Pepperstone",
      status: "21:55 GMT+2",
      statusColor: "text-amber-700",
      description:
        "Early gold market closure at 19:55 UTC on December 31, 2026.",
    },
  ];

  return (
    <Panel
      title="Gold Trading Hours on December 31, 2026"
      icon={<CalendarClock size={25} />}
      footer={
        <>
          This difference demonstrates why traders should
          check their own broker's holiday schedule rather
          than relying on a single universal market closing
          time.
        </>
      }
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:gap-4 sm:p-4">
        {brokers.map((broker) => (
          <div
            key={broker.name}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-5"
          >
            <div className="text-center text-[16px] font-black text-[#102747] sm:text-[23px]">
              {broker.name}
            </div>

            <div
              className={`mt-3 text-center text-[14px] font-black leading-6 sm:text-[20px] ${broker.statusColor}`}
            >
              {broker.status}
            </div>

            <div className="mt-2 text-center text-[10px] leading-6 text-slate-600 sm:text-[12px]">
              {broker.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   INTERNATIONAL HOLIDAY TRADING HOURS

   Dec 24: 18:45 UTC
   Dec 31: 19:55 UTC — Pepperstone only
========================================================= */

const INTERNATIONAL_MARKETS = [
  {
    name: "Vietnam",
    code: "vn",
    offset: "ICT / UTC+7",
    christmas: "01:45",
    christmasNextDay: true,
    newYear: "02:55",
    newYearNextDay: true,
  },
  {
    name: "Indonesia",
    code: "id",
    offset: "Jakarta / UTC+7",
    christmas: "01:45",
    christmasNextDay: true,
    newYear: "02:55",
    newYearNextDay: true,
  },
  {
    name: "Malaysia",
    code: "my",
    offset: "MYT / UTC+8",
    christmas: "02:45",
    christmasNextDay: true,
    newYear: "03:55",
    newYearNextDay: true,
  },
  {
    name: "United Kingdom",
    code: "gb",
    offset: "GMT / UTC+0",
    christmas: "18:45",
    christmasNextDay: false,
    newYear: "19:55",
    newYearNextDay: false,
  },
  {
    name: "Australia",
    code: "au",
    offset: "Sydney / UTC+11",
    christmas: "05:45",
    christmasNextDay: true,
    newYear: "06:55",
    newYearNextDay: true,
  },
  {
    name: "South Africa",
    code: "za",
    offset: "SAST / UTC+2",
    christmas: "20:45",
    christmasNextDay: false,
    newYear: "21:55",
    newYearNextDay: false,
  },
  {
    name: "Singapore",
    code: "sg",
    offset: "SGT / UTC+8",
    christmas: "02:45",
    christmasNextDay: true,
    newYear: "03:55",
    newYearNextDay: true,
  },
  {
    name: "Ghana",
    code: "gh",
    offset: "GMT / UTC+0",
    christmas: "18:45",
    christmasNextDay: false,
    newYear: "19:55",
    newYearNextDay: false,
  },
  {
    name: "Nigeria",
    code: "ng",
    offset: "WAT / UTC+1",
    christmas: "19:45",
    christmasNextDay: false,
    newYear: "20:55",
    newYearNextDay: false,
  },
  {
    name: "Thailand",
    code: "th",
    offset: "ICT / UTC+7",
    christmas: "01:45",
    christmasNextDay: true,
    newYear: "02:55",
    newYearNextDay: true,
  },
  {
    name: "Philippines",
    code: "ph",
    offset: "PHT / UTC+8",
    christmas: "02:45",
    christmasNextDay: true,
    newYear: "03:55",
    newYearNextDay: true,
  },
  {
    name: "Kenya",
    code: "ke",
    offset: "EAT / UTC+3",
    christmas: "21:45",
    christmasNextDay: false,
    newYear: "22:55",
    newYearNextDay: false,
  },
];

function InternationalTradingHours() {
  return (
    <Panel
      title="Gold Holiday Closing Times by Country"
      subtitle="All times converted to the corresponding local time zone"
      icon={<Globe2 size={25} />}
      footer={
        <>
          December 24 timings apply to XS and Pepperstone.
          December 31 timings apply to Pepperstone only.
          (+1) indicates the following local calendar day:
          December 25 or January 1, respectively.
          Indonesian times refer to Jakarta (WIB), while
          Australian times refer to Sydney (AEDT).
        </>
      }
    >
      <div dir="ltr" className="overflow-hidden">
        <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">
          <thead>
            <tr className="bg-[#edf3f9]">
              <th
                scope="col"
                className="w-[43%] px-2 py-3 text-left text-[11px] font-black text-[#102747] sm:px-4 sm:text-[13px]"
              >
                Country
              </th>

              <th
                scope="col"
                className="w-[28.5%] px-1 py-3 text-center text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]"
              >
                Dec 24

                <span className="block text-[9px] font-medium text-slate-500 sm:text-[11px]">
                  Both brokers
                </span>
              </th>

              <th
                scope="col"
                className="w-[28.5%] px-1 py-3 text-center text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]"
              >
                Dec 31

                <span className="block text-[9px] font-medium text-slate-500 sm:text-[11px]">
                  Pepperstone
                </span>
              </th>
            </tr>
          </thead>

          <tbody>
            {INTERNATIONAL_MARKETS.map((country, index) => (
              <tr
                key={country.code}
                className={`border-b border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f8fafc]"
                }`}
              >
                <th
                  scope="row"
                  className="px-2 py-2.5 text-left sm:px-4 sm:py-3"
                >
                  <div className="flex items-center gap-2">
                    <CountryFlag
                      code={country.code}
                      name={country.name}
                    />

                    <div className="min-w-0">
                      <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                        {country.name}
                      </div>

                      <div className="hidden text-[10px] font-medium text-slate-500 sm:block">
                        {country.offset}
                      </div>
                    </div>
                  </div>
                </th>

                <td className="px-1 py-2.5 text-center">
                  <div className="text-[13px] font-black text-[#176ac8] sm:text-[17px]">
                    {country.christmas}
                  </div>

                  {country.christmasNextDay && (
                    <div className="text-[9px] font-bold leading-4 text-slate-500 sm:text-[10px]">
                      Dec 25 (+1)
                    </div>
                  )}
                </td>

                <td className="px-1 py-2.5 text-center">
                  <div className="text-[13px] font-black text-amber-700 sm:text-[17px]">
                    {country.newYear}
                  </div>

                  {country.newYearNextDay && (
                    <div className="text-[9px] font-bold leading-4 text-slate-500 sm:text-[10px]">
                      Jan 1 (+1)
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

/* =========================================================
   GLOBAL TIME REFERENCE
========================================================= */

function GlobalTimeReference() {
  const locations = [
    {
      name: "UTC / London",
      code: "gb",
      christmas: "18:45",
      newYear: "19:55",
    },
    {
      name: "New York (EST)",
      code: "us",
      christmas: "13:45",
      newYear: "14:55",
    },
  ];

  return (
    <Panel
      title="Global Trading Time Reference"
      icon={<Globe2 size={25} />}
      footer={
        <>
          New York observes Eastern Standard Time
          (UTC−5) during December. The December 31
          closing time is specific to Pepperstone.
        </>
      }
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:gap-4 sm:p-4">
        {locations.map((location) => (
          <div
            key={location.name}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4"
          >
            <div className="flex items-center gap-2">
              <CountryFlag
                code={location.code}
                name={location.name}
              />

              <div className="min-w-0 text-[11px] font-black text-[#102747] sm:text-[14px]">
                {location.name}
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <div>
                <div className="text-[10px] text-slate-500 sm:text-[12px]">
                  Dec 24
                </div>

                <div className="text-[19px] font-black text-[#176ac8] sm:text-[26px]">
                  {location.christmas}
                </div>
              </div>

              <div>
                <div className="text-[10px] text-slate-500 sm:text-[12px]">
                  Dec 31
                </div>

                <div className="text-[19px] font-black text-amber-700 sm:text-[26px]">
                  {location.newYear}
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
   BROKER HOLIDAY SCHEDULE COMPARISON
========================================================= */

const BROKER_SCHEDULE = [
  {
    name: "XS",
    review: LINKS.xs,
    source: SOURCES.xs,
    christmasEve: "20:45",
    christmas: "Closed",
    newYearEve: "Normal Hours",
    newYear: "Closed",
  },
  {
    name: "Pepperstone",
    review: LINKS.pepperstone,
    source: SOURCES.pepperstone,
    christmasEve: "20:45",
    christmas: "Closed",
    newYearEve: "21:55",
    newYear: "Closed",
  },
];

function BrokerHolidaySchedules() {
  return (
    <Panel
      title="Gold Holiday Trading Hours by Broker"
      subtitle="XAUUSD — GMT+2 server time"
      icon={<Building2 size={25} />}
    >
      <div className="grid grid-cols-1 items-stretch gap-3 bg-[#f3f7fb] p-3 md:grid-cols-2 sm:p-4">
        {BROKER_SCHEDULE.map((broker) => (
          <div
            key={broker.name}
            className="min-w-0 overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
          >
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-3.5 py-3.5">
              <div className="text-[20px] font-black text-[#102747] sm:text-[24px]">
                {broker.name}
              </div>

              <div className="flex items-center gap-1 text-[10px] font-black text-emerald-700 sm:text-[11px]">
                <CheckCircle2 size={15} />

                Published
              </div>
            </div>

            <div className="divide-y divide-slate-100 px-3.5">
              {[
                {
                  date: "December 24",
                  value: broker.christmasEve,
                },
                {
                  date: "December 25",
                  value: broker.christmas,
                },
                {
                  date: "December 31",
                  value: broker.newYearEve,
                },
                {
                  date: "January 1",
                  value: broker.newYear,
                },
              ].map((item) => (
                <div
                  key={item.date}
                  className="flex items-center justify-between gap-2 py-2.5 sm:py-3"
                >
                  <span className="text-[12px] font-bold text-slate-600 sm:text-[13px]">
                    {item.date}
                  </span>

                  <span
                    className={`text-[12px] font-black sm:text-[14px] ${
                      item.value === "Closed"
                        ? "text-red-700"
                        : item.value === "Normal Hours"
                          ? "text-emerald-700"
                          : "text-[#176ac8]"
                    }`}
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 p-3">
              <Link
                href={broker.review}
                className="!flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 text-center text-[11px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:text-[12px]"
              >
                Broker Review

                <ArrowRight size={14} className="shrink-0" />
              </Link>

              <a
                href={broker.source}
                target="_blank"
                rel="noopener noreferrer"
                className="!flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-[#dce6ef] bg-[#f8fafc] px-2 text-center text-[11px] font-black !text-[#102747] !no-underline hover:bg-slate-100 sm:text-[12px]"
              >
                Official Schedule

                <ExternalLink size={14} className="shrink-0" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   HOLIDAY TRADING RISKS
========================================================= */

function HolidayTradingRisks() {
  const risks = [
    {
      icon: ArrowLeftRight,
      title: "Wider Spreads",
      description:
        "The difference between bid and ask prices may increase as available liquidity declines.",
    },
    {
      icon: TrendingUp,
      title: "Price Gaps",
      description:
        "The reopening price may differ from the last available price before the holiday closure.",
    },
    {
      icon: AlertTriangle,
      title: "Slippage",
      description:
        "Orders may be executed at a different price under reduced-liquidity conditions.",
    },
    {
      icon: Wallet,
      title: "Margin Changes",
      description:
        "Brokers may adjust margin requirements according to their terms and market conditions.",
    },
  ];

  return (
    <Panel
      title="Key Holiday Trading Risks"
      icon={<AlertTriangle size={25} />}
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 lg:grid-cols-4 sm:p-4">
        {risks.map((risk) => {
          const Icon = risk.icon;

          return (
            <div
              key={risk.title}
              className="min-w-0 rounded-xl border border-amber-200 bg-[#fffbeb] p-3 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700 sm:h-10 sm:w-10">
                  <Icon size={19} />
                </div>

                <div className="min-w-0 text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
                  {risk.title}
                </div>
              </div>

              <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                {risk.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   OPEN POSITION CHECKLIST
========================================================= */

function HolidayChecklist() {
  const items = [
    {
      title: "Check instrument closing times",
      description:
        "Confirm the schedule for the specific symbol, such as XAUUSD or EURUSD.",
    },
    {
      title: "Review your free margin",
      description:
        "Consider the impact of potential margin requirement changes on open positions.",
    },
    {
      title: "Review stop-loss orders",
      description:
        "Standard stop-loss orders do not guarantee an execution price during market gaps.",
    },
    {
      title: "Check overnight financing",
      description:
        "Swap and financing schedules may change around banking holidays.",
    },
    {
      title: "Confirm reopening times",
      description:
        "Spreads may be wider during the initial period after the market reopens.",
    },
    {
      title: "Monitor broker announcements",
      description:
        "Review platform notifications and official emails before the market closes.",
    },
  ];

  return (
    <Panel
      title="Christmas and New Year Trading Checklist"
      icon={<ShieldCheck size={25} />}
    >
      <div className="grid grid-cols-1 gap-2 p-3 sm:grid-cols-2 sm:gap-3 sm:p-4">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex min-w-0 items-start gap-2.5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3"
          >
            <CheckCircle2
              size={20}
              className="mt-0.5 shrink-0 text-[#14876b]"
            />

            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-black leading-5 text-[#102747] sm:text-[14px]">
                {item.title}
              </div>

              <div className="mt-1 text-[11px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
                {item.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   MARKET TOOLS AND COMMERCIAL LINKS
========================================================= */

function MarketToolsCTA() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl bg-gradient-to-r from-[#102747] via-[#173b60] to-[#165787] p-4 sm:p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 sm:h-14 sm:w-14">
          <CalendarClock
            size={28}
            className="text-[#e8bd64]"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-[15px] font-black leading-7 !text-white sm:text-[22px]">
            Track Global Financial Markets
          </div>

          <div className="mt-1 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">
            Explore global market sessions and follow
            important economic events affecting financial markets.
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <Link
          href={LINKS.marketHours}
          className="!flex min-h-[46px] items-center justify-center gap-1.5 rounded-lg bg-[#e8bd64] px-2 py-2 text-center text-[11px] font-black !text-[#102747] !no-underline hover:bg-[#f1ce83] sm:text-[13px]"
        >
          <Clock3 size={18} className="shrink-0" />

          Market Hours
        </Link>

        <Link
          href={LINKS.economicCalendar}
          className="!flex min-h-[46px] items-center justify-center gap-1.5 rounded-lg border border-white/30 bg-white/10 px-2 py-2 text-center text-[11px] font-black !text-white !no-underline hover:bg-white/20 sm:text-[13px]"
        >
          <CalendarDays size={18} className="shrink-0" />

          Economic Calendar
        </Link>
      </div>

      <div className="mt-3 text-[10px] leading-5 !text-slate-300 sm:text-[11px]">
        For exceptional holiday hours, always check
        your broker's official trading schedule.
      </div>
    </div>
  );
}

function BrokerComparisonCTA() {
  return (
    <div className="!my-6 rounded-xl border border-blue-200 bg-blue-50 p-3.5 sm:p-5">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#176ac8] sm:h-12 sm:w-12">
          <Building2 size={25} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-[13px] font-black text-[#102747] sm:text-[17px]">
            Compare Gold and Forex Brokers
          </div>

          <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
            Explore broker regulation, trading accounts,
            execution conditions and trading costs.
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <Link
          href={LINKS.brokers}
          className="!flex min-h-[43px] items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 text-center text-[11px] font-black !text-white !no-underline sm:text-[13px]"
        >
          Broker Reviews

          <ArrowRight size={15} className="shrink-0" />
        </Link>

        <Link
          href={LINKS.compareAccounts}
          className="!flex min-h-[43px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[11px] font-black !text-[#102747] !no-underline sm:text-[13px]"
        >
          Compare Accounts

          <ArrowLeftRight size={15} className="shrink-0" />
        </Link>
      </div>
    </div>
  );
}

/* =========================================================
   OFFICIAL REFERENCES
========================================================= */

function ArticleReferences() {
  const references = [
    {
      name: "XS",
      title: "Official Trading Hours and Holiday Schedule",
      href: SOURCES.xs,
    },
    {
      name: "Pepperstone",
      title: "Market Trading Hours and December 2026 Holidays",
      href: SOURCES.pepperstone,
    },
  ];

  return (
    <Panel
      title="Official Trading Schedule Sources"
      subtitle="Accessed December 17, 2026"
      icon={<BookOpen size={24} />}
      footer={
        <>
          Information is based on the published broker
          schedules. These providers may subsequently
          update or replace their holiday announcements.
        </>
      }
    >
      <div className="grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-2 sm:p-4">
        {references.map((reference) => (
          <a
            key={reference.name}
            href={reference.href}
            target="_blank"
            rel="noopener noreferrer"
            className="!flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 !no-underline transition hover:border-blue-200 hover:bg-blue-50 sm:p-4"
          >
            <div className="min-w-0 flex-1">
              <div className="text-[14px] font-black text-[#102747]">
                {reference.name}
              </div>

              <div className="mt-1 text-[11px] leading-5 text-slate-600 sm:text-[12px]">
                {reference.title}
              </div>
            </div>

            <ExternalLink
              size={19}
              className="shrink-0 text-[#176ac8]"
            />
          </a>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "What time does the gold market close on Christmas Eve 2026?",

    answer:
      "According to the published XS and Pepperstone schedules, XAUUSD closes early on Thursday, December 24, 2026, at 18:45 UTC, equivalent to 13:45 in New York and 01:45 on December 25 in Jakarta. Other brokers may publish different closing times.",
  },
  {
    question:
      "Is the gold market closed on Christmas Day 2026?",

    answer:
      "Yes. XS and Pepperstone have announced that gold trading will be closed on Friday, December 25, 2026, followed by the regular weekend closure.",
  },
  {
    question:
      "Is the forex market open on Christmas Eve 2026?",

    answer:
      "According to the XS holiday schedule, forex pairs operate during their normal trading hours on December 24. However, other brokers may apply shortened sessions, and market liquidity may be reduced.",
  },
  {
    question:
      "When does the gold market reopen after Christmas 2026?",

    answer:
      "XS is scheduled to resume regular trading hours on Monday, December 28, 2026. Its normal weekly gold opening time is 01:05 GMT+2, equivalent to 23:05 UTC on Sunday, December 27, subject to further schedule changes.",
  },
  {
    question:
      "Is gold trading available on December 31, 2026?",

    answer:
      "Yes, but trading hours depend on the broker. XS has published normal trading hours for gold, while Pepperstone has announced an early closure at 21:55 GMT+2, equivalent to 19:55 UTC.",
  },
  {
    question:
      "Is the forex market closed on New Year's Day 2027?",

    answer:
      "XS has announced that forex pricing will be unavailable on Friday, January 1, 2027. Traders should confirm the holiday arrangements with their own broker.",
  },
  {
    question:
      "When does the forex market reopen after New Year 2027?",

    answer:
      "Forex trading is expected to resume on Monday, January 4, 2027, in the server time zones of many brokers, or on Sunday evening, January 3, in UTC and US time zones. Exact opening times remain subject to broker announcements.",
  },
  {
    question:
      "What time does gold close during Christmas in Malaysia?",

    answer:
      "The December 24 closure announced by XS and Pepperstone corresponds to 02:45 Malaysia Time on December 25, 2026. This conversion reflects the eight-hour difference between Malaysia and UTC.",
  },
  {
    question:
      "Can I close a gold position during the Christmas holiday?",

    answer:
      "A position generally cannot be closed while trading is suspended and executable prices are unavailable. Open positions remain subject to the broker's terms until trading resumes.",
  },
  {
    question:
      "Are forex spreads wider during Christmas and New Year?",

    answer:
      "Forex spreads may widen as market participation and available liquidity decline, particularly before holiday closures and immediately after markets reopen. The extent of any spread widening cannot be guaranteed in advance.",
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

export default function GoldForexHolidayTradingHoursPage() {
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
            Gold and forex trading hours often change
            during the Christmas and New Year holidays
            as banks, financial institutions and liquidity
            providers reduce their market activity.
          </Paragraph>

          <Paragraph>
            The 2026 year-end holiday schedule is
            particularly important because Christmas Day
            falls on Friday, December 25, while New Year's
            Day falls on Friday, January 1, 2027.
            Both holidays are followed by the regular
            weekend closure.
          </Paragraph>

          <Paragraph>
            This Broker Alarab guide explains{" "}
            <Strong>
              gold and forex holiday trading hours for 2026
            </Strong>
            , including early market closures, expected
            reopening times, published broker schedules
            and local time conversions across major
            international markets.
          </Paragraph>

          <LastVerifiedNotice />
        </>
      }
    >

      {/* =================================================
          SECTION 01
      ================================================= */}

      <ArticleSection
        id="holiday-trading-summary"
        eyebrow="Holiday Trading Hours"
        title="Gold and Forex Holiday Trading Hours 2026: Quick Summary"
      >
        <Paragraph>
          The main changes to gold and forex trading
          schedules take place between Thursday,
          December 24, 2026, and Monday, January 4, 2027.
        </Paragraph>

        <HolidayQuickSummary />

        <Paragraph>
          According to published schedules from XS
          and Pepperstone, gold trading closes early
          on December 24 and remains closed on
          December 25. However, the brokers have
          announced different gold trading arrangements
          for New Year's Eve.
        </Paragraph>

        <Note title="Are holiday trading hours the same for every broker?">
          No. There is no single holiday timetable
          applicable to every forex and CFD broker.
          Exact trading hours depend on the provider,
          financial instrument, trading platform and
          relevant brokerage entity.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 02
      ================================================= */}

      <ArticleSection
        id="december-2026-holiday-calendar"
        eyebrow="Financial Market Holidays"
        title="December 2026 and January 2027 Market Holiday Calendar"
      >
        <Paragraph>
          The following calendar illustrates gold and
          forex trading availability during Christmas
          and New Year, based on the published XS
          holiday schedule. Expected normal trading
          dates are identified separately where they
          are not explicitly listed in the announcement.
        </Paragraph>

        <HolidayCalendar />

        <SubHeading>
          Are markets closed on Monday, December 28?
        </SubHeading>

        <Paragraph>
          Monday, December 28, 2026, is the substitute
          Boxing Day holiday in the United Kingdom
          and some other jurisdictions. Nevertheless,
          XS has published normal trading hours for
          gold and forex pairs on that date.
        </Paragraph>

        <Paragraph>
          This does not mean that every financial
          market will operate normally. Some stock
          exchanges, equity CFDs and indices may
          remain closed because of local public holidays.
        </Paragraph>

        <Paragraph>
          For more information on exchange-specific
          trading schedules, see our guide to the{" "}
          <InternalLink href={LINKS.londonStockExchange}>
            London Stock Exchange trading hours
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 03
      ================================================= */}

      <ArticleSection
        id="gold-christmas-trading-hours"
        eyebrow="Gold Trading XAUUSD"
        title="What Time Does the Gold Market Close for Christmas 2026?"
      >
        <Paragraph>
          XS and Pepperstone have both announced
          an early closing time for gold against
          the US dollar (XAUUSD) on Thursday,
          December 24, 2026.
        </Paragraph>

        <Paragraph>
          Gold trading is scheduled to close at
          20:45 GMT+2, equivalent to 18:45 UTC
          or 13:45 Eastern Standard Time in New York.
        </Paragraph>

        <ChristmasGoldHours />

        <Paragraph>
          Gold trading will be closed at both
          brokers on Friday, December 25, followed
          by the weekend closure.
        </Paragraph>

        <Paragraph>
          These schedules relate to broker-provided
          gold CFDs. Exchange-traded gold futures,
          physical bullion markets and other gold
          investment products may follow different
          trading hours.
        </Paragraph>

        <SubHeading>
          When does the gold market reopen after Christmas?
        </SubHeading>

        <Paragraph>
          The XS holiday schedule indicates a return
          to normal gold trading hours on Monday,
          December 28. Its regular weekly opening
          time for gold is 01:05 GMT+2, provided
          no additional changes are announced.
        </Paragraph>

        <MarketReopening
          date="December 28"
          confirmed={true}
        />

        <Note title="Pay attention to your local calendar date">
          Gold may close or reopen on a different
          local calendar date depending on your
          time zone. For example, the December 24
          closing time in London corresponds to
          the early hours of December 25 in Malaysia,
          Singapore and Indonesia.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 04
      ================================================= */}

      <ArticleSection
        id="forex-christmas-trading-hours"
        eyebrow="Foreign Exchange Market"
        title="Forex Trading Hours During Christmas 2026"
      >
        <Paragraph>
          The forex market normally operates around
          the clock during five trading days each
          week. However, the usual 24-hour trading
          cycle does not guarantee uninterrupted
          availability during major international holidays.
        </Paragraph>

        <Paragraph>
          According to the XS holiday announcement,
          forex pairs will operate during their
          regular trading hours on Thursday,
          December 24. Forex pricing will be
          unavailable on Friday, December 25.
        </Paragraph>

        <SubHeading>
          Does normal trading availability mean normal liquidity?
        </SubHeading>

        <Paragraph>
          Not necessarily. Currency markets can remain
          available for trading while participation
          from banks, financial institutions and
          liquidity providers declines.
        </Paragraph>

        <Paragraph>
          Reduced participation can affect spreads,
          execution quality and the market's sensitivity
          to unexpected economic developments.
        </Paragraph>

        <Paragraph>
          These effects may be particularly relevant
          during the{" "}
          <InternalLink href={LINKS.londonForex}>
            London forex session
          </InternalLink>
          {" "}and the{" "}
          <InternalLink href={LINKS.newYorkForex}>
            New York forex session
          </InternalLink>
          , which are normally important periods
          of activity for major currency pairs.
        </Paragraph>

        <Paragraph>
          Always refer to your broker's instrument-specific
          timetable for the actual availability of each
          currency pair during the holiday period.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 05
      ================================================= */}

      <ArticleSection
        id="new-year-trading-hours"
        eyebrow="New Year 2027"
        title="Gold and Forex Trading Hours for New Year 2027"
      >
        <Paragraph>
          Thursday, December 31, 2026, is the
          final day of the calendar year. Trading
          availability may vary significantly across
          brokers and financial instruments on
          New Year's Eve.
        </Paragraph>

        <Paragraph>
          The XS schedule does not specify an
          additional early closure for gold or
          forex on December 31. Pepperstone,
          however, has announced an early closing
          time of 21:55 GMT+2 for XAUUSD.
        </Paragraph>

        <NewYearGoldHours />

        <SubHeading>
          Is the market closed on January 1, 2027?
        </SubHeading>

        <Paragraph>
          XS has announced that gold and forex
          pricing will be unavailable on Friday,
          January 1, 2027. Pepperstone has also
          announced that gold trading will be
          closed on New Year's Day.
        </Paragraph>

        <SubHeading>
          When do gold and forex reopen after New Year?
        </SubHeading>

        <Paragraph>
          Following New Year's Day and the weekend,
          trading is expected to resume on Monday,
          January 4, 2027, in the server time zones
          of many brokers, or on Sunday evening,
          January 3, in UTC and US time zones.
        </Paragraph>

        <MarketReopening
          date="January 4, 2027"
          confirmed={false}
        />

        <Note title="January 4 reopening times are estimates">
          These times are based on the regular
          XS weekly trading schedule rather than
          a separate January 4 holiday reopening
          announcement. Traders should check for
          subsequent schedule updates.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 06
      ================================================= */}

      <ArticleSection
        id="international-trading-hours"
        eyebrow="International Trading Hours"
        title="Christmas and New Year Gold Trading Hours by Country"
      >
        <Paragraph>
          Forex and CFD brokers frequently publish
          their trading schedules using server time.
          However, the time displayed on a trading
          platform may differ from the trader's
          local time and even the local calendar date.
        </Paragraph>

        <Paragraph>
          The following table converts the announced
          gold closing times for December 24 and
          December 31 into local time across 12
          international markets.
        </Paragraph>

        <InternationalTradingHours />

        <SubHeading>
          Gold trading hours in Southeast Asia
        </SubHeading>

        <Paragraph>
          In Indonesia, Vietnam and Thailand, the
          December 24 early closure takes place
          at 01:45 on December 25. In Malaysia,
          Singapore and the Philippines, the same
          closing event occurs at 02:45 on
          December 25.
        </Paragraph>

        <Paragraph>
          Australian traders should also consider
          regional time differences. The corresponding
          closing time is 05:45 on December 25
          in Sydney, which observes Australian
          Eastern Daylight Time during December.
        </Paragraph>

        <GlobalTimeReference />

        <MarketToolsCTA />
      </ArticleSection>

      {/* =================================================
          SECTION 07
      ================================================= */}

      <ArticleSection
        id="broker-holiday-trading-hours"
        eyebrow="Broker Trading Schedules"
        title="Gold and Forex Holiday Trading Hours by Broker"
      >
        <Paragraph>
          Forex and CFD brokers generally publish
          special holiday schedules covering currencies,
          precious metals, energy products, indices
          and other financial instruments.
        </Paragraph>

        <Paragraph>
          The comparison below presents the gold
          holiday trading hours published by two
          brokers reviewed on Broker Alarab, as
          verified on December 17, 2026.
        </Paragraph>

        <BrokerHolidaySchedules />

        <SubHeading>
          How can you check your broker's holiday trading hours?
        </SubHeading>

        <Paragraph>
          If you trade with another provider, check
          its official trading hours page, platform
          notifications or holiday-related emails
          before the scheduled market closure.
        </Paragraph>

        <Paragraph>
          Always check the exact trading symbol.
          Gold trading hours may differ from silver,
          crude oil, stock indices and major currency
          pairs, even when those instruments are
          offered by the same broker.
        </Paragraph>

        <BrokerComparisonCTA />
      </ArticleSection>

      {/* =================================================
          SECTION 08
      ================================================= */}

      <ArticleSection
        id="holiday-liquidity-and-spreads"
        eyebrow="Market Liquidity and Risk"
        title="How Do Christmas and New Year Holidays Affect Gold and Forex?"
      >
        <Paragraph>
          The impact of year-end holidays extends
          beyond changes to market opening and
          closing times. Reduced trading activity
          can also influence spreads, liquidity
          and order execution.
        </Paragraph>

        <HolidayTradingRisks />

        <SubHeading>
          Can gold prices move sharply during the holidays?
        </SubHeading>

        <Paragraph>
          Lower trading volumes do not necessarily
          mean lower volatility. Markets with limited
          liquidity can become more sensitive to
          large orders and unexpected economic news.
        </Paragraph>

        <Paragraph>
          There is also no reliable rule that gold
          must rise or fall during Christmas or
          New Year. Directional price movements
          depend on a range of economic, monetary
          and financial factors.
        </Paragraph>

        <Paragraph>
          These conditions can make risk management
          more challenging for leveraged traders.
          Our guide to{" "}
          <InternalLink href={LINKS.leverageRisk}>
            high leverage trading risks
          </InternalLink>
          {" "}explains how leverage can magnify
          the impact of adverse price movements.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 09
      ================================================= */}

      <ArticleSection
        id="open-positions-during-holidays"
        eyebrow="Position Management"
        title="How to Manage Open Trading Positions During the Holidays"
      >
        <Paragraph>
          Gold and forex positions are not necessarily
          closed automatically when the Christmas
          or New Year holiday begins. An existing
          position may remain open until trading
          resumes, subject to the broker's terms,
          account conditions and margin requirements.
        </Paragraph>

        <Paragraph>
          When trading is suspended, traders
          generally cannot execute new positions
          or close existing positions in the
          affected instrument. Pending orders may
          also remain unexecuted until prices
          become available again.
        </Paragraph>

        <HolidayChecklist />

        <SubHeading>
          Are overnight financing fees charged during holidays?
        </SubHeading>

        <Paragraph>
          Overnight financing schedules and swap
          multipliers may change around banking holidays
          because of differences in currency settlement
          dates and funding arrangements.
        </Paragraph>

        <Paragraph>
          A market closure does not necessarily
          eliminate financing costs associated with
          holding an open position.
        </Paragraph>

        <Paragraph>
          For a detailed explanation of these costs,
          see our guide to{" "}
          <InternalLink href={LINKS.swapFees}>
            forex swap fees and how they are calculated
          </InternalLink>
          .
        </Paragraph>

        <Note title="Market gaps when trading resumes">
          The first available market price after a
          holiday may differ from the final price
          before the closure. A standard stop-loss
          order may therefore be executed at an
          available market price rather than the
          exact level originally requested.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 10
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Gold and Forex Holiday Trading Hours 2026: FAQs"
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

        <div className="!mt-6 flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 sm:p-4">
          <Info
            size={22}
            className="mt-0.5 shrink-0 text-[#176ac8]"
          />

          <div className="min-w-0">
            <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
              Important Trading Schedule Notice
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              This article is provided for general
              informational purposes and does not
              constitute trading advice. Trading hours
              may change following broker announcements
              or exceptional market conditions.
              Always verify the latest official
              trading schedule before opening or
              maintaining positions during holidays.
            </div>
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}