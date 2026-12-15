import type { Metadata } from "next";

import {
  geoEquirectangular,
  geoPath,
} from "d3-geo";

import { feature } from "topojson-client";

import type {
  Topology,
  GeometryCollection,
} from "topojson-specification";

import worldAtlas from "world-atlas/countries-50m.json";

import ContactForm from "../components/ContactForm";

/* =========================================================
   SEO
========================================================= */

const SITE_URL = "https://brokeralarab.com";

const PAGE_TITLE = "أعلن معنا";

const PAGE_DESCRIPTION =
  "اكتشف فرص الإعلان على بروكر العرب، من الإعلانات الرقمية والاستهداف الجغرافي إلى المحتوى الإعلاني المتخصص باللغتين العربية والإنجليزية.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,

  alternates: {
    canonical: `${SITE_URL}/advertise`,
  },

  openGraph: {
    title: "أعلن معنا | بروكر العرب",
    description: PAGE_DESCRIPTION,
    url: `${SITE_URL}/advertise`,
    siteName: "Broker Alarab",
    locale: "ar_AR",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "أعلن معنا | بروكر العرب",
    description: PAGE_DESCRIPTION,
  },

  robots: {
    index: true,
    follow: true,
  },
};

/* =========================================================
   GEOGRAPHIC MARKETS
========================================================= */

type MarketRegion = "arab" | "international";

type Market = {
  id: string;
  name: string;
  flag: string;
  region: MarketRegion;
  coordinates: [number, number];
  label?: boolean;
};

const MARKETS: Market[] = [
  {
    id: "682",
    name: "السعودية",
    flag: "🇸🇦",
    region: "arab",
    coordinates: [45, 24],
    label: true,
  },
  {
    id: "414",
    name: "الكويت",
    flag: "🇰🇼",
    region: "arab",
    coordinates: [47.5, 29.3],
  },
  {
    id: "784",
    name: "الإمارات",
    flag: "🇦🇪",
    region: "arab",
    coordinates: [54.4, 24],
  },
  {
    id: "634",
    name: "قطر",
    flag: "🇶🇦",
    region: "arab",
    coordinates: [51.2, 25.3],
  },
  {
    id: "512",
    name: "عُمان",
    flag: "🇴🇲",
    region: "arab",
    coordinates: [57, 21],
  },
  {
    id: "048",
    name: "البحرين",
    flag: "🇧🇭",
    region: "arab",
    coordinates: [50.55, 26.05],
  },
  {
    id: "818",
    name: "مصر",
    flag: "🇪🇬",
    region: "arab",
    coordinates: [30, 26],
    label: true,
  },
  {
    id: "400",
    name: "الأردن",
    flag: "🇯🇴",
    region: "arab",
    coordinates: [36, 31],
  },
  {
    id: "368",
    name: "العراق",
    flag: "🇮🇶",
    region: "arab",
    coordinates: [43, 33],
  },
  {
    id: "422",
    name: "لبنان",
    flag: "🇱🇧",
    region: "arab",
    coordinates: [35.8, 33.9],
  },
  {
    id: "012",
    name: "الجزائر",
    flag: "🇩🇿",
    region: "arab",
    coordinates: [2.6, 28],
    label: true,
  },
  {
    id: "434",
    name: "ليبيا",
    flag: "🇱🇾",
    region: "arab",
    coordinates: [18, 27],
  },
  {
    id: "275",
    name: "فلسطين",
    flag: "🇵🇸",
    region: "arab",
    coordinates: [35.2, 31.9],
  },
  {
    id: "760",
    name: "سوريا",
    flag: "🇸🇾",
    region: "arab",
    coordinates: [38, 35],
  },
  {
    id: "887",
    name: "اليمن",
    flag: "🇾🇪",
    region: "arab",
    coordinates: [48, 15.5],
  },

  /* International markets */

  {
    id: "826",
    name: "المملكة المتحدة",
    flag: "🇬🇧",
    region: "international",
    coordinates: [-3, 55],
    label: true,
  },
  {
    id: "036",
    name: "أستراليا",
    flag: "🇦🇺",
    region: "international",
    coordinates: [134, -25],
    label: true,
  },
  {
    id: "360",
    name: "إندونيسيا",
    flag: "🇮🇩",
    region: "international",
    coordinates: [117, -3],
    label: true,
  },
  {
    id: "458",
    name: "ماليزيا",
    flag: "🇲🇾",
    region: "international",
    coordinates: [102, 4],
  },
  {
    id: "764",
    name: "تايلاند",
    flag: "🇹🇭",
    region: "international",
    coordinates: [101, 15],
    label: true,
  },
  {
    id: "704",
    name: "فيتنام",
    flag: "🇻🇳",
    region: "international",
    coordinates: [108, 16],
  },
  {
    id: "608",
    name: "الفلبين",
    flag: "🇵🇭",
    region: "international",
    coordinates: [122, 12],
  },
  {
    id: "702",
    name: "سنغافورة",
    flag: "🇸🇬",
    region: "international",
    coordinates: [103.8, 1.35],
  },
  {
    id: "710",
    name: "جنوب أفريقيا",
    flag: "🇿🇦",
    region: "international",
    coordinates: [25, -29],
    label: true,
  },
  {
    id: "404",
    name: "كينيا",
    flag: "🇰🇪",
    region: "international",
    coordinates: [38, 0.5],
  },
  {
    id: "566",
    name: "نيجيريا",
    flag: "🇳🇬",
    region: "international",
    coordinates: [8, 9],
    label: true,
  },
  {
    id: "288",
    name: "غانا",
    flag: "🇬🇭",
    region: "international",
    coordinates: [-1, 8],
  },
];

const ARAB_MARKETS = MARKETS.filter(
  (market) => market.region === "arab"
);

const INTERNATIONAL_MARKETS = MARKETS.filter(
  (market) => market.region === "international"
);

const MARKET_LOOKUP = new Map(
  MARKETS.map((market) => [
    Number(market.id),
    market,
  ])
);

/* =========================================================
   WORLD MAP GEOMETRY
========================================================= */

const topology = worldAtlas as unknown as Topology<{
  countries: GeometryCollection;
}>;

const countries = feature(
  topology,
  topology.objects.countries
);

/* =========================================================
   ICONS
========================================================= */

function Arrow({
  className = "h-5 w-5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="2"
      />

      <path d="m3 6 9 7 9-7" />
    </svg>
  );
}





/* =========================================================
   ADVERTISING OPPORTUNITIES
========================================================= */

const AD_SOLUTIONS = [
  {
    number: "01",
    type: "display",
    title: "الإعلانات الرقمية",
    description:
      "عزز حضور علامتك التجارية من خلال المساحات الإعلانية المميزة عبر صفحات وأقسام مختارة من المنصة.",
    tags: [
      "البنرات الإعلانية",
      "الظهور المميز",
      "الرعاية الإعلانية",
    ],
  },
  {
  number: "02",
  type: "markets",
  title: "الإعلانات الموجهة",
  description:
    "خصص حملتك الإعلانية وفق الأسواق الجغرافية وفئات التداول الأكثر ارتباطاً بمنتجاتك وخدماتك.",
  tags: [
    "استهداف جغرافي",
    "استهداف متخصص",
    "صفحات الدول",
  ],
},
  {
    number: "03",
    type: "content",
    title: "المحتوى الإعلاني",
    description:
      "قدّم علامتك التجارية من خلال المقالات المدعومة والمحتوى المالي المتخصص باللغة العربية أو الإنجليزية.",
    tags: [
      "المقالات المدعومة",
      "المحتوى المتخصص",
      "النشر باللغتين",
    ],
  },
] as const;

type SolutionType =
  (typeof AD_SOLUTIONS)[number]["type"];

