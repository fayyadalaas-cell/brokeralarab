import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Clock,
  Globe2,
  Sun,
  Snowflake,
  ArrowLeftRight,
  ArrowRight,
  ExternalLink,
  DollarSign,
  TrendingUp,
  CalendarDays,
  Landmark,
  Activity,
  ChartCandlestick,
  Info,
  ShieldCheck,
  CheckCircle2,
  Coins,
  Timer,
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
   ENGLISH ARTICLE — NEW YORK FOREX SESSION
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "new-york-forex-session";

const HERO_IMAGE =
  "/articles/new-york-forex-session.webp";

const CATEGORY = "Markets & Economy";

const CATEGORY_HREF = "/en/articles";

/* =========================================================
   ARTICLE INFORMATION
========================================================= */

const ARTICLE = {
  title:
    "New York Forex Session: Trading Hours and Currency Pairs",

  seoTitle:
    "New York Forex Session: Trading Hours",

  titleMain:
    "New York Forex Session",

  titleHighlight:
    "Trading Hours and Currency Pairs",

  description:
    "Explore New York forex session hours in ET, GMT and Asian time zones, the London-New York overlap, active currency pairs and major US economic releases.",

  subcategory:
    "Trading Sessions and Global Markets",

  articleType:
    "Forex Trading Session Guide",

  breadcrumb:
    "New York Forex Session",

  author:
    "Broker Alarab Editorial Team",

  published:
    "2026-12-13",

  modified:
    "2026-12-13",

  heroAlt:
    "New York forex trading session hours, currency market activity and London New York trading session overlap",

  heroCaption:
    "The New York forex session combines North American market activity, US economic releases and overlapping European trading hours.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers: "/en/brokers",

  compare: "/en/compare",

  compareAccounts: "/en/compare-accounts",

  licenses: "/en/licenses",

  marketHours: "/en/tools/market-hours",

  economicCalendar:
    "/en/tools/economic-calendar",

  interestRates: "/en/interest-rates",

  lowestSpread:
    "/en/lowest-spread-brokers",

  usStockMarket:
    "/en/articles/us-stock-market-hours",

  usdForecast:
    "/en/articles/us-dollar-forecast-2027",

  tradingCommissions:
    "/en/articles/trading-commissions",

  standardRaw:
    "/en/articles/standard-vs-raw-spread",
};

/* =========================================================
   OFFICIAL SOURCES — TWO ONLY
========================================================= */

const sources = [
  {
    title:
      "OANDA — Forex Trading Sessions and Market Hours",

    url:
      "https://www.oanda.com/us-en/skills-and-insights/education/trading-asset-classes/forex/when-is-the-best-time-for-forex-trading/",
  },
  {
    title:
      "NIST — United States Daylight Saving Time Rules",

    url:
      "https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst",
  },
];

/* =========================================================
   BROKER SELECTION
========================================================= */

const BROKER_SELECTION = [
  {
    name: "Exness",
    aliases: ["exness"],
  },
  {
    name: "XS",
    aliases: ["xs", "xs-com", "xscom"],
  },
  {
    name: "IC Markets",
    aliases: [
      "ic-markets",
      "icmarkets",
      "ic-markets-global",
    ],
  },
];

/* =========================================================
   BROKER TYPES
========================================================= */

type Broker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

type PreparedBroker = Broker & {
  displayName: string;
};

