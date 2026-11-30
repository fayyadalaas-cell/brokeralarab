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
    "XS.com Wins Three Awards at Forex Traders Summit Dubai 2026",

  seoTitle:
    "XS.com Wins Three Awards at Forex Traders Summit Dubai 2026",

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
      "Hammad described the three awards as recognition of the company's global and regional brand presence. He highlighted the contribution of employees, clients and business partners, while reaffirming the company's intention to continue investing in its services.",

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
      "The chairman of Smart Vision highlighted the significance of receiving recognition across global, regional and Asian award categories at a single event. He also congratulated the XS.com team on its three awards.",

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

              Statement Summary

            </div>

            <p className="!m-0 text-[13px] leading-8 text-slate-600 sm:text-[14px]">

              {statement.summary}

            </p>

          </div>

        </div>

      ))}

      <p className="text-center text-[11px] leading-6 text-slate-500">

        Paraphrased summaries of statements included
        in the press release issued by XS.com.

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

            International multi-asset broker{" "}

            <Link
              href={LINKS.broker}
              className="font-bold text-[#176ac8] hover:underline"
            >

              XS.com

            </Link>

            {" "}has announced that it received three
            awards at Forex Traders Summit Dubai 2026,
            held on November 24 and 25 at Festival
            Arena Dubai in the United Arab Emirates.

          </Paragraph>

          <Paragraph>

            Organised by Smart Vision, the event
            concluded with an awards ceremony
            recognising companies across multiple
            categories within the financial services
            and online trading industry.

            According to the company&apos;s announcement
            provided on November 30, 2026, XS.com
            received recognition across global, Middle
            Eastern, North African and Asian award
            categories.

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

          XS.com received three awards during the
          closing ceremony of Forex Traders Summit
          Dubai 2026.

          The awards covered the company&apos;s global
          brand recognition and its presence across
          regional and Asian financial markets.

        </Paragraph>

        <XSAwardsShowcase />

        <Paragraph>

          The awards were announced as part of the
          company&apos;s post-event press release,
          which also highlighted its meetings with
          industry professionals and business partners
          during the two-day exhibition.

        </Paragraph>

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

          During the summit, representatives of
          XS.com met with financial services
          professionals, industry participants and
          business partners to discuss developments
          across the international trading industry.

        </Paragraph>

        <Paragraph>

          According to the company&apos;s statement,
          the exhibition also provided an opportunity
          to present its multi-asset trading services,
          technology infrastructure and institutional
          capabilities, while exploring potential
          business partnerships across international
          markets.

        </Paragraph>

        <SubHeading>

          Key Areas of Participation

        </SubHeading>

        <ArticleList

          items={[

            "Engagement with international financial services professionals.",

            "Presentation of multi-asset trading solutions.",

            "Discussions surrounding technological developments in online brokerage.",

            "Exploration of regional and international business partnerships.",

            "Participation in the event's closing awards ceremony.",

          ]}

        />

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
          ABOUT XS AND BROKER REVIEW
      ====================================================== */}

      <ArticleSection

        id="about-xs"

        eyebrow="About the Broker"

        title="About XS.com and Independent Broker Review"

      >

        <Paragraph>

          XS.com is an international multi-asset
          brokerage group offering access to a
          range of financial markets, including
          currencies, precious metals, indices,
          equities, energy and other instruments.

          Product availability depends on the
          legal entity providing the service and
          the client&apos;s country of residence.

        </Paragraph>

        <Paragraph>

          Broker Alarab provides an independent
          review of XS.com covering its financial
          licences, trading account types,
          platforms, trading conditions, fees
          and available payment methods.

        </Paragraph>

        <Note
          title="Industry Awards and Independent Broker Ratings"
          tone="blue"
        >

          The awards mentioned in this article
          were presented by the event organiser.

          Industry awards should not be interpreted
          as proof of regulatory authorisation,
          financial security or suitability for
          individual traders.

          Receiving an award does not automatically
          change a broker&apos;s independent rating
          on Broker Alarab.

        </Note>

        <Paragraph>

          International traders should verify the
          regulatory status of the specific legal
          entity offering services in their country
          before opening an account.

          Our{" "}

          <Link
            href={LINKS.licenses}
            className="font-bold text-[#176ac8] hover:underline"
          >

            forex broker licence verification tool

          </Link>

          {" "}and{" "}

          <Link
            href={LINKS.compare}
            className="font-bold text-[#176ac8] hover:underline"
          >

            independent forex broker comparisons

          </Link>

          {" "}provide additional resources for evaluating
          available brokerage services.

        </Paragraph>

        <XSBrokerReviewCard broker={broker} />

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