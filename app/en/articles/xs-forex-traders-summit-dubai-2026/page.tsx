import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import ArticleLayout from "@/app/components/editorial/ArticleLayout";

import {
  ArticleSection,
  SubHeading,
  Paragraph,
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
   FOREX BROKER NEWS
   XS FOREX TRADERS SUMMIT DUBAI 2026
   ENGLISH VERSION
========================================================= */

const SLUG = "xs-forex-traders-summit-dubai-2026";

const CATEGORY = "Forex Broker News";

const CATEGORY_HREF = "/en/forex-broker-news";

const HERO_IMAGE = "/articles/DSC08091.jpg";

const ARTICLE = {
  title:
  "XS.com Wins Three Awards at Dubai Forex Summit 2026",

seoTitle:
  "XS.com Wins Three Awards at Dubai Forex Summit 2026",

shortTitle:
  "XS.com Wins Three Awards in Dubai",

  description:
    "XS.com received three awards at Forex Traders Summit Dubai 2026, including Most Trusted Global Brand, during the event organised by Smart Vision on November 24–25.",

  subcategory: "Broker News",

  author: "Broker Alarab Editorial Team",

  published: "2026-11-30",

  modified: "2026-11-30",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  broker:
    "/en/brokers/xs",

  event:
    "/en/events/forex-traders-expo-summit-dubai-2026",

  events:
    "/en/events",

  licenses:
    "/en/licenses#license-search",

  compare:
    "/en/compare",

  brokers:
    "/en/brokers",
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

  categoryHref: CATEGORY_HREF,

  categoryName: CATEGORY,

  author: ARTICLE.author,

  published: ARTICLE.published,

  modified: ARTICLE.modified,

  image: HERO_IMAGE,

  imageAlt:
    "XS.com team during the awards ceremony at Forex Traders Summit Dubai 2026",

  hasTranslation: true,

  tags: [
    "XS.com",
    "Forex Broker News",
    "Forex Trading Events",
    "Dubai",
    "United Arab Emirates",
    "Forex Broker Awards",
    "Smart Vision",
  ],

  keywords: [
    "XS.com news",
    "XS broker news 2026",
    "XS.com awards 2026",
    "Forex Traders Summit Dubai 2026",
    "Forex Traders Expo Dubai 2026",
    "XS.com Dubai awards",
    "Most Trusted Global Brand XS",
    "Forex broker awards 2026",
    "International forex events",
    "Forex trading exhibitions",
    "Smart Vision Dubai",
    "XS.com broker review",
  ],

  about: [
    {
      "@type": "Organization",
      name: "XS.com",
      url: "https://www.xs.com/",
    },
    {
      "@type": "Organization",
      name: "Smart Vision",
    },
    {
      "@type": "Thing",
      name: "Forex Traders Summit Dubai 2026",
    },
    {
      "@type": "Thing",
      name: "Forex Broker Awards",
    },
    {
      "@type": "Thing",
      name: "Dubai",
    },
  ],

  sources: [],
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "xs-awards",
    label: "The Three Awards Received by XS.com",
  },
  {
    id: "xs-participation",
    label: "XS.com at Forex Traders Summit Dubai 2026",
  },
  {
    id: "official-statements",
    label: "Statements from XS.com and the Event Organiser",
  },
  {
    id: "dubai-forex-summit",
    label: "About Forex Traders Summit Dubai 2026",
  },
  {
    id: "about-xs",
    label: "About XS.com and Independent Broker Review",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
  {
    id: "sources",
    label: "News Sources",
  },
];

/* =========================================================
   AWARDS DATA
========================================================= */

const awards = [
  {
    number: "01",

    title:
      "Most Trusted Global Brand",

    description:
      "An award presented by the event organiser within the global brand recognition category.",

    color: "#a47b26",

    background: "#fffcf4",

    border: "#e8d9ae",
  },
  {
    number: "02",

    title:
      "Most Popular Broker in MENA",

    description:
      "Regional recognition highlighting the company's presence across Middle Eastern and North African markets.",

    color: "#176ac8",

    background: "#f1f6fc",

    border: "#cfdef0",
  },
  {
    number: "03",

    title:
      "Preferred Broker in Asia",

    description:
      "Recognition within an award category focusing on brokerage companies operating across Asian markets.",

    color: "#13816e",

    background: "#f0faf7",

    border: "#cce8df",
  },
];

/* =========================================================
   TROPHY ICON
========================================================= */

function TrophyIcon({
  color = "currentColor",
}: {
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      width="38"
      height="38"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 7h18v10c0 8-4 13-9 13s-9-5-9-13V7Z" />

      <path d="M15 11H7v5c0 7 5 10 10 10" />

      <path d="M33 11h8v5c0 7-5 10-10 10" />

      <path d="M24 30v10" />

      <path d="M16 40h16" />

      <path d="M13 44h22" />

      <path d="m24 12 1.8 3.7 4.1.6-3 2.9.7 4.1-3.6-1.9-3.6 1.9.7-4.1-3-2.9 4.1-.6L24 12Z" />
    </svg>
  );
}

/* =========================================================
   THREE AWARDS SHOWCASE
========================================================= */

function XSAwardsShowcase() {
  return (
    <div className="!my-7 overflow-hidden rounded-[18px] border border-[#dce6ef] bg-white">

      {/* HEADER */}

      <div className="bg-gradient-to-r from-[#102747] to-[#314c66] px-4 py-6 text-center text-white sm:px-6">

        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10">

          <TrophyIcon color="#e6c16f" />

        </div>

        <div className="mt-4 text-[12px] font-bold text-slate-300">

          Forex Traders Summit Dubai 2026

        </div>

        <h3 className="mt-2 text-[21px] font-black leading-9 text-white sm:text-[27px]">

          Three Awards for XS.com

        </h3>

        <p className="mt-2 text-[12px] leading-7 text-slate-200">

          Recognition across global, regional and Asian
          award categories at Forex Traders Summit Dubai.

        </p>

      </div>

      {/* AWARDS */}

      <div className="grid grid-cols-1 items-stretch gap-3 bg-[#f5f8fc] p-3 md:grid-cols-3 md:p-4">

        {awards.map((award) => (

          <div
            key={award.number}
            className="relative flex min-w-0 flex-col overflow-hidden rounded-[14px] border bg-white p-4 text-center sm:p-5"
            style={{
              borderColor: award.border,
            }}
          >

            <div
              className="absolute inset-x-0 top-0 h-1"
              style={{
                backgroundColor: award.color,
              }}
            />

            {/* MOBILE AND DESKTOP AWARD HEADER */}

            <div className="flex items-center gap-4 text-left md:flex-col md:gap-3 md:text-center">

              <div
                className="flex h-[65px] w-[65px] shrink-0 items-center justify-center rounded-2xl border md:h-[80px] md:w-[80px]"
                style={{
                  backgroundColor: award.background,
                  borderColor: award.border,
                }}
              >

                <TrophyIcon color={award.color} />

              </div>

              <div className="min-w-0 flex-1">

                <h3
                  className="!m-0 text-[14px] font-black leading-7 sm:text-[17px] md:flex md:min-h-[70px] md:items-center md:justify-center"
                  style={{
                    color: award.color,
                  }}
                >

                  {award.title}

                </h3>

              </div>

            </div>

            <div className="mt-4 flex-1 border-t border-slate-100 pt-3">

              <p className="!m-0 text-[12px] leading-7 text-slate-600">

                {award.description}

              </p>

            </div>

          </div>

        ))}

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] px-4 py-3 text-center text-[11px] leading-6 text-slate-500">

        Award titles are based on the press release
        issued by XS.com. These awards were presented
        by the event organiser and are separate from
        Broker Alarab&apos;s independent broker ratings.

      </div>

    </div>
  );
}

