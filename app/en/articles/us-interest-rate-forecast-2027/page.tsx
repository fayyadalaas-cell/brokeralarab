import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Landmark,
  CalendarDays,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  ArrowLeftRight,
  ExternalLink,
  DollarSign,
  Percent,
  Activity,
  BarChart3,
  Coins,
  Clock,
  Info,
  CheckCircle2,
  ShieldCheck,
  Minus,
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
   ENGLISH ARTICLE — US INTEREST RATE FORECAST 2027
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "us-interest-rate-forecast-2027";

const HERO_IMAGE =
  "/articles/us-interest-rate-forecast-2027.webp";

const CATEGORY = "Markets & Economy";

const CATEGORY_HREF = "/en/articles";

const ARTICLE = {
  title:
    "US Interest Rate Forecast 2027: Will the Fed Raise or Cut Rates?",

  seoTitle:
    "US Interest Rate Forecast 2027",

  titleMain:
    "US Interest Rate Forecast 2027",

  titleHighlight:
    "Will the Fed Raise or Cut Rates?",

  description:
    "Explore the US interest rate outlook for 2027, Federal Reserve projections, the Fed dot plot, potential rate hikes and cuts, and implications for global financial markets.",

  subcategory: CATEGORY,

  articleType:
    "Economic Outlook and Forecast",

  breadcrumb:
    "US Interest Rate Forecast 2027",

  author:
    "Broker Alarab Editorial Team",

  published: "2026-12-13",

  modified: "2026-12-13",

  heroAlt:
    "US interest rate forecast for 2027, Federal Reserve monetary policy projections and their impact on the dollar, gold and global financial markets",

  heroCaption:
    "The Federal Reserve's interest rate outlook for 2027 depends on inflation, employment, economic growth and evolving financial conditions.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  fed: "/en/interest-rates/fed",

  interestRates: "/en/interest-rates",

  economicCalendar:
    "/en/tools/economic-calendar",

  marketHours:
    "/en/tools/market-hours",

  brokers: "/en/brokers",

  compare: "/en/compare",

  compareAccounts: "/en/compare-accounts",

  licenses: "/en/licenses",

  dollar:
    "/en/articles/us-dollar-forecast-2027",

  gold:
    "/en/articles/gold-price-forecast-2027",

  silver:
    "/en/articles/silver-price-forecast-2027",

  oil:
    "/en/articles/oil-price-forecast-2027",

  goldFed:
    "/en/articles/gold-reaction-fed-decisions",

  goldInflation:
    "/en/articles/us-inflation-impact-on-gold",

  goldDollar:
    "/en/articles/gold-us-dollar-relationship",

  newYork:
    "/en/articles/new-york-forex-session",

  strongestCurrencies:
    "/en/articles/strongest-currencies-in-the-world",

  usStockMarket:
    "/en/articles/us-stock-market-hours",
};

/* =========================================================
   OFFICIAL SOURCES — TWO ONLY
========================================================= */

const sources = [
  {
    title:
      "Federal Reserve — December 2026 FOMC Meeting and Economic Projections",

    url:
      "https://www.federalreserve.gov/monetarypolicy/fomcpresconf20261209.htm",
  },
  {
    title:
      "Federal Reserve — Revised 2027 FOMC Meeting Schedule",

    url:
      "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261112a.htm",
  },
];

/* =========================================================
   DATED OFFICIAL FORECAST SNAPSHOT
========================================================= */

const FORECAST = {
  date: "2026-12-09",

  currentMidpointAtRelease: 4.125,

  currentUpperAtRelease: 4.25,

  median2027: 4.625,

  median2027Rounded: 4.6,

  impliedLower2027: 4.50,

  impliedUpper2027: 4.75,

  changeBps: 50,

  participants: 18,

  higher: 17,

  unchanged: 0,

  lower: 1,

  gdp2027: 2.5,

  pce2027: 2.4,

  corePce2027: 2.7,

  unemployment2027: 4.2,
};

const DOT_PLOT = [
  {
    rate: 4.875,
    count: 8,
    color: "#b98629",
    label: "4.75% – 5.00%",
  },
  {
    rate: 4.625,
    count: 9,
    color: "#176ac8",
    label: "4.50% – 4.75%",
  },
  {
    rate: 3.625,
    count: 1,
    color: "#14876b",
    label: "3.50% – 3.75%",
  },
];

const PROJECTION_COMPARISON = [
  {
    name: "Federal Funds Rate",
    september: 4.1,
    december: 4.6,
  },
  {
    name: "Real GDP Growth",
    september: 2.4,
    december: 2.5,
  },
  {
    name: "PCE Inflation",
    september: 2.3,
    december: 2.4,
  },
  {
    name: "Core PCE Inflation",
    september: 2.5,
    december: 2.7,
  },
  {
    name: "Unemployment Rate",
    september: 4.1,
    december: 4.2,
  },
];

const PROJECTED_RATE_PATH = [
  {
    year: "2026",
    september: 4.1,
    december: 4.1,
  },
  {
    year: "2027",
    september: 4.1,
    december: 4.6,
  },
  {
    year: "2028",
    september: 3.9,
    december: 4.1,
  },
  {
    year: "2029",
    september: 3.6,
    december: 3.6,
  },
];

/* =========================================================
   DATABASE TYPES
========================================================= */

type FedRate = {
  slug: string;
  current_rate: number | string | null;
  previous_rate: number | string | null;
  last_decision_date: string | null;
  last_decision_at: string | null;
  last_change_bps: number | null;
  last_decision_type: string | null;
  last_rate_verified_at: string | null;
  comparison_rate_basis: string;
  meetings: unknown;
  rate_history: unknown;
};

type FedMeeting = {
  id?: string;
  status?: string;
  meeting_date?: string;
  announcement_at?: string | null;
  decision_rate?: number | string | null;
  decision_type?: string | null;
  change_bps?: number | null;
};

type RateHistoryItem = {
  date?: string;
  rate?: number | string | null;
  decision_rate?: number | string | null;
  decision_date?: string;
  effective_date?: string;
  date_type?: string;
  change_bps?: number | null;
};

type HistoryPoint = {
  year: string;
  rate: number;
  date: string;
};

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
   DATA HELPERS
========================================================= */

function toNumber(value: unknown): number | null {
  if (
    value === null ||
    value === undefined ||
    value === "" ||
    (
      typeof value !== "number" &&
      typeof value !== "string"
    )
  ) {
    return null;
  }

  if (
    typeof value === "string" &&
    value.trim() === ""
  ) {
    return null;
  }

  const parsed = Number(value);

  return Number.isFinite(parsed)
    ? parsed
    : null;
}

function formatRate(
  value: unknown,
  digits = 2
) {
  const parsed = toNumber(value);

  return parsed === null
    ? "—"
    : `${parsed.toFixed(digits)}%`;
}

function formatRating(value: unknown) {
  const parsed = toNumber(value);

  return parsed === null
    ? "—"
    : parsed.toFixed(2);
}

function formatBps(value: unknown) {
  const parsed = toNumber(value);

  if (parsed === null) {
    return "—";
  }

  return `${parsed > 0 ? "+" : ""}${parsed}`;
}

function formatDate(
  value: string | null | undefined
) {
  if (!value) {
    return "Unavailable";
  }

  const dateOnly =
    /^\d{4}-\d{2}-\d{2}$/.test(value);

  const date = new Date(
    dateOnly
      ? `${value}T12:00:00Z`
      : value
  );

  if (Number.isNaN(date.getTime())) {
    return "Unavailable";
  }

  return new Intl.DateTimeFormat(
    "en-US",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: dateOnly
        ? "UTC"
        : "America/New_York",
    }
  ).format(date);
}

