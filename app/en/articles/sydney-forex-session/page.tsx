import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  ArrowLeftRight,
  Clock3,
  CalendarDays,
  Globe2,
  Landmark,
  TrendingUp,
  BarChart3,
  AlertTriangle,
  Info,
  ExternalLink,
  BookOpen,
  Coins,
  Layers3,
  Sun,
  Moon,
} from "lucide-react";

import ArticleLayout from "@/app/components/editorial/ArticleLayout";

import {
  ArticleSection,
  SubHeading,
  Paragraph,
  Strong,
  ArticleList,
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
   MARKETS & ECONOMY
   SYDNEY FOREX SESSION
========================================================= */

const SLUG = "sydney-forex-session";

const CATEGORY = "Markets & Economy";

const CATEGORY_HREF =
  "/en/articles/category/financial-markets-economy";

const HERO_IMAGE =
  "/articles/sydney-forex-session.webp";

const ARTICLE = {
  title: "Sydney Forex Session – Trading Hours and Currency Pairs",

  seoTitle: "Sydney Forex Session: Trading Hours and Currency Pairs",

  shortTitle: "Sydney Forex Session",

  description:
    "Discover Sydney forex session hours in Australia, the UK, Asia and Africa, major AUD and NZD currency pairs, daylight saving, weekly market openings and the Tokyo session overlap.",

  subcategory: CATEGORY,

  author: "Broker Alarab Editorial Team",

  published: "2026-12-20",

  modified: "2026-12-20",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const sources = [
  {
    title: "NSW Government – Daylight Saving",
    url: "https://www.nsw.gov.au/about-nsw/daylight-saving",
  },
  {
    title: "Reserve Bank of Australia – Monetary Policy Board",
    url: "https://www.rba.gov.au/about-rba/boards/monetary-policy-board/",
  },
];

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

  imageAlt:
    "Sydney forex trading session featuring Sydney Harbour, Australian and New Zealand currencies and global foreign exchange market activity",

  imageWidth: 1774,
  imageHeight: 887,

  hasTranslation: true,

  tags: [
    "Sydney forex session",
    "Forex trading sessions",
    "Australian dollar",
    "New Zealand dollar",
    "Forex market hours",
    "Australian trading hours",
    "Sydney Tokyo overlap",
  ],

  keywords: [
    "Sydney forex session",
    "Sydney session forex time",
    "Sydney forex session trading hours",
    "Sydney forex market opening time",
    "Sydney session opening and closing time",
    "Sydney forex session UTC",
    "Sydney forex session UK time",
    "Sydney forex session Australian time",
    "Sydney forex session Malaysia time",
    "Sydney forex session Indonesia time",
    "Sydney forex session Singapore time",
    "Sydney forex session Thailand time",
    "Sydney forex session South Africa time",
    "Sydney Tokyo forex session overlap",
    "Sydney session currency pairs",
    "Australian daylight saving forex hours",
    "AUD USD trading session",
    "NZD USD trading session",
    "Forex market Sunday opening time",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Sydney Forex Session",
    },
    {
      "@type": "Thing",
      name: "Australian Dollar",
    },
    {
      "@type": "Thing",
      name: "New Zealand Dollar",
    },
    {
      "@type": "Thing",
      name: "Foreign Exchange Market",
    },
    {
      "@type": "Organization",
      name: "Reserve Bank of Australia",
      url: "https://www.rba.gov.au/",
    },
    {
      "@type": "Organization",
      name: "Reserve Bank of New Zealand",
      url: "https://www.rbnz.govt.nz/",
    },
  ],

  sources,
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "sydney-session",
    label: "What Is the Sydney Forex Session?",
  },
  {
    id: "sydney-session-hours",
    label: "Sydney Forex Session Hours by Country",
  },
  {
    id: "australian-daylight-saving",
    label: "Australian Daylight Saving and Forex Hours",
  },
  {
    id: "forex-weekly-opening",
    label: "Sydney Session and the Weekly Forex Open",
  },
  {
    id: "sydney-tokyo-overlap",
    label: "Sydney and Tokyo Session Overlap",
  },
  {
    id: "sydney-currency-pairs",
    label: "Key Sydney Session Currency Pairs",
  },
  {
    id: "australian-economic-news",
    label: "Economic Events Affecting the Sydney Session",
  },
  {
    id: "sydney-forex-brokers",
    label: "Forex Brokers and Sydney Trading Costs",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
];

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  marketHours: "/en/tools/market-hours",

  forexHours: "/en/articles/forex-market-hours",

  tokyoSession: "/en/articles/tokyo-forex-session",

  londonSession: "/en/articles/london-forex-session",

  newYorkSession: "/en/articles/new-york-forex-session",

  economicCalendar: "/en/tools/economic-calendar",

  rba: "/en/interest-rates/rba",

  rbnz: "/en/interest-rates/rbnz",

  spread: "/en/learn-trading/spread",

  fixedVariable: "/en/articles/fixed-vs-variable-spread",

  lowestSpread: "/en/lowest-spread-brokers",

  leverage: "/en/articles/high-leverage-trading-risks",

  compare: "/en/compare",
};

/* =========================================================
   SHARED COMPONENTS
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
      className="font-bold !text-[#176ac8] underline decoration-blue-200 underline-offset-4 transition hover:!text-[#1058a9]"
    >
      {children}
    </Link>
  );
}

function CountryFlag({
  country,
  name,
}: {
  country: string;
  name: string;
}) {
  return (
    <img
      src={`https://flagcdn.com/w80/${country}.png`}
      alt={`${name} flag`}
      loading="lazy"
      width={36}
      height={25}
      className="!m-0 !h-[20px] !w-[29px] shrink-0 rounded-[3px] border border-slate-200 object-cover sm:!h-[25px] sm:!w-[36px]"
    />
  );
}

function Panel({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div
      dir="ltr"
      className="!my-5 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white sm:!my-7"
    >

      <div className="flex items-center gap-2.5 bg-[#102747] px-3 py-3 sm:px-5 sm:py-4">

        {icon && (
          <span className="shrink-0 text-[#dfb65a]">
            {icon}
          </span>
        )}

        <h3 className="!m-0 text-[14px] font-black leading-6 !text-white sm:text-[18px]">

          {title}

        </h3>

      </div>

      <div className="bg-[#f5f8fc] p-2.5 sm:p-4">

        {children}

      </div>

    </div>
  );
}

/* =========================================================
   ENGLISH TIME RANGE
========================================================= */

function EnglishTimeRange({
  range,
}: {
  range: string;
}) {
  const [opening, closing] = range
    .split(/\s*[–—-]\s*/)
    .map((time) => time.trim());

  if (!opening || !closing) {
    return <bdi dir="ltr">{range}</bdi>;
  }

  return (
    <span
      dir="ltr"
      className="inline-flex flex-nowrap items-center justify-center gap-1 whitespace-nowrap tabular-nums sm:gap-1.5"
    >

      <span className="text-[9px] font-medium opacity-75 sm:text-[12px]">
        From
      </span>

      <bdi dir="ltr" className="font-black">
        {opening}
      </bdi>

      <span className="text-[9px] font-medium opacity-75 sm:text-[12px]">
        to
      </span>

      <bdi dir="ltr" className="font-black">
        {closing}
      </bdi>

    </span>
  );
}

/* =========================================================
   SYDNEY SESSION SUMMARY
========================================================= */

