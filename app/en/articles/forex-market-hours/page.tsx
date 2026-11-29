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
   ENGLISH ARTICLE — FOREX MARKET HOURS
========================================================= */

const SLUG = "forex-market-hours";

const HERO_IMAGE = "/articles/forex-market-hours.webp";

const CATEGORY = "Markets & Economics";

const CATEGORY_HREF =
  "/en/articles/category/financial-markets-economy";

const ARTICLE = {
  title:
    "When Does the Forex Market Open and Close? Global Trading Hours Guide",

  seoTitle:
    "When Does the Forex Market Open and Close?",

  shortTitle:
    "Forex Market Opening and Closing Times",

  description:
    "Explore forex market opening and closing times, global trading sessions, local market hours by country, session overlaps and daylight saving adjustments.",

  heroDescription:
    "A comprehensive guide to forex market hours, weekly opening and closing times, international trading sessions, liquidity, daylight saving changes and trading conditions across global financial markets.",

  category: CATEGORY,

  subcategory: CATEGORY,

  author: "Broker Alarab Editorial Team",

  published: "2026-11-28",

  modified: "2026-11-28",

  heroAlt:
    "Global forex market opening and closing times and Sydney, Tokyo, London and New York trading sessions",

  heroCaption:
    "Broker Alarab's guide to international forex trading sessions, financial centres and local market hours.",
};

/* =========================================================
   SEO METADATA
========================================================= */

const ARTICLE_KEYWORDS = [
  "when does the forex market open",
  "when does the forex market close",
  "forex market hours",
  "forex trading hours",
  "forex opening time Sunday",
  "forex closing time Friday",
  "forex trading sessions",
  "forex market hours today",
  "forex market hours UTC",
  "forex market hours EST",
  "forex market hours GMT",
  "forex market hours UK",
  "forex market hours Canada",
  "forex market hours Australia",
  "forex market hours Singapore",
  "forex market hours Malaysia",
  "forex market hours South Africa",
  "Sydney forex session",
  "Tokyo forex session",
  "London forex session",
  "New York forex session",
  "London New York overlap",
  "best time to trade forex",
  "is forex market open now",
  "forex daylight saving time",
];

const ARTICLE_SEO: ArticleSEOConfig = {
  language: "en",

  slug: SLUG,

  title: ARTICLE.title,

  seoTitle: ARTICLE.seoTitle,

  description: ARTICLE.description,

  category: ARTICLE.subcategory,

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

  tags: ARTICLE_KEYWORDS,

  keywords: ARTICLE_KEYWORDS,

  about: [
    {
      "@type": "Thing",
      name: "Foreign Exchange Market",
    },
    {
      "@type": "Thing",
      name: "Forex Market Hours",
    },
    {
      "@type": "Thing",
      name: "Forex Trading Sessions",
    },
    {
      "@type": "Thing",
      name: "Market Liquidity",
    },
    {
      "@type": "Thing",
      name: "Daylight Saving Time",
    },
  ],
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "summary",
    label: "Forex Market Hours at a Glance",
  },
  {
    id: "opening-closing",
    label: "When Does Forex Open and Close?",
  },
  {
    id: "why-24-hours",
    label: "Why Forex Operates 24 Hours",
  },
  {
    id: "market-size",
    label: "Global Forex Market Size",
  },
  {
    id: "trading-sessions",
    label: "The Four Major Forex Sessions",
  },
  {
    id: "session-hours",
    label: "Forex Trading Sessions in UTC",
  },
  {
    id: "international-countries",
    label: "Forex Market Hours by Country",
  },
  {
    id: "uk-us-canada",
    label: "Forex Hours in the UK, US and Canada",
  },
  {
    id: "asia-pacific",
    label: "Forex Hours in Australia and Asia",
  },
  {
    id: "daylight-saving",
    label: "Daylight Saving Time",
  },
  {
    id: "session-overlap",
    label: "Forex Session Overlaps",
  },
  {
    id: "best-trading-hours",
    label: "Best Times to Trade Currency Pairs",
  },
  {
    id: "low-liquidity",
    label: "Low Liquidity and Execution Risks",
  },
  {
    id: "economic-news",
    label: "Impact of Economic News",
  },
  {
    id: "different-markets",
    label: "Forex vs Gold and Stock Market Hours",
  },
  {
    id: "weekend-risk",
    label: "Holding Trades Over the Weekend",
  },
  {
    id: "holidays",
    label: "Trading During Public Holidays",
  },
  {
    id: "market-hours-tool",
    label: "Is the Forex Market Open Now?",
  },
  {
    id: "forex-brokers",
    label: "Choosing a Forex Broker",
  },
  {
    id: "conclusion",
    label: "Broker Alarab's Conclusion",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
  {
    id: "sources",
    label: "Methodology and Sources",
  },
];

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  marketHours: "/en/tools/market-hours",

  brokers: "/en/brokers",

  compare: "/en/compare",

  compareAccounts: "/en/compare-accounts",

  lowestSpread: "/en/lowest-spread-brokers",

  licenses: "/en/licenses#license-search",

  riskCalculator: "/en/tools/risk-calculator",

  marginCalculator: "/en/tools/margin-calculator",

  pipCalculator: "/en/tools/pip-calculator",

  strategies: "/en/strategies",

  goldHours: "/en/articles/best-time-to-trade-gold",

  goldBeginners: "/en/articles/gold-trading-for-beginners",

  goldInflation: "/en/articles/us-inflation-impact-on-gold",

  goldFed: "/en/articles/gold-reaction-fed-decisions",

  goldForecast: "/en/articles/gold-price-forecast-2027",

  scamBrokers: "/en/articles/how-to-detect-scam-brokers",

  fca: "/en/licenses/fca",

  asic: "/en/licenses/asic",

  ciro: "/en/licenses/ciro",

  nfa: "/en/licenses/nfa",
};

/* =========================================================
   BROKER GROUPS
========================================================= */

const BROKER_GROUP_ONE = [
  "icmarkets",
  "pepperstone",
  "exness",
];

const BROKER_GROUP_TWO = [
  "capital-com",
  "oneroyal",
  "xs",
];

const BROKER_SLUGS = [
  ...BROKER_GROUP_ONE,
  ...BROKER_GROUP_TWO,
];

type ArticleBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | null;
  real_account_url: string | null;
};

async function getArticleBrokers(): Promise<ArticleBroker[]> {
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
      "English forex market hours article brokers:",
      error.message
    );

    return [];
  }

  return (data ?? []) as ArticleBroker[];
}

function selectBrokerGroup(
  brokers: ArticleBroker[],
  slugs: string[]
): ArticleBroker[] {
  return slugs
    .map((slug) =>
      brokers.find((broker) => broker.slug === slug)
    )
    .filter(
      (broker): broker is ArticleBroker =>
        broker !== undefined
    );
}

/* =========================================================
   SHARED INTERNAL LINK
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
      className="font-bold text-[#176ac8] transition hover:text-[#124c93] hover:underline"
    >
      {children}
    </Link>
  );
}

/* =========================================================
   COUNTRY FLAG
========================================================= */

function CountryFlag({
  code,
  className = "",
}: {
  code: string;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex h-[20px] w-[30px] shrink-0 overflow-hidden rounded-[4px] border border-slate-200 bg-white shadow-sm ${className}`}
    >
      <img
        src={`https://flagcdn.com/${code}.svg`}
        alt=""
        aria-hidden="true"
        width={30}
        height={20}
        loading="lazy"
        className="!m-0 h-full w-full object-contain"
      />
    </span>
  );
}

function CountryName({
  code,
  name,
}: {
  code: string;
  name: string;
}) {
  return (
    <span className="inline-flex flex-wrap items-center justify-center gap-2">

      <CountryFlag code={code} />

      <span>{name}</span>

    </span>
  );
}

/* =========================================================
   RESPONSIVE DATA TABLE
========================================================= */

