"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/* =========================================================
   BROKER ALARAB — HOME BROKER COMPARISONS EN
========================================================= */

type ComparisonBroker = {
  id: number;
  name: string;
  slug: string;
  logo: string | null;
  rating: number | null;
};

type ComparisonItem = {
  slug: string;
  broker1: ComparisonBroker;
  broker2: ComparisonBroker;
};

type Props = {
  comparisons: ComparisonItem[];
};

/* =========================================================
   LOGO SETTINGS
========================================================= */

type LogoSetting = {
  scale: number;
  x: number;
  y: number;
};

const DEFAULT_LOGO: LogoSetting = {
  scale: 1.45,
  x: 0,
  y: 0,
};

const LOGO_SETTINGS: Record<string, LogoSetting> = {

  /* NEW LOGOS */

  exness: {
    scale: 1.35,
    x: 0,
    y: 0,
  },

  xm: {
    scale: 1.45,
    x: 0,
    y: 0,
  },

  /* BROKERS */

  xs: {
    scale: 1.65,
    x: 0,
    y: 0,
  },

  "ic-markets": {
    scale: 1.40,
    x: 0,
    y: 0,
  },

  icmarkets: {
    scale: 1.40,
    x: 0,
    y: 0,
  },

  "capital-com": {
    scale: 1.55,
    x: 0,
    y: 0,
  },

  "markets-com": {
    scale: 1.55,
    x: 0,
    y: 0,
  },

  "ultima-markets": {
    scale: 1.10,
    x: 0,
    y: 0,
  },

  "moneta-markets": {
    scale: 1.55,
    x: 0,
    y: 0,
  },

  justmarkets: {
    scale: 1.25,
    x: 0,
    y: 0,
  },

  plus500: {
    scale: 1.85,
    x: 0,
    y: 0,
  },

  multibank: {
    scale: 1.70,
    x: 0,
    y: 0,
  },

  avatrade: {
    scale: 1.65,
    x: 0,
    y: 0,
  },

  hfm: {
    scale: 1.75,
    x: 0,
    y: 0,
  },

  fxpro: {
    scale: 1.65,
    x: 0,
    y: 0,
  },

  admirals: {
    scale: 1.35,
    x: 0,
    y: 0,
  },

  pepperstone: {
    scale: 1.30,
    x: 0,
    y: 0,
  },

  thinkmarkets: {
    scale: 1.35,
    x: 0,
    y: 0,
  },

  vantage: {
    scale: 1.55,
    x: 0,
    y: 0,
  },

  activtrades: {
    scale: 1.55,
    x: 0,
    y: 0,
  },

  alpari: {
    scale: 1.55,
    x: 0,
    y: 0,
  },

  fbs: {
    scale: 1.20,
    x: 0,
    y: 0,
  },

  equiti: {
    scale: 1.55,
    x: 0,
    y: 0,
  },

  oneroyal: {
    scale: 1.55,
    x: 0,
    y: 0,
  },

  "one-royal": {
    scale: 1.55,
    x: 0,
    y: 0,
  },

  tickmill: {
    scale: 1.55,
    x: 0,
    y: 0,
  },

  "fp-markets": {
    scale: 1.50,
    x: 0,
    y: 0,
  },

  etoro: {
    scale: 1.50,
    x: 0,
    y: 0,
  },

  infinox: {
    scale: 1.50,
    x: 0,
    y: 0,
  },

  "pu-prime": {
    scale: 1.50,
    x: 0,
    y: 0,
  },

  eightcap: {
    scale: 1.50,
    x: 0,
    y: 0,
  },

};

/* =========================================================
   SELECT UNIQUE BROKER COMPARISONS
========================================================= */

function selectComparisons(
  comparisons: ComparisonItem[],
  count: number = 6,
  random: boolean = false
): ComparisonItem[] {

  const items = [...comparisons];

  /* RANDOM SHUFFLE */

  if (random) {

    for (let i = items.length - 1; i > 0; i--) {

      const j = Math.floor(Math.random() * (i + 1));

      [items[i], items[j]] = [
        items[j],
        items[i],
      ];

    }

  }

  /* PREVENT DUPLICATE BROKERS */

  const selected: ComparisonItem[] = [];

  const usedBrokerIds = new Set<number>();

  for (const comparison of items) {

    const broker1Id = comparison.broker1.id;
    const broker2Id = comparison.broker2.id;

    if (
      broker1Id === broker2Id ||
      usedBrokerIds.has(broker1Id) ||
      usedBrokerIds.has(broker2Id)
    ) {
      continue;
    }

    selected.push(comparison);

    usedBrokerIds.add(broker1Id);
    usedBrokerIds.add(broker2Id);

    if (selected.length >= count) {
      break;
    }

  }

  return selected;

}