function normalizeName(
  value: string | null | undefined
) {
  return (value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function readArray<T>(value: unknown): T[] {
  let items: unknown = value;

  if (typeof value === "string") {
    try {
      items = JSON.parse(value);
    } catch {
      return [];
    }
  }

  if (!Array.isArray(items)) {
    return [];
  }

  return items.filter(
    (item) =>
      item !== null &&
      typeof item === "object" &&
      !Array.isArray(item)
  ) as T[];
}

function getDecisionLabel(
  decision: string | null | undefined,
  change: number | null | undefined
) {
  if (
    decision === "hike" ||
    (typeof change === "number" && change > 0)
  ) {
    return "Rate Hike";
  }

  if (
    decision === "cut" ||
    (typeof change === "number" && change < 0)
  ) {
    return "Rate Cut";
  }

  if (
    decision === "hold" ||
    change === 0
  ) {
    return "Rate Hold";
  }

  return "Unavailable";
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
   NEXT MEETING — DATABASE JSON
========================================================= */

function getNextMeeting(
  meetings: unknown
): FedMeeting | null {
  const now = Date.now();

  const items =
    readArray<FedMeeting>(meetings);

  const upcoming = items
    .filter((meeting) => {
      if (
        meeting.status !== "scheduled" ||
        !meeting.meeting_date
      ) {
        return false;
      }

      const timestamp = Date.parse(
        meeting.announcement_at ||
        `${meeting.meeting_date}T23:59:59-05:00`
      );

      return (
        Number.isFinite(timestamp) &&
        timestamp > now
      );
    })
    .sort((a, b) => {
      const dateA = Date.parse(
        a.announcement_at ||
        `${a.meeting_date}T23:59:59-05:00`
      );

      const dateB = Date.parse(
        b.announcement_at ||
        `${b.meeting_date}T23:59:59-05:00`
      );

      return dateA - dateB;
    });

  return upcoming[0] ?? null;
}

/* =========================================================
   ANNUAL RATE HISTORY
   Carry forward the last recorded effective rate
   through years without a rate change.
========================================================= */

function getAnnualHistory(
  history: unknown
): HistoryPoint[] {
  const today = new Date()
    .toISOString()
    .slice(0, 10);

  const records = readArray<RateHistoryItem>(
    history
  )
    .map((item) => ({
      date:
        item.effective_date ||
        item.date ||
        item.decision_date ||
        "",

      rate: toNumber(
        item.rate ?? item.decision_rate
      ),
    }))
    .filter(
      (
        item
      ): item is {
        date: string;
        rate: number;
      } =>
        /^\d{4}-\d{2}-\d{2}$/.test(item.date) &&
        item.date <= today &&
        item.rate !== null &&
        item.rate >= 0
    )
    .sort(
      (a, b) =>
        a.date.localeCompare(b.date)
    );

  const points: HistoryPoint[] = [];

  for (let year = 2016; year <= 2026; year++) {
    const yearEnd = `${year}-12-31`;

    const cutoff =
      yearEnd > today
        ? today
        : yearEnd;

    const eligible = records.filter(
      (item) => item.date <= cutoff
    );

    const latest =
      eligible[eligible.length - 1];

    if (latest) {
      points.push({
        year: String(year),
        rate: latest.rate,
        date: latest.date,
      });
    }
  }

  return points;
}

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
   SUPABASE — TWO PARALLEL READ-ONLY QUERIES
========================================================= */

async function getArticleData(): Promise<{
  fed: FedRate | null;
  brokers: PreparedBroker[];
}> {
  try {
    const supabase = await createClient();

    const [fedResult, brokerResult] =
      await Promise.all([
        supabase
          .from("interest_rates")
          .select(`
            slug,
            current_rate,
            previous_rate,
            last_decision_date,
            last_decision_at,
            last_change_bps,
            last_decision_type,
            last_rate_verified_at,
            comparison_rate_basis,
            meetings,
            rate_history
          `)
          .eq("slug", "fed")
          .eq("is_published", true)
          .maybeSingle(),

        supabase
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
          .eq("is_full_review", true),
      ]);

    if (fedResult.error) {
      console.error(
        "[US Interest Rate Forecast EN] Fed:",
        fedResult.error.message
      );
    }

    if (brokerResult.error) {
      console.error(
        "[US Interest Rate Forecast EN] Brokers:",
        brokerResult.error.message
      );
    }

    const fed = fedResult.error
      ? null
      : (fedResult.data as FedRate | null);

    const allBrokers = brokerResult.error
      ? []
      : ((brokerResult.data ?? []) as Broker[]);

    const selected: PreparedBroker[] = [];

    for (const item of BROKER_SELECTION) {
      const broker = allBrokers.find((broker) => {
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

    return {
      fed,
      brokers: selected,
    };
  } catch (error) {
    console.error(
      "[US Interest Rate Forecast EN] Request:",
      error
    );

    return {
      fed: null,
      brokers: [],
    };
  }
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

function buildFAQs(fed: FedRate | null) {
  const current =
    toNumber(fed?.current_rate);

  const currentAnswer =
    current === null
      ? "The latest US interest rate and Federal Reserve decisions are available on the Federal Reserve interest rate page at Broker Alarab."
      : `The latest recorded US policy rate is ${current.toFixed(2)}%, representing the upper bound of the Federal Reserve's target range. The most recent recorded decision is dated ${formatDate(fed?.last_decision_date)}.`;

  return [
    {
      question:
        "What is the US interest rate forecast for 2027?",

      answer:
        "The Federal Reserve's December 2026 projections indicate a median year-end 2027 federal funds rate of 4.625%. This corresponds to an illustrative target range of 4.50% to 4.75%, assuming the existing 25-basis-point range structure continues.",
    },
    {
      question:
        "What is the current US interest rate?",

      answer: currentAnswer,
    },
    {
      question:
        "Will the Federal Reserve cut interest rates in 2027?",

      answer:
        "Rate cuts are not the predominant direction indicated by the December 2026 projections. However, weaker employment, slower economic growth or a sustained decline in inflation could cause policymakers to reassess the outlook.",
    },
    {
      question:
        "How many interest rate hikes could occur in 2027?",

      answer:
        "The difference between the December 2026 target midpoint and the median end-2027 projection is 50 basis points, equivalent to two standard 25-basis-point increases. This does not establish the actual number, size or timing of future decisions.",
    },
    {
      question:
        "How could higher US interest rates affect gold prices?",

      answer:
        "Higher real yields can increase the opportunity cost of holding gold and may support the US dollar. However, inflation expectations, geopolitical risks and investor demand can offset or reverse these effects.",
    },
    {
      question:
        "Do higher Federal Reserve rates always strengthen the US dollar?",

      answer:
        "No. Currency movements depend on policy expectations, relative interest rates, real yields, economic conditions and whether a decision was already anticipated by financial markets.",
    },
    {
      question:
        "What is the Federal Reserve dot plot?",

      answer:
        "The dot plot displays individual FOMC participants' assessments of appropriate monetary policy rates at the end of specified years and over the longer run. It is not a binding commitment to future policy decisions.",
    },
    {
      question:
        "How do US interest rates affect international forex traders?",

      answer:
        "Federal Reserve policy can influence global capital flows, US dollar funding costs and exchange rates. Traders monitoring Asian and other international currencies should consider domestic monetary policy and economic conditions alongside US interest rates.",
    },
    {
      question:
        "When will the Federal Reserve announce its next interest rate decision?",

      answer:
        "The FOMC typically announces its policy decision on the second day of a scheduled monetary policy meeting. Updated meeting dates are available on the Federal Reserve interest rate page and the Broker Alarab economic calendar.",
    },
  ];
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
    "US Interest Rates",
    "Federal Reserve",
    "Interest Rate Forecast 2027",
    "Monetary Policy",
    "Federal Funds Rate",
    "Global Financial Markets",
  ],

  keywords: [
    "US interest rate forecast 2027",
    "Fed interest rate forecast 2027",
    "Federal Reserve interest rate outlook 2027",
    "Fed rate cuts 2027",
    "Fed rate hikes 2027",
    "Federal funds rate forecast",
    "US interest rate predictions",
    "Federal Reserve dot plot 2027",
    "FOMC economic projections",
    "FOMC meeting dates 2027",
    "US monetary policy outlook",
    "Fed interest rates and gold",
    "US interest rates and dollar",
    "Federal Reserve policy and forex",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Federal Funds Rate",
    },
    {
      "@type": "Thing",
      name: "Federal Reserve Monetary Policy",
    },
    {
      "@type": "Thing",
      name: "US Interest Rate Forecast 2027",
    },
    {
      "@type": "Thing",
      name: "Inflation",
    },
    {
      "@type": "Thing",
      name: "US Dollar",
    },
    {
      "@type": "Thing",
      name: "FOMC Economic Projections",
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
    id: "forecast-summary",
    label: "US Interest Rate Forecast 2027: Summary",
  },
  {
    id: "current-interest-rate",
    label: "Current Federal Reserve Interest Rate",
  },
  {
    id: "historical-interest-rates",
    label: "US Interest Rate History",
  },
  {
    id: "federal-reserve-projections",
    label: "Federal Reserve Economic Projections",
  },
  {
    id: "fed-dot-plot",
    label: "Fed Dot Plot Analysis",
  },
  {
    id: "forecast-comparison",
    label: "How the Fed's Outlook Has Changed",
  },
  {
    id: "rate-drivers",
    label: "Key Interest Rate Drivers",
  },
  {
    id: "rate-scenarios",
    label: "Potential Rate Scenarios for 2027",
  },
  {
    id: "fed-meetings",
    label: "Federal Reserve Meeting Dates 2027",
  },
  {
    id: "market-impact",
    label: "Impact on Global Financial Markets",
  },
  {
    id: "monitoring-fed",
    label: "How to Track Federal Reserve Decisions",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
  {
    id: "conclusion",
    label: "Conclusion and Official Sources",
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
   NUMERICAL VALUE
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

          <table className="!m-0 !w-full !min-w-0 !table-fixed border-collapse">

            <thead>

              <tr className="bg-[#102747]">

                {headers.map((header, index) => (

                  <th
                    key={index}
                    scope="col"
                    style={{
                      width: widths?.[index],
                    }}
                    className={`!border-0 break-words px-3 py-3.5 text-[12px] font-black !leading-5 !text-white lg:text-[14px] ${
                      index === 0
                        ? "!pl-4 !text-left"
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
                      className={`!border-0 break-words px-3 py-3.5 align-middle text-[12px] !leading-6 lg:text-[13px] ${
                        cellIndex === 0
                          ? "!pl-4 !text-left font-black text-[#102747]"
                          : "!text-center text-slate-600"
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
   INTERNAL TOOL CTA
========================================================= */

function ToolCTA({
  href,
  title,
  description,
  icon,
}: {
  href: string;
  title: string;
  description: string;
  icon: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group !flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#edf4fc] p-3.5 !no-underline transition hover:border-[#176ac8] sm:p-4"
    >

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#176ac8] sm:h-12 sm:w-12">

        {icon}

      </div>

      <div className="min-w-0 flex-1">

        <div className="text-[14px] font-black !leading-6 !text-[#102747] sm:text-[17px]">

          {title}

        </div>

        <div className="mt-1 text-[11px] !leading-6 text-slate-600 sm:text-[13px]">

          {description}

        </div>

      </div>

      <ArrowRight
        size={20}
        className="shrink-0 text-[#176ac8] transition group-hover:translate-x-1"
      />

    </Link>
  );
}

/* =========================================================
   OFFICIAL FORECAST SUMMARY
========================================================= */

function ForecastSummary() {
  const items = [
    {
      title: "2027 Rate",
      value: `${FORECAST.median2027}%`,
      description: "Median Fed projection",
      icon: Landmark,
    },
    {
      title: "Rate Change",
      value: `+${FORECAST.changeBps}`,
      description: "Basis points vs. Dec. 2026",
      icon: TrendingUp,
    },
    {
      title: "Inflation",
      value: `${FORECAST.pce2027.toFixed(1)}%`,
      description: "2027 PCE inflation",
      icon: Percent,
    },
    {
      title: "GDP Growth",
      value: `${FORECAST.gdp2027.toFixed(1)}%`,
      description: "2027 real GDP growth",
      icon: Activity,
    },
  ];

  return (
    <aside
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 bg-gradient-to-r from-[#102747] to-[#24486c] px-4 py-4 sm:px-5">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 sm:h-12 sm:w-12">

          <Landmark
            size={27}
            className="text-[#e8bd64]"
          />

        </div>

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-6 !text-white sm:text-[22px]">

            US Interest Rate Outlook 2027

          </div>

          <div className="mt-1 text-[11px] leading-5 text-slate-300 sm:text-[13px]">

            Federal Reserve — December 2026

          </div>

        </div>

        <img
          src="https://flagcdn.com/us.svg"
          alt="United States flag"
          width={38}
          height={25}
          loading="lazy"
          className="!m-0 !block !h-[25px] !w-[38px] !max-w-none shrink-0 !rounded-[3px] object-cover"
        />

      </div>

      <div className="grid grid-cols-2 items-stretch gap-2.5 bg-[#f5f8fc] p-3 sm:gap-3 sm:p-4 xl:grid-cols-4">

        {items.map((item) => {

          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
            >

              <div className="flex h-[46px] min-w-0 items-center gap-2">

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-10 sm:w-10">

                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" />

                </div>

                <div className="min-w-0 flex-1 text-[12px] font-black !leading-5 text-[#102747] sm:text-[14px]">

                  {item.title}

                </div>

              </div>

              <div className="mt-3 text-center text-[27px] font-black !leading-none tabular-nums text-[#176ac8] sm:text-[35px]">

                {item.value}

              </div>

              <div className="mt-2 text-center text-[11px] !leading-5 text-slate-500 sm:text-[12px]">

                {item.description}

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

          The projected interest rate represents
          the midpoint of the target range at the
          end of 2027, based on projections dated
          December 9, 2026. These figures do not
          constitute guaranteed future policy decisions.

        </div>

      </div>

    </aside>
  );
}

/* =========================================================
   CURRENT FED RATE — DYNAMIC DATABASE DATA
========================================================= */

function CurrentFedRate({
  fed,
}: {
  fed: FedRate | null;
}) {
  const current =
    toNumber(fed?.current_rate);

  const previous =
    toNumber(fed?.previous_rate);

  const change =
    toNumber(fed?.last_change_bps);

  const nextMeeting =
    getNextMeeting(fed?.meetings);

  const label = getDecisionLabel(
    fed?.last_decision_type,
    fed?.last_change_bps
  );

  const color =
    change === null
      ? "#64748b"
      : change > 0
        ? "#b98629"
        : change < 0
          ? "#14876b"
          : "#176ac8";

  const DecisionIcon =
    change !== null && change > 0
      ? TrendingUp
      : change !== null && change < 0
        ? TrendingDown
        : Minus;

  return (
    <aside
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <Landmark
          size={27}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-6 !text-white sm:text-[21px]">

            Current Federal Reserve Interest Rate

          </div>

          <div className="mt-1 text-[11px] leading-5 text-slate-300 sm:text-[12px]">

            Latest recorded data from Broker Alarab

          </div>

        </div>

      </div>

      {current === null ? (

        <div className="p-5 text-center text-[13px] !leading-7 text-slate-600">

          The latest interest rate data is temporarily
          unavailable. Visit our Federal Reserve page
          for current information.

        </div>

      ) : (

        <>

          <div className="grid gap-3 bg-[#f5f8fc] p-3 sm:grid-cols-2 sm:p-4">

            <div className="flex flex-col justify-center rounded-xl border border-[#dce6ef] bg-white p-4 text-center">

              <div className="flex items-center justify-center gap-2 text-[12px] font-bold text-slate-500 sm:text-[14px]">

                <Percent
                  size={17}
                  className="text-[#176ac8]"
                />

                Current Policy Rate

              </div>

              <div className="mt-3 text-[45px] font-black !leading-none tabular-nums text-[#176ac8] sm:text-[58px]">

                {formatRate(current)}

              </div>

              <div className="mt-2 text-[11px] !leading-5 text-slate-500 sm:text-[12px]">

                {fed?.comparison_rate_basis === "upper"
                  ? "Upper bound of the target range"
                  : "Recorded policy interest rate"}

              </div>

              <div
                style={{
                  color,
                }}
                className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-[#f5f8fc] px-3 py-3 text-[13px] font-black"
              >

                <DecisionIcon size={19} />

                {label}

                {change !== null && (

                  <span className="tabular-nums">

                    {formatBps(change)} bps

                  </span>

                )}

              </div>

            </div>

            <div className="grid grid-cols-2 gap-2.5">

              <div className="flex flex-col justify-center rounded-xl border border-[#dce6ef] bg-white p-3 text-center">

                <div className="text-[11px] font-bold text-slate-500">

                  Previous Rate

                </div>

                <div className="mt-2 text-[24px] font-black tabular-nums text-[#102747]">

                  {formatRate(previous)}

                </div>

              </div>

              <div className="flex flex-col justify-center rounded-xl border border-[#dce6ef] bg-white p-3 text-center">

                <div className="text-[11px] font-bold text-slate-500">

                  Last Decision

                </div>

                <div className="mt-2 text-[13px] font-black !leading-6 text-[#102747] sm:text-[14px]">

                  {formatDate(fed?.last_decision_date)}

                </div>

              </div>

              <div className="col-span-2 rounded-xl border border-[#dce6ef] bg-white p-3">

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">

                    <CalendarDays size={23} />

                  </div>

                  <div className="min-w-0 flex-1">

                    <div className="text-[11px] font-bold text-slate-500">

                      Next Recorded Meeting

                    </div>

                    <div className="mt-1 text-[16px] font-black !leading-6 text-[#102747] sm:text-[19px]">

                      {nextMeeting
                        ? formatDate(nextMeeting.meeting_date)
                        : "View Meeting Calendar"}

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

          <div className="flex items-center gap-2 border-t border-[#dce6ef] bg-[#f8fafc] px-4 py-3 text-[11px] leading-6 text-slate-500">

            <Clock
              size={15}
              className="shrink-0 text-[#176ac8]"
            />

            Last recorded rate verification:

            {" "}

            {formatDate(fed?.last_rate_verified_at)}

          </div>

        </>

      )}

      <div className="border-t border-[#dce6ef] p-3 sm:p-4">

        <ToolCTA
          href={LINKS.fed}
          title="Federal Reserve Interest Rates"
          description="Current policy rate, historical decisions and upcoming FOMC meetings."
          icon={<Landmark size={25} />}
        />

      </div>

    </aside>
  );
}

/* =========================================================
   HISTORICAL INTEREST RATE CHART
========================================================= */

function HistoricalRateChart({
  history,
}: {
  history: unknown;
}) {
  const points =
    getAnnualHistory(history);

  if (points.length < 2) {
    return (
      <div className="!my-5">

        <ToolCTA
          href={LINKS.fed}
          title="Federal Reserve Rate History"
          description="Explore the historical interest rate chart and previous Federal Reserve decisions."
          icon={<BarChart3 size={24} />}
        />

      </div>
    );
  }

  const width = 720;
  const height = 300;
  const left = 52;
  const right = 28;
  const top = 30;
  const bottom = 50;

  const plotWidth =
    width - left - right;

  const plotHeight =
    height - top - bottom;

  const maximum = Math.max(
    6,
    Math.ceil(
      Math.max(
        ...points.map((point) => point.rate)
      )
    )
  );

  const x = (index: number) =>
    left +
    (
      index /
      Math.max(points.length - 1, 1)
    ) *
    plotWidth;

  const y = (rate: number) =>
    top +
    (
      1 - rate / maximum
    ) *
    plotHeight;

  const path = points
    .map(
      (point, index) =>
        `${index === 0 ? "M" : "L"} ${x(index)} ${y(point.rate)}`
    )
    .join(" ");

  const area =
    `${path} L ${x(points.length - 1)} ${y(0)} L ${x(0)} ${y(0)} Z`;

  const ticks = Array.from(
    {
      length: maximum + 1,
    },
    (_, index) => index
  );

  const peak = points.reduce(
    (highest, point) =>
      point.rate > highest.rate
        ? point
        : highest
  );

  const latest =
    points[points.length - 1];

  return (
    <figure
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <BarChart3
          size={27}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-6 !text-white sm:text-[21px]">

            US Interest Rate History

          </div>

          <div className="mt-1 text-[11px] leading-5 text-slate-300 sm:text-[12px]">

            {points[0].year} – {latest.year}

          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-3 bg-[#f5f8fc] p-3 sm:p-4">

        <div className="rounded-xl border border-[#dce6ef] bg-white p-3 text-center">

          <div className="flex min-h-[32px] items-center justify-center text-[11px] font-bold !leading-5 text-slate-500">

            Highest Annual Rate Shown

          </div>

          <div className="mt-2 text-[26px] font-black text-[#102747] sm:text-[32px]">

            {formatRate(peak.rate)}

          </div>

          <div className="mt-1 text-[11px] text-slate-500">

            {peak.year}

          </div>

        </div>

        <div className="rounded-xl border border-[#dce6ef] bg-white p-3 text-center">

          <div className="flex min-h-[32px] items-center justify-center text-[11px] font-bold !leading-5 text-slate-500">

            Latest Rate Shown

          </div>

          <div className="mt-2 text-[26px] font-black text-[#176ac8] sm:text-[32px]">

            {formatRate(latest.rate)}

          </div>

          <div className="mt-1 text-[11px] text-slate-500">

            Effective {formatDate(latest.date)}

          </div>

        </div>

      </div>

      <div className="px-1 py-4 sm:px-4">

        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="Historical Federal Reserve interest rates"
          className="block h-auto w-full overflow-visible"
        >

          <defs>

            <linearGradient
              id="fed-en-history-fill"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >

              <stop
                offset="0%"
                stopColor="#176ac8"
                stopOpacity="0.20"
              />

              <stop
                offset="100%"
                stopColor="#176ac8"
                stopOpacity="0.02"
              />

            </linearGradient>

          </defs>

          {ticks.map((tick) => (

            <g key={tick}>

              <line
                x1={left}
                y1={y(tick)}
                x2={width - right}
                y2={y(tick)}
                stroke="#dce6ef"
                strokeDasharray="4 4"
                strokeWidth={1}
              />

              <text
                x={left - 10}
                y={y(tick) + 4}
                textAnchor="end"
                fontSize={12}
                fill="#64748b"
              >

                {tick}%

              </text>

            </g>

          ))}

          <path
            d={area}
            fill="url(#fed-en-history-fill)"
          />

          <path
            d={path}
            fill="none"
            stroke="#176ac8"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {points.map((point, index) => (

            <g key={point.year}>

              <circle
  cx={x(index)}
  cy={y(point.rate)}
  r={4.5}
  fill="#176ac8"
  stroke="#ffffff"
  strokeWidth={2}
/>

              <text
                x={x(index)}
                y={y(point.rate) - 13}
                textAnchor="middle"
                fontSize={12}
                fontWeight={700}
                fill="#102747"
              >

                {point.rate.toFixed(2)}

              </text>

              <text
                x={x(index)}
                y={height - 23}
                textAnchor="middle"
                fontSize={12}
                fill="#64748b"
              >

                {point.year}

              </text>

            </g>

          ))}

        </svg>

      </div>

      <div className="grid grid-cols-3 gap-2 px-3 pb-4 sm:hidden">

        {points.map((point) => (

          <div
            key={point.year}
            className="rounded-lg border border-[#dce6ef] bg-[#f5f8fc] p-2 text-center"
          >

            <div className="text-[11px] font-bold text-slate-500">

              {point.year}

            </div>

            <div className="mt-1 text-[15px] font-black tabular-nums text-[#176ac8]">

              {formatRate(point.rate)}

            </div>

          </div>

        ))}

      </div>

      <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 !text-center text-[11px] leading-6 text-slate-500">

        Upper bound of the federal funds target range
        at each year-end, through the latest available
        2026 observation. Unchanged rates are carried
        forward from the last recorded effective date.
        Data is derived from the Broker Alarab Federal
        Reserve rate history and does not represent
        annual averages.

      </figcaption>

    </figure>
  );
}

/* =========================================================
   FED ECONOMIC PROJECTIONS 2027
========================================================= */

function EconomicProjections() {
  const items = [
    {
      title: "Economic Growth",
      code: "Real GDP",
      value: FORECAST.gdp2027,
      description:
        "Resilient economic growth could give policymakers more flexibility to maintain restrictive monetary conditions.",
      icon: Activity,
    },
    {
      title: "Headline Inflation",
      code: "PCE",
      value: FORECAST.pce2027,
      description:
        "Inflation remaining above the 2% longer-run target may limit the scope for rapid monetary easing.",
      icon: Percent,
    },
    {
      title: "Core Inflation",
      code: "Core PCE",
      value: FORECAST.corePce2027,
      description:
        "Persistent underlying price pressures could support a higher-for-longer interest rate environment.",
      icon: BarChart3,
    },
    {
      title: "Unemployment",
      code: "Labor Market",
      value: FORECAST.unemployment2027,
      description:
        "Labor market conditions remain central to determining whether monetary policy needs to become more supportive.",
      icon: Activity,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

      {items.map((item) => {

        const Icon = item.icon;

        return (
          <div
            key={item.code}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-4"
          >

            <div className="flex min-h-[52px] items-center gap-2.5">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">

                <Icon size={22} />

              </div>

              <div className="min-w-0 flex-1">

                <div className="text-[13px] font-black !leading-5 text-[#102747] sm:text-[15px]">

                  {item.title}

                </div>

                <div className="mt-1 text-[11px] font-semibold text-slate-500">

                  {item.code}

                </div>

              </div>

              <bdi className="shrink-0 text-[26px] font-black tabular-nums text-[#176ac8] sm:text-[31px]">

                {item.value.toFixed(1)}%

              </bdi>

            </div>

            <div className="mt-3 flex-1 border-t border-[#e4ebf2] pt-3 text-[12px] !leading-7 text-slate-600 sm:text-[13px]">

              {item.description}

            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   FED DOT PLOT
========================================================= */

function FedDotPlot() {
  return (
    <figure
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <BarChart3
          size={27}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-6 !text-white sm:text-[21px]">

            Federal Reserve Dot Plot 2027

          </div>

          <div className="mt-1 text-[11px] leading-5 text-slate-300 sm:text-[12px]">

            December 9, 2026 Projections

          </div>

        </div>

      </div>

      <div className="border-b border-[#dce6ef] bg-[#edf4fc] p-4">

        <div className="flex flex-wrap items-center justify-between gap-3">

          <div>

            <div className="text-[12px] font-bold text-slate-500">

              Median Rate Projection

            </div>

            <div className="mt-1 text-[34px] font-black !leading-none text-[#176ac8] sm:text-[44px]">

              {FORECAST.median2027}%

            </div>

          </div>

          <div className="rounded-xl border border-[#dce6ef] bg-white px-4 py-3 text-center">

            <div className="text-[11px] font-bold text-slate-500">

              Participants

            </div>

            <div className="mt-1 text-[25px] font-black !leading-none text-[#102747]">

              {FORECAST.participants}

            </div>

          </div>

        </div>

      </div>

      <div className="divide-y divide-[#e4ebf2] px-3 sm:px-5">

        {DOT_PLOT.map((item) => (

          <div
            key={item.rate}
            className="grid grid-cols-[70px_minmax(0,1fr)_44px] items-center gap-2 py-4 sm:grid-cols-[110px_minmax(0,1fr)_72px] sm:gap-4"
          >

            <div>

              <div className="text-[15px] font-black tabular-nums text-[#102747] sm:text-[21px]">

                {item.rate.toFixed(3)}%

              </div>

              <div className="mt-1 text-[10px] !leading-4 text-slate-500">

                Midpoint

              </div>

            </div>

            <div className="min-w-0">

              <div
                aria-label={`${item.count} participants`}
                className="flex flex-wrap items-center gap-1.5 sm:gap-2"
              >

                {Array.from({
                  length: item.count,
                }).map((_, index) => (

                  <span
                    key={index}
                    aria-hidden="true"
                    style={{
                      backgroundColor: item.color,
                    }}
                    className="block h-3.5 w-3.5 shrink-0 rounded-full sm:h-5 sm:w-5"
                  />

                ))}

              </div>

              <div className="mt-2 text-[10px] font-semibold !leading-5 text-slate-500 sm:text-[12px]">

                {item.label}

              </div>

            </div>

            <div className="text-center">

              <div
                style={{
                  color: item.color,
                }}
                className="text-[21px] font-black sm:text-[26px]"
              >

                {item.count}

              </div>

              <div className="text-[10px] text-slate-500">

                Dots

              </div>

            </div>

          </div>

        ))}

      </div>

      <div className="grid grid-cols-2 gap-2.5 border-t border-[#dce6ef] bg-[#f5f8fc] p-3 sm:gap-3 sm:p-4">

        <div className="rounded-xl border border-[#e6d5a8] bg-white p-3.5 text-center">

          <div className="flex min-h-[30px] items-center justify-center gap-1.5">

            <TrendingUp
              size={19}
              className="shrink-0 text-[#b98629]"
            />

            <span className="text-[12px] font-bold text-slate-600">

              Higher Rates

            </span>

          </div>

          <div className="mt-2 text-[27px] font-black text-[#b98629] sm:text-[35px]">

            {(
              FORECAST.higher /
              FORECAST.participants *
              100
            ).toFixed(1)}%

          </div>

          <div className="text-[11px] text-slate-500">

            {FORECAST.higher} of {FORECAST.participants} participants

          </div>

        </div>

        <div className="rounded-xl border border-emerald-100 bg-white p-3.5 text-center">

          <div className="flex min-h-[30px] items-center justify-center gap-1.5">

            <TrendingDown
              size={19}
              className="shrink-0 text-[#14876b]"
            />

            <span className="text-[12px] font-bold text-slate-600">

              Lower Rates

            </span>

          </div>

          <div className="mt-2 text-[27px] font-black text-[#14876b] sm:text-[35px]">

            {(
              FORECAST.lower /
              FORECAST.participants *
              100
            ).toFixed(1)}%

          </div>

          <div className="text-[11px] text-slate-500">

            {FORECAST.lower} of {FORECAST.participants} participants

          </div>

        </div>

      </div>

      <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 !text-center text-[11px] leading-6 text-slate-500">

        Each dot represents one participant's
        assessment of the appropriate policy rate
        at the end of 2027. Comparisons are based
        on the December 2026 target midpoint of
        4.125%. Participant shares are not market
        probabilities or commitments to future decisions.

      </figcaption>

    </figure>
  );
}

/* =========================================================
   PROJECTION COMPARISON TABLE
========================================================= */

function ProjectionComparisonTable() {
  return (
    <DataTable
      headers={[
        "2027 Indicator",
        "Sept. 2026",
        "Dec. 2026",
        "Change",
      ]}
      widths={[
        "37%",
        "21%",
        "21%",
        "21%",
      ]}
      rows={PROJECTION_COMPARISON.map((item) => {
        const difference =
          item.december - item.september;

        return [
          <span
            key="indicator"
            className="text-[14px] font-black text-[#102747]"
          >

            {item.name}

          </span>,

          <span
            key="september"
            className="font-bold tabular-nums text-slate-600"
          >

            {item.september.toFixed(1)}%

          </span>,

          <Value key="december">

            {item.december.toFixed(1)}%

          </Value>,

          <span
            key="change"
            className="font-black tabular-nums text-[#b98629]"
          >

            {difference > 0 ? "+" : ""}
            {difference.toFixed(1)} pp

          </span>,
        ];
      })}
      caption="Median 2027 projections from the Federal Reserve's December 2026 Summary of Economic Projections. Changes are expressed in percentage points. Policy rate projections are rounded to one decimal place."
    />
  );
}

/* =========================================================
   PROJECTED RATE PATH — RESPONSIVE SVG
========================================================= */

function ProjectedRatePath() {
  const width = 640;
  const height = 310;
  const left = 48;
  const right = 36;
  const top = 30;
  const bottom = 52;
  const min = 3;
  const max = 5;

  const plotWidth =
    width - left - right;

  const plotHeight =
    height - top - bottom;

  const x = (index: number) =>
    left +
    (
      index /
      (PROJECTED_RATE_PATH.length - 1)
    ) *
    plotWidth;

  const y = (rate: number) =>
    top +
    (
      (max - rate) /
      (max - min)
    ) *
    plotHeight;

  const septemberPath =
    PROJECTED_RATE_PATH
      .map(
        (item, index) =>
          `${index === 0 ? "M" : "L"} ${x(index)} ${y(item.september)}`
      )
      .join(" ");

  const decemberPath =
    PROJECTED_RATE_PATH
      .map(
        (item, index) =>
          `${index === 0 ? "M" : "L"} ${x(index)} ${y(item.december)}`
      )
      .join(" ");

  return (
    <figure
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <TrendingUp
          size={26}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-6 !text-white sm:text-[20px]">

            Projected US Interest Rate Path

          </div>

          <div className="mt-1 text-[11px] leading-5 text-slate-300">

            September vs. December 2026

          </div>

        </div>

      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 px-3 pt-4 text-[11px] font-bold text-slate-600 sm:text-[13px]">

        <div className="flex items-center gap-2">

          <span className="h-2.5 w-5 rounded-full bg-slate-400" />

          September

        </div>

        <div className="flex items-center gap-2">

          <span className="h-2.5 w-5 rounded-full bg-[#176ac8]" />

          December

        </div>

      </div>

      <div className="px-1 py-4 sm:px-4">

        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="Federal Reserve projected interest rate paths in September and December 2026"
          className="block h-auto w-full"
        >

          {[3, 3.5, 4, 4.5, 5].map((tick) => (

            <g key={tick}>

              <line
                x1={left}
                y1={y(tick)}
                x2={width - right}
                y2={y(tick)}
                stroke="#dce6ef"
                strokeDasharray="4 4"
              />

              <text
                x={left - 10}
                y={y(tick) + 4}
                textAnchor="end"
                fill="#64748b"
                fontSize={12}
              >

                {tick.toFixed(1)}%

              </text>

            </g>

          ))}

          <path
            d={septemberPath}
            fill="none"
            stroke="#94a3b8"
            strokeWidth={3}
            strokeDasharray="7 5"
            strokeLinecap="round"
          />

          <path
            d={decemberPath}
            fill="none"
            stroke="#176ac8"
            strokeWidth={3.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {PROJECTED_RATE_PATH.map((item, index) => (

            <g key={item.year}>

              <circle
                cx={x(index)}
                cy={y(item.september)}
                r={4}
                fill="#94a3b8"
              />

              <circle
                cx={x(index)}
                cy={y(item.december)}
                r={5}
                fill="#176ac8"
                stroke="white"
                strokeWidth={2}
              />

              <text
                x={x(index)}
                y={y(item.december) - 14}
                textAnchor="middle"
                fill="#176ac8"
                fontSize={15}
                fontWeight={700}
              >

                {item.december.toFixed(1)}%

              </text>

              {item.september !== item.december && (

                <text
                  x={x(index)}
                  y={y(item.september) + 19}
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize={13}
                  fontWeight={600}
                >

                  {item.september.toFixed(1)}%

                </text>

              )}

              <text
                x={x(index)}
                y={height - 22}
                textAnchor="middle"
                fill="#64748b"
                fontSize={14}
              >

                {item.year}

              </text>

            </g>

          ))}

        </svg>

      </div>

      <div className="grid grid-cols-2 gap-2 px-3 pb-4 sm:hidden">

        {PROJECTED_RATE_PATH.map((item) => (

          <div
            key={item.year}
            className="rounded-lg border border-[#dce6ef] bg-[#f5f8fc] p-2.5 text-center"
          >

            <div className="text-[12px] font-black text-[#102747]">

              {item.year}

            </div>

            <div className="mt-1 flex items-center justify-center gap-3 text-[14px] font-bold">

              <span className="text-slate-500">

                {item.september.toFixed(1)}%

              </span>

              <span className="text-[#176ac8]">

                {item.december.toFixed(1)}%

              </span>

            </div>

          </div>

        ))}

      </div>

      <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 !text-center text-[11px] leading-6 text-slate-500">

        Median year-end policy rate projections,
        expressed as target-range midpoints.
        Connecting lines are illustrative and do
        not represent a predetermined schedule
        of Federal Reserve policy decisions.

      </figcaption>

    </figure>
  );
}
/* =========================================================
   FACTORS AFFECTING FEDERAL RESERVE POLICY
========================================================= */

function RateDrivers() {
  const items = [
    {
      title: "Underlying Inflation",
      description:
        "Persistent services inflation and elevated core price pressures could encourage the Federal Reserve to maintain restrictive policy or increase interest rates.",
      icon: Percent,
    },
    {
      title: "US Labor Market",
      description:
        "Strong employment and wage growth could support restrictive policy, while deteriorating labor market conditions may strengthen the case for rate cuts.",
      icon: Activity,
    },
    {
      title: "Economic Growth",
      description:
        "Resilient economic activity may reduce the need for monetary stimulus. A substantial slowdown could shift attention toward supporting employment and demand.",
      icon: TrendingUp,
    },
    {
      title: "Fiscal and Trade Policy",
      description:
        "Government spending, taxation and tariffs can influence aggregate demand, business costs, inflation and expectations for monetary policy.",
      icon: Landmark,
    },
    {
      title: "Energy and Commodity Prices",
      description:
        "Higher oil and energy prices can increase inflationary pressures, although the policy response depends on the persistence and economic effects of the shock.",
      icon: Coins,
    },
    {
      title: "Financial Stability",
      description:
        "Credit market stress, banking sector pressures or broader financial disruptions could alter the policy outlook even when inflation remains elevated.",
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

      {items.map((item) => {

        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3.5 sm:p-4"
          >

            <div className="flex min-h-[44px] items-center gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">

                <Icon size={22} />

              </div>

              <div className="min-w-0 text-[14px] font-black !leading-5 text-[#102747] sm:text-[16px]">

                {item.title}

              </div>

            </div>

            <div className="mt-3 flex-1 text-[12px] !leading-7 text-slate-600 sm:text-[13px]">

              {item.description}

            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   SCENARIO ANALYSIS
   Editorial scenarios — not market probabilities.
========================================================= */

const SCENARIOS = [
  {
    title: "Rate Hike Scenario",

    subtitle:
      "Persistent Inflation",

    range: "4.50–4.75%",

    description:
      "This illustrative year-end range is consistent with the December 2026 median Fed projection. It assumes persistent inflation and sufficient economic resilience to accommodate further tightening.",

    conditions: [
      "Core inflation remains elevated.",
      "Employment and economic growth remain resilient.",
      "No widespread financial instability emerges.",
    ],

    icon: TrendingUp,

    color: "#b98629",

    background: "#fff7e6",

    border: "#e6d5a8",
  },
  {
    title: "Rate Hold Scenario",

    subtitle:
      "Balanced Economic Risks",

    range: "4.00–4.25%",

    description:
      "This scenario assumes that the Federal Reserve maintains its December 2026 target range while inflation gradually moderates and economic activity slows without a severe downturn.",

    conditions: [
      "Inflation gradually improves.",
      "Employment and growth moderate.",
      "Policymakers assess previous rate changes.",
    ],

    icon: Minus,

    color: "#176ac8",

    background: "#edf4fc",

    border: "#dce6ef",
  },
  {
    title: "Rate Cut Scenario",

    subtitle:
      "Disinflation and Slower Growth",

    range: "3.50–3.75%",

    description:
      "This range illustrates a more accommodative policy path that could become appropriate if inflation declines substantially or employment and economic activity deteriorate.",

    conditions: [
      "Inflation declines sustainably.",
      "Labor market conditions weaken.",
      "Economic slowdown risks increase.",
    ],

    icon: TrendingDown,

    color: "#14876b",

    background: "#edf8f3",

    border: "#cde8da",
  },
];

function RateScenarios() {
  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 xl:grid-cols-3">

      {SCENARIOS.map((item) => {

        const Icon = item.icon;

        return (
          <div
            key={item.title}
            style={{
              borderColor: item.border,
            }}
            className="flex min-w-0 flex-col overflow-hidden rounded-xl border bg-white"
          >

            <div
              style={{
                backgroundColor: item.background,
              }}
              className="flex min-h-[85px] items-center gap-3 p-4"
            >

              <div
                style={{
                  color: item.color,
                }}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white"
              >

                <Icon size={24} />

              </div>

              <div className="min-w-0 flex-1">

                <div className="text-[15px] font-black !leading-5 text-[#102747] sm:text-[17px]">

                  {item.title}

                </div>

                <div className="mt-1 text-[11px] !leading-5 text-slate-500">

                  {item.subtitle}

                </div>

              </div>

            </div>

            <div className="flex flex-1 flex-col p-4">

              <div
                style={{
                  color: item.color,
                }}
                className="text-center text-[30px] font-black !leading-none tabular-nums sm:text-[34px]"
              >

                {item.range}

              </div>

              <div className="mt-2 text-center text-[11px] text-slate-500">

                Illustrative Year-End 2027 Range

              </div>

              <div className="mt-4 flex-1 text-[12px] !leading-7 text-slate-600 sm:text-[13px]">

                {item.description}

              </div>

              <div className="mt-4 space-y-2.5 border-t border-[#e4ebf2] pt-3">

                {item.conditions.map((condition) => (

                  <div
                    key={condition}
                    className="flex items-start gap-2 text-[12px] !leading-6 text-slate-600"
                  >

                    <CheckCircle2
                      size={16}
                      style={{
                        color: item.color,
                      }}
                      className="mt-1 shrink-0"
                    />

                    {condition}

                  </div>

                ))}

              </div>

            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   OFFICIAL REVISED FOMC SCHEDULE 2027
========================================================= */

const FED_MEETINGS_2027 = [
  {
    month: "January",
    dates: "January 26–27",
    decisionDate: "2027-01-27",
    type: "Policy Decision",
    strategyOnly: false,
  },
  {
    month: "March",
    dates: "March 16–17",
    decisionDate: "2027-03-17",
    type: "Policy Decision",
    strategyOnly: false,
  },
  {
    month: "April",
    dates: "April 27–28",
    decisionDate: "2027-04-28",
    type: "Policy Decision",
    strategyOnly: false,
  },
  {
    month: "June",
    dates: "June 8–9",
    decisionDate: "2027-06-09",
    type: "Policy Decision",
    strategyOnly: false,
  },
  {
    month: "July",
    dates: "July 27–28",
    decisionDate: "2027-07-28",
    type: "Policy Decision",
    strategyOnly: false,
  },
  {
    month: "September",
    dates: "September 14–15",
    decisionDate: "2027-09-15",
    type: "Policy Decision",
    strategyOnly: false,
  },
  {
    month: "October",
    dates: "October 26–27",
    decisionDate: null,
    type: "Monetary Policy Strategy",
    strategyOnly: true,
  },
  {
    month: "November",
    dates: "November 16–17",
    decisionDate: "2027-11-17",
    type: "Policy Decision",
    strategyOnly: false,
  },
];

function FedMeetingsTable({
  fed,
}: {
  fed: FedRate | null;
}) {
  const meetings =
    readArray<FedMeeting>(fed?.meetings);

  const rows = FED_MEETINGS_2027.map((item) => {
    const meeting = meetings.find(
      (meeting) =>
        item.decisionDate !== null &&
        meeting.meeting_date === item.decisionDate
    );

    const hasDecision =
      meeting?.status === "completed" &&
      toNumber(meeting.decision_rate) !== null;

    return {
      ...item,
      meeting,
      hasDecision,
    };
  });

  return (
    <>
      {/* DESKTOP VERSION */}

      <div className="hidden md:block">
        <DataTable
          headers={[
            "Meeting",
            "Scheduled Dates",
            "Meeting Type",
            "Recorded Decision",
          ]}
          widths={[
            "20%",
            "25%",
            "30%",
            "25%",
          ]}
          rows={rows.map((item) => [
            <div
              key="month"
              className="flex items-center gap-2"
            >
              <CalendarDays
                size={17}
                className="shrink-0 text-[#176ac8]"
              />

              <span className="text-[14px] font-black text-[#102747]">
                {item.month}
              </span>
            </div>,

            <span
              key="dates"
              className="font-bold text-[#102747]"
            >
              {item.dates}
            </span>,

            <span
              key="type"
              className={
                item.strategyOnly
                  ? "font-bold text-[#b98629]"
                  : "text-slate-600"
              }
            >
              {item.type}
            </span>,

            <div key="result">
              {item.strategyOnly ? (
                <span className="text-[11px] text-slate-500">
                  Strategy Meeting
                </span>
              ) : item.hasDecision ? (
                <>
                  <Value>
                    {formatRate(item.meeting?.decision_rate)}
                  </Value>

                  <div className="mt-1 text-[11px] text-slate-500">
                    {getDecisionLabel(
                      item.meeting?.decision_type,
                      item.meeting?.change_bps
                    )}
                  </div>
                </>
              ) : (
                <span className="text-[11px] font-semibold text-slate-500">
                  Not Yet Recorded
                </span>
              )}
            </div>,
          ])}
          caption="Meeting dates follow the revised Federal Reserve schedule announced on November 12, 2026, and remain subject to change. Recorded decisions are retrieved from the Broker Alarab database."
        />
      </div>

      {/* COMPACT MOBILE VERSION */}

      <div
        dir="ltr"
        className="!my-5 overflow-hidden rounded-xl border border-[#dce6ef] bg-white md:hidden"
      >
        <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5">
          <CalendarDays
            size={21}
            className="shrink-0 text-[#e8bd64]"
          />

          <div className="text-[15px] font-black !text-white">
            2027 Federal Reserve Meetings
          </div>
        </div>

        <div className="grid grid-cols-[1fr_105px] items-center gap-2 border-b border-[#dce6ef] bg-[#edf4fc] px-3.5 py-2.5">
          <div className="text-[12px] font-black text-[#102747]">
            Meeting Date
          </div>

          <div className="text-center text-[12px] font-black text-[#102747]">
            Decision
          </div>
        </div>

        <div className="divide-y divide-[#dce6ef]">
          {rows.map((item, index) => (
            <div
              key={item.month}
              className={`grid min-h-[62px] grid-cols-[1fr_105px] items-center gap-2 px-3.5 py-2.5 ${
                index % 2 === 0
                  ? "bg-white"
                  : "bg-[#f5f8fc]"
              }`}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#dce6ef] bg-white text-[#176ac8]">
                  <CalendarDays size={17} />
                </div>

                <div className="min-w-0">
                  <div className="text-[13px] font-black !leading-6 text-[#102747]">
                    {item.dates}
                  </div>

                  <div className="text-[10px] !leading-5 text-slate-500">
                    {item.strategyOnly
                      ? "Strategy Meeting"
                      : "Rate Decision"}
                  </div>
                </div>
              </div>

              <div className="text-center">
                {item.strategyOnly ? (
                  <span className="inline-block rounded-md bg-[#fff4db] px-2 py-1 text-[10px] font-bold text-[#9a701e]">
                    No Regular Decision
                  </span>
                ) : item.hasDecision ? (
                  <>
                    <div className="text-[17px] font-black tabular-nums text-[#176ac8]">
                      {formatRate(item.meeting?.decision_rate)}
                    </div>

                    <div className="text-[10px] !leading-5 text-slate-500">
                      {getDecisionLabel(
                        item.meeting?.decision_type,
                        item.meeting?.change_bps
                      )}
                    </div>
                  </>
                ) : (
                  <span className="inline-block rounded-md bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-500">
                    Pending
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-2.5 text-center text-[10px] !leading-5 text-slate-500">
          Meeting dates are subject to change.
          Decisions are retrieved from the Broker Alarab database.
        </div>
      </div>
    </>
  );
}

/* =========================================================
   GLOBAL MARKET IMPACT
========================================================= */

const MARKET_IMPACT = [
  {
    name: "US Dollar",
    code: "USD",
    href: LINKS.dollar,
    hike: "Potential Support",
    cut: "Potential Pressure",
    reason: "Yield differentials and monetary policy expectations",
  },
  {
    name: "Gold",
    code: "XAU/USD",
    href: LINKS.gold,
    hike: "Potential Pressure",
    cut: "Potential Support",
    reason: "Real yields and opportunity cost",
  },
  {
    name: "Silver",
    code: "XAG/USD",
    href: LINKS.silver,
    hike: "Monetary Pressure",
    cut: "Potential Support",
    reason: "Interest rates and industrial demand",
  },
  {
    name: "Crude Oil",
    code: "WTI / Brent",
    href: LINKS.oil,
    hike: "Demand Concerns",
    cut: "Potential Demand Support",
    reason: "Global growth, production and inventories",
  },
  {
    name: "US Equities",
    code: "Stock Market",
    href: LINKS.usStockMarket,
    hike: "Higher Funding Costs",
    cut: "Lower Funding Costs",
    reason: "Corporate earnings and asset valuations",
  },
  {
    name: "Euro / US Dollar",
    code: "EUR/USD",
    href: null,
    hike: "Potential Downside",
    cut: "Potential Upside",
    reason: "Fed and ECB policy differentials",
  },
  {
    name: "US Dollar / Yen",
    code: "USD/JPY",
    href: null,
    hike: "Potential Upside",
    cut: "Potential Downside",
    reason: "US and Japanese bond yields",
  },
];

function MarketImpactTable() {
  return (
    <>
      {/* DESKTOP VERSION — UNCHANGED */}

      <div className="hidden md:block">
        <DataTable
          headers={[
            "Financial Asset",
            "Rate Hikes",
            "Rate Cuts",
            "Key Transmission Factor",
          ]}
          widths={[
            "25%",
            "23%",
            "23%",
            "29%",
          ]}
          rows={MARKET_IMPACT.map((item) => [
            <div key="asset">
              <div className="text-[15px] font-black text-[#102747]">
                {item.name}
              </div>

              <div className="mt-1 text-[11px] font-semibold text-slate-500">
                {item.code}
              </div>
            </div>,

            <span
              key="hike"
              className="font-bold text-slate-700"
            >
              {item.hike}
            </span>,

            <span
              key="cut"
              className="font-bold text-slate-700"
            >
              {item.cut}
            </span>,

            item.reason,
          ])}
          caption="These are conditional economic relationships rather than guaranteed price reactions. Markets may respond differently depending on prior expectations, relative monetary policies and wider financial conditions."
        />
      </div>

      {/* COMPACT MOBILE VERSION */}

      <figure
        dir="ltr"
        className="!my-5 overflow-hidden rounded-xl border border-[#dce6ef] bg-white md:hidden"
      >
        {/* MAIN HEADER */}

        <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5">
          <BarChart3
            size={21}
            className="shrink-0 text-[#e8bd64]"
          />

          <div className="text-[15px] font-black !text-white">
            Interest Rate Impact on Markets
          </div>
        </div>

        {/* COLUMN HEADERS */}

        <div className="grid grid-cols-[1.15fr_1fr_1fr] items-center gap-2 border-b border-[#dce6ef] bg-[#edf4fc] px-2.5 py-3">

          <div className="text-[11px] font-black text-[#102747]">
            Financial Asset
          </div>

          <div className="flex items-center justify-center gap-1 text-center text-[11px] font-black text-[#102747]">
            <TrendingUp
              size={13}
              className="shrink-0 text-[#b98629]"
            />
            Rate Hikes
          </div>

          <div className="flex items-center justify-center gap-1 text-center text-[11px] font-black text-[#102747]">
            <TrendingDown
              size={13}
              className="shrink-0 text-[#14876b]"
            />
            Rate Cuts
          </div>

        </div>

        {/* MARKET ROWS */}

        <div className="divide-y divide-[#dce6ef]">

          {MARKET_IMPACT.map((item, index) => {

            const Icon =
              index === 0
                ? DollarSign
                : index === 1 || index === 2
                  ? Coins
                  : index === 3
                    ? Activity
                    : index === 4
                      ? BarChart3
                      : ArrowLeftRight;

            return (
              <div
                key={item.code}
                className={`px-2.5 py-3 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f5f8fc]"
                }`}
              >
                <div className="grid grid-cols-[1.15fr_1fr_1fr] items-center gap-2">

                  {/* ASSET NAME */}

                  <div className="min-w-0">

                    <div className="mb-1.5 flex h-7 w-7 items-center justify-center rounded-md bg-[#edf4fc] text-[#176ac8]">
                      <Icon size={16} />
                    </div>

                    <div className="break-words text-[12px] font-black !leading-5 text-[#102747]">
                      {item.name}
                    </div>

                    <div className="mt-0.5 text-[10px] font-medium !leading-4 text-slate-500">
                      {item.code}
                    </div>

                  </div>

                  {/* RATE HIKE IMPACT */}

                  <div className="min-w-0 border-l border-[#e4ebf2] pl-1.5 text-center">

                    <div className="break-words text-[11px] font-bold !leading-5 text-slate-700">
                      {item.hike}
                    </div>

                  </div>

                  {/* RATE CUT IMPACT */}

                  <div className="min-w-0 border-l border-[#e4ebf2] pl-1.5 text-center">

                    <div className="break-words text-[11px] font-bold !leading-5 text-slate-700">
                      {item.cut}
                    </div>

                  </div>

                </div>

                {/* KEY TRANSMISSION FACTOR */}

                <div className="mt-2.5 flex items-start gap-1.5 rounded-md bg-[#edf2f7] px-2 py-1.5">

                  <Info
                    size={13}
                    className="mt-0.5 shrink-0 text-[#176ac8]"
                  />

                  <div className="text-[10px] !leading-5 text-slate-600">
                    {item.reason}
                  </div>

                </div>

              </div>
            );
          })}

        </div>

        {/* FOOTNOTE */}

        <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-2.5 !text-center text-[10px] !leading-5 text-slate-500">
          These are potential market effects, not
          guaranteed outcomes. Actual reactions depend
          on expectations, economic conditions and
          global monetary policy.
        </figcaption>

      </figure>
    </>
  );
}

/* =========================================================
   INTERNATIONAL MARKET IMPLICATIONS
========================================================= */

function InternationalMarketImpact() {
  const items = [
    {
      country: "Indonesia",

      code: "id",

      currency: "USD/IDR",

      description:
        "Higher US yields can influence international capital flows and rupiah financing conditions. Bank Indonesia policy, domestic inflation and commodity exports also remain important.",
    },
    {
      country: "Malaysia",

      code: "my",

      currency: "USD/MYR",

      description:
        "The ringgit may respond to changes in US dollar demand and global interest rate expectations. Malaysian monetary policy, exports and domestic growth also shape its outlook.",
    },
    {
      country: "Thailand",

      code: "th",

      currency: "USD/THB",

      description:
        "The baht can be influenced by US interest rates, cross-border investment flows, tourism receipts and broader Asian economic conditions.",
    },
    {
      country: "Singapore",

      code: "sg",

      currency: "USD/SGD",

      description:
        "Federal Reserve policy affects global funding costs and the US dollar. Singapore's exchange-rate-centered monetary policy framework adds a distinct domestic influence.",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <DollarSign
          size={26}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-6 !text-white sm:text-[20px]">

            Implications for Southeast Asian Markets

          </div>

          <div className="mt-1 text-[11px] leading-5 text-slate-300">

            International currency market perspective

          </div>

        </div>

      </div>

      <div className="grid grid-cols-1 items-stretch gap-3 bg-[#f5f8fc] p-3 sm:grid-cols-2 sm:p-4">

        {items.map((item) => (

          <div
            key={item.code}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3.5 sm:p-4"
          >

            <div className="flex min-h-[43px] items-center gap-3">

              <img
                src={`https://flagcdn.com/${item.code}.svg`}
                alt={`${item.country} flag`}
                width={35}
                height={24}
                loading="lazy"
                decoding="async"
                className="!m-0 !block !h-[24px] !w-[35px] !max-w-none shrink-0 !rounded-[3px] border border-slate-200 object-cover"
              />

              <div className="min-w-0 flex-1">

                <div className="text-[15px] font-black !leading-5 text-[#102747]">

                  {item.country}

                </div>

                <div className="mt-1 text-[11px] font-bold text-[#176ac8]">

                  {item.currency}

                </div>

              </div>

            </div>

            <div className="mt-3 flex-1 border-t border-[#e4ebf2] pt-3 text-[12px] !leading-7 text-slate-600 sm:text-[13px]">

              {item.description}

            </div>

          </div>

        ))}

      </div>

      <div className="flex items-start gap-2 border-t border-[#dce6ef] bg-[#edf4fc] px-3 py-3">

        <Info
          size={16}
          className="mt-1 shrink-0 text-[#176ac8]"
        />

        <div className="text-[11px] leading-6 text-slate-600">

          These currency pairs illustrate international
          monetary policy transmission. Their availability
          and trading restrictions vary by broker and
          jurisdiction.

        </div>

      </div>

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

            Compare Global Forex Brokers

          </div>

          <div className="mt-1 text-[11px] leading-5 text-slate-300 sm:text-[12px]">

            Regulation, trading costs and account conditions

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

            {/* LARGE LOGO AND COMPACT RATING */}

            <div className="flex min-w-0 items-center gap-2 sm:gap-3 lg:flex-col lg:items-stretch">

              <Link
                href={`/en/brokers/${broker.slug}`}
                aria-label={`Read ${broker.displayName} broker review`}
                className="!flex h-[100px] min-w-0 flex-1 items-center justify-center overflow-hidden !no-underline sm:!h-[115px] lg:!h-[95px] lg:w-full lg:flex-none"
              >

                {broker.logo ? (

                  <img
                    src={broker.logo}
                    alt={`${broker.displayName} broker logo`}
                    loading="lazy"
                    decoding="async"
                    className="!m-0 !block !h-[95px] !w-full !max-w-[280px] !max-h-none !rounded-none object-contain scale-[1.2] sm:!h-[110px] sm:scale-100 lg:!h-[90px]"
                  />

                ) : (

                  <span className="text-center text-[19px] font-black text-[#102747]">

                    {broker.displayName}

                  </span>

                )}

              </Link>

              <div className="flex min-h-[70px] w-[80px] shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] p-2 text-center sm:w-[110px] lg:w-full">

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

            {/* BROKER REVIEW FEATURES */}

            <div className="mt-3 flex-1 space-y-2 border-t border-[#e4ebf2] pt-3">

              {[
                "Forex and Precious Metals",
                "Spreads, Commissions and Accounts",
                "Regulation and Execution Conditions",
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

      {/* AFFILIATE AND RISK DISCLOSURE */}

      <div className="flex items-start gap-2 border-t border-[#dce6ef] bg-white px-3 py-3 text-[10px] leading-6 text-slate-500 sm:px-4 sm:text-[11px]">

        <Info
          size={16}
          className="mt-1 shrink-0 text-[#176ac8]"
        />

        <span>

          Brokers are displayed in no particular
          ranking order. Broker Alarab may receive
          compensation through certain referral links.
          Trading conditions, regulatory protections
          and product availability vary by jurisdiction.
          Some brokers may not accept US residents
          or residents of other restricted jurisdictions.
          Forex and CFD trading involves substantial
          financial risk.

        </span>

      </div>

    </aside>
  );
}

/* =========================================================
   RELATED FORECAST ARTICLES
========================================================= */

function RelatedForecasts() {
  const articles = [
    {
      title:
        "Gold Price Forecast 2027",

      description:
        "Explore the outlook for gold, real yields and monetary policy.",

      href: LINKS.gold,

      image:
        "/articles/gold-price-forecast-2027.webp",
    },
    {
      title:
        "US Dollar Forecast 2027",

      description:
        "Analyze the dollar outlook and global monetary policy trends.",

      href: LINKS.dollar,

      image:
        "/articles/us-dollar-forecast-2027.webp",
    },
    {
      title:
        "Silver Price Forecast 2027",

      description:
        "Assess monetary conditions and industrial demand for silver.",

      href: LINKS.silver,

      image:
        "/articles/silver-price-forecast-2027.webp",
    },
    {
      title:
        "Oil Price Forecast 2027",

      description:
        "Examine global energy demand, production and oil market risks.",

      href: LINKS.oil,

      image:
        "/articles/oil-price-forecast-2027.webp",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-[#f5f8fc]">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <BarChart3
          size={26}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-6 !text-white sm:text-[20px]">

            Global Market Forecasts 2027

          </div>

          <div className="mt-1 text-[11px] leading-5 text-slate-300">

            Explore the Broker Alarab market outlook series

          </div>

        </div>

      </div>

      <div className="grid grid-cols-1 items-stretch gap-3 p-3 sm:grid-cols-2 sm:p-4 xl:grid-cols-4">

        {articles.map((article) => (

          <Link
            key={article.href}
            href={article.href}
            className="group !flex min-w-0 overflow-hidden rounded-xl border border-[#dce6ef] bg-white !no-underline transition hover:border-[#176ac8] sm:!flex-col"
          >

            <div className="relative w-[105px] shrink-0 overflow-hidden bg-[#edf4fc] sm:aspect-[2/1] sm:w-full">

              <img
                src={article.image}
                alt={article.title}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 !m-0 !h-full !w-full !max-w-none !rounded-none object-cover transition duration-300 group-hover:scale-105"
              />

            </div>

            <div className="flex min-w-0 flex-1 flex-col p-3">

              <div className="text-[13px] font-black !leading-6 !text-[#102747] group-hover:!text-[#176ac8] sm:text-[15px]">

                {article.title}

              </div>

              <div className="mt-1.5 flex-1 text-[11px] !leading-6 text-slate-500 sm:text-[12px]">

                {article.description}

              </div>

              <div className="mt-2 flex items-center gap-1 text-[11px] font-black text-[#176ac8] sm:text-[12px]">

                Read Forecast

                <ArrowRight size={14} />

              </div>

            </div>

          </Link>

        ))}

      </div>

    </div>
  );
}

/* =========================================================
   MARKET MONITORING TOOLS
========================================================= */

function MonitoringTools() {
  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

      <ToolCTA
        href={LINKS.fed}
        title="Federal Reserve Interest Rates"
        description="Current policy rate, previous decisions and upcoming Federal Reserve meetings."
        icon={<Landmark size={25} />}
      />

      <ToolCTA
        href={LINKS.economicCalendar}
        title="Economic Calendar"
        description="Track inflation, employment, GDP and central bank decisions."
        icon={<CalendarDays size={25} />}
      />

      <ToolCTA
        href={LINKS.interestRates}
        title="Global Interest Rates"
        description="Compare monetary policy across major central banks."
        icon={<Percent size={25} />}
      />

      <ToolCTA
        href={LINKS.marketHours}
        title="Forex Market Hours"
        description="Track international trading sessions in your local time zone."
        icon={<Clock size={25} />}
      />

    </div>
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

        Official economic projections are dated
        December 9, 2026. Scenario analysis and
        the interpretation of global market implications
        are prepared by the Broker Alarab editorial team.

      </div>

    </div>
  );
}

/* =========================================================
   FAQ STRUCTURED DATA
========================================================= */

function FAQStructuredData({
  faqs,
}: {
  faqs: ReturnType<typeof buildFAQs>;
}) {
  const structuredData = {
    "@context": "https://schema.org",

    "@type": "FAQPage",

    mainEntity: faqs.map((faq) => ({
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

export default async function USInterestRateForecastPage() {
  const { fed, brokers } =
    await getArticleData();

  const faqs =
    buildFAQs(fed);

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

          <FAQStructuredData
            faqs={faqs}
          />

        </>
      }
      introduction={
        <>

          <Paragraph>

            The{" "}

            <Strong>
              US interest rate forecast for 2027
            </Strong>{" "}

            points toward a potentially restrictive
            monetary policy environment, with the
            Federal Reserve's December 2026 projections
            indicating a median year-end policy rate
            of 4.625%, compared with a target-range
            midpoint of 4.125% at the time of publication.

          </Paragraph>

          <Paragraph>

            Persistent inflation, resilient economic
            activity and labor market conditions remain
            central to the Federal Reserve's outlook.
            However, the actual path of interest rates
            will depend on economic developments
            throughout 2027 rather than projections alone.

          </Paragraph>

          <Paragraph>

            This analysis examines the Federal Reserve's
            economic projections, its interest rate dot
            plot, potential policy scenarios and the
            implications for the US dollar, gold,
            commodities and international forex markets.

          </Paragraph>

        </>
      }
    >

      {/* =====================================================
          SECTION 1 — FORECAST SUMMARY
      ===================================================== */}

      <ArticleSection
        id="forecast-summary"
        title="US Interest Rate Forecast 2027: Key Takeaways"
      >

        <Paragraph>

          The December 2026 Federal Reserve projections
          indicate that most participants anticipate
          an appropriate policy rate at the end of 2027
          that is above the level prevailing when
          the projections were released.

        </Paragraph>

        <ForecastSummary />

        <Paragraph>

          The median projection of 4.625% corresponds
          to an illustrative federal funds target
          range of 4.50% to 4.75%, assuming the
          existing 25-basis-point range structure
          remains in place.

        </Paragraph>

        <Paragraph>

          Relative to the December 2026 midpoint
          of 4.125%, this represents a potential
          net increase of 50 basis points by
          the end of 2027.

        </Paragraph>

        <Note title="Forecasts Are Not Policy Commitments">

          Federal Reserve projections reflect
          individual participants' assessments
          of appropriate monetary policy under
          their respective economic outlooks.
          They may change as inflation, employment
          and financial conditions evolve.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 2 — CURRENT FEDERAL RESERVE RATE
      ===================================================== */}

      <ArticleSection
        id="current-interest-rate"
        title="What Is the Current Federal Reserve Interest Rate?"
      >

        <Paragraph>

          Understanding the starting point of monetary
          policy is essential when interpreting the
          Federal Reserve's future interest rate outlook.
          The following panel displays the latest
          recorded interest rate data from the
          Broker Alarab database.

        </Paragraph>

        <CurrentFedRate fed={fed} />

        <SubHeading>

          Target Range vs. Projected Midpoint

        </SubHeading>

        <Paragraph>

          The Federal Reserve sets a target range
          for the federal funds rate rather than
          a single fixed transaction rate.
          Broker Alarab uses the upper bound
          when presenting international interest
          rate comparisons.

        </Paragraph>

        <Paragraph>

          Federal Reserve projections, by contrast,
          express the appropriate year-end policy
          rate using the midpoint of the target range.
          Comparing these figures without adjusting
          for their different measurement bases
          can produce misleading conclusions.

        </Paragraph>

        <Paragraph>

          For example, the December 2026 range of
          4.00% to 4.25% has a midpoint of 4.125%.
          The comparable projected midpoint for
          the end of 2027 is 4.625%.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 3 — HISTORICAL INTEREST RATES
      ===================================================== */}

      <ArticleSection
        id="historical-interest-rates"
        title="US Interest Rate History and Monetary Policy Cycles"
      >

        <Paragraph>

          Over the past decade, US monetary policy
          has moved through periods of gradual
          tightening, emergency easing and rapid
          rate increases associated with elevated
          inflation.

        </Paragraph>

        <HistoricalRateChart
          history={fed?.rate_history}
        />

        <Paragraph>

          Historical policy cycles demonstrate
          that the Federal Reserve does not follow
          a predetermined schedule of rate increases
          or reductions. Decisions respond to the
          evolving economic outlook and the balance
          between inflation and employment risks.

        </Paragraph>

        <Paragraph>

          A detailed record of previous decisions,
          effective dates and individual rate changes
          is available on our{" "}

          <InternalLink href={LINKS.fed}>

            Federal Reserve interest rate history

          </InternalLink>{" "}

          page.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 4 — FEDERAL RESERVE PROJECTIONS
      ===================================================== */}

      <ArticleSection
        id="federal-reserve-projections"
        title="Federal Reserve Economic Projections for 2027"
      >

        <Paragraph>

          The Federal Reserve's Summary of Economic
          Projections provides assessments of economic
          growth, inflation, unemployment and appropriate
          monetary policy from participants in the
          Federal Open Market Committee process.

        </Paragraph>

        <EconomicProjections />

        <Paragraph>

          The December 2026 projections suggest
          that headline PCE inflation could remain
          above the Federal Reserve's 2% longer-run
          objective during 2027, while core inflation
          is projected to remain higher still.

        </Paragraph>

        <Paragraph>

          Meanwhile, projected real GDP growth
          of 2.5% suggests continued economic
          expansion rather than a severe recession
          as the central outlook.

        </Paragraph>

        <Paragraph>

          The combination of persistent inflation
          and economic resilience helps explain why
          the December projections do not point
          toward immediate or aggressive monetary easing.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 5 — FED DOT PLOT
      ===================================================== */}

      <ArticleSection
        id="fed-dot-plot"
        title="Federal Reserve Dot Plot Analysis for 2027"
      >

        <Paragraph>

          The Fed dot plot is one of the most
          closely monitored components of the
          Federal Reserve's economic projections.
          Each dot represents a participant's
          assessment of the appropriate policy
          interest rate at the end of a specified year.

        </Paragraph>

        <FedDotPlot />

        <Paragraph>

          In the December 2026 distribution,
          nine participants indicated a year-end
          2027 rate midpoint of 4.625%, eight
          indicated 4.875%, and one indicated
          a lower midpoint of 3.625%.

        </Paragraph>

        <SubHeading>

          Does the Dot Plot Imply Two Rate Hikes?

        </SubHeading>

        <Paragraph>

          The 50-basis-point difference between
          the December 2026 target midpoint
          and the median end-2027 projection
          is equivalent to two conventional
          25-basis-point increases.

        </Paragraph>

        <Paragraph>

          However, the dot plot does not identify
          which meetings might deliver those
          changes, whether policy adjustments
          would occur in standard increments,
          or whether intervening rate cuts might
          also take place.

        </Paragraph>

        <Note title="Fed Projections vs. Market Expectations">

          The proportion of Federal Reserve participants
          projecting higher interest rates does not
          represent the probability of a rate hike.
          Futures-market pricing is a separate measure
          and can differ significantly from official
          policymaker projections.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 6 — PROJECTION COMPARISON
      ===================================================== */}

      <ArticleSection
        id="forecast-comparison"
        title="How Has the Federal Reserve's 2027 Outlook Changed?"
      >

        <Paragraph>

          The December 2026 projections indicate
          a more restrictive monetary policy outlook
          than the September projections, alongside
          higher expectations for underlying
          inflation during 2027.

        </Paragraph>

        <ProjectionComparisonTable />

        <ProjectedRatePath />

        <Paragraph>

          The revised outlook illustrates how
          relatively modest changes in inflation
          and growth assessments can produce
          meaningful adjustments to the projected
          path of monetary policy.

        </Paragraph>

        <Paragraph>

          Although the December projections
          indicate higher rates at the end of
          2027, the median outlook subsequently
          declines in 2028 and 2029. This should
          not be interpreted as a predetermined
          schedule of future rate reductions.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 7 — POLICY DRIVERS
      ===================================================== */}

      <ArticleSection
        id="rate-drivers"
        title="What Will Determine US Interest Rates in 2027?"
      >

        <Paragraph>

          The Federal Reserve's monetary policy
          framework focuses on price stability
          and maximum employment. Policymakers
          evaluate a broad range of economic
          indicators and financial conditions
          when deciding whether to tighten,
          maintain or ease monetary policy.

        </Paragraph>

        <RateDrivers />

        <Paragraph>

          Persistent inflation alongside strong
          consumer demand and employment could
          justify a prolonged restrictive stance.
          Conversely, a substantial weakening in
          employment or a sustained improvement
          in inflation could shift the balance
          toward a less restrictive approach.

        </Paragraph>

        <div className="!my-5">

          <ToolCTA
            href={LINKS.economicCalendar}
            title="Track US Economic Data"
            description="Monitor inflation, employment, GDP and upcoming monetary policy announcements."
            icon={<CalendarDays size={25} />}
          />

        </div>

      </ArticleSection>

      {/* =====================================================
          SECTION 8 — POTENTIAL RATE SCENARIOS
      ===================================================== */}

      <ArticleSection
        id="rate-scenarios"
        title="Will the Fed Raise, Hold or Cut Interest Rates in 2027?"
      >

        <Paragraph>

          Based on the December 2026 outlook,
          three illustrative scenarios can help
          explain how different economic developments
          might influence the federal funds target
          range throughout 2027.

        </Paragraph>

        <RateScenarios />

        <Paragraph>

          A higher-rate scenario is broadly
          consistent with the direction of the
          December median projection.
          Nevertheless, shifts in labor market
          conditions, inflation expectations or
          financial stability could substantially
          alter the eventual policy outcome.

        </Paragraph>

        <Note title="Scenario Methodology">

          The ranges shown are illustrative
          editorial scenarios rather than exhaustive
          outcome ranges or statistically estimated
          probabilities. They are anchored to the
          December 2026 policy environment and
          should be reassessed as new data becomes
          available.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 9 — 2027 FOMC MEETINGS
      ===================================================== */}

      <ArticleSection
        id="fed-meetings"
        title="Federal Reserve Meeting Dates 2027"
      >

        <Paragraph>

          The Federal Reserve announced a revised
          2027 FOMC meeting schedule in November 2026.
          Regular monetary policy meetings typically
          include discussions of economic conditions
          and an announcement of the committee's
          policy decision.

        </Paragraph>

        <FedMeetingsTable fed={fed} />

        <Note title="October 2027 Strategy Meeting">

          Under the revised schedule, the October
          26–27 meeting is designated for broader
          discussions of monetary policy strategy
          rather than a regular scheduled
          interest rate decision.

        </Note>

        <SubHeading>

          What Time Are Federal Reserve Decisions Announced?

        </SubHeading>

        <Paragraph>

          Regular FOMC policy announcements are
          commonly scheduled for 2:00 PM Eastern Time
          on the second day of a meeting.
          International traders should account for
          US daylight saving time when converting
          announcements into their local time zones.

        </Paragraph>

        <DataTable
          headers={[
            "Location",
            "US Daylight Time",
            "US Standard Time",
          ]}
          widths={[
            "40%",
            "30%",
            "30%",
          ]}
          rows={[
            [
              "New York (ET)",
              <Value key="ny-edt">14:00</Value>,
              <Value key="ny-est">14:00</Value>,
            ],
            [
              "Chicago (CT)",
              <Value key="chicago-edt">13:00</Value>,
              <Value key="chicago-est">13:00</Value>,
            ],
            [
              "Los Angeles (PT)",
              <Value key="la-edt">11:00</Value>,
              <Value key="la-est">11:00</Value>,
            ],
            [
              "Jakarta (WIB)",
              <Value key="jakarta-edt">01:00 +1d</Value>,
              <Value key="jakarta-est">02:00 +1d</Value>,
            ],
            [
              "Kuala Lumpur (MYT)",
              <Value key="my-edt">02:00 +1d</Value>,
              <Value key="my-est">03:00 +1d</Value>,
            ],
            [
              "Bangkok (ICT)",
              <Value key="th-edt">01:00 +1d</Value>,
              <Value key="th-est">02:00 +1d</Value>,
            ],
            [
              "Singapore (SGT)",
              <Value key="sg-edt">02:00 +1d</Value>,
              <Value key="sg-est">03:00 +1d</Value>,
            ],
          ]}
          caption="Illustrative local time conversions for a 14:00 ET announcement. +1d indicates the following calendar day. Actual announcement schedules should be confirmed before each meeting."
        />

        <Paragraph>

          Visit our{" "}

          <InternalLink href={LINKS.fed}>

            Federal Reserve meeting calendar

          </InternalLink>{" "}

          or the{" "}

          <InternalLink href={LINKS.economicCalendar}>

            economic calendar

          </InternalLink>{" "}

          for updated schedules and recorded
          interest rate decisions.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 10 — GLOBAL FINANCIAL MARKET IMPACT
      ===================================================== */}

      <ArticleSection
        id="market-impact"
        title="How Could US Interest Rates Affect Global Markets in 2027?"
      >

        <Paragraph>

          Federal Reserve policy influences global
          financial markets through borrowing costs,
          Treasury yields, US dollar funding conditions
          and expectations for economic growth.

        </Paragraph>

        <MarketImpactTable />

        <SubHeading>

          US Interest Rates and the Dollar Outlook

        </SubHeading>

        <Paragraph>

          Higher US interest rates can improve
          the relative yield attractiveness of
          dollar-denominated assets, particularly
          when other major central banks adopt
          more accommodative policies.

        </Paragraph>

        <Paragraph>

          Nevertheless, exchange rates are forward-looking.
          The dollar may weaken following a rate hike
          if investors had anticipated a larger increase
          or if accompanying guidance indicates
          a softer future policy path.

        </Paragraph>

        <Paragraph>

          Our{" "}

          <InternalLink href={LINKS.dollar}>

            US Dollar Forecast 2027

          </InternalLink>{" "}

          examines additional monetary, economic
          and international factors that could
          influence the currency's performance.

        </Paragraph>

        <SubHeading>

          Federal Reserve Policy and Precious Metals

        </SubHeading>

        <Paragraph>

          Gold does not generate interest income.
          Rising real yields can therefore increase
          the opportunity cost of holding the metal.
          Silver shares some of these monetary
          characteristics while also responding
          to industrial demand.

        </Paragraph>

        <Paragraph>

          Inflation expectations, geopolitical
          developments and financial uncertainty
          can offset the effects of higher rates.
          Nominal policy rates alone are therefore
          insufficient to establish a reliable
          gold or silver price outlook.

        </Paragraph>

        <Paragraph>

          Further analysis is available in our guides
          covering{" "}

          <InternalLink href={LINKS.goldFed}>

            gold's reaction to Federal Reserve decisions

          </InternalLink>

          ,{" "}

          <InternalLink href={LINKS.goldInflation}>

            the impact of US inflation on gold

          </InternalLink>{" "}

          and{" "}

          <InternalLink href={LINKS.goldDollar}>

            the relationship between gold and the US dollar

          </InternalLink>.

        </Paragraph>

        <SubHeading>

          The Outlook for Oil and Equity Markets

        </SubHeading>

        <Paragraph>

          Restrictive monetary policy may increase
          corporate borrowing costs and reduce
          interest-sensitive economic activity.
          These effects can influence equity
          valuations and energy consumption.

        </Paragraph>

        <Paragraph>

          However, oil production decisions,
          supply disruptions, corporate earnings
          and productivity trends can exert
          substantial independent influence on
          financial market performance.

        </Paragraph>

        <SubHeading>

          Forex Markets and Global Interest Rate Differentials

        </SubHeading>

        <Paragraph>

          Currency pairs respond to relative
          monetary policy rather than US interest
          rates in isolation. EUR/USD, for example,
          can reflect changing expectations for
          both the Federal Reserve and the
          European Central Bank.

        </Paragraph>

        <Paragraph>

          Similarly, USD/JPY remains sensitive
          to the relationship between American
          and Japanese monetary policy, as well
          as changes in Treasury yields and
          global risk sentiment.

        </Paragraph>

        <Paragraph>

          Our{" "}

          <InternalLink href={LINKS.interestRates}>

            global interest rate comparison

          </InternalLink>{" "}

          allows readers to monitor the policy
          rates of major central banks. Our guide
          to the{" "}

          <InternalLink href={LINKS.strongestCurrencies}>

            strongest currencies in the world

          </InternalLink>{" "}

          provides additional context on
          international currency markets.

        </Paragraph>

        <InternationalMarketImpact />

        <Paragraph>

          For international market participants,
          particularly those in Southeast Asia,
          US interest rates are only one component
          of the broader currency outlook.
          Domestic monetary policy, external
          trade and regional economic conditions
          must also be considered.

        </Paragraph>

        <RelatedForecasts />

        <BrokerShowcase brokers={brokers} />

      </ArticleSection>

      {/* =====================================================
          SECTION 11 — MONITORING FEDERAL RESERVE POLICY
      ===================================================== */}

      <ArticleSection
        id="monitoring-fed"
        title="How to Track Federal Reserve Interest Rate Decisions"
      >

        <Paragraph>

          Tracking a Federal Reserve interest rate
          announcement requires more than observing
          whether policymakers raised, reduced or
          maintained the existing target range.

        </Paragraph>

        <Paragraph>

          Policy statements, economic projections,
          press conferences and subsequent economic
          releases can change expectations for
          future interest rates, sometimes producing
          a market reaction that differs from
          the immediate policy decision.

        </Paragraph>

        <Paragraph>

          Many important American economic releases
          occur during the{" "}

          <InternalLink href={LINKS.newYork}>

            New York forex trading session

          </InternalLink>

          . International traders should remain
          aware of changes in volatility, liquidity
          and execution conditions around scheduled
          announcements.

        </Paragraph>

        <MonitoringTools />

        <Paragraph>

          Combining interest rate information,
          economic release schedules and international
          trading session hours provides a more
          complete framework for following monetary
          policy developments throughout 2027.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 12 — FAQ
      ===================================================== */}

      <ArticleSection
        id="faq"
        title="Frequently Asked Questions About US Interest Rates in 2027"
      >

        <div className="space-y-3">

          {faqs.map((faq) => (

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
          SECTION 13 — CONCLUSION AND SOURCES
      ===================================================== */}

      <ArticleSection
        id="conclusion"
        title="US Interest Rate Forecast 2027: Final Outlook"
      >

        <Paragraph>

          The Federal Reserve's December 2026
          projections indicate that US monetary
          policy could remain restrictive during
          2027, with a median year-end policy
          rate midpoint of 4.625% and inflation
          projected to remain above the longer-run
          target.

        </Paragraph>

        <Paragraph>

          The Broker Alarab editorial assessment
          is that persistent inflation and resilient
          growth could support a higher-for-longer
          interest rate environment, while weaker
          employment and declining inflation could
          materially change the direction of
          monetary policy.

        </Paragraph>

        <Paragraph>

          For global financial markets, the
          significance of Federal Reserve policy
          extends beyond the headline interest
          rate. Relative monetary policies,
          real yields, market expectations and
          economic developments will collectively
          influence the dollar, precious metals,
          energy markets and international
          currency valuations throughout 2027.

        </Paragraph>

        <SubHeading>

          Official Sources

        </SubHeading>

        <ArticleSources />

        <Note title="Forecast and Trading Risk Disclosure">

          This analysis is provided for educational
          and informational purposes only and does
          not constitute investment advice.
          Economic forecasts are uncertain and may
          change as new information becomes available.
          Historical monetary policy patterns do not
          guarantee future outcomes. Forex and leveraged
          CFD trading involves substantial financial
          risk and may result in the loss of capital.

        </Note>

      </ArticleSection>

    </ArticleLayout>
  );
}