function AdvertisingVisual({
  type,
}: {
  type: SolutionType;
}) {
  if (type === "display") {
    return (
      <div
        className="ba-ad-preview ba-preview-display"
        aria-hidden="true"
        dir="ltr"
      >

        <div className="ba-browser-preview">

          <div className="ba-browser-toolbar">

            <span />
            <span />
            <span />

            <small>
              brokeralarab.com
            </small>

          </div>

          <div className="ba-browser-banner">

            <small>
              ADVERTISEMENT
            </small>

            <strong>
              YOUR BRAND
            </strong>

          </div>

          <div className="ba-browser-content">

            <div />
            <div />
            <div />

          </div>

        </div>

      </div>
    );
  }

  
  
  if (type === "markets") {
    return (
      <div
        className="ba-ad-preview ba-preview-markets"
        aria-hidden="true"
      >
        <div className="flex w-full items-center justify-center gap-7 px-5 sm:gap-9">

          <svg
            viewBox="0 0 140 140"
            fill="none"
            className="h-[105px] w-[105px] shrink-0 sm:h-[135px] sm:w-[135px]"
          >
            <circle
              cx="70"
              cy="70"
              r="61"
              fill="#e2edf9"
              stroke="#bfd4eb"
            />

            <circle
              cx="70"
              cy="70"
              r="45"
              stroke="#9bbfe6"
              strokeDasharray="3 4"
            />

            <circle
              cx="70"
              cy="70"
              r="28"
              stroke="#7daddc"
            />

            <path
              d="M70 9V131M9 70H131"
              stroke="#8eb6de"
              strokeWidth=".7"
            />

            <circle
              cx="70"
              cy="70"
              r="12"
              fill="#20528c"
            />

            {[
              [34, 44],
              [100, 31],
              [106, 92],
              [38, 103],
            ].map(([x, y], index) => (
              <g key={index}>
                <circle
                  cx={x}
                  cy={y}
                  r="9"
                  fill="#3289dc"
                  fillOpacity=".14"
                />

                <circle
                  cx={x}
                  cy={y}
                  r="4.5"
                  fill="#3289dc"
                />
              </g>
            ))}
          </svg>

          <div className="text-center">

            <div
              dir="ltr"
              className="text-[48px] font-extrabold leading-none text-[#102440] sm:text-[68px]"
            >
              {MARKETS.length}
            </div>

            <div className="mt-3 text-xs font-bold text-[#20528c] sm:text-sm">
              سوقاً جغرافياً
            </div>

          </div>

        </div>
      </div>
    );
  }



  return (
    <div
      className="ba-ad-preview ba-preview-content"
      aria-hidden="true"
    >

      <div className="ba-article-preview">

        <div className="ba-article-cover">

          <svg
            viewBox="0 0 220 90"
            fill="none"
            className="h-full w-full"
          >

            {[20, 45, 70].map((y) => (
              <path
                key={y}
                d={`M0 ${y}H220`}
                stroke="#ffffff"
                strokeOpacity=".08"
              />
            ))}

            <path
              d="M0 76L25 65L48 70L72 45L96 54L119 31L145 43L172 19L195 29L220 7"
              stroke="#65b9fa"
              strokeWidth="2"
            />

            <path
              d="M0 85L35 74L58 79L89 60L110 66L143 45L165 53L198 37L220 42"
              stroke="#ffffff"
              strokeOpacity=".25"
              strokeWidth="1"
            />

          </svg>

          <span>
            محتوى مدعوم
          </span>

        </div>

        <div className="ba-article-lines">

          <strong>
            علامتك التجارية في المحتوى
          </strong>

          <span />
          <span />
          <span />

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   INTERACTIVE WORLD MAP
========================================================= */


/* =========================================================
   DETAILED ARAB MARKETS MAP
========================================================= */


/* =========================================================
   UNIFIED GEOGRAPHIC COVERAGE
========================================================= */

type CoverageMode = "all" | "arab" | "international";

type CoverageLabel = {
  x: number;
  y: number;
  anchor?: "start" | "middle" | "end";
};

/* =========================================================
   ARAB MARKETS - DETAILED LABEL POSITIONS
========================================================= */

const ARAB_COVERAGE_LABELS: Record<string, CoverageLabel> = {
  "012": { x: 155, y: 280 }, // الجزائر
  "434": { x: 328, y: 288 }, // ليبيا
  "818": { x: 445, y: 300 }, // مصر
  "682": { x: 620, y: 325 }, // السعودية
  "887": { x: 650, y: 415 }, // اليمن
  "512": { x: 795, y: 355 }, // عمان

  "368": { x: 650, y: 130 }, // العراق
  "760": { x: 545, y: 110 }, // سوريا

  "422": {
    x: 445,
    y: 135,
    anchor: "end",
  }, // لبنان

  "275": {
    x: 425,
    y: 185,
    anchor: "end",
  }, // فلسطين

  "400": {
    x: 455,
    y: 225,
    anchor: "end",
  }, // الأردن

  "414": {
    x: 725,
    y: 170,
    anchor: "start",
  }, // الكويت

  "048": {
    x: 830,
    y: 210,
    anchor: "start",
  }, // البحرين

  "634": {
    x: 830,
    y: 248,
    anchor: "start",
  }, // قطر

  "784": {
    x: 855,
    y: 290,
    anchor: "start",
  }, // الإمارات
};

/* =========================================================
   ALL MARKETS - DETAILED LABEL POSITIONS
========================================================= */

const GLOBAL_COVERAGE_LABELS: Record<string, CoverageLabel> = {
  /* Middle East and North Africa */

  "012": { x: 235, y: 166 }, // الجزائر
  "434": { x: 325, y: 235 }, // ليبيا
  "818": { x: 382, y: 268 }, // مصر
  "682": { x: 470, y: 245 }, // السعودية
  "887": { x: 525, y: 305 }, // اليمن
  "512": { x: 625, y: 282 }, // عمان

  "368": { x: 520, y: 112 }, // العراق
  "760": { x: 455, y: 85 }, // سوريا

  "422": { x: 355, y: 105 }, // لبنان
  "275": { x: 345, y: 137 }, // فلسطين
  "400": { x: 370, y: 168 }, // الأردن

  "414": { x: 595, y: 142 }, // الكويت
  "048": { x: 635, y: 178 }, // البحرين
  "634": { x: 645, y: 213 }, // قطر
  "784": { x: 640, y: 246 }, // الإمارات

  /* Europe */

  "826": { x: 225, y: 72 }, // المملكة المتحدة

  /* Africa */

  "288": { x: 180, y: 335 }, // غانا
  "566": { x: 310, y: 332 }, // نيجيريا
  "404": { x: 465, y: 390 }, // كينيا
  "710": { x: 382, y: 548 }, // جنوب أفريقيا

  /* Southeast Asia */

  "764": { x: 755, y: 225 }, // تايلاند
  "704": { x: 860, y: 218 }, // فيتنام
  "608": { x: 990, y: 260 }, // الفلبين

  "458": { x: 750, y: 310 }, // ماليزيا
  "702": { x: 745, y: 365 }, // سنغافورة
  "360": { x: 925, y: 405 }, // إندونيسيا

  /* Australia */

  "036": { x: 1000, y: 530 },
};

/* =========================================================
   INTERNATIONAL MARKETS - LABEL POSITIONS
========================================================= */

const INTERNATIONAL_COVERAGE_LABELS: Record<
  string,
  CoverageLabel
> = {
  "826": { x: 225, y: 85 }, // المملكة المتحدة

  "288": { x: 175, y: 330 }, // غانا
  "566": { x: 325, y: 330 }, // نيجيريا
  "404": { x: 485, y: 385 }, // كينيا
  "710": { x: 382, y: 548 }, // جنوب أفريقيا

  "764": { x: 750, y: 220 }, // تايلاند
  "704": { x: 865, y: 215 }, // فيتنام
  "608": { x: 995, y: 260 }, // الفلبين

  "458": { x: 735, y: 305 }, // ماليزيا
  "702": { x: 745, y: 370 }, // سنغافورة
  "360": { x: 925, y: 405 }, // إندونيسيا

  "036": { x: 1000, y: 530 }, // أستراليا
};

/* =========================================================
   MAP CONFIGURATION
========================================================= */

function getCoverageConfig(mode: CoverageMode) {
  if (mode === "arab") {
    return {
      width: 1000,
      height: 500,
      center: [30, 26] as [number, number],
      translate: [460, 255] as [number, number],
      pixelsPerDegree: 11,
      markets: ARAB_MARKETS,
      labels: ARAB_COVERAGE_LABELS,
      title: "خريطة الأسواق العربية",
    };
  }

  if (mode === "international") {
    return {
      width: 1200,
      height: 600,
      center: [64, 12] as [number, number],
      translate: [600, 280] as [number, number],
      pixelsPerDegree: 5.6,
      markets: INTERNATIONAL_MARKETS,
      labels: INTERNATIONAL_COVERAGE_LABELS,
      title: "خريطة الأسواق الدولية",
    };
  }

  return {
    width: 1200,
    height: 600,
    center: [64, 12] as [number, number],
    translate: [600, 280] as [number, number],
    pixelsPerDegree: 5.6,
    markets: MARKETS,
    labels: GLOBAL_COVERAGE_LABELS,
    title: "خريطة جميع الأسواق",
  };
}

/* =========================================================
   SHARED DETAILED MAP COMPONENT
========================================================= */

function CoverageMap({
  mode,
}: {
  mode: CoverageMode;
}) {
  const config = getCoverageConfig(mode);

  const activeIds = new Set(
    config.markets.map((market) => Number(market.id))
  );

  const projection = geoEquirectangular()
    .center(config.center)
    .scale((config.pixelsPerDegree * 180) / Math.PI)
    .translate(config.translate)
    .clipExtent([
      [0, 0],
      [config.width, config.height],
    ]);

  const mapPath = geoPath(projection);

  const arabGradient = `coverage-arab-${mode}`;
  const internationalGradient = `coverage-int-${mode}`;
  const waterGradient = `coverage-water-${mode}`;

  return (
    <div
      className={`ba-coverage-scroll ba-coverage-scroll-${mode}`}
      role="region"
      aria-label={config.title}
      tabIndex={0}
    >
      <svg
        viewBox={`0 0 ${config.width} ${config.height}`}
        xmlns="http://www.w3.org/2000/svg"
        className={`ba-coverage-svg ba-coverage-svg-${mode}`}
        role="img"
        aria-label={config.title}
        direction="ltr"
      >
        <defs>

          {/* Water background */}

          <linearGradient
            id={waterGradient}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor="#f5f9fd"
            />

            <stop
              offset="100%"
              stopColor="#e8f1fa"
            />
          </linearGradient>

          {/* Arab markets */}

          <linearGradient
            id={arabGradient}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor="#3289dc"
            />

            <stop
              offset="100%"
              stopColor="#20528c"
            />
          </linearGradient>

          {/* International markets */}

          <linearGradient
            id={internationalGradient}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor="#20b5a5"
            />

            <stop
              offset="100%"
              stopColor="#087e75"
            />
          </linearGradient>

        </defs>

        {/* Map background */}

        <rect
          width={config.width}
          height={config.height}
          fill={`url(#${waterGradient})`}
        />

        {/* Real country boundaries */}

        {countries.features.map((country, index) => {
          const countryId = Number(country.id);

          if (countryId === 10) return null;

          const market = MARKET_LOOKUP.get(countryId);

          const isActive = activeIds.has(countryId);

          const d = mapPath(country);

          if (!d) return null;

          let fill = "#dce5ee";

          if (isActive && market?.region === "arab") {
            fill = `url(#${arabGradient})`;
          }

          if (
            isActive &&
            market?.region === "international"
          ) {
            fill = `url(#${internationalGradient})`;
          }

          return (
            <path
              key={`${mode}-country-${country.id}-${index}`}
              d={d}
              fill={fill}
              stroke="#ffffff"
              strokeWidth={isActive ? 1.3 : 0.8}
              strokeLinejoin="round"
              className={
                isActive
                  ? "ba-coverage-country-active"
                  : "ba-coverage-country-inactive"
              }
            >
              <title>
  {market?.name ||
    (country.properties as { name?: string })?.name ||
    ""}
</title>
            </path>
          );
        })}

        {/* Label connector lines */}

        {config.markets.map((market) => {
          const point = projection(market.coordinates);

          const label = config.labels[market.id];

          if (!point || !label) return null;

          const [x, y] = point;

          const anchor = label.anchor || "middle";

          const lineEndX =
            anchor === "start"
              ? label.x - 8
              : anchor === "end"
              ? label.x + 8
              : label.x;

          const lineEndY =
            label.y < y
              ? label.y + 5
              : label.y - 15;

          return (
            <path
              key={`${mode}-connector-${market.id}`}
              d={`M${x} ${y} L${lineEndX} ${lineEndY}`}
              fill="none"
              stroke="#54779b"
              strokeWidth={mode === "arab" ? 1.2 : 1}
              strokeOpacity=".85"
              pointerEvents="none"
            />
          );
        })}

        {/* Country location markers */}

        {config.markets.map((market) => {
          const point = projection(market.coordinates);

          if (!point) return null;

          const [x, y] = point;

          const color =
            market.region === "arab"
              ? "#20528c"
              : "#087e75";

          return (
            <g
              key={`${mode}-marker-${market.id}`}
              className="ba-coverage-marker"
            >
              <title>{market.name}</title>

              <circle
                cx={x}
                cy={y}
                r={mode === "arab" ? 8 : 6.5}
                fill={color}
                fillOpacity=".18"
              />

              <circle
                cx={x}
                cy={y}
                r={mode === "arab" ? 4.5 : 3.8}
                fill={color}
                stroke="#ffffff"
                strokeWidth="1.6"
              />

            </g>
          );
        })}

        {/* All country names */}

        {config.markets.map((market) => {
          const label = config.labels[market.id];

          if (!label) return null;

          return (
            <text
              key={`${mode}-label-${market.id}`}
              x={label.x}
              y={label.y}
              textAnchor={label.anchor || "middle"}
              direction="ltr"
              className={`ba-coverage-label ba-coverage-label-${mode}`}
              pointerEvents="none"
            >
              {market.name}
            </text>
          );
        })}

      </svg>

    </div>
  );
}

/* =========================================================
   COUNTRY DIRECTORY
========================================================= */

function CoverageDirectory({
  region,
  markets,
  title,
}: {
  region: MarketRegion;
  markets: Market[];
  title: string;
}) {
  return (
    <div
      className={`ba-coverage-directory-group ba-coverage-group-${region}`}
    >
      <div className="ba-coverage-directory-heading">

        <div className="ba-coverage-directory-title">

          <span
            className={`ba-coverage-region-dot ba-coverage-dot-${region}`}
          />

          <h3>{title}</h3>

        </div>

        <strong>{markets.length}</strong>

      </div>

      <div className="ba-coverage-country-list">

        {markets.map((market) => (
          <div
            key={market.id}
            className={`ba-coverage-country-item ba-coverage-item-${region}`}
          >

            <span
              aria-hidden="true"
              className={`ba-coverage-small-dot ba-coverage-dot-${region}`}
            />

            <span>{market.name}</span>

          </div>
        ))}

      </div>

    </div>
  );
}

/* =========================================================
   MAP LEGEND
========================================================= */

function CoverageLegend() {
  return (
    <div className="ba-coverage-legend">

      <span className="ba-coverage-legend-arab">
        <i className="ba-coverage-dot-arab" />
        الأسواق العربية
      </span>

      <span className="ba-coverage-legend-international">
        <i className="ba-coverage-dot-international" />
        الأسواق الدولية
      </span>

      <span>
        <i className="ba-coverage-dot-other" />
        بقية الدول
      </span>

    </div>
  );
}

/* =========================================================
   MAIN INTERACTIVE COVERAGE
========================================================= */

function InteractiveMap() {
  return (
    <div className="ba-coverage-system">

      {/* Native filters */}

      <input
        type="radio"
        name="ba-map-region"
        id="ba-region-all"
        className="ba-coverage-filter-input"
        defaultChecked
        aria-label="جميع الأسواق"
      />

      <input
        type="radio"
        name="ba-map-region"
        id="ba-region-arab"
        className="ba-coverage-filter-input"
        aria-label="الأسواق العربية"
      />

      <input
        type="radio"
        name="ba-map-region"
        id="ba-region-international"
        className="ba-coverage-filter-input"
        aria-label="الأسواق الدولية"
      />

      {/* Filter tabs */}

      <div className="ba-coverage-filters">

        <label htmlFor="ba-region-all">
          جميع الأسواق
          <strong>{MARKETS.length}</strong>
        </label>

        <label htmlFor="ba-region-arab">
          الأسواق العربية
          <strong>{ARAB_MARKETS.length}</strong>
        </label>

        <label htmlFor="ba-region-international">
          الأسواق الدولية
          <strong>
            {INTERNATIONAL_MARKETS.length}
          </strong>
        </label>

      </div>

      {/* Maps and directory */}

      <div className="ba-coverage-layout">

        {/* Detailed maps */}

        <div className="ba-coverage-stage">

          <div className="ba-coverage-view ba-coverage-view-all">

            <CoverageMap mode="all" />

          </div>

          <div className="ba-coverage-view ba-coverage-view-arab">

            <CoverageMap mode="arab" />

          </div>

          <div className="ba-coverage-view ba-coverage-view-international">

            <CoverageMap mode="international" />

          </div>

          <CoverageLegend />

          <p className="ba-coverage-mobile-hint">
            مرر الخريطة أفقياً لاستكشاف جميع الدول
          </p>

        </div>

        {/* Country names */}

        <div className="ba-coverage-directory">

          <CoverageDirectory
            region="arab"
            markets={ARAB_MARKETS}
            title="الأسواق العربية"
          />

          <CoverageDirectory
            region="international"
            markets={INTERNATIONAL_MARKETS}
            title="الأسواق الدولية"
          />

        </div>

      </div>

      <p className="ba-coverage-disclaimer">

        تعكس الخريطة نطاق التغطية الجغرافية
        للمحتوى وصفحات الدول، وليس حجم الجمهور
        أو توزيع الزيارات.

      </p>

    </div>
  );
}


/* =========================================================
   PAGE STYLES
========================================================= */

const PAGE_STYLES = `
  .ba-advertise {
    --ba-navy: #102440;
    --ba-dark: #091728;
    --ba-blue: #20528c;
    --ba-sky: #3289dc;
    --ba-cyan: #38bdf8;
    --ba-text: #102440;
    --ba-muted: #64748b;
    --ba-border: #e0e7ef;

    font-family: var(--font-cairo, inherit);
    color: var(--ba-text);
    background: white;
  }

  .ba-advertise button,
  .ba-advertise input,
  .ba-advertise select,
  .ba-advertise textarea {
    font-family: inherit;
  }

  .ba-container {
    width: 100%;
    max-width: 1520px;
    margin-inline: auto;
    padding-inline: 40px;
  }

  .ba-section {
    padding-block: 76px;
  }

  .ba-eyebrow {
    color: var(--ba-blue);
    font-size: 13px;
    font-weight: 700;
    margin-bottom: 12px;
  }

  .ba-section-title {
    font-size: clamp(29px, 3.7vw, 52px);
    font-weight: 800;
    line-height: 1.5;
    letter-spacing: normal;
  }

  .ba-section-description {
    color: var(--ba-muted);
    font-size: 16px;
    line-height: 2;
  }

  .ba-gradient-text {
    background: linear-gradient(
      105deg,
      #60a5fa,
      #38bdf8,
      #60a5fa
    );
    background-size: 200% auto;
    background-clip: text;
    -webkit-background-clip: text;
    color: transparent;
    animation: baGradient 4.5s ease both;
  }

  @keyframes baGradient {
    from {
      background-position: 100% center;
    }

    to {
      background-position: 0% center;
    }
  }

  /* =========================================
     HERO
  ========================================= */

  .ba-hero {
    position: relative;
    isolation: isolate;
    overflow: hidden;
    color: white;
    background: #091728;
  }

  .ba-hero::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -2;

    background:
      radial-gradient(
        ellipse at 15% 45%,
        rgba(30, 86, 158, .30),
        transparent 48%
      ),
      radial-gradient(
        ellipse at 90% 0%,
        rgba(14, 116, 144, .13),
        transparent 45%
      );
  }

  .ba-hero::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;

    background-image:
      linear-gradient(
        rgba(255,255,255,.023) 1px,
        transparent 1px
      ),
      linear-gradient(
        90deg,
        rgba(255,255,255,.023) 1px,
        transparent 1px
      );

    background-size: 60px 60px;
  }

  .ba-hero-layout {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;

  min-height: 590px;
  padding-block: 80px;
  gap: 0;
}

.ba-hero-layout > div {
  width: 100%;
  max-width: 1100px;
}

  .ba-hero-kicker {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    font-size: 13px;
    font-weight: 700;
    color: #90c5f6;
    margin-bottom: 25px;
  }

  .ba-hero-kicker::before {
    content: "";
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #38bdf8;
  }

  .ba-hero-title {
    font-size: clamp(37px, 4.2vw, 69px);
    font-weight: 800;
    line-height: 1.5;
    letter-spacing: normal;
  }

  .ba-hero-title > span {
    display: block;
  }

  .ba-hero-description {
    max-width: 610px;
    margin-top: 23px;
    font-size: 17px;
    color: #bdcddd;
    line-height: 2.05;
  }

  .ba-hero-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 13px;
    margin-top: 32px;
  }

  .ba-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    min-height: 54px;
    padding: 12px 27px;
    border-radius: 10px;
    font-size: 14px;
    font-weight: 700;
    transition:
      transform .25s ease,
      background .25s ease,
      box-shadow .25s ease;
  }

  .ba-button-primary {
    background: #ffffff;
    color: #102440;
  }

  .ba-button-primary:hover {
    background: #e9f4ff;
    box-shadow: 0 10px 30px rgba(0,0,0,.18);
    transform: translateY(-2px);
  }

  .ba-button-secondary {
    color: #d5e6f7;
    border: 1px solid rgba(255,255,255,.18);
    background: rgba(255,255,255,.035);
  }

  .ba-button-secondary:hover {
    background: rgba(255,255,255,.09);
  }

  .ba-button:focus-visible {
    outline: 2px solid #60a5fa;
    outline-offset: 4px;
  }

  .ba-hero-note {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 20px;
    margin-top: 26px;
    color: #9eb4ca;
    font-size: 12px;
    font-weight: 600;
  }

  .ba-hero-note > span {
    display: flex;
    align-items: center;
    gap: 7px;
  }

  .ba-hero-note > span::before {
    content: "✓";
    color: #60a5fa;
  }

  /* =========================================
   CENTERED HERO DESIGN
========================================= */

.ba-advertise .ba-hero-title {
  font-size: clamp(42px, 5.5vw, 88px);
  font-weight: 800;
  line-height: 1.45;
  text-align: center;
  letter-spacing: normal;
}

.ba-advertise .ba-hero-kicker {
  justify-content: center;
  margin-bottom: 25px;
}

.ba-advertise .ba-hero-description {
  max-width: 780px;
  margin: 25px auto 0;
  text-align: center;
  font-size: 18px;
  line-height: 2;
}

.ba-advertise .ba-hero-actions {
  justify-content: center;
  margin-top: 35px;
}

.ba-advertise .ba-hero-note {
  justify-content: center;
  margin-top: 30px;
}

.ba-advertise .ba-hero .ba-button {
  min-height: 56px;
  padding-inline: 30px;
  border-radius: 50px;
}

/* Tablet */

@media (max-width: 1100px) {

  .ba-advertise .ba-hero-layout {
    min-height: 490px;
    padding-block: 65px;
  }

  .ba-advertise .ba-hero-title {
    font-size: clamp(42px, 6vw, 68px);
  }

}

/* Mobile */

@media (max-width: 639px) {

  .ba-advertise .ba-hero-layout {
    min-height: 0;
    padding-block: 48px 42px;
  }

  .ba-advertise .ba-hero-title {
    font-size: clamp(28px, 7.5vw, 44px);
    line-height: 1.6;
  }

  .ba-advertise .ba-hero-kicker {
    margin-bottom: 18px;
  }

  .ba-advertise .ba-hero-description {
    font-size: 13px;
    line-height: 2;
    margin-top: 18px;
  }

  .ba-advertise .ba-hero-actions {
    margin-top: 25px;
  }

  .ba-advertise .ba-hero .ba-button {
    min-height: 46px;
    padding-inline: 17px;
    font-size: 12px;
  }

  .ba-advertise .ba-hero-note {
    margin-top: 24px;
    font-size: 10px;
  }

}

  /* =========================================
     ENTRY ANIMATIONS
  ========================================= */

  .ba-entry {
    animation: baEntry .85s
      cubic-bezier(.2,.8,.2,1) both;
  }

  .ba-entry-two {
    animation-delay: .15s;
  }

  .ba-entry-three {
    animation-delay: .3s;
  }

  @keyframes baEntry {
    from {
      opacity: .4;
      transform: translateY(16px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* =========================================
     ADVERTISING SOLUTIONS
  ========================================= */

  .ba-solutions-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0,1fr));
    gap: 26px;
    margin-top: 36px;
  }

  .ba-solution-card {
    position: relative;
    min-width: 0;
    border: 1px solid #e0e7ef;
    border-radius: 18px;
    overflow: hidden;
    background: white;

    transition:
      border-color .3s,
      box-shadow .3s,
      transform .3s;
  }

  .ba-solution-card:hover {
    border-color: #a9c7e8;
    box-shadow: 0 18px 44px rgba(16,36,64,.08);
    transform: translateY(-5px);
  }

  .ba-solution-body {
    padding: 25px;
  }

  .ba-solution-number {
    display: inline-block;
    font-size: 12px;
    color: #3289dc;
    font-weight: 800;
    margin-bottom: 12px;
  }

  .ba-solution-body h3 {
    font-size: 25px;
    font-weight: 800;
    color: #102440;
    line-height: 1.5;
  }

  .ba-solution-body p {
    margin-top: 12px;
    font-size: 14px;
    line-height: 2;
    color: #64748b;
  }

  .ba-solution-tags {
    margin-top: 19px;
    padding-top: 15px;
    border-top: 1px solid #e9edf2;
    display: flex;
    flex-wrap: wrap;
    gap: 8px 12px;
  }

  .ba-solution-tags span {
    font-size: 11px;
    font-weight: 600;
    color: #20528c;
  }

  .ba-ad-preview {
    position: relative;
    height: 220px;
    overflow: hidden;
    display: flex;
    justify-content: center;
    align-items: center;
    border-bottom: 1px solid #e0e7ef;
  }

  .ba-preview-display {
    background:
      radial-gradient(
        ellipse at 50% 100%,
        #d2e7ff,
        transparent 80%
      ),
      #edf4fc;
  }

  .ba-browser-preview {
    width: 78%;
    border: 1px solid #c2d4e8;
    border-radius: 12px;
    background: white;
    padding: 11px;
    box-shadow: 0 20px 35px rgba(16,36,64,.10);

    transition: transform .5s ease;
  }

  .ba-solution-card:hover .ba-browser-preview {
    transform: scale(1.04);
  }

  .ba-browser-toolbar {
    display: flex;
    align-items: center;
    gap: 4px;
    padding-bottom: 9px;
  }

  .ba-browser-toolbar > span {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: #b1c4d8;
  }

  .ba-browser-toolbar small {
    font-size: 8px;
    margin-left: auto;
    color: #8294a9;
  }

  .ba-browser-banner {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 7px;
    padding: 17px 8px;
    border-radius: 6px;
    background: linear-gradient(
      125deg,
      #102440,
      #245b97
    );
    color: white;
  }

  .ba-browser-banner small {
    color: #b1d1ef;
    font-size: 7px;
    letter-spacing: 1.6px;
  }

  .ba-browser-banner strong {
    font-size: 20px;
    font-weight: 800;
  }

  .ba-browser-content {
    display: grid;
    grid-template-columns: repeat(3,1fr);
    gap: 5px;
    margin-top: 9px;
  }

  .ba-browser-content div {
    height: 22px;
    border-radius: 4px;
    background: #edf2f8;
  }

  .ba-preview-markets {
    background: #f3f7fc;
  }

  .ba-market-mini {
    width: 83%;
    display: grid;
    grid-template-columns: repeat(2,1fr);
    gap: 8px;
  }

  .ba-mini-country {
    display: flex;
    align-items: center;
    gap: 8px;
    border: 1px solid #e0e7ef;
    background: white;
    border-radius: 8px;
    padding: 10px;
    box-shadow: 0 4px 15px rgba(16,36,64,.035);

    transition:
      transform .35s,
      border-color .35s;
  }

  .ba-mini-country > span {
    font-size: 19px;
  }

  .ba-mini-country strong {
    font-size: 11px;
    color: #102440;
    font-weight: 700;
  }

  .ba-solution-card:hover .ba-mini-country {
    border-color: #a7c8eb;
  }

  .ba-solution-card:hover .ba-mini-country:nth-child(odd) {
    transform: translateX(3px);
  }

  .ba-solution-card:hover .ba-mini-country:nth-child(even) {
    transform: translateX(-3px);
  }

  .ba-preview-content {
    background: #eef3f8;
  }

  .ba-article-preview {
    width: 72%;
    max-width: 290px;
    background: white;
    border: 1px solid #d6e2ef;
    border-radius: 11px;
    overflow: hidden;
    box-shadow: 0 15px 30px rgba(16,36,64,.10);
    transition: transform .5s ease;
  }

  .ba-solution-card:hover .ba-article-preview {
    transform: scale(1.04);
  }

  .ba-article-cover {
    position: relative;
    height: 90px;
    background: #102440;
    overflow: hidden;
  }

  .ba-article-cover > span {
    position: absolute;
    right: 10px;
    top: 10px;
    background: #20528c;
    color: white;
    font-size: 9px;
    font-weight: 700;
    padding: 4px 8px;
    border-radius: 4px;
  }

  .ba-article-lines {
    padding: 12px;
  }

  .ba-article-lines strong {
    display: block;
    color: #102440;
    font-size: 12px;
    font-weight: 800;
    margin-bottom: 10px;
  }

  .ba-article-lines > span {
    display: block;
    height: 4px;
    background: #dbe4ef;
    margin-top: 6px;
    border-radius: 3px;
  }

  .ba-article-lines > span:last-child {
    width: 70%;
  }

  
/* =========================================
   UNIFIED GEOGRAPHIC COVERAGE
========================================= */

.ba-geography {
  background: #f5f8fc;
  border-block: 1px solid #e0e7ef;
}

.ba-coverage-system {
  position: relative;
  margin-top: 32px;
}

/* =========================================
   FILTER TABS
========================================= */

.ba-coverage-filter-input {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

.ba-coverage-filters {
  display: flex;
  align-items: center;
  justify-content: center;
  width: fit-content;
  max-width: 100%;
  margin: 0 auto 28px;
  padding: 5px;
  gap: 5px;

  background: #e7eef7;
  border: 1px solid #dce5f0;
  border-radius: 12px;
}

.ba-coverage-filters label {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  min-height: 43px;
  padding: 9px 20px;

  color: #526c87;
  font-size: 13px;
  font-weight: 700;

  border-radius: 8px;
  cursor: pointer;
  user-select: none;

  transition:
    background .25s ease,
    color .25s ease,
    box-shadow .25s ease;
}

.ba-coverage-filters label:hover {
  background: rgba(255,255,255,.55);
}

.ba-coverage-filters label strong {
  font-size: 11px;
  font-weight: 800;
  opacity: .85;
}

/* Selected filter */

#ba-region-all:checked
  ~ .ba-coverage-filters
  label[for="ba-region-all"],

#ba-region-arab:checked
  ~ .ba-coverage-filters
  label[for="ba-region-arab"],

#ba-region-international:checked
  ~ .ba-coverage-filters
  label[for="ba-region-international"] {

  background: #ffffff;
  color: #102440;

  box-shadow: 0 3px 12px
    rgba(16,36,64,.08);
}

/* Keyboard accessibility */

#ba-region-all:focus-visible
  ~ .ba-coverage-filters
  label[for="ba-region-all"],

#ba-region-arab:focus-visible
  ~ .ba-coverage-filters
  label[for="ba-region-arab"],

#ba-region-international:focus-visible
  ~ .ba-coverage-filters
  label[for="ba-region-international"] {

  outline: 2px solid #3289dc;
  outline-offset: 2px;
}

/* =========================================
   SHARED MAP LAYOUT
========================================= */

.ba-coverage-layout {
  display: grid;

  grid-template-columns:
    minmax(0, 1.85fr)
    minmax(0, 1fr);

  gap: 24px;
  align-items: start;
}

.ba-coverage-stage {
  min-width: 0;
  padding: 14px;

  background: #ffffff;
  border: 1px solid #dce5ee;
  border-radius: 20px;

  box-shadow: 0 10px 35px
    rgba(16,36,64,.035);
}

.ba-coverage-view {
  display: none;
  width: 100%;
}

.ba-coverage-scroll {
  width: 100%;
  overflow: hidden;
  border-radius: 13px;
}

.ba-coverage-scroll:focus-visible {
  outline: 2px solid #3289dc;
  outline-offset: 3px;
}

.ba-coverage-svg {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 2 / 1;
  background: #edf4fa;
}

/* =========================================
   COUNTRIES AND LABELS
========================================= */

.ba-coverage-country-active {
  transition: filter .2s ease;
}

.ba-coverage-country-active:hover {
  filter: brightness(1.15);
}

.ba-coverage-marker {
  cursor: default;
}

.ba-coverage-marker:hover {
  filter: brightness(1.2);
}

.ba-coverage-label {
  font-family: inherit;
  font-size: 17px;
  font-weight: 800;

  fill: #102440;
  stroke: #ffffff;
  stroke-width: 3.8px;

  stroke-linejoin: round;
  paint-order: stroke fill;

  pointer-events: none;
}

.ba-coverage-label-arab {
  font-size: 18px;
  stroke-width: 4px;
}

.ba-coverage-label-international {
  font-size: 18px;
}

/* =========================================
   MAP VISIBILITY
========================================= */

#ba-region-all:checked
  ~ .ba-coverage-layout
  .ba-coverage-view-all,

#ba-region-arab:checked
  ~ .ba-coverage-layout
  .ba-coverage-view-arab,

#ba-region-international:checked
  ~ .ba-coverage-layout
  .ba-coverage-view-international {

  display: block;

  animation: baCoverageEntry
    .4s ease-out both;
}

@keyframes baCoverageEntry {
  from {
    opacity: .55;
    transform: translateY(5px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* =========================================
   MARKET COLORS
========================================= */

.ba-coverage-dot-arab {
  background: #286bc6;
}

.ba-coverage-dot-international {
  background: #0d9488;
}

.ba-coverage-dot-other {
  background: #d9e2ed;
}

/* =========================================
   MAP LEGEND
========================================= */

.ba-coverage-legend {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;

  gap: 10px 20px;
  padding: 18px 8px 5px;

  font-size: 11px;
  font-weight: 600;
  color: #52677d;
}

.ba-coverage-legend > span {
  display: flex;
  align-items: center;
  gap: 7px;
}

.ba-coverage-legend i {
  display: block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

/* Hide unnecessary legend colors */

#ba-region-arab:checked
  ~ .ba-coverage-layout
  .ba-coverage-legend-international {

  display: none;
}

#ba-region-international:checked
  ~ .ba-coverage-layout
  .ba-coverage-legend-arab {

  display: none;
}

/* =========================================
   COUNTRY DIRECTORY
========================================= */

.ba-coverage-directory {
  display: grid;
  gap: 14px;
  min-width: 0;
}

.ba-coverage-directory-group {
  min-width: 0;

  background: #ffffff;
  border: 1px solid #dce5ee;
  border-radius: 16px;

  padding: 17px;
}

.ba-coverage-directory-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;

  gap: 12px;
  padding-bottom: 13px;
  margin-bottom: 10px;

  border-bottom: 1px solid #e9eef4;
}

.ba-coverage-directory-title {
  display: flex;
  align-items: center;
  gap: 8px;
}

.ba-coverage-region-dot {
  display: block;
  width: 9px;
  height: 9px;
  flex-shrink: 0;
  border-radius: 50%;
}

.ba-coverage-directory-title h3 {
  font-size: 15px;
  font-weight: 800;
  color: #102440;
}

.ba-coverage-directory-heading strong {
  font-size: 20px;
  font-weight: 800;
  color: #20528c;
}

.ba-coverage-group-international
  .ba-coverage-directory-heading strong {

  color: #0d9488;
}

.ba-coverage-country-list {
  display: grid;

  grid-template-columns:
    repeat(3, minmax(0, 1fr));

  gap: 5px 8px;
}

.ba-coverage-country-item {
  display: flex;
  align-items: center;

  min-width: 0;
  gap: 7px;

  padding: 9px 5px;

  color: #344e68;
  font-size: 12px;
  font-weight: 600;

  border-radius: 6px;

  transition:
    background .2s ease,
    color .2s ease;
}

.ba-coverage-country-item:hover {
  background: #edf4fc;
  color: #20528c;
}

.ba-coverage-small-dot {
  display: block;
  flex-shrink: 0;
  width: 5px;
  height: 5px;
  border-radius: 50%;
}

/* =========================================
   DIRECTORY FILTERING
========================================= */

#ba-region-arab:checked
  ~ .ba-coverage-layout
  .ba-coverage-group-international {

  display: none;
}

#ba-region-international:checked
  ~ .ba-coverage-layout
  .ba-coverage-group-arab {

  display: none;
}

/* Larger directory items for single-region views */

#ba-region-arab:checked
  ~ .ba-coverage-layout
  .ba-coverage-country-list,

#ba-region-international:checked
  ~ .ba-coverage-layout
  .ba-coverage-country-list {

  grid-template-columns:
    repeat(2, minmax(0, 1fr));

  gap: 9px 12px;
}

#ba-region-arab:checked
  ~ .ba-coverage-layout
  .ba-coverage-country-item,

#ba-region-international:checked
  ~ .ba-coverage-layout
  .ba-coverage-country-item {

  font-size: 13px;
  padding-block: 10px;
}

/* =========================================
   MAP DISCLAIMER
========================================= */

.ba-coverage-disclaimer {
  margin: 18px auto 0;
  max-width: 850px;

  color: #64748b;
  font-size: 11px;
  line-height: 2;

  text-align: center;
}

.ba-coverage-mobile-hint {
  display: none;
}

/* =========================================
   DESKTOP
========================================= */

@media (min-width: 1101px) {

  .ba-coverage-layout {
    min-height: 440px;
  }

}

/* =========================================
   TABLET
========================================= */

@media (max-width: 1100px) {

  .ba-coverage-layout {
    grid-template-columns:
      minmax(0, 1.5fr)
      minmax(0, 1fr);

    gap: 16px;
  }

  .ba-coverage-country-list {
    grid-template-columns:
      repeat(2, minmax(0, 1fr));
  }

  .ba-coverage-directory-group {
    padding: 14px;
  }

  .ba-coverage-country-item {
    font-size: 11px;
  }

}

@media (max-width: 850px) {

  .ba-coverage-layout {
    grid-template-columns: 1fr;
    gap: 15px;
  }

  .ba-coverage-directory {
    grid-template-columns:
      repeat(2, minmax(0, 1fr));
  }

  #ba-region-arab:checked
    ~ .ba-coverage-layout
    .ba-coverage-directory,

  #ba-region-international:checked
    ~ .ba-coverage-layout
    .ba-coverage-directory {

    grid-template-columns: 1fr;
  }

  .ba-coverage-stage {
    padding: 10px;
  }

}

/* =========================================
   MOBILE
========================================= */

@media (max-width: 639px) {

  .ba-coverage-system {
    margin-top: 23px;
  }

  .ba-coverage-filters {
    width: 100%;
    gap: 3px;
    padding: 4px;
    margin-bottom: 15px;
  }

  .ba-coverage-filters label {
    flex: 1;
    flex-direction: column;

    padding: 8px 3px;
    min-height: 47px;
    gap: 1px;

    font-size: 10px;
  }

  .ba-coverage-filters label strong {
    font-size: 13px;
  }

  .ba-coverage-stage {
    padding: 8px;
    border-radius: 14px;
  }

  .ba-coverage-scroll {
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scrollbar-width: thin;
    direction: ltr;
    border-radius: 9px;
  }

  /* Keep labels readable instead of shrinking the map */

  .ba-coverage-svg-all,
.ba-coverage-svg-international {
  width: 600px;
  min-width: 600px;
  max-width: none;
}

.ba-coverage-svg-arab {
  width: 500px;
  min-width: 500px;
  max-width: none;
}

  .ba-coverage-label {
    font-size: 18px;
  }

  .ba-coverage-label-arab {
    font-size: 19px;
  }

  .ba-coverage-legend {
    gap: 7px 12px;
    padding-top: 12px;
    font-size: 10px;
  }

  .ba-coverage-legend i {
    width: 8px;
    height: 8px;
  }

  .ba-coverage-mobile-hint {
    display: block;
    color: #64748b;
    text-align: center;
    font-size: 10px;
    margin-top: 7px;
    line-height: 1.8;
  }

  .ba-coverage-directory {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .ba-coverage-directory-group {
    padding: 12px;
    border-radius: 12px;
  }

  .ba-coverage-directory-heading {
    padding-bottom: 9px;
    margin-bottom: 5px;
  }

  .ba-coverage-directory-title h3 {
    font-size: 14px;
  }

  .ba-coverage-directory-heading strong {
    font-size: 18px;
  }

  .ba-coverage-country-list {
    grid-template-columns:
      repeat(3, minmax(0, 1fr));

    gap: 4px;
  }

  .ba-coverage-country-item {
    font-size: 11px;
    gap: 5px;
    padding: 7px 3px;
  }

  #ba-region-arab:checked
    ~ .ba-coverage-layout
    .ba-coverage-country-list,

  #ba-region-international:checked
    ~ .ba-coverage-layout
    .ba-coverage-country-list {

    grid-template-columns:
      repeat(2, minmax(0, 1fr));

    gap: 4px 8px;
  }

  #ba-region-arab:checked
    ~ .ba-coverage-layout
    .ba-coverage-country-item,

  #ba-region-international:checked
    ~ .ba-coverage-layout
    .ba-coverage-country-item {

    font-size: 12px;
    padding-block: 8px;
  }

  .ba-coverage-disclaimer {
    margin-top: 13px;
    font-size: 10px;
  }

}

@media (max-width: 359px) {

  .ba-coverage-country-list {
    grid-template-columns:
      repeat(2, minmax(0, 1fr));
  }

}

/* =========================================
   REDUCED MOTION
========================================= */

@media (prefers-reduced-motion: reduce) {

  .ba-coverage-system *,
  .ba-coverage-system *::before,
  .ba-coverage-system *::after {

    animation: none !important;
    transition: none !important;
  }

}


/* =========================================
   GEOGRAPHIC COVERAGE - HEIGHT ALIGNMENT
========================================= */

@media (min-width: 851px) {

  /* Equal height for map and country directory */

  .ba-coverage-system .ba-coverage-layout {
    align-items: stretch;
    min-height: 0;
  }

  /* Map card */

  .ba-coverage-system .ba-coverage-stage {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 0;
  }

  .ba-coverage-system .ba-coverage-view {
    margin-block: auto;
  }

  .ba-coverage-system .ba-coverage-legend {
    flex-shrink: 0;
    margin-top: auto;
  }

  /* Country directory */

  .ba-coverage-system .ba-coverage-directory {
    display: grid;
    grid-auto-rows: auto;
    align-content: stretch;
    align-items: stretch;
    align-self: stretch;
    gap: 14px;
  }

  /* Stretch country cards */

  .ba-coverage-system .ba-coverage-directory-group {
    display: flex;
    flex-direction: column;
    min-height: 0;
  }

  .ba-coverage-system .ba-coverage-directory-heading {
    flex-shrink: 0;
  }

  /* Distribute countries evenly */

  .ba-coverage-system .ba-coverage-country-list {
    flex: 1;
    align-content: stretch;
    grid-auto-rows: minmax(min-content, 1fr);
  }

  .ba-coverage-system .ba-coverage-country-item {
    display: flex;
    align-items: center;
  }

  /* All markets - compact and balanced */

  #ba-region-all:checked
    ~ .ba-coverage-layout
    .ba-coverage-country-item {

    padding-block: 5px;
  }

  /* Arabic markets */

  #ba-region-arab:checked
    ~ .ba-coverage-layout
    .ba-coverage-group-international {

    display: none;
  }

  /* International markets */

  #ba-region-international:checked
    ~ .ba-coverage-layout
    .ba-coverage-group-arab {

    display: none;
  }

}


  /* =========================================
     CONTACT
  ========================================= */

  .ba-contact-layout {
  display: grid;
  grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr);
  gap: 24px;
  align-items: stretch;
  width: 100%;
  max-width: 1520px;
  margin-inline: auto;
}

  .ba-contact-copy {
    padding-top: 15px;
  }

  .ba-contact-title {
    font-size: clamp(32px, 3.7vw, 54px);
    line-height: 1.5;
    font-weight: 800;
  }

  .ba-contact-email {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    color: #20528c;
    font-size: 14px;
    font-weight: 700;
    margin-top: 25px;
  }

  .ba-contact-email:hover {
    color: #3289dc;
  }

  .ba-contact-form {
    min-width: 0;
    border: 1px solid #dfe7ef;
    background: white;
    border-radius: 18px;
    padding: 30px;
    box-shadow: 0 12px 40px rgba(16,36,64,.045);
  }

  .ba-contact-form h3 {
    color: #102440;
    font-size: 25px;
    line-height: 1.5;
    font-weight: 800;
  }

  .ba-contact-disclosure {
  margin: 35px auto 0;
  padding-top: 20px;
  border-top: 1px solid #e0e7ef;
  width: 100%;
  max-width: 1520px;
  text-align: center;
  color: #64748b;
  font-size: 11px;
  line-height: 2;
}


/* =========================================
   PREMIUM ADVERTISING CONTACT
========================================= */

.ba-advertise .ba-contact-layout {
  grid-template-columns:
    minmax(0, .9fr)
    minmax(0, 1.1fr);

  gap: 24px;
  align-items: stretch;
}

/* Premium contact panel */

.ba-advertise .ba-contact-premium {
  position: relative;
  isolation: isolate;
  overflow: hidden;

  display: flex;
  flex-direction: column;
  justify-content: space-between;

  min-width: 0;
  padding: 36px;

  border: 1px solid rgba(96,165,250,.15);
  border-radius: 18px;

  color: #ffffff;

  background:
    radial-gradient(
      ellipse at 0% 100%,
      rgba(32,82,140,.40),
      transparent 65%
    ),
    linear-gradient(
      145deg,
      #091728,
      #102440
    );

  box-shadow:
    0 12px 40px rgba(16,36,64,.08);
}

/* Subtle decorative background */

.ba-contact-premium::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;

  background-image:
    linear-gradient(
      rgba(255,255,255,.025) 1px,
      transparent 1px
    ),
    linear-gradient(
      90deg,
      rgba(255,255,255,.025) 1px,
      transparent 1px
    );

  background-size: 50px 50px;

  mask-image: linear-gradient(
    to top,
    #000,
    transparent 80%
  );
}

/* Heading */

.ba-contact-premium-kicker {
  color: #90c5f6;
  font-size: 12px;
  font-weight: 700;
  margin-bottom: 18px;
}

.ba-contact-premium-title {
  color: #ffffff;
  font-size: clamp(30px, 3.1vw, 47px);
  font-weight: 800;
  line-height: 1.5;
}

.ba-contact-premium-title span {
  display: block;

  background: linear-gradient(
    100deg,
    #60a5fa,
    #38bdf8
  );

  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
}

.ba-contact-premium-description {
  margin-top: 18px;
  color: #bdcddd;
  font-size: 14px;
  line-height: 2;
}

/* Media kit */

.ba-media-kit {
  margin-top: 25px;
  padding-top: 24px;

  border-top:
    1px solid rgba(255,255,255,.12);
}

.ba-media-kit-heading {
  display: flex;
  align-items: center;
  gap: 13px;
}

.ba-media-kit-icon {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 48px;
  height: 48px;

  flex-shrink: 0;

  border: 1px solid rgba(96,165,250,.25);
  border-radius: 12px;

  color: #90c5f6;
  background: rgba(50,137,220,.12);
}

.ba-media-kit-label {
  display: block;
  margin-bottom: 4px;

  color: #82bdf5;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1px;
}

.ba-media-kit-heading h3 {
  color: #ffffff;
  font-size: 19px;
  font-weight: 800;
}

.ba-media-kit-description {
  color: #b5c8db;
  font-size: 13px;
  line-height: 1.9;
  margin-top: 15px;
}

/* Media kit benefits */

.ba-media-kit-list {
  display: grid;
  gap: 10px;
  margin-top: 16px;
}

.ba-media-kit-list li {
  display: flex;
  align-items: center;
  gap: 9px;

  color: #d5e3f2;
  font-size: 12px;
  font-weight: 600;
}

.ba-media-kit-list li svg {
  color: #60a5fa;
}

/* Direct contact footer */

.ba-contact-premium-footer {
  margin-top: 28px;
  padding-top: 20px;

  border-top:
    1px solid rgba(255,255,255,.12);
}

.ba-contact-premium-footer p {
  font-size: 11px;
  color: #94b0cd;
  margin-bottom: 10px;
}

.ba-contact-premium-email {
  display: inline-flex;
  align-items: center;
  gap: 10px;

  padding: 10px 15px;

  border: 1px solid rgba(255,255,255,.13);
  border-radius: 9px;

  background: rgba(255,255,255,.045);
  color: #ffffff;

  font-size: 13px;
  font-weight: 700;

  transition:
    background .25s ease,
    border-color .25s ease;
}

.ba-contact-premium-email svg {
  color: #82bdf5;
}

.ba-contact-premium-email:hover {
  background: rgba(50,137,220,.18);
  border-color: rgba(96,165,250,.45);
}

/* Form alignment */

.ba-advertise .ba-contact-form {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

/* Tablet */

@media (max-width: 1100px) {

  .ba-advertise .ba-contact-premium {
    padding: 28px;
  }

  .ba-advertise .ba-contact-layout {
    gap: 18px;
  }

}

/* Mobile and small tablets */

@media (max-width: 850px) {

  .ba-advertise .ba-contact-layout {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .ba-advertise .ba-contact-premium {
    text-align: right;
  }

}

/* Mobile */

@media (max-width: 639px) {

  .ba-advertise .ba-contact-premium {
    padding: 23px;
    border-radius: 14px;
  }

  .ba-contact-premium-kicker {
    font-size: 11px;
    margin-bottom: 12px;
  }

  .ba-contact-premium-title {
    font-size: 30px;
    line-height: 1.5;
  }

  .ba-contact-premium-description {
    font-size: 12px;
    margin-top: 13px;
  }

  .ba-media-kit {
    margin-top: 19px;
    padding-top: 18px;
  }

  .ba-media-kit-icon {
    width: 42px;
    height: 42px;
  }

  .ba-media-kit-heading h3 {
    font-size: 17px;
  }

  .ba-media-kit-description {
    font-size: 12px;
    margin-top: 11px;
  }

  .ba-media-kit-list {
    gap: 9px;
    margin-top: 12px;
  }

  .ba-media-kit-list li {
    font-size: 11px;
  }

  .ba-contact-premium-footer {
    margin-top: 20px;
    padding-top: 15px;
  }

  .ba-contact-premium-email {
    font-size: 12px;
  }

}


  /* =========================================
     SCROLL REVEAL
  ========================================= */

  @supports (animation-timeline: view()) {

    .ba-reveal {
      animation-name: baScrollReveal;
      animation-duration: 1s;
      animation-fill-mode: both;
      animation-timing-function: linear;
      animation-timeline: view();
      animation-range: entry 0% entry 85%;
    }

    @keyframes baScrollReveal {
      from {
        opacity: .65;
        transform: translateY(20px);
      }

      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  }

  /* =========================================
     TABLET
  ========================================= */

  @media (max-width: 1100px) {

    .ba-container {
      padding-inline: 28px;
    }

    .ba-hero-layout {
      gap: 25px;
      min-height: 520px;
    }

    .ba-hero-visual {
      min-height: 360px;
    }

    .ba-solutions-grid {
      gap: 15px;
    }

    .ba-solution-body {
      padding: 20px;
    }

    .ba-solution-body h3 {
      font-size: 22px;
    }

    .ba-contact-layout {
      gap: 35px;
    }

    .ba-country-list {
      grid-template-columns: repeat(2,minmax(0,1fr));
    }
  }

  @media (max-width: 850px) {

    .ba-hero-layout {
      grid-template-columns: 1fr;
      gap: 15px;
      text-align: center;
      padding-block: 45px 35px;
    }

    .ba-hero-description {
      margin-inline: auto;
    }

    .ba-hero-actions,
    .ba-hero-note {
      justify-content: center;
    }

    .ba-hero-visual {
      width: 100%;
      max-width: 520px;
      min-height: 390px;
      margin-inline: auto;
    }

    .ba-solutions-grid {
      grid-template-columns: 1fr;
      gap: 16px;
    }

    .ba-solution-card {
      display: grid;
      grid-template-columns: .8fr 1.2fr;
      align-items: stretch;
    }

    .ba-ad-preview {
      height: 100%;
      min-height: 220px;
      border-bottom: 0;
      border-inline-end: 1px solid #e0e7ef;
    }

    .ba-map-layout {
      grid-template-columns: 1fr;
      gap: 16px;
    }

    .ba-country-list {
      grid-template-columns: repeat(3,minmax(0,1fr));
    }

    .ba-contact-layout {
      grid-template-columns: 1fr;
      gap: 25px;
    }

    .ba-contact-copy {
      text-align: center;
      padding-top: 0;
    }
  }

  /* =========================================
     MOBILE
  ========================================= */

  @media (max-width: 639px) {

    .ba-container {
      padding-inline: 17px;
    }

    .ba-section {
      padding-block: 36px;
    }

    .ba-eyebrow {
      font-size: 12px;
      margin-bottom: 8px;
    }

    .ba-section-title {
      font-size: 29px;
      line-height: 1.5;
    }

    .ba-section-description {
      font-size: 13px;
      line-height: 1.95;
    }

    .ba-hero-layout {
      min-height: 0;
      padding-block: 33px 24px;
      gap: 12px;
    }

    .ba-hero-kicker {
      margin-bottom: 15px;
      font-size: 12px;
    }

    .ba-hero-title {
      font-size: clamp(29px, 8vw, 37px);
      line-height: 1.55;
    }

    .ba-hero-description {
      font-size: 13px;
      line-height: 2;
      margin-top: 15px;
    }

    .ba-hero-actions {
      margin-top: 22px;
      gap: 8px;
    }

    .ba-button {
      min-height: 46px;
      padding: 10px 15px;
      font-size: 12px;
      border-radius: 8px;
    }

    .ba-hero-note {
      margin-top: 17px;
      font-size: 10px;
      gap: 8px 13px;
    }

    .ba-hero-visual {
      min-height: 260px;
    }

    .ba-brand-panel {
      width: 72%;
      padding: 15px;
      border-radius: 17px;
    }

    .ba-glass-layer {
      width: 69%;
      border-radius: 16px;
    }

    .ba-glass-back {
      transform: translate(-18px,10px)
        rotate(-10deg);
    }

    .ba-glass-middle {
      transform: translate(15px,-13px)
        rotate(9deg);
    }

    .ba-brand-panel-top {
      font-size: 7px;
      letter-spacing: 1px;
      gap: 7px;
    }

    .ba-brand-mark {
      font-size: 8px;
      padding: 3px 5px;
    }

    .ba-panel-content {
      padding-block: 12px;
    }

    .ba-panel-eyebrow {
      font-size: 7px;
      letter-spacing: 1.4px;
    }

    .ba-panel-content strong {
      font-size: 37px;
      margin-top: 9px;
      letter-spacing: -1px;
    }

    .ba-panel-subtitle {
      font-size: 9px;
      margin-top: 9px;
    }

    .ba-panel-bottom {
      font-size: 7px;
      letter-spacing: .5px;
    }

    .ba-floating-label {
      bottom: 8%;
      font-size: 9px;
      padding: 8px 10px;
    }

    .ba-visual-coordinate {
      display: none;
    }

    .ba-orbit-two {
      display: none;
    }

    .ba-solutions-grid {
      margin-top: 24px;
      gap: 13px;
    }

    .ba-solution-card {
      grid-template-columns: 1fr;
      border-radius: 14px;
    }

    .ba-ad-preview {
      height: 145px;
      min-height: 145px;
      border-inline-end: 0;
      border-bottom: 1px solid #e0e7ef;
    }

    .ba-browser-preview {
      max-width: 240px;
      padding: 8px;
    }

    .ba-browser-banner {
      padding-block: 10px;
    }

    .ba-browser-banner strong {
      font-size: 16px;
    }

    .ba-browser-content div {
      height: 13px;
    }

    .ba-market-mini {
      max-width: 285px;
      grid-template-columns: repeat(3,1fr);
      gap: 6px;
    }

    .ba-mini-country {
      flex-direction: column;
      padding: 7px 3px;
      gap: 4px;
    }

    .ba-mini-country strong {
      font-size: 9px;
    }

    .ba-article-preview {
      max-width: 225px;
    }

    .ba-article-cover {
      height: 65px;
    }

    .ba-article-lines {
      padding: 8px;
    }

    .ba-article-lines strong {
      font-size: 10px;
      margin-bottom: 5px;
    }

    .ba-article-lines > span {
      height: 3px;
      margin-top: 4px;
    }

    .ba-solution-body {
      padding: 17px;
    }

    .ba-solution-number {
      margin-bottom: 5px;
      font-size: 10px;
    }

    .ba-solution-body h3 {
      font-size: 21px;
    }

    .ba-solution-body p {
      font-size: 12px;
      line-height: 1.9;
      margin-top: 7px;
    }

    .ba-solution-tags {
      margin-top: 12px;
      padding-top: 10px;
      gap: 7px 10px;
    }

    .ba-solution-tags span {
      font-size: 10px;
    }

    .ba-map-system {
      margin-top: 22px;
    }

    .ba-map-filters {
      width: 100%;
      flex-wrap: nowrap;
      gap: 3px;
      padding: 4px;
      margin-bottom: 14px;
    }

    .ba-map-filters label {
      flex: 1;
      flex-direction: column;
      font-size: 10px;
      gap: 2px;
      padding: 8px 3px;
    }

    .ba-map-filters label span {
      font-size: 12px;
    }

    .ba-map-stage {
      padding: 7px;
      border-radius: 12px;
    }

    .ba-map-label {
      font-size: 14px;
    }

    .ba-map-legend {
      font-size: 9px;
      gap: 7px 10px;
      padding-top: 9px;
    }

    .ba-country-group {
      padding: 12px;
      border-radius: 12px;
    }

    .ba-country-group-heading {
      margin-bottom: 8px;
      padding-bottom: 8px;
    }

    .ba-country-group-heading h3 {
      font-size: 13px;
    }

    .ba-country-list {
      grid-template-columns: repeat(3,minmax(0,1fr));
      gap: 6px 3px;
    }

    .ba-country-item {
      font-size: 10px;
      gap: 4px;
      padding: 3px;
    }

    .ba-country-flag {
      font-size: 15px;
    }

    .ba-map-disclaimer {
      font-size: 10px;
      margin-top: 12px;
    }

    .ba-contact-title {
      font-size: 31px;
    }

    .ba-contact-form {
      padding: 18px;
      border-radius: 14px;
    }

    .ba-contact-form h3 {
      font-size: 22px;
    }

    .ba-contact-email {
      margin-top: 17px;
      font-size: 13px;
    }

    .ba-contact-disclosure {
      margin-top: 23px;
      font-size: 10px;
    }

    .ba-visual-light {
      filter: blur(50px);
      animation: none;
    }
  }

  /* Very small screens */

  @media (max-width: 359px) {

    .ba-country-list {
      grid-template-columns: repeat(2,minmax(0,1fr));
    }

    .ba-hero-title {
      font-size: 28px;
    }
  }

  /* =========================================
     ACCESSIBILITY
  ========================================= */

  @media (prefers-reduced-motion: reduce) {

    .ba-advertise *,
    .ba-advertise *::before,
    .ba-advertise *::after {
      animation: none !important;
      transition: none !important;
    }
  }

  
  @media (hover: none) {

    .ba-brand-panel:hover,
    .ba-solution-card:hover {
      transform: none;
    }
  }

/* =========================================
   MOBILE - ADVERTISING CARD CONTENT ORDER
========================================= */

@media (max-width: 639px) {

  :is(.ba-advertise, .ba-advertise-en) .ba-solution-card {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 0;
    align-items: stretch;
  }

  :is(.ba-advertise, .ba-advertise-en) .ba-solution-body {
    display: contents;
  }

  :is(.ba-advertise, .ba-advertise-en) .ba-solution-number {
    grid-row: 1;
    margin: 16px 17px 4px;
    font-size: 11px;
  }

  :is(.ba-advertise, .ba-advertise-en) .ba-solution-body h3 {
    grid-row: 2;
    margin: 0 17px;
    font-size: 21px;
  }

  :is(.ba-advertise, .ba-advertise-en) .ba-solution-body p {
    grid-row: 3;
    margin: 8px 17px 16px;
    font-size: 12px;
    line-height: 1.9;
  }

  :is(.ba-advertise, .ba-advertise-en) .ba-ad-preview {
    grid-row: 4;
    width: 100%;
    height: 145px;
    min-height: 145px;

    border-top: 1px solid #e9edf2;
    border-bottom: 1px solid #e9edf2;
    border-inline-end: 0;
  }

  :is(.ba-advertise, .ba-advertise-en) .ba-solution-tags {
    grid-row: 5;

    margin: 0;
    padding: 12px 17px;

    border-top: 0;
    gap: 7px 10px;
  }

  :is(.ba-advertise, .ba-advertise-en) .ba-solution-tags span {
    font-size: 10px;
  }

}

`;



/* =========================================================
   MAIN ADVERTISING PAGE
========================================================= */

export default function AdvertisePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/advertise#webpage`,
    url: `${SITE_URL}/advertise`,
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    inLanguage: "ar",

    publisher: {
      "@type": "Organization",
      name: "Broker Alarab",
      url: SITE_URL,
      email: "info@brokeralarab.com",
    },
  };

  return (
    <main
      dir="rtl"
      className="ba-advertise overflow-hidden"
    >

      <style>
        {PAGE_STYLES}
      </style>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            structuredData
          ).replace(/</g, "\\u003c"),
        }}
      />

      {/* =================================================
          01. HERO
      ================================================== */}

      <section className="ba-hero">

        <div className="ba-container ba-hero-layout">

          {/* Hero content */}

          <div>

            <p className="ba-hero-kicker ba-entry">

              الإعلانات على بروكر العرب

            </p>

            <h1 className="ba-hero-title ba-entry">

              <span>
                علامتك التجارية.
              </span>

              <span className="ba-gradient-text">
                أمام الجمهور المناسب.
              </span>

            </h1>

            <p className="ba-hero-description ba-entry ba-entry-two">

              فرص إعلانية متخصصة للعلامات التجارية
              في صناعة التداول والأسواق المالية.
              كن حاضراً عندما يبحث المتداولون
              ويقارنون ويختارون خدماتهم المالية.

            </p>

            <div className="ba-hero-actions ba-entry ba-entry-three">

              <a
                href="#advertising-contact"
                className="ba-button ba-button-primary"
              >

                اطلب الدليل الإعلاني

                <Arrow />

              </a>

              <a
                href="#advertising-solutions"
                className="ba-button ba-button-secondary"
              >

                استكشف فرص الإعلان

              </a>

            </div>

            <div className="ba-hero-note ba-entry ba-entry-three">

              <span>
                محتوى مالي متخصص
              </span>

              <span>
                إعلانات باللغتين
              </span>

              <span>
                استهداف جغرافي
              </span>

            </div>

          </div>

          

        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" />

      </section>

      {/* =================================================
          02. ADVERTISING SOLUTIONS
      ================================================== */}

      <section
        id="advertising-solutions"
        className="ba-section scroll-mt-24 bg-white"
      >

        <div className="ba-container">

          <div className="ba-reveal mx-auto max-w-[850px] text-center">

            <p className="ba-eyebrow">

              فرص الإعلان

            </p>

            <h2 className="ba-section-title">

              حضور إعلاني يتجاوز الظهور

            </h2>

            <p className="ba-section-description mx-auto mt-3 max-w-[720px]">

              اختر الطريقة الأنسب لتقديم
              علامتك التجارية ضمن البيئة
              المالية المتخصصة لبروكر العرب.

            </p>

          </div>

          <div className="ba-solutions-grid">

            {AD_SOLUTIONS.map((solution) => (

              <article
                key={solution.type}
                className="ba-solution-card ba-reveal"
              >

                <AdvertisingVisual
                  type={solution.type}
                />

                <div className="ba-solution-body">

                  <span
                    dir="ltr"
                    className="ba-solution-number"
                  >

                    {solution.number}

                  </span>

                  <h3>

                    {solution.title}

                  </h3>

                  <p>

                    {solution.description}

                  </p>

                  <div className="ba-solution-tags">

                    {solution.tags.map((tag) => (

                      <span key={tag}>

                        {tag}

                      </span>

                    ))}

                  </div>

                </div>

              </article>

            ))}

          </div>

          

          {/* Platform value */}

          <div className="ba-reveal mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-7 text-center sm:mt-10 lg:flex-row lg:text-right">

            <div>

              <h3 className="text-xl font-extrabold text-[#102440] sm:text-2xl">

                جمهور متخصص، وسياق إعلاني مناسب.

              </h3>

              <p className="mt-2 max-w-[760px] text-sm leading-8 text-slate-500">

                تجمع المنصة بين تقييمات الوسطاء
                ومقارنات الحسابات والمحتوى المالي
                وأدوات التداول في تجربة واحدة.

              </p>

            </div>

            <a
              href="#advertising-contact"
              className="inline-flex shrink-0 items-center gap-3 text-sm font-bold text-[#20528c] transition hover:text-[#3289dc]"
            >

              ناقش حملتك الإعلانية معنا

              <Arrow />

            </a>

          </div>

        </div>

      </section>

      {/* =================================================
          03. GEOGRAPHIC COVERAGE
      ================================================== */}

      <section className="ba-section ba-geography">

        <div className="ba-container">

          <div className="ba-reveal mx-auto max-w-[900px] text-center">

            <p className="ba-eyebrow">

              الأسواق التي نغطيها

            </p>

            <h2 className="ba-section-title">

              {MARKETS.length} سوقاً.

              <span className="text-[#20528c]">

                {" "}فرص إعلانية متعددة.

              </span>

            </h2>

            <p className="ba-section-description mx-auto mt-3 max-w-[760px]">

              تغطية متخصصة للأسواق العربية
              والدولية، مع فرص إعلانية تتوافق
              مع الأسواق ذات الأولوية
              لعلامتك التجارية.

            </p>

          </div>

          <div className="ba-reveal">

            <InteractiveMap />

          </div>

        </div>

      </section>

      {/* =================================================
          04. ADVERTISING CONTACT
      ================================================== */}

      <section
        id="advertising-contact"
        className="ba-section scroll-mt-24 bg-white"
      >

        <div className="ba-container">

          <div className="ba-contact-layout">

            {/* Contact information */}

            