/* =========================================================
   BROKER IDENTITY
========================================================= */

function BrokerIdentity({
  broker,
}: {
  broker: ComparisonBroker;
}) {

  const settings =
    LOGO_SETTINGS[broker.slug.toLowerCase()] ??
    DEFAULT_LOGO;

  const [failedLogo, setFailedLogo] =
    useState<string | null>(null);

  return (

    <div
      className="
        flex
        w-full
        min-w-0
        flex-col
        items-center
        justify-center
        text-center
      "
    >

      {/* ===================================================
          BROKER LOGO — FIXED CENTER POSITION
      =================================================== */}

      <Link
        href={`/en/brokers/${broker.slug}`}
        aria-label={`${broker.name} Review`}
        title={`${broker.name} Review`}
        className="
          group/logo
          flex
          h-[72px]
          w-full
          min-w-0
          items-center
          justify-center
          overflow-hidden
          sm:h-[78px]
          lg:h-[82px]
          xl:h-[86px]
        "
      >

        {broker.logo && failedLogo !== broker.logo ? (

          <div
            className="
              flex
              h-full
              w-full
              min-w-0
              max-w-[125px]
              items-center
              justify-center
              sm:max-w-[140px]
              lg:max-w-[155px]
              xl:max-w-[180px]
            "
          >

            <img
              src={broker.logo}
              alt={`${broker.name} logo`}
              loading="lazy"
              decoding="async"
              onError={() => {
                setFailedLogo(broker.logo);
              }}
              className="
                block
                h-[54px]
                w-full
                max-w-full
                object-contain
                object-center
                transition-opacity
                duration-200
                group-hover/logo:opacity-80
                sm:h-[60px]
                lg:h-[66px]
                xl:h-[72px]
              "
              style={{
                transform: `
                  translate(
                    ${settings.x}px,
                    ${settings.y}px
                  )
                  scale(${settings.scale})
                `,
                transformOrigin: "center center",
              }}
            />

          </div>

        ) : (

          <span
            className="
              break-words
              text-[13px]
              font-black
              leading-5
              text-[#10233f]
              sm:text-[15px]
              xl:text-[17px]
            "
          >

            <bdi>{broker.name}</bdi>

          </span>

        )}

      </Link>

      {/* ===================================================
          BROKER RATING
      =================================================== */}

      <div
        dir="ltr"
        aria-label={
          broker.rating != null
            ? `${broker.name} rating: ${broker.rating.toFixed(2)} out of 5`
            : `${broker.name} rating unavailable`
        }
        className="
          mt-0.5
          flex
          h-[25px]
          shrink-0
          items-center
          justify-center
          gap-1
          sm:gap-1.5
        "
      >

        {/* STAR */}

        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="
            h-[16px]
            w-[16px]
            shrink-0
            text-amber-500
            sm:h-[18px]
            sm:w-[18px]
          "
        >

          <path
            d="
              M12 2
              L15.09 8.26
              L22 9.27
              L17 14.14
              L18.18 21.02
              L12 17.77
              L5.82 21.02
              L7 14.14
              L2 9.27
              L8.91 8.26
              Z
            "
          />

        </svg>

        {/* RATING VALUE */}

        <span
          className="
            text-[14px]
            font-black
            leading-none
            tabular-nums
            text-[#10233f]
            sm:text-[15px]
            xl:text-[16px]
          "
        >

          {broker.rating?.toFixed(2) ?? "—"}

        </span>

        {/* OUT OF FIVE */}

        <span
          className="
            text-[11px]
            font-medium
            leading-none
            text-slate-400
            sm:text-[12px]
          "
        >

          / 5

        </span>

      </div>

    </div>

  );

}

/* =========================================================
   VS DIVIDER
========================================================= */

function ComparisonDivider() {

  return (

    <div
      aria-hidden="true"
      className="
        flex
        min-w-0
        flex-col
        items-center
        justify-center
      "
    >

      {/* ALIGN VS WITH THE LOGO AREA */}

      <div
        className="
          flex
          h-[72px]
          flex-col
          items-center
          justify-center
          sm:h-[78px]
          lg:h-[82px]
          xl:h-[86px]
        "
      >

        {/* TOP LINE */}

        <div
          className="
            w-px
            flex-1
            bg-gradient-to-b
            from-transparent
            to-[#cbdcf5]
          "
        />

        {/* VS BADGE */}

        <div
          className="
            my-1
            flex
            h-[31px]
            w-[31px]
            shrink-0
            items-center
            justify-center
            rounded-full
            border
            border-[#d4e3fa]
            bg-[#edf4ff]
            text-[11px]
            font-black
            leading-none
            text-[#1d56ad]
            transition-colors
            duration-300
            group-hover:border-[#b9d3fa]
            group-hover:bg-[#e2eeff]
            sm:h-[34px]
            sm:w-[34px]
            sm:text-[12px]
            xl:h-[38px]
            xl:w-[38px]
            xl:text-[13px]
          "
        >

          VS

        </div>

        {/* BOTTOM LINE */}

        <div
          className="
            w-px
            flex-1
            bg-gradient-to-b
            from-[#cbdcf5]
            to-transparent
          "
        />

      </div>

      {/* RATING ALIGNMENT SPACER */}

      <div className="mt-0.5 h-[25px] shrink-0" />

    </div>

  );

}

/* =========================================================
   MAIN HOME COMPARISONS SECTION — ENGLISH
========================================================= */

export default function HomeComparisonsEn({
  comparisons,
}: Props) {

  const [visibleComparisons, setVisibleComparisons] =
    useState<ComparisonItem[]>(() =>
      selectComparisons(comparisons, 6, false)
    );

  const [expanded, setExpanded] = useState(false);

  /* RANDOMIZE AFTER HYDRATION */

  useEffect(() => {

    setVisibleComparisons(
      selectComparisons(comparisons, 6, true)
    );

  }, [comparisons]);

  if (visibleComparisons.length === 0) {
    return null;
  }

  return (

    <section
      id="home-comparisons"
      dir="ltr"
      lang="en"
      aria-labelledby="home-comparisons-title"
      className="
        mx-auto
        flex
        w-full
        flex-col
        pb-3
        pt-3
        sm:pb-4
        sm:pt-4
        xl:flex-1
      "
    >

      {/* ===================================================
          SECTION HEADER
      =================================================== */}

      <div
        className="
          mb-4
          flex
          min-h-[44px]
          shrink-0
          items-center
        "
      >

        <h2
          id="home-comparisons-title"
          className="
            min-w-0
            text-[18px]
            font-black
            leading-8
            tracking-tight
            text-[#10233f]
            sm:text-[24px]
          "
        >

          <Link
            href="/en/compare"
            className="
              group/title
              inline-flex
              items-center
              gap-2
              transition
              duration-200
              hover:text-brand-600
            "
          >

            Broker Comparisons

            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="
                shrink-0
                transition-transform
                duration-200
                group-hover/title:translate-x-1
              "
            >

              <path d="m9 18 6-6-6-6" />

            </svg>

          </Link>

        </h2>

      </div>

      {/* ===================================================
          RESPONSIVE GRID

          MOBILE  : 3 COMPARISONS
          TABLET  : 4 COMPARISONS
          DESKTOP : 6 COMPARISONS
      =================================================== */}

      <div
        id="home-comparison-list"
        className="
          grid
          auto-rows-fr
          grid-cols-1
          gap-3
          md:grid-cols-2
          xl:flex-1
        "
      >

        {visibleComparisons.map(
          (comparison, index) => (

            <article
              key={comparison.slug}
              className={`
                group
                relative
                h-full
                min-w-0
                flex-col
                overflow-hidden
                rounded-[16px]
                border
                border-[#dce5f2]
                bg-white
                transition
                duration-300
                hover:border-[#aac9f7]
                hover:shadow-[0_6px_20px_rgba(29,78,150,0.08)]

                ${
                  index < 3
                    ? "flex"
                    : index === 3
                    ? expanded
                      ? "flex"
                      : "hidden md:flex"
                    : expanded
                    ? "flex md:hidden xl:flex"
                    : "hidden xl:flex"
                }
              `}
            >

              {/* ===========================================
                  SUBTLE TOP ACCENT
              =========================================== */}

              <div
                aria-hidden="true"
                className="
                  absolute
                  inset-x-0
                  top-0
                  h-[2px]
                  bg-gradient-to-r
                  from-transparent
                  via-[#6397eb]
                  to-transparent
                  opacity-40
                  transition-opacity
                  duration-300
                  group-hover:opacity-100
                "
              />

              {/* ===========================================
                  BROKER COMPARISON CONTENT
              =========================================== */}

              <div
                className="
                  flex
                  min-w-0
                  flex-1
                  items-center
                  justify-center
                  px-2
                  py-2
                  sm:px-3
                  lg:px-4
                  xl:px-5
                "
              >

                <div
                  className="
                    grid
                    w-full
                    min-w-0
                    grid-cols-[minmax(0,1fr)_32px_minmax(0,1fr)]
                    items-center
                    gap-1
                    sm:grid-cols-[minmax(0,1fr)_38px_minmax(0,1fr)]
                    sm:gap-2
                    xl:grid-cols-[minmax(0,1fr)_44px_minmax(0,1fr)]
                    xl:gap-3
                  "
                >

                  {/* FIRST BROKER */}

                  <BrokerIdentity
                    key={comparison.broker1.id}
                    broker={comparison.broker1}
                  />

                  {/* CENTER DIVIDER */}

                  <ComparisonDivider />

                  {/* SECOND BROKER */}

                  <BrokerIdentity
                    key={comparison.broker2.id}
                    broker={comparison.broker2}
                  />

                </div>

              </div>

              {/* ===========================================
                  COMPARISON FOOTER
              =========================================== */}

              <Link
                href={`/en/compare/${comparison.slug}`}
                aria-label={`Compare ${comparison.broker1.name} vs ${comparison.broker2.name}`}
                className="
                  group/read
                  mt-auto
                  flex
                  min-h-[42px]
                  min-w-0
                  shrink-0
                  items-center
                  justify-between
                  gap-2
                  border-t
                  border-[#dee9fa]
                  bg-[#f2f6fd]
                  px-3
                  py-2
                  text-[12px]
                  font-bold
                  leading-5
                  text-[#194b92]
                  transition-colors
                  duration-200
                  group-hover:bg-[#eaf2ff]
                  hover:text-brand-600
                  sm:px-4
                  sm:text-[14px]
                  xl:px-5
                  xl:text-[15px]
                "
              >

                {/* COMPARISON TITLE */}

                <span className="min-w-0 break-words">

                  <bdi>
                    {comparison.broker1.name}
                  </bdi>

                  {" "}vs{" "}

                  <bdi>
                    {comparison.broker2.name}
                  </bdi>

                  {" "}Comparison

                </span>

                {/* RIGHT ARROW */}

                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="
                    shrink-0
                    transition-transform
                    duration-200
                    group-hover/read:translate-x-1
                  "
                >

                  <path d="M5 12h14" />

                  <path d="m12 5 7 7-7 7" />

                </svg>

              </Link>

            </article>

          )
        )}

      </div>

      {/* ===================================================
          MOBILE SHOW MORE BUTTON
      =================================================== */}

      {visibleComparisons.length > 3 && (

        <button
          type="button"
          aria-expanded={expanded}
          aria-controls="home-comparison-list"
          onClick={() => {
            setExpanded((previous) => !previous);
          }}
          className="
            mt-3
            flex
            min-h-[46px]
            w-full
            items-center
            justify-center
            gap-2
            rounded-xl
            border
            border-[#d7e4f7]
            bg-white
            px-4
            py-3
            text-[14px]
            font-bold
            text-[#194b92]
            transition-colors
            duration-200
            hover:bg-blue-50
            md:hidden
          "
        >

          {expanded
            ? "Show Less"
            : "Show More Comparisons"}

          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={`
              transition-transform
              duration-200
              ${expanded ? "rotate-180" : ""}
            `}
          >

            <path d="m6 9 6 6 6-6" />

          </svg>

        </button>

      )}

    </section>

  );

}