/* =========================================================
   EVENT INFORMATION
========================================================= */

const eventInformation = [
  {
    label: "Event Name",

    value:
      "Forex Traders Summit Dubai 2026",
  },
  {
    label: "Event Dates",

    value:
      "November 24–25, 2026",
  },
  {
    label: "Country",

    value:
      "United Arab Emirates",
  },
  {
    label: "City",

    value:
      "Dubai",
  },
  {
    label: "Venue",

    value:
      "Festival Arena Dubai",
  },
  {
    label: "Event Organiser",

    value:
      "Smart Vision",
  },
];

/* =========================================================
   EVENT SHOWCASE
========================================================= */

function DubaiEventCard() {
  return (
    <aside className="!my-7 overflow-hidden rounded-[18px] border border-[#dce6ef] bg-white">

      {/* EVENT HEADER */}

      <div className="bg-gradient-to-r from-[#102747] to-[#345470] p-4 text-white sm:p-6">

        <div className="flex items-center gap-3">

          <img
            src="https://flagcdn.com/ae.svg"
            alt="United Arab Emirates flag"
            loading="lazy"
            className="!m-0 !h-9 !w-14 shrink-0 rounded-sm object-cover"
          />

          <div className="min-w-0">

            <div className="text-[11px] font-bold text-slate-300">

              International Forex Events Directory

            </div>

            <div className="mt-1 text-[12px] font-bold text-white">

              Dubai, United Arab Emirates

            </div>

          </div>

        </div>

        <h3 className="mt-4 text-[19px] font-black leading-9 text-white sm:text-[25px]">

          Forex Traders Expo &amp; Summit Dubai 2026

        </h3>

        <div className="mt-2 text-[11px] font-medium text-slate-300 sm:text-[13px]">

          International Forex and Financial Markets Event

        </div>

      </div>

      {/* EVENT DETAILS */}

      <div className="grid grid-cols-1 gap-2.5 bg-[#f5f8fc] p-3 sm:grid-cols-2 sm:p-5">

        {eventInformation.map((item) => (

          <div
            key={item.label}
            className="flex min-w-0 flex-col justify-center rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >

            <span className="text-[11px] font-bold text-slate-500">

              {item.label}

            </span>

            <span className="mt-2 text-[13px] font-black leading-7 text-[#102747] sm:text-[14px]">

              {item.value}

            </span>

          </div>

        ))}

      </div>

      {/* EVENT DESCRIPTION AND LINKS */}

      <div className="border-t border-[#dce6ef] p-4 sm:p-6">

        <p className="!m-0 text-[13px] leading-8 text-slate-600">

          Explore the event details, dates, venue and
          organiser through its dedicated listing in the
          Broker Alarab international forex exhibitions
          and conferences directory.

        </p>

        <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">

          <Link
            href={LINKS.event}
            className="flex min-h-[44px] items-center justify-center rounded-lg bg-[#176ac8] px-3 py-2 text-center text-[12px] font-black text-white transition hover:bg-[#1058a9]"
          >

            View Dubai Summit Details →

          </Link>

          <Link
            href={LINKS.events}
            className="flex min-h-[44px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-3 py-2 text-center text-[12px] font-black text-[#176ac8] transition hover:bg-blue-50"
          >

            Explore All Forex Events →

          </Link>

        </div>

      </div>

    </aside>
  );
}