function DataTable({
  headers,
  rows,
  caption,
  compact = false,
}: {
  headers: string[];
  rows: ReactNode[][];
  caption?: string;
  compact?: boolean;
}) {
  const fitMobile =
    compact || headers.length === 2;

  return (
    <figure className="!my-6 mx-auto w-full min-w-0">

      <div className="w-full overflow-x-auto rounded-[14px] border border-slate-200 bg-white">

        <table
          dir="ltr"
          className={`!m-0 w-full border-collapse text-center text-[11px] sm:text-[13px] ${
            fitMobile
              ? "!min-w-0 table-fixed"
              : "min-w-[580px]"
          }`}
        >

          <thead>

            <tr className="border-b border-slate-200 bg-[#edf4fc]">

              {headers.map((header, index) => (

                <th
                  key={index}
                  scope="col"
                  className={`px-1.5 py-3 !text-center align-middle font-black leading-5 text-[#173c68] sm:px-4 sm:py-3.5 sm:leading-6 ${
                    fitMobile
                      ? "whitespace-normal break-words"
                      : "whitespace-nowrap"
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
                className="border-b border-slate-100 transition-colors last:border-b-0 odd:bg-white even:bg-[#f5f8fb] hover:bg-blue-50/60"
              >

                {row.map((cell, cellIndex) => (

                  <td
                    key={cellIndex}
                    className={`break-words px-1.5 py-3 !text-center align-middle leading-5 sm:px-4 sm:py-3.5 sm:leading-7 ${
                      cellIndex === 0
                        ? "font-bold text-[#102747]"
                        : "font-medium text-slate-600"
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

      {caption && (

        <figcaption className="mt-2 text-center text-[10px] leading-6 text-slate-500 sm:text-[12px]">

          {caption}

        </figcaption>

      )}

    </figure>
  );
}

/* =========================================================
   NUMERIC TIME VALUE
========================================================= */

function TimeValue({
  children,
  green = false,
}: {
  children: ReactNode;
  green?: boolean;
}) {
  return (
    <bdi
      dir="ltr"
      className={`inline-block font-black tabular-nums ${
        green
          ? "text-emerald-700"
          : "text-[#174c96]"
      }`}
    >

      {children}

    </bdi>
  );
}

/* =========================================================
   MARKET HOURS TOOL CTA
========================================================= */

function MarketHoursCTA() {
  return (
    <aside className="!my-7 overflow-hidden rounded-[19px] border border-[#cedff5] bg-[linear-gradient(135deg,#edf4ff_0%,#f9fbff_100%)]">

      <div className="p-4 sm:p-6">

        <div className="flex items-start gap-3 sm:items-center sm:gap-4">

          <span className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#2058af] shadow-sm sm:h-[60px] sm:w-[60px]">

            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >

              <circle cx="12" cy="12" r="9" />

              <path d="M12 6v6l4 2" />

            </svg>

          </span>

          <div className="min-w-0">

            <span className="text-[10px] font-black text-brand-600 sm:text-[11px]">

              Free Tool by Broker Alarab

            </span>

            <h3 className="mt-1 text-[19px] font-black leading-7 text-[#102747] sm:text-[24px]">

              Is the Forex Market Open Right Now?

            </h3>

            <p className="mt-2 text-[12px] leading-7 text-slate-600 sm:text-[13px]">

              Check scheduled forex market status,
              active trading sessions and countdowns
              to the next opening or closing time,
              automatically converted to your local
              time zone.

            </p>

          </div>

        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">

          {[
            ["01", "Local Time Zone"],
            ["02", "Live Countdown"],
            ["03", "Trading Sessions"],
          ].map(([number, title]) => (

            <div
              key={number}
              className="rounded-xl border border-blue-100 bg-white px-2 py-3 text-center"
            >

              <span className="text-[16px] font-black text-brand-600">

                {number}

              </span>

              <div className="mt-1 text-[10px] font-bold leading-5 text-[#102747] sm:text-[12px]">

                {title}

              </div>

            </div>

          ))}

        </div>

        <Link
          href={LINKS.marketHours}
          className="mt-4 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 px-3 text-center text-[12px] font-black text-white shadow-[0_8px_22px_rgba(37,99,235,0.16)] transition hover:opacity-90 sm:text-[14px]"
        >

          Explore the Global Market Hours Tool

          <span aria-hidden="true">→</span>

        </Link>

      </div>

      <div className="border-t border-blue-100 bg-white/60 px-4 py-2.5 text-center text-[10px] leading-5 text-slate-500">

        Automatic time zone and daylight saving
        adjustments. Public holidays and exceptional
        market closures are not included.

      </div>

    </aside>
  );
}

/* =========================================================
   COMMERCIAL BROKER CARDS
   FIXED LOGO HEIGHTS AND ALIGNED BUTTONS
========================================================= */

function BrokerShowcase({
  brokers,
  title,
}: {
  brokers: ArticleBroker[];
  title: string;
}) {
  if (!brokers.length) return null;

  return (
    <aside className="!my-7 overflow-hidden rounded-[18px] border border-[#d9e5f3] bg-[#f5f8fc]">

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3.5">

        <h3 className="text-[15px] font-black leading-7 text-[#102747] sm:text-[18px]">

          {title}

        </h3>

        <span className="rounded-md bg-white px-2 py-1 text-[10px] font-bold text-slate-500">

          Selected Brokers — Commercial Links

        </span>

      </div>

      <div className="grid grid-cols-1 items-stretch gap-2.5 p-3 sm:grid-cols-3">

        {brokers.map((broker) => {

          const name =
            broker.name_en ||
            broker.name ||
            broker.slug;

          const accountUrl =
            broker.real_account_url?.startsWith("https://") ||
            broker.real_account_url?.startsWith("http://")
              ? broker.real_account_url
              : null;

          return (

            <div
              key={broker.slug}
              className="flex min-w-0 flex-col rounded-[14px] border border-slate-200 bg-white p-3 shadow-sm"
            >

              <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-stretch">

                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className="flex h-[64px] min-w-0 flex-1 items-center justify-center overflow-hidden sm:h-[100px] sm:w-full sm:flex-none"
                >

                  {broker.logo ? (

                    <img
                      src={broker.logo}
                      alt={`${name} logo`}
                      loading="lazy"
                      className="!m-0 !h-[56px] !w-[150px] max-w-full object-contain sm:!h-[76px] sm:!w-[190px]"
                    />

                  ) : (

                    <span className="text-center text-[17px] font-black text-[#102747]">

                      {name}

                    </span>

                  )}

                </Link>

                <div className="shrink-0 rounded-xl border border-blue-100 bg-[#edf4fc] px-3 py-2 text-center sm:w-full">

                  <div className="text-[23px] font-black leading-none tabular-nums text-brand-600">

                    {broker.rating != null
                      ? Number(broker.rating).toFixed(2)
                      : "—"}

                  </div>

                  <div className="mt-1 text-[10px] font-bold text-slate-500">

                    <span className="text-amber-500">★</span>

                    {" "}out of 5

                  </div>

                </div>

              </div>

              <div className="mt-2 text-center text-[13px] font-black text-[#102747]">

                {name}

              </div>

              <div className="mt-auto grid grid-cols-2 gap-2 pt-3 sm:grid-cols-1 lg:grid-cols-2">

                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className="flex min-h-[38px] items-center justify-center rounded-[9px] border border-slate-200 bg-white px-2 text-center text-[11px] font-black text-[#102747] transition hover:bg-slate-50"
                >

                  Read Review

                </Link>

                {accountUrl ? (

                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="flex min-h-[38px] items-center justify-center rounded-[9px] bg-brand-600 px-2 text-center text-[11px] font-black text-white transition hover:bg-brand-700"
                  >

                    Open Account

                  </a>

                ) : (

                  <Link
                    href={`/en/brokers/${broker.slug}`}
                    className="flex min-h-[38px] items-center justify-center rounded-[9px] bg-brand-600 px-2 text-center text-[11px] font-black text-white transition hover:bg-brand-700"
                  >

                    Broker Details

                  </Link>

                )}

              </div>

            </div>

          );

        })}

      </div>

      <div className="border-t border-slate-200 px-4 py-2.5 text-[10px] leading-5 text-slate-500">

        Broker Alarab may receive compensation
        through certain referral links. Inclusion
        does not imply identical trading hours or
        availability in every jurisdiction.
        Verify the regulated entity, product
        permissions and account eligibility in
        your country before registering.

      </div>

    </aside>
  );
}

/* =========================================================
   BIS FOREIGN EXCHANGE TURNOVER
========================================================= */

const turnoverData = [
  { year: "2016", value: 5.1 },
  { year: "2019", value: 6.6 },
  { year: "2022", value: 7.5 },
  { year: "2025", value: 9.5 },
];

function TurnoverChart() {
  return (
    <figure className="!my-7 overflow-hidden rounded-[17px] border border-slate-200 bg-white">

      <div className="border-b border-slate-200 bg-[#f5f8fc] p-4 sm:p-5">

        <h3 className="text-[16px] font-black text-[#102747] sm:text-[20px]">

          Growth in Global Daily FX Turnover

        </h3>

        <p className="mt-1 text-[11px] leading-6 text-slate-500">

          Average daily turnover — USD trillions

        </p>

      </div>

      <div className="grid grid-cols-2 gap-3 p-4 sm:p-5">

        <div className="rounded-[13px] border border-blue-100 bg-[#edf4fc] p-3 text-center">

          <div className="text-[11px] font-bold text-slate-500">

            April 2025

          </div>

          <div className="mt-2 text-[32px] font-black leading-none text-brand-600 sm:text-[42px]">

            $9.5T

          </div>

          <div className="mt-2 text-[10px] font-bold text-slate-500">

            Average Daily Turnover

          </div>

        </div>

        <div className="rounded-[13px] border border-emerald-100 bg-emerald-50 p-3 text-center">

          <div className="text-[11px] font-bold text-emerald-700">

            Growth Since 2022

          </div>

          <div className="mt-2 text-[32px] font-black leading-none text-emerald-700 sm:text-[42px]">

            +27%

          </div>

          <div className="mt-2 text-[10px] font-bold text-slate-500">

            Revised BIS Figures

          </div>

        </div>

      </div>

      <div className="space-y-4 px-4 pb-5 sm:px-6">

        {turnoverData.map((item) => (

          <div
            key={item.year}
            dir="ltr"
            className="grid grid-cols-[38px_minmax(0,1fr)_50px] items-center gap-2 sm:grid-cols-[55px_minmax(0,1fr)_65px]"
          >

            <span className="text-[12px] font-black text-[#102747]">

              {item.year}

            </span>

            <div className="h-[26px] overflow-hidden rounded-md bg-slate-100 sm:h-[33px]">

              <div
                className={`h-full rounded-md ${
                  item.year === "2025"
                    ? "bg-gradient-to-r from-brand-500 to-brand-600"
                    : "bg-[#96b6e1]"
                }`}
                style={{
                  width: `${(item.value / 9.5) * 100}%`,
                }}
              />

            </div>

            <span className="text-center text-[13px] font-black tabular-nums text-brand-600">

              {item.value.toFixed(1)}

            </span>

          </div>

        ))}

      </div>

      <figcaption className="border-t border-slate-100 bg-[#f8fafc] px-4 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        Source: Bank for International Settlements,
        Triennial Central Bank Surveys and revised
        April 2025 figures published in December 2025.
        Values are rounded to one decimal place.

      </figcaption>

    </figure>
  );
}

/* =========================================================
   FOREX SESSION DIRECTORY
========================================================= */

const sessions = [
  {
    code: "au",
    name: "Sydney Session",
    region: "Oceania",
    localHours: "08:00 – 17:00",
    winterUTC: "21:00 – 06:00",
    summerUTC: "22:00 – 07:00",
    color: "#0891b2",

    pairs: ["AUD/USD", "NZD/USD", "AUD/JPY"],

    description:
      "The Sydney session represents the beginning of daily forex activity in Oceania. Australian and New Zealand economic developments may influence regional currencies, although liquidity can be relatively limited during parts of the session.",
  },

  {
    code: "jp",
    name: "Tokyo Session",
    region: "Asia",
    localHours: "09:00 – 18:00",
    winterUTC: "00:00 – 09:00",
    summerUTC: "00:00 – 09:00",
    color: "#d97706",

    pairs: ["USD/JPY", "AUD/JPY", "EUR/JPY"],

    description:
      "The Tokyo session is an important period of Asian currency trading activity. Japanese economic releases, Bank of Japan policy and developments across Asian markets can influence yen-related currency pairs.",
  },

  {
    code: "gb",
    name: "London Session",
    region: "Europe",
    localHours: "08:00 – 17:00",
    winterUTC: "08:00 – 17:00",
    summerUTC: "07:00 – 16:00",
    color: "#2563eb",

    pairs: ["EUR/USD", "GBP/USD", "EUR/GBP"],

    description:
      "London is one of the world's leading foreign exchange centres. Participation from European and international financial institutions may support substantial liquidity, particularly during the overlap with New York.",
  },

  {
    code: "us",
    name: "New York Session",
    region: "North America",
    localHours: "08:00 – 17:00",
    winterUTC: "13:00 – 22:00",
    summerUTC: "12:00 – 21:00",
    color: "#6366f1",

    pairs: ["EUR/USD", "USD/CAD", "GBP/USD"],

    description:
      "The New York session is influenced by US economic reports, Federal Reserve policy, Treasury yields and movements in the US dollar. Major economic announcements may produce significant price volatility.",
  },
];

function SessionCards() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {sessions.map((session) => (

        <article
          key={session.code}
          className="relative flex min-w-0 flex-col overflow-hidden rounded-[15px] border border-slate-200 bg-[#fbfdff] p-4"
        >

          <span
            className="absolute inset-x-0 top-0 h-[3px]"
            style={{
              backgroundColor: session.color,
            }}
          />

          <div className="flex items-center gap-3">

            <CountryFlag
              code={session.code}
              className="!h-[31px] !w-[46px]"
            />

            <div>

              <h3 className="text-[16px] font-black text-[#102747]">

                {session.name}

              </h3>

              <p className="text-left text-[10px] font-bold text-slate-500">

                {session.region}

              </p>

            </div>

          </div>

          <div className="mt-3 rounded-xl border border-slate-200 bg-white p-3 text-center">

            <div
              className="text-[20px] font-black tabular-nums"
              style={{
                color: session.color,
              }}
            >

              {session.localHours}

            </div>

            <div className="mt-1 text-[10px] font-bold text-slate-500">

              Local Financial Centre Time

            </div>

          </div>

          <p className="mb-3 mt-3 flex-1 text-[12px] leading-7 text-slate-600">

            {session.description}

          </p>

          <div className="border-t border-slate-100 pt-3">

            <div className="mb-2 text-[10px] font-bold text-slate-500">

              Associated Currency Pair Examples

            </div>

            <div className="flex flex-wrap justify-center gap-1.5">

              {session.pairs.map((pair) => (

                <span
                  key={pair}
                  className="rounded-md border border-blue-100 bg-[#edf4fc] px-2 py-1 text-[10px] font-black text-brand-600"
                >

                  {pair}

                </span>

              ))}

            </div>

          </div>

        </article>

      ))}

    </div>
  );
}

/* =========================================================
   FOREX SESSION TIMELINE
========================================================= */

const timelineSessions = [
  {
    code: "au",
    name: "Sydney",
    color: "#0891b2",
    ranges: [[0, 6], [21, 24]],
    hours: "21:00 – 06:00",
  },
  {
    code: "jp",
    name: "Tokyo",
    color: "#d97706",
    ranges: [[0, 9]],
    hours: "00:00 – 09:00",
  },
  {
    code: "gb",
    name: "London",
    color: "#2563eb",
    ranges: [[8, 17]],
    hours: "08:00 – 17:00",
  },
  {
    code: "us",
    name: "New York",
    color: "#6366f1",
    ranges: [[13, 22]],
    hours: "13:00 – 22:00",
  },
];

function ForexSessionTimeline() {
  return (
    <figure className="!my-7 overflow-hidden rounded-[17px] border border-slate-200 bg-white">

      <div className="border-b border-slate-200 bg-[#f5f8fc] p-4">

        <h3 className="text-[16px] font-black text-[#102747] sm:text-[20px]">

          Global Forex Trading Sessions Timeline

        </h3>

        <p className="mt-1 text-[11px] leading-6 text-slate-500">

          Illustrative trading day during Northern
          Hemisphere winter — UTC.

        </p>

      </div>

      <div className="p-3 sm:p-5">

        <div
          dir="ltr"
          className="grid grid-cols-[76px_minmax(0,1fr)] gap-2 sm:grid-cols-[110px_minmax(0,1fr)]"
        >

          <div />

          <div className="flex justify-between text-[8px] font-bold tabular-nums text-slate-500 sm:text-[11px]">

            {["00", "04", "08", "12", "16", "20", "24"].map(
              (hour, index) => (

                <span
                  key={hour}
                  className={
                    index % 2 !== 0
                      ? "hidden sm:inline"
                      : ""
                  }
                >

                  {hour}:00

                </span>

              )
            )}

          </div>

        </div>

        <div className="mt-3 space-y-4">

          {timelineSessions.map((session) => (

            <div
              key={session.code}
              dir="ltr"
              className="grid grid-cols-[76px_minmax(0,1fr)] items-center gap-2 sm:grid-cols-[110px_minmax(0,1fr)]"
            >

              <div className="flex min-w-0 items-center gap-1.5">

                <CountryFlag
                  code={session.code}
                  className="!h-[15px] !w-[22px]"
                />

                <span className="text-[10px] font-black leading-4 text-[#102747] sm:text-[12px]">

                  {session.name}

                </span>

              </div>

              <div className="relative h-[31px] overflow-hidden rounded-md border border-slate-200 bg-[#f1f5f9] sm:h-[40px]">

                <div className="absolute inset-0 grid grid-cols-6">

                  {Array.from({ length: 6 }).map(
                    (_, index) => (

                      <div
                        key={index}
                        className="border-r border-slate-200 last:border-r-0"
                      />

                    )
                  )}

                </div>

                <div
                  className="absolute inset-y-0 bg-emerald-200/70"
                  style={{
                    left: `${(13 / 24) * 100}%`,
                    width: `${(4 / 24) * 100}%`,
                  }}
                />

                {session.ranges.map(([start, end], index) => (

                  <div
                    key={index}
                    className="absolute top-1/2 h-[17px] -translate-y-1/2 rounded-md sm:h-[24px]"
                    style={{
                      left: `${(start / 24) * 100}%`,
                      width: `${((end - start) / 24) * 100}%`,
                      backgroundColor: session.color,
                    }}
                  />

                ))}

              </div>

              <div className="col-start-2 text-right text-[10px] font-bold tabular-nums text-slate-500">

                {session.hours} UTC

              </div>

            </div>

          ))}

        </div>

        <div className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 p-3">

          <span className="h-3 w-5 shrink-0 rounded bg-emerald-200" />

          <div className="text-center text-[11px] font-black leading-6 text-emerald-700 sm:text-[13px]">

            London–New York Overlap:

            {" "}

            <bdi>13:00 – 17:00 UTC</bdi>

          </div>

        </div>

      </div>

      <figcaption className="border-t border-slate-100 bg-[#f8fafc] px-4 py-3 text-center text-[10px] leading-6 text-slate-500">

        Illustrative session schedule, not a live
        market feed. The Sydney session crosses
        midnight in UTC. Actual local times vary
        during daylight saving transitions.

      </figcaption>

    </figure>
  );
}

/* =========================================================
   INTERNATIONAL MARKET HOURS

   Reference:
   Sunday 17:00 New York — weekly opening
   Friday 17:00 New York — weekly closing

   January and July examples:
   Both dates use the prevailing local seasonal rules.
========================================================= */

const internationalCountryHours = [
  {
    code: "us",
    name: "United States",
    city: "New York",
    januaryOpen: "Sun 17:00",
    julyOpen: "Sun 17:00",
    januaryClose: "Fri 17:00",
    julyClose: "Fri 17:00",
  },
  {
    code: "gb",
    name: "United Kingdom",
    city: "London",
    januaryOpen: "Sun 22:00",
    julyOpen: "Sun 22:00",
    januaryClose: "Fri 22:00",
    julyClose: "Fri 22:00",
  },
  {
    code: "ca",
    name: "Canada",
    city: "Toronto",
    januaryOpen: "Sun 17:00",
    julyOpen: "Sun 17:00",
    januaryClose: "Fri 17:00",
    julyClose: "Fri 17:00",
  },
  {
    code: "au",
    name: "Australia",
    city: "Sydney",
    januaryOpen: "Mon 09:00",
    julyOpen: "Mon 07:00",
    januaryClose: "Sat 09:00",
    julyClose: "Sat 07:00",
  },
  {
    code: "de",
    name: "Germany",
    city: "Berlin",
    januaryOpen: "Sun 23:00",
    julyOpen: "Sun 23:00",
    januaryClose: "Fri 23:00",
    julyClose: "Fri 23:00",
  },
  {
    code: "fr",
    name: "France",
    city: "Paris",
    januaryOpen: "Sun 23:00",
    julyOpen: "Sun 23:00",
    januaryClose: "Fri 23:00",
    julyClose: "Fri 23:00",
  },
  {
    code: "ch",
    name: "Switzerland",
    city: "Zurich",
    januaryOpen: "Sun 23:00",
    julyOpen: "Sun 23:00",
    januaryClose: "Fri 23:00",
    julyClose: "Fri 23:00",
  },
  {
    code: "jp",
    name: "Japan",
    city: "Tokyo",
    januaryOpen: "Mon 07:00",
    julyOpen: "Mon 06:00",
    januaryClose: "Sat 07:00",
    julyClose: "Sat 06:00",
  },
  {
    code: "sg",
    name: "Singapore",
    city: "Singapore",
    januaryOpen: "Mon 06:00",
    julyOpen: "Mon 05:00",
    januaryClose: "Sat 06:00",
    julyClose: "Sat 05:00",
  },
  {
    code: "my",
    name: "Malaysia",
    city: "Kuala Lumpur",
    januaryOpen: "Mon 06:00",
    julyOpen: "Mon 05:00",
    januaryClose: "Sat 06:00",
    julyClose: "Sat 05:00",
  },
  {
    code: "hk",
    name: "Hong Kong",
    city: "Hong Kong",
    januaryOpen: "Mon 06:00",
    julyOpen: "Mon 05:00",
    januaryClose: "Sat 06:00",
    julyClose: "Sat 05:00",
  },
  {
    code: "in",
    name: "India",
    city: "Mumbai",
    januaryOpen: "Mon 03:30",
    julyOpen: "Mon 02:30",
    januaryClose: "Sat 03:30",
    julyClose: "Sat 02:30",
  },
  {
    code: "nz",
    name: "New Zealand",
    city: "Auckland",
    januaryOpen: "Mon 11:00",
    julyOpen: "Mon 09:00",
    januaryClose: "Sat 11:00",
    julyClose: "Sat 09:00",
  },
  {
    code: "za",
    name: "South Africa",
    city: "Johannesburg",
    januaryOpen: "Mon 00:00",
    julyOpen: "Sun 23:00",
    januaryClose: "Sat 00:00",
    julyClose: "Fri 23:00",
  },
  {
    code: "th",
    name: "Thailand",
    city: "Bangkok",
    januaryOpen: "Mon 05:00",
    julyOpen: "Mon 04:00",
    januaryClose: "Sat 05:00",
    julyClose: "Sat 04:00",
  },
  {
    code: "ph",
    name: "Philippines",
    city: "Manila",
    januaryOpen: "Mon 06:00",
    julyOpen: "Mon 05:00",
    januaryClose: "Sat 06:00",
    julyClose: "Sat 05:00",
  },
];

function InternationalCountryName({
  code,
  name,
  city,
}: {
  code: string;
  name: string;
  city: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-1">

      <CountryName
        code={code}
        name={name}
      />

      <span className="text-[9px] font-medium text-slate-500 sm:text-[11px]">

        {city}

      </span>

    </div>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question: "When does the forex market open on Sunday?",
    answer:
      "The conventional forex trading week begins on Sunday at 5:00 PM New York time. This corresponds to Sunday evening or Monday morning in other countries. Actual broker opening times may differ.",
  },
  {
    question: "When does the forex market close on Friday?",
    answer:
      "The reference weekly forex closing time is Friday at 5:00 PM New York time. In Australia, Japan and several Asian markets, this corresponds to Saturday morning.",
  },
  {
    question: "What time does the forex market open in the UK?",
    answer:
      "The forex market usually opens at 10:00 PM on Sunday in London. During daylight saving transition weeks when US and UK clocks are not aligned in their usual seasonal pattern, the opening can occur at 9:00 PM.",
  },
  {
    question: "What time does forex open in Canada?",
    answer:
      "The conventional weekly opening occurs at 5:00 PM Sunday in Toronto and generally at 2:00 PM in Vancouver. Traders should select the appropriate Canadian city because the country spans multiple time zones.",
  },
  {
    question: "What time does forex open in Australia?",
    answer:
      "In Sydney, the reference opening normally occurs at 9:00 AM Monday during January and 7:00 AM Monday during July. Transition periods may produce different local opening times.",
  },
  {
    question: "When does forex open in Singapore and Malaysia?",
    answer:
      "The forex market generally opens at 6:00 AM Monday during US standard time and 5:00 AM Monday during US daylight saving time in Singapore and Malaysia.",
  },
  {
    question: "When does the forex market open in South Africa?",
    answer:
      "The reference weekly opening occurs at midnight on Monday during US standard time and at 11:00 PM Sunday during US daylight saving time in Johannesburg.",
  },
  {
    question: "Is the forex market open 24 hours a day?",
    answer:
      "Forex trading generally operates nearly 24 hours a day, five days a week. Individual brokers and financial instruments may have daily maintenance interruptions or rollover breaks.",
  },
  {
    question: "Is the forex market open on weekends?",
    answer:
      "Conventional retail forex trading is generally unavailable during most of the weekend. Some providers offer separate weekend products, which are not necessarily part of the regular foreign exchange market.",
  },
  {
    question: "What are the four main forex trading sessions?",
    answer:
      "The four conventional forex sessions are Sydney, Tokyo, London and New York. They represent periods of regional financial activity rather than formal sessions of centralised currency exchanges.",
  },
  {
    question: "What is the best forex trading session?",
    answer:
      "There is no universally best session. The London–New York overlap is commonly associated with substantial liquidity in major currency pairs, but trading suitability depends on strategy, execution costs, market conditions and risk.",
  },
  {
    question: "How long does the London and New York overlap last?",
    answer:
      "Using the reference sessions in this guide, the overlap normally lasts four hours. It can extend to five hours during periods when the United States observes daylight saving time and the United Kingdom remains on standard time.",
  },
  {
    question: "Do all forex brokers open at the same time?",
    answer:
      "No. Broker opening and closing times may differ by several minutes or longer, depending on the financial instrument, regulated entity, maintenance schedules and execution arrangements.",
  },
  {
    question: "Are forex and gold trading hours the same?",
    answer:
      "Not necessarily. Gold CFDs, futures and other gold-related products may have daily trading interruptions and different opening or closing times. Check the specifications of the particular instrument.",
  },
  {
    question: "Why do forex spreads increase before market close?",
    answer:
      "Spreads may widen when liquidity declines, available quotes become limited or execution uncertainty increases. The extent of spread changes depends on the broker, currency pair and market conditions.",
  },
  {
    question: "How can I check if the forex market is open now?",
    answer:
      "Broker Alarab's market hours tool displays the calculated forex market status, active sessions and countdowns in your chosen time zone. It uses regular schedules rather than direct broker execution feeds.",
  },
  {
    question: "Do daylight saving changes affect forex market hours?",
    answer:
      "Yes. Countries change their clocks on different dates, which can alter local forex opening times and session overlaps. Japan, Singapore and Malaysia do not currently observe seasonal daylight saving changes.",
  },
  {
    question: "Does the forex market close on public holidays?",
    answer:
      "Not every local holiday closes the global currency market. However, major holidays can result in reduced liquidity, shortened trading hours or closures for particular brokers and financial instruments.",
  },
];

/* =========================================================
   ARTICLE SOURCES
========================================================= */

const sources = [
  {
    name: "Bank for International Settlements — BIS",

    title:
      "Global FX markets when hedging takes centre stage",

    description:
      "Analysis of global foreign exchange turnover using revised April 2025 figures published in December 2025.",

    url: "https://www.bis.org/publications/qr-202512/global-fx-markets-when-hedging-takes-centre-stage",
  },
  {
    name: "BIS — Triennial Central Bank Survey",

    title:
      "OTC foreign exchange turnover in April 2025",

    description:
      "Initial 2025 survey results and information about the structure of the international foreign exchange market.",

    url: "https://www.bis.org/publications/202509-commentary-otc-derivatives",
  },
  {
    name: "BIS — Data Portal",

    title: "Foreign exchange turnover statistics",

    description:
      "Official statistical tables and historical foreign exchange market surveys.",

    url: "https://data.bis.org/topics/DER",
  },
  {
    name: "FOREX.com",

    title: "Market Trading Hours and Holidays",

    description:
      "Reference schedules for weekly forex trading hours and instrument-specific market hours.",

    url: "https://www.forex.com/en-us/help-and-support/market-trading-hours/",
  },
  {
    name: "OANDA Global Markets",

    title: "Trading Hours of Operation",

    description:
      "An example of broker-specific opening and closing times for forex instruments.",

    url: "https://www.oanda.com/bvi-en/cfds/hours-of-operation/",
  },
  {
    name: "New York Stock Exchange — NYSE",

    title: "Hours and Calendars",

    description:
      "Official regular US equity trading hours, exchange holidays and early closing schedules.",

    url: "https://www.nyse.com/markets/hours-calendars",
  },
  {
    name: "IANA",

    title: "Time Zone Database",

    description:
      "Technical reference for international time zones and changes to local daylight saving rules.",

    url: "https://www.iana.org/time-zones",
  },
];

function ArticleSources() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-2">

      {sources.map((source, index) => (

        <a
          key={source.url}
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-w-0 items-start gap-3 rounded-[12px] border border-slate-200 bg-[#fbfdff] p-3 transition hover:border-blue-300 hover:bg-blue-50/40 sm:p-4"
        >

          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-[#edf4fc] text-[10px] font-black text-brand-600">

            {String(index + 1).padStart(2, "0")}

          </span>

          <div className="min-w-0 flex-1">

            <div className="break-words text-left text-[12px] font-black leading-6 text-brand-600 sm:text-[13px]">

              {source.name}

            </div>

            <div className="mt-0.5 break-words text-left text-[11px] font-bold leading-5 text-[#102747]">

              {source.title}

            </div>

            <p className="mt-1 text-[11px] leading-6 text-slate-500">

              {source.description}

            </p>

          </div>

          <span
            aria-hidden="true"
            className="shrink-0 text-brand-600"
          >

            ↗

          </span>

        </a>

      ))}

    </div>
  );
}

/* =========================================================
   RELATED ARTICLE LINKS
========================================================= */

function RelatedArticleLinks() {
  const articles = [
    {
      title: "Best Time to Trade Gold During the Day",
      href: LINKS.goldHours,
      image: "/articles/best-time-to-trade-gold.webp",
      category: "Markets & Economics",
    },
    {
      title: "How to Trade Gold for Beginners",
      href: LINKS.goldBeginners,
      image: "/articles/gold-trading-for-beginners.webp",
      category: "Trading Guides",
    },
    {
      title: "How US Inflation Affects Gold Prices",
      href: LINKS.goldInflation,
      image: "/articles/us-inflation-impact-on-gold.webp",
      category: "Markets & Economics",
    },
    {
      title: "How Gold Reacts to Federal Reserve Decisions",
      href: LINKS.goldFed,
      image: "/articles/gold-reaction-fed-decisions.webp",
      category: "Markets & Economics",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-2 sm:grid-cols-2">

      {articles.map((article) => (

        <Link
          key={article.href}
          href={article.href}
          className="group flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-[#fbfdff] p-2.5 transition hover:border-brand-300 hover:bg-blue-50/40"
        >

          <div className="h-[60px] w-[90px] shrink-0 overflow-hidden rounded-lg border border-slate-100 bg-[#edf4fc]">

            <img
              src={article.image}
              alt=""
              loading="lazy"
              width={180}
              height={120}
              className="!m-0 !h-full !w-full object-cover"
            />

          </div>

          <div className="min-w-0 flex-1">

            <span className="text-[9px] font-bold text-brand-600">

              {article.category}

            </span>

            <h4 className="mt-1 text-[12px] font-black leading-6 text-[#102747] group-hover:text-brand-600">

              {article.title}

            </h4>

          </div>

          <span
            aria-hidden="true"
            className="shrink-0 text-brand-600"
          >

            →

          </span>

        </Link>

      ))}

    </div>
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function ForexMarketHoursPageEN() {

  const brokers = await getArticleBrokers();

  const firstBrokerGroup = selectBrokerGroup(
    brokers,
    BROKER_GROUP_ONE
  );

  const secondBrokerGroup = selectBrokerGroup(
    brokers,
    BROKER_GROUP_TWO
  );

  return (

    <ArticleLayout

      language="en"

      slug={SLUG}

      title={ARTICLE.title}

      description={ARTICLE.heroDescription}

      category={CATEGORY}

      categoryHref={CATEGORY_HREF}

      subcategory={ARTICLE.subcategory}

      articleType="Economic Research & Market Analysis"

      breadcrumbTitle={ARTICLE.shortTitle}

      author={ARTICLE.author}

      published={ARTICLE.published}

      modified={ARTICLE.modified}

      heroImage={HERO_IMAGE}

      heroImageAlt={ARTICLE.heroAlt}

      heroImageCaption={ARTICLE.heroCaption}

      contents={contents}

      structuredData={
        <ArticleStructuredData config={ARTICLE_SEO} />
      }

      introduction={

        <>

          <Paragraph>

            When does the forex market open on
            Sunday, and what time does it close
            on Friday? Why do forex trading hours
            differ between London, New York,
            Toronto, Sydney and Singapore, even
            though traders are participating in
            the same global currency market?

          </Paragraph>

          <Paragraph>

            The foreign exchange market operates
            differently from traditional stock
            exchanges. Rather than relying on
            one centralised exchange with a single
            opening bell, forex activity takes
            place through an international network
            of banks, financial institutions,
            liquidity providers and brokers.

            As activity moves between financial
            centres, currency trading continues
            nearly 24 hours a day, five days a
            week.

          </Paragraph>

          <Paragraph>

            However, market liquidity, volatility,
            bid-ask spreads and execution conditions
            are not constant throughout the trading
            day. Conditions during the Asian session
            may differ considerably from those
            during the London–New York overlap
            or immediately before the weekly close.

          </Paragraph>

          <Paragraph>

            In this guide, the Broker Alarab
            editorial team examines global forex
            market hours, local opening and closing
            times across international markets,
            session overlaps, daylight saving
            adjustments and the implications of
            different trading periods for market
            liquidity and execution risk.

          </Paragraph>

          <MarketHoursCTA />

        </>

      }

    >

      {/* =====================================================
          01. QUICK SUMMARY
      ====================================================== */}

      <ArticleSection
        id="summary"
        eyebrow="Report Summary"
        title="Forex Market Hours at a Glance"
      >

        <div className="!my-5 grid grid-cols-2 gap-2.5 sm:gap-3">

          {[
            {
              value: "24/5",
              title: "Forex Market Availability",
              note: "Approximately five days a week",
            },
            {
              value: "04",
              title: "Major Trading Sessions",
              note: "Sydney, Tokyo, London and New York",
            },
            {
              value: "17:00",
              title: "Weekly Opening",
              note: "Sunday, New York time",
            },
            {
              value: "17:00",
              title: "Weekly Closing",
              note: "Friday, New York time",
            },
          ].map((item) => (

            <div
              key={item.title}
              className="rounded-[14px] border border-blue-100 bg-[#f3f7fd] p-3 text-center sm:p-5"
            >

              <div className="text-[28px] font-black leading-none tabular-nums text-brand-600 sm:text-[38px]">

                {item.value}

              </div>

              <div className="mt-2 text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">

                {item.title}

              </div>

              <div className="mt-1 text-[10px] leading-5 text-slate-500 sm:text-[11px]">

                {item.note}

              </div>

            </div>

          ))}

        </div>

        <ArticleList
          items={[
            "The reference forex trading week begins on Sunday evening in New York.",
            "The conventional weekly close occurs on Friday evening in New York.",
            "In many Asia-Pacific markets, the weekly opening occurs on Monday morning.",
            "Local trading hours may change when daylight saving adjustments take effect.",
            "Actual execution schedules vary between brokers and financial instruments.",
            "The London–New York overlap is an important period of international currency trading activity.",
            "Higher liquidity does not guarantee lower overall risk or profitable trading opportunities.",
          ]}
        />

      </ArticleSection>

      {/* =====================================================
          02. WEEKLY FOREX OPEN AND CLOSE
      ====================================================== */}

      <ArticleSection
        id="opening-closing"
        eyebrow="Weekly Trading Schedule"
        title="When Does the Forex Market Open and Close?"
      >

        <Paragraph>

          The conventional forex trading week
          begins on Sunday at 5:00 PM New York
          time and ends on Friday at 5:00 PM
          New York time.

          These hours are widely used as a
          reference for retail currency trading,
          although they do not represent official
          opening and closing decisions issued
          by a single global forex exchange.

        </Paragraph>

        <DataTable
          headers={[
            "Market Event",
            "Reference Time",
          ]}
          rows={[
            [
              "Weekly Opening",
              <TimeValue green>Sunday 17:00 ET</TimeValue>,
            ],
            [
              "Weekly Closing",
              <TimeValue>Friday 17:00 ET</TimeValue>,
            ],
            [
              "Weekly Opening During US DST",
              <TimeValue>Sunday 21:00 UTC</TimeValue>,
            ],
            [
              "Weekly Opening During US Standard Time",
              <TimeValue>Sunday 22:00 UTC</TimeValue>,
            ],
          ]}
          caption="Conventional forex market hours. Actual execution times may vary by broker, instrument and public holiday."
        />

        <SubHeading>

          Why Do Forex Brokers Have Different Opening Times?

        </SubHeading>

        <Paragraph>

          Retail traders access currency markets
          through brokers whose trading schedules
          depend on their regulated entities,
          liquidity providers, technical systems
          and execution arrangements.

          Some providers therefore begin accepting
          orders several minutes after the reference
          opening or stop accepting orders shortly
          before the conventional weekly close.

        </Paragraph>

        <DataTable
          headers={[
            "Broker Example",
            "Opening",
            "Closing",
          ]}
          compact
          rows={[
            [
              "FOREX.com",
              <TimeValue>17:00</TimeValue>,
              <TimeValue>17:00</TimeValue>,
            ],
            [
              "OANDA Global Markets",
              <TimeValue>17:05</TimeValue>,
              <TimeValue>16:59</TimeValue>,
            ],
          ]}
          caption="Illustrative broker-specific schedules in New York time: Sunday opening and Friday closing. Availability and trading conditions vary by jurisdiction."
        />

        <Paragraph>

          Examples can be found in the{" "}

          <a
            href="https://www.forex.com/en-us/help-and-support/market-trading-hours/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-brand-600 hover:underline"
          >

            FOREX.com trading schedule

          </a>

          {" "}and{" "}

          <a
            href="https://www.oanda.com/bvi-en/cfds/hours-of-operation/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-brand-600 hover:underline"
          >

            OANDA Global Markets trading hours

          </a>

          .

          These examples illustrate why traders
          should review the specifications of
          their own broker and financial instrument.

        </Paragraph>

        <Note title="Eastern Time vs UTC">

          The reference opening at 17:00 New York
          time corresponds to 21:00 UTC during US
          daylight saving time and 22:00 UTC during
          US standard time. Eastern Time should not
          be treated as a fixed UTC offset throughout
          the year.

        </Note>

      </ArticleSection>

      {/* =====================================================
          03. WHY FOREX OPERATES 24 HOURS
      ====================================================== */}

      <ArticleSection
        id="why-24-hours"
        eyebrow="Global Market Structure"
        title="Why Is the Forex Market Open 24 Hours a Day?"
      >

        <Paragraph>

          Unlike traditional stock exchanges,
          much of the foreign exchange market
          operates through an over-the-counter
          structure, commonly referred to as OTC.

          Currency transactions take place through
          networks of financial institutions rather
          than one centralised venue responsible
          for every global transaction.

        </Paragraph>

        <Paragraph>

          As financial activity begins in Australia
          and New Zealand, participation subsequently
          increases across Asian markets, Europe
          and North America.

          These periods overlap rather than beginning
          only when the previous session ends,
          allowing foreign exchange activity to
          continue throughout most business days.

        </Paragraph>

        <SubHeading>

          Who Participates in the Forex Market?

        </SubHeading>

        <ArticleList
          items={[
            "Commercial banks and international financial institutions.",
            "Central banks and official sector institutions.",
            "Asset managers, hedge funds and investment funds.",
            "Multinational companies managing currency exposure.",
            "Liquidity providers and forex brokers.",
            "Retail traders accessing currency-related financial products.",
          ]}
        />

        <Paragraph>

          Not all market participants trade
          currencies to speculate on short-term
          price movements.

          An international company may need to
          convert overseas revenues into its
          domestic currency, while an investment
          fund may use currency contracts to
          hedge foreign exchange exposure.

          These different requirements contribute
          to activity across multiple financial
          centres and trading periods.

        </Paragraph>

        <Note title="Continuous Trading Does Not Mean Constant Liquidity">

          The continuous nature of the global
          currency market does not guarantee
          uninterrupted access through every
          trading platform or identical liquidity
          across all currency pairs throughout
          the day.

        </Note>

      </ArticleSection>

      {/* =====================================================
          04. GLOBAL MARKET SIZE
      ====================================================== */}

      <ArticleSection
        id="market-size"
        eyebrow="Market Data & Statistics"
        title="How Large Is the Global Forex Market?"
      >

        <Paragraph>

          The foreign exchange market is one of
          the world's largest financial markets
          by transaction value.

          According to the Bank for International
          Settlements analysis published in
          December 2025, average daily turnover
          in over-the-counter foreign exchange
          markets reached approximately{" "}

          <Strong>$9.5 trillion</Strong>

          {" "}in April 2025, representing an
          increase of approximately 27% compared
          with April 2022.

        </Paragraph>

        <TurnoverChart />

        <SubHeading>

          What Does This Figure Include?

        </SubHeading>

        <Paragraph>

          The BIS survey covers a broad range
          of foreign exchange activity, including
          spot transactions, outright forwards,
          foreign exchange swaps and other
          currency-related instruments.

          It does not represent retail forex
          transactions alone, nor does it measure
          only the volume of leveraged CFD
          trading offered by online brokers.

        </Paragraph>

        <Paragraph>

          The daily turnover figure also does
          not establish how trading activity
          is distributed across individual
          hours of the day.

          It cannot independently demonstrate
          which session provides the lowest
          spreads or the highest liquidity for
          a particular currency pair.

        </Paragraph>

        <SubHeading>

          Why Are Major Financial Centres Important?

        </SubHeading>

        <Paragraph>

          The United Kingdom, United States,
          Singapore and Hong Kong occupy important
          positions within the international
          foreign exchange network.

          These centres bring together banks,
          financial institutions, liquidity
          providers and international risk
          management operations.

          Although forex traders commonly use
          four conventional session names,
          global foreign exchange activity is
          not restricted to four cities.

        </Paragraph>

        <Note title="Understanding the BIS Survey">

          BIS turnover figures measure activity
          during April of the relevant survey year.
          They should not be interpreted as fixed
          daily turnover throughout the entire year
          or as evidence that a particular trading
          hour is consistently more profitable.

        </Note>

      </ArticleSection>

      {/* =====================================================
          05. THE FOUR FOREX SESSIONS
      ====================================================== */}

      <ArticleSection
        id="trading-sessions"
        eyebrow="Global Financial Centres"
        title="What Are the Four Major Forex Trading Sessions?"
      >

        <Paragraph>

          Forex traders commonly divide the
          trading day into four major sessions
          associated with international financial
          centres.

          These periods provide a practical
          framework for understanding regional
          market activity, although they are
          conventional reference periods rather
          than formal exchange trading schedules.

        </Paragraph>

        <SessionCards />

        <SubHeading>

          Can Any Currency Pair Be Traded During Any Session?

        </SubHeading>

        <Paragraph>

          There is no general market rule preventing
          EUR/USD from trading during the Tokyo
          session or AUD/USD from trading during
          London.

          Major currency pairs can generally be
          traded throughout the available broker
          schedule, subject to instrument-specific
          trading restrictions.

        </Paragraph>

        <Paragraph>

          However, regional economic events,
          monetary policy announcements and
          institutional participation may
          influence trading activity in particular
          currencies.

          Currency pair associations are therefore
          useful for identifying potential sources
          of market activity, rather than predicting
          guaranteed price movements.

        </Paragraph>

        <BrokerShowcase
          brokers={firstBrokerGroup}
          title="Selected Forex Brokers to Compare"
        />

      </ArticleSection>

      {/* =====================================================
          06. SESSION HOURS IN UTC
      ====================================================== */}

      <ArticleSection
        id="session-hours"
        eyebrow="International Trading Schedules"
        title="Forex Trading Session Hours in UTC"
      >

        <Paragraph>

          Coordinated Universal Time, or UTC,
          provides a consistent reference for
          comparing forex sessions across
          different international markets.

          UTC itself does not change seasonally,
          but the conversion of local session
          hours into UTC may change when a
          financial centre adjusts its clocks.

        </Paragraph>

        <DataTable
          headers={[
            "Session",
            "Jan. UTC",
            "Jul. UTC",
          ]}
          compact
          rows={sessions.map((session) => [
            <CountryName
              code={session.code}
              name={session.name}
            />,
            <TimeValue>
              {session.winterUTC}
            </TimeValue>,
            <TimeValue>
              {session.summerUTC}
            </TimeValue>,
          ])}
          caption="Representative January and July session hours using the definitions in Broker Alarab's market hours tool. Transition-week schedules may differ."
        />

        <ForexSessionTimeline />

        <Paragraph>

          The timeline illustrates how the
          Sydney session crosses midnight
          in UTC before overlapping with
          the Tokyo trading session.

          European financial activity subsequently
          increases, followed by the participation
          of North American institutions and
          the overlap between London and New York.

        </Paragraph>

        <Paragraph>

          The timeline represents conventional
          trading periods rather than measured
          hourly transaction volumes.

          It does not provide real-time evidence
          of liquidity, actual trading activity
          or market volatility.

        </Paragraph>

        <Note title="Weekly Schedule Boundaries">

          Sunday opening and Friday closing
          times can interrupt portions of the
          conventional session schedule.
          A session's usual local hours do not
          override the weekly trading boundary
          or the broker's execution schedule.

        </Note>

      </ArticleSection>

      {/* =====================================================
          07. INTERNATIONAL MARKET HOURS
      ====================================================== */}

      <ArticleSection
        id="international-countries"
        eyebrow="Local Market Hours"
        title="Forex Market Opening and Closing Times by Country"
      >

        <Paragraph>

          International traders frequently
          search for forex opening and closing
          times in their own country rather than
          using New York time or UTC.

          The tables below convert the reference
          Sunday and Friday schedule into local
          time for 16 international markets.

        </Paragraph>

        <Paragraph>

          January and July are used as representative
          seasonal examples because different
          countries observe daylight saving
          time on different dates.

          These examples avoid treating the
          Northern Hemisphere summer as the
          summer season in Australia or New Zealand.

        </Paragraph>

        <SubHeading>

          Weekly Forex Market Opening Times

        </SubHeading>

        <DataTable
          headers={[
            "Country / City",
            "January",
            "July",
          ]}
          compact
          rows={internationalCountryHours.map((country) => [
            <InternationalCountryName
              code={country.code}
              name={country.name}
              city={country.city}
            />,
            <span className="font-bold text-emerald-700">

              {country.januaryOpen}

            </span>,
            <span className="font-bold text-brand-600">

              {country.julyOpen}

            </span>,
          ])}
          caption="Local opening times calculated from Sunday 17:00 New York time using representative January and July offsets. Public holidays and broker-specific schedules are excluded."
        />

        <SubHeading>

          Weekly Forex Market Closing Times

        </SubHeading>

        <DataTable
          headers={[
            "Country / City",
            "January",
            "July",
          ]}
          compact
          rows={internationalCountryHours.map((country) => [
            <InternationalCountryName
              code={country.code}
              name={country.name}
              city={country.city}
            />,
            <span className="font-bold text-[#102747]">

              {country.januaryClose}

            </span>,
            <span className="font-bold text-brand-600">

              {country.julyClose}

            </span>,
          ])}
          caption="Local closing times based on the reference Friday 17:00 New York schedule. Countries with multiple time zones are represented by the cities shown."
        />

        <SubHeading>

          Why Do Some Countries Have Different Opening Days?

        </SubHeading>

        <Paragraph>

          The weekly forex opening represents
          the same reference moment internationally,
          but different local calendar dates
          may apply.

          For example, when the market opens on
          Sunday evening in New York, the local
          date in Sydney or Singapore is normally
          already Monday.

        </Paragraph>

        <Paragraph>

          Similarly, a Friday evening close
          in North America may correspond to
          Saturday morning across Asia-Pacific
          markets.

        </Paragraph>

        <Paragraph>

          Use the{" "}

          <InternalLink href={LINKS.marketHours}>

            global market hours calculator

          </InternalLink>

          {" "}to view the schedule for the
          current or upcoming trading week
          using the selected city's actual
          time zone rules.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          08. UK, US AND CANADA
      ====================================================== */}

      <ArticleSection
        id="uk-us-canada"
        eyebrow="European and North American Markets"
        title="Forex Trading Hours in the UK, United States and Canada"
      >

        <Paragraph>

          The United Kingdom and North America
          are important centres of international
          currency trading.

          Traders in London, New York and Toronto
          may experience different local session
          timings when daylight saving transitions
          occur on different dates.

        </Paragraph>

        <SubHeading>

          Forex Sessions in UK Time — London

        </SubHeading>

        <DataTable
          headers={[
            "Session",
            "January",
            "July",
          ]}
          compact
          rows={[
            [
              <CountryName code="au" name="Sydney" />,
              <TimeValue>21:00 – 06:00</TimeValue>,
              <TimeValue>23:00 – 08:00</TimeValue>,
            ],
            [
              <CountryName code="jp" name="Tokyo" />,
              <TimeValue>00:00 – 09:00</TimeValue>,
              <TimeValue>01:00 – 10:00</TimeValue>,
            ],
            [
              <CountryName code="gb" name="London" />,
              <TimeValue>08:00 – 17:00</TimeValue>,
              <TimeValue>08:00 – 17:00</TimeValue>,
            ],
            [
              <CountryName code="us" name="New York" />,
              <TimeValue>13:00 – 22:00</TimeValue>,
              <TimeValue>13:00 – 22:00</TimeValue>,
            ],
          ]}
          caption="Representative January and July forex session hours in London. Overnight sessions extend into the following local day."
        />

        <SubHeading>

          Forex Sessions in New York and Toronto Time

        </SubHeading>

        <DataTable
          headers={[
            "Session",
            "January",
            "July",
          ]}
          compact
          rows={[
            [
              "Sydney",
              <TimeValue>16:00 – 01:00</TimeValue>,
              <TimeValue>18:00 – 03:00</TimeValue>,
            ],
            [
              "Tokyo",
              <TimeValue>19:00 – 04:00</TimeValue>,
              <TimeValue>20:00 – 05:00</TimeValue>,
            ],
            [
              "London",
              <TimeValue>03:00 – 12:00</TimeValue>,
              <TimeValue>03:00 – 12:00</TimeValue>,
            ],
            [
              "New York",
              <TimeValue>08:00 – 17:00</TimeValue>,
              <TimeValue>08:00 – 17:00</TimeValue>,
            ],
          ]}
          caption="Typical session conversions using New York and Toronto time zones. Trading hours near the weekly opening and closing are subject to market availability."
        />

        <SubHeading>

          Forex Opening Times Across US and Canadian Time Zones

        </SubHeading>

        <DataTable
          headers={[
            "Representative City",
            "Sunday Opening",
          ]}
          rows={[
            ["New York / Toronto", <TimeValue>17:00</TimeValue>],
            ["Chicago / Winnipeg", <TimeValue>16:00</TimeValue>],
            ["Denver / Calgary", <TimeValue>15:00</TimeValue>],
            ["Los Angeles / Vancouver", <TimeValue>14:00</TimeValue>],
            ["Halifax", <TimeValue>18:00</TimeValue>],
          ]}
          caption="Reference weekly opening under the usual aligned seasonal time zone rules. Individual regions may follow different daylight saving policies."
        />

        <Paragraph>

          The United States and Canada contain
          multiple time zones, so a single
          national opening time is not sufficient
          to describe the schedule for every
          trader.

          Selecting the appropriate city within
          the market hours tool provides a more
          precise local conversion.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          09. AUSTRALIA AND ASIAN MARKETS
      ====================================================== */}

      <ArticleSection
        id="asia-pacific"
        eyebrow="Asia-Pacific Markets"
        title="Forex Market Hours in Australia, Singapore and Malaysia"
      >

        <Paragraph>

          Australia and several Asian financial
          centres begin their local trading week
          on Monday morning.

          Singapore and Malaysia maintain a
          UTC+8 time zone throughout the year
          under current rules, whereas Sydney
          observes daylight saving changes
          during the Southern Hemisphere summer.

        </Paragraph>

        <SubHeading>

          Forex Trading Sessions in Australian Time — Sydney

        </SubHeading>

        <DataTable
          headers={[
            "Session",
            "January",
            "July",
          ]}
          compact
          rows={[
            [
              <CountryName code="au" name="Sydney" />,
              <TimeValue>08:00 – 17:00</TimeValue>,
              <TimeValue>08:00 – 17:00</TimeValue>,
            ],
            [
              <CountryName code="jp" name="Tokyo" />,
              <TimeValue>11:00 – 20:00</TimeValue>,
              <TimeValue>10:00 – 19:00</TimeValue>,
            ],
            [
              <CountryName code="gb" name="London" />,
              <TimeValue>19:00 – 04:00</TimeValue>,
              <TimeValue>17:00 – 02:00</TimeValue>,
            ],
            [
              <CountryName code="us" name="New York" />,
              <TimeValue>00:00 – 09:00</TimeValue>,
              <TimeValue>22:00 – 07:00</TimeValue>,
            ],
          ]}
          caption="Representative session times in Sydney. Overnight sessions may begin or end on a different local calendar date."
        />

        <SubHeading>

          Forex Sessions in Singapore and Malaysia

        </SubHeading>

        <DataTable
          headers={[
            "Session",
            "January",
            "July",
          ]}
          compact
          rows={[
            [
              "Sydney",
              <TimeValue>05:00 – 14:00</TimeValue>,
              <TimeValue>06:00 – 15:00</TimeValue>,
            ],
            [
              "Tokyo",
              <TimeValue>08:00 – 17:00</TimeValue>,
              <TimeValue>08:00 – 17:00</TimeValue>,
            ],
            [
              "London",
              <TimeValue>16:00 – 01:00</TimeValue>,
              <TimeValue>15:00 – 00:00</TimeValue>,
            ],
            [
              "New York",
              <TimeValue>21:00 – 06:00</TimeValue>,
              <TimeValue>20:00 – 05:00</TimeValue>,
            ],
          ]}
          caption="Local time in Singapore and Kuala Lumpur. Seasonal changes originate from the financial centres rather than local daylight saving changes."
        />

        <SubHeading>

          London–New York Overlap in Asia-Pacific Time

        </SubHeading>

        <DataTable
          headers={[
            "Market",
            "January",
            "July",
          ]}
          compact
          rows={[
            [
              <CountryName code="au" name="Sydney" />,
              <TimeValue>00:00 – 04:00</TimeValue>,
              <TimeValue>22:00 – 02:00</TimeValue>,
            ],
            [
              <CountryName code="sg" name="Singapore" />,
              <TimeValue>21:00 – 01:00</TimeValue>,
              <TimeValue>20:00 – 00:00</TimeValue>,
            ],
            [
              <CountryName code="my" name="Malaysia" />,
              <TimeValue>21:00 – 01:00</TimeValue>,
              <TimeValue>20:00 – 00:00</TimeValue>,
            ],
            [
              <CountryName code="jp" name="Japan" />,
              <TimeValue>22:00 – 02:00</TimeValue>,
              <TimeValue>21:00 – 01:00</TimeValue>,
            ],
          ]}
          caption="Representative overlap times during January and July. Different daylight saving transition dates may temporarily change these periods."
        />

        <Paragraph>

          International traders should distinguish
          the reference currency market schedule
          from the local rules governing access
          to leveraged forex or CFD products.

          A market being open does not establish
          that a particular product or overseas
          broker is available to residents of
          a specific jurisdiction.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          10. DAYLIGHT SAVING TIME
      ====================================================== */}

      <ArticleSection
        id="daylight-saving"
        eyebrow="International Time Zones"
        title="How Does Daylight Saving Time Affect Forex Market Hours?"
      >

        <Paragraph>

          Daylight saving time is a seasonal
          adjustment to local clocks observed
          in certain countries and regions.

          The United States, United Kingdom
          and Australia do not necessarily
          change their clocks on the same dates.

          Consequently, a financial centre's
          normal local session hours may remain
          unchanged while its converted hours
          shift for traders in other countries.

        </Paragraph>

        <DataTable
          headers={[
            "Financial Centre",
            "Standard",
            "Daylight",
          ]}
          compact
          rows={[
            [
              <CountryName code="us" name="New York" />,
              <TimeValue>UTC−5</TimeValue>,
              <TimeValue>UTC−4</TimeValue>,
            ],
            [
              <CountryName code="gb" name="London" />,
              <TimeValue>UTC+0</TimeValue>,
              <TimeValue>UTC+1</TimeValue>,
            ],
            [
              <CountryName code="au" name="Sydney" />,
              <TimeValue>UTC+10</TimeValue>,
              <TimeValue>UTC+11</TimeValue>,
            ],
            [
              <CountryName code="jp" name="Tokyo" />,
              <TimeValue>UTC+9</TimeValue>,
              "Not observed",
            ],
            [
              <CountryName code="sg" name="Singapore" />,
              <TimeValue>UTC+8</TimeValue>,
              "Not observed",
            ],
            [
              <CountryName code="my" name="Malaysia" />,
              <TimeValue>UTC+8</TimeValue>,
              "Not observed",
            ],
          ]}
        />

        <SubHeading>

          Why Does the London–New York Overlap Change?

        </SubHeading>

        <Paragraph>

          When the United States begins observing
          daylight saving time before the United
          Kingdom, the New York session shifts
          one hour earlier in UTC while London's
          UTC schedule temporarily remains unchanged.

          Under the reference session definitions
          used in this guide, the overlap can
          therefore increase from four hours
          to five hours.

        </Paragraph>

        <DataTable
          headers={[
            "Seasonal Arrangement",
            "Overlap in UTC",
          ]}
          rows={[
            [
              "Both on Standard Time",
              <TimeValue>13:00 – 17:00</TimeValue>,
            ],
            [
              "Both on Daylight Time",
              <TimeValue>12:00 – 16:00</TimeValue>,
            ],
            [
              "US Daylight / UK Standard",
              <TimeValue>12:00 – 17:00</TimeValue>,
            ],
          ]}
        />

        <Paragraph>

          Australia introduces another layer
          of seasonal variation because its
          summer occurs during the Northern
          Hemisphere winter.

          For this reason, relying on fixed
          year-round time differences can produce
          incorrect trading schedules.

          The market hours tool uses IANA time
          zone identifiers and calendar-specific
          conversion rules instead.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          11. TRADING SESSION OVERLAPS
      ====================================================== */}

      <ArticleSection
        id="session-overlap"
        eyebrow="Global Market Liquidity"
        title="What Are Forex Session Overlaps and Why Do They Matter?"
      >

        <Paragraph>

          A forex session overlap occurs when
          financial institutions in more than
          one major regional centre are active
          at the same time.

          These periods may bring together
          additional market participants,
          increase available quotes and support
          greater transaction activity in
          certain currency pairs.

        </Paragraph>

        <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

          <div className="rounded-[14px] border border-slate-200 bg-[#f5f8fc] p-4">

            <div className="flex items-center justify-center gap-3">

              <CountryFlag
                code="au"
                className="!h-[28px] !w-[42px]"
              />

              <span className="font-black text-brand-600">

                +

              </span>

              <CountryFlag
                code="jp"
                className="!h-[28px] !w-[42px]"
              />

            </div>

            <h3 className="mt-3 text-center text-[15px] font-black text-[#102747]">

              Sydney–Tokyo Overlap

            </h3>

            <p className="mt-2 text-[12px] leading-7 text-slate-600">

              Combines activity from Oceania
              and Asian financial centres.
              This period may be relevant when
              monitoring currencies associated
              with Australian and Japanese
              economic developments.

            </p>

          </div>

          <div className="rounded-[14px] border border-emerald-200 bg-emerald-50/60 p-4">

            <div className="flex items-center justify-center gap-3">

              <CountryFlag
                code="gb"
                className="!h-[28px] !w-[42px]"
              />

              <span className="font-black text-emerald-700">

                +

              </span>

              <CountryFlag
                code="us"
                className="!h-[28px] !w-[42px]"
              />

            </div>

            <h3 className="mt-3 text-center text-[15px] font-black text-[#102747]">

              London–New York Overlap

            </h3>

            <p className="mt-2 text-[12px] leading-7 text-slate-600">

              Combines European and North
              American market activity.
              Liquidity in major currency pairs
              may increase, while economic
              announcements can also produce
              substantial volatility.

            </p>

          </div>

        </div>

        <SubHeading>

          Liquidity vs Volatility

        </SubHeading>

        <Paragraph>

          Liquidity describes the ability to
          execute transactions without causing
          a disproportionately large price impact.

          Volatility refers to the magnitude and
          frequency of price movements.

          A market can experience high liquidity
          and elevated volatility simultaneously,
          particularly when participants respond
          to new economic information.

        </Paragraph>

        <DataTable
          headers={[
            "Market Condition",
            "Potential Effect",
          ]}
          rows={[
            [
              "Higher Liquidity",
              "More available quotes and potentially improved execution conditions",
            ],
            [
              "Higher Volatility",
              "Larger price movements and increased trading risk",
            ],
            [
              "Session Overlap",
              "Greater participation across financial centres",
            ],
            [
              "Unexpected Economic News",
              "Potential spread widening and slippage",
            ],
          ]}
        />

        <Paragraph>

          Higher liquidity should not be
          interpreted as evidence that prices
          will remain stable or that trading
          during a particular session will
          produce better financial outcomes.

        </Paragraph>

        <BrokerShowcase
          brokers={secondBrokerGroup}
          title="Additional Forex Brokers for Comparison"
        />

      </ArticleSection>

      {/* =====================================================
          12. BEST TIMES TO TRADE
      ====================================================== */}

      <ArticleSection
        id="best-trading-hours"
        eyebrow="Trading Time Selection"
        title="What Are the Best Times to Trade Forex Currency Pairs?"
      >

        <Paragraph>

          There is no single trading session
          that is optimal for every currency
          pair or trading strategy.

          Short-term traders may prioritise
          liquidity and execution costs,
          while others prefer less volatile
          conditions or avoid trading around
          major economic announcements.

        </Paragraph>

        <Paragraph>

          The following examples identify
          conventional periods that traders
          may consider monitoring according
          to the currencies involved.

        </Paragraph>

        <DataTable
          headers={[
            "Currency Pair",
            "Periods to Monitor",
          ]}
          rows={[
            [
              <TimeValue>EUR/USD</TimeValue>,
              "London, New York and their overlap",
            ],
            [
              <TimeValue>GBP/USD</TimeValue>,
              "London and the US session overlap",
            ],
            [
              <TimeValue>USD/JPY</TimeValue>,
              "Tokyo and New York",
            ],
            [
              <TimeValue>AUD/USD</TimeValue>,
              "Sydney, Asian markets and US activity",
            ],
            [
              <TimeValue>NZD/USD</TimeValue>,
              "Oceania and Asian financial activity",
            ],
            [
              <TimeValue>USD/CAD</TimeValue>,
              "North American trading hours",
            ],
            [
              <TimeValue>EUR/GBP</TimeValue>,
              "European financial activity",
            ],
          ]}
          caption="Qualitative monitoring examples, not backtested trading recommendations or evidence of guaranteed profitability."
        />

        <SubHeading>

          Choosing Trading Hours by Strategy

        </SubHeading>

        <DataTable
          headers={[
            "Trading Style",
            "Factors to Monitor",
          ]}
          rows={[
            [
              "Scalping",
              "Spreads, commissions and execution speed",
            ],
            [
              "Day Trading",
              "Liquidity, volatility and economic releases",
            ],
            [
              "Swing Trading",
              "Broader trends, overnight exposure and holding costs",
            ],
            [
              "News Trading",
              "Slippage, price gaps and spread widening",
            ],
          ]}
        />

        <Paragraph>

          The suitability of a trading period
          depends on the characteristics of
          the underlying strategy and the
          broker's actual execution conditions.

          Explore our{" "}

          <InternalLink href={LINKS.strategies}>

            forex trading strategies

          </InternalLink>

          {" "}for further information about
          market analysis and different approaches
          to position management.

          Strategies should be evaluated using
          realistic trading costs and appropriate
          historical data.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          13. LOW LIQUIDITY AND EXECUTION RISKS
      ====================================================== */}

      <ArticleSection
        id="low-liquidity"
        eyebrow="Execution Costs and Trading Risks"
        title="When Can Forex Trading Conditions Become More Difficult?"
      >

        <Paragraph>

          Execution costs may increase during
          periods of reduced institutional
          participation or when available buy
          and sell orders become imbalanced.

          A market being open does not mean
          that trading conditions are equally
          suitable throughout the day.

        </Paragraph>

        <SubHeading>

          1. The First Minutes of the Trading Week

        </SubHeading>

        <Paragraph>

          Available quotes may be limited at
          the beginning of the week. Political
          and economic developments during the
          weekend may also result in price gaps.

          Bid-ask spreads can therefore differ
          substantially from their usual levels.

        </Paragraph>

        <SubHeading>

          2. Daily Rollover and Maintenance Periods

        </SubHeading>

        <Paragraph>

          Many forex brokers use 5:00 PM New York
          time as an important daily trading
          boundary.

          Liquidity changes, overnight financing
          calculations and brief maintenance
          interruptions may occur around this
          period, depending on the broker and
          financial instrument.

        </Paragraph>

        <SubHeading>

          3. The Final Hours Before Friday's Close

        </SubHeading>

        <Paragraph>

          Institutional participants may reduce
          exposure before the weekend, close
          positions or adjust risk management
          arrangements.

          Available liquidity depends on the
          currency pair, prevailing market
          conditions and economic developments
          during that trading day.

        </Paragraph>

        <SubHeading>

          4. Public Holidays and Unexpected News

        </SubHeading>

        <Paragraph>

          Public holidays in major financial
          centres may reduce participation.

          Unexpected economic announcements
          can also cause liquidity providers
          to become more cautious about the
          prices and volumes they offer.

        </Paragraph>

        <DataTable
          headers={[
            "Trading Period",
            "Potential Risk",
          ]}
          rows={[
            [
              "Weekly Opening",
              "Price gaps and variable spreads",
            ],
            [
              "Daily Rollover",
              "Spread widening and possible interruptions",
            ],
            [
              "Friday Closing Hours",
              "Potentially reduced participation",
            ],
            [
              "Public Holidays",
              "Reduced liquidity and modified schedules",
            ],
            [
              "Unexpected News",
              "Slippage and rapid price movements",
            ],
          ]}
        />

        <SubHeading>

          Example: How Spreads Affect Trading Costs

        </SubHeading>

        <Paragraph>

          Consider a hypothetical EUR/USD
          trade of one standard lot in a
          US dollar-denominated account.

          Assuming a pip value of USD 10,
          changes in the bid-ask spread
          directly affect the estimated
          spread-related transaction cost.

        </Paragraph>

        <DataTable
          headers={[
            "Spread",
            "Estimated Cost",
          ]}
          rows={[
            ["0.2 pips", <TimeValue>$2</TimeValue>],
            ["0.5 pips", <TimeValue>$5</TimeValue>],
            ["1 pip", <TimeValue>$10</TimeValue>],
            ["2 pips", <TimeValue>$20</TimeValue>],
            ["3 pips", <TimeValue>$30</TimeValue>],
          ]}
          caption="Hypothetical EUR/USD standard-lot example for a USD account. Commissions, financing charges and slippage are excluded."
        />

        <Paragraph>

          Use the{" "}

          <InternalLink href={LINKS.pipCalculator}>

            pip value calculator

          </InternalLink>

          {" "}to estimate the financial value
          of currency price movements.

          You can also explore our comparison
          of{" "}

          <InternalLink href={LINKS.lowestSpread}>

            forex brokers with low spreads

          </InternalLink>

          {" "}while remembering that advertised
          minimum spreads may differ from actual
          average execution costs.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          14. ECONOMIC NEWS
      ====================================================== */}

      <ArticleSection
        id="economic-news"
        eyebrow="Economic Events"
        title="How Does Economic News Affect Forex Trading Sessions?"
      >

        <Paragraph>

          Currency prices are influenced by
          interest rate expectations, inflation,
          economic growth, employment conditions
          and monetary policy.

          When economic data differs from market
          expectations, participants may reassess
          currency valuations and adjust their
          positions rapidly.

        </Paragraph>

        <Paragraph>

          The market response depends not only
          on the published figure but also on
          previous expectations, revisions to
          earlier reports and the broader
          economic environment.

        </Paragraph>

        <DataTable
          headers={[
            "Economic Event",
            "Currencies Potentially Affected",
          ]}
          rows={[
            [
              "Federal Reserve Decisions",
              "USD and related currency pairs",
            ],
            [
              "US Consumer Price Index — CPI",
              "USD and major currency pairs",
            ],
            [
              "US Nonfarm Payrolls — NFP",
              "USD and related currencies",
            ],
            [
              "European Central Bank Decisions",
              "EUR",
            ],
            [
              "Bank of England Decisions",
              "GBP",
            ],
            [
              "Bank of Japan Decisions",
              "JPY",
            ],
            [
              "Reserve Bank of Australia Decisions",
              "AUD",
            ],
            [
              "Bank of Canada Decisions",
              "CAD",
            ],
          ]}
        />

        <SubHeading>

          Why Is the New York Session Important for Economic News?

        </SubHeading>

        <Paragraph>

          Many important US economic reports
          are released during North American
          business hours.

          Given the importance of the US dollar
          in global financial transactions,
          changes in interest rate expectations
          can affect multiple currency pairs,
          Treasury markets, equities and gold.

        </Paragraph>

        <Paragraph>

          Broker Alarab examines these relationships
          in greater detail in our research on{" "}

          <InternalLink href={LINKS.goldInflation}>

            how US inflation affects gold prices

          </InternalLink>

          {" "}and{" "}

          <InternalLink href={LINKS.goldFed}>

            how gold reacts to Federal Reserve decisions

          </InternalLink>

          .

        </Paragraph>

        <Note title="News Trading and Execution Risk">

          During major economic announcements,
          market prices may move faster than
          orders can be executed at the expected
          level. Spreads and slippage can increase,
          and the direction of the market response
          is not guaranteed.

        </Note>

      </ArticleSection>

      {/* =====================================================
          15. FOREX VS GOLD AND STOCKS
      ====================================================== */}

      <ArticleSection
        id="different-markets"
        eyebrow="Financial Instruments and Markets"
        title="Forex vs Gold and Stock Market Trading Hours"
      >

        <Paragraph>

          A single trading platform may provide
          access to currencies, gold, commodities,
          equity indices and other financial
          instruments.

          However, these products do not necessarily
          follow the same trading schedule.

          Hours depend on the underlying market,
          contract specifications, pricing sources
          and the broker providing execution.

        </Paragraph>

        <DataTable
          headers={[
            "Financial Market",
            "Trading Schedule",
          ]}
          rows={[
            [
              "Forex",
              "Approximately 24 hours a day, five days a week",
            ],
            [
              "Gold / XAUUSD",
              "Instrument-specific hours with possible daily breaks",
            ],
            [
              "US Equities",
              "Regular session: 09:30–16:00 New York time",
            ],
            [
              "Stock Indices",
              "Depends on the underlying market and contract",
            ],
            [
              "Cryptocurrencies",
              "Generally continuous, subject to platform or product restrictions",
            ],
          ]}
        />

        <SubHeading>

          Does Gold Close at the Same Time as Forex?

        </SubHeading>

        <Paragraph>

          Gold trading hours may differ from
          currency trading hours, even when
          both products are available through
          the same broker.

          Gold futures, contracts for difference
          and other gold-related instruments can
          have different opening times, daily
          interruptions and weekly closing schedules.

        </Paragraph>

        <Paragraph>

          For a more detailed explanation,
          explore our report on the{" "}

          <InternalLink href={LINKS.goldHours}>

            best time to trade gold

          </InternalLink>

          {" "}and our educational guide to{" "}

          <InternalLink href={LINKS.goldBeginners}>

            gold trading for beginners

          </InternalLink>

          .

        </Paragraph>

        <SubHeading>

          New York Forex Session vs NYSE Trading Hours

        </SubHeading>

        <DataTable
          headers={[
            "Market or Session",
            "New York Time",
          ]}
          rows={[
            [
              "New York Forex Session",
              <TimeValue>08:00 – 17:00</TimeValue>,
            ],
            [
              "NYSE Regular Session",
              <TimeValue>09:30 – 16:00</TimeValue>,
            ],
          ]}
          caption="Reference forex session hours and regular NYSE equity trading hours on ordinary trading days."
        />

        <Paragraph>

          The New York forex session describes
          a broader period of currency market
          activity.

          The New York Stock Exchange operates
          according to defined regular equity
          trading hours and official exchange
          calendars.

          These two schedules should not be
          treated as interchangeable.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          16. WEEKEND TRADING RISKS
      ====================================================== */}

      <ArticleSection
        id="weekend-risk"
        eyebrow="Risk Management"
        title="What Happens to Open Forex Trades Over the Weekend?"
      >

        <Paragraph>

          When the regular forex trading week
          ends, open positions may remain active
          under the broker's account and
          contract terms.

          However, traders may be unable to
          execute closing orders or manage
          positions in the usual way until
          the market reopens.

        </Paragraph>

        <Paragraph>

          Economic or political developments
          during the weekend can influence
          currency valuations.

          When trading resumes, the first
          available price may differ from
          the last price recorded before
          the weekly close.

          This difference is commonly referred
          to as a price gap.

        </Paragraph>

        <SubHeading>

          Hypothetical Weekend Price Gap Example

        </SubHeading>

        <DataTable
          headers={[
            "Position Detail",
            "Value",
          ]}
          rows={[
            [
              "Currency Pair",
              <TimeValue>EUR/USD</TimeValue>,
            ],
            [
              "Friday Closing Price",
              <TimeValue>1.1000</TimeValue>,
            ],
            [
              "Next Opening Price",
              <TimeValue>1.0950</TimeValue>,
            ],
            [
              "Price Gap",
              <TimeValue>50 Pips</TimeValue>,
            ],
            [
              "Position Size",
              <TimeValue>0.10 Lot</TimeValue>,
            ],
            [
              "Estimated Effect on a Long Position",
              <bdi className="font-black text-rose-700">

                −$50

              </bdi>,
            ],
          ]}
          caption="Hypothetical example for a USD-denominated account, excluding commissions, spread changes and slippage."
        />

        <Paragraph>

          If a stop-loss order is placed between
          the previous closing price and the
          next available opening price, the order
          may not be executed at its specified
          level.

          Actual execution depends on the
          available market prices, broker
          policies and whether any guaranteed
          order protections apply.

        </Paragraph>

        <SubHeading>

          Factors to Review Before the Weekend

        </SubHeading>

        <ArticleList
          items={[
            "Total open position size and financial exposure.",
            "Available margin and effective leverage.",
            "Potential economic and political developments.",
            "Stop-loss execution conditions.",
            "Possible spread changes when trading resumes.",
            "Overnight financing and position holding costs.",
          ]}
        />

        <Paragraph>

          Broker Alarab provides a{" "}

          <InternalLink href={LINKS.riskCalculator}>

            risk management calculator

          </InternalLink>

          {" "}and a{" "}

          <InternalLink href={LINKS.marginCalculator}>

            margin calculator

          </InternalLink>

          {" "}to help traders estimate position
          exposure and margin requirements.

          Calculations are illustrative and
          cannot eliminate the risk of losses
          caused by price gaps or unexpected
          execution conditions.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          17. PUBLIC HOLIDAYS
      ====================================================== */}

      <ArticleSection
        id="holidays"
        eyebrow="Holidays and Exceptional Closures"
        title="Is the Forex Market Open During Public Holidays?"
      >

        <Paragraph>

          Because currency trading takes place
          across international financial centres,
          a public holiday in one country does
          not necessarily close the entire
          foreign exchange market.

          Nevertheless, holidays can affect
          institutional participation, available
          liquidity and broker execution schedules.

        </Paragraph>

        <DataTable
          headers={[
            "Holiday or Event",
            "Potential Market Effect",
          ]}
          rows={[
            [
              "Christmas",
              "Closures or shortened hours at many brokers",
            ],
            [
              "New Year's Day",
              "Modified schedules and reduced participation",
            ],
            [
              "Good Friday",
              "Instrument-specific trading hour changes",
            ],
            [
              "US Federal Holidays",
              "Changes in North American market participation",
            ],
            [
              "UK Bank Holidays",
              "Potentially reduced London market participation",
            ],
            [
              "Regional Asian Holidays",
              "Changes in local liquidity and financial activity",
            ],
          ]}
        />

        <Paragraph>

          Some currency instruments may remain
          available when particular stock
          exchanges, commodity contracts or
          other products are closed.

          Traders should therefore consult
          the official holiday schedule of
          their broker rather than assuming
          the standard weekly timetable applies.

        </Paragraph>

        <Note title="Market Hours Tool Limitations">

          Broker Alarab's market hours tool
          calculates regular trading schedules
          using local time zone rules.

          The current version does not incorporate
          public holiday calendars, early market
          closures or exceptional trading
          interruptions.

        </Note>

      </ArticleSection>

      {/* =====================================================
          18. MARKET HOURS TOOL
      ====================================================== */}

      <ArticleSection
        id="market-hours-tool"
        eyebrow="Broker Alarab Trading Tools"
        title="How Can You Check if the Forex Market Is Open Now?"
      >

        <Paragraph>

          The{" "}

          <InternalLink href={LINKS.marketHours}>

            Broker Alarab Global Market Hours Tool

          </InternalLink>

          {" "}provides scheduled forex market
          status, international trading session
          hours and opening or closing countdowns
          in the visitor's selected time zone.

        </Paragraph>

        <Paragraph>

          The tool helps address the limitations
          of static trading hour tables by
          calculating time zone conversions
          using the relevant calendar date
          and available daylight saving rules.

        </Paragraph>

        <div className="!my-6 grid grid-cols-1 gap-2 sm:grid-cols-2">

          {[
            {
              title: "Automatic Local Time",
              text:
                "Detects the time zone configured in the visitor's browser.",
            },
            {
              title: "Country Selection",
              text:
                "Allows visitors to select another country or representative city.",
            },
            {
              title: "Scheduled Market Status",
              text:
                "Displays whether forex is open or closed according to the reference weekly schedule.",
            },
            {
              title: "Live Countdowns",
              text:
                "Shows the time remaining until the next scheduled market event.",
            },
            {
              title: "Global Trading Sessions",
              text:
                "Tracks conventional Sydney, Tokyo, London and New York sessions.",
            },
            {
              title: "Daily Market Timeline",
              text:
                "Visualises trading periods and the London–New York overlap.",
            },
          ].map((item, index) => (

            <div
              key={item.title}
              className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#f7faff] p-3"
            >

              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#e7effb] text-[11px] font-black text-brand-600">

                {String(index + 1).padStart(2, "0")}

              </span>

              <div>

                <h4 className="text-[13px] font-black text-[#102747]">

                  {item.title}

                </h4>

                <p className="mt-1 text-[11px] leading-6 text-slate-500">

                  {item.text}

                </p>

              </div>

            </div>

          ))}

        </div>

        <MarketHoursCTA />

        <Paragraph>

          The tool reads the time zone configured
          in the browser or device and does not
          require access to the visitor's precise
          geographical location.

          Market status is derived from regular
          schedules rather than a direct
          connection to broker execution systems.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          19. CHOOSING A FOREX BROKER
      ====================================================== */}

      <ArticleSection
        id="forex-brokers"
        eyebrow="Forex Broker Selection"
        title="How to Choose a Forex Broker for Your Trading Hours"
      >

        <Paragraph>

          Access to the forex market throughout
          the trading week should not be the
          only consideration when choosing a
          trading provider.

          Brokers differ in execution arrangements,
          spreads, commissions, financing costs,
          product availability, account conditions
          and regulatory permissions.

        </Paragraph>

        <Paragraph>

          Traders should evaluate the actual
          trading hours of their intended
          instruments and consider execution
          conditions during the periods most
          relevant to their trading approach.

        </Paragraph>

        <ArticleList
          items={[
            "Verify the regulated legal entity that will hold your account.",
            "Review instrument specifications and available trading hours.",
            "Compare actual spreads, commissions and execution costs.",
            "Check daily rollover and platform maintenance periods.",
            "Understand financing costs for overnight positions.",
            "Review order execution and slippage policies.",
            "Confirm that the broker accepts residents of your country.",
            "Understand leverage limits and applicable investor protections.",
          ]}
        />

        <SubHeading>

          Regulatory Considerations for International Traders

        </SubHeading>

        <Paragraph>

          Retail forex and CFD regulations
          differ significantly between jurisdictions.

          A broker operating under an international
          brand may offer different services
          through different legal entities.

          Regulatory permissions held in one
          country do not automatically authorise
          the same broker to serve clients in
          every other jurisdiction.

        </Paragraph>

        <DataTable
          headers={[
            "Jurisdiction",
            "Regulatory Reference",
          ]}
          rows={[
            [
              <CountryName code="gb" name="United Kingdom" />,
              <InternalLink href={LINKS.fca}>

                Financial Conduct Authority — FCA

              </InternalLink>,
            ],
            [
              <CountryName code="au" name="Australia" />,
              <InternalLink href={LINKS.asic}>

                Australian Securities and Investments Commission — ASIC

              </InternalLink>,
            ],
            [
              <CountryName code="ca" name="Canada" />,
              <InternalLink href={LINKS.ciro}>

                CIRO and applicable provincial regulators

              </InternalLink>,
            ],
            [
              <CountryName code="us" name="United States" />,
              <InternalLink href={LINKS.nfa}>

                CFTC / National Futures Association — NFA

              </InternalLink>,
            ],
            [
              <CountryName code="sg" name="Singapore" />,
              "Monetary Authority of Singapore — MAS",
            ],
          ]}
          caption="Regulatory references for selected international markets. Product permissions and account eligibility must be checked separately."
        />

        <Paragraph>

          In particular, residents of the United
          States should not assume that overseas
          CFD platforms are authorised to offer
          the same products available to traders
          in the UK or Australia.

          Canadian residents should also check
          the requirements applicable to their
          province and the dealer serving their
          account.

        </Paragraph>

        <div className="!my-6 grid grid-cols-1 gap-2 sm:grid-cols-2">

          {[
            {
              title: "Forex Broker Reviews",
              href: LINKS.brokers,
              description:
                "Explore broker evaluations and trading conditions.",
            },
            {
              title: "Compare Forex Brokers",
              href: LINKS.compare,
              description:
                "Compare regulatory and trading-related features.",
            },
            {
              title: "Compare Trading Accounts",
              href: LINKS.compareAccounts,
              description:
                "Evaluate differences between forex account types.",
            },
            {
              title: "Verify Broker Licences",
              href: LINKS.licenses,
              description:
                "Review regulatory authorities and broker licence information.",
            },
          ].map((item) => (

            <Link
              key={item.href}
              href={item.href}
              className="group rounded-[13px] border border-blue-100 bg-[#f3f7fd] p-3 transition hover:border-blue-300"
            >

              <h4 className="flex items-center justify-between gap-2 text-[13px] font-black leading-6 text-[#102747] group-hover:text-brand-600">

                {item.title}

                <span
                  aria-hidden="true"
                  className="shrink-0 text-brand-600"
                >

                  →

                </span>

              </h4>

              <p className="mt-1 text-[11px] leading-6 text-slate-500">

                {item.description}

              </p>

            </Link>

          ))}

        </div>

        <Paragraph>

          Before depositing funds with an
          unfamiliar provider, review our guide
          on{" "}

          <InternalLink href={LINKS.scamBrokers}>

            how to identify forex broker scams

          </InternalLink>

          {" "}and independently verify the
          broker's regulatory status, legal
          identity, official website and
          withdrawal conditions.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          20. EDITORIAL CONCLUSION
      ====================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="Report Conclusion"
        title="Broker Alarab's Conclusion on Forex Trading Hours"
      >

        <Paragraph>

          The international structure of the
          forex market allows currency trading
          activity to continue throughout most
          hours of the working week.

          However, extended trading availability
          does not mean that liquidity, volatility
          and execution costs remain consistent
          across different sessions.

        </Paragraph>

        <Paragraph>

          Trading conditions depend on market
          participation, economic developments,
          the underlying financial instrument
          and the broker's execution arrangements.

          Understanding global market hours
          can help traders organise their
          schedules, monitor economic events
          and assess potential execution risks.

        </Paragraph>

        <div className="!my-6 rounded-[16px] border border-blue-100 bg-[#f0f6ff] p-4 sm:p-5">

          <h3 className="mb-3 text-[16px] font-black text-[#102747]">

            Key Points to Remember

          </h3>

          <ArticleList
            items={[
              "The reference weekly forex opening is Sunday at 17:00 New York time.",
              "The conventional weekly closing is Friday at 17:00 New York time.",
              "Local trading times vary according to international time zones and daylight saving rules.",
              "Forex sessions are conventional activity periods, not centralised exchange sessions.",
              "London and New York overlap during an important period of international market activity.",
              "Higher liquidity and volatility do not guarantee profitable trading.",
              "Always confirm the actual trading schedule and product permissions of your broker.",
            ]}
          />

        </div>

        <SubHeading>

          Related Market Research and Trading Guides

        </SubHeading>

        <RelatedArticleLinks />

      </ArticleSection>

      {/* =====================================================
          21. FREQUENTLY ASKED QUESTIONS
      ====================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Forex Market Opening and Closing Times FAQ"
      >

        <Paragraph>

          Find answers to frequently asked
          questions about forex opening and
          closing times, international trading
          sessions, daylight saving changes
          and local trading schedules.

        </Paragraph>

        <div className="!my-6 rounded-[16px] border border-slate-200 bg-[#fcfdff] p-3 sm:p-6">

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
          22. METHODOLOGY AND SOURCES
      ====================================================== */}

      <ArticleSection
        id="sources"
        eyebrow="Research Methodology and Transparency"
        title="Article Methodology and Reference Sources"
      >

        <Paragraph>

          This report was prepared by the
          Broker Alarab editorial team using
          economic research, market schedule
          references and international time
          zone information.

          The methodology distinguishes between
          conventional weekly forex hours,
          regional periods of financial activity
          and official equity exchange schedules.

        </Paragraph>

        <ArticleList
          items={[
            "Using Sunday and Friday at 17:00 New York time as conventional weekly forex boundaries.",
            "Converting international market hours using representative January and July time zone offsets.",
            "Applying the same conventional session definitions used in Broker Alarab's market hours tool.",
            "Using revised BIS foreign exchange turnover figures published in December 2025.",
            "Providing hypothetical trading cost and price gap examples for educational purposes.",
            "Distinguishing scheduled market hours from measured liquidity, real-time market feeds and backtested strategy results.",
          ]}
        />

        <SubHeading>

          Official Sources and References

        </SubHeading>

        <ArticleSources />

        <div className="!mt-7 rounded-[13px] border border-amber-100 bg-amber-50/60 p-4 sm:p-5">

          <p className="text-[12px] leading-7 text-slate-600 sm:text-[13px]">

            <strong className="text-[#102747]">

              Risk Disclaimer:

            </strong>

            {" "}This report is provided for
            research and educational purposes
            only and does not constitute
            investment advice or a recommendation
            to buy or sell currencies or other
            financial instruments.

            Trading leveraged financial products
            involves a significant risk of loss.
            Trading hours, execution conditions
            and product availability vary
            between brokers and jurisdictions.

            The market hours tool does not
            provide a direct connection to
            broker execution systems.

            Broker Alarab may receive compensation
            through certain commercial referral
            links displayed on the website.

          </p>

        </div>

      </ArticleSection>

    </ArticleLayout>

  );
}

/* ================= END ARTICLE ================= */