/* =========================================================
   BROKER HELPERS
========================================================= */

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
  if (!broker.real_account_url) {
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
   FETCH BROKERS — SINGLE DATABASE REQUEST
========================================================= */

async function getBrokers(): Promise<PreparedBroker[]> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(`
        slug,
        name,
        name_en,
        logo,
        rating,
        real_account_url
      `)
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {
      console.error(
        "[New York Forex Session EN] Broker query:",
        error.message
      );

      return [];
    }

    const brokers = (data ?? []) as Broker[];

    const selected: PreparedBroker[] = [];

    for (const item of BROKER_SELECTION) {
      const broker = brokers.find((broker) => {
        const slug = normalizeName(broker.slug);
        const nameEn = normalizeName(broker.name_en);
        const name = normalizeName(broker.name);

        return (
          Boolean(broker.slug) &&
          (
            item.aliases.some(
              (alias) =>
                normalizeName(alias) === slug
            ) ||
            nameEn === normalizeName(item.name) ||
            name === normalizeName(item.name)
          )
        );
      });

      if (
        broker &&
        !selected.some(
          (existing) =>
            existing.slug === broker.slug
        )
      ) {
        selected.push({
          ...broker,
          displayName: item.name,
        });
      }
    }

    return selected;

  } catch (error) {
    console.error(
      "[New York Forex Session EN] Request:",
      error
    );

    return [];
  }
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "What time does the New York forex session open?",

    answer:
      "The New York forex session conventionally opens at 8:00 AM and closes at 5:00 PM Eastern Time, Monday through Friday. These hours describe the main North American forex trading session rather than the operating hours of a centralized currency exchange.",
  },
  {
    question:
      "What time is the New York forex session in GMT?",

    answer:
      "The session runs from 12:00 to 21:00 GMT during US daylight saving time and from 13:00 to 22:00 GMT during US standard time. New York's local session hours remain unchanged.",
  },
  {
    question:
      "What time is the New York forex session in Malaysia?",

    answer:
      "In Malaysia, the New York session begins at 8:00 PM during US daylight saving time and 9:00 PM during US standard time. It ends at 5:00 AM or 6:00 AM the following day, respectively.",
  },
  {
    question:
      "What time does the New York session open in Indonesia?",

    answer:
      "In Jakarta and other Western Indonesian Time locations, the session opens at 7:00 PM during US daylight saving time and 8:00 PM during US standard time. Traders in Central and Eastern Indonesia should add one or two hours, respectively.",
  },
  {
    question:
      "When do the London and New York forex sessions overlap?",

    answer:
      "The conventional London-New York overlap runs from 8:00 AM to noon Eastern Time. It can extend until 1:00 PM during transition periods when the United States and United Kingdom follow different daylight saving schedules.",
  },
  {
    question:
      "Which currency pairs are active during the New York session?",

    answer:
      "EUR/USD, GBP/USD, USD/CAD, USD/JPY, USD/CHF and AUD/USD are commonly monitored during the New York session. Actual activity depends on economic releases, market liquidity and prevailing trading conditions.",
  },
  {
    question:
      "Is the New York session good for trading gold?",

    answer:
      "The session is important for monitoring XAU/USD because US economic data, Treasury yields and Federal Reserve expectations can influence gold prices. Greater volatility can also increase slippage and trading risk.",
  },
  {
    question:
      "Is the New York forex session the same as the NYSE session?",

    answer:
      "No. The conventional New York forex session runs from 8:00 AM to 5:00 PM ET, while the regular NYSE and Nasdaq equity trading session runs from 9:30 AM to 4:00 PM ET on normal trading days.",
  },
  {
    question:
      "Does forex trading stop when the New York session closes?",

    answer:
      "Forex trading generally continues through other financial centers on weekdays, although individual brokers may apply maintenance or rollover breaks. Friday's New York close broadly coincides with the conventional end of the forex trading week.",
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

  imageAlt: ARTICLE.heroAlt,

  imageWidth: 1774,

  imageHeight: 887,

  hasTranslation: true,

  indexable: true,

  tags: [
    "New York Forex Session",
    "Forex Trading Hours",
    "Forex Sessions",
    "London New York Overlap",
    "Currency Pairs",
    "US Trading Session",
  ],

  keywords: [
    "New York forex session",
    "New York session forex time",
    "New York forex trading hours",
    "New York session opening time",
    "New York session GMT",
    "New York session EST",
    "New York session EDT",
    "New York forex session Malaysia time",
    "New York forex session Indonesia time",
    "New York forex session Thailand time",
    "New York session Singapore time",
    "London New York forex overlap",
    "currency pairs New York session",
    "New York session gold trading",
    "US forex trading session",
    "New York session daylight saving time",
  ],

  about: [
    {
      "@type": "Thing",
      name: "New York Forex Session",
    },
    {
      "@type": "Thing",
      name: "Foreign Exchange Market",
    },
    {
      "@type": "Thing",
      name: "Forex Trading Sessions",
    },
    {
      "@type": "Thing",
      name: "London New York Session Overlap",
    },
    {
      "@type": "Thing",
      name: "Currency Pairs",
    },
    {
      "@type": "Thing",
      name: "Daylight Saving Time",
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
    id: "new-york-session",
    label: "What Is the New York Forex Session?",
  },
  {
    id: "international-trading-hours",
    label: "New York Session Hours by Time Zone",
  },
  {
    id: "daylight-saving-time",
    label: "Daylight Saving Time and Session Hours",
  },
  {
    id: "london-new-york-overlap",
    label: "London-New York Session Overlap",
  },
  {
    id: "currency-pairs",
    label: "Key Currency Pairs",
  },
  {
    id: "session-activity",
    label: "How Market Activity Changes",
  },
  {
    id: "gold-trading",
    label: "Gold Trading During the New York Session",
  },
  {
    id: "economic-events",
    label: "Major US Economic Releases",
  },
  {
    id: "forex-vs-stock-market",
    label: "New York Forex Session vs. US Stock Market",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
  {
    id: "conclusion",
    label: "Conclusion and Sources",
  },
];

/* =========================================================
   INTERNAL LINK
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
      className="font-bold !text-[#176ac8] !no-underline transition hover:!underline"
    >
      {children}
    </Link>
  );
}

/* =========================================================
   EXTERNAL SOURCE LINK
========================================================= */

function SourceLink({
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
      className="!inline-flex items-center gap-1.5 font-bold !text-[#176ac8] !no-underline hover:!underline"
    >
      {children}

      <ExternalLink
        size={13}
        className="shrink-0"
      />
    </a>
  );
}

/* =========================================================
   TIME VALUE
========================================================= */

function TimeValue({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <bdi
      dir="ltr"
      className="whitespace-nowrap font-black tabular-nums text-[#176ac8]"
    >
      {children}
    </bdi>
  );
}

/* =========================================================
   RESPONSIVE DATA TABLE
========================================================= */

function DataTable({
  headers,
  rows,
  widths,
  caption,
}: {
  headers: string[];
  rows: ReactNode[][];
  widths?: string[];
  caption?: ReactNode;
}) {
  return (
    <figure
      dir="ltr"
      className="!my-6 w-full min-w-0"
    >

      <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

        {/* DESKTOP AND TABLET */}

        <div className="hidden md:block">

          <table className="!m-0 !w-full !min-w-0 !table-fixed border-collapse !text-center">

            <thead>

              <tr className="bg-[#102747]">

                {headers.map((header, index) => (

                  <th
                    key={index}
                    scope="col"
                    style={{
                      width: widths?.[index],
                    }}
                    className={`!border-0 break-words px-2 py-3.5 text-[12px] font-black !leading-5 !text-white lg:px-3 lg:text-[14px] ${
  index === 0 && header === "Country / Time Zone"
    ? "!text-left !pl-6"
    : "!text-center"
}`}
                  >

                    {header}

                  </th>

                ))}

              </tr>

            </thead>

            <tbody>

              {rows.map((row, rowIndex) => (

                <tr
                  key={rowIndex}
                  className="border-b border-[#dce6ef] odd:bg-white even:bg-[#f5f8fc] last:border-b-0"
                >

                  {row.map((cell, cellIndex) => (

                    <td
                      key={cellIndex}
                      className={`!border-0 break-words px-2 py-3.5 !text-center align-middle text-[12px] !leading-6 lg:px-3 lg:text-[13px] ${
                        cellIndex === 0
                          ? "font-black text-[#102747]"
                          : "text-slate-600"
                      }`}
                    >

                      {cell}

                    </td>

                  ))}

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* MOBILE CARDS */}

        <div className="divide-y divide-[#dce6ef] md:hidden">

          <div className="bg-[#102747] px-3 py-3 text-center text-[14px] font-black !text-white">

            {headers[0]}

          </div>

          {rows.map((row, rowIndex) => (

            <div
              key={rowIndex}
              className={`p-3 ${
                rowIndex % 2
                  ? "bg-[#f5f8fc]"
                  : "bg-white"
              }`}
            >

              <div className="mb-2.5 text-[15px] font-black !leading-6 text-[#102747]">

                {row[0]}

              </div>

              <div
                className={`grid gap-2 ${
                  row.length === 2
                    ? "grid-cols-1"
                    : "grid-cols-2"
                }`}
              >

                {row.slice(1).map((cell, index) => (

                  <div
                    key={index}
                    className={`min-w-0 rounded-lg border border-[#dce6ef] bg-white p-2.5 ${
                      row.length > 2 &&
                      row.length % 2 === 0 &&
                      index === row.length - 2
                        ? "col-span-2"
                        : ""
                    }`}
                  >

                    <div className="mb-1 text-[11px] font-bold !leading-5 text-slate-500">

                      {headers[index + 1]}

                    </div>

                    <div className="break-words text-[13px] !leading-6 text-[#102747]">

                      {cell}

                    </div>

                  </div>

                ))}

              </div>

            </div>

          ))}

        </div>

        {caption && (

          <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 !text-center text-[11px] leading-6 text-slate-500">

            {caption}

          </figcaption>

        )}

      </div>

    </figure>
  );
}

/* =========================================================
   NEW YORK SESSION SUMMARY
========================================================= */

function SessionSummary() {

  const items = [
    {
      title: "Opens",
      value: "08:00",
      note: "Eastern Time",
      icon: Sun,
    },
    {
      title: "Closes",
      value: "17:00",
      note: "Eastern Time",
      icon: Clock,
    },
    {
      title: "Duration",
      value: "9h",
      note: "Session length",
      icon: Timer,
    },
    {
      title: "Overlap",
      value: "4–5h",
      note: "With London",
      icon: ArrowLeftRight,
    },
  ];

  return (
    <aside
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 bg-gradient-to-r from-[#102747] to-[#24486c] px-4 py-4 sm:px-5">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 sm:h-12 sm:w-12">

          <Globe2
            size={27}
            className="text-[#e8bd64]"
          />

        </div>

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-6 !text-white sm:text-[22px]">

            New York Session at a Glance

          </div>

          <div className="mt-1 text-[10px] leading-5 text-slate-300 sm:text-[13px]">

            North American Forex Trading

          </div>

        </div>

        <span
          role="img"
          aria-label="United States"
          className="shrink-0 text-[28px] sm:text-[38px]"
        >

          🇺🇸

        </span>

      </div>

      <div className="grid grid-cols-2 items-stretch gap-2.5 bg-[#f5f8fc] p-3 sm:gap-3 sm:p-4 lg:grid-cols-4">

        {items.map((item) => {

          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
            >

              <div className="flex h-[42px] min-w-0 items-center gap-2">

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-10 sm:w-10">

                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" />

                </div>

                <div className="min-w-0 flex-1 text-[12px] font-black !leading-5 text-[#102747] sm:text-[14px]">

                  {item.title}

                </div>

              </div>

              <div className="mt-3 text-center text-[28px] font-black !leading-none tabular-nums text-[#176ac8] sm:text-[34px]">

                {item.value}

              </div>

              <div className="mt-2 text-center text-[10px] !leading-5 text-slate-500 sm:text-[12px]">

                {item.note}

              </div>

            </div>
          );
        })}

      </div>

      <div className="flex items-start gap-2 border-t border-[#dce6ef] bg-[#edf4fc] px-3 py-3 sm:px-4">

        <Info
          size={17}
          className="mt-1 shrink-0 text-[#176ac8]"
        />

        <div className="text-[11px] leading-6 text-slate-600 sm:text-[13px]">

          All session hours above refer to New York
          local time. Forex sessions are conventional
          market activity windows, not the official
          hours of a centralized currency exchange.

        </div>

      </div>

    </aside>
  );
}

/* =========================================================
   INTERNATIONAL SESSION HOURS
========================================================= */

const COUNTRY_HOURS = [
  {
    country: "United States",
    location: "New York — ET",
    flag: "us",
    summer: "08:00 – 17:00",
    winter: "08:00 – 17:00",
  },
  {
    country: "United States",
    location: "Chicago — CT",
    flag: "us",
    summer: "07:00 – 16:00",
    winter: "07:00 – 16:00",
  },
  {
    country: "United States",
    location: "Los Angeles — PT",
    flag: "us",
    summer: "05:00 – 14:00",
    winter: "05:00 – 14:00",
  },
  {
    country: "United Kingdom",
    location: "London",
    flag: "gb",
    summer: "13:00 – 22:00",
    winter: "13:00 – 22:00",
  },
  {
    country: "Indonesia",
    location: "Jakarta — WIB",
    flag: "id",
    summer: "19:00 – 04:00",
    winter: "20:00 – 05:00",
  },
  {
    country: "Indonesia",
    location: "Bali — WITA",
    flag: "id",
    summer: "20:00 – 05:00",
    winter: "21:00 – 06:00",
  },
  {
    country: "Indonesia",
    location: "Jayapura — WIT",
    flag: "id",
    summer: "21:00 – 06:00",
    winter: "22:00 – 07:00",
  },
  {
    country: "Malaysia",
    location: "Kuala Lumpur — MYT",
    flag: "my",
    summer: "20:00 – 05:00",
    winter: "21:00 – 06:00",
  },
  {
    country: "Thailand",
    location: "Bangkok — ICT",
    flag: "th",
    summer: "19:00 – 04:00",
    winter: "20:00 – 05:00",
  },
  {
    country: "Singapore",
    location: "SGT",
    flag: "sg",
    summer: "20:00 – 05:00",
    winter: "21:00 – 06:00",
  },
  {
    country: "Australia",
    location: "Brisbane — AEST",
    flag: "au",
    summer: "22:00 – 07:00",
    winter: "23:00 – 08:00",
  },
];

function CountryHoursTable() {
  return (
    <DataTable
      headers={[
        "Country / Time Zone",
        "US Summer (EDT)",
        "US Winter (EST)",
      ]}
      widths={[
        "40%",
        "30%",
        "30%",
      ]}
      rows={COUNTRY_HOURS.map((item) => [

        <div
          key="country"
          dir="ltr"
          className="flex w-full min-w-0 items-center justify-start gap-3 px-1 text-left sm:px-4"
        >

          <img
            src={`https://flagcdn.com/${item.flag}.svg`}
            alt={`${item.country} flag`}
            width={32}
            height={23}
            loading="lazy"
            className="!m-0 !block !h-[23px] !w-[32px] !max-w-none shrink-0 !rounded-[3px] border border-slate-200 object-cover"
          />

          <div className="min-w-0 text-left">

            <div className="text-[14px] font-black !leading-5 text-[#102747] lg:text-[15px]">
              {item.country}
            </div>

            <div className="mt-1 text-[11px] font-semibold !leading-5 text-slate-500 sm:text-[12px]">
              {item.location}
            </div>

          </div>

        </div>,

        <TimeValue key="summer">
          {item.summer}
        </TimeValue>,

        <TimeValue key="winter">
          {item.winter}
        </TimeValue>,

      ])}
      caption="All times use the 24-hour format. Overnight closing times fall on the following day. London hours apply when US and UK seasonal schedules are aligned. During transition periods, London session conversions may differ by one hour."
    />
  );
}

/* =========================================================
   MARKET HOURS INTERNAL CTA
========================================================= */

function MarketHoursCTA() {

  return (
    <Link
      href={LINKS.marketHours}
      className="group !my-5 !flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#edf4fc] p-3.5 !no-underline transition hover:border-[#176ac8] sm:p-4"
    >

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#176ac8] sm:h-12 sm:w-12">

        <Clock size={25} />

      </div>

      <div className="min-w-0 flex-1">

        <div className="text-[14px] font-black !leading-6 !text-[#102747] sm:text-[17px]">

          Forex Market Hours

        </div>

        <div className="mt-1 text-[11px] !leading-6 text-slate-600 sm:text-[13px]">

          View Sydney, Tokyo, London and New York
          trading sessions in your local time zone.

        </div>

      </div>

      <ArrowRight
        size={21}
        className="shrink-0 text-[#176ac8] transition group-hover:translate-x-1"
      />

    </Link>
  );
}

/* =========================================================
   DAYLIGHT SAVING TIME
========================================================= */

function DaylightSavingCards() {

  const items = [
    {
      title: "Daylight Time",
      subtitle: "EDT — UTC-4",
      date: "March 14, 2027",
      description:
        "US clocks move forward by one hour. The New York forex session begins at 12:00 UTC.",
      localTime: "08:00 – 17:00",
      utcTime: "12:00 – 21:00",
      icon: Sun,
      accent: "#b98629",
      background: "#fff7e6",
    },
    {
      title: "Standard Time",
      subtitle: "EST — UTC-5",
      date: "November 7, 2027",
      description:
        "US clocks return to standard time. The New York forex session begins at 13:00 UTC.",
      localTime: "08:00 – 17:00",
      utcTime: "13:00 – 22:00",
      icon: Snowflake,
      accent: "#176ac8",
      background: "#edf4fc",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

      {items.map((item) => {

        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-4"
          >

            <div className="flex h-[52px] items-center gap-3">

              <div
                style={{
                  color: item.accent,
                  backgroundColor: item.background,
                }}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
              >

                <Icon size={25} />

              </div>

              <div className="min-w-0 flex-1">

                <div className="text-[14px] font-black !leading-6 text-[#102747] sm:text-[17px]">

                  {item.title}

                </div>

                <div className="text-[11px] font-bold text-slate-500">

                  {item.subtitle}

                </div>

              </div>

            </div>

            <div className="mt-3 rounded-lg bg-[#f5f8fc] p-3 text-center">

              <div className="text-[11px] font-bold text-slate-500">

                2027 Clock Change

              </div>

              <div className="mt-1 text-[18px] font-black text-[#102747] sm:text-[21px]">

                {item.date}

              </div>

            </div>

            <div className="mt-3 flex-1 text-[12px] !leading-7 text-slate-600 sm:text-[13px]">

              {item.description}

            </div>

            <div className="mt-3 space-y-2">

              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#dce6ef] pb-2">

                <span className="text-[11px] font-bold text-slate-500">

                  New York

                </span>

                <TimeValue>

                  {item.localTime}

                </TimeValue>

              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">

                <span className="text-[11px] font-bold text-slate-500">

                  UTC / GMT

                </span>

                <TimeValue>

                  {item.utcTime}

                </TimeValue>

              </div>

            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   LONDON — NEW YORK OVERLAP CHART
   STATIC CSS — NO EXTRA LIBRARIES
========================================================= */

function SessionOverlapChart() {

  const sessions = [
    {
      name: "London Session",
      flag: "🇬🇧",
      start: 3,
      end: 12,
      color: "#14876b",
      time: "03:00 – 12:00",
    },
    {
      name: "New York Session",
      flag: "🇺🇸",
      start: 8,
      end: 17,
      color: "#176ac8",
      time: "08:00 – 17:00",
    },
    {
      name: "Session Overlap",
      flag: "🌐",
      start: 8,
      end: 12,
      color: "#d0a34e",
      time: "08:00 – 12:00",
    },
  ];

  const ticks = [
    0,
    4,
    8,
    12,
    16,
    20,
    24,
  ];

  return (
    <figure
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <ArrowLeftRight
          size={26}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-6 !text-white sm:text-[20px]">

            London-New York Overlap

          </div>

          <div className="mt-1 text-[11px] leading-5 text-slate-300 sm:text-[12px]">

            Conventional session hours in Eastern Time

          </div>

        </div>

      </div>

      <div className="space-y-5 p-3.5 sm:space-y-6 sm:p-5">

        {sessions.map((session) => (

          <div key={session.name}>

            <div className="mb-2 flex items-center justify-between gap-2">

              <div className="flex min-w-0 items-center gap-2">

                <span
                  aria-hidden="true"
                  className="shrink-0 text-[22px] sm:text-[25px]"
                >

                  {session.flag}

                </span>

                <span className="text-[11px] font-black !leading-5 text-[#102747] sm:text-[15px]">

                  {session.name}

                </span>

              </div>

              <bdi
                dir="ltr"
                className="shrink-0 text-[11px] font-black tabular-nums text-slate-600 sm:text-[13px]"
              >

                {session.time}

              </bdi>

            </div>

            <div className="relative h-8 overflow-hidden rounded-lg bg-[#edf2f7] sm:h-11">

              {ticks.slice(1, -1).map((tick) => (

                <div
                  key={tick}
                  style={{
                    left: `${(tick / 24) * 100}%`,
                  }}
                  className="absolute inset-y-0 w-px bg-[#dce6ef]"
                />

              ))}

              <div
                style={{
                  left:
                    `${(session.start / 24) * 100}%`,

                  width:
                    `${((session.end - session.start) / 24) * 100}%`,

                  backgroundColor:
                    session.color,
                }}
                className="absolute inset-y-0 flex items-center justify-center rounded-md"
              >

                <span className="text-[11px] font-black !text-white sm:text-[14px]">

                  {session.end - session.start}h

                </span>

              </div>

            </div>

          </div>

        ))}

        <div className="relative h-5">

          {ticks.map((tick) => (

            <span
              key={tick}
              style={{
                left: `${(tick / 24) * 100}%`,
                transform:
                  tick === 0
                    ? "none"
                    : tick === 24
                      ? "translateX(-100%)"
                      : "translateX(-50%)",
              }}
              className="absolute top-0 whitespace-nowrap text-[9px] font-bold tabular-nums text-slate-500 sm:text-[11px]"
            >

              {String(tick).padStart(2, "0")}:00

            </span>

          ))}

        </div>

        <div className="flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-3.5">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#176ac8]">

            <Activity size={27} />

          </div>

          <div className="min-w-0 flex-1">

            <div className="text-[14px] font-black !leading-6 text-[#102747] sm:text-[17px]">

              Four Hours of Shared Activity

            </div>

            <div className="mt-1 text-[11px] !leading-6 text-slate-600 sm:text-[13px]">

              European and North American financial
              institutions operate simultaneously.

            </div>

          </div>

        </div>

      </div>

      <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 text-center text-[11px] leading-6 text-slate-500">

        The chart illustrates the conventional overlap.
        During US-UK daylight saving transition periods,
        the overlap may extend until 13:00 ET.

      </figcaption>

    </figure>
  );
}

/* =========================================================
   CURRENCY PAIRS
========================================================= */

const CURRENCY_PAIRS = [
  {
    pair: "EUR/USD",
    flags: ["🇪🇺", "🇺🇸"],
    name: "Euro / US Dollar",
    description:
      "European and US market activity often converges during the overlap, making this pair particularly relevant to traders monitoring economic releases.",
    drivers:
      "Inflation, rates and economic growth",
  },
  {
    pair: "GBP/USD",
    flags: ["🇬🇧", "🇺🇸"],
    name: "British Pound / US Dollar",
    description:
      "The London-New York overlap brings together British and American market participants, with both economies influencing price movements.",
    drivers:
      "UK and US economic releases",
  },
  {
    pair: "USD/CAD",
    flags: ["🇺🇸", "🇨🇦"],
    name: "US Dollar / Canadian Dollar",
    description:
      "North American economic releases and changes in commodity markets can influence activity during the New York session.",
    drivers:
      "Employment, oil and interest rates",
  },
  {
    pair: "USD/JPY",
    flags: ["🇺🇸", "🇯🇵"],
    name: "US Dollar / Japanese Yen",
    description:
      "Although Tokyo's main session has ended, US Treasury yields and changing monetary policy expectations can drive substantial activity.",
    drivers:
      "Treasury yields and Fed policy",
  },
  {
    pair: "USD/CHF",
    flags: ["🇺🇸", "🇨🇭"],
    name: "US Dollar / Swiss Franc",
    description:
      "This pair responds to broad US dollar movements, European market activity and changes in demand for defensive currencies.",
    drivers:
      "Dollar strength and global risk",
  },
  {
    pair: "AUD/USD",
    flags: ["🇦🇺", "🇺🇸"],
    name: "Australian Dollar / US Dollar",
    description:
      "Asian-Pacific traders may continue monitoring this pair during US trading hours, particularly when American economic data changes market sentiment.",
    drivers:
      "Global growth and US data",
  },
];

function CurrencyPairsCards() {
  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 xl:grid-cols-3">

      {CURRENCY_PAIRS.map((item) => (

        <div
          key={item.pair}
          className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3.5 sm:p-4"
        >

          <div className="min-h-[58px] border-b border-[#e4ebf2] pb-3">

            <div className="text-[23px] font-black !leading-7 text-[#102747] sm:text-[25px]">
              {item.pair}
            </div>

            <div className="mt-1 text-[12px] font-semibold !leading-5 text-slate-500 sm:text-[13px]">
              {item.name}
            </div>

          </div>

          <div className="mt-3 flex-1 text-[12px] !leading-7 text-slate-600 sm:text-[13px]">
            {item.description}
          </div>

          <div className="mt-3 rounded-lg bg-[#edf4fc] px-3 py-2.5">

            <div className="text-[11px] font-bold text-slate-500">
              Key Market Drivers
            </div>

            <div className="mt-1 text-[12px] font-black !leading-6 text-[#176ac8] sm:text-[13px]">
              {item.drivers}
            </div>

          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   BROKER SHOWCASE
   LARGE MOBILE LOGOS
========================================================= */

function BrokerShowcase({
  brokers,
}: {
  brokers: PreparedBroker[];
}) {

  if (!brokers.length) {
    return null;
  }

  return (
    <aside
      dir="ltr"
      className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-[#f5f8fc]"
    >

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <ArrowLeftRight
          size={27}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-6 !text-white sm:text-[20px]">

            Compare Forex Brokers

          </div>

          <div className="mt-1 text-[11px] leading-5 text-slate-300 sm:text-[12px]">

            Ratings, spreads, commissions and execution

          </div>

        </div>

      </div>

      <div
        className={`grid grid-cols-1 items-stretch gap-3 p-3 sm:p-4 ${
          brokers.length === 3
            ? "lg:grid-cols-3"
            : brokers.length === 2
              ? "lg:grid-cols-2"
              : ""
        }`}
      >

        {brokers.map((broker) => (

          <div
            key={broker.slug}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >

            {/* LARGE MOBILE AND TABLET LOGOS */}

            <div className="flex min-w-0 items-center gap-2 sm:gap-3 lg:flex-col lg:items-stretch">

              <Link
                href={`/en/brokers/${broker.slug}`}
                aria-label={`Read ${broker.displayName} broker review`}
                className="!flex h-[105px] min-w-0 flex-1 items-center justify-center overflow-hidden !no-underline sm:!h-[115px] lg:!h-[95px] lg:w-full lg:flex-none"
              >

                {broker.logo ? (

                  <img
                    src={broker.logo}
                    alt={`${broker.displayName} broker logo`}
                    loading="lazy"
                    className="!m-0 !block !h-[100px] !w-[240px] !max-w-full !max-h-none !rounded-none object-contain sm:!h-[110px] sm:!w-[270px] lg:!h-[90px] lg:!w-[230px]"
                  />

                ) : (

                  <span className="text-center text-[19px] font-black text-[#102747]">

                    {broker.displayName}

                  </span>

                )}

              </Link>

              {/* COMPACT RATING */}

              <div className="flex min-h-[72px] w-[82px] shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] p-2 text-center sm:w-[110px] lg:w-full">

                <div className="flex items-center justify-center gap-1 text-[25px] font-black !leading-none tabular-nums text-[#176ac8]">

                  {formatRating(broker.rating)}

                  {formatRating(broker.rating) !== "—" && (

                    <span className="text-[15px] text-amber-500">

                      ★

                    </span>

                  )}

                </div>

                <div className="mt-1.5 text-[9px] font-bold !leading-4 text-slate-500 sm:text-[11px]">

                  Broker Rating

                </div>

              </div>

            </div>

            {/* LINKED BROKER NAME — DESKTOP ONLY */}

            <Link
              href={`/en/brokers/${broker.slug}`}
              className="mt-3 hidden items-center justify-center gap-1.5 text-center text-[17px] font-black !text-[#176ac8] !no-underline hover:!underline lg:!flex"
            >

              {broker.displayName}

              <ArrowRight
                size={14}
                className="shrink-0"
              />

            </Link>

            {/* REVIEW INFORMATION */}

            <div className="mt-3 flex-1 space-y-2 border-t border-[#e4ebf2] pt-3">

              {[
                "Available Forex Currency Pairs",
                "Spreads and Trading Commissions",
                "Regulation and Execution Terms",
              ].map((feature) => (

                <div
                  key={feature}
                  className="flex items-center gap-2 text-[11px] font-medium !leading-6 text-slate-600 sm:text-[12px]"
                >

                  <CheckCircle2
                    size={16}
                    className="shrink-0 text-[#176ac8]"
                  />

                  {feature}

                </div>

              ))}

            </div>

            {/* ACTION BUTTONS */}

            <div className="mt-auto grid grid-cols-2 gap-2 pt-4">

              <Link
                href={`/en/brokers/${broker.slug}`}
                className="!flex min-h-[44px] min-w-0 items-center justify-center gap-1 rounded-lg border border-[#176ac8] bg-white px-2 text-center text-[11px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[12px]"
              >

                Read Review

                <ArrowRight
                  size={13}
                  className="shrink-0"
                />

              </Link>

              {hasValidReferral(broker) ? (

                <a
                  href={`/go/${broker.slug}?type=real&source=${SLUG}`}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  aria-label={`Open a trading account with ${broker.displayName}`}
                  className="!flex min-h-[44px] min-w-0 items-center justify-center gap-1 rounded-lg bg-[#14876b] px-2 text-center text-[11px] font-bold !text-white !no-underline hover:bg-[#10735b] sm:text-[12px]"
                >

                  Open Account

                  <ExternalLink
                    size={13}
                    className="shrink-0"
                  />

                </a>

              ) : (

                <span className="flex min-h-[44px] items-center justify-center rounded-lg bg-slate-100 px-2 text-center text-[10px] font-bold text-slate-500">

                  Link Unavailable

                </span>

              )}

            </div>

          </div>

        ))}

      </div>

      {/* COMPARISON LINKS */}

      <div className="grid grid-cols-2 gap-2 px-3 pb-3 sm:px-4 sm:pb-4">

        <Link
          href={LINKS.compare}
          className="!flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[11px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[13px]"
        >

          <ArrowLeftRight
            size={16}
            className="shrink-0"
          />

          Compare Brokers

        </Link>

        <Link
          href={LINKS.compareAccounts}
          className="!flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[11px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[13px]"
        >

          Compare Accounts

          <ArrowRight
            size={15}
            className="shrink-0"
          />

        </Link>

      </div>

      {/* DISCLOSURE */}

      <div className="flex items-start gap-2 border-t border-[#dce6ef] bg-white px-3 py-3 text-[10px] leading-6 text-slate-500 sm:px-4 sm:text-[11px]">

        <Info
          size={16}
          className="mt-1 shrink-0 text-[#176ac8]"
        />

        <span>

          Brokers are displayed in no particular
          ranking order. Broker Alarab may receive
          compensation through certain referral links.
          Services and trading conditions vary by
          jurisdiction and regulated entity. Some
          brokers may not accept US residents or
          residents of other restricted jurisdictions.
          Forex and CFD trading involves substantial
          financial risk.

        </span>

      </div>

    </aside>
  );
}

/* =========================================================
   SESSION ACTIVITY TIMELINE
========================================================= */

function SessionActivityTimeline() {

  const events = [
    {
      time: "08:00",
      title: "New York Session Opens",
      description:
        "North American forex activity begins while the London session remains active.",
      icon: Sun,
      color: "#176ac8",
    },
    {
      time: "08:30",
      title: "Major US Economic Data",
      description:
        "A common release time for employment, inflation and other significant economic reports on scheduled dates.",
      icon: CalendarDays,
      color: "#b98629",
    },
    {
      time: "09:30",
      title: "US Stock Market Opens",
      description:
        "Equity market activity begins and can influence currency prices through changing risk sentiment.",
      icon: Landmark,
      color: "#176ac8",
    },
    {
      time: "10:00",
      title: "Additional Economic Releases",
      description:
        "Certain business activity, consumer confidence and other economic indicators are released around this time.",
      icon: Activity,
      color: "#b98629",
    },
    {
      time: "12:00",
      title: "Usual London Overlap Ends",
      description:
        "European trading activity gradually declines while the North American session continues.",
      icon: Globe2,
      color: "#14876b",
    },
    {
      time: "14:00",
      title: "Federal Reserve Decisions",
      description:
        "A conventional time for scheduled FOMC policy statements on relevant meeting dates.",
      icon: Landmark,
      color: "#b94c4c",
    },
    {
      time: "16:00",
      title: "Regular US Equity Close",
      description:
        "The regular US stock market session ends while forex activity continues.",
      icon: ChartCandlestick,
      color: "#176ac8",
    },
    {
      time: "17:00",
      title: "New York Forex Session Ends",
      description:
        "Liquidity conditions may change around daily rollover and the transition to the next trading day.",
      icon: Clock,
      color: "#64748b",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4">

        <Clock
          size={25}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-6 !text-white sm:text-[20px]">

            New York Session Timeline

          </div>

          <div className="mt-1 text-[11px] text-slate-300">

            Market activity throughout the day (ET)

          </div>

        </div>

      </div>

      <div className="divide-y divide-[#dce6ef]">

        {events.map((event, index) => {

          const Icon = event.icon;

          return (
            <div
              key={event.time}
              className={`flex min-w-0 items-start gap-2.5 p-3 sm:items-center sm:gap-4 sm:p-4 ${
                index % 2
                  ? "bg-[#f5f8fc]"
                  : "bg-white"
              }`}
            >

              <div className="flex min-h-[43px] w-[54px] shrink-0 items-center justify-center rounded-lg border border-[#dce6ef] bg-white text-[14px] font-black tabular-nums text-[#102747] sm:w-[75px] sm:text-[18px]">

                {event.time}

              </div>

              <div
                style={{
                  color: event.color,
                }}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] sm:h-11 sm:w-11"
              >

                <Icon size={21} />

              </div>

              <div className="min-w-0 flex-1">

                <div className="text-[12px] font-black !leading-5 text-[#102747] sm:text-[15px] sm:!leading-6">

                  {event.title}

                </div>

                <div className="mt-1 text-[11px] !leading-6 text-slate-600 sm:text-[13px]">

                  {event.description}

                </div>

              </div>

            </div>
          );
        })}

      </div>

      <div className="border-t border-[#dce6ef] bg-[#edf4fc] px-3 py-3 text-center text-[11px] leading-6 text-slate-600">

        Economic releases and central bank decisions
        occur on scheduled dates, not every trading day.
        Check the economic calendar for confirmed
        release times.

      </div>

    </div>
  );
}

/* =========================================================
   GOLD TRADING FACTORS
========================================================= */

function GoldTradingFactors() {

  const items = [
    {
      title: "US Dollar Direction",
      description:
        "A weaker dollar may support gold prices, although the relationship varies across market conditions.",
      icon: DollarSign,
    },
    {
      title: "US Treasury Yields",
      description:
        "Changes in real yields and interest rate expectations can affect the opportunity cost of holding gold.",
      icon: TrendingUp,
    },
    {
      title: "Inflation and Fed Policy",
      description:
        "Gold can react when inflation reports or Federal Reserve statements change monetary policy expectations.",
      icon: Landmark,
    },
    {
      title: "Global Risk Sentiment",
      description:
        "Unexpected geopolitical or financial developments may trigger sharp movements in demand for defensive assets.",
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-[16px] border border-[#e6d5a8] bg-white">

      <div className="flex items-center gap-3 bg-gradient-to-r from-[#102747] to-[#30455f] px-4 py-4">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#e8bd64]/30 bg-[#e8bd64]/10">

          <Coins
            size={27}
            className="text-[#e8bd64]"
          />

        </div>

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-6 !text-white sm:text-[20px]">

            Gold During the New York Session

          </div>

          <div className="mt-1 text-[12px] font-bold text-[#e8bd64]">

            XAU/USD

          </div>

        </div>

      </div>

      <div className="grid grid-cols-1 items-stretch gap-3 bg-[#fffdf8] p-3 sm:grid-cols-2 sm:p-4">

        {items.map((item) => {

          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-[#e6d5a8] bg-white p-3.5"
            >

              <div className="flex min-h-[42px] items-center gap-2.5">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#fff5dd] text-[#a77b25]">

                  <Icon size={21} />

                </div>

                <div className="text-[13px] font-black !leading-5 text-[#102747] sm:text-[15px]">

                  {item.title}

                </div>

              </div>

              <div className="mt-2.5 text-[12px] !leading-7 text-slate-600 sm:text-[13px]">

                {item.description}

              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
}

/* =========================================================
   ECONOMIC EVENTS TABLE
========================================================= */

function EconomicEventsTable() {

  const events = [
    {
      name: "Nonfarm Payrolls",
      code: "NFP",
      time: "08:30",
      description:
        "Measures US employment conditions and can influence monetary policy expectations.",
    },
    {
      name: "Consumer Price Index",
      code: "CPI",
      time: "08:30",
      description:
        "Measures consumer inflation and can affect expectations for interest rate decisions.",
    },
    {
      name: "Personal Consumption Expenditures",
      code: "PCE",
      time: "08:30",
      description:
        "Provides inflation information closely monitored by the Federal Reserve.",
    },
    {
      name: "Gross Domestic Product",
      code: "GDP",
      time: "08:30",
      description:
        "Measures changes in US economic output during the reported period.",
    },
    {
      name: "ISM Business Surveys",
      code: "ISM",
      time: "10:00",
      description:
        "Provides information about manufacturing and service-sector business activity.",
    },
    {
      name: "Federal Reserve Rate Decision",
      code: "FOMC",
      time: "14:00",
      description:
        "Can reshape interest rate expectations and influence the US dollar and other asset markets.",
    },
  ];

  return (
    <DataTable
      headers={[
        "Economic Indicator",
        "Usual Time (ET)",
        "Market Relevance",
      ]}
      widths={[
        "33%",
        "20%",
        "47%",
      ]}
      rows={events.map((event) => [

        <div key="event">

          <div className="text-[13px] font-black !leading-5 text-[#102747]">

            {event.name}

          </div>

          <div className="mt-1 text-[12px] font-bold text-[#176ac8]">

            {event.code}

          </div>

        </div>,

        <TimeValue key="time">

          {event.time}

        </TimeValue>,

        event.description,

      ])}
      caption="Release times are conventional Eastern Time schedules and may change. Refer to the economic calendar for confirmed dates, times and updates."
    />
  );
}

/* =========================================================
   ECONOMIC CALENDAR CTA
========================================================= */

function EconomicCalendarCTA() {

  return (
    <Link
      href={LINKS.economicCalendar}
      className="group !my-5 !flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#edf4fc] p-3.5 !no-underline transition hover:border-[#176ac8] sm:p-4"
    >

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#176ac8] sm:h-12 sm:w-12">

        <CalendarDays size={25} />

      </div>

      <div className="min-w-0 flex-1">

        <div className="text-[14px] font-black !leading-6 !text-[#102747] sm:text-[17px]">

          Economic Calendar

        </div>

        <div className="mt-1 text-[11px] !leading-6 text-slate-600 sm:text-[13px]">

          Track upcoming US and global economic
          releases, event importance, forecasts and
          previous readings.

        </div>

      </div>

      <ArrowRight
        size={21}
        className="shrink-0 text-[#176ac8] transition group-hover:translate-x-1"
      />

    </Link>
  );
}

/* =========================================================
   FOREX SESSION VS US STOCK MARKET
========================================================= */

function ForexVsStockMarket() {

  return (
    <DataTable
      headers={[
        "Feature",
        "New York Forex Session",
        "US Stock Market",
      ]}
      widths={[
        "27%",
        "37%",
        "36%",
      ]}
      rows={[
        [
          "Market",
          "Foreign Exchange",
          "US Equities",
        ],
        [
          "Trading Hours",
          <TimeValue key="forex">
            08:00 – 17:00
          </TimeValue>,
          <TimeValue key="stocks">
            09:30 – 16:00
          </TimeValue>,
        ],
        [
          "Duration",
          "9 Hours",
          "6.5 Hours",
        ],
        [
          "Market Structure",
          "Decentralized",
          "Organized Exchanges",
        ],
        [
          "Session Close",
          "Forex generally continues on weekdays",
          "Regular equity trading ends",
        ],
      ]}
      caption="All times refer to New York local time on normal trading days. Extended-hours stock trading is not included."
    />
  );
}

/* =========================================================
   OFFICIAL SOURCES — TWO ONLY
========================================================= */

function ArticleSources() {

  return (
    <div className="!my-5 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

      <div className="divide-y divide-[#dce6ef]">

        {sources.map((source, index) => (

          <div
            key={source.url}
            className="flex items-center gap-3 px-3 py-3 sm:px-4"
          >

            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[12px] font-black text-[#176ac8]">

              {index + 1}

            </div>

            <div className="min-w-0 flex-1 text-[12px] !leading-6 sm:text-[14px]">

              <SourceLink href={source.url}>

                {source.title}

              </SourceLink>

            </div>

          </div>

        ))}

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f5f8fc] px-3 py-3 text-center text-[11px] leading-6 text-slate-500">

        Sources reviewed on December 13, 2026.
        Time zone conversions and illustrative tables
        prepared by the Broker Alarab editorial team.

      </div>

    </div>
  );
}

/* =========================================================
   FAQ STRUCTURED DATA
========================================================= */

function FAQStructuredData() {

  const structuredData = {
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
          structuredData
        ).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function NewYorkForexSessionPage() {

  const brokers = await getBrokers();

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
            The{" "}
            <Strong>
              New York forex session
            </Strong>{" "}
            conventionally runs from 8:00 AM
            to 5:00 PM Eastern Time, Monday
            through Friday. Its first few hours
            overlap with the London trading session,
            bringing together two major centers
            of global currency market activity.
          </Paragraph>

          <Paragraph>
            For traders in Malaysia, Indonesia,
            Thailand and Singapore, the American
            session generally begins in the evening
            and continues into the following morning.
            These local hours shift when the United
            States changes its clocks.
          </Paragraph>

          <Paragraph>
            This guide explains New York forex
            session hours across international
            time zones, the London-New York
            overlap, frequently monitored currency
            pairs and the economic events that
            can influence trading conditions.
          </Paragraph>

        </>
      }
    >

      {/* =====================================================
          SECTION 1
          WHAT IS THE NEW YORK FOREX SESSION?
      ===================================================== */}

      <ArticleSection
        id="new-york-session"
        title="What Is the New York Forex Session?"
      >

        <Paragraph>
          The New York session, also called the
          North American or American trading
          session, represents the part of the
          global forex trading day when financial
          institutions and market participants
          across North America are particularly
          active.
        </Paragraph>

        <SessionSummary />

        <Paragraph>
          Unlike stock exchanges, the foreign
          exchange market does not operate through
          a single centralized venue with one
          official opening bell. The New York
          session is therefore a conventional
          activity window within a market that
          generally operates around the clock
          during the trading week.
        </Paragraph>

        <Paragraph>
          Its importance reflects the international
          role of the US dollar, scheduled American
          economic releases and the simultaneous
          participation of European institutions
          during the London-New York overlap.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 2
          INTERNATIONAL TRADING HOURS
      ===================================================== */}

      <ArticleSection
        id="international-trading-hours"
        title="New York Forex Session Hours by Time Zone"
      >

        <Paragraph>
          The New York forex session opens at
          08:00 and closes at 17:00 local Eastern
          Time. International traders need to
          convert these hours according to their
          own time zones and the US daylight
          saving schedule.
        </Paragraph>

        <CountryHoursTable />

        <SubHeading>
          New York Session Hours in Southeast Asia
        </SubHeading>

        <Paragraph>
          Traders in Jakarta and Bangkok generally
          see the session begin at 19:00 during
          US daylight saving time or 20:00 during
          US standard time. In Kuala Lumpur,
          Singapore and Bali, the corresponding
          opening times are 20:00 and 21:00.
        </Paragraph>

        <Paragraph>
          Because these locations do not currently
          observe seasonal clock changes, the
          one-hour shift results from the American
          daylight saving schedule rather than a
          local time adjustment.
        </Paragraph>

        <Note title="Overnight Session Hours">
          For many Asian traders, the New York
          session crosses midnight. The closing
          time shown in the table belongs to
          the following calendar day. Friday's
          New York session therefore extends
          into Saturday morning in Southeast Asia,
          subject to broker operating hours.
        </Note>

        <MarketHoursCTA />

      </ArticleSection>

      {/* =====================================================
          SECTION 3
          DAYLIGHT SAVING TIME
      ===================================================== */}

      <ArticleSection
        id="daylight-saving-time"
        title="Daylight Saving Time and New York Session Hours"
      >

        <Paragraph>
          Eastern Time changes between Eastern
          Daylight Time (EDT) and Eastern Standard
          Time (EST). This affects the session's
          equivalent UTC and GMT hours, even
          though the local New York opening
          and closing times remain unchanged.
        </Paragraph>

        <DaylightSavingCards />

        <Paragraph>
          Under current US daylight saving rules,
          clocks move forward on the second Sunday
          in March and return to standard time
          on the first Sunday in November. The
          corresponding dates in 2027 are March 14
          and November 7.
        </Paragraph>

        <Note title="Broker Server Time vs. Local Time">
          Your trading platform may use a broker
          server time zone that differs from
          Eastern Time or your local time.
          Check the platform's time settings before
          comparing chart timestamps with market
          sessions or economic release schedules.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 4
          LONDON — NEW YORK OVERLAP
      ===================================================== */}

      <ArticleSection
        id="london-new-york-overlap"
        title="When Do the London and New York Sessions Overlap?"
      >

        <Paragraph>
          The conventional London-New York
          overlap occurs from 8:00 AM to noon
          Eastern Time when both regions follow
          aligned seasonal clock schedules.
          This period combines European and
          American market participation.
        </Paragraph>

        <SessionOverlapChart />

        <SubHeading>
          London-New York Overlap in Local Time
        </SubHeading>

        <DataTable
          headers={[
            "Location",
            "US Summer",
            "US Winter",
          ]}
          widths={[
            "34%",
            "33%",
            "33%",
          ]}
          rows={[
            [
              "🇺🇸 New York",

              <TimeValue key="ny-summer">
                08:00 – 12:00
              </TimeValue>,

              <TimeValue key="ny-winter">
                08:00 – 12:00
              </TimeValue>,
            ],
            [
              "🇬🇧 London",

              <TimeValue key="uk-summer">
                13:00 – 17:00
              </TimeValue>,

              <TimeValue key="uk-winter">
                13:00 – 17:00
              </TimeValue>,
            ],
            [
              "🇮🇩 Jakarta",

              <TimeValue key="id-summer">
                19:00 – 23:00
              </TimeValue>,

              <TimeValue key="id-winter">
                20:00 – 00:00
              </TimeValue>,
            ],
            [
              "🇲🇾 Kuala Lumpur",

              <TimeValue key="my-summer">
                20:00 – 00:00
              </TimeValue>,

              <TimeValue key="my-winter">
                21:00 – 01:00
              </TimeValue>,
            ],
            [
              "🇹🇭 Bangkok",

              <TimeValue key="th-summer">
                19:00 – 23:00
              </TimeValue>,

              <TimeValue key="th-winter">
                20:00 – 00:00
              </TimeValue>,
            ],
            [
              "🇸🇬 Singapore",

              <TimeValue key="sg-summer">
                20:00 – 00:00
              </TimeValue>,

              <TimeValue key="sg-winter">
                21:00 – 01:00
              </TimeValue>,
            ],
          ]}
          caption="Conventional four-hour overlap when US and UK seasonal schedules are aligned. Midnight and later closing times fall on the following day."
        />

        <SubHeading>
          Why Can the Overlap Last Five Hours?
        </SubHeading>

        <Paragraph>
          The United States and United Kingdom
          do not always begin and end daylight
          saving time on the same dates.
          During the transition periods, the
          time difference between New York and
          London temporarily narrows from five
          hours to four hours.
        </Paragraph>

        <Paragraph>
          As a result, the conventional overlap
          may extend from 08:00 until 13:00 ET.
          This is particularly relevant for
          traders who organize their schedules
          around European and American market
          activity.
        </Paragraph>

        <SubHeading>
          Liquidity Does Not Eliminate Trading Risk
        </SubHeading>

        <Paragraph>
          Greater participation can improve
          liquidity under normal market conditions.
          However, unexpected economic data
          or significant market developments
          can still lead to wider spreads,
          price gaps and slippage.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 5
          KEY CURRENCY PAIRS
      ===================================================== */}

      <ArticleSection
        id="currency-pairs"
        title="Key Currency Pairs During the New York Session"
      >

        <Paragraph>
          US dollar pairs are commonly monitored
          during North American trading hours.
          Activity varies across individual pairs,
          depending on the countries involved,
          scheduled economic releases and wider
          financial market conditions.
        </Paragraph>

        <CurrencyPairsCards />

        <Paragraph>
          A frequently traded currency pair
          is not necessarily more profitable
          or suitable for every strategy.
          Execution quality, transaction costs,
          leverage and position size can all
          influence trading outcomes.
        </Paragraph>

        <Paragraph>
          For broader context on the factors
          affecting the US currency, explore
          our{" "}
          <InternalLink href={LINKS.usdForecast}>
            US Dollar Outlook for 2027
          </InternalLink>.
        </Paragraph>

        <BrokerShowcase brokers={brokers} />

      </ArticleSection>

      {/* =====================================================
          SECTION 6
          SESSION ACTIVITY
      ===================================================== */}

      <ArticleSection
        id="session-activity"
        title="How Market Activity Changes During the New York Session"
      >

        <Paragraph>
          Trading conditions are not uniform
          across the entire nine-hour session.
          Scheduled economic reports, the US
          equity market opening and changes in
          European participation may influence
          liquidity and price movements at
          different points throughout the day.
        </Paragraph>

        <SessionActivityTimeline />

        <SubHeading>
          The First Hours of the Session
        </SubHeading>

        <Paragraph>
          The opening part of the New York
          session combines ongoing London market
          activity with the arrival of North
          American participants. Major US data
          releases at 08:30 ET can also contribute
          to rapid changes in prices and spreads.
        </Paragraph>

        <SubHeading>
          After the London Close
        </SubHeading>

        <Paragraph>
          European participation generally
          declines after the overlap ends,
          but important US developments may
          continue influencing the market.
          Federal Reserve announcements are
          one example of significant events
          that can occur later in the session.
        </Paragraph>

        <SubHeading>
          Daily Rollover and Trading Costs
        </SubHeading>

        <Paragraph>
          Around the end of the New York
          session, some brokers apply daily
          rollover procedures, financing charges
          or brief maintenance interruptions.
          Liquidity and spread conditions may
          also change during this period.
        </Paragraph>

        <Paragraph>
          Traders can review{" "}
          <InternalLink href={LINKS.compareAccounts}>
            forex account conditions
          </InternalLink>{" "}
          and understand{" "}
          <InternalLink href={LINKS.tradingCommissions}>
            how trading commissions are calculated
          </InternalLink>{" "}
          before evaluating the total cost
          of executing trades during different
          market sessions.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 7
          GOLD TRADING
      ===================================================== */}

      <ArticleSection
        id="gold-trading"
        title="Gold Trading During the New York Session"
      >

        <Paragraph>
          The New York session is particularly
          relevant to traders monitoring gold
          against the US dollar (XAU/USD).
          American economic developments can
          affect the dollar, bond yields and
          expectations for future monetary policy,
          all of which may influence gold prices.
        </Paragraph>

        <GoldTradingFactors />

        <Paragraph>
          Gold can experience substantial price
          movements when inflation or employment
          data differs from market expectations.
          The reaction may also depend on existing
          market positioning and how investors
          interpret the details of an economic
          release.
        </Paragraph>

        <Paragraph>
          Monitoring the session's opening
          hours alone is therefore insufficient.
          Traders should also consider instrument
          specifications, execution conditions
          and upcoming economic events.
        </Paragraph>

        <Note title="Gold Trading Hours May Differ">
          Gold futures, spot gold products and
          gold CFDs do not necessarily follow
          identical trading schedules. Trading
          availability, maintenance breaks and
          holiday hours depend on the instrument,
          trading venue and broker.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 8
          MAJOR US ECONOMIC RELEASES
      ===================================================== */}

      <ArticleSection
        id="economic-events"
        title="Major US Economic Releases During the New York Session"
      >

        <Paragraph>
          American economic indicators play
          an important role in shaping expectations
          for the US dollar and Federal Reserve
          policy. The following releases are
          commonly monitored during North
          American trading hours.
        </Paragraph>

        <EconomicEventsTable />

        <Paragraph>
          The market reaction to an economic
          report depends on more than whether
          the published figure is positive or
          negative. The difference between
          actual data and market forecasts,
          revisions to previous readings and
          broader policy expectations may all
          influence the response.
        </Paragraph>

        <EconomicCalendarCTA />

        <Paragraph>
          Traders can also monitor{" "}
          <InternalLink href={LINKS.interestRates}>
            global central bank interest rates
          </InternalLink>{" "}
          to understand differences in monetary
          policy across major currency economies.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 9
          FOREX SESSION VS STOCK MARKET
      ===================================================== */}

      <ArticleSection
        id="forex-vs-stock-market"
        title="New York Forex Session vs. the US Stock Market"
      >

        <Paragraph>
          The New York forex session should
          not be confused with the regular
          trading hours of the New York Stock
          Exchange or Nasdaq. Although these
          markets operate in the same local
          time zone and influence each other,
          they follow different market structures
          and trading schedules.
        </Paragraph>

        <ForexVsStockMarket />

        <Paragraph>
          Investors looking specifically for
          American equity market opening hours,
          extended-hours stock trading and
          exchange holidays should refer to
          our separate{" "}
          <InternalLink href={LINKS.usStockMarket}>
            US Stock Market Trading Hours
          </InternalLink>{" "}
          guide.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 10
          FAQ
      ===================================================== */}

      <ArticleSection
        id="faq"
        title="Frequently Asked Questions"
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

      </ArticleSection>

      {/* =====================================================
          SECTION 11
          CONCLUSION AND SOURCES
      ===================================================== */}

      <ArticleSection
        id="conclusion"
        title="Conclusion"
      >

        <Paragraph>
          The New York forex session runs
          conventionally from 08:00 to 17:00
          Eastern Time, combining North American
          market participation, US economic
          releases and an important overlap
          with the London session.
        </Paragraph>

        <Paragraph>
          For international traders, particularly
          those based in Southeast Asia,
          understanding seasonal clock changes
          is essential when converting session
          hours into a local trading schedule.
          Monitoring economic events and
          execution conditions provides more
          useful context than relying on
          session hours alone.
        </Paragraph>

        <SubHeading>
          Official Sources
        </SubHeading>

        <ArticleSources />

        <Note title="Trading Risk Disclosure">
          This article is provided for educational
          and informational purposes only. It does
          not constitute investment advice or a
          recommendation to trade during any
          particular session. Forex and leveraged
          CFD trading involves substantial financial
          risk and may result in the loss of capital.
          Product availability and regulatory
          restrictions vary by jurisdiction.
        </Note>

      </ArticleSection>

    </ArticleLayout>
  );
}