/* =========================================================
   OFFICIAL STATEMENTS
========================================================= */

const officialStatements = [
  {
    name: "Wael Hammad",

    position:
      "Global Chief Commercial Officer at XS.com",

    organisation: "XS.com",

    initials: "XS",

    summary:
      "We are extremely proud to have received these three prestigious awards at Forex Traders Summit Dubai 2026. What makes this achievement particularly special is that it reflects XS.com from three different perspectives: the trust associated with our global brand, our popularity across the Middle East and North Africa, and the preference for our services in Asia. Each award holds significant value in its own right, and receiving all three together is a great honour. This achievement is attributed to our exceptional team, our clients and our partners, who continue to place their trust in us. We will continue investing in the areas that matter most to them and working to ensure that our services consistently meet their expectations.",

    color: "#139e83",

    background: "#edf9f5",
  },
  {
    name: "Dr. Mohamed Elnozamy",

    position:
      "Chairman of Smart Vision",

    organisation: "Smart Vision",

    initials: "SV",

    summary:
      "We are delighted to recognise XS.com with three prestigious awards at Forex Traders Summit Dubai 2026. Receiving recognition across global, regional and Asian award categories during the same event is a notable achievement that reflects the company's position within the international brokerage industry. We congratulate the XS.com team on these well-deserved awards and look forward to its continued contribution to the development of the trading industry.",

    color: "#176ac8",

    background: "#edf4fc",
  },
];

function OfficialStatements() {
  return (
    <div className="!my-7 space-y-3">

      {officialStatements.map((statement) => (

        <div
          key={statement.name}
          className="overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white"
        >

          <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#f5f8fc] p-4 sm:p-5">

            <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-xl text-[18px] font-black sm:h-[60px] sm:w-[60px] sm:text-[22px]"
              style={{
                color: statement.color,
                backgroundColor: statement.background,
              }}
            >

              {statement.initials}

            </div>

            <div className="min-w-0 flex-1">

              <h3 className="!m-0 text-[15px] font-black leading-7 text-[#102747] sm:text-[17px]">

                {statement.name}

              </h3>

              <div className="mt-1 text-[11px] font-medium leading-6 text-slate-500 sm:text-[12px]">

                {statement.position}

              </div>

            </div>

          </div>

          <div className="relative p-4 sm:p-5">

            <div className="mb-3 text-[11px] font-black text-[#176ac8]">

              Official Statement

            </div>

            <p className="!m-0 text-[13px] leading-8 text-slate-600 sm:text-[14px]">

              {statement.summary}

            </p>

          </div>

        </div>

      ))}

      <p className="text-center text-[11px] leading-6 text-slate-500">

        Statements translated from the Arabic press
release provided by XS.com, with minor
editorial adjustments for clarity.

      </p>

    </div>
  );
}

/* =========================================================
   BROKER DATA — SUPABASE
========================================================= */

type ArticleBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | null;
  real_account_url: string | null;
};

async function getXSBroker(): Promise<ArticleBroker | null> {
  try {

    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(
        "slug, name, name_en, logo, rating, real_account_url"
      )
      .eq("slug", "xs")
      .eq("publication_status", "published")
      .eq("is_full_review", true)
      .maybeSingle();

    if (error) {

      console.error(
        "XS news EN article broker:",
        error.message
      );

      return null;

    }

    return (data as ArticleBroker) || null;

  } catch (error) {

    console.error(
      "XS news EN article broker request failed:",
      error
    );

    return null;

  }
}

/* =========================================================
   SAFE ACCOUNT URL
========================================================= */

function getSafeAccountUrl(
  url: string | null
) {

  if (!url) return null;

  try {

    const parsed = new URL(url);

    if (parsed.protocol !== "https:") {

      return null;

    }

    return parsed.href;

  } catch {

    return null;

  }
}

/* =========================================================
   BROKER REVIEW CARD
========================================================= */