function SessionSummary() {
  const metrics = [
    {
      title: "Session Open",
      value: "08:00",
      description: "Sydney local time",
      style: "border-blue-100 bg-[#edf5ff] text-[#176ac8]",
    },
    {
      title: "Session Close",
      value: "17:00",
      description: "Sydney local time",
      style: "border-blue-100 bg-[#edf5ff] text-[#176ac8]",
    },
    {
      title: "Session Duration",
      value: "9 Hours",
      description: "Reference session",
      style: "border-amber-200 bg-amber-50 text-amber-800",
    },
    {
      title: "Tokyo Overlap",
      value: "6–7 Hours",
      description: "Season dependent",
      style: "border-emerald-100 bg-emerald-50 text-emerald-700",
    },
  ];

  return (
    <Panel
      title="Sydney Forex Session at a Glance"
      icon={<Clock3 size={21} />}
    >

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">

        {metrics.map((item) => (
          <div
            key={item.title}
            className={`min-w-0 rounded-xl border p-3 text-center sm:p-4 ${item.style}`}
          >

            <div className="text-[11px] font-bold leading-5 sm:text-[13px]">

              {item.title}

            </div>

            <div className="my-2 whitespace-nowrap text-[20px] font-black leading-tight tabular-nums sm:text-[26px]">

              {item.value}

            </div>

            <div className="text-[10px] text-slate-500 sm:text-[12px]">

              {item.description}

            </div>

          </div>
        ))}

      </div>

      <div className="mt-3 flex items-start gap-2 rounded-lg border border-[#dce6ef] bg-white p-2.5 text-[11px] leading-6 text-slate-600 sm:text-[13px]">

        <Info
          size={17}
          className="mt-0.5 shrink-0 text-[#176ac8]"
        />

        These are reference hours for regional forex
        activity, not the official opening hours of
        a centralized exchange or guaranteed execution
        hours at every forex broker. Other providers
        may use slightly different session definitions.

      </div>

    </Panel>
  );
}

/* =========================================================
   INTERNATIONAL COUNTRIES & TIME ZONES
========================================================= */

const internationalMarkets = [
  {
    name: "Australia",
    flag: "au",
    timezone: "Australia/Sydney",
  },
  {
    name: "United Kingdom",
    flag: "gb",
    timezone: "Europe/London",
  },
  {
    name: "Indonesia",
    flag: "id",
    timezone: "Asia/Jakarta",
  },
  {
    name: "Malaysia",
    flag: "my",
    timezone: "Asia/Kuala_Lumpur",
  },
  {
    name: "Thailand",
    flag: "th",
    timezone: "Asia/Bangkok",
  },
  {
    name: "Vietnam",
    flag: "vn",
    timezone: "Asia/Ho_Chi_Minh",
  },
  {
    name: "Philippines",
    flag: "ph",
    timezone: "Asia/Manila",
  },
  {
    name: "Singapore",
    flag: "sg",
    timezone: "Asia/Singapore",
  },
  {
    name: "South Africa",
    flag: "za",
    timezone: "Africa/Johannesburg",
  },
  {
    name: "Kenya",
    flag: "ke",
    timezone: "Africa/Nairobi",
  },
  {
    name: "Nigeria",
    flag: "ng",
    timezone: "Africa/Lagos",
  },
  {
    name: "Ghana",
    flag: "gh",
    timezone: "Africa/Accra",
  },
];

/*
  Reference weekdays:

  Monday, January 18, 2027 — Sydney AEDT
  Monday, July 19, 2027 — Sydney AEST

  Reference session hours, not broker-specific
  weekly execution hours.
*/

const SUMMER_SESSION = {
  start: "2027-01-17T21:00:00Z",
  end: "2027-01-18T06:00:00Z",
  sydneyDay: "18",
};

const WINTER_SESSION = {
  start: "2027-07-18T22:00:00Z",
  end: "2027-07-19T07:00:00Z",
  sydneyDay: "19",
};

function formatLocalSession(
  timezone: string,
  period: typeof SUMMER_SESSION
) {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: timezone,
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });

  function getParts(date: string) {
    const parts = formatter.formatToParts(new Date(date));

    const get = (type: string) =>
      parts.find((part) => part.type === type)?.value || "";

    return {
      day: get("day"),
      time: `${get("hour")}:${get("minute")}`,
    };
  }

  const start = getParts(period.start);
  const end = getParts(period.end);

  return `${start.time}${
    start.day !== period.sydneyDay ? "*" : ""
  } – ${end.time}`;
}

/* =========================================================
   INTERNATIONAL SESSION HOURS
========================================================= */

function InternationalSessionHours() {
  function renderHours(range: string) {
    const [opening, closing] = range.split(" – ");

    return (
      <div
        dir="ltr"
        className="grid w-full grid-cols-2 items-center"
      >

        {/* Opening */}

        <div className="flex min-w-0 flex-col items-center gap-1">

          <span className="hidden text-[11px] font-medium leading-none opacity-80 sm:block">

            Open

          </span>

          <span
            dir="ltr"
            className="whitespace-nowrap text-[10px] font-black leading-none tracking-tight tabular-nums sm:text-[14px]"
          >

            {opening}

          </span>

        </div>

        {/* Closing */}

        <div className="flex min-w-0 flex-col items-center gap-1 border-l border-black/10">

          <span className="hidden text-[11px] font-medium leading-none opacity-80 sm:block">

            Close

          </span>

          <span
            dir="ltr"
            className="whitespace-nowrap text-[10px] font-black leading-none tracking-tight tabular-nums sm:text-[14px]"
          >

            {closing}

          </span>

        </div>

      </div>
    );
  }

  return (
    <Panel
      title="Sydney Forex Session Hours by Country"
      icon={<Globe2 size={21} />}
    >

      {/* Season Legend */}

      <div className="mb-2.5 flex flex-wrap items-center justify-center gap-3 rounded-lg border border-[#dce6ef] bg-white p-2 text-[10px] font-bold text-slate-600 sm:justify-start sm:text-[12px]">

        <div className="flex items-center gap-1.5">

          <Sun
            size={16}
            className="shrink-0 text-amber-600"
          />

          Australian Summer

        </div>

        <div className="flex items-center gap-1.5">

          <Moon
            size={15}
            className="shrink-0 text-[#176ac8]"
          />

          Australian Winter

        </div>

      </div>

      {/* Country Cards */}

      <div
        dir="ltr"
        className="grid grid-cols-3 gap-1.5 sm:grid-cols-4 sm:gap-3"
      >

        {internationalMarkets.map((market) => (
          <div
            key={market.flag}
            className="min-w-0 rounded-lg border border-[#dce6ef] bg-white p-1.5 sm:rounded-xl sm:p-3"
          >

            {/* Country Header */}

            <div className="mb-1.5 flex min-h-[28px] items-center justify-center gap-1 sm:mb-3 sm:min-h-[30px] sm:gap-2">

              <img
                src={`https://flagcdn.com/w80/${market.flag}.png`}
                alt={`${market.name} flag`}
                loading="lazy"
                width={36}
                height={25}
                className="!m-0 !h-[14px] !w-[20px] shrink-0 rounded-[2px] border border-slate-200 object-cover sm:!h-[25px] sm:!w-[36px]"
              />

              <div className="min-w-0 text-center text-[9px] font-black leading-3 text-[#102747] sm:text-[13px] sm:leading-5">

                {market.name}

              </div>

            </div>

            {/* Compact Mobile Labels */}

            <div
              dir="ltr"
              className="mb-1 grid grid-cols-2 text-center text-[9px] font-bold leading-3 text-slate-500 sm:hidden"
            >

              <span>Open</span>

              <span>Close</span>

            </div>

            {/* Trading Hours */}

            <div className="space-y-1 sm:space-y-1.5">

              <div className="rounded-md bg-amber-50 px-0.5 py-1.5 text-amber-800 sm:px-2 sm:py-2.5">

                {renderHours(
                  formatLocalSession(
                    market.timezone,
                    SUMMER_SESSION
                  )
                )}

              </div>

              <div className="rounded-md bg-[#edf5ff] px-0.5 py-1.5 text-[#176ac8] sm:px-2 sm:py-2.5">

                {renderHours(
                  formatLocalSession(
                    market.timezone,
                    WINTER_SESSION
                  )
                )}

              </div>

            </div>

          </div>
        ))}

      </div>

      {/* Time Zone Notice */}

      <div className="mt-2.5 text-[10px] leading-5 text-slate-500 sm:mt-3 sm:text-[12px] sm:leading-6">

        (*) Indicates that the session starts on the
        previous local calendar day relative to Sydney.
        Times are calculated using January 18 and
        July 19, 2027, as representative dates.
        Australian times refer to Sydney, and Indonesian
        times refer to Jakarta (WIB). Seasonal transition
        weeks may produce different local hours.

      </div>

    </Panel>
  );
}

