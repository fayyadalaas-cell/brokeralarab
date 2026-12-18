import Link from "next/link";

import type { CSSProperties } from "react";

import {
  Headset,
  ArrowLeft,
  ChevronLeft,
} from "lucide-react";

/* =========================================================
   BROKER ALARAB — FINAL HOME SECTION
========================================================= */

type FeaturedBroker = {
  id: number;
  name: string | null;
  slug: string | null;
  logo: string | null;
};

type Props = {
  brokers: FeaturedBroker[];
};

/* =========================================================
   MANUAL FEATURED BROKER SELECTION
========================================================= */

const FEATURED_BROKER_SLUGS = [
  "equiti",
  "pepperstone",
  "exness",
  "capital-com",
  "xs",
  "pu-prime",
];

/* =========================================================
   INDIVIDUAL LOGO CONTROL
   DESKTOP AND MOBILE
========================================================= */

type LogoSettings = {
  desktop: number;
  mobile: number;
  x: number;
  y: number;
};

const DEFAULT_LOGO_SETTINGS: LogoSettings = {
  desktop: 1.65,
  mobile: 1.25,
  x: 0,
  y: 0,
};

const LOGO_SETTINGS: Record<string, LogoSettings> = {

  /* EQUITI */

  equiti: {
    desktop: 2.10,
    mobile: 1.45,
    x: 0,
    y: 0,
  },

  /* PEPPERSTONE */

  pepperstone: {
    desktop: 1.55,
    mobile: 1.20,
    x: 0,
    y: 0,
  },

  /* EXNESS — NEW LOGO */

  exness: {
    desktop: 1.45,
    mobile: 1.15,
    x: 0,
    y: 0,
  },

  /* CAPITAL.COM */

  "capital-com": {
    desktop: 1.45,
    mobile: 1.15,
    x: 0,
    y: 0,
  },

  /* XS */

  xs: {
    desktop: 1.75,
    mobile: 1.40,
    x: 0,
    y: 0,
  },

  /* FXPRO */

  fxpro: {
    desktop: 2.00,
    mobile: 1.50,
    x: 0,
    y: 0,
  },

};

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function HomeClosingSection({
  brokers,
}: Props) {

  const visibleBrokers = FEATURED_BROKER_SLUGS
    .map((slug) =>
      brokers.find(
        (broker) =>
          broker.slug === slug &&
          broker.logo &&
          broker.name
      )
    )
    .filter(
      (broker): broker is FeaturedBroker =>
        Boolean(broker)
    );

  return (

    <div
      dir="rtl"
      className="mx-auto w-full min-w-0 pb-1 sm:pb-2"
    >

      {/* =================================================
          SELECTED BROKER LOGOS + ADVERTISEMENT
      ================================================== */}

      <section
        id="home-featured-brokers"
        aria-labelledby="home-final-brokers-title"
        className="py-3 sm:py-4"
      >

        {/* ===============================================
            EXTERNAL SECTION HEADER
        ================================================ */}

        <div className="mb-4 flex min-h-[44px] items-center">

          <h2
            id="home-final-brokers-title"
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
              href="/brokers"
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

              شركات تداول مختارة

              <ChevronLeft
                size={18}
                strokeWidth={2.2}
                aria-hidden="true"
                className="
                  shrink-0
                  transition-transform
                  duration-200
                  group-hover/title:-translate-x-1
                "
              />

            </Link>

          </h2>

        </div>

        {/* ===============================================
            MAIN GRID
        ================================================ */}

        <div
          className="
            grid
            grid-cols-1
            gap-3
            xl:grid-cols-[minmax(0,1fr)_310px]
            xl:items-stretch
          "
        >

          {/* =============================================
              FEATURED BROKER LOGOS CONTAINER
          ============================================== */}

          <div
            className="
              flex
              min-w-0
              flex-col
              overflow-hidden
              rounded-[18px]
              border
              border-slate-200
              bg-white
            "
          >

            {/* ===========================================
                LOGOS GRID

                MOBILE  : 3 COLUMNS / 2 ROWS
                DESKTOP : 3 COLUMNS / 2 ROWS
            ============================================ */}

            <div
              className="
                grid
                flex-1
                grid-cols-3
                items-stretch
              "
            >

              {visibleBrokers.map((broker) => {

                const settings =
                  LOGO_SETTINGS[
                    (broker.slug || "").toLowerCase()
                  ] ?? DEFAULT_LOGO_SETTINGS;

                return (

                  <Link
                    key={broker.id}
                    href={`/brokers/${broker.slug}`}
                    aria-label={`عرض تقييم ${broker.name}`}
                    title={`تقييم شركة ${broker.name}`}
                    className="
                      group
                      relative
                      flex
                      min-h-[90px]
                      min-w-0
                      flex-col
                      items-center
                      justify-center
                      overflow-hidden
                      border-b
                      border-l
                      border-slate-200/80
                      px-1.5
                      py-2
                      transition
                      duration-300
                      hover:bg-[#f0f6ff]
                      [&:nth-child(3n)]:border-l-0
                      sm:min-h-[135px]
                      sm:px-3
                      sm:py-3
                    "
                  >

                    {/* ===================================
                        SUBTLE HOVER ACCENT
                    ==================================== */}

                    <span
                      aria-hidden="true"
                      className="
                        absolute
                        inset-x-0
                        top-0
                        h-[3px]
                        origin-center
                        scale-x-0
                        bg-[#194b92]
                        opacity-0
                        transition
                        duration-300
                        group-hover:scale-x-100
                        group-hover:opacity-100
                      "
                    />

                    {/* ===================================
                        FIXED LOGO AREA
                    ==================================== */}

                    <div
                      className="
                        flex
                        h-[53px]
                        w-full
                        max-w-[110px]
                        shrink-0
                        items-center
                        justify-center
                        overflow-hidden
                        sm:h-[85px]
                        sm:max-w-[240px]
                      "
                    >

                      {/* INDIVIDUAL LOGO POSITION */}

                      <div
                        className="
                          flex
                          h-full
                          w-full
                          min-w-0
                          items-center
                          justify-center
                        "
                        style={{
                          transform: `translate(
                            ${settings.x}px,
                            ${settings.y}px
                          )`,
                        }}
                      >

                        {/* BROKER LOGO */}

                        <img
                          src={broker.logo!}
                          alt={`شعار ${broker.name}`}
                          loading="lazy"
                          decoding="async"
                          className="
                            block
                            h-[46px]
                            w-[95px]
                            max-w-full
                            origin-center
                            scale-[var(--mobile-logo-scale)]
                            object-contain
                            object-center
                            mix-blend-multiply
                            transition-opacity
                            duration-300
                            group-hover:opacity-90
                            sm:h-[85px]
                            sm:w-[170px]
                            sm:scale-[var(--desktop-logo-scale)]
                          "
                          style={
                            {
                              "--mobile-logo-scale":
                                settings.mobile,

                              "--desktop-logo-scale":
                                settings.desktop,

                            } as CSSProperties
                          }
                        />

                      </div>

                    </div>

                    {/* ===================================
                        FIXED REVIEW LINK POSITION
                    ==================================== */}

                    <span
                      className="
                        mt-0.5
                        inline-flex
                        shrink-0
                        items-center
                        justify-center
                        gap-1
                        text-[10px]
                        font-semibold
                        text-slate-500
                        transition
                        duration-200
                        group-hover:text-[#194b92]
                        sm:mt-1
                        sm:gap-1.5
                        sm:text-[11px]
                      "
                    >

                      عرض التقييم

                      <ChevronLeft
                        size={13}
                        strokeWidth={2}
                        aria-hidden="true"
                        className="
                          h-[11px]
                          w-[11px]
                          transition-transform
                          duration-200
                          group-hover:-translate-x-1
                          sm:h-[13px]
                          sm:w-[13px]
                        "
                      />

                    </span>

                  </Link>

                );

              })}

            </div>

            {/* ===========================================
                DARK FOOTER — ALL BROKERS
            ============================================ */}

            <Link
              href="/brokers"
              className="
                group
                flex
                min-h-[46px]
                shrink-0
                items-center
                justify-center
                gap-3
                bg-[linear-gradient(110deg,#10233f_0%,#102e55_60%,#194b92_100%)]
                px-4
                py-3
                text-[12px]
                font-bold
                text-white
                transition
                duration-200
                hover:brightness-110
                sm:text-[13px]
              "
            >

              استكشف جميع شركات التداول

              <ArrowLeft
                size={17}
                strokeWidth={2}
                aria-hidden="true"
                className="
                  transition-transform
                  duration-200
                  group-hover:-translate-x-1
                "
              />

            </Link>

          </div>

          {/* =============================================
              CAPITAL.COM ADVERTISING PLACEMENT
          ============================================== */}

          <aside
            aria-label="إعلان Capital.com"
            className="hidden min-w-0 xl:flex"
          >

            <div
              className="
                relative
                flex
                w-full
                flex-col
                items-center
                justify-center
                overflow-hidden
                rounded-[18px]
                border
                border-slate-200
                bg-white
                px-2
                pb-3
                pt-6
              "
            >

              {/* ADVERTISEMENT LABEL */}

              <span
                className="
                  absolute
                  left-1/2
                  top-1.5
                  z-10
                  -translate-x-1/2
                  text-[10px]
                  font-medium
                  text-slate-400
                "
              >

                إعلان

              </span>

              {/* CAPITAL.COM BANNER */}

              <a
                href="https://go.capital.com/visit/?bta=107752&nci=7031"
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                aria-label="إعلان Capital.com"
                className="
                  block
                  w-full
                  max-w-[300px]
                  overflow-hidden
                  rounded-[12px]
                "
              >

                <img
                  src="/banners/capitalbannerar.png"
                  alt="إعلان Capital.com"
                  width={300}
                  height={250}
                  loading="lazy"
                  className="
                    mx-auto
                    !block
                    !h-auto
                    !w-full
                    !max-h-none
                    !max-w-full
                    !object-contain
                    !object-center
                    !transform-none
                    !scale-100
                  "
                />

              </a>

            </div>

          </aside>

        </div>

      </section>

      {/* =================================================
          FREE BROKER COMPARISON ASSISTANCE
      ================================================== */}

      <section
        aria-labelledby="home-assistance-title"
        className="py-3 sm:py-4"
      >

        <div
          className="
            flex
            flex-col
            items-start
            gap-4
            rounded-[18px]
            border
            border-[#d7e3f2]
            bg-[#edf3fc]
            p-5
            sm:p-6
            lg:flex-row
            lg:items-center
            lg:justify-between
            lg:gap-6
          "
        >

          {/* CONTACT ICON AND CONTENT */}

          <div
            className="
              flex
              min-w-0
              flex-1
              items-start
              gap-4
              sm:items-center
            "
          >

            <span
              className="
                flex
                h-14
                w-14
                shrink-0
                items-center
                justify-center
                rounded-[15px]
                bg-white
                text-[#194b92]
                sm:h-16
                sm:w-16
              "
            >

              <Headset
                size={30}
                strokeWidth={1.7}
                aria-hidden="true"
              />

            </span>

            <div className="min-w-0 flex-1">

              <h2
                id="home-assistance-title"
                className="
                  text-[18px]
                  font-black
                  leading-8
                  text-[#10233f]
                  sm:text-[22px]
                "
              >

                تحتاج مساعدة في اختيار وسيط التداول؟

              </h2>

              <p
                className="
                  mt-1
                  text-[12px]
                  font-medium
                  leading-6
                  text-slate-600
                  sm:text-[14px]
                "
              >

                أخبرنا ببلدك ومستوى خبرتك وما تبحث عنه،
                وسنساعدك في مقارنة الوسطاء وفهم الخيارات المتاحة.

              </p>

              <p
                className="
                  mt-1
                  text-[10px]
                  font-medium
                  leading-5
                  text-slate-500
                  sm:text-[11px]
                "
              >

                خدمة معلوماتية مجانية، وليست استشارة استثمارية.

              </p>

            </div>

          </div>

          {/* CONTACT BUTTON */}

          <Link
            href="/contact"
            className="
              group
              flex
              min-h-[46px]
              w-full
              shrink-0
              items-center
              justify-center
              gap-3
              rounded-[12px]
              bg-[#194b92]
              px-6
              text-[13px]
              font-black
              text-white
              transition
              duration-200
              hover:bg-brand-600
              sm:w-auto
              sm:min-w-[180px]
            "
          >

            تواصل معنا

            <ArrowLeft
              size={17}
              strokeWidth={2}
              aria-hidden="true"
              className="
                transition-transform
                group-hover:-translate-x-1
              "
            />

          </Link>

        </div>

      </section>

    </div>

  );

}