function XSBrokerReviewCard({
  broker,
}: {
  broker: ArticleBroker | null;
}) {

  if (!broker) {

    return (

      <aside className="!my-7 rounded-[16px] border border-[#dce6ef] bg-[#f1f6fc] p-5">

        <h3 className="text-[18px] font-black text-[#102747]">

          XS.com Broker Review

        </h3>

        <p className="mt-3 text-[13px] leading-7 text-slate-600">

          Explore the company&apos;s financial licences,
          trading account types and trading costs
          through our independent broker review.

        </p>

        <Link
          href={LINKS.broker}
          className="mt-4 flex min-h-[44px] items-center justify-center rounded-lg bg-[#176ac8] px-4 text-center text-[12px] font-black text-white hover:bg-[#1058a9]"
        >

          Read the XS.com Review →

        </Link>

      </aside>

    );

  }

  const name =
    broker.name_en ||
    broker.name ||
    "XS";

  const accountUrl =
    getSafeAccountUrl(
      broker.real_account_url
    );

  const rating =
    broker.rating != null &&
    Number.isFinite(Number(broker.rating))
      ? Number(broker.rating)
      : null;

  return (

    <aside className="!my-8 overflow-hidden rounded-[18px] border border-[#dce6ef] bg-white shadow-sm">

      {/* HEADER */}

      <div className="bg-gradient-to-r from-[#102747] to-[#345470] px-4 py-5 text-white sm:px-6">

        <div className="text-[11px] font-black text-slate-300">

          Independent Forex Broker Reviews

        </div>

        <h3 className="mt-2 text-[19px] font-black leading-9 text-white sm:text-[24px]">

          Explore Our XS.com Broker Review

        </h3>

        <p className="mt-2 text-[12px] leading-7 text-slate-200">

          Independent research covering regulation,
          account types, trading costs and available services.

        </p>

      </div>

      {/* ==========================================
          MOBILE BROKER CARD
      ========================================== */}

      <div className="bg-[#f5f8fc] p-3 sm:hidden">

        <div className="overflow-hidden rounded-[13px] border border-[#dce6ef] bg-white p-3">

          <div className="flex items-center justify-between gap-3">

            {/* MOBILE LOGO */}

            <Link
              href={LINKS.broker}
              className="flex h-[85px] min-w-0 flex-1 items-center justify-center overflow-hidden"
            >

              {broker.logo ? (

                <img
                  src={broker.logo}
                  alt={`${name} broker logo`}
                  loading="lazy"
                  className="!m-0 !block !h-[74px] !w-[165px] !max-w-full !rounded-none object-contain"
                  style={{
                    transform: "scale(1.85)",
                  }}
                />

              ) : (

                <span className="text-[24px] font-black text-[#102747]">

                  {name}

                </span>

              )}

            </Link>

            {/* MOBILE RATING */}

            <div className="flex h-[65px] w-[85px] shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc]">

              <div className="flex items-center justify-center gap-1">

                <span className="text-[24px] font-black leading-none tabular-nums text-[#176ac8]">

                  {rating !== null
                    ? rating.toFixed(2)
                    : "—"}

                </span>

                <span className="text-[17px] text-amber-500">

                  ★

                </span>

              </div>

              <span className="mt-2 text-[10px] font-bold text-slate-500">

                Rating out of 5

              </span>

            </div>

          </div>

          {/* MOBILE BUTTONS */}

          <div className="mt-2 grid grid-cols-2 gap-2">

            <Link
              href={LINKS.broker}
              className={`flex min-h-[42px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-2 py-2 text-center text-[12px] font-black text-[#176ac8] transition hover:bg-blue-50 ${
                !accountUrl ? "col-span-2" : ""
              }`}
            >

              Read Review

            </Link>

            {accountUrl && (

              <a
                href={accountUrl}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                className="flex min-h-[42px] items-center justify-center rounded-lg bg-[#176ac8] px-2 py-2 text-center text-[12px] font-black text-white transition hover:bg-[#1058a9]"
              >

                Open Account

              </a>

            )}

          </div>

        </div>

      </div>

      {/* ==========================================
          DESKTOP AND TABLET BROKER CARD
      ========================================== */}

      <div className="hidden bg-[#f5f8fc] p-4 sm:block sm:p-5">

        <div className="flex items-stretch gap-5 rounded-[15px] border border-[#dce6ef] bg-white p-5 lg:gap-7">

          {/* LOGO AND RATING */}

          <div className="flex w-[185px] shrink-0 flex-col items-center justify-center border-r border-slate-200 pr-4 lg:w-[225px] lg:pr-6">

            <Link
              href={LINKS.broker}
              className="flex h-[100px] w-full items-center justify-center overflow-hidden lg:h-[115px]"
            >

              {broker.logo ? (

                <img
                  src={broker.logo}
                  alt={`${name} broker logo`}
                  loading="lazy"
                  className="!m-0 !block !h-full !w-full !max-w-none !rounded-none object-contain"
                  style={{
                    transform: "scale(1.65)",
                  }}
                />

              ) : (

                <span className="text-[26px] font-black text-[#102747]">

                  {name}

                </span>

              )}

            </Link>

            <div className="mt-3 w-full rounded-xl border border-blue-100 bg-[#edf4fc] p-3 text-center">

              <div className="flex items-center justify-center gap-2">

                <span className="text-[29px] font-black leading-none tabular-nums text-[#176ac8]">

                  {rating !== null
                    ? rating.toFixed(2)
                    : "—"}

                </span>

                <span className="text-[22px] text-amber-500">

                  ★

                </span>

                <span className="text-[11px] font-bold text-slate-500">

                  / 5

                </span>

              </div>

              <div className="mt-2 text-[10px] font-bold text-slate-500">

                Broker Alarab Rating

              </div>

            </div>

          </div>

          {/* BROKER INFORMATION */}

          <div className="flex min-w-0 flex-1 flex-col justify-center">

            <h3 className="!m-0 text-[19px] font-black leading-8 text-[#102747] lg:text-[23px]">

              XS.com — Independent Broker Review

            </h3>

            <div className="mt-3 flex flex-wrap gap-2">

              {[
                "Financial Regulation",
                "Trading Accounts",
                "Trading Platforms",
                "Spreads and Fees",
              ].map((item) => (

                <span
                  key={item}
                  className="rounded-md border border-blue-100 bg-blue-50 px-2.5 py-1.5 text-[10px] font-bold text-[#176ac8]"
                >

                  {item}

                </span>

              ))}

            </div>

            <p className="my-4 text-[13px] leading-8 text-slate-600">

              Read our independent review of XS.com,
              covering its legal entities, financial
              licences, available trading accounts,
              trading platforms, costs and deposit
              and withdrawal methods.

            </p>

            {/* DESKTOP BUTTONS */}

            <div className="mt-auto grid grid-cols-2 gap-3">

              <Link
                href={LINKS.broker}
                className={`flex min-h-[45px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-3 py-2 text-center text-[13px] font-black text-[#176ac8] transition hover:bg-blue-50 ${
                  !accountUrl ? "col-span-2" : ""
                }`}
              >

                Read Full Review

              </Link>

              {accountUrl && (

                <a
                  href={accountUrl}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  className="flex min-h-[45px] items-center justify-center rounded-lg bg-[#176ac8] px-3 py-2 text-center text-[13px] font-black text-white transition hover:bg-[#1058a9]"
                >

                  Open Account

                </a>

              )}

            </div>

          </div>

        </div>

      </div>

      {/* EDITORIAL AND AFFILIATE DISCLOSURE */}

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] px-4 py-3 text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        The displayed rating is based on Broker
        Alarab&apos;s independent broker evaluation
        methodology and is separate from awards
        received by the company. Broker Alarab may
        receive compensation through certain referral
        links. Account availability and regulatory
        protections vary by jurisdiction. Leveraged
        CFD trading involves significant financial
        risk and may result in the loss of capital.

      </div>

    </aside>

  );
}