/* =========================================================
   AUSTRALIAN DAYLIGHT SAVING
========================================================= */

function SeasonalHours() {
  const seasons = [
    {
      title: "Australian Daylight Saving Time",
      code: "AEDT • UTC+11",
      utc: "21:00 – 06:00",
      london: "21:00 – 06:00",
      singapore: "05:00 – 14:00",
      icon: Sun,
      style: "border-amber-200 bg-amber-50 text-amber-800",
    },
    {
      title: "Australian Standard Time",
      code: "AEST • UTC+10",
      utc: "22:00 – 07:00",
      london: "23:00 – 08:00",
      singapore: "06:00 – 15:00",
      icon: Moon,
      style: "border-blue-100 bg-[#edf5ff] text-[#176ac8]",
    },
  ];

  return (
    <Panel
      title="Sydney Session Hours: Summer vs Winter"
      icon={<CalendarDays size={21} />}
    >

      <div
        dir="ltr"
        className="grid grid-cols-2 gap-2 sm:gap-3"
      >

        {seasons.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.code}
              className={`min-w-0 rounded-xl border p-2 sm:p-5 ${item.style}`}
            >

              {/* Season Header */}

              <div className="flex min-h-[45px] items-center gap-1.5 sm:min-h-[48px] sm:gap-2">

                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white sm:h-12 sm:w-12">

                  <Icon className="h-4 w-4 sm:h-[22px] sm:w-[22px]" />

                </div>

                <div className="min-w-0">

                  <div className="text-[10px] font-black leading-4 sm:text-[16px] sm:leading-7">

                    {item.title}

                  </div>

                  <div
                    dir="ltr"
                    className="text-[9px] font-bold sm:text-[12px]"
                  >

                    {item.code}

                  </div>

                </div>

              </div>

              {/* Trading Hours */}

              <div className="mt-2 space-y-1.5 sm:mt-3 sm:space-y-2">

                {[
                  {
                    label: "UTC",
                    time: item.utc,
                  },
                  {
                    label: "United Kingdom",
                    time: item.london,
                  },
                  {
                    label: "Singapore",
                    time: item.singapore,
                  },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex min-w-0 flex-col items-center gap-1 rounded-md bg-white px-1 py-2 text-center sm:flex-row sm:justify-between sm:p-3"
                  >

                    <span className="text-[10px] font-bold text-slate-500 sm:text-[12px]">

                      {row.label}

                    </span>

                    <span className="text-[10px] font-black sm:text-[17px]">

                      <EnglishTimeRange range={row.time} />

                    </span>

                  </div>
                ))}

              </div>

            </div>
          );
        })}

      </div>

      <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-[12px] sm:leading-6">

        The reference session begins on the previous
        UTC calendar day and ends the following morning.
        UK conversions represent January and July,
        including British daylight saving adjustments.

      </div>

    </Panel>
  );
}

/* =========================================================
   FOREX WEEKLY OPENING
========================================================= */

function WeeklyOpeningComparison() {
  return (
    <Panel
      title="Weekly Forex Open vs Sydney Session Open"
      icon={<ArrowLeftRight size={21} />}
    >

      <div className="grid grid-cols-2 gap-2 sm:gap-3">

        {/* Forex Weekly Opening */}

        <div className="min-w-0 rounded-xl border border-blue-100 bg-[#edf5ff] p-2.5 sm:p-5">

          <div className="flex min-h-[34px] items-center gap-1.5 sm:min-h-0 sm:gap-2">

            <CountryFlag
              country="us"
              name="United States"
            />

            <div className="text-[10px] font-black leading-4 text-[#176ac8] sm:text-[16px] sm:leading-normal">

              Weekly Forex Open

            </div>

          </div>

          <div
            dir="ltr"
            className="my-1.5 text-center text-[24px] font-black leading-tight text-[#102747] sm:my-2 sm:text-left sm:text-[38px]"
          >

            17:00

          </div>

          <div className="text-center text-[10px] leading-5 text-slate-600 sm:text-left sm:text-[13px] sm:leading-6">

            <span className="sm:hidden">

              Sunday evening, New York time.

            </span>

            <span className="hidden sm:inline">

              Sunday evening in New York,
              according to the commonly used
              weekly forex opening reference.

            </span>

          </div>

        </div>

        {/* Sydney Session Opening */}

        <div className="min-w-0 rounded-xl border border-amber-200 bg-amber-50 p-2.5 sm:p-5">

          <div className="flex min-h-[34px] items-center gap-1.5 sm:min-h-0 sm:gap-2">

            <CountryFlag
              country="au"
              name="Australia"
            />

            <div className="text-[10px] font-black leading-4 text-amber-800 sm:text-[16px] sm:leading-normal">

              Sydney Session Open

            </div>

          </div>

          <div
            dir="ltr"
            className="my-1.5 text-center text-[24px] font-black leading-tight text-[#102747] sm:my-2 sm:text-left sm:text-[38px]"
          >

            08:00

          </div>

          <div className="text-center text-[10px] leading-5 text-slate-600 sm:text-left sm:text-[13px] sm:leading-6">

            <span className="sm:hidden">

              Weekday morning, Sydney time.

            </span>

            <span className="hidden sm:inline">

              The beginning of the reference
              regional forex session in local
              Sydney time.

            </span>

          </div>

        </div>

      </div>

      {/* Seasonal Weekly Opening */}

      <div className="mt-2 grid grid-cols-2 gap-2 sm:mt-3 sm:gap-3">

        {[
          {
            month: "January Example",
            time: "09:00",
            description: "Weekly open in Sydney",
          },
          {
            month: "July Example",
            time: "07:00",
            description: "Weekly open in Sydney",
          },
        ].map((item) => (
          <div
            key={item.month}
            className="rounded-lg border border-[#dce6ef] bg-white p-2 text-center sm:p-4"
          >

            <div className="text-[10px] font-bold text-slate-600 sm:text-[13px]">

              {item.month}

            </div>

            <div
              dir="ltr"
              className="my-1 text-[22px] font-black leading-tight text-[#176ac8] sm:text-[32px]"
            >

              {item.time}

            </div>

            <div className="text-[9px] leading-4 text-slate-500 sm:text-[12px] sm:leading-5">

              {item.description}

            </div>

          </div>
        ))}

      </div>

      <div className="mt-2 text-[10px] leading-5 text-slate-500 sm:mt-3 sm:text-[12px] sm:leading-6">

        These examples illustrate the different daylight
        saving schedules in New York and Sydney.
        Actual trading availability depends on the
        broker, instrument and holiday schedule.

      </div>

    </Panel>
  );
}

