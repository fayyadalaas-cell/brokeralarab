
import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Clock3,
  Globe2,
  ArrowRight,
  ExternalLink,
  ChartNoAxesCombined,
  Landmark,
  CalendarDays,
  Timer,
  ArrowLeftRight,
  ShieldCheck,
  TrendingUp,
  Moon,
  Sun,
  CheckCircle2,
  AlertTriangle,
  Info,
  BarChart3,
  Building2,
  Layers3,
  BookOpen,
  DollarSign,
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
   ENGLISH ARTICLE — US STOCK MARKET HOURS
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "us-stock-market-hours";

const HERO_IMAGE =
  "/articles/us-stock-market-hours.webp";

const CATEGORY = "Markets & Economy";

const CATEGORY_HREF = "/en/articles";

/* =========================================================
   ARTICLE INFORMATION
========================================================= */

const ARTICLE = {
  title:
    "US Stock Market Opening and Closing Hours",

  seoTitle:
    "US Stock Market Hours: Opening and Closing Times",

  titleMain:
    "US Stock Market",

  titleHighlight:
    "Opening and Closing Hours",

  description:
    "Find US stock market opening and closing times in Malaysia, Indonesia, Thailand, Singapore, the UK and South Africa. Explore NYSE and Nasdaq hours, pre-market, overnight trading and market holidays.",

  subcategory:
    "Markets & Economy",

  articleType:
    "Financial Market Trading Hours Guide",

  breadcrumb:
    "US Stock Market Hours",

  author:
    "Broker Alarab Editorial Team",

  published:
    "2026-12-10",

  modified:
    "2026-12-10",

  heroAlt:
    "US stock market opening and closing hours for the New York Stock Exchange and Nasdaq",

  heroCaption:
    "US equity trading hours include regular market sessions and extended trading sessions, with local opening times varying across international time zones.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers: "/en/brokers",

  compare: "/en/compare",

  compareAccounts: "/en/compare-accounts",

  bestBrokers: "/en/best-brokers",

  lowestSpread: "/en/lowest-spread-brokers",

  licenses: "/en/licenses",

  tools: "/en/tools",

  learnTrading: "/en/learn-trading",

  marketHours:
    "/en/tools/market-hours",

  economicCalendar:
    "/en/tools/economic-calendar",

  fed:
    "/en/interest-rates/fed",

  interestRates:
    "/en/interest-rates",

  londonSession:
    "/en/articles/london-forex-session",

  forexMarketHours:
    "/en/articles/forex-market-hours",

  chooseBroker:
    "/en/articles/how-to-choose-forex-broker",

  startingCapital:
    "/en/articles/how-much-money-to-start-forex-trading",

  opec:
    "/en/articles/how-opec-decisions-affect-oil-prices",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const sources = [
  {
    title:
      "New York Stock Exchange — Holidays and Trading Hours",

    url:
      "https://www.nyse.com/trade/hours-calendars",
  },
  {
    title:
      "Nasdaq — Stock Market Holiday Schedule",

    url:
      "https://www.nasdaq.com/market-activity/stock-market-holiday-schedule",
  },
  {
    title:
      "Nasdaq — 23/5 Trading Information Hub",

    url:
      "https://www.nasdaq.com/23-5-trading",
  },
  {
    title:
      "NYSE Arca — Extended Hours Trading",

    url:
      "https://www.nyse.com/trade/equities/extended-hours-trading",
  },
  {
    title:
      "Federal Reserve — Monetary Policy",

    url:
      "https://www.federalreserve.gov/monetarypolicy.htm",
  },
  {
    title:
      "National Institute of Standards and Technology — Daylight Saving Time",

    url:
      "https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst",
  },
];

/* =========================================================
   BROKER GROUPS
   SIX DIFFERENT BROKERS — NO DUPLICATES
========================================================= */

const BROKER_GROUP_ONE = [
  {
    name: "Capital.com",
    aliases: [
      "capital",
      "capital-com",
      "capital.com",
      "capitalcom",
    ],
  },
  {
    name: "Exness",
    aliases: ["exness"],
  },
  {
    name: "XS",
    aliases: [
      "xs",
      "xs-com",
      "xscom",
    ],
  },
];

const BROKER_GROUP_TWO = [
  {
    name: "IC Markets",
    aliases: [
      "ic-markets",
      "icmarkets",
      "ic-markets-global",
    ],
  },
  {
    name: "Pepperstone",
    aliases: ["pepperstone"],
  },
  {
    name: "OneRoyal",
    aliases: [
      "oneroyal",
      "one-royal",
      "royal",
    ],
  },
];

/* =========================================================
   TYPES
========================================================= */

type Broker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

type BrokerSelection = {
  name: string;
  aliases: string[];
};

type PreparedBroker = Broker & {
  displayName: string;
};

/* =========================================================
   DATA HELPERS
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

function selectBrokerGroup(
  brokers: Broker[],
  group: BrokerSelection[]
): PreparedBroker[] {

  return group.map((item) => {

    const broker = brokers.find((broker) => {

      const slug =
        normalizeName(broker.slug);

      const nameEn =
        normalizeName(broker.name_en);

      const name =
        normalizeName(broker.name);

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

    if (!broker) return null;

    return {
      ...broker,
      displayName: item.name,
    };

  }).filter(
    (broker): broker is PreparedBroker =>
      broker !== null
  );
}

/* =========================================================
   FETCH BROKERS — SINGLE DATABASE REQUEST
========================================================= */

async function getBrokerGroups(): Promise<{
  firstGroup: PreparedBroker[];
  secondGroup: PreparedBroker[];
}> {

  try {

    const supabase =
      await createClient();

    const { data, error } =
      await supabase
        .from("brokers")
        .select(`
          slug,
          name,
          name_en,
          logo,
          rating,
          real_account_url
        `)
        .eq(
          "publication_status",
          "published"
        )
        .eq(
          "is_full_review",
          true
        );

    if (error) {

      console.error(
        "[US Stock Market Hours EN] Broker query:",
        error.message
      );

      return {
        firstGroup: [],
        secondGroup: [],
      };
    }

    const brokers =
      (data ?? []) as Broker[];

    const firstGroup =
      selectBrokerGroup(
        brokers,
        BROKER_GROUP_ONE
      );

    const firstSlugs =
      new Set(
        firstGroup.map(
          (broker) => broker.slug
        )
      );

    const secondGroup =
      selectBrokerGroup(
        brokers,
        BROKER_GROUP_TWO
      ).filter(
        (broker) =>
          !firstSlugs.has(broker.slug)
      );

    return {
      firstGroup,
      secondGroup,
    };

  } catch (error) {

    console.error(
      "[US Stock Market Hours EN] Request failed:",
      error
    );

    return {
      firstGroup: [],
      secondGroup: [],
    };
  }
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "What time does the US stock market open and close?",

    answer:
      "The regular trading session of the New York Stock Exchange and Nasdaq runs from 9:30 AM to 4:00 PM Eastern Time, Monday through Friday, excluding exchange holidays and scheduled early closures.",
  },
  {
    question:
      "What time does the US stock market open in Malaysia?",

    answer:
      "The US stock market opens at 9:30 PM Malaysia Time during US daylight saving time and at 10:30 PM during US standard time. The regular session closes at 4:00 AM or 5:00 AM the following day, respectively.",
  },
  {
    question:
      "What time does the US stock market open in Indonesia?",

    answer:
      "In Jakarta and other areas using Western Indonesian Time (WIB), the regular US stock market session opens at 8:30 PM during US daylight saving time and at 9:30 PM during US standard time. Opening times in Central and Eastern Indonesia are one and two hours later, respectively.",
  },
  {
    question:
      "What time does the US stock market open in Thailand?",

    answer:
      "The regular US equity session opens at 8:30 PM Thailand time during US daylight saving time and at 9:30 PM during US standard time. It closes at 3:00 AM or 4:00 AM the following day, respectively.",
  },
  {
    question:
      "What time does the US stock market open in Singapore?",

    answer:
      "The US stock market opens at 9:30 PM Singapore Time during US daylight saving time and 10:30 PM during US standard time. The regular session closes at 4:00 AM or 5:00 AM the following morning.",
  },
  {
    question:
      "What time does the US stock market open in the UK?",

    answer:
      "The US stock market normally opens at 2:30 PM UK time and closes at 9:00 PM. During the short periods when US and UK daylight saving schedules differ, the regular session opens at 1:30 PM and closes at 8:00 PM UK time.",
  },
  {
    question:
      "What time does the US stock market open in South Africa?",

    answer:
      "The regular US stock market session opens at 3:30 PM South African Standard Time during US daylight saving time and at 4:30 PM during US standard time. It closes at 10:00 PM or 11:00 PM, respectively.",
  },
  {
    question:
      "How many hours is the US stock market open each day?",

    answer:
      "The regular US stock market session lasts six and a half hours. Selected US equity exchanges have also introduced extended schedules that allow eligible securities to trade for up to 23 hours per trading day.",
  },
  {
    question:
      "Is the US stock market open 24 hours a day?",

    answer:
      "Not exactly. Nasdaq and NYSE Arca introduced 23-hour trading schedules on December 6, 2026. These schedules include a daily one-hour operational pause and do not mean that every US exchange, security or broker provides continuous access.",
  },
  {
    question:
      "What are the US stock market pre-market hours?",

    answer:
      "On exchanges offering the full early trading session, pre-market trading may run from 4:00 AM to 9:30 AM Eastern Time. Individual brokers may provide access to only part of this period.",
  },
  {
    question:
      "What are the US stock market after-hours trading times?",

    answer:
      "After-hours trading generally follows the regular session from 4:00 PM to 8:00 PM Eastern Time on participating markets. Overnight sessions may also be available through supported exchanges and brokers.",
  },
  {
    question:
      "Is the US stock market open on Saturdays and Sundays?",

    answer:
      "The regular equity trading session is closed on Saturdays and Sundays. Under the extended 23/5 schedule, eligible overnight trading may begin on Sunday evening in New York for the Monday trading day, subject to holiday schedules.",
  },
  {
    question:
      "Do Nasdaq and the NYSE have the same trading hours?",

    answer:
      "Both exchanges share regular equity trading hours from 9:30 AM to 4:00 PM Eastern Time. Extended trading schedules and operating procedures can differ across exchanges and venues.",
  },
  {
    question:
      "Is the US stock market open on public holidays?",

    answer:
      "US stock exchanges close on designated market holidays, which do not necessarily include every federal public holiday. Certain trading days also have a scheduled early close at 1:00 PM Eastern Time.",
  },
  {
    question:
      "Are US stock index CFD trading hours the same as stock market hours?",

    answer:
      "Not necessarily. Index CFDs and futures may follow different trading schedules from the underlying cash equity market. Traders should check the contract specifications and holiday notices published by their broker.",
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
    "US Stock Market Hours",
    "Stock Market Opening Times",
    "NYSE",
    "Nasdaq",
    "US Stock Market Holidays",
    "Extended Hours Trading",
    "Overnight Stock Trading",
    "US Stock Indices",
    "International Trading Hours",
  ],

  keywords: [
    "US stock market hours",
    "US stock market opening hours",
    "US stock market closing time",
    "what time does the US stock market open",
    "what time does the US stock market close",
    "US stock market trading hours",
    "US stock market hours today",
    "US market opening time",
    "Wall Street opening hours",
    "New York Stock Exchange trading hours",
    "NYSE opening and closing time",
    "Nasdaq trading hours",
    "Nasdaq market opening time",
    "US stock market hours Malaysia",
    "US stock market opening time Malaysia",
    "US market opening time Malaysia",
    "US stock market hours Indonesia",
    "US market opening time Indonesia",
    "US stock market opening time Jakarta",
    "US stock market hours WIB",
    "US stock market hours Bali",
    "US stock market hours Thailand",
    "US market opening time Thailand",
    "US stock market hours Singapore",
    "US market opening time Singapore",
    "US stock market opening time UK",
    "US stock market hours UK time",
    "US stock market hours South Africa",
    "US stock market opening time SAST",
    "US stock market hours EST",
    "US stock market hours EDT",
    "US stock market pre-market hours",
    "US stock market after hours trading",
    "US stock market overnight trading",
    "23 hour stock market trading",
    "Nasdaq 23/5 trading hours",
    "NYSE Arca overnight trading",
    "US stock market holidays 2027",
    "US stock market early closing days",
    "US stock exchange holiday calendar",
    "US stock market daylight saving time",
    "US index CFD trading hours",
    "S&P 500 trading hours",
    "Nasdaq 100 trading hours",
    "Dow Jones trading hours",
    "US stock market vs forex trading hours",
    "US stock market hours Asia",
    "US stock market hours Southeast Asia",
  ],

  about: [
    {
      "@type": "Organization",
      name: "New York Stock Exchange",
      url: "https://www.nyse.com/",
    },
    {
      "@type": "Organization",
      name: "Nasdaq",
      url: "https://www.nasdaq.com/",
    },
    {
      "@type": "Thing",
      name: "US Stock Market Trading Hours",
    },
    {
      "@type": "Thing",
      name: "Extended Hours Trading",
    },
    {
      "@type": "Thing",
      name: "Stock Market Holidays",
    },
    {
      "@type": "Thing",
      name: "Daylight Saving Time",
    },
    {
      "@type": "Thing",
      name: "Stock Market Indices",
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
    id: "us-market-opening-hours",
    label: "What Time Does the US Stock Market Open?",
  },
  {
    id: "international-market-hours",
    label: "US Stock Market Hours by Country",
  },
  {
    id: "daylight-saving-time",
    label: "US Daylight Saving Time and Trading Hours",
  },
  {
    id: "nyse-vs-nasdaq",
    label: "NYSE vs Nasdaq Trading Hours",
  },
  {
    id: "us-stock-trading-brokers",
    label: "US Stock and Index Trading Brokers",
  },
  {
    id: "extended-trading-hours",
    label: "Pre-Market and After-Hours Trading",
  },
  {
    id: "23-hour-trading",
    label: "23-Hour US Stock Market Trading",
  },
  {
    id: "us-stock-market-holidays",
    label: "US Stock Market Holidays 2027",
  },
  {
    id: "us-stock-market-indices",
    label: "Major US Stock Market Indices",
  },
  {
    id: "stock-market-vs-forex",
    label: "US Stock Market vs Forex Trading Hours",
  },
  {
    id: "global-market-hours",
    label: "Global Forex Market Hours",
  },
  {
    id: "economic-news",
    label: "Economic Events That Affect US Stocks",
  },
  {
    id: "market-activity",
    label: "When Is the US Stock Market Most Active?",
  },
  {
    id: "stocks-vs-cfds",
    label: "Real Stocks vs Stock CFDs",
  },
  {
    id: "compare-trading-brokers",
    label: "Compare US Index Trading Brokers",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
  {
    id: "conclusion",
    label: "Conclusion",
  },
  {
    id: "sources",
    label: "Official Sources",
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
   COUNTRY FLAG
========================================================= */

function CountryFlag({
  code,
  name,
}: {
  code: string;
  name: string;
}) {
  return (
    <img
      src={`https://flagcdn.com/${code}.svg`}
      alt={`${name} flag`}
      width={32}
      height={22}
      loading="lazy"
      className="!m-0 !inline-block !h-[17px] !w-[25px] !max-w-none shrink-0 !rounded-[3px] object-contain shadow-sm sm:!h-[22px] sm:!w-[32px]"
    />
  );
}

/* =========================================================
   NUMERIC VALUE
========================================================= */

function Value({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <bdi
      dir="ltr"
      className="font-black tabular-nums text-[#176ac8]"
    >
      {children}
    </bdi>
  );
}

/* =========================================================
   RESPONSIVE DATA TABLE
   DESKTOP TABLE + OPTIONAL MOBILE CARDS
========================================================= */

function DataTable({
  headers,
  rows,
  widths,
  caption,
  mobileCards = false,
}: {
  headers: string[];
  rows: ReactNode[][];
  widths?: string[];
  caption?: string;
  mobileCards?: boolean;
}) {

  return (
    <figure className="!my-6 mx-auto w-full min-w-0">

      <div className="w-full overflow-hidden rounded-[14px] border border-[#dce6ef] bg-white">

        {/* DESKTOP TABLE */}

        <div className={mobileCards ? "hidden sm:block" : ""}>

          <table
            dir="ltr"
            className="!m-0 !w-full !min-w-0 !table-fixed border-collapse !text-center"
          >

            <thead>

              <tr className="bg-[#102747]">

                {headers.map((header, index) => (

                  <th
                    key={index}
                    scope="col"
                    style={{
                      width: widths?.[index],
                    }}
                    className="!border-0 break-words px-1.5 py-3 !text-center align-middle text-[10px] font-black !leading-5 !text-white sm:px-3 sm:py-3.5 sm:text-[13px] sm:!leading-6"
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
                  className="border-b border-[#e4ebf2] last:border-b-0 odd:bg-white even:bg-[#f5f8fc]"
                >

                  {row.map((cell, cellIndex) => (

                    <td
                      key={cellIndex}
                      className={`!border-0 break-words px-1.5 py-3 !text-center align-middle text-[11px] !leading-6 sm:px-3 sm:py-3.5 sm:text-[13px] ${
                        cellIndex === 0
                          ? "font-bold text-[#102747]"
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

        {/* MOBILE CARD VERSION */}

        {mobileCards && (

          <div
            dir="ltr"
            className="divide-y divide-[#dce6ef] sm:hidden"
          >

            {rows.map((row, rowIndex) => (

              <div
                key={rowIndex}
                className={`p-3.5 ${
                  rowIndex % 2
                    ? "bg-[#f5f8fc]"
                    : "bg-white"
                }`}
              >

                <div className="mb-3 text-[13px] font-black !leading-5 text-[#102747]">
                  {row[0]}
                </div>

                <div className={`grid gap-2 ${
                  row.length === 3
                    ? "grid-cols-2"
                    : "grid-cols-1"
                }`}>

                  {row.slice(1).map((cell, index) => (

                    <div
                      key={index}
                      className="min-w-0 rounded-lg border border-[#dce6ef] bg-white p-2.5"
                    >

                      <div className="mb-1 text-[10px] font-bold !leading-5 text-slate-500">
                        {headers[index + 1]}
                      </div>

                      <div className="break-words text-[12px] !leading-6 text-[#102747]">
                        {cell}
                      </div>

                    </div>

                  ))}

                </div>

              </div>

            ))}

          </div>

        )}

        {caption && (

          <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 !text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">
            {caption}
          </figcaption>

        )}

      </div>

    </figure>
  );
}

/* =========================================================
   US STOCK MARKET OVERVIEW
========================================================= */

function USMarketOverview() {

  return (
    <figure
      dir="ltr"
      className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 bg-[#102747] p-4 sm:p-5">

        <img
          src="https://flagcdn.com/us.svg"
          alt="United States flag"
          width={52}
          height={35}
          className="!m-0 !h-[31px] !w-[48px] !max-w-none shrink-0 rounded-md object-cover"
        />

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[17px] font-black !leading-6 !text-white sm:text-[23px]">
            US Stock Market Hours
          </h3>

          <div className="mt-1 text-[10px] leading-5 text-slate-300 sm:text-[12px]">
            NYSE &amp; Nasdaq — Regular Trading Session
          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-3 bg-[#f5f8fc] p-3 sm:p-5">

        <div className="flex min-w-0 flex-col items-center rounded-xl border border-blue-100 bg-white p-3 text-center sm:p-5">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-[#14876b]">

            <Clock3 size={24} />

          </div>

          <div className="mt-3 flex min-h-[36px] items-center justify-center text-[12px] font-bold !leading-5 text-slate-500 sm:min-h-0 sm:text-[14px]">
            Market Open
          </div>

          <div className="mt-2 text-[34px] font-black !leading-none tabular-nums text-[#176ac8] sm:text-[48px]">
            09:30
          </div>

          <div className="mt-2 text-[13px] font-black text-[#102747]">
            AM
          </div>

          <div className="mt-2 text-[10px] font-bold leading-5 text-slate-500 sm:text-[12px]">
            New York Time
          </div>

        </div>

        <div className="flex min-w-0 flex-col items-center rounded-xl border border-blue-100 bg-white p-3 text-center sm:p-5">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">

            <Timer size={24} />

          </div>

          <div className="mt-3 flex min-h-[36px] items-center justify-center text-[12px] font-bold !leading-5 text-slate-500 sm:min-h-0 sm:text-[14px]">
            Market Close
          </div>

          <div className="mt-2 text-[34px] font-black !leading-none tabular-nums text-[#176ac8] sm:text-[48px]">
            04:00
          </div>

          <div className="mt-2 text-[13px] font-black text-[#102747]">
            PM
          </div>

          <div className="mt-2 text-[10px] font-bold leading-5 text-slate-500 sm:text-[12px]">
            New York Time
          </div>

        </div>

      </div>

      <div className="grid grid-cols-3 divide-x divide-[#dce6ef] border-t border-[#dce6ef]">

        {[
          {
            label: "Session Length",
            value: "6.5 Hours",
          },
          {
            label: "Trading Days",
            value: "Mon – Fri",
          },
          {
            label: "Time Zone",
            value: "EST / EDT",
          },
        ].map((item) => (

          <div
            key={item.label}
            className="flex min-w-0 flex-col items-center justify-center px-1 py-3 text-center sm:px-4 sm:py-4"
          >

            <div className="text-[10px] font-bold !leading-5 text-slate-500 sm:text-[12px]">
              {item.label}
            </div>

            <div className="mt-1 text-[11px] font-black !leading-5 text-[#102747] sm:text-[15px]">
              {item.value}
            </div>

          </div>

        ))}

      </div>

      <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 !text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">
        Regular equity trading hours, excluding
        exchange holidays and scheduled early
        closing days. Extended trading sessions
        are separate from the regular market session.
      </figcaption>

    </figure>
  );
}

/* =========================================================
   INTERNATIONAL STOCK MARKET HOURS
   SOUTHEAST ASIA + GLOBAL MARKETS
========================================================= */

const COUNTRY_HOURS = [
  {
    name: "United States — New York",
    region: "Eastern Time — EDT / EST",
    code: "us",
    summer: "09:30 – 16:00",
    winter: "09:30 – 16:00",
  },
  {
    name: "United States — Chicago",
    region: "Central Time — CDT / CST",
    code: "us",
    summer: "08:30 – 15:00",
    winter: "08:30 – 15:00",
  },
  {
    name: "United States — Denver",
    region: "Mountain Time — MDT / MST",
    code: "us",
    summer: "07:30 – 14:00",
    winter: "07:30 – 14:00",
  },
  {
    name: "United States — Los Angeles",
    region: "Pacific Time — PDT / PST",
    code: "us",
    summer: "06:30 – 13:00",
    winter: "06:30 – 13:00",
  },
  {
    name: "Malaysia",
    region: "MYT — UTC+8",
    code: "my",
    summer: "21:30 – 04:00",
    winter: "22:30 – 05:00",
  },
  {
    name: "Indonesia — Jakarta",
    region: "WIB — UTC+7",
    code: "id",
    summer: "20:30 – 03:00",
    winter: "21:30 – 04:00",
  },
  {
    name: "Indonesia — Bali",
    region: "WITA — UTC+8",
    code: "id",
    summer: "21:30 – 04:00",
    winter: "22:30 – 05:00",
  },
  {
    name: "Eastern Indonesia",
    region: "WIT — UTC+9",
    code: "id",
    summer: "22:30 – 05:00",
    winter: "23:30 – 06:00",
  },
  {
    name: "Thailand",
    region: "ICT — UTC+7",
    code: "th",
    summer: "20:30 – 03:00",
    winter: "21:30 – 04:00",
  },
  {
    name: "Singapore",
    region: "SGT — UTC+8",
    code: "sg",
    summer: "21:30 – 04:00",
    winter: "22:30 – 05:00",
  },
  {
    name: "United Kingdom",
    region: "GMT / BST",
    code: "gb",
    summer: "14:30 – 21:00*",
    winter: "14:30 – 21:00",
  },
  {
    name: "South Africa",
    region: "SAST — UTC+2",
    code: "za",
    summer: "15:30 – 22:00",
    winter: "16:30 – 23:00",
  },
];

function InternationalMarketHours() {

  function TradingTime({
    time,
  }: {
    time: string;
  }) {

    const [opening, closing] =
      time.replace("*", "").split(" – ");

    const nextDay = closing < opening;

    const hasTransition = time.includes("*");

    return (
      <div
        dir="ltr"
        className="grid grid-cols-2 items-start gap-1 sm:gap-3"
      >

        <div className="flex min-w-0 flex-col items-center justify-center">

          <div className="text-[10px] font-medium text-slate-500 sm:text-[12px]">
            Open
          </div>

          <div className="mt-1 whitespace-nowrap text-[12px] font-black !leading-6 tabular-nums text-[#14876b] sm:text-[17px]">
            {opening}
          </div>

        </div>

        <div className="flex min-w-0 flex-col items-center justify-center">

          <div className="text-[10px] font-medium text-slate-500 sm:text-[12px]">
            Close
          </div>

          <div className="mt-1 whitespace-nowrap text-[12px] font-black !leading-6 tabular-nums text-[#176ac8] sm:text-[17px]">
            {closing}
          </div>

        </div>

        <div className="col-span-2 flex min-h-[16px] items-center justify-center text-center text-[8px] !leading-4 text-slate-500 sm:text-[10px]">

          {nextDay
            ? "Closes next day"
            : hasTransition
              ? "Subject to DST transition*"
              : "\u00A0"}

        </div>

      </div>
    );
  }

  return (
    <figure
      dir="ltr"
      className="!my-7 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white"
    >

      {/* HEADER */}

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <Globe2
          size={26}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-6 !text-white sm:text-[20px]">
            US Stock Market Hours by Country
          </div>

          <div className="mt-1 text-[10px] leading-5 text-slate-300 sm:text-[12px]">
            Local opening and closing times for international traders
          </div>

        </div>

      </div>

      {/* DESKTOP AND TABLET */}

      <div className="hidden sm:block">

        <table className="!m-0 !w-full !min-w-0 !table-fixed border-collapse">

          <thead>

            <tr className="bg-[#edf4fc]">

              {[
                "Country / Time Zone",
                "US Summer (EDT)",
                "US Winter (EST)",
              ].map((heading, index) => (

                <th
                  key={heading}
                  scope="col"
                  style={{
                    width: index === 0
                      ? "34%"
                      : "33%",
                  }}
                  className="!border-0 px-3 py-3 !text-center text-[12px] font-black text-[#102747] sm:text-[14px]"
                >
                  {heading}
                </th>

              ))}

            </tr>

          </thead>

          <tbody>

            {COUNTRY_HOURS.map((item) => (

              <tr
                key={item.name}
                className="border-b border-[#dce6ef] last:border-b-0 odd:bg-white even:bg-[#f5f8fc]"
              >

                <td className="!border-0 px-3 py-3.5 align-middle">

                  <div className="flex items-center gap-3">

                    <CountryFlag
                      code={item.code}
                      name={item.name}
                    />

                    <div className="min-w-0">

                      <div className="text-[12px] font-black !leading-5 text-[#102747] sm:text-[14px]">
                        {item.name}
                      </div>

                      <div className="mt-1 text-[10px] leading-5 text-slate-500 sm:text-[11px]">
                        {item.region}
                      </div>

                    </div>

                  </div>

                </td>

                <td className="!border-0 px-2 py-3 align-middle">

                  <TradingTime time={item.summer} />

                </td>

                <td className="!border-0 px-2 py-3 align-middle">

                  <TradingTime time={item.winter} />

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* MOBILE CARDS */}

      <div className="divide-y divide-[#dce6ef] sm:hidden">

        {COUNTRY_HOURS.map((item, index) => (

          <div
            key={item.name}
            className={`p-3.5 ${
              index % 2
                ? "bg-[#f5f8fc]"
                : "bg-white"
            }`}
          >

            <div className="mb-3 flex items-center gap-3">

              <CountryFlag
                code={item.code}
                name={item.name}
              />

              <div className="min-w-0">

                <div className="text-[13px] font-black !leading-5 text-[#102747]">
                  {item.name}
                </div>

                <div className="mt-0.5 text-[10px] text-slate-500">
                  {item.region}
                </div>

              </div>

            </div>

            <div className="grid grid-cols-2 items-stretch gap-2">

              <div className="flex min-w-0 flex-col rounded-lg border border-blue-100 bg-[#edf4fc] px-2 py-3">

                <div className="mb-2 text-center text-[10px] font-bold !leading-5 text-slate-500">
                  US Summer — EDT
                </div>

                <TradingTime time={item.summer} />

              </div>

              <div className="flex min-w-0 flex-col rounded-lg border border-[#dce6ef] bg-white px-2 py-3">

                <div className="mb-2 text-center text-[10px] font-bold !leading-5 text-slate-500">
                  US Winter — EST
                </div>

                <TradingTime time={item.winter} />

              </div>

            </div>

          </div>

        ))}

      </div>

      {/* TABLE NOTES */}

      <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 !text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        All times are displayed in the local
        24-hour clock. Green indicates the
        opening time and blue indicates
        the closing time.

        Early-morning closing times in Asia
        fall on the following calendar day.

        *UK trading hours shift to 13:30–20:00
        during the periods when US and UK
        daylight saving schedules differ.

        US regional times refer to the
        cities listed in the table.

        Regular trading hours exclude
        exchange holidays and scheduled
        early closures.

      </figcaption>

    </figure>
  );
}

/* =========================================================
   SOUTHEAST ASIA TRADING EXAMPLES
========================================================= */

function AsiaTradingExamples() {

  const items = [
    {
      country: "Malaysia",
      city: "Kuala Lumpur",
      code: "my",
      timezone: "MYT",
      summer: "9:30 PM",
      winter: "10:30 PM",
      description:
        "The regular US equity session takes place during the evening and early morning in Malaysia.",
    },
    {
      country: "Indonesia",
      city: "Jakarta",
      code: "id",
      timezone: "WIB",
      summer: "8:30 PM",
      winter: "9:30 PM",
      description:
        "The opening bell in New York falls during the evening in Jakarta and other WIB regions.",
    },
    {
      country: "Thailand",
      city: "Bangkok",
      code: "th",
      timezone: "ICT",
      summer: "8:30 PM",
      winter: "9:30 PM",
      description:
        "Thailand shares the same regular US market opening times as Western Indonesia.",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 lg:grid-cols-3">

      {items.map((item) => (

        <div
          key={item.country}
          className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
        >

          <div className="flex items-center gap-2 bg-[#102747] px-3 py-3.5">

            <CountryFlag
              code={item.code}
              name={item.country}
            />

            <div className="min-w-0 flex-1">

              <div className="text-[13px] font-black !text-white sm:text-[15px]">
                {item.country}
              </div>

              <div className="mt-0.5 text-[10px] text-slate-300">
                {item.city} · {item.timezone}
              </div>

            </div>

          </div>

          <div className="flex flex-1 flex-col p-3.5">

            <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">

              <div className="rounded-lg bg-[#edf4fc] p-3 text-center">

                <div className="text-[10px] font-bold text-slate-500">
                  US Summer
                </div>

                <div className="mt-1 text-[21px] font-black !leading-tight text-[#176ac8]">
                  {item.summer}
                </div>

              </div>

              <div className="rounded-lg border border-[#dce6ef] bg-[#f8fafc] p-3 text-center">

                <div className="text-[10px] font-bold text-slate-500">
                  US Winter
                </div>

                <div className="mt-1 text-[21px] font-black !leading-tight text-[#176ac8]">
                  {item.winter}
                </div>

              </div>

            </div>

            <p className="!mb-0 !mt-3 flex-1 text-[12px] leading-6 text-slate-600">
              {item.description}
            </p>

          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   DAYLIGHT SAVING TIME
========================================================= */

function DaylightSavingCards() {

  return (
    <div className="!my-6 grid grid-cols-2 gap-3">

      {[
        {
          title: "Daylight Saving Time",
          code: "EDT",
          utc: "UTC−4",
          description:
            "Begins on the second Sunday in March.",
          date: "14 March 2027",
          icon: Sun,
          color:
            "bg-amber-50 text-amber-600",
        },
        {
          title: "Standard Time",
          code: "EST",
          utc: "UTC−5",
          description:
            "Begins on the first Sunday in November.",
          date: "7 November 2027",
          icon: Moon,
          color:
            "bg-[#edf4fc] text-[#176ac8]",
        },
      ].map((item) => {

        const Icon = item.icon;

        return (
          <div
            key={item.code}
            className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
          >

            <div className="flex min-h-[80px] flex-col items-center justify-center bg-[#102747] px-2 py-3 text-center sm:min-h-0 sm:px-4">

              <div className="text-[12px] font-black !leading-5 !text-white sm:text-[17px] sm:!leading-7">
                {item.title}
              </div>

              <div className="mt-1 text-[11px] font-bold text-[#e8bd64] sm:text-[13px]">
                {item.code}
              </div>

            </div>

            <div className="flex flex-1 flex-col items-center p-3 text-center sm:p-5">

              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}
              >

                <Icon size={26} />

              </div>

              <div className="mt-3 text-[23px] font-black text-[#176ac8] sm:text-[34px]">
                {item.utc}
              </div>

              <div className="mt-2 flex-1 text-[11px] !leading-5 text-slate-600 sm:text-[13px] sm:!leading-6">
                {item.description}
              </div>

              <div className="mt-4 flex min-h-[65px] w-full flex-col items-center justify-center rounded-lg bg-[#f5f8fc] p-2.5">

                <div className="text-[10px] font-bold text-slate-500">
                  2027 Changeover
                </div>

                <div className="mt-1 text-[12px] font-black !leading-5 text-[#102747] sm:text-[15px]">
                  {item.date}
                </div>

              </div>

            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   NYSE VS NASDAQ
========================================================= */

function ExchangeComparisonCards() {

  const exchanges = [
    {
      name: "NYSE",

      title: "New York Stock Exchange",

      description:
        "A major US securities exchange listing companies across financial services, consumer goods, industrials, energy and other sectors.",

      companies: [
        {
          name: "Coca-Cola",
          symbol: "KO",
        },
        {
          name: "JPMorgan Chase",
          symbol: "JPM",
        },
        {
          name: "ExxonMobil",
          symbol: "XOM",
        },
      ],

      icon: Landmark,

      url: "https://www.nyse.com/",
    },
    {
      name: "NASDAQ",

      title: "Nasdaq Stock Market",

      description:
        "An electronic securities exchange with listed companies across multiple industries, including many major technology businesses.",

      companies: [
        {
          name: "Apple",
          symbol: "AAPL",
        },
        {
          name: "Microsoft",
          symbol: "MSFT",
        },
        {
          name: "NVIDIA",
          symbol: "NVDA",
        },
      ],

      icon: Building2,

      url: "https://www.nasdaq.com/",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

      {exchanges.map((exchange) => {

        const Icon = exchange.icon;

        return (
          <div
            key={exchange.name}
            className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
          >

            <div className="bg-[#102747] px-4 py-4">

              <div className="flex items-center justify-between gap-2">

                <Icon
                  size={25}
                  className="shrink-0 text-[#e8bd64]"
                />

                <div className="text-[25px] font-black text-[#e8bd64] sm:text-[29px]">
                  {exchange.name}
                </div>

              </div>

              <div className="mt-2 text-[13px] font-bold !leading-6 !text-white sm:text-[15px]">
                {exchange.title}
              </div>

            </div>

            <div className="flex flex-1 flex-col p-4">

              <p className="!m-0 flex-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {exchange.description}
              </p>

              <div className="mt-4 rounded-lg border border-blue-100 bg-[#edf4fc] p-3 text-center">

                <div className="text-[10px] font-bold text-slate-500">
                  Regular Trading Session
                </div>

                <div className="mt-1 text-[20px] font-black text-[#176ac8] sm:text-[23px]">
                  09:30 – 16:00
                </div>

                <div className="mt-1 text-[10px] text-slate-500">
                  Eastern Time
                </div>

              </div>

              <div className="mt-4 text-[12px] font-black text-[#102747] sm:text-[14px]">
                Examples of Listed Companies
              </div>

              <div className="mt-2 divide-y divide-[#dce6ef] overflow-hidden rounded-lg border border-[#dce6ef]">

                {exchange.companies.map((company) => (

                  <div
                    key={company.symbol}
                    className="flex items-center justify-between gap-2 px-3 py-3 text-[12px] odd:bg-white even:bg-[#f5f8fc]"
                  >

                    <span className="font-bold text-[#102747]">
                      {company.name}
                    </span>

                    <span className="shrink-0 font-black text-[#176ac8]">
                      {company.symbol}
                    </span>

                  </div>

                ))}

              </div>

              <a
                href={exchange.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 !flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-2 text-center text-[12px] font-bold !text-[#176ac8] !no-underline transition hover:bg-blue-50"
              >

                Official Exchange Website

                <ExternalLink
                  size={15}
                  className="shrink-0"
                />

              </a>

            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   BROKER LOGO
========================================================= */

function BrokerLogo({
  broker,
}: {
  broker: PreparedBroker;
}) {

  return (
    <Link
      href={`/en/brokers/${broker.slug}`}
      aria-label={`${broker.displayName} broker review`}
      className="!flex h-[80px] min-w-0 flex-1 items-center justify-center overflow-hidden !no-underline lg:!h-[100px] lg:w-full lg:flex-none"
    >

      {broker.logo ? (

        <img
          src={broker.logo}
          alt={`${broker.displayName} logo`}
          loading="lazy"
          className="!m-0 !block !h-[65px] !w-[155px] !max-w-full !max-h-none !rounded-none object-contain scale-[1.4] lg:!h-[90px] lg:!w-[220px]"
        />

      ) : (

        <span className="text-center text-[17px] font-black text-[#102747]">
          {broker.displayName}
        </span>

      )}

    </Link>
  );
}

/* =========================================================
   BROKER ACTIONS
========================================================= */

function BrokerActions({
  broker,
}: {
  broker: PreparedBroker;
}) {

  return (
    <div className="grid w-full grid-cols-2 gap-2">

      <Link
        href={`/en/brokers/${broker.slug}`}
        className="!flex min-h-[42px] min-w-0 items-center justify-center gap-1.5 rounded-lg border border-[#176ac8] bg-white px-2 text-center text-[11px] font-bold !leading-5 !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:text-[12px]"
      >

        Broker Review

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
          aria-label={`Open an account with ${broker.displayName}`}
          className="!flex min-h-[42px] min-w-0 items-center justify-center gap-1.5 rounded-lg bg-[#14876b] px-2 text-center text-[11px] font-bold !leading-5 !text-white !no-underline transition hover:bg-[#10735b] sm:text-[12px]"
        >

          Open Account

          <ExternalLink
            size={14}
            className="shrink-0"
          />

        </a>

      ) : (

        <span className="flex min-h-[42px] w-full items-center justify-center rounded-lg bg-slate-100 px-2 text-center text-[10px] font-bold text-slate-500">
          Link Unavailable
        </span>

      )}

    </div>
  );
}

/* =========================================================
   BROKER SHOWCASE
   REUSABLE — TWO DIFFERENT BROKER GROUPS
========================================================= */

function BrokerShowcase({
  brokers,
  variant = "stocks",
}: {
  brokers: PreparedBroker[];
  variant?: "stocks" | "indices";
}) {

  if (!brokers.length) {
    return null;
  }

  const isStocks =
    variant === "stocks";

  const Icon =
    isStocks
      ? ChartNoAxesCombined
      : Layers3;

  return (
    <aside
      dir="ltr"
      className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-[#f5f8fc]"
    >

      {/* HEADER */}

      <div className="flex items-center gap-3 bg-[#102747] p-4 sm:p-5">

        <Icon
          size={26}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-6 !text-white sm:text-[20px] sm:!leading-8">

            {isStocks
              ? "US Stock and Index Trading Brokers"
              : "Compare US Index Trading Brokers"}

          </div>

          <div className="mt-1 text-[10px] leading-5 text-slate-300 sm:text-[12px]">

            {isStocks
              ? "Explore broker reviews, available instruments and account conditions"
              : "Compare trading accounts, index contract specifications and costs"}

          </div>

        </div>

      </div>

      {/* BROKER CARDS */}

      <div
        className={`grid grid-cols-1 items-stretch gap-3 p-3 sm:p-4 ${
          brokers.length === 3
            ? "lg:grid-cols-3"
            : brokers.length === 2
              ? "sm:grid-cols-2"
              : "sm:grid-cols-1"
        }`}
      >

        {brokers.map((broker) => (

          <div
            key={broker.slug}
            className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >

            <div className="flex items-center gap-3 lg:flex-col lg:items-stretch">

              <BrokerLogo broker={broker} />

              <div className="flex min-h-[65px] w-[90px] shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] p-2 text-center lg:w-full">

                <div className="flex items-center justify-center gap-1 text-[25px] font-black !leading-none text-[#176ac8]">

                  {formatRating(broker.rating)}

                  {formatRating(broker.rating) !== "—" && (

                    <span className="text-[16px] text-amber-500">
                      ★
                    </span>

                  )}

                </div>

                <div className="mt-2 text-[9px] font-bold !leading-4 text-slate-500 sm:text-[11px]">
                  Broker Alarab Rating
                </div>

              </div>

            </div>

            <Link
  href={`/en/brokers/${broker.slug}`}
  className="mt-3 hidden text-center text-[15px] font-black !text-[#102747] !no-underline transition hover:!text-[#176ac8] sm:block"
>
  {broker.displayName}
</Link>

            <div className="mt-3 flex-1 space-y-2 border-t border-[#e4ebf2] pt-3">

              {[
                isStocks
                  ? "Available Trading Instruments"
                  : "Index Trading Instruments",

                "Trading Account Conditions",

                isStocks
                  ? "Licences and Regulation"
                  : "Spreads and Contract Specifications",
              ].map((feature) => (

                <div
                  key={feature}
                  className="flex items-start gap-2 text-[11px] font-medium !leading-5 text-slate-600 sm:text-[12px]"
                >

                  <CheckCircle2
                    size={15}
                    className="mt-0.5 shrink-0 text-[#176ac8]"
                  />

                  <span className="min-w-0">
                    {feature}
                  </span>

                </div>

              ))}

            </div>

            <div className="mt-auto pt-4">

              <BrokerActions broker={broker} />

            </div>

          </div>

        ))}

      </div>

      {/* COMPARISON LINKS */}

      <div className="grid grid-cols-2 gap-2 px-3 pb-3 sm:gap-3 sm:px-4 sm:pb-4">

        <Link
          href={LINKS.compare}
          className="!flex min-h-[46px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[10px] font-black !leading-4 !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[13px] sm:!leading-6"
        >

          <ArrowLeftRight
            size={16}
            className="shrink-0"
          />

          Compare Forex Brokers

        </Link>

        <Link
          href={LINKS.compareAccounts}
          className="!flex min-h-[46px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[10px] font-black !leading-4 !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[13px] sm:!leading-6"
        >

          Compare Trading Accounts

          <ArrowRight
            size={15}
            className="shrink-0"
          />

        </Link>

      </div>

      {/* COMMERCIAL DISCLOSURE */}

      <div className="flex items-start gap-2 border-t border-[#dce6ef] bg-white px-3 py-3 text-[10px] leading-6 text-slate-500 sm:px-4 sm:text-[11px]">

        <Info
          size={16}
          className="mt-1 shrink-0 text-[#176ac8]"
        />

        <span>
          Brokers are presented in no particular
          ranking order. Verify instrument
          availability, trading hours, product
          types and regulatory conditions with
          the entity responsible for your account.
          Availability may vary by country of
          residence. Broker Alarab may receive
          compensation through certain commercial
          referral links. Leveraged CFD trading
          involves substantial financial risk.
        </span>

      </div>

    </aside>
  );
}

/* =========================================================
   EXTENDED TRADING SESSION CARDS
========================================================= */

function ExtendedTradingCards() {

  const items = [
    {
      name: "Pre-Market Trading",

      title: "Before the Opening Bell",

      time: "04:00 – 09:30",

      duration: "5.5 Hours",

      description:
        "Eligible US shares may trade before the regular session on participating venues. This allows market participants to react to overnight developments, company announcements and scheduled economic releases.",

      icon: Sun,
    },
    {
      name: "After-Hours Trading",

      title: "After the Closing Bell",

      time: "16:00 – 20:00",

      duration: "4 Hours",

      description:
        "Eligible shares may continue trading after the regular session closes. Company earnings releases and other announcements can influence prices during this period.",

      icon: Moon,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

      {items.map((item) => {

        const Icon = item.icon;

        return (
          <div
            key={item.name}
            className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
          >

            <div className="flex items-center gap-3 bg-[#102747] px-4 py-4">

              <Icon
                size={25}
                className="shrink-0 text-[#e8bd64]"
              />

              <div className="min-w-0 flex-1">

                <div className="text-[14px] font-black !leading-6 !text-white sm:text-[16px]">
                  {item.name}
                </div>

                <div className="mt-1 text-[11px] text-slate-300">
                  {item.title}
                </div>

              </div>

            </div>

            <div className="flex flex-1 flex-col p-4">

              <div className="rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center">

                <div className="text-[25px] font-black text-[#176ac8] sm:text-[28px]">
                  {item.time}
                </div>

                <div className="mt-1 text-[11px] text-slate-500">
                  Eastern Time
                </div>

                <div className="mt-2 text-[12px] font-bold text-[#102747]">
                  {item.duration}
                </div>

              </div>

              <p className="!mb-0 !mt-4 flex-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {item.description}
              </p>

            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   23/5 TRADING TIMELINE
========================================================= */

const TRADING_PHASES = [
  {
    name: "Overnight Trading",
    subtitle: "Night Session",
    time: "21:00 – 04:00",
    duration: "7 Hours",
    color: "#64748b",
  },
  {
    name: "Pre-Market",
    subtitle: "Early Trading",
    time: "04:00 – 09:30",
    duration: "5.5 Hours",
    color: "#719ed1",
  },
  {
    name: "Regular Session",
    subtitle: "Core Trading",
    time: "09:30 – 16:00",
    duration: "6.5 Hours",
    color: "#176ac8",
  },
  {
    name: "After-Hours",
    subtitle: "Late Trading",
    time: "16:00 – 20:00",
    duration: "4 Hours",
    color: "#14876b",
  },
  {
    name: "Daily Break",
    subtitle: "Operational Pause",
    time: "20:00 – 21:00",
    duration: "1 Hour",
    color: "#cbd5e1",
  },
];

function TradingTimeline() {

  const segments = [
    {
      start: 0,
      end: 4,
      color: "#64748b",
    },
    {
      start: 4,
      end: 9.5,
      color: "#719ed1",
    },
    {
      start: 9.5,
      end: 16,
      color: "#176ac8",
    },
    {
      start: 16,
      end: 20,
      color: "#14876b",
    },
    {
      start: 20,
      end: 21,
      color: "#cbd5e1",
    },
    {
      start: 21,
      end: 24,
      color: "#64748b",
    },
  ];

  const ticks = [
    {
      hour: 0,
      label: "00:00",
    },
    {
      hour: 4,
      label: "04:00",
    },
    {
      hour: 9.5,
      label: "09:30",
    },
    {
      hour: 16,
      label: "16:00",
    },
    {
      hour: 20,
      label: "20:00",
    },
    {
      hour: 24,
      label: "24:00",
    },
  ];

  return (
    <figure className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] p-4 sm:p-5">

        <Clock3
          size={27}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-6 !text-white sm:text-[21px]">
            Extended US Stock Market Hours
          </div>

          <div className="mt-1 text-[11px] text-slate-300 sm:text-[12px]">
            Nasdaq &amp; NYSE Arca — 23/5 Trading
          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-3 bg-[#f5f8fc] p-3 sm:p-5">

        <div className="flex min-w-0 flex-col items-center rounded-xl border border-blue-100 bg-white p-3 text-center sm:p-5">

          <div className="flex min-h-[40px] items-center justify-center text-[11px] font-bold !leading-5 text-slate-500 sm:min-h-0 sm:text-[13px]">
            Daily Trading Hours
          </div>

          <div className="mt-1 text-[34px] font-black !leading-tight text-[#176ac8] sm:text-[46px]">
            23
          </div>

          <div className="mt-1 text-[11px] font-bold text-[#102747]">
            Hours per Trading Day
          </div>

        </div>

        <div className="flex min-w-0 flex-col items-center rounded-xl border border-blue-100 bg-white p-3 text-center sm:p-5">

          <div className="flex min-h-[40px] items-center justify-center text-[11px] font-bold !leading-5 text-slate-500 sm:min-h-0 sm:text-[13px]">
            Daily Operational Break
          </div>

          <div className="mt-1 text-[34px] font-black !leading-tight text-[#176ac8] sm:text-[46px]">
            1
          </div>

          <div className="mt-1 text-[11px] font-bold text-[#102747]">
            Hour per Trading Day
          </div>

        </div>

      </div>

      {/* TIMELINE */}

      <div className="border-y border-[#dce6ef] px-3 py-5 sm:px-6 sm:py-7">

        <div className="mb-5 text-center text-[11px] font-bold text-slate-500 sm:text-[13px]">
          Trading Session Timeline — Eastern Time
        </div>

        <div
          dir="ltr"
          className="relative h-7 w-full"
        >

          {ticks.map((tick) => (

            <span
              key={tick.hour}
              style={{
                left: `${(tick.hour / 24) * 100}%`,
              }}
              className={`absolute top-0 whitespace-nowrap text-[8px] font-bold tabular-nums text-slate-500 sm:text-[11px] ${
                tick.hour === 0
                  ? ""
                  : tick.hour === 24
                    ? "-translate-x-full"
                    : "-translate-x-1/2"
              }`}
            >
              {tick.label}
            </span>

          ))}

        </div>

        <div
          dir="ltr"
          className="relative h-[38px] overflow-hidden rounded-lg bg-slate-100 sm:h-[55px]"
        >

          {segments.map((segment) => (

            <div
              key={segment.start}
              style={{
                left: `${(segment.start / 24) * 100}%`,

                width: `${((segment.end - segment.start) / 24) * 100}%`,

                backgroundColor:
                  segment.color,
              }}
              className="absolute inset-y-0 border-r border-white/50"
            />

          ))}

        </div>

        <div
  dir="ltr"
  className="relative mt-2 h-4 w-full"
>

  <span
    style={{
      left: "87.5%",
    }}
    className="absolute -translate-x-1/2 whitespace-nowrap text-[9px] font-bold tabular-nums text-slate-500 sm:text-[11px]"
  >
    21:00
  </span>

</div>

      </div>

      {/* PHASE DETAILS */}

<div
  dir="ltr"
  className="divide-y divide-[#dce6ef]"
>

  {/* TABLE HEADER */}

  <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-2 bg-[#edf4fc] px-3 py-3 sm:grid-cols-[40%_40%_20%] sm:gap-0 sm:px-5">

    <div className="text-[11px] font-black text-[#102747] sm:text-[14px]">
      Trading Session
    </div>

    <div className="text-center text-[10px] font-black text-[#102747] sm:text-[14px]">
      New York Time (ET)
    </div>

    <div className="hidden text-center text-[14px] font-black text-[#102747] sm:block">
      Duration
    </div>

  </div>

  {TRADING_PHASES.map((phase, index) => {

    const [opening, closing] =
      phase.time.split(" – ");

    const isOvernight =
      closing < opening;

    const isBreak =
      phase.name === "Daily Break";

    return (

      <div
        key={phase.name}
        className={`grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-2 px-3 py-4 sm:grid-cols-[40%_40%_20%] sm:gap-0 sm:px-5 ${
          index % 2
            ? "bg-[#f5f8fc]"
            : "bg-white"
        }`}
      >

        {/* SESSION NAME */}

        <div className="flex min-w-0 items-center gap-2 sm:gap-3">

          <span
            style={{
              backgroundColor: phase.color,
            }}
            className="h-3 w-3 shrink-0 rounded-sm sm:h-4 sm:w-4"
          />

          <div className="min-w-0">

            <div className="text-[11px] font-black !leading-5 text-[#102747] sm:text-[15px] sm:!leading-6">
              {phase.name}
            </div>

            <div className="mt-1 text-[9px] leading-5 text-slate-500 sm:text-[12px]">
              {phase.subtitle}
            </div>

            <div className="mt-1 text-[10px] font-bold text-slate-500 sm:hidden">
              {phase.duration}
            </div>

          </div>

        </div>

        {/* START AND END TIMES */}

        <div className="grid min-w-0 grid-cols-2 items-start justify-center gap-2 sm:gap-5">

          {/* START TIME */}

          <div className="flex min-w-0 flex-col items-center">

            <div className="text-[9px] font-medium !leading-5 text-slate-500 sm:text-[12px]">
              Start
            </div>

            <div
              dir="ltr"
              className={`whitespace-nowrap text-[12px] font-black tabular-nums !leading-6 sm:text-[17px] ${
                isBreak
                  ? "text-slate-600"
                  : "text-[#14876b]"
              }`}
            >
              {opening}
            </div>

          </div>

          {/* END TIME */}

          <div className="flex min-w-0 flex-col items-center">

            <div className="text-[9px] font-medium !leading-5 text-slate-500 sm:text-[12px]">
              End
            </div>

            <div
              dir="ltr"
              className="whitespace-nowrap text-[12px] font-black tabular-nums !leading-6 text-[#176ac8] sm:text-[17px]"
            >
              {closing}
            </div>

          </div>

          {/* OVERNIGHT NOTE */}

          <div className="col-span-2 flex min-h-[16px] items-center justify-center text-center text-[8px] !leading-4 text-slate-500 sm:text-[10px]">

            {isOvernight
              ? "Ends the following day"
              : "\u00A0"}

          </div>

        </div>

        {/* SESSION DURATION */}

        <div className="hidden text-center text-[14px] font-bold text-slate-600 sm:block">
          {phase.duration}
        </div>

      </div>

    );
  })}

</div>

      <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 !text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">
        The timeline illustrates the standard
        extended trading framework introduced
        by Nasdaq and NYSE Arca in December 2026.
        Exchange holidays, special closures,
        instrument eligibility and broker access
        may affect available trading hours.
      </figcaption>

    </figure>
  );
}

/* =========================================================
   OVERNIGHT TRADING FOR ASIAN INVESTORS
========================================================= */

function AsiaOvernightTradingTable() {

  const items = [
    {
      country: "United States — New York",
      code: "us",
      summer: "21:00 – 04:00",
      winter: "21:00 – 04:00",
    },
    {
      country: "Malaysia",
      code: "my",
      summer: "09:00 – 16:00",
      winter: "10:00 – 17:00",
    },
    {
      country: "Indonesia — WIB",
      code: "id",
      summer: "08:00 – 15:00",
      winter: "09:00 – 16:00",
    },
    {
      country: "Indonesia — WITA",
      code: "id",
      summer: "09:00 – 16:00",
      winter: "10:00 – 17:00",
    },
    {
      country: "Indonesia — WIT",
      code: "id",
      summer: "10:00 – 17:00",
      winter: "11:00 – 18:00",
    },
    {
      country: "Thailand",
      code: "th",
      summer: "08:00 – 15:00",
      winter: "09:00 – 16:00",
    },
    {
      country: "Singapore",
      code: "sg",
      summer: "09:00 – 16:00",
      winter: "10:00 – 17:00",
    },
  ];

  return (
    <DataTable
      headers={[
        "Country / Region",
        "Overnight Session — US Summer",
        "Overnight Session — US Winter",
      ]}
      widths={[
        "36%",
        "32%",
        "32%",
      ]}
      mobileCards
      rows={items.map((item) => [

        <div
          key={item.country}
          className="flex min-w-0 items-center gap-2 sm:gap-3"
        >

          <CountryFlag
            code={item.code}
            name={item.country}
          />

          <span className="font-bold !leading-5">
            {item.country}
          </span>

        </div>,

        <Value key={`${item.country}-summer`}>
          {item.summer}
        </Value>,

        <Value key={`${item.country}-winter`}>
          {item.winter}
        </Value>,

      ])}
      caption="Local time conversions for the 21:00–04:00 ET overnight session. In New York, the session ends on the following calendar day. Availability depends on the exchange, eligible securities, holiday schedules and broker access."
    />
  );
}

/* =========================================================
   US STOCK MARKET HOLIDAYS — 2027
========================================================= */

const MARKET_HOLIDAYS_2027 = [
  {
    date: "2027-01-01",
    day: "Friday",
    name: "New Year's Day",
  },
  {
    date: "2027-01-18",
    day: "Monday",
    name: "Martin Luther King Jr. Day",
  },
  {
    date: "2027-02-15",
    day: "Monday",
    name: "Washington's Birthday",
  },
  {
    date: "2027-03-26",
    day: "Friday",
    name: "Good Friday",
  },
  {
    date: "2027-05-31",
    day: "Monday",
    name: "Memorial Day",
  },
  {
    date: "2027-06-18",
    day: "Friday",
    name: "Juneteenth (Observed)",
  },
  {
    date: "2027-07-05",
    day: "Monday",
    name: "Independence Day (Observed)",
  },
  {
    date: "2027-09-06",
    day: "Monday",
    name: "Labor Day",
  },
  {
    date: "2027-11-25",
    day: "Thursday",
    name: "Thanksgiving Day",
  },
  {
    date: "2027-12-24",
    day: "Friday",
    name: "Christmas Day (Observed)",
  },
];

function HolidayCalendar() {

  return (
    <div className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <CalendarDays
          size={25}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-6 !text-white sm:text-[19px]">
            US Stock Market Holidays 2027
          </div>

          <div className="mt-1 text-[10px] text-slate-300 sm:text-[12px]">
            NYSE published holiday calendar
          </div>

        </div>

      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_83px_55px] items-center gap-2 bg-[#edf4fc] px-3 py-3 sm:grid-cols-[minmax(0,1fr)_135px_90px] sm:px-5">

        <div className="text-[11px] font-black text-[#102747] sm:text-[13px]">
          Market Holiday
        </div>

        <div className="text-center text-[11px] font-black text-[#102747] sm:text-[13px]">
          Date
        </div>

        <div className="text-center text-[11px] font-black text-[#102747] sm:text-[13px]">
          Status
        </div>

      </div>

      <div className="divide-y divide-[#dce6ef]">

        {MARKET_HOLIDAYS_2027.map((holiday, index) => (

          <div
            key={holiday.date}
            className={`grid grid-cols-[minmax(0,1fr)_83px_55px] items-center gap-2 px-3 py-3.5 sm:grid-cols-[minmax(0,1fr)_135px_90px] sm:px-5 ${
              index % 2
                ? "bg-[#f5f8fc]"
                : "bg-white"
            }`}
          >

            <div className="min-w-0">

              <div className="text-[11px] font-bold !leading-5 text-[#102747] sm:text-[13px]">
                {holiday.name}
              </div>

              <div className="mt-1 text-[10px] text-slate-500 sm:text-[11px]">
                {holiday.day}
              </div>

            </div>

            <div className="whitespace-nowrap text-center text-[10px] font-black tabular-nums text-[#176ac8] sm:text-[13px]">
              {holiday.date}
            </div>

            <div className="rounded-md bg-red-50 px-1 py-2 text-center text-[10px] font-bold text-[#b94c4c] sm:text-[12px]">
              Closed
            </div>

          </div>

        ))}

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] p-3 text-center">

        <a
          href="https://www.nyse.com/trade/hours-calendars"
          target="_blank"
          rel="noopener noreferrer"
          className="!inline-flex items-center justify-center gap-2 text-[11px] font-bold !text-[#176ac8] !no-underline hover:!underline sm:text-[12px]"
        >

          View Official NYSE Holiday Calendar

          <ExternalLink
            size={14}
            className="shrink-0"
          />

        </a>

      </div>

    </div>
  );
}

/* =========================================================
   EARLY MARKET CLOSURES
========================================================= */

function EarlyCloseCard() {

  return (
    <aside className="!my-6 overflow-hidden rounded-xl border border-amber-200 bg-white">

      <div className="flex items-center gap-3 bg-amber-50 px-4 py-4">

        <Clock3
          size={25}
          className="shrink-0 text-amber-600"
        />

        <div className="min-w-0">

          <div className="text-[14px] font-black !leading-6 text-[#102747] sm:text-[17px]">
            US Stock Market Early Closing Days
          </div>

          <div className="mt-1 text-[10px] text-amber-800 sm:text-[12px]">
            Shortened regular equity trading sessions
          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-3 p-3 sm:p-5">

        <div className="flex min-w-0 flex-col items-center rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 text-center">

          <div className="flex min-h-[36px] items-center justify-center text-[11px] font-bold !leading-5 text-slate-500 sm:min-h-0">
            Early Market Close
          </div>

          <div className="mt-2 text-[30px] font-black !leading-none text-amber-700 sm:text-[40px]">
            13:00
          </div>

          <div className="mt-2 text-[11px] font-bold text-[#102747]">
            Eastern Time
          </div>

        </div>

        <div className="flex min-w-0 flex-col items-center rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 text-center">

          <div className="flex min-h-[36px] items-center justify-center text-[11px] font-bold !leading-5 text-slate-500 sm:min-h-0">
            Regular Session Length
          </div>

          <div className="mt-2 text-[30px] font-black !leading-none text-[#176ac8] sm:text-[40px]">
            3.5
          </div>

          <div className="mt-2 text-[11px] font-bold text-[#102747]">
            Trading Hours
          </div>

        </div>

      </div>

      <div className="space-y-3 px-3 pb-4 sm:px-5">

        <div className="rounded-lg border border-[#dce6ef] bg-[#f5f8fc] p-3">

          <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
            Thursday, 24 December 2026
          </div>

          <div className="mt-1 text-[11px] leading-6 text-slate-600">
            Scheduled early close on Christmas Eve.
          </div>

        </div>

        <div className="rounded-lg border border-[#dce6ef] bg-[#f5f8fc] p-3">

          <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
            Friday, 26 November 2027
          </div>

          <div className="mt-1 text-[11px] leading-6 text-slate-600">
            Scheduled early close on the day
            following Thanksgiving.
          </div>

        </div>

      </div>

      <div className="border-t border-amber-200 bg-amber-50 px-3 py-3 text-center text-[10px] leading-6 text-amber-900 sm:text-[11px]">
        Early closing times refer to the regular
        equity trading session. Extended sessions,
        eligible options and other instruments
        may follow different schedules.
      </div>

    </aside>
  );
}

/* =========================================================
   INTERNATIONAL EARLY CLOSING TIMES
========================================================= */

function InternationalEarlyCloseTable() {

  return (
    <DataTable
      headers={[
        "Country / Region",
        "US Summer",
        "US Winter",
      ]}
      widths={[
        "40%",
        "30%",
        "30%",
      ]}
      mobileCards
      rows={[
        [
          "Malaysia and Singapore",

          <Value key="my-s">
            01:00 (+1)
          </Value>,

          <Value key="my-w">
            02:00 (+1)
          </Value>,
        ],
        [
          "Indonesia (WIB) and Thailand",

          <Value key="id-s">
            00:00 (+1)
          </Value>,

          <Value key="id-w">
            01:00 (+1)
          </Value>,
        ],
        [
          "Indonesia (WITA)",

          <Value key="wita-s">
            01:00 (+1)
          </Value>,

          <Value key="wita-w">
            02:00 (+1)
          </Value>,
        ],
        [
          "Indonesia (WIT)",

          <Value key="wit-s">
            02:00 (+1)
          </Value>,

          <Value key="wit-w">
            03:00 (+1)
          </Value>,
        ],
        [
          "United Kingdom",

          <Value key="gb-s">
            18:00*
          </Value>,

          <Value key="gb-w">
            18:00
          </Value>,
        ],
        [
          "South Africa",

          <Value key="za-s">
            19:00
          </Value>,

          <Value key="za-w">
            20:00
          </Value>,
        ],
      ]}
      caption="Illustrative conversions for a 13:00 ET early close. (+1) indicates the following calendar day. *During the US–UK daylight saving transition mismatch, the equivalent UK closing time is 17:00."
    />
  );
}

/* =========================================================
   MAJOR US STOCK MARKET INDICES
========================================================= */

const US_INDICES = [
  {
    name: "S&P 500",

    title: "Standard & Poor's 500",

    description:
      "A broad US equity benchmark tracking major American companies across multiple sectors. It is widely used to assess the performance of large-cap US stocks.",

    symbols: "US500 / SPX500",

    category: "Large-Cap US Equities",
  },
  {
    name: "NASDAQ 100",

    title: "Nasdaq-100 Index",

    description:
      "Tracks 100 of the largest non-financial companies listed on Nasdaq, with significant exposure to technology and other growth-oriented industries.",

    symbols: "US100 / NAS100",

    category: "Large Non-Financial Companies",
  },
  {
    name: "Dow Jones",

    title: "Dow Jones Industrial Average",

    description:
      "A price-weighted equity index tracking 30 prominent US companies. Its calculation differs from market-capitalisation-weighted benchmarks.",

    symbols: "US30 / DJ30",

    category: "30 Major US Companies",
  },
  {
    name: "Russell 2000",

    title: "US Small-Cap Equity Index",

    description:
      "Tracks a broad segment of smaller US companies and is commonly used to assess the performance of the American small-cap equity market.",

    symbols: "US2000",

    category: "US Small-Cap Equities",
  },
];

function USIndicesCards() {

  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

      {US_INDICES.map((index) => (

        <div
          key={index.name}
          className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
        >

          <div className="flex min-h-[85px] items-center justify-between gap-2 bg-[#102747] px-4 py-3.5">

            <div className="min-w-0">

              <div className="text-[17px] font-black text-[#e8bd64] sm:text-[21px]">
                {index.name}
              </div>

              <div className="mt-1 text-[11px] font-bold !leading-5 !text-white sm:text-[13px]">
                {index.title}
              </div>

            </div>

            <BarChart3
              size={26}
              className="shrink-0 text-[#e8bd64]"
            />

          </div>

          <div className="flex flex-1 flex-col p-4">

            <p className="!m-0 flex-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {index.description}
            </p>

            <div className="mt-3 flex items-start gap-2 text-[11px] font-bold leading-5 text-[#102747]">

              <CheckCircle2
                size={15}
                className="mt-0.5 shrink-0 text-[#14876b]"
              />

              {index.category}

            </div>

            <div className="mt-4 rounded-lg border border-blue-100 bg-[#edf4fc] p-3 text-center">

              <div className="text-[10px] font-bold text-slate-500">
                Example Broker Symbols
              </div>

              <div className="mt-1 text-[17px] font-black text-[#176ac8] sm:text-[20px]">
                {index.symbols}
              </div>

            </div>

          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   STOCK MARKET VS FOREX
========================================================= */

function StockMarketForexTable() {

  return (
    <DataTable
      headers={[
        "Feature",
        "US Stock Market",
        "Forex Market",
      ]}
      widths={[
        "30%",
        "35%",
        "35%",
      ]}
      mobileCards
      rows={[
        [
          "Financial Instruments",
          "Stocks and exchange-traded funds",
          "Currency pairs",
        ],
        [
          "Market Structure",
          "Regulated exchanges and other trading venues",
          "Global decentralised market",
        ],
        [
          "Regular Trading Hours",
          "6.5-hour core session",
          "Nearly continuous weekday trading",
        ],
        [
          "New York Opening",

          <Value key="stocks-open">
            09:30 ET
          </Value>,

          <Value key="forex-open">
            08:00 ET
          </Value>,
        ],
        [
          "Extended Trading",
          "Depends on the venue and broker",
          "Overlapping global sessions",
        ],
        [
          "Market Holidays",
          "Exchange holiday calendar",
          "Liquidity and broker schedules",
        ],
        [
          "Major Market Drivers",
          "Corporate earnings, rates and economic data",
          "Interest rates, inflation and economic activity",
        ],
      ]}
      caption="The 08:00 ET New York forex session opening is a commonly used market-session reference, not the opening time of a centralised currency exchange."
    />
  );
}

/* =========================================================
   GLOBAL FOREX MARKET HOURS TOOL
========================================================= */

function MarketHoursCard() {

  const sessions = [
    {
      name: "Sydney",
      code: "au",
    },
    {
      name: "Tokyo",
      code: "jp",
    },
    {
      name: "London",
      code: "gb",
    },
    {
      name: "New York",
      code: "us",
    },
  ];

  return (
    <aside className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] p-4 sm:p-5">

        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 sm:h-14 sm:w-14">

          <Globe2
            size={28}
            className="text-[#e8bd64]"
          />

        </div>

        <div className="min-w-0 flex-1">

          <div className="text-[16px] font-black !leading-6 !text-white sm:text-[21px]">
            Global Forex Market Hours
          </div>

          <div className="mt-1 text-[11px] leading-6 text-slate-300 sm:text-[13px]">
            Check international forex trading sessions
            in your local time zone
          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-3 bg-[#f5f8fc] p-3 sm:grid-cols-4 sm:p-5">

        {sessions.map((session) => (

          <div
            key={session.code}
            className="flex min-w-0 items-center justify-center gap-2 rounded-lg border border-[#dce6ef] bg-white p-3 text-center"
          >

            <CountryFlag
              code={session.code}
              name={session.name}
            />

            <span className="text-[11px] font-black text-[#102747] sm:text-[12px]">
              {session.name}
            </span>

          </div>

        ))}

      </div>

      <div className="p-3 sm:p-5">

        <Link
          href={LINKS.marketHours}
          className="!flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#176ac8] px-3 text-center text-[12px] font-black !leading-5 !text-white !no-underline transition hover:bg-[#1058a9] sm:text-[15px]"
        >

          <Clock3
            size={20}
            className="shrink-0"
          />

          View Market Hours in Your Time Zone

          <ArrowRight
            size={17}
            className="shrink-0"
          />

        </Link>

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] p-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">
        This tool displays global forex trading
        sessions. It is not a live NYSE or Nasdaq
        equity-market status indicator.
      </div>

    </aside>
  );
}

/* =========================================================
   ECONOMIC NEWS TABLE
========================================================= */

function EconomicNewsTable() {

  return (
    <DataTable
      headers={[
        "Economic Event",
        "Potential Impact on US Stocks",
      ]}
      widths={[
        "37%",
        "63%",
      ]}
      mobileCards
      rows={[
        [
          <strong key="fed">
            Federal Reserve — FOMC
          </strong>,

          "Influences borrowing costs, financial conditions and equity valuation expectations.",
        ],
        [
          <strong key="cpi">
            Consumer Price Index — CPI
          </strong>,

          "Helps shape inflation expectations and the outlook for monetary policy.",
        ],
        [
          <strong key="nfp">
            Non-Farm Payrolls — NFP
          </strong>,

          "Provides information about US employment conditions and economic momentum.",
        ],
        [
          <strong key="gdp">
            Gross Domestic Product — GDP
          </strong>,

          "Measures economic output and provides insight into growth conditions.",
        ],
        [
          <strong key="retail">
            Retail Sales
          </strong>,

          "Provides an indication of consumer demand and spending activity.",
        ],
        [
          <strong key="pmi">
            Purchasing Managers' Index — PMI
          </strong>,

          "Provides information about manufacturing and services business activity.",
        ],
        [
          <strong key="earnings">
            Corporate Earnings
          </strong>,

          "May directly affect individual share prices and related industry sectors.",
        ],
      ]}
    />
  );
}

/* =========================================================
   ECONOMIC CALENDAR + FEDERAL RESERVE
========================================================= */

function EconomicToolsShowcase() {

  const items = [
    {
      title: "Economic Calendar",

      subtitle: "Global Economic Events",

      description:
        "Track scheduled US economic releases, actual results, consensus forecasts and previous readings. Explore event-specific market reactions when historical data is available.",

      features: [
        "US Inflation and Employment Data",
        "Actual, Forecast and Previous Readings",
        "Economic News Market Impact",
      ],

      href: LINKS.economicCalendar,

      button: "View Economic Calendar",

      icon: CalendarDays,
    },
    {
      title: "US Interest Rates",

      subtitle: "Federal Reserve — FOMC",

      description:
        "Follow Federal Reserve interest rate decisions, upcoming policy meetings and historical monetary policy changes that may influence US financial markets.",

      features: [
        "Current US Interest Rate",
        "Upcoming Federal Reserve Meetings",
        "Historical Interest Rate Decisions",
      ],

      href: LINKS.fed,

      button: "View Federal Reserve Rates",

      icon: Landmark,
    },
  ];

  return (
    <aside className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="relative overflow-hidden bg-gradient-to-r from-[#102747] to-[#24486c] px-4 py-5 sm:px-6 sm:py-6">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full border-[28px] border-white/5"
        />

        <div className="relative flex items-center gap-3">

          <ChartNoAxesCombined
            size={32}
            className="shrink-0 text-[#e8bd64]"
          />

          <div className="min-w-0 flex-1">

            <div className="text-[16px] font-black !leading-6 !text-white sm:text-[22px] sm:!leading-8">
              Follow the News Before Wall Street Opens
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-300 sm:text-[13px]">
              Economic analysis tools from Broker Alarab
            </div>

          </div>

        </div>

      </div>

      <div className="grid grid-cols-1 items-stretch gap-3 bg-[#f5f8fc] p-3 sm:grid-cols-2 sm:p-5">

        {items.map((item) => {

          const Icon = item.icon;

          return (
            <div
              key={item.href}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-4"
            >

              <div className="flex items-center gap-3">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">

                  <Icon size={25} />

                </div>

                <div className="min-w-0 flex-1">

                  <div className="text-[14px] font-black !leading-6 text-[#102747] sm:text-[17px]">
                    {item.title}
                  </div>

                  <div className="mt-1 text-[10px] font-semibold leading-5 text-slate-500">
                    {item.subtitle}
                  </div>

                </div>

              </div>

              <p className="!mb-0 !mt-4 flex-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {item.description}
              </p>

              <div className="mt-4 space-y-3">

                {item.features.map((feature) => (

                  <div
                    key={feature}
                    className="flex items-start gap-2 text-[11px] font-bold leading-6 text-[#102747] sm:text-[12px]"
                  >

                    <CheckCircle2
                      size={16}
                      className="mt-1 shrink-0 text-[#14876b]"
                    />

                    {feature}

                  </div>

                ))}

              </div>

              <Link
                href={item.href}
                className="mt-5 !flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-2 text-center text-[12px] font-black !leading-5 !text-white !no-underline transition hover:bg-[#1058a9] sm:text-[13px]"
              >

                {item.button}

                <ArrowRight
                  size={16}
                  className="shrink-0"
                />

              </Link>

            </div>
          );
        })}

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">
        Economic release schedules and market
        impact analysis depend on available data.
        The economic calendar does not necessarily
        include every corporate earnings announcement.
      </div>

    </aside>
  );
}

/* =========================================================
   INTRADAY MARKET ACTIVITY
========================================================= */

const MARKET_ACTIVITY = [
  {
    title: "Opening Hour",

    time: "09:30 – 10:30",

    subtitle: "Opening Bell",

    description:
      "Markets react to new information, overnight developments and orders accumulated before the regular session. Individual shares may experience rapid price changes.",

    icon: TrendingUp,

    color: "bg-[#edf4fc] text-[#176ac8]",
  },
  {
    title: "Midday Trading",

    time: "10:30 – 15:00",

    subtitle: "Mid-Session Activity",

    description:
      "Trading activity varies across securities. Some stocks may experience quieter periods unless new economic information or company announcements emerge.",

    icon: Sun,

    color: "bg-amber-50 text-amber-600",
  },
  {
    title: "Closing Hour",

    time: "15:00 – 16:00",

    subtitle: "Closing Bell",

    description:
      "Market activity may increase as institutional investors rebalance portfolios, closing orders are processed and traders manage outstanding positions.",

    icon: Timer,

    color: "bg-emerald-50 text-[#14876b]",
  },
];

function MarketActivityCards() {

  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 lg:grid-cols-3">

      {MARKET_ACTIVITY.map((item) => {

        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
          >

            <div className="bg-[#102747] px-4 py-3 text-center">

              <div className="text-[14px] font-black !text-white sm:text-[16px]">
                {item.title}
              </div>

              <div className="mt-1 text-[10px] text-slate-300">
                {item.subtitle}
              </div>

            </div>

            <div className="flex flex-1 flex-col items-center p-4">

              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}
              >

                <Icon size={25} />

              </div>

              <div className="mt-3 text-center text-[23px] font-black text-[#176ac8]">
                {item.time}
              </div>

              <div className="mt-1 text-[10px] text-slate-500">
                Eastern Time
              </div>

              <p className="!mb-0 !mt-4 flex-1 text-center text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {item.description}
              </p>

            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   REAL STOCKS VS STOCK CFDS
========================================================= */

function StocksCFDsComparison() {

  return (
    <div className="!my-6">

      <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

        {[
          {
            name: "Real Stocks",

            title: "Direct Share Ownership",

            description:
              "Purchasing actual shares provides an ownership interest in a company, subject to the share class, account structure and custody arrangements.",

            features: [
              "Ownership of underlying shares",
              "Potential dividend entitlement",
              "Exchange and broker trading schedules",
              "Shareholder rights where applicable",
            ],

            icon: Building2,
          },
          {
            name: "Stock CFDs",

            title: "Contracts for Difference",

            description:
              "A financial derivative that tracks movements in an underlying share price without providing direct ownership of that share. Leverage may be available.",

            features: [
              "No direct ownership of the shares",
              "Leverage may be available",
              "Potential overnight financing charges",
              "Broker-defined contract trading hours",
            ],

            icon: ArrowLeftRight,
          },
        ].map((item) => {

          const Icon = item.icon;

          return (
            <div
              key={item.name}
              className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
            >

              <div className="flex min-h-[80px] items-center gap-3 bg-[#102747] px-4 py-4">

                <Icon
                  size={24}
                  className="shrink-0 text-[#e8bd64]"
                />

                <div className="min-w-0">

                  <div className="text-[14px] font-black !text-white sm:text-[16px]">
                    {item.name}
                  </div>

                  <div className="mt-1 text-[11px] text-slate-300">
                    {item.title}
                  </div>

                </div>

              </div>

              <div className="flex flex-1 flex-col p-4">

                <p className="!m-0 flex-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                  {item.description}
                </p>

                <div className="mt-4 space-y-3">

                  {item.features.map((feature) => (

                    <div
                      key={feature}
                      className="flex items-start gap-2 text-[11px] font-bold leading-6 text-[#102747] sm:text-[12px]"
                    >

                      <CheckCircle2
                        size={16}
                        className="mt-1 shrink-0 text-[#176ac8]"
                      />

                      {feature}

                    </div>

                  ))}

                </div>

              </div>

            </div>
          );
        })}

      </div>

      <DataTable
        headers={[
          "Feature",
          "Real Stocks",
          "Stock CFDs",
        ]}
        widths={[
          "30%",
          "35%",
          "35%",
        ]}
        mobileCards
        rows={[
          [
            "Ownership",
            "Ownership of underlying shares",
            "No direct ownership",
          ],
          [
            "Leverage",
            "Depends on the account type",
            "May be available under broker conditions",
          ],
          [
            "Trading Hours",
            "Exchange and broker availability",
            "Contract-specific broker schedule",
          ],
          [
            "Dividends",
            "Eligible shareholders may receive dividends",
            "Cash adjustments may apply",
          ],
          [
            "Overnight Financing",
            "May apply when using margin",
            "May apply to overnight positions",
          ],
          [
            "Extended Trading",
            "Depends on venue and account access",
            "Not automatically available",
          ],
        ]}
        caption="Product availability, costs, trading restrictions and regulatory protections depend on the financial instrument, broker and jurisdiction."
      />

    </div>
  );
}

/* =========================================================
   RELATED ARTICLE CARD
========================================================= */

function RelatedArticle({
  href,
  title,
  description,
}: {
  href: string;
  title: string;
  description: string;
}) {

  return (
    <Link
      href={href}
      className="!my-5 !flex min-w-0 items-center gap-3 rounded-xl border border-blue-100 bg-[#f5f8fc] p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:gap-4 sm:p-5"
    >

      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e5effb] text-[#176ac8] sm:h-14 sm:w-14">

        <BookOpen size={24} />

      </span>

      <div className="min-w-0 flex-1">

        <div className="mb-1 text-[10px] font-bold text-[#176ac8]">
          Related Reading
        </div>

        <div className="text-[13px] font-black !leading-6 !text-[#102747] sm:text-[16px]">
          {title}
        </div>

        <div className="mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">
          {description}
        </div>

      </div>

      <ArrowRight
        size={19}
        className="shrink-0 text-[#176ac8]"
      />

    </Link>
  );
}

/* =========================================================
   FINAL PLATFORM LINKS
========================================================= */

const PLATFORM_SECTIONS = [
  {
    title: "Economic Calendar",

    description:
      "Track economic releases and scheduled financial market events.",

    href: LINKS.economicCalendar,

    icon: CalendarDays,
  },
  {
    title: "US Interest Rates",

    description:
      "Follow Federal Reserve decisions and monetary policy developments.",

    href: LINKS.fed,

    icon: Landmark,
  },
  {
    title: "Global Forex Market Hours",

    description:
      "Explore forex trading sessions in your local time zone.",

    href: LINKS.marketHours,

    icon: Clock3,
  },
  {
    title: "Compare Forex Brokers",

    description:
      "Compare broker reviews, account conditions and regulatory information.",

    href: LINKS.compare,

    icon: ArrowLeftRight,
  },
  {
    title: "Compare Trading Accounts",

    description:
      "Explore account types, trading costs and available features.",

    href: LINKS.compareAccounts,

    icon: Layers3,
  },
  {
    title: "Broker Licence Verification",

    description:
      "Learn about financial regulators and how to verify broker licences.",

    href: LINKS.licenses,

    icon: ShieldCheck,
  },
];

function PlatformNavigation() {

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {PLATFORM_SECTIONS.map((item) => {

        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            className="!flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6ef] bg-white p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:p-4"
          >

            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-12 sm:w-12">

              <Icon size={23} />

            </span>

            <div className="min-w-0 flex-1">

              <div className="text-[13px] font-black !leading-6 !text-[#102747] sm:text-[15px]">
                {item.title}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">
                {item.description}
              </div>

            </div>

            <ArrowRight
              size={16}
              className="shrink-0 text-[#176ac8]"
            />

          </Link>
        );
      })}

    </div>
  );
}

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

function ArticleSources() {

  return (
    <div className="!my-5 overflow-hidden rounded-xl border border-[#dce6ef] bg-[#f8fafc]">

      {sources.map((source, index) => (

        <a
          key={source.url}
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`group !flex items-center gap-3 px-3 py-3.5 !no-underline transition hover:bg-blue-50 sm:px-4 ${
            index !== sources.length - 1
              ? "border-b border-[#dce6ef]"
              : ""
          }`}
        >

          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#e7effb] text-[11px] font-black text-[#176ac8]">
            {String(index + 1).padStart(2, "0")}
          </span>

          <span className="min-w-0 flex-1 text-[11px] font-bold leading-6 !text-[#176ac8] group-hover:underline sm:text-[13px]">
            {source.title}
          </span>

          <ExternalLink
            size={15}
            className="shrink-0 text-slate-400"
          />

        </a>

      ))}

    </div>
  );
}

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
        __html: JSON.stringify(schema).replace(
          /</g,
          "\\u003c"
        ),
      }}
    />
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function USStockMarketHoursPage() {

  const {
    firstGroup,
    secondGroup,
  } = await getBrokerGroups();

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
            <Strong>
              What time does the US stock market
              open and close?
            </Strong>{" "}
            The regular trading session of the
            New York Stock Exchange (NYSE) and
            Nasdaq begins at 9:30 AM and ends
            at 4:00 PM Eastern Time, Monday
            through Friday, excluding market
            holidays and scheduled early closures.
          </Paragraph>

          <Paragraph>
            For international traders in Malaysia,
            Indonesia, Thailand, Singapore, the
            United Kingdom and South Africa,
            US stock market opening times depend
            on the local time zone and changes
            to US daylight saving time.
          </Paragraph>

          <Paragraph>
            This comprehensive guide from
            Broker Alarab explains regular US
            equity trading hours, local opening
            and closing times across international
            markets, pre-market and after-hours
            sessions, the expanded 23/5 trading
            framework, and the economic events
            that may influence US stocks and
            major equity indices.
          </Paragraph>

        </>
      }
    >

      {/* =====================================================
          SECTION 1
          REGULAR US STOCK MARKET HOURS
      ===================================================== */}

      <ArticleSection
        id="us-market-opening-hours"
        eyebrow="US Equity Trading Hours"
        title="What Time Does the US Stock Market Open and Close?"
      >

        <Paragraph>
          The two major US equity exchanges,
          the New York Stock Exchange and
          Nasdaq, follow a regular cash equity
          trading session based on Eastern
          Time (ET), the local time zone
          used in New York.
        </Paragraph>

        <USMarketOverview />

        <Paragraph>
          The regular trading session lasts
          six and a half hours. This is the
          principal reference period for
          official stock opening and closing
          prices, major equity benchmarks
          and daily market performance.
        </Paragraph>

        <Paragraph>
          Although eligible US equities can
          also trade outside regular market
          hours, extended trading availability
          depends on the exchange, execution
          venue, financial instrument and
          broker providing access.
        </Paragraph>

        <Note title="Stock Market Hours Are Different From Forex Market Hours">
          The US equity market opening time
          of 9:30 AM ET should not be confused
          with the conventional New York
          forex session opening around
          8:00 AM ET. Forex is a decentralised
          market rather than a single stock
          exchange operating a fixed daily session.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 2
          INTERNATIONAL TRADING HOURS
      ===================================================== */}

      <ArticleSection
        id="international-market-hours"
        eyebrow="US Market Hours Around the World"
        title="US Stock Market Opening and Closing Times by Country"
      >

        <Paragraph>
          Understanding the time difference
          between New York and your local
          market is particularly important
          when trading US stocks from Asia,
          Europe or Africa.
        </Paragraph>

        <Paragraph>
          For traders in Southeast Asia,
          the regular US stock market session
          generally begins during the evening
          and continues into the following
          morning.
        </Paragraph>

        <InternationalMarketHours />

        <SubHeading>
          What Time Does the US Stock Market
          Open in Malaysia?
        </SubHeading>

        <Paragraph>
          Malaysia follows Malaysia Time
          (MYT), which is UTC+8 throughout
          the year.
        </Paragraph>

        <Paragraph>
          During US daylight saving time,
          the regular US stock market session
          opens at 9:30 PM in Malaysia and
          closes at 4:00 AM the following
          morning.
        </Paragraph>

        <Paragraph>
          During US standard time, the
          opening moves to 10:30 PM Malaysia
          time, with the session ending
          at 5:00 AM the following day.
        </Paragraph>

        <SubHeading>
          US Stock Market Opening Time in Indonesia
        </SubHeading>

        <Paragraph>
          Indonesia has three time zones.
          Traders in Jakarta use Western
          Indonesian Time (WIB), while
          Bali and other central regions
          use WITA. Eastern regions,
          including Papua, use WIT.
        </Paragraph>

        <DataTable
          headers={[
            "Indonesian Time Zone",
            "US Summer Opening",
            "US Winter Opening",
          ]}
          widths={[
            "40%",
            "30%",
            "30%",
          ]}
          mobileCards
          rows={[
            [
              "Jakarta — WIB (UTC+7)",

              <Value key="wib-s">
                8:30 PM
              </Value>,

              <Value key="wib-w">
                9:30 PM
              </Value>,
            ],
            [
              "Bali — WITA (UTC+8)",

              <Value key="wita-s">
                9:30 PM
              </Value>,

              <Value key="wita-w">
                10:30 PM
              </Value>,
            ],
            [
              "Papua — WIT (UTC+9)",

              <Value key="wit-s">
                10:30 PM
              </Value>,

              <Value key="wit-w">
                11:30 PM
              </Value>,
            ],
          ]}
          caption="Regular US equity session opening times across Indonesia's three time zones."
        />

        <SubHeading>
          US Stock Market Hours in Thailand
          and Singapore
        </SubHeading>

        <Paragraph>
          Traders in Thailand can follow
          the regular US opening bell at
          8:30 PM during US daylight saving
          time and 9:30 PM during US
          standard time.
        </Paragraph>

        <Paragraph>
          Singapore is one hour ahead of
          Thailand. The regular US equity
          session therefore opens at
          9:30 PM or 10:30 PM Singapore
          Time, depending on the US
          seasonal clock.
        </Paragraph>

        <AsiaTradingExamples />

        <SubHeading>
          What Time Does the US Stock Market
          Open in the UK?
        </SubHeading>

        <Paragraph>
          The regular US stock market session
          normally runs from 2:30 PM to
          9:00 PM UK time.
        </Paragraph>

        <Paragraph>
          However, the United States and
          United Kingdom change their clocks
          on different dates. During the
          resulting transition periods,
          the US market opens at 1:30 PM
          and closes at 8:00 PM UK time.
        </Paragraph>

        <SubHeading>
          US Stock Market Hours in South Africa
        </SubHeading>

        <Paragraph>
          South Africa uses South African
          Standard Time (SAST), or UTC+2,
          throughout the year.
        </Paragraph>

        <Paragraph>
          The US stock market opens at
          3:30 PM South African time during
          US daylight saving time and
          at 4:30 PM during US standard
          time.
        </Paragraph>

        <Note title="Pay Attention to the Local Calendar Date">
          In Malaysia, Indonesia, Thailand
          and Singapore, the regular US
          trading session generally ends
          on the following local calendar
          day. A Friday trading session
          in New York may therefore close
          early on Saturday morning in
          Southeast Asia.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 3
          DAYLIGHT SAVING TIME
      ===================================================== */}

      <ArticleSection
        id="daylight-saving-time"
        eyebrow="Eastern Time and International Time Zones"
        title="How Does US Daylight Saving Time Affect Stock Market Hours?"
      >

        <Paragraph>
          New York alternates between
          Eastern Standard Time (EST)
          and Eastern Daylight Time (EDT).
          The regular opening and closing
          times remain unchanged in New York,
          but their equivalents in other
          countries may shift by one hour.
        </Paragraph>

        <DaylightSavingCards />

        <Paragraph>
          Eastern Standard Time is five
          hours behind Coordinated Universal
          Time (UTC−5), while Eastern Daylight
          Time is four hours behind UTC
          (UTC−4).
        </Paragraph>

        <DataTable
          headers={[
            "US Time Zone",
            "Market Open (UTC)",
            "Market Close (UTC)",
          ]}
          mobileCards
          rows={[
            [
              "EDT — US Summer",

              <Value key="summer-open">
                13:30
              </Value>,

              <Value key="summer-close">
                20:00
              </Value>,
            ],
            [
              "EST — US Winter",

              <Value key="winter-open">
                14:30
              </Value>,

              <Value key="winter-close">
                21:00
              </Value>,
            ],
          ]}
          caption="The regular equity session remains 09:30–16:00 in New York. Its equivalent UTC time changes with the US seasonal clock."
        />

        <SubHeading>
          When Do the US Clocks Change in 2027?
        </SubHeading>

        <Paragraph>
          Under the current US daylight
          saving rules, New York moves to
          daylight saving time on 14 March
          2027 and returns to standard
          time on 7 November 2027.
        </Paragraph>

        <Paragraph>
          Malaysia, Indonesia, Thailand,
          Singapore and South Africa do
          not currently observe seasonal
          clock changes. As a result,
          US market opening times in these
          countries shift by one hour when
          New York changes its clocks.
        </Paragraph>

        <Paragraph>
          The UK follows a different
          daylight saving calendar.
          In 2027, the regular US market
          session is expected to run from
          1:30 PM to 8:00 PM UK time on
          trading days between 15 and
          26 March, and between 1 and
          5 November, subject to exchange
          holidays and special schedules.
        </Paragraph>

        <Note title="EST Is Not the Same as ET">
          Eastern Time (ET) refers to
          whichever seasonal time is
          currently in effect in New York.
          EST specifically means UTC−5,
          while EDT means UTC−4. Using
          EST throughout the year can
          lead to incorrect international
          trading-time conversions.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 4
          NYSE VS NASDAQ
      ===================================================== */}

      <ArticleSection
        id="nyse-vs-nasdaq"
        eyebrow="Major US Equity Exchanges"
        title="NYSE vs Nasdaq: Do They Have the Same Trading Hours?"
      >

        <Paragraph>
          The US stock market includes
          several registered securities
          exchanges and other execution
          venues. The New York Stock
          Exchange and Nasdaq are among
          the most widely recognised
          equity exchanges internationally.
        </Paragraph>

        <ExchangeComparisonCards />

        <Paragraph>
          Both exchanges use regular
          equity trading hours from
          9:30 AM to 4:00 PM Eastern
          Time. However, their listing
          arrangements, market structures
          and extended trading schedules
          can differ.
        </Paragraph>

        <SubHeading>
          Is Nasdaq a Stock Exchange or a Stock Index?
        </SubHeading>

        <Paragraph>
          Nasdaq is a securities exchange.
          The Nasdaq Composite and Nasdaq-100
          are financial indices designed
          to measure the performance of
          defined groups of securities.
        </Paragraph>

        <Paragraph>
          Trading a Nasdaq-100 futures
          contract, exchange-traded fund
          or CFD does not necessarily
          provide direct ownership of
          every company included in the
          index.
        </Paragraph>

        <Paragraph>
          Each financial product may have
          its own trading schedule, pricing
          methodology, costs and risk
          characteristics.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 5
          FIRST BROKER GROUP
          CAPITAL.COM — EXNESS — XS
      ===================================================== */}

      <ArticleSection
        id="us-stock-trading-brokers"
        eyebrow="International Trading Platforms"
        title="US Stock and Index Trading Brokers"
      >

        <Paragraph>
          International investors may access
          US equity markets through securities
          brokers, derivatives platforms
          or other financial service providers.
        </Paragraph>

        <Paragraph>
          Depending on the broker, account
          type and jurisdiction, available
          products may include share CFDs,
          stock index CFDs, exchange-traded
          securities or other instruments
          linked to US financial markets.
        </Paragraph>

        <BrokerShowcase
          brokers={firstGroup}
          variant="stocks"
        />

        <Paragraph>
          Traders based in Malaysia,
          Indonesia, Thailand and other
          international markets should verify
          whether a broker accepts clients
          from their country and which legal
          entity would be responsible for
          their account.
        </Paragraph>

        <Paragraph>
          Product availability, local
          restrictions, leverage limits and
          investor protections may differ
          between the entities operated
          by the same broker.
        </Paragraph>

        <Paragraph>
          Explore our independent{" "}
          <InternalLink href={LINKS.brokers}>
            broker reviews
          </InternalLink>
          {" "}to learn more about regulatory
          information, trading platforms
          and account conditions before
          choosing a financial service provider.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 6
          EXTENDED TRADING HOURS
      ===================================================== */}

      <ArticleSection
        id="extended-trading-hours"
        eyebrow="Trading Outside Regular Market Hours"
        title="What Are US Pre-Market and After-Hours Trading Times?"
      >

        <Paragraph>
          US equity trading can extend
          beyond the regular session
          through early and late trading
          periods on participating venues.
        </Paragraph>

        <Paragraph>
          These sessions are commonly known
          as pre-market trading and
          after-hours trading.
        </Paragraph>

        <ExtendedTradingCards />

        <SubHeading>
          What Is Pre-Market Trading?
        </SubHeading>

        <Paragraph>
          Pre-market trading takes place
          before the official opening
          of the regular equity session.
          On venues offering the full
          early session, trading can
          begin at 4:00 AM Eastern Time.
        </Paragraph>

        <Paragraph>
          Investors may use this period
          to respond to international
          market movements, corporate
          announcements and US economic
          data released before the
          opening bell.
        </Paragraph>

        <SubHeading>
          What Happens After the US Stock Market Closes?
        </SubHeading>

        <Paragraph>
          After-hours trading generally
          takes place between 4:00 PM
          and 8:00 PM Eastern Time on
          participating markets.
        </Paragraph>

        <Paragraph>
          Some listed companies publish
          quarterly earnings after the
          regular session closes. Their
          share prices may react during
          the extended session rather
          than waiting for the following
          regular market opening.
        </Paragraph>

        <Paragraph>
          However, lower trading activity
          in certain securities may result
          in wider bid-ask spreads, reduced
          order depth and greater sensitivity
          to individual transactions.
        </Paragraph>

        <Note title="Extended Hours Do Not Guarantee Regular-Session Liquidity">
          Trading outside the core market
          session may involve different
          order types, execution procedures,
          available prices and risk
          conditions. Brokers may restrict
          access to particular sessions
          or securities.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 7
          23-HOUR STOCK MARKET TRADING
      ===================================================== */}

      <ArticleSection
        id="23-hour-trading"
        eyebrow="Extended Market Access"
        title="Is the US Stock Market Now Open 23 Hours a Day?"
      >

        <Paragraph>
          On 6 December 2026, Nasdaq
          and NYSE Arca introduced
          extended equity trading schedules
          supporting up to 23 hours of
          trading per day, five days
          per week.
        </Paragraph>

        <Paragraph>
          The expanded framework includes
          an overnight trading session
          while maintaining the existing
          regular market hours from
          9:30 AM to 4:00 PM Eastern Time.
        </Paragraph>

        <TradingTimeline />

        <SubHeading>
          How Does the 23/5 Stock Trading Schedule Work?
        </SubHeading>

        <Paragraph>
          Under the standard extended
          schedule, the trading week
          begins at 9:00 PM Eastern Time
          on Sunday and concludes at
          8:00 PM on Friday.
        </Paragraph>

        <Paragraph>
          A daily operational pause between
          8:00 PM and 9:00 PM supports
          essential market processing
          and the transition to the
          next trading day.
        </Paragraph>

        <Paragraph>
          This schedule does not mean that
          all US exchanges now provide
          identical trading hours. NYSE
          Arca is a separate exchange
          within the NYSE group, and
          its extended schedule should
          not automatically be attributed
          to the main NYSE market.
        </Paragraph>

        <SubHeading>
          What Does Overnight US Stock Trading
          Mean for Investors in Asia?
        </SubHeading>

        <Paragraph>
          The introduction of longer US
          equity trading sessions is
          particularly relevant to investors
          in Southeast Asia.
        </Paragraph>

        <Paragraph>
          Previously, the regular US
          market session largely took
          place at night in Malaysia,
          Indonesia, Thailand and Singapore.
          Overnight US trading can make
          eligible American securities
          available during local Asian
          business hours.
        </Paragraph>

        <AsiaOvernightTradingTable />

        <Paragraph>
          For example, the standard
          overnight US session corresponds
          to 9:00 AM through 4:00 PM
          Malaysia Time during US daylight
          saving time.
        </Paragraph>

        <Paragraph>
          In Jakarta and Bangkok, the
          same session corresponds to
          8:00 AM through 3:00 PM local
          time during that period.
        </Paragraph>

        <Paragraph>
          Whether an individual trader
          can access these sessions
          depends on their broker,
          account permissions, available
          instruments and applicable
          jurisdictional requirements.
        </Paragraph>

        <div className="!my-5 rounded-xl border border-blue-100 bg-[#edf4fc] p-4">

          <div className="flex items-start gap-3">

            <Info
              size={22}
              className="mt-1 shrink-0 text-[#176ac8]"
            />

            <div className="min-w-0 flex-1">

              <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                Official Extended Trading Information
              </div>

              <p className="!mb-0 !mt-1 text-[12px] leading-7 text-slate-600">
                Consult the official exchange
                resources for current overnight
                trading schedules, eligible
                securities and market operating
                procedures.
              </p>

            </div>

          </div>

          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">

            <a
              href="https://www.nasdaq.com/23-5-trading"
              target="_blank"
              rel="noopener noreferrer"
              className="!flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-2 text-center text-[11px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-50"
            >

              Nasdaq 23/5 Trading

              <ExternalLink
                size={14}
                className="shrink-0"
              />

            </a>

            <a
              href="https://www.nyse.com/trade/equities/extended-hours-trading"
              target="_blank"
              rel="noopener noreferrer"
              className="!flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-2 text-center text-[11px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-50"
            >

              NYSE Extended Hours

              <ExternalLink
                size={14}
                className="shrink-0"
              />

            </a>

          </div>

        </div>

        <Note title="23/5 Trading Is Not the Same as 24/7 Trading">
          The expanded schedule still
          includes a daily operational
          break, a weekend closure
          and exchange-specific holiday
          arrangements. Overnight liquidity
          and available prices may also
          differ significantly from
          regular market conditions.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 8
          MARKET HOLIDAYS AND EARLY CLOSURES
      ===================================================== */}

      <ArticleSection
        id="us-stock-market-holidays"
        eyebrow="US Equity Exchange Holiday Calendar"
        title="US Stock Market Holidays and Early Closing Days in 2027"
      >

        <Paragraph>
          Although US stock exchanges
          normally operate from Monday
          through Friday, the regular
          trading session is closed
          on designated exchange holidays.
        </Paragraph>

        <Paragraph>
          US stock market holidays do
          not necessarily match every
          federal public holiday. Exchange
          calendars may also observe
          certain holidays on alternative
          weekdays when their usual dates
          fall on a weekend.
        </Paragraph>

        <HolidayCalendar />

        <SubHeading>
          What Time Does the US Stock Market Close Early?
        </SubHeading>

        <Paragraph>
          On scheduled early closing
          days, the regular equity
          session may end at 1:00 PM
          Eastern Time rather than the
          usual 4:00 PM.
        </Paragraph>

        <EarlyCloseCard />

        <Paragraph>
          An early closing day shortens
          the regular equity trading
          session by three hours.
        </Paragraph>

        <Paragraph>
          For international traders,
          the corresponding local
          closing time depends on
          both the local time zone
          and the US seasonal clock.
        </Paragraph>

        <InternationalEarlyCloseTable />

        <Note title="Always Check the Official Exchange Calendar">
          The 2027 holiday dates are
          based on the published NYSE
          calendar. Check official exchange
          notices and your broker's holiday
          schedule before trading around
          holidays, exceptional closures
          or shortened sessions.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 9
          US STOCK MARKET INDICES
      ===================================================== */}

      <ArticleSection
        id="us-stock-market-indices"
        eyebrow="US Equity Market Benchmarks"
        title="Major US Stock Market Indices and Their Trading Hours"
      >

        <Paragraph>
          US stock market indices help
          investors monitor groups of
          companies and assess broader
          equity market performance.
        </Paragraph>

        <Paragraph>
          Some benchmarks focus on large
          American corporations, while
          others track specific listing
          groups, market segments or
          smaller companies.
        </Paragraph>

        <USIndicesCards />

        <SubHeading>
          What Are the S&amp;P 500 Trading Hours?
        </SubHeading>

        <Paragraph>
          The regular US cash equity
          session runs from 9:30 AM
          to 4:00 PM Eastern Time.
          The S&amp;P 500 tracks the
          performance of underlying
          US equities rather than
          functioning as an exchange
          itself.
        </Paragraph>

        <Paragraph>
          Futures, ETFs and CFDs linked
          to the S&amp;P 500 may have
          different trading schedules
          depending on the product
          and execution venue.
        </Paragraph>

        <SubHeading>
          Nasdaq 100 and Dow Jones Trading Hours
        </SubHeading>

        <Paragraph>
          Financial products linked to
          the Nasdaq-100 and Dow Jones
          Industrial Average may remain
          available outside the underlying
          regular cash equity session.
        </Paragraph>

        <Paragraph>
          For example, index futures
          generally operate according to
          derivatives exchange schedules,
          while index CFD hours are
          determined by the broker's
          contract specifications.
        </Paragraph>

        <Note title="Broker Symbols and Contract Hours May Differ">
          US500, NAS100, US30 and US2000
          are examples of symbols used
          by some brokers. They are not
          universal ticker symbols and
          do not guarantee identical
          instruments, pricing or trading
          schedules.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 10
          STOCK MARKET VS FOREX
      ===================================================== */}

      <ArticleSection
        id="stock-market-vs-forex"
        eyebrow="Understanding Financial Market Sessions"
        title="US Stock Market Hours vs Forex Market Hours"
      >

        <Paragraph>
          The US stock market and the
          global forex market have
          different operating structures.
          Equity exchanges follow defined
          trading sessions, while the
          foreign exchange market operates
          through a global network of
          banks, financial institutions
          and liquidity providers.
        </Paragraph>

        <StockMarketForexTable />

        <Paragraph>
          The conventional New York forex
          session begins around 8:00 AM
          local time, approximately
          90 minutes before the regular
          US stock market opening.
        </Paragraph>

        <Paragraph>
          The London forex session may
          still be active when the New
          York session begins, creating
          an overlap between European
          and North American market
          activity.
        </Paragraph>

        <Paragraph>
          This overlap should not be
          confused with the opening
          or closing schedule of the
          NYSE or Nasdaq regular
          equity trading sessions.
        </Paragraph>

        <RelatedArticle
          href={LINKS.londonSession}
          title="London Forex Session: Trading Hours and Major Currency Pairs"
          description="Explore London forex trading hours, international time conversions and the London–New York session overlap."
        />

        <RelatedArticle
          href={LINKS.forexMarketHours}
          title="Forex Market Hours: When Does the Forex Market Open and Close?"
          description="Understand the Sydney, Tokyo, London and New York forex trading sessions."
        />

      </ArticleSection>

      {/* =====================================================
          SECTION 11
          GLOBAL FOREX MARKET HOURS TOOL
      ===================================================== */}

      <ArticleSection
        id="global-market-hours"
        eyebrow="International Trading Session Tools"
        title="How to Check Global Market Hours in Your Local Time Zone"
      >

        <Paragraph>
          International traders frequently
          monitor several markets operating
          across different time zones.
          Seasonal clock changes can make
          manual conversions particularly
          inconvenient.
        </Paragraph>

        <Paragraph>
          The Broker Alarab global forex
          market hours tool provides
          information about the four
          major currency trading sessions
          and their local time equivalents.
        </Paragraph>

        <MarketHoursCard />

        <Paragraph>
          For traders in Malaysia,
          Indonesia and Thailand, the
          Sydney and Tokyo sessions
          generally overlap with local
          daytime hours, while London
          and New York activity extends
          into the afternoon or evening.
        </Paragraph>

        <Paragraph>
          To confirm whether the US
          stock market is open on a
          particular day, use the official
          exchange calendar rather than
          relying solely on a forex
          trading-session indicator.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 12
          ECONOMIC EVENTS AND FEDERAL RESERVE
      ===================================================== */}

      <ArticleSection
        id="economic-news"
        eyebrow="Economic Releases and US Equity Markets"
        title="Which Economic Events Affect the US Stock Market?"
      >

        <Paragraph>
          US equity prices respond to
          corporate earnings, economic
          conditions, interest rate
          expectations and changes in
          investor risk sentiment.
        </Paragraph>

        <Paragraph>
          Understanding when important
          economic releases are scheduled
          can help market participants
          interpret volatility before
          and during the regular US
          trading session.
        </Paragraph>

        <EconomicNewsTable />

        <SubHeading>
          What Time Is Important US Economic Data Released?
        </SubHeading>

        <Paragraph>
          Several major US economic
          indicators, including regularly
          scheduled inflation and employment
          releases, are published at
          8:30 AM Eastern Time.
        </Paragraph>

        <Paragraph>
          This is one hour before the
          regular stock market opening.
          Equity index futures and
          eligible extended-session
          securities may react before
          the opening bell.
        </Paragraph>

        <DataTable
          headers={[
            "Country / Region",
            "8:30 AM ET — US Summer",
            "8:30 AM ET — US Winter",
          ]}
          widths={[
            "36%",
            "32%",
            "32%",
          ]}
          mobileCards
          rows={[
            [
              "Malaysia / Singapore",

              <Value key="my-news-s">
                20:30
              </Value>,

              <Value key="my-news-w">
                21:30
              </Value>,
            ],
            [
              "Indonesia (WIB) / Thailand",

              <Value key="id-news-s">
                19:30
              </Value>,

              <Value key="id-news-w">
                20:30
              </Value>,
            ],
            [
              "United Kingdom",

              <Value key="gb-news-s">
                13:30*
              </Value>,

              <Value key="gb-news-w">
                13:30
              </Value>,
            ],
            [
              "South Africa",

              <Value key="za-news-s">
                14:30
              </Value>,

              <Value key="za-news-w">
                15:30
              </Value>,
            ],
          ]}
          caption="Illustrative local conversions for releases scheduled at 08:30 ET. *UK time is 12:30 during the US–UK daylight saving transition mismatch. Always check the confirmed release schedule."
        />

        <EconomicToolsShowcase />

        <SubHeading>
          How Do Federal Reserve Interest Rates
          Affect US Stock Prices?
        </SubHeading>

        <Paragraph>
          Federal Reserve monetary policy
          influences borrowing costs,
          financial conditions and
          expectations about future
          economic growth.
        </Paragraph>

        <Paragraph>
          Higher interest rates may
          increase financing expenses
          and place pressure on certain
          equity valuations. Lower rates
          may support economic activity
          under some conditions.
        </Paragraph>

        <Paragraph>
          Nevertheless, stock prices
          do not automatically rise
          following an interest rate
          reduction or decline following
          a rate increase.
        </Paragraph>

        <Paragraph>
          Market expectations, earnings
          prospects and the economic
          reasons behind the central
          bank's decision can be equally
          important in determining
          the market response.
        </Paragraph>

        <Paragraph>
          Follow our dedicated{" "}
          <InternalLink href={LINKS.fed}>
            Federal Reserve interest rate page
          </InternalLink>
          {" "}for monetary policy information,
          and use the{" "}
          <InternalLink href={LINKS.economicCalendar}>
            economic calendar
          </InternalLink>
          {" "}to monitor available scheduled
          economic events in your selected
          time zone.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 13
          INTRADAY MARKET ACTIVITY
      ===================================================== */}

      <ArticleSection
        id="market-activity"
        eyebrow="Trading Volume, Liquidity and Volatility"
        title="When Is the US Stock Market Most Active?"
      >

        <Paragraph>
          Stock market activity is not
          evenly distributed throughout
          the regular trading session.
          The periods around the opening
          and closing bells often attract
          significant market attention.
        </Paragraph>

        <MarketActivityCards />

        <SubHeading>
          Why Can US Stock Prices Move Sharply
          at the Opening Bell?
        </SubHeading>

        <Paragraph>
          New information can accumulate
          between trading sessions,
          including international market
          developments, corporate earnings
          and economic announcements.
        </Paragraph>

        <Paragraph>
          When the regular market opens,
          queued orders and changes in
          investor expectations may
          contribute to rapid price
          adjustments.
        </Paragraph>

        <Paragraph>
          The official opening price
          can therefore differ substantially
          from the previous regular
          session's closing price.
        </Paragraph>

        <SubHeading>
          What Are the Risks of Trading During
          High-Activity Periods?
        </SubHeading>

        <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

          {[
            {
              title: "Price Volatility",

              description:
                "Stocks and indices may experience rapid price movements around important announcements or the market opening.",
            },
            {
              title: "Wider Bid-Ask Spreads",

              description:
                "Trading spreads may increase during periods of uncertainty, limited order depth or exceptional market conditions.",
            },
            {
              title: "Slippage",

              description:
                "An order may execute at a different price from the requested level, depending on available liquidity and execution conditions.",
            },
            {
              title: "Price Gaps",

              description:
                "An equity may open at a price significantly different from its previous regular-session closing price.",
            },
          ].map((item) => (

            <div
              key={item.title}
              className="flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-4"
            >

              <AlertTriangle
                size={21}
                className="mt-1 shrink-0 text-amber-600"
              />

              <div className="min-w-0 flex-1">

                <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                  {item.title}
                </div>

                <div className="mt-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                  {item.description}
                </div>

              </div>

            </div>

          ))}

        </div>

        <Note title="Higher Market Activity Does Not Guarantee Better Trading Results">
          There is no specific time of
          day that guarantees profitable
          trading. Risk depends on the
          instrument, position size,
          market liquidity, execution
          conditions and the trader's
          approach to risk management.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 14
          REAL STOCKS VS STOCK CFDS
      ===================================================== */}

      <ArticleSection
        id="stocks-vs-cfds"
        eyebrow="US Equity Trading Products"
        title="What Is the Difference Between Real Stocks and Stock CFDs?"
      >

        <Paragraph>
          International traders should
          distinguish between purchasing
          actual US shares and trading
          financial derivatives linked
          to their prices.
        </Paragraph>

        <Paragraph>
          Direct share ownership and
          contracts for difference involve
          different legal structures,
          financial costs, risks and
          trading arrangements.
        </Paragraph>

        <StocksCFDsComparison />

        <Paragraph>
          Purchasing an actual share
          provides an ownership interest
          subject to the account and
          custody arrangements. A stock
          CFD, by contrast, provides
          contractual exposure to the
          underlying price movement
          without direct ownership
          of the security.
        </Paragraph>

        <Paragraph>
          The introduction of extended
          US stock exchange hours does
          not automatically mean that
          every stock CFD or index CFD
          will be available during
          the new overnight session.
        </Paragraph>

        <Paragraph>
          CFD trading hours depend on
          the financial instrument
          offered by the broker and
          its underlying pricing,
          liquidity and risk management
          arrangements.
        </Paragraph>

        <Paragraph>
          Traders should review product
          specifications, contract sizes,
          margin requirements and applicable
          financing charges before
          opening a position.
        </Paragraph>

        <RelatedArticle
          href={LINKS.startingCapital}
          title="How Much Money Do You Need to Start Forex Trading?"
          description="Learn how trading capital, leverage, position sizes, margin requirements and risk management are connected."
        />

      </ArticleSection>

      {/* =====================================================
          SECTION 15
          SECOND BROKER GROUP
          IC MARKETS — PEPPERSTONE — ONEROYAL
      ===================================================== */}

      <ArticleSection
        id="compare-trading-brokers"
        eyebrow="Broker and Trading Account Comparisons"
        title="Compare US Index Trading Brokers"
      >

        <Paragraph>
          Trading conditions for US stock
          index products can vary between
          financial service providers.
          Important differences may include
          contract sizes, spreads, trading
          commissions, margin requirements
          and available execution hours.
        </Paragraph>

        <Paragraph>
          The following broker reviews
          provide additional information
          about trading accounts, platforms
          and available financial instruments.
        </Paragraph>

        <BrokerShowcase
          brokers={secondGroup}
          variant="indices"
        />

        <SubHeading>
          What Should International Traders
          Check Before Choosing a Broker?
        </SubHeading>

        <div className="!my-6 space-y-3">

          {[
            {
              title: "Licences and Regulation",

              description:
                "Identify the legal entity responsible for your account and verify its regulatory authorisations and applicable investor protections.",

              icon: ShieldCheck,
            },
            {
              title: "Index Trading Hours",

              description:
                "Check the contract-specific trading schedule, daily maintenance periods, overnight availability and holiday adjustments.",

              icon: Clock3,
            },
            {
              title: "Trading Costs",

              description:
                "Review bid-ask spreads, commissions, financing charges and any other applicable account or transaction costs.",

              icon: DollarSign,
            },
            {
              title: "Contract Size and Margin Requirements",

              description:
                "Understand the financial exposure created by each position, contract specifications, minimum trade sizes and margin conditions.",

              icon: Layers3,
            },
          ].map((item) => {

            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-white p-4"
              >

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">

                  <Icon size={22} />

                </div>

                <div className="min-w-0 flex-1">

                  <div className="text-[13px] font-black !leading-6 text-[#102747] sm:text-[15px]">
                    {item.title}
                  </div>

                  <div className="mt-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                    {item.description}
                  </div>

                </div>

              </div>
            );
          })}

        </div>

        <Paragraph>
          International traders should
          also consider country-specific
          restrictions, available account
          currencies and whether overnight
          or extended trading is supported
          for their preferred instruments.
        </Paragraph>

        <Paragraph>
          Use our{" "}
          <InternalLink href={LINKS.compareAccounts}>
            trading account comparison tool
          </InternalLink>
          {" "}to explore differences between
          account types, and visit our{" "}
          <InternalLink href={LINKS.licenses}>
            broker licence verification section
          </InternalLink>
          {" "}to learn more about financial
          regulators and regulatory checks.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 16
          FREQUENTLY ASKED QUESTIONS
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Questions and Answers"
        title="Frequently Asked Questions About US Stock Market Hours"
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
          SECTION 17
          CONCLUSION
      ===================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="Broker Alarab Summary"
        title="Understanding US Stock Market Opening and Closing Hours"
      >

        <Paragraph>
          The regular US stock market
          session runs from 9:30 AM
          to 4:00 PM Eastern Time,
          Monday through Friday,
          excluding exchange holidays
          and scheduled early closing
          days.
        </Paragraph>

        <Paragraph>
          International traders in
          Malaysia, Indonesia, Thailand
          and Singapore generally
          experience the regular session
          during their evening and early
          morning hours. Traders in the
          United Kingdom and South Africa
          typically follow US equity
          activity during their afternoon
          and evening.
        </Paragraph>

        <Paragraph>
          Changes between US standard
          time and daylight saving time
          affect these local trading
          schedules. Extended equity
          trading has also expanded
          through the introduction of
          the 23/5 framework on participating
          US exchanges.
        </Paragraph>

        <Paragraph>
          Monitoring{" "}
          <InternalLink href={LINKS.economicCalendar}>
            economic events
          </InternalLink>
          , Federal Reserve decisions
          and company announcements
          can provide additional context
          for movements in US stocks
          and equity indices.
        </Paragraph>

        <Paragraph>
          Always verify the relevant
          exchange calendar, broker
          trading hours and financial
          instrument specifications
          rather than assuming that
          every US market product follows
          the same schedule.
        </Paragraph>

        <PlatformNavigation />

        <div className="!my-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">

          <AlertTriangle
            size={21}
            className="mt-1 shrink-0 text-amber-600"
          />

          <div className="text-[12px] leading-7 text-amber-900 sm:text-[13px]">

            <strong>
              Risk Warning:
            </strong>{" "}

            Trading stocks, indices and
            financial derivatives involves
            risk. Leveraged CFD products
            can amplify losses and may
            result in the loss of your
            trading capital. This article
            is provided for educational
            and informational purposes
            and does not constitute an
            investment recommendation.
            Product availability, trading
            restrictions and investor
            protections vary by jurisdiction
            and financial service provider.

          </div>

        </div>

      </ArticleSection>

      {/* =====================================================
          SECTION 18
          OFFICIAL SOURCES
      ===================================================== */}

      <ArticleSection
        id="sources"
        eyebrow="Official Market Information"
        title="Official Sources for US Stock Market Trading Hours"
      >

        <Paragraph>
          The following official resources
          provide information about
          US equity exchange trading
          hours, market holidays, extended
          trading sessions, seasonal
          clock changes and Federal
          Reserve monetary policy.
        </Paragraph>

        <ArticleSources />

      </ArticleSection>

    </ArticleLayout>
  );
}
