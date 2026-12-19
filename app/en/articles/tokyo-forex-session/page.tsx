import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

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
   TOKYO FOREX SESSION
========================================================= */

const SLUG = "tokyo-forex-session";

const CATEGORY = "Markets & Economy";

const CATEGORY_HREF =
  "/en/articles/category/financial-markets-economy";

const HERO_IMAGE =
  "/articles/tokyo-forex-session.webp";

const ARTICLE = {
  title:
    "Tokyo Forex Session – Trading Hours and Currency Pairs",

  seoTitle:
    "Tokyo Forex Session: Trading Hours",

  shortTitle:
    "Tokyo Forex Session",

  description:
    "Discover Tokyo forex session hours in UTC, GMT, EST and Asian time zones, major currency pairs, Sydney and London overlaps, liquidity and Bank of Japan news.",

  subcategory: CATEGORY,

  author: "Broker Alarab Editorial Team",

  published: "2026-12-18",

  modified: "2026-12-18",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const sources = [
  {
    title: "Bank of Japan – Monetary Policy Meetings",
    url: "https://www.boj.or.jp/en/mopo/mpmsche_minu/index.htm",
  },
  {
    title: "Japan Exchange Group – Trading Hours",
    url: "https://www.jpx.co.jp/english/equities/trading/domestic/01.html",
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

  categoryHref: CATEGORY_HREF,

  categoryName: CATEGORY,

  author: ARTICLE.author,

  published: ARTICLE.published,

  modified: ARTICLE.modified,

  image: HERO_IMAGE,

  imageAlt:
    "Tokyo forex trading session featuring Asian currency markets, Japanese yen trading and global forex market hours",

  imageWidth: 1774,

  imageHeight: 887,

  hasTranslation: true,

  tags: [
    "Tokyo Forex Session",
    "Asian Trading Session",
    "Forex Market Hours",
    "Japanese Yen",
    "USDJPY",
    "Bank of Japan",
    "Currency Trading",
  ],

  keywords: [
    "Tokyo forex session",
    "Tokyo session trading hours",
    "Tokyo forex session time",
    "Asian forex session",
    "Asian session forex time",
    "Tokyo session opening time",
    "Tokyo session GMT",
    "Tokyo session UTC",
    "Tokyo session EST",
    "Tokyo session UK time",
    "Tokyo session Australia time",
    "Tokyo session Malaysia time",
    "Tokyo session Indonesia time",
    "Tokyo session Thailand time",
    "Tokyo session Philippines time",
    "Tokyo session Singapore time",
    "Tokyo session South Africa time",
    "best currency pairs for Tokyo session",
    "best forex pairs Asian session",
    "Tokyo London session overlap",
    "Sydney Tokyo session overlap",
    "Japanese yen trading hours",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Tokyo Forex Session",
    },
    {
      "@type": "Thing",
      name: "Asian Trading Session",
    },
    {
      "@type": "Thing",
      name: "Japanese Yen",
    },
    {
      "@type": "Thing",
      name: "Foreign Exchange Market",
    },
    {
      "@type": "Organization",
      name: "Bank of Japan",
      url: "https://www.boj.or.jp/en/",
    },
    {
      "@type": "Organization",
      name: "Japan Exchange Group",
      url: "https://www.jpx.co.jp/english/",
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
    id: "what-is-tokyo-session",
    label: "What Is the Tokyo Forex Session?",
  },
  {
    id: "tokyo-session-hours",
    label: "Tokyo Session Trading Hours",
  },
  {
    id: "session-overlaps",
    label: "Sydney and London Session Overlaps",
  },
  {
    id: "currency-pairs",
    label: "Key Tokyo Session Currency Pairs",
  },
  {
    id: "liquidity-and-volatility",
    label: "Asian Session Liquidity and Volatility",
  },
  {
    id: "japan-economic-news",
    label: "Bank of Japan and Economic Releases",
  },
  {
    id: "forex-brokers",
    label: "Forex Brokers and Trading Costs",
  },
  {
    id: "tokyo-stock-exchange",
    label: "Tokyo Forex Session vs Stock Exchange",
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
  forexHours:
    "/en/articles/forex-market-hours",

  londonSession:
    "/en/articles/london-forex-session",

  newYorkSession:
    "/en/articles/new-york-forex-session",

  marketHours:
    "/en/tools/market-hours",

  interestRates:
    "/en/interest-rates",

  dollarForecast:
    "/en/articles/us-dollar-forecast-2027",

  standardRaw:
    "/en/articles/standard-vs-raw-spread",

  leverage:
    "/en/articles/high-leverage-trading-risks",

  verifyLicense:
    "/en/articles/how-to-verify-forex-broker-license",

  compare:
    "/en/compare",

  compareAccounts:
    "/en/compare-accounts",

  lowestSpreads:
    "/en/lowest-spread-brokers",

  riskCalculator:
    "/en/tools/risk-calculator",

  lotSizeCalculator:
    "/en/tools/lot-size-calculator",
};

/* =========================================================
   INTERNATIONAL TIME ZONES

   Tokyo session: 09:00–18:00 JST
   UTC reference: 00:00–09:00
========================================================= */

const fixedTimeCountries = [
  {
    name: "Malaysia",
    flag: "my",
    offset: 8,
    timezone: "MYT",
  },
  {
    name: "Indonesia",
    flag: "id",
    offset: 7,
    timezone: "WIB – Jakarta",
  },
  {
    name: "Thailand",
    flag: "th",
    offset: 7,
    timezone: "ICT",
  },
  {
    name: "Vietnam",
    flag: "vn",
    offset: 7,
    timezone: "ICT",
  },
  {
    name: "Philippines",
    flag: "ph",
    offset: 8,
    timezone: "PHT",
  },
  {
    name: "Singapore",
    flag: "sg",
    offset: 8,
    timezone: "SGT",
  },
  {
    name: "South Africa",
    flag: "za",
    offset: 2,
    timezone: "SAST",
  },
  {
    name: "Kenya",
    flag: "ke",
    offset: 3,
    timezone: "EAT",
  },
  {
    name: "Nigeria",
    flag: "ng",
    offset: 1,
    timezone: "WAT",
  },
  {
    name: "Ghana",
    flag: "gh",
    offset: 0,
    timezone: "GMT",
  },
];

const seasonalCountries = [
  {
    name: "United Kingdom",
    flag: "gb",
    standardLabel: "GMT",
    summerLabel: "BST",
    standardOffset: 0,
    summerOffset: 1,
  },
  {
    name: "Australia (Sydney)",
    flag: "au",
    standardLabel: "AEST",
    summerLabel: "AEDT",
    standardOffset: 10,
    summerOffset: 11,
  },
  {
    name: "United States (New York)",
    flag: "us",
    standardLabel: "EST",
    summerLabel: "EDT",
    standardOffset: -5,
    summerOffset: -4,
  },
];

const indonesiaTimeZones = [
  {
    label: "WIB",
    region: "Jakarta / Java",
    offset: 7,
  },
  {
    label: "WITA",
    region: "Bali",
    offset: 8,
  },
  {
    label: "WIT",
    region: "Eastern Indonesia",
    offset: 9,
  },
];

function formatHour(hour: number) {
  const normalized = ((hour % 24) + 24) % 24;

  return `${String(normalized).padStart(2, "0")}:00`;
}

function formatSession(offset: number) {
  return `${formatHour(offset)} – ${formatHour(9 + offset)}`;
}

/* =========================================================
   CURRENCY PAIRS
========================================================= */

const currencyPairs = [
  {
    pair: "USD/JPY",
    first: "us",
    second: "jp",
    name: "US Dollar / Japanese Yen",
    description:
      "Sensitive to US yields, Bank of Japan policy and changes in dollar demand.",
  },
  {
    pair: "EUR/JPY",
    first: "eu",
    second: "jp",
    name: "Euro / Japanese Yen",
    description:
      "Responds to Japanese developments and the transition into European trading.",
  },
  {
    pair: "AUD/JPY",
    first: "au",
    second: "jp",
    name: "Australian Dollar / Yen",
    description:
      "Influenced by Australian and Asian economic releases and risk sentiment.",
  },
  {
    pair: "GBP/JPY",
    first: "gb",
    second: "jp",
    name: "British Pound / Yen",
    description:
      "Sensitive to Japanese and UK monetary policy and the London market opening.",
  },
  {
    pair: "AUD/USD",
    first: "au",
    second: "us",
    name: "Australian Dollar / US Dollar",
    description:
      "Responds to Australian and Chinese data during the Sydney-Tokyo overlap.",
  },
  {
    pair: "NZD/USD",
    first: "nz",
    second: "us",
    name: "New Zealand Dollar / US Dollar",
    description:
      "Influenced by New Zealand economic releases and international risk conditions.",
  },
];

/* =========================================================
   REUSABLE UI COMPONENTS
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
      className="font-bold !text-[#176ac8] transition hover:underline"
    >
      {children}
    </Link>
  );
}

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
      className="font-bold !text-[#176ac8] hover:underline"
    >
      {children}
      <span aria-hidden="true" className="ml-1 text-[10px]">
        ↗
      </span>
    </a>
  );
}

function Flag({
  code,
  country,
}: {
  code: string;
  country: string;
}) {
  return (
    <img
      src={`https://flagcdn.com/${code}.svg`}
      alt={`${country} flag`}
      loading="lazy"
      className="!m-0 !h-[23px] !w-[34px] shrink-0 rounded-[3px] object-cover shadow-sm sm:!h-[27px] sm:!w-[40px]"
    />
  );
}

function Panel({
  title,
  children,
  caption,
}: {
  title: string;
  children: ReactNode;
  caption?: ReactNode;
}) {
  return (
    <div className="!my-6 min-w-0 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white sm:!my-8">

      <div className="bg-[#102747] px-3 py-3 sm:px-5 sm:py-4">

        <h3 className="!m-0 text-[14px] font-black leading-6 !text-white sm:text-[18px]">
          {title}
        </h3>

      </div>

      <div className="min-w-0 bg-[#f8fafc] p-2.5 sm:p-5">
        {children}
      </div>

      {caption && (

        <div className="border-t border-[#dce6ef] bg-white px-3 py-2.5 text-[10px] leading-6 text-slate-500 sm:px-5 sm:text-[12px]">
          {caption}
        </div>

      )}

    </div>
  );
}

/* =========================================================
   TOKYO SESSION SUMMARY
========================================================= */

function TokyoSessionSummary() {

  const summary = [
    {
      label: "Tokyo Local Time",
      value: "09:00 – 18:00",
      flag: "jp",
      country: "Japan",
    },
    {
      label: "Universal Time (UTC)",
      value: "00:00 – 09:00",
    },
    {
      label: "Malaysia / Singapore",
      value: "08:00 – 17:00",
      flag: "my",
      country: "Malaysia",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-[#102747]">

      <div className="flex items-center justify-between gap-3 px-4 py-4 sm:px-6">

        <div>

          <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[23px]">
            Tokyo Forex Trading Session
          </h3>

          <div className="mt-1 text-[10px] text-slate-300 sm:text-[12px]">
            Asian Forex Market Hours
          </div>

        </div>

        <Flag code="jp" country="Japan" />

      </div>

      <div className="grid grid-cols-2 gap-2 px-3 pb-3 sm:grid-cols-3 sm:gap-3 sm:px-5 sm:pb-5">

        {summary.map((item, index) => (

          <div
            key={item.label}
            className={`rounded-xl bg-white p-3 text-center sm:p-5 ${
              index === 2 ? "col-span-2 sm:col-span-1" : ""
            }`}
          >

            <div className="flex items-center justify-center gap-2">

              {item.flag && item.country && (
                <Flag code={item.flag} country={item.country} />
              )}

              <span className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
                {item.label}
              </span>

            </div>

            <div className="mt-3 whitespace-nowrap text-[20px] font-black tabular-nums text-[#176ac8] sm:text-[24px] lg:text-[30px]">
              {item.value}
            </div>

          </div>

        ))}

      </div>

      <div className="grid grid-cols-2 gap-2 border-t border-white/10 px-4 py-3 text-center sm:px-6">

        <div>

          <div className="text-[10px] text-slate-300 sm:text-[12px]">
            Reference Session Duration
          </div>

          <div className="mt-1 text-[18px] font-black text-white sm:text-[24px]">
            9 Hours
          </div>

        </div>

        <div className="border-l border-white/10">

          <div className="text-[10px] text-slate-300 sm:text-[12px]">
            Key Associated Currency
          </div>

          <div className="mt-1 text-[18px] font-black text-white sm:text-[24px]">
            JPY
          </div>

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   GLOBAL SESSION TIMELINE

   Illustrative standard-time reference in UTC.
========================================================= */

const globalSessions = [
  {
    name: "Sydney",
    flag: "au",
    segments: [
      { start: 22, end: 24 },
      { start: 0, end: 7 },
    ],
    color: "#64748b",
  },
  {
    name: "Tokyo",
    flag: "jp",
    segments: [
      { start: 0, end: 9 },
    ],
    color: "#09836f",
  },
  {
    name: "London",
    flag: "gb",
    segments: [
      { start: 8, end: 17 },
    ],
    color: "#176ac8",
  },
  {
    name: "New York",
    flag: "us",
    segments: [
      { start: 13, end: 22 },
    ],
    color: "#b58a3d",
  },
];

function SessionTimeline() {
  return (
    <Panel
      title="Tokyo Within the Global Forex Trading Sessions"
      caption="Illustrative UTC schedule using standard-time offsets for Sydney, London and New York. These standard-time conditions do not necessarily occur simultaneously."
    >

      <div dir="ltr" className="rounded-xl border border-slate-200 bg-white p-2.5 sm:p-4">

        <div className="mb-3 grid grid-cols-[85px_minmax(0,1fr)] gap-2 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-4">

          <div />

          <div className="flex justify-between text-[9px] font-bold text-slate-500 sm:text-[11px]">

            {["00", "06", "12", "18", "24"].map((hour) => (
              <span key={hour}>{hour}</span>
            ))}

          </div>

        </div>

        <div className="space-y-3">

          {globalSessions.map((session) => (

            <div
              key={session.name}
              className="grid grid-cols-[85px_minmax(0,1fr)] items-center gap-2 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-4"
            >

              <div className="flex items-center gap-1.5 sm:gap-2">

                <Flag code={session.flag} country={session.name} />

                <span className="text-[10px] font-black leading-4 text-[#102747] sm:text-[13px]">
                  {session.name}
                </span>

              </div>

              <div className="relative h-8 overflow-hidden rounded-md bg-[#edf2f7] sm:h-10">

                {[6, 12, 18].map((hour) => (

                  <div
                    key={hour}
                    className="absolute inset-y-0 border-l border-white"
                    style={{
                      left: `${(hour / 24) * 100}%`,
                    }}
                  />

                ))}

                {session.segments.map((segment) => (

                  <div
                    key={`${segment.start}-${segment.end}`}
                    className="absolute inset-y-0 rounded-md"
                    style={{
                      left: `${(segment.start / 24) * 100}%`,
                      width: `${((segment.end - segment.start) / 24) * 100}%`,
                      backgroundColor: session.color,
                    }}
                  />

                ))}

              </div>

            </div>

          ))}

        </div>

      </div>

      <div className="mt-3 flex items-center justify-center gap-2 text-[11px] font-bold text-[#09836f] sm:text-[13px]">

        <span className="h-3 w-3 rounded-sm bg-[#09836f]" />

        Tokyo Session: 00:00 – 09:00 UTC

      </div>

    </Panel>
  );
}

/* =========================================================
   INTERNATIONAL SESSION HOURS
========================================================= */

function CountrySessionHours() {
  return (
    <>

      <Panel
        title="Tokyo Session Opening and Closing Times by Country"
        caption="Local times shown in 24-hour format. Indonesia uses Jakarta time in this grid. Holiday closures and broker-specific trading interruptions are excluded."
      >

        <div className="grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-5">

          {fixedTimeCountries.map((country) => (

            <div
              key={country.flag}
              className="min-w-0 rounded-[10px] border border-[#dce6ef] bg-white p-2.5 sm:p-3.5"
            >

              <div className="flex items-center gap-2">

                <Flag code={country.flag} country={country.name} />

                <span className="min-w-0 text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                  {country.name}
                </span>

              </div>

              <div className="mt-2.5 whitespace-nowrap text-center text-[17px] font-black tabular-nums text-[#176ac8] sm:text-[21px]">
                {formatSession(country.offset)}
              </div>

              <div className="mt-1 text-center text-[9px] text-slate-500 sm:text-[10px]">
                {country.timezone}
              </div>

            </div>

          ))}

        </div>

      </Panel>

      <Panel
        title="Tokyo Session During Standard Time and Daylight Saving"
        caption="Australia refers to Sydney, and the US example refers to Eastern Time in New York. Negative UTC offsets mean the session begins on the preceding local calendar day."
      >

        <div className="grid grid-cols-1 gap-2 md:grid-cols-3 sm:gap-3">

          {seasonalCountries.map((country) => (

            <div
              key={country.flag}
              className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
            >

              <div className="flex items-center gap-2 border-b border-slate-100 bg-[#edf3fa] p-2.5 sm:p-3">

                <Flag code={country.flag} country={country.name} />

                <span className="text-[12px] font-black text-[#102747] sm:text-[14px]">
                  {country.name}
                </span>

              </div>

              <div className="grid grid-cols-2 gap-2 p-2.5 sm:p-3">

                <div className="rounded-lg bg-[#f4f7fb] p-2 text-center">

                  <div className="text-[10px] text-slate-500 sm:text-[11px]">
                    {country.standardLabel}
                  </div>

                  <div className="mt-2 whitespace-nowrap text-[15px] font-black text-[#102747] lg:text-[18px]">
                    {formatSession(country.standardOffset)}
                  </div>

                </div>

                <div className="rounded-lg bg-[#eaf7f2] p-2 text-center">

                  <div className="text-[10px] text-emerald-700 sm:text-[11px]">
                    {country.summerLabel}
                  </div>

                  <div className="mt-2 whitespace-nowrap text-[15px] font-black text-[#09836f] lg:text-[18px]">
                    {formatSession(country.summerOffset)}
                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

      </Panel>

      <Panel
        title="Tokyo Forex Session Across Indonesia's Time Zones"
        caption="Indonesia uses three different time zones. The Tokyo session remains unchanged in UTC, but local opening and closing times depend on the region."
      >

        <div className="grid grid-cols-3 gap-2 sm:gap-3">

          {indonesiaTimeZones.map((zone) => (

            <div
              key={zone.label}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-2 text-center sm:p-4"
            >

              <div className="flex items-center justify-center gap-1.5">

                <Flag code="id" country="Indonesia" />

                <span className="text-[11px] font-black text-[#102747] sm:text-[14px]">
                  {zone.label}
                </span>

              </div>

              <div className="mt-2 text-[13px] font-black tabular-nums text-[#176ac8] sm:text-[21px]">
                {formatSession(zone.offset)}
              </div>

              <div className="mt-1 text-[9px] leading-4 text-slate-500 sm:text-[12px]">
                {zone.region}
              </div>

            </div>

          ))}

        </div>

      </Panel>

    </>
  );
}

/* =========================================================
   MARKET HOURS CTA
========================================================= */

function MarketHoursCTA() {
  return (
    <aside className="!my-6 flex flex-col gap-3 rounded-[15px] border border-[#dce6ef] bg-[#edf4fc] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">

      <div className="min-w-0">

        <h3 className="!m-0 text-[15px] font-black text-[#102747] sm:text-[19px]">
          Is the Tokyo Forex Session Open Now?
        </h3>

        <p className="!mb-0 !mt-1.5 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
          Track active sessions, opening times and closing times in your local time zone.
        </p>

      </div>

      <Link
        href={LINKS.marketHours}
        className="flex min-h-[43px] shrink-0 items-center justify-center rounded-lg bg-[#176ac8] px-5 py-2 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
      >
        Live Market Hours
      </Link>

    </aside>
  );
}

/* =========================================================
   SESSION OVERLAPS
========================================================= */

function SessionOverlaps() {

  const overlaps = [
    {
      name: "Sydney–Tokyo",
      flags: ["au", "jp"],
      duration: "6–7 Hours",
      color: "#09836f",
      rows: [
        {
          label: "Australian Daylight Saving",
          utc: "00:00 – 06:00",
          local: "08:00 – 14:00",
        },
        {
          label: "Australian Standard Time",
          utc: "00:00 – 07:00",
          local: "08:00 – 15:00",
        },
      ],
    },
    {
      name: "Tokyo–London",
      flags: ["jp", "gb"],
      duration: "1–2 Hours",
      color: "#176ac8",
      rows: [
        {
          label: "British Summer Time",
          utc: "07:00 – 09:00",
          local: "15:00 – 17:00",
        },
        {
          label: "British Standard Time (GMT)",
          utc: "08:00 – 09:00",
          local: "16:00 – 17:00",
        },
      ],
    },
  ];

  return (
    <Panel
      title="Tokyo Forex Session Overlap Times"
      caption="Overlap durations follow the reference trading sessions and the applicable daylight saving schedules in Sydney and London. Local examples use Malaysia and Singapore time (UTC+8)."
    >

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">

        {overlaps.map((overlap) => (

          <div
            key={overlap.name}
            className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
          >

            <div className="flex items-center justify-between gap-2 border-b border-[#dce6ef] bg-[#edf3fa] p-3 sm:p-4">

              <div className="flex items-center gap-1.5 sm:gap-2">

                {overlap.flags.map((flag) => (

                  <Flag
                    key={flag}
                    code={flag}
                    country={flag}
                  />

                ))}

                <span className="text-[12px] font-black text-[#102747] sm:text-[15px]">
                  {overlap.name}
                </span>

              </div>

              <span
                className="shrink-0 rounded-lg px-2 py-1.5 text-[11px] font-black sm:text-[13px]"
                style={{
                  color: overlap.color,
                  backgroundColor: `${overlap.color}12`,
                }}
              >
                {overlap.duration}
              </span>

            </div>

            <div className="space-y-2 p-2.5 sm:p-3">

              {overlap.rows.map((row) => (

                <div
                  key={row.label}
                  className="rounded-lg bg-[#f8fafc] p-2.5 sm:p-3"
                >

                  <div className="mb-2 text-[11px] font-bold text-slate-600 sm:text-[12px]">
                    {row.label}
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-center">

                    <div className="border-r border-slate-200">

                      <div className="text-[10px] text-slate-500">
                        UTC
                      </div>

                      <div className="mt-1.5 whitespace-nowrap text-[15px] font-black text-[#102747] sm:text-[18px]">
                        {row.utc}
                      </div>

                    </div>

                    <div>

                      <div className="text-[10px] text-slate-500">
                        MYT / SGT
                      </div>

                      <div className="mt-1.5 whitespace-nowrap text-[15px] font-black text-[#176ac8] sm:text-[18px]">
                        {row.local}
                      </div>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          </div>

        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   CURRENCY PAIR CARDS
========================================================= */

function CurrencyPairsGrid() {
  return (
    <div className="!my-6 grid grid-cols-2 gap-2 md:grid-cols-3 sm:gap-3">

      {currencyPairs.map((item) => (

        <div
          key={item.pair}
          className="flex min-w-0 flex-col rounded-[12px] border border-[#dce6ef] bg-white p-2.5 sm:p-4"
        >

          <div className="flex flex-wrap items-center justify-between gap-2">

            <div className="flex items-center gap-1">

              <Flag code={item.first} country={item.first} />

              <Flag code={item.second} country={item.second} />

            </div>

            <span className="text-[13px] font-black text-[#176ac8] sm:text-[17px]">
              {item.pair}
            </span>

          </div>

          <div className="mt-2 text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
            {item.name}
          </div>

          <p className="!mb-0 !mt-1.5 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-7">
            {item.description}
          </p>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   ASIAN SESSION ACTIVITY PHASES
========================================================= */

const activityPhases = [
  {
    title: "Session Opening",
    time: "00:00 – 02:00",
    local: "08:00 – 10:00",
    description:
      "Japanese market activity begins as participants respond to overnight developments and previous US trading.",
    color: "#176ac8",
    background: "#edf4fc",
  },
  {
    title: "Mid-Session",
    time: "02:00 – 07:00",
    local: "10:00 – 15:00",
    description:
      "Japanese, Chinese and Australian economic developments can influence regional currency trading.",
    color: "#09836f",
    background: "#eaf9f3",
  },
  {
    title: "Session Close",
    time: "07:00 – 09:00",
    local: "15:00 – 17:00",
    description:
      "Market activity begins shifting towards Europe as the London trading session opens.",
    color: "#b58a3d",
    background: "#fcf8ed",
  },
];

function SessionActivity() {
  return (
    <Panel
      title="Market Activity During the Tokyo Forex Session"
      caption="Illustrative session phases rather than fixed statistical measurements of liquidity or volatility. Local examples use UTC+8."
    >

      <div className="grid grid-cols-1 gap-2 md:grid-cols-3 sm:gap-3">

        {activityPhases.map((phase) => (

          <div
            key={phase.title}
            className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
          >

            <div
              className="flex items-center justify-between gap-2 p-3 md:block md:text-center sm:p-4"
              style={{
                backgroundColor: phase.background,
              }}
            >

              <span
                className="text-[12px] font-black sm:text-[15px]"
                style={{ color: phase.color }}
              >
                {phase.title}
              </span>

              <div
                style={{ color: phase.color }}
                className="whitespace-nowrap text-[17px] font-black md:mt-2 sm:text-[22px]"
              >
                {phase.time}
              </div>

            </div>

            <div className="p-3">

              <div className="flex items-center justify-between gap-2 text-[10px] text-slate-500 md:justify-center sm:text-[11px]">

                <span>MYT / SGT</span>

                <span className="font-black text-[#102747]">
                  {phase.local}
                </span>

              </div>

              <p className="!mb-0 !mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                {phase.description}
              </p>

            </div>

          </div>

        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   ASIAN ECONOMIC EVENTS
========================================================= */

const economicEvents = [
  {
    title: "Bank of Japan Decisions",
    flag: "jp",
    country: "Japan",
    currencies: "JPY",
    description:
      "Interest rates, forward guidance and inflation expectations.",
  },
  {
    title: "Japanese Inflation and Growth",
    flag: "jp",
    country: "Japan",
    currencies: "JPY",
    description:
      "Consumer prices, GDP, wages and regional economic activity.",
  },
  {
    title: "Chinese Economic Data",
    flag: "cn",
    country: "China",
    currencies: "AUD / NZD / JPY",
    description:
      "Manufacturing activity, trade, economic growth and risk sentiment.",
  },
  {
    title: "Australian Economic Releases",
    flag: "au",
    country: "Australia",
    currencies: "AUD",
    description:
      "Interest rate decisions, inflation, employment and retail sales.",
  },
  {
    title: "New Zealand Economic Releases",
    flag: "nz",
    country: "New Zealand",
    currencies: "NZD",
    description:
      "Monetary policy, domestic growth and regional economic conditions.",
  },
];

function EconomicEventsGrid() {
  return (
    <Panel title="Key Economic Events During the Asian Session">

      <div className="space-y-2">

        {economicEvents.map((event) => (

          <div
            key={event.title}
            className="flex items-center gap-2 rounded-lg border border-[#dce6ef] bg-white p-2.5 sm:gap-3 sm:p-4"
          >

            <Flag code={event.flag} country={event.country} />

            <div className="min-w-0 flex-1">

              <div className="text-[11px] font-black text-[#102747] sm:text-[14px]">
                {event.title}
              </div>

              <div className="mt-1 hidden text-[11px] leading-6 text-slate-600 sm:block">
                {event.description}
              </div>

            </div>

            <span className="shrink-0 rounded-md bg-[#edf4fc] px-2 py-1.5 text-[9px] font-black text-[#176ac8] sm:text-[12px]">
              {event.currencies}
            </span>

          </div>

        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   BROKER DATA — SUPABASE
========================================================= */

const BROKER_SLUGS = [
  "exness",
  "xs",
  "icmarkets",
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
  exness:
    "Review forex account types, trading spreads and Japanese yen currency pair specifications.",

  xs:
    "Explore forex accounts, currency instruments and execution conditions.",

  icmarkets:
    "Compare raw spread accounts, forex commissions and execution-related trading costs.",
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
      console.error("Tokyo session brokers:", error.message);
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
    console.error("Tokyo article broker request failed:", error);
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
   BROKER COMMERCIAL PLACEMENT
========================================================= */

function BrokerShowcase({
  brokers,
}: {
  brokers: ArticleBroker[];
}) {

  if (!brokers.length) return null;

  return (
    <aside className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="bg-gradient-to-r from-[#102747] to-[#284666] p-4 sm:p-6">

        <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[24px]">
          Forex Brokers for Asian Session Trading
        </h3>

        <p className="!mb-0 !mt-2 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">
          Compare forex accounts, spreads, commissions and currency pair execution conditions.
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
                      alt={`${name} broker logo`}
                      loading="lazy"
                      className="!m-0 !block !h-[70px] !w-[155px] !max-w-full !rounded-none object-contain sm:!h-full sm:!w-full"
                      style={{
                        transform: "scale(1.55)",
                      }}
                    />

                  ) : (

                    <span className="text-[21px] font-black text-[#102747]">
                      {name}
                    </span>

                  )}

                </Link>

                <div className="flex h-[52px] w-[80px] shrink-0 items-center justify-center gap-1 rounded-lg border border-blue-100 bg-[#edf4fc] sm:h-[58px] sm:w-full">

                  <span className="text-[17px] text-amber-500">
                    ★
                  </span>

                  <span className="text-[19px] font-black text-[#176ac8] sm:text-[24px]">

                    {broker.rating !== null
                      ? Number(broker.rating).toFixed(2)
                      : "—"}

                  </span>

                  <span className="text-[10px] text-slate-500">
                    / 5
                  </span>

                </div>

              </div>

              <div className="mt-3 hidden text-center text-[16px] font-black text-[#102747] sm:block">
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
                    !accountUrl ? "col-span-2 sm:col-span-1" : ""
                  }`}
                >
                  Read Review
                </Link>

              </div>

            </div>

          );
        })}

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] p-3 text-[10px] leading-6 text-slate-500 sm:px-5 sm:text-[11px]">
        Featured brokers are selected from our review directory and do not
        constitute a dedicated ranking for Asian session trading.
        Broker Alarab may receive compensation through referral links.
        Financial products, regulatory authorization and account eligibility
        vary by country and contracting entity. Leveraged CFD trading
        involves significant financial risk.
      </div>

    </aside>
  );
}

function TradingComparisonCTA() {
  return (
    <aside className="!my-6 rounded-[15px] border border-[#dce6ef] bg-[#edf4fc] p-4 sm:p-5">

      <h3 className="!m-0 text-[15px] font-black text-[#102747] sm:text-[20px]">
        Compare Forex Trading Accounts and Spreads
      </h3>

      <p className="!my-2 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
        Trading costs vary by currency pair, account type, market conditions and trading session.
      </p>

      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">

        <Link
          href={LINKS.compareAccounts}
          className="flex min-h-[42px] items-center justify-center rounded-lg bg-[#176ac8] px-3 py-2 text-center text-[12px] font-black !text-white !no-underline"
        >
          Compare Trading Accounts
        </Link>

        <Link
          href={LINKS.lowestSpreads}
          className="flex min-h-[42px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-3 py-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline"
        >
          Lowest Spread Forex Brokers
        </Link>

      </div>

    </aside>
  );
}

/* =========================================================
   TOKYO FOREX VS TOKYO STOCK EXCHANGE
========================================================= */

function StockExchangeComparison() {
  return (
    <Panel
      title="Tokyo Forex Session vs Tokyo Stock Exchange"
      caption="All times shown in Japan Standard Time (JST)."
    >

      <div className="grid grid-cols-2 gap-2 sm:gap-3">

        <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

          <div className="bg-[#edf4fc] p-3 text-center sm:p-4">

            <div className="text-[12px] font-black text-[#102747] sm:text-[16px]">
              Tokyo Forex Session
            </div>

            <div className="mt-1 text-[10px] text-slate-500 sm:text-[12px]">
              Foreign Exchange
            </div>

          </div>

          <div className="p-3 text-center sm:p-4">

            <div className="whitespace-nowrap text-[19px] font-black text-[#176ac8] sm:text-[27px]">
              09:00 – 18:00
            </div>

            <div className="mt-2 text-[11px] text-slate-600 sm:text-[12px]">
              Reference session hours
            </div>

            <div className="mt-3 rounded-lg bg-[#f1f5f9] p-2 text-[10px] font-bold leading-5 text-slate-600 sm:text-[12px]">
              Global decentralized market
            </div>

          </div>

        </div>

        <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

          <div className="bg-[#eaf9f3] p-3 text-center sm:p-4">

            <div className="text-[12px] font-black text-[#102747] sm:text-[16px]">
              Tokyo Stock Exchange
            </div>

            <div className="mt-1 text-[10px] text-slate-500 sm:text-[12px]">
              Japanese Equities
            </div>

          </div>

          <div className="p-3 text-center sm:p-4">

            <div className="whitespace-nowrap text-[18px] font-black text-[#09836f] sm:text-[23px]">
              09:00 – 11:30
            </div>

            <div className="mt-2 whitespace-nowrap text-[18px] font-black text-[#09836f] sm:text-[23px]">
              12:30 – 15:30
            </div>

            <div className="mt-3 rounded-lg bg-[#f1f5f9] p-2 text-[10px] font-bold leading-5 text-slate-600 sm:text-[12px]">
              One-hour midday break
            </div>

          </div>

        </div>

      </div>

      <div className="mt-3 text-center text-[11px] sm:text-[12px]">

        <SourceLink href={sources[1].url}>
          Official Tokyo Stock Exchange Trading Hours
        </SourceLink>

      </div>

    </Panel>
  );
}

/* =========================================================
   RELATED FOREX SESSIONS
========================================================= */

function RelatedSessions() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">

      <Link
        href={LINKS.londonSession}
        className="flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-white p-3 !no-underline transition hover:border-blue-300 sm:p-4"
      >

        <Flag code="gb" country="United Kingdom" />

        <div className="min-w-0 flex-1">

          <div className="text-[13px] font-black !text-[#102747] sm:text-[15px]">
            London Forex Session
          </div>

          <div className="mt-1 text-[10px] !text-slate-500 sm:text-[12px]">
            European trading hours and currency pairs
          </div>

        </div>

        <span className="font-black !text-[#176ac8]">
          →
        </span>

      </Link>

      <Link
        href={LINKS.newYorkSession}
        className="flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-white p-3 !no-underline transition hover:border-blue-300 sm:p-4"
      >

        <Flag code="us" country="United States" />

        <div className="min-w-0 flex-1">

          <div className="text-[13px] font-black !text-[#102747] sm:text-[15px]">
            New York Forex Session
          </div>

          <div className="mt-1 text-[10px] !text-slate-500 sm:text-[12px]">
            US trading hours and market activity
          </div>

        </div>

        <span className="font-black !text-[#176ac8]">
          →
        </span>

      </Link>

    </div>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question: "What time does the Tokyo forex session open?",

    answer:
      "The conventional Tokyo forex session opens at 9:00 AM and closes at 6:00 PM Japan Standard Time, equivalent to 00:00–09:00 UTC.",
  },
  {
    question: "What is the Tokyo forex session time in GMT?",

    answer:
      "The Tokyo session conventionally runs from 00:00 to 09:00 GMT or UTC throughout the year. Japan does not currently observe daylight saving time.",
  },
  {
    question: "What time is the Tokyo session in EST?",

    answer:
      "During US Eastern Standard Time, the Tokyo session runs from 7:00 PM on the preceding local calendar day until 4:00 AM. During Eastern Daylight Time, it runs from 8:00 PM until 5:00 AM.",
  },
  {
    question: "What time does the Tokyo session open in Malaysia and Singapore?",

    answer:
      "The Tokyo forex session opens at 8:00 AM and closes at 5:00 PM in Malaysia and Singapore, both of which use UTC+8 throughout the year.",
  },
  {
    question: "What is the Tokyo forex session time in Indonesia?",

    answer:
      "The session runs from 7:00 AM to 4:00 PM in Western Indonesian Time (WIB), 8:00 AM to 5:00 PM in Central Indonesian Time (WITA), and 9:00 AM to 6:00 PM in Eastern Indonesian Time (WIT).",
  },
  {
    question: "What time does the Tokyo session open in the Philippines?",

    answer:
      "The conventional Tokyo forex session runs from 8:00 AM to 5:00 PM Philippine Time, corresponding to 00:00–09:00 UTC.",
  },
  {
    question: "What are the best currency pairs for the Tokyo session?",

    answer:
      "USD/JPY, EUR/JPY, AUD/JPY and GBP/JPY are closely associated with Japanese yen activity, while AUD/USD and NZD/USD can respond to Australian, New Zealand and Asian economic developments. No currency pair guarantees better trading results.",
  },
  {
    question: "How long do the Tokyo and London forex sessions overlap?",

    answer:
      "Under the reference session convention, the Tokyo-London overlap lasts approximately one hour during GMT and two hours during British Summer Time.",
  },
  {
    question: "Can you trade gold during the Asian forex session?",

    answer:
      "Gold trading may be available during the Asian session depending on the instrument and broker's trading schedule. Liquidity, spreads and volatility may differ from London and New York trading hours.",
  },
  {
    question: "Does Japan observe daylight saving time?",

    answer:
      "No. Japan currently uses Japan Standard Time (UTC+9) throughout the year. Tokyo session times in countries that observe daylight saving may nevertheless change seasonally.",
  },
];

/* =========================================================
   OFFICIAL RESEARCH SOURCES
========================================================= */

function ResearchSources() {
  return (
    <div className="!my-5 overflow-hidden rounded-[13px] border border-[#dce6ef] bg-white">

      {sources.map((source, index) => (

        <div
          key={source.url}
          className="flex items-center gap-3 border-b border-[#dce6ef] p-3 last:border-b-0 sm:p-4"
        >

          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#edf3fa] text-[11px] font-black text-[#176ac8]">
            {index + 1}
          </span>

          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="min-w-0 break-words text-left text-[11px] font-bold leading-6 !text-[#176ac8] hover:underline sm:text-[13px]"
          >
            {source.title} ↗
          </a>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function TokyoForexSessionPage() {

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

      articleType="Forex Trading Session Guide"

      breadcrumbTitle={ARTICLE.shortTitle}

      author={ARTICLE.author}

      published={ARTICLE.published}

      modified={ARTICLE.modified}

      heroImage={HERO_IMAGE}

      heroImageAlt={
        ARTICLE_SEO.imageAlt || ARTICLE.title
      }

      heroImageCaption="Tokyo forex session trading hours, Japanese yen currency pairs and global Asian market activity."

      contents={contents}

      structuredData={
        <ArticleStructuredData config={ARTICLE_SEO} />
      }

      introduction={

        <>

          <Paragraph>

            The

            {" "}

            <Strong>Tokyo forex session</Strong>

            {" "}

            is one of the four principal trading sessions
            in the global foreign exchange market.

            It conventionally opens at 9:00 AM and closes
            at 6:00 PM Japan Standard Time, corresponding
            to 00:00–09:00 UTC.

          </Paragraph>

          <Paragraph>

            Often referred to as the Asian trading session,
            this period is particularly relevant to Japanese
            yen currency pairs and market developments
            originating in Japan, China, Australia
            and New Zealand.

          </Paragraph>

          <Paragraph>

            This guide explains Tokyo session opening and
            closing times across international time zones,
            commonly monitored currency pairs, the Sydney
            and London session overlaps, regional economic news
            and trading conditions during Asian market hours.

          </Paragraph>

        </>

      }

    >

      {/* ===================================================
          01. WHAT IS THE TOKYO FOREX SESSION?
      ==================================================== */}

      <ArticleSection
        id="what-is-tokyo-session"
        eyebrow="Global Forex Trading Sessions"
        title="What Is the Tokyo Forex Session?"
      >

        <Paragraph>

          The Tokyo forex session represents a conventional
          period of heightened banking, institutional
          and currency market activity across Japan
          and the broader Asian financial region.

          It follows the beginning of Sydney trading
          and precedes the transition towards European
          and North American market activity.

        </Paragraph>

        <TokyoSessionSummary />

        <Paragraph>

          Although named after the Japanese capital,
          the Asian session is not limited to Tokyo.

          Activity in Singapore, Hong Kong, China and
          other regional financial centers can also
          influence forex market conditions during
          this period.

        </Paragraph>

        <SessionTimeline />

        <Note title="Does the Forex Market Open With the Tokyo Session?">

          No. The foreign exchange market is a global,
          decentralized market that operates approximately
          24 hours a day, five days a week.

          The opening of the Tokyo session represents
          a transition into the Japanese and Asian
          trading period rather than a new opening
          of the entire forex market.

        </Note>

        <Paragraph>

          For weekly market opening times and information
          about the four major trading sessions, visit our

          {" "}

          <InternalLink href={LINKS.marketHours}>
            global forex market hours tool
          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          02. TOKYO SESSION HOURS
      ==================================================== */}

      <ArticleSection
        id="tokyo-session-hours"
        eyebrow="Asian Forex Market Hours"
        title="Tokyo Forex Session Trading Hours by Time Zone"
      >

        <Paragraph>

          The Tokyo session conventionally runs from
          09:00 to 18:00 Japan Standard Time (JST).

          Japan uses UTC+9 throughout the year and does
          not currently observe daylight saving time.

          For international forex market participants,
          local opening and closing times depend on their
          country's time zone and seasonal clock adjustments.

        </Paragraph>

        <CountrySessionHours />

        <SubHeading>
          Does the Tokyo Session Change During Daylight Saving Time?
        </SubHeading>

        <Paragraph>

          Tokyo's reference session remains fixed at
          00:00–09:00 UTC throughout the year.

          Its local opening time changes for participants
          in countries that adjust their clocks,
          including the United Kingdom and parts
          of Australia and the United States.

          Countries such as Malaysia, Singapore,
          Thailand and the Philippines currently use
          fixed year-round UTC offsets.

        </Paragraph>

        <MarketHoursCTA />

      </ArticleSection>

      {/* ===================================================
          03. SESSION OVERLAPS
      ==================================================== */}

      <ArticleSection
        id="session-overlaps"
        eyebrow="Forex Session Overlaps"
        title="Sydney–Tokyo and Tokyo–London Session Overlaps"
      >

        <Paragraph>

          A substantial part of the Tokyo forex session
          coincides with Sydney trading hours.

          A shorter overlap occurs when the London
          session begins near the end of the Japanese
          trading period.

          These overlaps can affect the distribution
          of liquidity, trading activity and currency
          market volatility.

        </Paragraph>

        <SessionOverlaps />

        <SubHeading>
          Sydney and Tokyo Forex Session Overlap
        </SubHeading>

        <Paragraph>

          The conventional Sydney-Tokyo overlap lasts
          approximately six to seven hours, depending
          on Australia's daylight saving schedule.

          Australian dollar, New Zealand dollar and
          Japanese yen currency pairs are particularly
          relevant to economic developments occurring
          during this period.

        </Paragraph>

        <SubHeading>
          Tokyo and London Forex Session Overlap
        </SubHeading>

        <Paragraph>

          The Tokyo-London overlap lasts approximately
          one hour during British standard time
          and two hours during British Summer Time.

          The transition towards European trading
          can influence market activity in currency
          pairs such as EUR/JPY and GBP/JPY.

        </Paragraph>

        <Paragraph>

          Under the reference trading session convention,
          Tokyo and New York do not directly overlap.

          Nevertheless, major US economic developments
          can continue influencing currency prices
          during the subsequent Asian session.

        </Paragraph>

        <RelatedSessions />

      </ArticleSection>

      {/* ===================================================
          04. CURRENCY PAIRS
      ==================================================== */}

      <ArticleSection
        id="currency-pairs"
        eyebrow="Asian Currency Markets"
        title="Best-Known Currency Pairs During the Tokyo Forex Session"
      >

        <Paragraph>

          Different currency pairs respond to different
          economic developments during the Asian
          trading period.

          Japanese yen pairs are particularly associated
          with the Tokyo session, while Australian and
          New Zealand dollar pairs also respond to
          regional data and the Sydney-Tokyo overlap.

        </Paragraph>

        <CurrencyPairsGrid />

        <SubHeading>
          Why Is USD/JPY Closely Associated With the Tokyo Session?
        </SubHeading>

        <Paragraph>

          USD/JPY combines exposure to the world's
          primary reserve currency and the Japanese yen.

          The exchange rate is sensitive to changes
          in relative US and Japanese interest rates,
          government bond yields, monetary policy
          expectations and international risk sentiment.

          Developments during the previous New York
          forex session may continue influencing
          USD/JPY during Asian trading hours.

        </Paragraph>

        <Note title="Active Currency Pairs Do Not Guarantee Better Trading Results">

          No currency pair consistently guarantees lower
          risk, higher profitability or superior execution
          during the Tokyo session.

          Actual spreads, volatility and liquidity depend
          on current market conditions, economic news
          and the specific trading provider.

        </Note>

      </ArticleSection>

      {/* ===================================================
          05. LIQUIDITY AND VOLATILITY
      ==================================================== */}

      <ArticleSection
        id="liquidity-and-volatility"
        eyebrow="Asian Session Market Conditions"
        title="Tokyo Session Liquidity, Volatility and Trading Activity"
      >

        <Paragraph>

          Some major forex pairs may experience less
          extensive price movement during parts of
          the Asian session than during the London-New York
          trading overlap.

          However, this does not mean that the Tokyo
          session is always quiet.

          Bank of Japan decisions, regional economic
          data and sudden changes in global risk sentiment
          can generate substantial price movements,
          particularly in yen-related currency pairs.

        </Paragraph>

        <SessionActivity />

        <SubHeading>
          Are Forex Spreads Lower During the Tokyo Session?
        </SubHeading>

        <Paragraph>

          Not necessarily. Spreads may widen when liquidity
          is limited, during market disruptions,
          around significant economic announcements
          or near the beginning of the weekly trading cycle.

          Actual execution costs depend on the currency
          pair, broker, account type and prevailing
          market conditions.

        </Paragraph>

        <Paragraph>

          For a detailed explanation of trading cost
          structures, see our guide to

          {" "}

          <InternalLink href={LINKS.standardRaw}>
            Standard vs Raw Spread forex accounts
          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          06. BANK OF JAPAN AND ECONOMIC NEWS
      ==================================================== */}

      <ArticleSection
        id="japan-economic-news"
        eyebrow="Monetary Policy and Economic Releases"
        title="Bank of Japan Decisions and Asian Session Economic News"
      >

        <Paragraph>

          The Bank of Japan is an important institutional
          influence on Japanese yen exchange rates.

          Changes in Japanese monetary policy, inflation
          expectations and central bank communication
          may significantly affect yen-related forex pairs.

        </Paragraph>

        <EconomicEventsGrid />

        <Paragraph>

          Economic developments in Tokyo are not the only
          source of market activity during the Asian session.

          Chinese manufacturing and trade data,
          Australian employment and inflation figures,
          and New Zealand monetary policy developments
          can also influence regional currency markets.

          Bank of Japan policy announcements should not
          be assumed to occur at the same fixed time
          for every scheduled meeting.

        </Paragraph>

        <div className="!my-5 grid grid-cols-1 gap-2 sm:grid-cols-2">

          <Link
            href={LINKS.interestRates}
            className="flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#edf4fc] p-3 !no-underline sm:p-4"
          >

            <Flag code="jp" country="Japan" />

            <div className="min-w-0">

              <div className="text-[13px] font-black !text-[#102747]">
                Global Central Bank Rates
              </div>

              <div className="mt-1 text-[11px] !text-slate-600">
                Track Bank of Japan interest rates
              </div>

            </div>

            <span className="ml-auto font-black !text-[#176ac8]">
              →
            </span>

          </Link>

          <a
            href={sources[0].url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-white p-3 !no-underline sm:p-4"
          >

            <Flag code="jp" country="Japan" />

            <div className="min-w-0">

              <div className="text-[13px] font-black !text-[#102747]">
                Bank of Japan Meetings
              </div>

              <div className="mt-1 text-[11px] !text-slate-600">
                Official monetary policy calendar
              </div>

            </div>

            <span className="ml-auto font-black !text-[#176ac8]">
              ↗
            </span>

          </a>

        </div>

        <Paragraph>

          Our

          {" "}

          <InternalLink href={LINKS.dollarForecast}>
            US dollar forecast
          </InternalLink>

          {" "}

          provides additional context for dollar-related
          currency pairs such as USD/JPY and AUD/USD,
          including interest rate expectations and
          international economic developments.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          07. FOREX BROKERS AND TRADING COSTS
      ==================================================== */}

      <ArticleSection
        id="forex-brokers"
        eyebrow="Forex Brokers and Account Conditions"
        title="Forex Brokers and Trading Costs During the Asian Session"
      >

        <Paragraph>

          Forex brokers can offer different execution
          conditions and pricing structures during
          Asian market hours.

          Comparing advertised minimum spreads alone
          does not necessarily reveal the actual cost
          of executing a currency trade during
          the Tokyo session.

        </Paragraph>

        <BrokerShowcase brokers={brokers} />

        <SubHeading>
          What Should Traders Compare?
        </SubHeading>

        <ArticleList
          items={[
            "Actual spreads on Japanese yen and Asian currency pairs.",
            "Commissions associated with raw spread and other account types.",
            "Execution conditions during periods of reduced liquidity.",
            "Trading restrictions and conditions during major economic releases.",
            "Regulatory authorization, margin rules and available leverage.",
          ]}
        />

        <TradingComparisonCTA />

        <Paragraph>

          For market participants in Indonesia, Malaysia,
          Thailand, Vietnam, the Philippines and Singapore,
          account eligibility and available trading conditions
          can vary by provider and contracting entity.

          The same applies to traders in the United Kingdom,
          Australia, South Africa, Kenya, Nigeria and Ghana,
          where applicable regulatory requirements and
          available financial products may differ.

        </Paragraph>

        <Paragraph>

          Our guide to

          {" "}

          <InternalLink href={LINKS.verifyLicense}>
            forex broker licence verification
          </InternalLink>

          {" "}

          explains how regulatory information can be checked.

          It is also important to understand

          {" "}

          <InternalLink href={LINKS.leverage}>
            the risks of high leverage forex trading
          </InternalLink>

          {" "}

          because widening spreads and slippage can amplify
          the financial impact of leveraged positions.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          08. TOKYO STOCK EXCHANGE
      ==================================================== */}

      <ArticleSection
        id="tokyo-stock-exchange"
        eyebrow="Forex and Japanese Equity Markets"
        title="Tokyo Forex Session vs Tokyo Stock Exchange Hours"
      >

        <Paragraph>

          The Tokyo forex session and the Tokyo
          Stock Exchange are different market concepts.

          Although both begin at approximately 9:00 AM
          Japan Standard Time under their respective
          schedules, their trading structures and
          closing times differ.

        </Paragraph>

        <StockExchangeComparison />

        <Paragraph>

          The Tokyo Stock Exchange operates according
          to official equity trading hours, including
          separate morning and afternoon sessions
          with a midday break.

          By contrast, the Tokyo forex session describes
          a period within the global foreign exchange
          trading cycle.

          The forex market continues operating after
          the conventional Tokyo session ends.

        </Paragraph>

        <Paragraph>

          Trading hours for related futures, Japanese
          stock indices such as the Nikkei 225,
          and broker-provided CFD instruments
          may differ from official stock exchange
          cash market hours.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          09. FAQ AND CONCLUSION
      ==================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Tokyo Forex Session FAQs"
      >

        <div className="!my-6 rounded-[15px] border border-[#dce6ef] bg-[#fcfdff] p-3 sm:p-6">

          {FAQs.map((faq) => (

            <FAQItem
              key={faq.question}
              question={faq.question}
            >
              {faq.answer}
            </FAQItem>

          ))}

        </div>

        <SubHeading>
          Broker Alarab Summary
        </SubHeading>

        <Paragraph>

          The Tokyo forex session represents an important
          period for understanding Asian currency market
          activity and Japanese yen exchange rates.

          It conventionally runs from 00:00 to 09:00 UTC,
          overlapping with Sydney for much of the session
          and London near the end of the period.

          Understanding local opening times, regional
          economic releases and changing liquidity
          conditions can help explain differences in
          currency pair activity and trading costs.

        </Paragraph>

        <MarketHoursCTA />

        <SubHeading>
          Official Sources
        </SubHeading>

        <ResearchSources />

        <div className="!mt-5 rounded-[13px] border border-amber-200 bg-amber-50/60 p-3 sm:p-4">

          <div className="text-[13px] font-black text-[#102747]">
            Risk Disclaimer
          </div>

          <p className="!mb-0 !mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px] sm:leading-7">

            This content is provided for educational
            and informational purposes.

            Forex session hours are conventional reference
            periods and may differ from actual market
            access or broker-specific trading schedules.

            This information does not constitute a
            recommendation to open trading positions.

            Leveraged forex and CFD trading involves
            significant financial risk, and product
            availability varies by jurisdiction.

          </p>

        </div>

      </ArticleSection>

    </ArticleLayout>

  );
}