/* =========================================================
   WEEKLY OPENING RISKS
========================================================= */

const openingFactors = [
  {
    title: "Price Gaps",
    description:
      "Opening prices may differ from Friday's final quotes as markets react to weekend developments.",
    icon: TrendingUp,
    style: "border-blue-100 bg-[#edf5ff] text-[#176ac8]",
  },
  {
    title: "Lower Liquidity",
    description:
      "Fewer available quotes and participants may affect trading conditions during the early hours.",
    icon: BarChart3,
    style: "border-amber-200 bg-amber-50 text-amber-800",
  },
  {
    title: "Wider Spreads",
    description:
      "Bid and ask prices may temporarily move further apart, increasing spread-related trading costs.",
    icon: ArrowLeftRight,
    style: "border-red-100 bg-red-50 text-red-700",
  },
];

function WeeklyOpeningFactors() {
  return (
    <div className="!my-5 grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">

      {openingFactors.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className={`rounded-xl border p-3 sm:p-4 ${item.style}`}
          >

            <div className="flex items-center gap-2.5">

              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white sm:h-11 sm:w-11">

                <Icon size={22} />

              </div>

              <div className="text-[13px] font-black sm:text-[15px]">

                {item.title}

              </div>

            </div>

            <p className="!mb-0 !mt-2 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">

              {item.description}

            </p>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   SYDNEY & TOKYO OVERLAP
========================================================= */

function SessionOverlap() {
  const periods = [
    {
      title: "Australian Summer",
      code: "AEDT",
      tokyoOpen: "11:00",
      overlap: "6 Hours",
      utc: "00:00 – 06:00",
      singapore: "08:00 – 14:00",
      start: 3,
      style: "bg-amber-50 border-amber-200",
    },
    {
      title: "Australian Winter",
      code: "AEST",
      tokyoOpen: "10:00",
      overlap: "7 Hours",
      utc: "00:00 – 07:00",
      singapore: "08:00 – 15:00",
      start: 2,
      style: "bg-[#edf5ff] border-blue-100",
    },
  ];

  return (
    <Panel
      title="Sydney and Tokyo Forex Session Overlap"
      icon={<Layers3 size={21} />}
    >

      {/* Session Header */}

      <div className="mb-3 flex items-center justify-center gap-3 rounded-xl border border-[#dce6ef] bg-white p-2.5">

        <div className="flex items-center gap-2">

          <CountryFlag
            country="au"
            name="Australia"
          />

          <span className="text-[12px] font-black text-[#102747] sm:text-[15px]">

            Sydney

          </span>

        </div>

        <ArrowLeftRight
          size={20}
          className="text-[#176ac8]"
        />

        <div className="flex items-center gap-2">

          <CountryFlag
            country="jp"
            name="Japan"
          />

          <span className="text-[12px] font-black text-[#102747] sm:text-[15px]">

            Tokyo

          </span>

        </div>

      </div>

      {/* Seasonal Overlap Cards */}

      <div
        dir="ltr"
        className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3"
      >

        {periods.map((period) => (
          <div
            key={period.code}
            className={`rounded-xl border p-3 sm:p-5 ${period.style}`}
          >

            <div className="flex items-center justify-between gap-2">

              <div className="text-[13px] font-black text-[#102747] sm:text-[16px]">

                {period.title}

              </div>

              <div className="shrink-0 rounded-lg bg-white px-2 py-1 text-[13px] font-black text-emerald-700 sm:text-[18px]">

                {period.overlap}

              </div>

            </div>

            {/* LTR Session Timeline */}

            <div
              dir="ltr"
              className="mt-3 flex h-7 overflow-hidden rounded-lg bg-white sm:mt-4 sm:h-9"
            >

              <div
                className="flex items-center justify-center bg-[#176ac8] text-[10px] font-bold text-white sm:text-[12px]"
                style={{
                  width: `${(period.start / 9) * 100}%`,
                }}
              >

                Sydney

              </div>

              <div
                className="flex items-center justify-center bg-emerald-600 text-[10px] font-bold text-white sm:text-[12px]"
                style={{
                  width: `${((9 - period.start) / 9) * 100}%`,
                }}
              >

                Sydney + Tokyo

              </div>

            </div>

            {/* Timeline Opening and Closing */}

            <div
              dir="ltr"
              className="mt-1 flex justify-between text-[10px] font-bold text-slate-600 sm:text-[12px]"
            >

              <span className="flex items-center gap-1">

                <span>Open</span>

                <bdi dir="ltr">08:00</bdi>

              </span>

              <span className="flex items-center gap-1">

                <span>Close</span>

                <bdi dir="ltr">17:00</bdi>

              </span>

            </div>

            <div className="mt-1 text-center text-[10px] text-slate-500 sm:text-[12px]">

              Tokyo opens at {period.tokyoOpen} Sydney time.

            </div>

            {/* Overlap Hours */}

            <div className="mt-3 grid grid-cols-2 gap-2">

              <div className="min-w-0 rounded-lg bg-white px-1 py-2 text-center sm:p-3">

                <div className="text-[10px] text-slate-500 sm:text-[12px]">

                  UTC Overlap

                </div>

                <div className="mt-1 text-[10px] font-black text-[#176ac8] sm:text-[17px]">

                  <EnglishTimeRange
                    range={period.utc}
                  />

                </div>

              </div>

              <div className="min-w-0 rounded-lg bg-white px-1 py-2 text-center sm:p-3">

                <div className="text-[10px] text-slate-500 sm:text-[12px]">

                  Singapore Time

                </div>

                <div className="mt-1 text-[10px] font-black text-emerald-700 sm:text-[17px]">

                  <EnglishTimeRange
                    range={period.singapore}
                  />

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
   CURRENCY PAIRS
========================================================= */

const currencyPairs = [
  {
    pair: "AUD/USD",
    flags: ["au", "us"],
    description:
      "Australian economic releases and US dollar movements.",
  },
  {
    pair: "NZD/USD",
    flags: ["nz", "us"],
    description:
      "New Zealand economic data and interest rate expectations.",
  },
  {
    pair: "AUD/NZD",
    flags: ["au", "nz"],
    description:
      "Economic and monetary policy differences across Oceania.",
  },
  {
    pair: "AUD/JPY",
    flags: ["au", "jp"],
    description:
      "Risk sentiment and Japanese monetary policy expectations.",
  },
  {
    pair: "NZD/JPY",
    flags: ["nz", "jp"],
    description:
      "Interest rate differentials and Asian market risk sentiment.",
  },
  {
    pair: "AUD/CAD",
    flags: ["au", "ca"],
    description:
      "Commodity markets and relative economic conditions.",
  },
];

function CurrencyPairs() {
  return (
    <Panel
      title="Major Currency Pairs Associated with the Sydney Session"
      icon={<Coins size={21} />}
    >

      <div className="grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-6">

        {currencyPairs.map((item) => (
          <div
            key={item.pair}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-2 text-center sm:p-3"
          >

            <div
              dir="ltr"
              className="mb-2 flex items-center justify-center gap-1"
            >

              {item.flags.map((flag) => (
                <CountryFlag
                  key={flag}
                  country={flag}
                  name={flag}
                />
              ))}

            </div>

            <div
              dir="ltr"
              className="text-[12px] font-black text-[#176ac8] sm:text-[16px]"
            >

              {item.pair}

            </div>

            <div className="mt-1 hidden text-[11px] leading-6 text-slate-500 sm:block">

              {item.description}

            </div>

          </div>
        ))}

      </div>

      <div className="mt-3 text-[11px] leading-6 text-slate-500 sm:text-[12px]">

        These currency pairs have economic connections
        with the region. Their inclusion does not
        represent a profitability ranking or a guarantee
        of higher liquidity throughout the session.

      </div>

    </Panel>
  );
}

/* =========================================================
   ECONOMIC DRIVERS
========================================================= */

const regionalMarkets = [
  {
    title: "Australia",
    code: "AUD",
    flag: "au",
    description:
      "RBA interest rate decisions, inflation, employment and retail sales.",
    href: LINKS.rba,
  },
  {
    title: "New Zealand",
    code: "NZD",
    flag: "nz",
    description:
      "RBNZ monetary policy, inflation and economic growth.",
    href: LINKS.rbnz,
  },
  {
    title: "China",
    code: "CNY",
    flag: "cn",
    description:
      "Industrial activity, international trade and commodity demand.",
    href: LINKS.economicCalendar,
  },
];

function RegionalEconomicDrivers() {
  return (
    <Panel
      title="Key Economies Influencing the Sydney Session"
      icon={<Landmark size={21} />}
    >

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">

        {regionalMarkets.map((item) => (
          <div
            key={item.code}
            className="rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >

            <div className="flex items-center gap-2.5">

              <CountryFlag
                country={item.flag}
                name={item.title}
              />

              <div className="text-[13px] font-black text-[#102747] sm:text-[16px]">

                {item.title}

              </div>

              <span
                dir="ltr"
                className="ml-auto rounded-md bg-[#edf5ff] px-2 py-1 text-[10px] font-black text-[#176ac8] sm:text-[12px]"
              >

                {item.code}

              </span>

            </div>

            <p className="!mb-0 !mt-2 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">

              {item.description}

            </p>

            <Link
              href={item.href}
              className="mt-2 flex items-center justify-between gap-2 rounded-lg bg-[#edf5ff] px-3 py-2 text-[11px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-100 sm:text-[12px]"
            >

              {item.flag === "cn"
                ? "Economic Data"
                : "Interest Rate Decisions"}

              <ArrowRight size={15} />

            </Link>

          </div>
        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   MARKET HOURS CTA
========================================================= */

function MarketHoursCTA() {
  return (
    <div className="!my-5 rounded-[15px] border border-[#24486f] bg-gradient-to-r from-[#102747] to-[#20486f] p-3.5 sm:!my-7 sm:p-6">

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">

        <div className="flex min-w-0 items-center gap-3">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#dfb65a] sm:h-16 sm:w-16">

            <Clock3 size={28} />

          </div>

          <div className="min-w-0">

            <h3 className="!m-0 text-[15px] font-black leading-6 !text-white sm:text-[21px]">

              Track Forex Sessions in Your Local Time

            </h3>

            <p className="!mb-0 !mt-1 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">

              Market opening and closing times,
              local schedules and trading session information.

            </p>

          </div>

        </div>

        <Link
          href={LINKS.marketHours}
          className="flex min-h-[43px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#dfb65a] px-5 py-2 text-[12px] font-black !text-[#102747] !no-underline hover:bg-amber-300 sm:text-[13px]"
        >

          View Market Hours

          <ArrowRight size={16} />

        </Link>

      </div>

    </div>
  );
}

/* =========================================================
   AUSTRALIAN-ORIGIN FOREX BROKERS
========================================================= */

const BROKER_SLUGS = [
  "icmarkets",
  "pepperstone",
  "fp-markets",
];

type ArticleBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | null;
  real_account_url: string | null;
};

const brokerDescriptions: Record<string, string> = {
  icmarkets:
    "Explore forex accounts, raw spreads, commissions and Australian currency pair contract specifications.",

  pepperstone:
    "Review forex trading accounts, spreads, commissions and execution conditions across available platforms.",

  "fp-markets":
    "Compare forex account types, trading costs and AUD and NZD currency pair specifications.",
};

async function getArticleBrokers(): Promise<ArticleBroker[]> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(
        "slug, name, name_en, logo, rating, real_account_url"
      )
      .in("slug", BROKER_SLUGS)
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {
      console.error(
        "Sydney session brokers:",
        error.message
      );

      return [];
    }

    const brokers = (data ?? []) as ArticleBroker[];

    return BROKER_SLUGS
      .map((slug) =>
        brokers.find((broker) => broker.slug === slug)
      )
      .filter(
        (broker): broker is ArticleBroker =>
          broker !== undefined
      );

  } catch (error) {

    console.error(
      "Sydney session broker request failed:",
      error
    );

    return [];
  }
}

function getSafeAccountUrl(url: string | null) {
  if (!url) return null;

  try {
    const parsed = new URL(url);

    return parsed.protocol === "https:"
      ? parsed.href
      : null;

  } catch {
    return null;
  }
}

/* =========================================================
   FOREX BROKER SHOWCASE
========================================================= */

function ForexBrokerShowcase({
  brokers,
}: {
  brokers: ArticleBroker[];
}) {
  if (!brokers.length) return null;

  return (
    <aside className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="bg-gradient-to-r from-[#102747] to-[#284666] p-4 sm:p-6">

        <div className="flex items-center gap-3">

          <Globe2
            size={25}
            className="shrink-0 text-[#dfb65a]"
          />

          <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[23px]">

            Forex Brokers and Australian Currency Pairs

          </h3>

        </div>

        <p className="!mb-0 !mt-2 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">

          Compare forex accounts, spreads,
          commissions and currency pair specifications.

        </p>

      </div>

      <div className="grid grid-cols-1 gap-2 bg-[#f5f8fc] p-2 sm:grid-cols-3 sm:gap-3 sm:p-4">

        {brokers.map((broker) => {
          const name =
            broker.name_en ||
            broker.name ||
            broker.slug;

          const accountUrl =
            getSafeAccountUrl(broker.real_account_url);

          return (
            <div
              key={broker.slug}
              className="flex min-w-0 flex-col rounded-[13px] border border-[#dce6ef] bg-white p-2.5 shadow-sm sm:p-4"
            >

              <div className="flex min-w-0 items-center justify-between gap-2 sm:flex-col">

                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className="flex h-[70px] min-w-0 flex-1 items-center justify-center overflow-hidden sm:h-[110px] sm:w-full sm:flex-none lg:h-[125px]"
                >

                  {broker.logo ? (
                    <img
                      src={broker.logo}
                      alt={`${name} logo`}
                      loading="lazy"
                      className="!m-0 !block !h-[70px] !w-[155px] !max-w-full !rounded-none object-contain sm:!h-full sm:!w-full"
                      style={{
                        transform:
                          broker.slug === "exness"
                            ? "scale(0.95)"
                            : "scale(1.4)",
                      }}
                    />
                  ) : (
                    <span
                      dir="ltr"
                      className="text-center text-[19px] font-black text-[#102747]"
                    >

                      {name}

                    </span>
                  )}

                </Link>

                <div className="flex h-[49px] w-[80px] shrink-0 items-center justify-center gap-1 rounded-lg border border-blue-100 bg-[#edf4fc] sm:h-[55px] sm:w-full">

                  <span className="text-[17px] text-amber-500">

                    ★

                  </span>

                  <span
                    dir="ltr"
                    className="text-[19px] font-black text-[#176ac8] sm:text-[24px]"
                  >

                    {broker.rating !== null
                      ? Number(broker.rating).toFixed(2)
                      : "—"}

                  </span>

                  <span className="text-[10px] text-slate-500">

                    / 5

                  </span>

                </div>

              </div>

              <div
                dir="ltr"
                className="mt-3 hidden text-center text-[16px] font-black text-[#102747] sm:block"
              >

                {name}

              </div>

              <p className="!my-3 hidden flex-1 text-center text-[11px] leading-6 text-slate-600 sm:block sm:text-[12px]">

                {brokerDescriptions[broker.slug]}

              </p>

              <div className="mt-2 grid grid-cols-2 gap-2 sm:mt-auto sm:grid-cols-1">

                {accountUrl && (
                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored nofollow"
                    className="flex min-h-[39px] items-center justify-center rounded-lg bg-[#176ac8] px-2 py-2 text-center text-[12px] font-black !text-white !no-underline hover:bg-[#1058a9]"
                  >

                    Open Account

                  </a>
                )}

                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className={`flex min-h-[39px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-2 py-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 ${
                    !accountUrl
                      ? "col-span-2 sm:col-span-1"
                      : ""
                  }`}
                >

                  Broker Review

                </Link>

              </div>

            </div>
          );
        })}

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] p-3 text-[10px] leading-6 text-slate-500 sm:px-5 sm:text-[11px]">

        These brokers are included in the Broker Alarab
        directory and are not ranked specifically for
        Sydney session performance. Broker Alarab may
        receive compensation through referral links.
        Product availability, trading conditions and
        regulatory protections depend on the legal
        entity and the client's country of residence.

      </div>

    </aside>
  );
}

/* =========================================================
   RELATED FOREX SESSIONS
========================================================= */

const relatedSessions = [
  {
    title: "Tokyo Session",
    flag: "jp",
    href: LINKS.tokyoSession,
  },
  {
    title: "London Session",
    flag: "gb",
    href: LINKS.londonSession,
  },
  {
    title: "New York Session",
    flag: "us",
    href: LINKS.newYorkSession,
  },
];

function RelatedSessions() {
  return (
    <Panel
      title="Explore Other Forex Trading Sessions"
      icon={<Globe2 size={21} />}
    >

      <div className="grid grid-cols-3 gap-2 sm:gap-3">

        {relatedSessions.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex min-w-0 flex-col items-center justify-center gap-2 rounded-xl border border-[#dce6ef] bg-white p-2 text-center !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:flex-row sm:gap-3 sm:p-4"
          >

            <CountryFlag
              country={item.flag}
              name={item.title}
            />

            <div className="text-[11px] font-black text-[#102747] sm:text-[15px]">

              {item.title}

            </div>

            <ArrowRight
              size={16}
              className="hidden shrink-0 text-[#176ac8] transition group-hover:translate-x-1 sm:block"
            />

          </Link>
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
    question: "What time does the Sydney forex session open and close?",
    answer:
      "Under the reference convention used by Broker Alarab, the Sydney forex session opens at 08:00 and closes at 17:00 Sydney local time. Other market information providers may define the session slightly differently because forex is a decentralized market.",
  },
  {
    question: "What are the Sydney forex session hours in UTC?",
    answer:
      "The reference Sydney forex session runs from 21:00 to 06:00 UTC during Australian daylight saving time and from 22:00 to 07:00 UTC during Australian standard time.",
  },
  {
    question: "What time does the Sydney forex session open in the UK?",
    answer:
      "Using representative January and July schedules, the Sydney session opens at 21:00 UK time in January and 23:00 in July. The opening time may differ during daylight saving transition weeks because Australia and the UK change their clocks on different dates.",
  },
  {
    question: "What time is the Sydney forex session in Malaysia and Singapore?",
    answer:
      "The session runs from 05:00 to 14:00 in Malaysia and Singapore during Australian daylight saving time, and from 06:00 to 15:00 during Australian standard time.",
  },
  {
    question: "Is the Sydney session the first forex trading session?",
    answer:
      "Sydney is generally treated as the first of the four major reference forex sessions. Regional activity in New Zealand can begin earlier, and the opening of the Sydney session is not necessarily identical to the weekly opening time offered by individual forex brokers.",
  },
  {
    question: "Which currency pairs are associated with the Sydney session?",
    answer:
      "Currency pairs such as AUD/USD, NZD/USD, AUD/NZD, AUD/JPY and NZD/JPY are particularly associated with economic activity in Australia, New Zealand and the broader Asia-Pacific region.",
  },
  {
    question: "How long do the Sydney and Tokyo forex sessions overlap?",
    answer:
      "Based on Broker Alarab's reference session hours, the overlap lasts six hours during Australian daylight saving time and seven hours during Australian standard time.",
  },
  {
    question: "Are forex spreads wider during the Sydney session?",
    answer:
      "Spreads can widen during certain periods of the Sydney session, particularly around the weekly market opening, lower-liquidity conditions or important economic announcements. Actual spreads vary by currency pair, broker, account type and market conditions.",
  },
];

/* =========================================================
   OFFICIAL REFERENCES
========================================================= */

function OfficialSources() {
  return (
    <Panel
      title="Official Sources"
      icon={<BookOpen size={21} />}
    >

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">

        {sources.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-2 rounded-lg border border-[#dce6ef] bg-white p-3 !no-underline transition hover:border-blue-300"
          >

            <span
              dir="ltr"
              className="text-left text-[11px] font-bold leading-5 text-[#102747] sm:text-[13px]"
            >

              {source.title}

            </span>

            <ExternalLink
              size={15}
              className="shrink-0 text-[#176ac8]"
            />

          </a>
        ))}

      </div>

      <div className="mt-3 text-[11px] leading-6 text-slate-500 sm:text-[12px]">

        Official sources support the Australian daylight
        saving and monetary policy information presented
        in this guide. Forex session hours and overlaps
        use Broker Alarab's reference session convention,
        with local time conversions calculated according
        to the indicated time zones.

      </div>

    </Panel>
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function SydneyForexSessionPage() {
  const brokers = await getArticleBrokers();

  return (
    <ArticleLayout

      language="en"
      slug={SLUG}
      title={ARTICLE.title}
      description={ARTICLE.description}
      category={CATEGORY}
      categoryHref={CATEGORY_HREF}
      subcategory={ARTICLE.subcategory}
      articleType="Forex Trading Sessions Guide"
      breadcrumbTitle={ARTICLE.shortTitle}
      author={ARTICLE.author}
      published={ARTICLE.published}
      modified={ARTICLE.modified}
      heroImage={HERO_IMAGE}
      heroImageAlt={ARTICLE_SEO.imageAlt || ARTICLE.title}

      heroImageCaption="The Sydney forex trading session and the beginning of regional currency market activity in Australia and New Zealand."

      contents={contents}

      structuredData={
        <ArticleStructuredData config={ARTICLE_SEO} />
      }

      introduction={
        <>
          <Paragraph>

            As the international trading week approaches
            its end in New York, financial institutions
            across Oceania prepare for the next cycle
            of global market activity.

            The Sydney forex session occupies a distinctive
            position within the four major regional forex
            trading sessions, connecting the weekly market
            reopening with the beginning of Asian financial
            activity.

          </Paragraph>

          <Paragraph>

            Unlike the European and North American sessions,
            Sydney is particularly associated with developments
            in Australia and New Zealand, economic releases
            from China and changing liquidity conditions
            across the Asia-Pacific region.

          </Paragraph>

          <Paragraph>

            This Broker Alarab guide explains Sydney session
            opening and closing times across international
            time zones, the effect of Australian daylight
            saving, major AUD and NZD currency pairs,
            the weekly forex market opening and the
            Sydney–Tokyo session overlap.

          </Paragraph>
        </>
      }

    >

      {/* ===================================================
          01. SYDNEY FOREX SESSION
      ==================================================== */}

      <ArticleSection
        id="sydney-session"
        eyebrow="Global Forex Trading Sessions"
        title="What Is the Sydney Forex Session?"
      >

        <Paragraph>

          The <Strong>Sydney forex session</Strong> represents
          a reference period of currency market activity
          associated with financial institutions, banks
          and market participants across Australia and
          the broader Oceania region.

          Under the reference convention used in this
          guide, the session begins at 08:00 and ends
          at 17:00 Sydney local time.

        </Paragraph>

        <SessionSummary />

        <Paragraph>

          Foreign exchange trading does not operate through
          a single centralized exchange. The Sydney session,
          like the Tokyo, London and New York sessions,
          describes a regional period of financial activity
          rather than a universal opening or closing time
          for every currency pair.

        </Paragraph>

        <Paragraph>

          Sydney's importance lies partly in its position
          near the beginning of the Asia-Pacific trading
          cycle. It also provides a useful reference for
          understanding the repricing of currencies after
          the weekend and the transition from North
          American to Asian financial activity.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          02. SYDNEY SESSION HOURS
      ==================================================== */}

      <ArticleSection
        id="sydney-session-hours"
        eyebrow="International Forex Trading Hours"
        title="Sydney Forex Session Opening and Closing Times"
      >

        <Paragraph>

          Sydney forex session hours vary considerably
          across international time zones.

          Traders in Southeast Asia generally encounter
          the session during the morning and early afternoon,
          while traders in Europe and parts of Africa
          may see the session begin during the evening
          or around midnight.

          These local schedules also change as Sydney
          moves between standard time and daylight
          saving time.

        </Paragraph>

        <InternationalSessionHours />

        <SubHeading>

          Sydney Forex Session Hours in Asia

        </SubHeading>

        <Paragraph>

          In Malaysia, Singapore and the Philippines,
          the reference session runs from 05:00 to 14:00
          during Australian daylight saving time and
          from 06:00 to 15:00 during Australian standard time.

          In Jakarta, Bangkok and Vietnam, the corresponding
          session begins one hour earlier.

          Indonesia has multiple time zones, so traders
          outside Jakarta should check their local
          regional conversion.

        </Paragraph>

        <SubHeading>

          Sydney Forex Session Hours in the UK and United States

        </SubHeading>

        <Paragraph>

          During a representative January trading day,
          the Sydney session begins at 21:00 UK time
          and closes at 06:00 the following morning.

          In July, British summer time and Australian
          standard time shift the corresponding UK
          schedule to 23:00 through 08:00.

        </Paragraph>

        <Paragraph>

          In New York, these representative session
          schedules correspond to 16:00 through 01:00
          in January and 18:00 through 03:00 in July.

          These times describe the regional Sydney session,
          not necessarily the availability of forex trading
          immediately after the weekend.

        </Paragraph>

        <MarketHoursCTA />

      </ArticleSection>

      {/* ===================================================
          03. AUSTRALIAN DAYLIGHT SAVING
      ==================================================== */}

      <ArticleSection
        id="australian-daylight-saving"
        eyebrow="Seasonal Time Adjustments"
        title="How Does Australian Daylight Saving Affect the Sydney Session?"
      >

        <Paragraph>

          Unlike Japan, Sydney observes daylight saving
          time. The city alternates between Australian
          Eastern Standard Time (AEST), which is UTC+10,
          and Australian Eastern Daylight Time (AEDT),
          which is UTC+11.

          As a result, its reference forex session shifts
          by one hour when expressed in Coordinated
          Universal Time.

        </Paragraph>

        <SeasonalHours />

        <Paragraph>

          According to the New South Wales Government,
          the current daylight saving period began on
          October 4, 2026, and is scheduled to end on
          April 4, 2027.

          Australia experiences seasons opposite to those
          of most Northern Hemisphere countries.
          Consequently, daylight saving transitions do not
          necessarily coincide with those in the United
          Kingdom or the United States.

        </Paragraph>

        <Note title="Not All Australian States Use the Same Time">

          Australia has several time zones, and not every
          state observes daylight saving.

          The Sydney session hours in this guide refer
          specifically to Sydney, New South Wales,
          rather than a uniform time across the entire
          country.

        </Note>

      </ArticleSection>

      {/* ===================================================
          04. WEEKLY FOREX OPENING
      ==================================================== */}

      <ArticleSection
        id="forex-weekly-opening"
        eyebrow="The Beginning of the Trading Week"
        title="Does the Forex Market Open with the Sydney Session?"
      >

        <Paragraph>

          The Sydney session is frequently associated with
          the beginning of the forex trading week.

          However, the weekly reopening of retail forex
          markets should be distinguished from Sydney's
          conventional regional session hours.

          A commonly used market reference is 17:00
          New York time on Sunday, while the Sydney
          session defined in this guide begins at
          08:00 local time.

        </Paragraph>

        <WeeklyOpeningComparison />

        <SubHeading>

          Why Can Price Gaps Appear When Forex Reopens?

        </SubHeading>

        <Paragraph>

          Economic, political and financial developments
          continue throughout the weekend, even when
          most retail forex accounts are unavailable
          for ordinary currency trading.

          When market quotes resume, new information
          may already have changed expectations about
          the value of a currency.

          This can create a visible difference between
          Friday's final available price and the first
          available price of the new trading week.

        </Paragraph>

        <WeeklyOpeningFactors />

        <Paragraph>

          Price gaps and bid-ask spreads are different
          concepts, although weekend repricing can coincide
          with wider spreads and greater execution uncertainty.

          Our guide to{" "}

          <InternalLink href={LINKS.spread}>

            what spread means in forex trading

          </InternalLink>

          {" "}explains how bid-ask differences contribute
          to trading costs.

        </Paragraph>

        <Paragraph>

          For a broader overview of weekday trading
          schedules, weekend closures and global sessions,
          see our guide to{" "}

          <InternalLink href={LINKS.forexHours}>

            forex market opening and closing times

          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          05. SYDNEY TOKYO OVERLAP
      ==================================================== */}

      <ArticleSection
        id="sydney-tokyo-overlap"
        eyebrow="Forex Trading Session Overlaps"
        title="When Do the Sydney and Tokyo Forex Sessions Overlap?"
      >

        <Paragraph>

          The Tokyo forex session begins at 09:00
          Japan Standard Time, corresponding to
          00:00 UTC under our reference schedule.

          Japan does not observe daylight saving.
          Consequently, changes to Sydney's UTC
          opening and closing times affect the
          duration of the overlap between both sessions.

        </Paragraph>

        <SessionOverlap />

        <Paragraph>

          During the earlier part of the Sydney
          session, economic activity in Australia
          and New Zealand may have particular relevance
          for AUD and NZD currency pairs.

          As financial institutions in Japan and other
          Asian markets become more active, regional
          market participation broadens.

          Liquidity may improve in certain currency
          pairs, including those involving the Japanese yen,
          although market conditions vary throughout
          the trading day.

        </Paragraph>

        <Paragraph>

          To understand the next stage of the Asian
          trading cycle, see our detailed guide to the{" "}

          <InternalLink href={LINKS.tokyoSession}>

            Tokyo forex session and trading hours

          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          06. IMPORTANT CURRENCY PAIRS
      ==================================================== */}

      <ArticleSection
        id="sydney-currency-pairs"
        eyebrow="Asia-Pacific Currency Markets"
        title="Major Currency Pairs During the Sydney Forex Session"
      >

        <Paragraph>

          The Sydney session is particularly associated
          with the Australian dollar (AUD) and the
          New Zealand dollar (NZD).

          The economic connection is explained partly
          by the operating hours of regional financial
          institutions and the release of domestic
          economic information.

          However, higher regional relevance does not
          automatically mean that a particular currency
          pair will experience higher volatility or
          lower trading costs.

        </Paragraph>

        <CurrencyPairs />

        <SubHeading>

          Australian Dollar vs New Zealand Dollar

        </SubHeading>

        <Paragraph>

          AUD/NZD is a distinctive regional currency
          pair because both currencies belong to
          neighbouring Asia-Pacific economies.

          Exchange rate movements may reflect differences
          in interest rate expectations, inflation,
          economic growth and commodity-related developments
          in Australia and New Zealand.

          The pair does not necessarily experience
          larger price movements than major global
          currency pairs. Actual conditions depend
          on market expectations, incoming information
          and available liquidity.

        </Paragraph>

        <SubHeading>

          Can Gold Be Traded During the Sydney Session?

        </SubHeading>

        <Paragraph>

          Gold trading may be available during parts
          of the Sydney session, depending on the
          financial instrument and broker's trading hours.

          However, gold market activity is not
          necessarily comparable to periods when
          European and North American financial
          institutions are simultaneously active.

          Global developments, US dollar movements
          and changing liquidity conditions can also
          influence gold prices during the Asia-Pacific
          trading period.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          07. ECONOMIC NEWS
      ==================================================== */}

      <ArticleSection
        id="australian-economic-news"
        eyebrow="Fundamental Market Drivers"
        title="Economic Events That Influence the Sydney Forex Session"
      >

        <Paragraph>

          The economic developments that characterize
          the Sydney session differ from those
          typically associated with European and
          North American trading hours.

          Australian and New Zealand economic releases
          are particularly relevant, while developments
          in China can also influence regional
          currency market expectations.

        </Paragraph>

        <RegionalEconomicDrivers />

        <SubHeading>

          Reserve Bank of Australia (RBA) Decisions

        </SubHeading>

        <Paragraph>

          Changes in Australian interest rate
          expectations can affect the relative
          valuation of the Australian dollar.

          Reserve Bank of Australia monetary policy
          decisions are generally announced at
          14:30 Sydney time on the second day
          of scheduled policy meetings.

          Readers can follow policy decisions
          and upcoming meeting information through
          our{" "}

          <InternalLink href={LINKS.rba}>

            Australian interest rate tracker

          </InternalLink>.

        </Paragraph>

        <SubHeading>

          Reserve Bank of New Zealand (RBNZ) Decisions

        </SubHeading>

        <Paragraph>

          Monetary policy developments in New Zealand
          can influence domestic interest rate
          expectations and the valuation of the
          New Zealand dollar.

          Differences between Australian and New
          Zealand monetary policy expectations may
          also be reflected in movements of AUD/NZD.

          Data releases and policy announcements
          should be interpreted in the context
          of prior market expectations rather
          than considered in isolation.

        </Paragraph>

        <SubHeading>

          Chinese Economic Data and Commodity Demand

        </SubHeading>

        <Paragraph>

          China's importance as an Australian trading
          partner creates another significant connection
          between Asian economic developments and
          the Australian dollar.

          Chinese industrial activity, international
          trade and expectations for demand for raw
          materials, including iron ore, may affect
          perceptions of Australia's economic outlook.

          The strength and direction of this relationship
          can vary according to global growth expectations,
          financial conditions and US dollar movements.

        </Paragraph>

        <div className="!my-5 flex flex-col gap-3 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-3 sm:flex-row sm:items-center sm:justify-between sm:p-5">

          <div className="flex items-center gap-3">

            <CalendarDays
              size={27}
              className="shrink-0 text-[#176ac8]"
            />

            <div>

              <div className="text-[14px] font-black text-[#102747] sm:text-[17px]">

                Follow Market-Moving Economic Events

              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">

                Interest rate decisions, inflation,
                employment and economic data releases.

              </div>

            </div>

          </div>

          <Link
            href={LINKS.economicCalendar}
            className="flex min-h-[41px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-5 py-2 text-[12px] font-black !text-white !no-underline hover:bg-[#1058a9]"
          >

            Economic Calendar

            <ArrowRight size={16} />

          </Link>

        </div>

      </ArticleSection>

      {/* ===================================================
          08. FOREX BROKERS
      ==================================================== */}

      <ArticleSection
        id="sydney-forex-brokers"
        eyebrow="Forex Liquidity and Trading Costs"
        title="Forex Brokers and Trading Costs During the Sydney Session"
      >

        <Paragraph>

          Liquidity conditions are not constant
          throughout the Sydney trading session.

          Forex spreads, commissions, contract specifications
          and order execution policies can also vary
          considerably between brokers and account types.

          A quieter trading session does not necessarily
          translate into lower trading costs, particularly
          during periods with fewer available quotes.

        </Paragraph>

        <Paragraph>

          IC Markets, Pepperstone and FP Markets
          provide examples of Australian-origin
          forex brokers covered in the Broker Alarab
          broker directory.

          Their available trading instruments, regulatory
          entities and trading conditions may differ
          depending on where the client resides.

        </Paragraph>

        <ForexBrokerShowcase brokers={brokers} />

        <SubHeading>

          Understanding Sydney Session Trading Costs

        </SubHeading>

        <ArticleList
          items={[
            "Actual average spreads on AUD and NZD currency pairs.",
            "Available trading hours for each financial instrument.",
            "Trading commissions and account margin requirements.",
            "Order execution conditions during the weekly market reopening.",
            "Potential spread widening and price slippage.",
          ]}
        />

        <Paragraph>

          Differences between fixed and variable
          pricing can become particularly relevant
          when available liquidity changes.

          Our comparison of{" "}

          <InternalLink href={LINKS.fixedVariable}>

            fixed vs variable spreads

          </InternalLink>

          {" "}explains how different spread structures
          operate, while our{" "}

          <InternalLink href={LINKS.lowestSpread}>

            low-spread forex broker comparison

          </InternalLink>

          {" "}provides additional information about
          broker pricing and account conditions.

        </Paragraph>

        <Note title="Broker Alarab Summary">

          The Sydney session is distinguished by its
          position near the beginning of global forex
          activity, its connection with the Australian
          and New Zealand economies, and its gradual
          overlap with Tokyo.

          No trading session guarantees a particular
          level of return. Market conditions depend
          on liquidity, economic information,
          the instrument being traded and the
          applicable execution conditions.

        </Note>

        <RelatedSessions />

      </ArticleSection>

      {/* ===================================================
          09. FREQUENTLY ASKED QUESTIONS
      ==================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Sydney Forex Session FAQ"
      >

        <div className="!my-5 rounded-[15px] border border-[#dce6ef] bg-[#fcfdff] p-3 sm:p-6">

          {FAQs.map((faq) => (
            <FAQItem
              key={faq.question}
              question={faq.question}
            >

              {faq.answer}

            </FAQItem>
          ))}

        </div>

        <OfficialSources />

        <div className="!mt-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/60 p-3 sm:p-4">

          <AlertTriangle
            size={20}
            className="mt-0.5 shrink-0 text-amber-700"
          />

          <div className="min-w-0">

            <div className="text-[13px] font-black text-[#102747] sm:text-[14px]">

              Risk Disclosure

            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

              Broker Alarab provides educational information
              and forex broker comparisons. Trading session
              hours are reference schedules and may differ
              from actual execution hours available at
              individual brokers. Trading leveraged forex
              and CFDs involves a high risk of financial loss.
              Product availability and regulatory protections
              vary by jurisdiction.

            </div>

          </div>

        </div>

      </ArticleSection>

    </ArticleLayout>
  );
}