<div className="ba-contact-copy ba-reveal ba-contact-premium">

  <div className="ba-contact-premium-content">

    <p className="ba-contact-premium-kicker">
      تواصل مع فريق الإعلانات
    </p>

    <h2 className="ba-contact-premium-title">
      حملتك الإعلانية
      <span>تبدأ من هنا</span>
    </h2>

    <p className="ba-contact-premium-description">
      أخبرنا عن أهدافك التسويقية والأسواق التي ترغب
      في الوصول إليها، ودعنا نساعدك في اختيار الفرص
      الإعلانية المناسبة لعلامتك التجارية.
    </p>

    {/* Advertising Media Kit */}

    <div className="ba-media-kit">

      <div className="ba-media-kit-heading">

        <div className="ba-media-kit-icon">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6"
            aria-hidden="true"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
            <path d="M14 2v6h6M8 13h8M8 17h8" />
          </svg>
        </div>

        <div>
          <span className="ba-media-kit-label">
            ADVERTISING MEDIA KIT
          </span>

          <h3>
            اطلب الدليل الإعلاني
          </h3>
        </div>

      </div>

      <p className="ba-media-kit-description">
        تعرف على الفرص الإعلانية المتاحة
        واحصل على تفاصيل تناسب احتياجاتك.
      </p>

      <ul className="ba-media-kit-list">

        {[
          "المواضع والخيارات الإعلانية",
          "الأسواق والتصنيفات المستهدفة",
          "العروض الإعلانية المخصصة",
        ].map((item) => (

          <li key={item}>

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 shrink-0"
              aria-hidden="true"
            >
              <path d="m5 12 4 4L19 6" />
            </svg>

            <span>{item}</span>

          </li>

        ))}

      </ul>

    </div>

  </div>

  {/* Direct advertising contact */}

  <div className="ba-contact-premium-footer">

    <p>للتواصل المباشر</p>

    <a
      href="mailto:info@brokeralarab.com?subject=Advertising%20Enquiry"
      className="ba-contact-premium-email"
      dir="ltr"
    >
      <MailIcon />

      info@brokeralarab.com

    </a>

  </div>

</div>


            {/* Existing contact system */}

            <div className="ba-contact-form ba-reveal">

              <div className="mb-6">

                <h3>

                  أرسل طلبك الإعلاني

                </h3>

                <p className="mt-2 text-sm leading-7 text-slate-500">

                  املأ بياناتك وسيتواصل معك
                  فريق الإعلانات.

                </p>

              </div>

              <ContactForm lang="ar" mode="advertising" />

            </div>

          </div>

          <p className="ba-contact-disclosure">

            تخضع الإعلانات والمحتويات المدعومة
            لسياسات الإفصاح الإعلاني والمتطلبات
            التنظيمية ذات الصلة. تبقى جميع
            الأنشطة الإعلانية منفصلة عن
            منهجية بروكر العرب المستقلة في
            تقييم شركات التداول وترتيبها التحريري.

          </p>

        </div>

      </section>

    </main>
  );
}