/* =========================================================
   EDITORIAL SOURCE
========================================================= */

function EditorialSource() {
  return (
    <div className="!my-7 rounded-[14px] border border-[#dce6ef] bg-[#f8fafc] p-4 sm:p-5">

      <div className="flex items-start gap-3">

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">

          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >

            <path d="M6 2h9l5 5v15H6z" />

            <path d="M15 2v6h5" />

            <path d="M9 12h8M9 16h8" />

          </svg>

        </div>

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[14px] font-black leading-7 text-[#102747]">

            Original News Source

          </h3>

          <p className="mt-2 text-[12px] leading-7 text-slate-600">

            Corporate press release provided by XS.com
            on November 30, 2026, regarding the
            company&apos;s participation and awards
            at Forex Traders Summit Dubai 2026.

          </p>

          <p className="mt-2 text-[11px] leading-7 text-slate-500">

            This article has been independently rewritten
            for editorial coverage. Statements and award
            information are attributed to the original
            company announcement.

          </p>

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function XSForexTradersSummitDubai2026PageEN() {

  const broker =
    await getXSBroker();

  return (

    <ArticleLayout

      language="en"

      slug={SLUG}

      title={ARTICLE.title}

      description={ARTICLE.description}

      category={CATEGORY}

      categoryHref={CATEGORY_HREF}

      subcategory={ARTICLE.subcategory}

      articleType="News & Analysis"

      breadcrumbTitle={ARTICLE.shortTitle}

      author={ARTICLE.author}

      published={ARTICLE.published}

      modified={ARTICLE.modified}

      heroImage={HERO_IMAGE}

      heroImageAlt={
        ARTICLE_SEO.imageAlt ||
        ARTICLE.title
      }

      heroImageCaption="The XS.com team during the awards ceremony at Forex Traders Summit Dubai 2026. Photo provided by XS.com."

      contents={contents}

      structuredData={
        <ArticleStructuredData
          config={ARTICLE_SEO}
        />
      }

            introduction={

        <>

          <Paragraph>

            International multi-asset financial
            services and fintech group{" "}

            <Link
              href={LINKS.broker}
              className="font-bold text-[#176ac8] hover:underline"
            >
              XS.com
            </Link>

            {" "}has announced that it received
            three awards at Forex Traders Summit
            Dubai 2026, organised by Smart Vision
            on November 24 and 25 at Festival
            Arena Dubai in the United Arab Emirates.

          </Paragraph>

          <Paragraph>

            The summit concluded with an official
            awards ceremony during which XS.com
            was named Most Trusted Global Brand,
            alongside receiving the Most Popular
            Broker in MENA and Preferred Broker
            in Asia awards, adding three new
            industry recognitions to its portfolio
            of international achievements.

          </Paragraph>

          <Paragraph>

            According to the company&apos;s press
            release provided on November 30, 2026,
            the event also offered opportunities
            for XS.com representatives to engage
            with financial services professionals,
            industry leaders and business partners,
            while discussing technological
            developments and potential cooperation
            across international trading markets.

          </Paragraph>

          <Paragraph>

            In this report, Broker Alarab examines
            the three awards, the company&apos;s
            participation in the Dubai summit,
            statements from its management and the
            event organiser, and the broader
            significance of international financial
            exhibitions within the global brokerage
            industry.

          </Paragraph>

        </>

      }

    >

            {/* =====================================================
          SECTION 1
          XS AWARDS
      ====================================================== */}

      <ArticleSection

        id="xs-awards"

        eyebrow="Forex Broker Awards"

        title="The Three Awards Received by XS.com"

      >

        <Paragraph>

          The closing ceremony of Forex Traders
          Summit Dubai 2026 saw XS.com receive
          three awards across distinct categories,
          recognising its international brand
          presence, position within the Middle
          East and North African region, and
          presence across Asian financial markets.

          According to the company&apos;s announcement,
          the triple recognition represented one
          of the highlights of its participation
          in the two-day financial exhibition.

        </Paragraph>

        <XSAwardsShowcase />

        <SubHeading>

          Most Trusted Global Brand

        </SubHeading>

        <Paragraph>

          XS.com received the Most Trusted Global
          Brand award, presented by the event
          organiser within a category recognising
          international brands operating in the
          financial services and online trading
          industries.

        </Paragraph>

        <Paragraph>

          In its press release, the company
          described the award as recognition of
          its efforts in reliability, transparency
          and adherence to professional standards,
          forming part of its broader strategy
          to strengthen its brand presence across
          international financial markets.

        </Paragraph>

        <Paragraph>

          For international brokerage companies,
          maintaining a consistent brand identity
          across multiple jurisdictions involves
          addressing different regulatory
          requirements, client expectations and
          operational challenges.

        </Paragraph>

        <SubHeading>

          Most Popular Broker in MENA

        </SubHeading>

        <Paragraph>

          XS.com also received the Most Popular
          Broker in MENA award, recognising its
          presence within the Middle East and
          North Africa, a region that represents
          an important market for many international
          financial services and brokerage companies.

        </Paragraph>

        <Paragraph>

          According to XS.com, this recognition
          highlights its established relationships
          with regional trading communities,
          clients and business partners.

          Participation in financial exhibitions
          and industry conferences provides
          international brokers with opportunities
          to maintain direct engagement with these
          communities.

        </Paragraph>

        <Paragraph>

          Regional brokerage services may involve
          localised customer support, language
          accessibility, suitable payment methods
          and trading conditions adapted to
          individual markets, subject to applicable
          regulatory requirements.

        </Paragraph>

        <SubHeading>

          Preferred Broker in Asia

        </SubHeading>

        <Paragraph>

          The third award received by XS.com
          was Preferred Broker in Asia, completing
          a series of recognitions covering three
          distinct geographical categories during
          the same financial industry event.

        </Paragraph>

        <Paragraph>

          The company stated that the award
          reflects its growing presence within
          Asian markets and supports its broader
          objectives of developing services,
          expanding strategic partnerships and
          exploring additional international
          business opportunities.

        </Paragraph>

        <Paragraph>

          Asian financial markets encompass
          diverse regulatory environments,
          trading communities and technological
          ecosystems, requiring international
          financial services providers to consider
          the specific characteristics of each
          market in which they operate.

        </Paragraph>

        <Note

          title="Understanding Forex Broker Industry Awards"

          tone="blue"

        >

          These awards represent recognition
          presented by the event organiser.
          They should not be interpreted as
          independent verification of a broker&apos;s
          financial security, regulatory status
          or suitability for individual investors.

          Traders should always verify the relevant
          legal entity, financial licences and
          applicable trading conditions before
          selecting a brokerage provider.

        </Note>

      </ArticleSection>

            {/* =====================================================
          SECTION 2
          XS PARTICIPATION
      ====================================================== */}

      <ArticleSection

        id="xs-participation"

        eyebrow="International Broker Events"

        title="XS.com at Forex Traders Summit Dubai 2026"

      >

        <Paragraph>

          The participation of XS.com at Forex
          Traders Summit Dubai 2026 extended
          beyond the awards ceremony, encompassing
          meetings and discussions with financial
          services professionals, industry leaders,
          brokerage representatives and business
          partners from different markets.

        </Paragraph>

        <Paragraph>

          According to the company&apos;s press
          release, the exhibition provided an
          opportunity to exchange perspectives
          on developments within the global
          trading industry, while presenting
          its multi-asset trading solutions,
          institutional infrastructure and
          financial technology capabilities.

        </Paragraph>

        <SubHeading>

          Key Areas of XS.com Participation

        </SubHeading>

        <ArticleList

          items={[

            "Presentation of the company's multi-asset trading solutions.",

            "Introduction to its trading technology and institutional infrastructure.",

            "Discussions surrounding technological developments in online brokerage.",

            "Engagement with traders and financial services professionals across regional and international markets.",

            "Exploration of commercial cooperation and strategic business partnerships.",

            "Identification of evolving client requirements across international trading markets.",

            "Participation in the official awards ceremony at the conclusion of the summit.",

          ]}

        />

        <SubHeading>

          Financial Technology and the Evolution of Trading Services

        </SubHeading>

        <Paragraph>

          The company&apos;s participation comes
          at a time when the international
          brokerage industry continues to
          experience technological developments,
          particularly in areas such as electronic
          trading infrastructure, liquidity
          provision, platform performance and
          access to financial markets.

        </Paragraph>

        <Paragraph>

          Traders increasingly consider a range
          of factors when selecting a brokerage
          provider, including execution quality,
          transaction costs, platform stability,
          available financial instruments and
          customer support.

          These factors remain important areas
          of competition within the international
          online trading industry.

        </Paragraph>

        <Paragraph>

          In its announcement, XS.com stated
          that it continues to focus on developing
          its trading environment by combining
          financial technology, institutional
          liquidity, trading conditions and
          professional customer support.

          These statements reflect the company&apos;s
          stated approach to developing its
          financial services and trading
          infrastructure.

        </Paragraph>

        <SubHeading>

          Strengthening Regional and International Partnerships

        </SubHeading>

        <Paragraph>

          Forex Traders Summit Dubai 2026 also
          provided XS.com with an opportunity
          to engage with regional financial
          market participants and explore
          potential cooperation with institutions,
          industry professionals and business
          partners.

        </Paragraph>

        <Paragraph>

          International financial exhibitions
          provide a setting in which brokerage
          companies can exchange market insights,
          discuss emerging client requirements
          and identify potential opportunities
          for commercial and technological
          collaboration.

        </Paragraph>

        <Paragraph>

          According to XS.com, participation
          in these events forms part of its
          broader efforts to develop its services,
          expand strategic partnerships and
          explore new international opportunities,
          while responding to the evolving needs
          of traders across global financial markets.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 3
          OFFICIAL STATEMENTS
      ====================================================== */}

      <ArticleSection

        id="official-statements"

        eyebrow="Official Statements"

        title="Statements from XS.com and the Event Organiser"

      >

        <Paragraph>

          The company&apos;s announcement included
          comments from its international commercial
          management, alongside a statement from the
          chairman of Smart Vision, the organiser of
          Forex Traders Summit Dubai 2026.

        </Paragraph>

        <OfficialStatements />

      </ArticleSection>

      {/* =====================================================
          SECTION 4
          DUBAI FOREX SUMMIT
      ====================================================== */}

      <ArticleSection

        id="dubai-forex-summit"

        eyebrow="International Forex Exhibitions"

        title="About Forex Traders Summit Dubai 2026"

      >

        <Paragraph>

          The{" "}

          <Link
            href={LINKS.event}
            className="font-bold text-[#176ac8] hover:underline"
          >

            Forex Traders Expo &amp; Summit Dubai 2026

          </Link>

          {" "}took place at Festival Arena Dubai on
          November 24 and 25, bringing together
          participants from the financial services
          and online trading industries.

          The event was organised by Smart Vision.

        </Paragraph>

        <Paragraph>

          International financial exhibitions such
          as the Dubai summit provide opportunities
          for brokerage companies, technology
          providers, industry professionals and
          traders to exchange information and
          discuss developments across financial
          markets.

        </Paragraph>

        <DubaiEventCard />

        <Paragraph>

          Readers following international trading
          industry developments can explore our{" "}

          <Link
            href={LINKS.events}
            className="font-bold text-[#176ac8] hover:underline"
          >

            global forex exhibitions and conferences directory

          </Link>

          , which provides dedicated listings for
          financial industry events across multiple
          international markets.

        </Paragraph>

      </ArticleSection>

            {/* =====================================================
          SECTION 5
          ABOUT XS AND EDITORIAL ANALYSIS
      ====================================================== */}

      <ArticleSection

        id="about-xs"

        eyebrow="Company Profile and Editorial Analysis"

        title="About XS.com and the Significance of Its International Industry Presence"

      >

        <Paragraph>

          XS.com is an international multi-asset
          brokerage and financial technology
          group providing trading-related
          services across a range of financial
          markets.

          According to the corporate information
          included in its press release, the
          group was established in Australia
          in 2010 and has since developed its
          presence within the international
          financial services, fintech and
          online trading industries.

        </Paragraph>

        <Paragraph>

          The group provides services to traders,
          investors, financial institutions
          and brokerage companies, with access
          to various financial instruments and
          markets depending on the relevant
          legal entity, regulatory framework
          and geographical location of the client.

        </Paragraph>

        <SubHeading>

          Financial Markets and Trading Instruments Available at XS.com

        </SubHeading>

        <ArticleList

          items={[

            "Foreign exchange markets (Forex).",

            "Precious metals, including gold and silver.",

            "International stock market indices.",

            "Equities and equity-related financial instruments.",

            "Energy markets, including oil and natural gas.",

            "Commodity-related trading instruments.",

            "Cryptocurrency-related instruments, where available.",

          ]}

        />

        <Paragraph>

          The availability of financial instruments,
          trading accounts, leverage and other
          trading conditions may vary depending
          on the country of residence and the
          legal entity responsible for providing
          brokerage services.

          Traders should therefore review the
          specific terms applicable to their
          accounts rather than assume that all
          products and services are available
          globally under identical conditions.

        </Paragraph>

        <SubHeading>

          What Does the Triple Recognition Mean for XS.com?

        </SubHeading>

        <Paragraph>

          From Broker Alarab&apos;s editorial
          perspective, receiving awards across
          three distinct geographical categories
          during a single international financial
          event provides an opportunity to
          examine the company&apos;s brand
          positioning and its strategy for
          engaging with different markets.

        </Paragraph>

        <Paragraph>

          The global brand award relates to
          the company&apos;s international
          positioning, while the Middle East
          and North Africa award focuses on
          its regional presence.

          The Asian award adds a further
          geographical dimension to the
          recognition received during the
          Dubai summit.

        </Paragraph>

        <Paragraph>

          The Middle East and North African
          region remains an important area
          of competition among international
          brokerage companies seeking to
          develop services that address local
          client requirements.

          These requirements may include
          multilingual customer support,
          accessible payment methods,
          transparent trading conditions and
          effective communication with regional
          trading communities.

        </Paragraph>

        <Paragraph>

          However, the performance and suitability
          of a financial services provider
          should not be assessed solely on the
          basis of industry awards, marketing
          activities or participation in
          international exhibitions.

        </Paragraph>

        <Paragraph>

          A comprehensive broker evaluation
          should also consider financial
          regulation, the legal entity providing
          services, trading costs, execution
          quality, transparency of account
          conditions, payment procedures and
          customer support.

          Industry recognition can provide
          additional context regarding a
          company&apos;s activities, but it
          does not replace these fundamental
          evaluation criteria.

        </Paragraph>

        <SubHeading>

          About Smart Vision — The Event Organiser

        </SubHeading>

        <Paragraph>

          Smart Vision is a company specialising
          in financial exhibitions, international
          conferences, professional training and
          skills development programmes related
          to domestic and global financial markets.

        </Paragraph>

        <Paragraph>

          Its activities bring together financial
          services providers, brokerage companies,
          technology providers and market
          professionals, providing opportunities
          for industry networking, knowledge
          exchange and discussions surrounding
          developments within the financial sector.

        </Paragraph>

        <Paragraph>

          Readers interested in learning more
          about the exhibition, its venue and
          organiser can visit our dedicated
          listing for{" "}

          <Link
            href={LINKS.event}
            className="font-bold text-[#176ac8] hover:underline"
          >
            Forex Traders Expo &amp; Summit Dubai 2026
          </Link>

          {" "}within the Broker Alarab international
          financial events directory.

        </Paragraph>

        <SubHeading>

          The Role of International Forex Exhibitions

        </SubHeading>

        <Paragraph>

          Financial exhibitions and trading
          conferences offer brokerage companies
          opportunities to present their services,
          discuss technological developments
          and maintain relationships with
          industry participants.

          For traders and financial market
          professionals, these events can also
          provide exposure to different service
          providers, trading technologies and
          developments within the industry.

        </Paragraph>

        <Paragraph>

          Broker Alarab maintains a dedicated{" "}

          <Link
            href={LINKS.events}
            className="font-bold text-[#176ac8] hover:underline"
          >
            international forex exhibitions and conferences directory
          </Link>

          {" "}covering financial industry events
          across multiple countries and regions.

        </Paragraph>

        <SubHeading>

          XS.com Independent Broker Review

        </SubHeading>

        <Paragraph>

          Broker Alarab provides an independent
          evaluation of XS.com covering the
          principal factors that traders may
          consider when assessing a brokerage
          provider.

          The review includes financial regulation,
          legal entities, available trading
          accounts, trading platforms, spreads,
          commissions, deposit and withdrawal
          methods, and customer support.

        </Paragraph>

        <Paragraph>

          Traders seeking to verify the regulatory
          status of a brokerage company can
          also use our{" "}

          <Link
            href={LINKS.licenses}
            className="font-bold text-[#176ac8] hover:underline"
          >
            forex broker licence verification tool
          </Link>

          {" "}or explore our{" "}

          <Link
            href={LINKS.compare}
            className="font-bold text-[#176ac8] hover:underline"
          >
            independent forex broker comparisons
          </Link>

          {" "}to evaluate differences in account
          conditions, financial regulation,
          available services and trading costs.

        </Paragraph>

        <XSBrokerReviewCard broker={broker} />

        <Note

          title="Trading Risk Warning"

          tone="amber"

        >

          Trading leveraged financial products,
          including contracts for difference
          (CFDs), involves a high level of risk
          and may result in the loss of your
          entire invested capital.

          These products may not be suitable
          for all traders or investors.
          Before opening a trading account,
          individuals should ensure that they
          understand the associated risks,
          applicable trading conditions and
          regulatory protections provided by
          the relevant legal entity.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 6
          FREQUENTLY ASKED QUESTIONS
      ====================================================== */}

      <ArticleSection

        id="faq"

        eyebrow="Questions and Answers"

        title="Frequently Asked Questions About XS.com Awards in Dubai"

      >

        <div className="space-y-3">

          <FAQItem
            question="How many awards did XS.com receive at Forex Traders Summit Dubai 2026?"
          >

            According to the company&apos;s press
            release, XS.com received three awards
            during Forex Traders Summit Dubai 2026.

          </FAQItem>

          <FAQItem
            question="Which awards did XS.com receive in Dubai?"
          >

            XS.com received the Most Trusted Global
            Brand award, the Most Popular Broker in
            MENA award and the Preferred Broker in
            Asia award.

          </FAQItem>

          <FAQItem
            question="When was Forex Traders Summit Dubai 2026 held?"
          >

            The summit took place on November 24
            and 25, 2026, at Festival Arena Dubai
            in the United Arab Emirates. The event
            was organised by Smart Vision.

          </FAQItem>

          <FAQItem
            question="Do industry awards affect the XS.com rating on Broker Alarab?"
          >

            No. Broker Alarab applies an independent
            broker evaluation methodology covering
            financial regulation, trading conditions,
            fees and client services. Industry awards
            do not automatically change the
            company&apos;s rating.

          </FAQItem>

          <FAQItem
            question="Where can I find upcoming international forex exhibitions?"
          >

            You can explore upcoming financial
            exhibitions and conferences through our{" "}

            <Link
              href={LINKS.events}
              className="font-bold text-[#176ac8] hover:underline"
            >

              international forex events directory

            </Link>

            {" "}on Broker Alarab.

          </FAQItem>

        </div>

      </ArticleSection>

      {/* =====================================================
          SECTION 7
          OFFICIAL SOURCES
      ====================================================== */}

      <ArticleSection

        id="sources"

        eyebrow="References and Verification"

        title="News Sources"

      >

        <Paragraph>

          This report is based on the corporate
          press release provided by XS.com regarding
          its participation in Forex Traders Summit
          Dubai 2026 and the three awards received
          during the event&apos;s closing ceremony.

        </Paragraph>

        <EditorialSource />

        <div className="mt-7 rounded-[12px] border border-[#e3eaf1] bg-[#f8fafc] p-4 sm:p-5">

          <p className="text-[12px] leading-7 text-[#64748b] sm:text-[13px]">

            <strong className="text-[#102747]">

              Disclaimer:

            </strong>

            {" "}This content has been prepared by the
            Broker Alarab Editorial Team for informational
            and educational purposes only. It does not
            constitute investment advice or a recommendation
            to open a trading account, buy or sell any
            financial instrument.

            Industry awards do not guarantee the safety
            of client funds or the quality of brokerage
            services. The availability of financial products
            and services remains subject to applicable
            regulatory requirements, geographic restrictions
            and the terms of the relevant legal entity.

          </p>

        </div>

      </ArticleSection>

    </ArticleLayout>

  );
}

/* ================= END ARTICLE ================= */