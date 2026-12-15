
import type { Metadata } from "next";

import { geoEquirectangular, geoPath } from "d3-geo";
import { feature } from "topojson-client";

import type {
  Topology,
  GeometryCollection,
} from "topojson-specification";

import worldAtlas from "world-atlas/countries-50m.json";

import ContactForm from "../../components/ContactForm";

/* =========================================================
   SEO
========================================================= */

const SITE_URL = "https://brokeralarab.com";

const PAGE_TITLE = "Advertise With Us";

const PAGE_DESCRIPTION =
  "Explore advertising opportunities on Broker Alarab, including display advertising, geographic targeting and sponsored financial content in Arabic and English.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,

  alternates: {
    canonical: `${SITE_URL}/en/advertise`,

    languages: {
      ar: `${SITE_URL}/advertise`,
      en: `${SITE_URL}/en/advertise`,
      "x-default": `${SITE_URL}/advertise`,
    },
  },

  openGraph: {
    title: "Advertise With Us | Broker Alarab",
    description: PAGE_DESCRIPTION,
    url: `${SITE_URL}/en/advertise`,
    siteName: "Broker Alarab",
    locale: "en_US",
    alternateLocale: ["ar_AR"],
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "Advertise With Us | Broker Alarab",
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
    name: "Saudi Arabia",
    flag: "🇸🇦",
    region: "arab",
    coordinates: [45, 24],
    label: true,
  },
  {
    id: "414",
    name: "Kuwait",
    flag: "🇰🇼",
    region: "arab",
    coordinates: [47.5, 29.3],
  },
  {
    id: "784",
    name: "UAE",
    flag: "🇦🇪",
    region: "arab",
    coordinates: [54.4, 24],
  },
  {
    id: "634",
    name: "Qatar",
    flag: "🇶🇦",
    region: "arab",
    coordinates: [51.2, 25.3],
  },
  {
    id: "512",
    name: "Oman",
    flag: "🇴🇲",
    region: "arab",
    coordinates: [57, 21],
  },
  {
    id: "048",
    name: "Bahrain",
    flag: "🇧🇭",
    region: "arab",
    coordinates: [50.55, 26.05],
  },
  {
    id: "818",
    name: "Egypt",
    flag: "🇪🇬",
    region: "arab",
    coordinates: [30, 26],
    label: true,
  },
  {
    id: "400",
    name: "Jordan",
    flag: "🇯🇴",
    region: "arab",
    coordinates: [36, 31],
  },
  {
    id: "368",
    name: "Iraq",
    flag: "🇮🇶",
    region: "arab",
    coordinates: [43, 33],
  },
  {
    id: "422",
    name: "Lebanon",
    flag: "🇱🇧",
    region: "arab",
    coordinates: [35.8, 33.9],
  },
  {
    id: "012",
    name: "Algeria",
    flag: "🇩🇿",
    region: "arab",
    coordinates: [2.6, 28],
    label: true,
  },
  {
    id: "434",
    name: "Libya",
    flag: "🇱🇾",
    region: "arab",
    coordinates: [18, 27],
  },
  {
    id: "275",
    name: "Palestine",
    flag: "🇵🇸",
    region: "arab",
    coordinates: [35.2, 31.9],
  },
  {
    id: "760",
    name: "Syria",
    flag: "🇸🇾",
    region: "arab",
    coordinates: [38, 35],
  },
  {
    id: "887",
    name: "Yemen",
    flag: "🇾🇪",
    region: "arab",
    coordinates: [48, 15.5],
  },

  /* International markets */

  {
    id: "826",
    name: "United Kingdom",
    flag: "🇬🇧",
    region: "international",
    coordinates: [-3, 55],
    label: true,
  },
  {
    id: "036",
    name: "Australia",
    flag: "🇦🇺",
    region: "international",
    coordinates: [134, -25],
    label: true,
  },
  {
    id: "360",
    name: "Indonesia",
    flag: "🇮🇩",
    region: "international",
    coordinates: [117, -3],
    label: true,
  },
  {
    id: "458",
    name: "Malaysia",
    flag: "🇲🇾",
    region: "international",
    coordinates: [102, 4],
  },
  {
    id: "764",
    name: "Thailand",
    flag: "🇹🇭",
    region: "international",
    coordinates: [101, 15],
    label: true,
  },
  {
    id: "704",
    name: "Vietnam",
    flag: "🇻🇳",
    region: "international",
    coordinates: [108, 16],
  },
  {
    id: "608",
    name: "Philippines",
    flag: "🇵🇭",
    region: "international",
    coordinates: [122, 12],
  },
  {
    id: "702",
    name: "Singapore",
    flag: "🇸🇬",
    region: "international",
    coordinates: [103.8, 1.35],
  },
  {
    id: "710",
    name: "South Africa",
    flag: "🇿🇦",
    region: "international",
    coordinates: [25, -29],
    label: true,
  },
  {
    id: "404",
    name: "Kenya",
    flag: "🇰🇪",
    region: "international",
    coordinates: [38, 0.5],
  },
  {
    id: "566",
    name: "Nigeria",
    flag: "🇳🇬",
    region: "international",
    coordinates: [8, 9],
    label: true,
  },
  {
    id: "288",
    name: "Ghana",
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
      <path d="M5 12h14m-7-7 7 7-7 7" />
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

function DocumentIcon() {
  return (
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
  );
}

function CheckIcon() {
  return (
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
  );
}

/* =========================================================
   ADVERTISING OPPORTUNITIES
========================================================= */

const AD_SOLUTIONS = [
  {
    number: "01",
    type: "display",
    title: "Display Advertising",

    description:
      "Strengthen your brand presence through premium advertising placements across selected pages and sections of our platform.",

    tags: [
      "Banner Advertising",
      "Featured Visibility",
      "Sponsorships",
    ],
  },
  {
    number: "02",
    type: "markets",
    title: "Targeted Advertising",

    description:
      "Tailor your advertising campaign to geographic markets and trading categories most relevant to your products and services.",

    tags: [
      "Geographic Targeting",
      "Category Targeting",
      "Country Pages",
    ],
  },
  {
    number: "03",
    type: "content",
    title: "Sponsored Content",

    description:
      "Introduce your brand through sponsored articles and specialized financial content published in Arabic or English.",

    tags: [
      "Sponsored Articles",
      "Financial Content",
      "Bilingual Publishing",
    ],
  },
] as const;

type SolutionType =
  (typeof AD_SOLUTIONS)[number]["type"];

/* =========================================================
   ADVERTISING VISUALS
========================================================= */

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

            <div className="text-[48px] font-extrabold leading-none text-[#102440] sm:text-[68px]">
              {MARKETS.length}
            </div>

            <div className="mt-3 text-xs font-bold text-[#20528c] sm:text-sm">
              Geographic Markets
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
            Sponsored Content
          </span>

        </div>

        <div className="ba-article-lines">

          <strong>
            Your Brand in Financial Content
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
   UNIFIED GEOGRAPHIC COVERAGE
========================================================= */

type CoverageMode =
  | "all"
  | "arab"
  | "international";

type CoverageLabel = {
  x: number;
  y: number;
  anchor?: "start" | "middle" | "end";
};

/* =========================================================
   ARAB MARKETS - LABEL POSITIONS
========================================================= */

const ARAB_COVERAGE_LABELS: Record<
  string,
  CoverageLabel
> = {
  "012": { x: 155, y: 280 },
  "434": { x: 328, y: 288 },
  "818": { x: 445, y: 300 },
  "682": { x: 620, y: 325 },
  "887": { x: 650, y: 415 },
  "512": { x: 795, y: 355 },

  "368": { x: 650, y: 130 },
  "760": { x: 545, y: 110 },

  "422": {
    x: 445,
    y: 135,
    anchor: "end",
  },

  "275": {
    x: 425,
    y: 185,
    anchor: "end",
  },

  "400": {
    x: 455,
    y: 225,
    anchor: "end",
  },

  "414": {
    x: 725,
    y: 170,
    anchor: "start",
  },

  "048": {
    x: 830,
    y: 210,
    anchor: "start",
  },

  "634": {
    x: 830,
    y: 248,
    anchor: "start",
  },

  "784": {
    x: 855,
    y: 290,
    anchor: "start",
  },
};

/* =========================================================
   ALL MARKETS - LABEL POSITIONS
========================================================= */

const GLOBAL_COVERAGE_LABELS: Record<
  string,
  CoverageLabel
> = {
  /* Middle East and North Africa */

  "012": { x: 235, y: 166 },
  "434": { x: 325, y: 235 },
  "818": { x: 382, y: 268 },
  "682": { x: 475, y: 228 },
  "887": { x: 525, y: 305 },
  "512": { x: 625, y: 282 },

  "368": { x: 520, y: 112 },
  "760": { x: 455, y: 85 },

  "422": { x: 355, y: 105 },
  "275": { x: 345, y: 137 },
  "400": { x: 370, y: 168 },

  "414": { x: 595, y: 142 },
  "048": { x: 635, y: 178 },
  "634": { x: 645, y: 213 },
  "784": { x: 645, y: 246 },

  /* Europe */

  "826": { x: 225, y: 72 },

  /* Africa */

  "288": { x: 180, y: 335 },
  "566": { x: 310, y: 332 },
  "404": { x: 465, y: 390 },
  "710": { x: 382, y: 548 },

  /* Southeast Asia */

  "764": { x: 748, y: 225 },
  "704": { x: 860, y: 218 },
  "608": { x: 990, y: 260 },

  "458": { x: 750, y: 310 },
  "702": { x: 745, y: 365 },
  "360": { x: 925, y: 405 },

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
  "826": { x: 225, y: 85 },

  "288": { x: 175, y: 330 },
  "566": { x: 325, y: 330 },
  "404": { x: 485, y: 385 },
  "710": { x: 382, y: 548 },

  "764": { x: 750, y: 220 },
  "704": { x: 865, y: 215 },
  "608": { x: 995, y: 260 },

  "458": { x: 735, y: 305 },
  "702": { x: 745, y: 370 },
  "360": { x: 925, y: 405 },

  "036": { x: 1000, y: 530 },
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

      title: "Arab Markets Map",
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

      title: "International Markets Map",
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

    title: "All Markets Map",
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
    config.markets.map(
      (market) => Number(market.id)
    )
  );

  const projection = geoEquirectangular()
    .center(config.center)
    .scale(
      (config.pixelsPerDegree * 180) / Math.PI
    )
    .translate(config.translate)
    .clipExtent([
      [0, 0],
      [config.width, config.height],
    ]);

  const mapPath = geoPath(projection);

  const arabGradient =
    `en-coverage-arab-${mode}`;

  const internationalGradient =
    `en-coverage-int-${mode}`;

  const waterGradient =
    `en-coverage-water-${mode}`;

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

        {/* Real geographic country boundaries */}

        {countries.features.map(
          (country, index) => {
            const countryId = Number(country.id);

            if (countryId === 10) return null;

            const market =
              MARKET_LOOKUP.get(countryId);

            const isActive =
              activeIds.has(countryId);

            const d = mapPath(country);

            if (!d) return null;

            let fill = "#dce5ee";

            if (
              isActive &&
              market?.region === "arab"
            ) {
              fill = `url(#${arabGradient})`;
            }

            if (
              isActive &&
              market?.region === "international"
            ) {
              fill =
                `url(#${internationalGradient})`;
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
                    (
                      country.properties as {
                        name?: string;
                      }
                    )?.name ||
                    ""}
                </title>
              </path>
            );
          }
        )}

        {/* Label connector lines */}

        {config.markets.map((market) => {
          const point =
            projection(market.coordinates);

          const label =
            config.labels[market.id];

          if (!point || !label) return null;

          const [x, y] = point;

          const anchor =
            label.anchor || "middle";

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
              strokeWidth={
                mode === "arab" ? 1.2 : 1
              }
              strokeOpacity=".85"
              pointerEvents="none"
            />
          );
        })}

        {/* Country markers */}

        {config.markets.map((market) => {
          const point =
            projection(market.coordinates);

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

        {/* Country names */}

        {config.markets.map((market) => {
          const label =
            config.labels[market.id];

          if (!label) return null;

          return (
            <text
              key={`${mode}-label-${market.id}`}
              x={label.x}
              y={label.y}
              textAnchor={
                label.anchor || "middle"
              }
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

          <h3>
            {title}
          </h3>

        </div>

        <strong>
          {markets.length}
        </strong>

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

            <span>
              {market.name}
            </span>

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
        Arab Markets
      </span>

      <span className="ba-coverage-legend-international">
        <i className="ba-coverage-dot-international" />
        International Markets
      </span>

      <span>
        <i className="ba-coverage-dot-other" />
        Other Countries
      </span>

    </div>
  );
}

/* =========================================================
   INTERACTIVE GEOGRAPHIC COVERAGE
========================================================= */

function InteractiveMap() {
  return (
    <div className="ba-coverage-system">

      {/* Native radio filters */}

      <input
        type="radio"
        name="ba-en-map-region"
        id="ba-en-region-all"
        className="ba-coverage-filter-input"
        defaultChecked
        aria-label="All Markets"
      />

      <input
        type="radio"
        name="ba-en-map-region"
        id="ba-en-region-arab"
        className="ba-coverage-filter-input"
        aria-label="Arab Markets"
      />

      <input
        type="radio"
        name="ba-en-map-region"
        id="ba-en-region-international"
        className="ba-coverage-filter-input"
        aria-label="International Markets"
      />

      {/* Filter tabs */}

      <div className="ba-coverage-filters">

        <label htmlFor="ba-en-region-all">

          All Markets

          <strong>
            {MARKETS.length}
          </strong>

        </label>

        <label htmlFor="ba-en-region-arab">

          Arab Markets

          <strong>
            {ARAB_MARKETS.length}
          </strong>

        </label>

        <label htmlFor="ba-en-region-international">

          International Markets

          <strong>
            {INTERNATIONAL_MARKETS.length}
          </strong>

        </label>

      </div>

      {/* Maps and directories */}

      <div className="ba-coverage-layout">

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

            Scroll horizontally to explore
            all countries.

          </p>

        </div>

        <div className="ba-coverage-directory">

          <CoverageDirectory
            region="arab"
            markets={ARAB_MARKETS}
            title="Arab Markets"
          />

          <CoverageDirectory
            region="international"
            markets={INTERNATIONAL_MARKETS}
            title="International Markets"
          />

        </div>

      </div>

      <p className="ba-coverage-disclaimer">

        The map represents the geographic
        coverage of our content and country pages,
        not audience size or traffic distribution.

      </p>

    </div>
  );
}

/* =========================================================
   PAGE STYLES
========================================================= */

const PAGE_STYLES = `

/* =========================================
   GLOBAL PAGE SETTINGS
========================================= */

.ba-advertise-en {
  --ba-navy: #102440;
  --ba-dark: #091728;
  --ba-blue: #20528c;
  --ba-sky: #3289dc;
  --ba-cyan: #38bdf8;
  --ba-text: #102440;
  --ba-muted: #64748b;
  --ba-border: #e0e7ef;

  font-family: inherit;
  color: var(--ba-text);
  background: #ffffff;
  direction: ltr;
}

.ba-advertise-en button,
.ba-advertise-en input,
.ba-advertise-en select,
.ba-advertise-en textarea {
  font-family: inherit;
}

.ba-advertise-en .ba-container {
  width: 100%;
  max-width: 1520px;
  margin-inline: auto;
  padding-inline: 40px;
}

.ba-advertise-en .ba-section {
  padding-block: 76px;
}

.ba-advertise-en .ba-eyebrow {
  color: var(--ba-blue);
  font-size: 13px;
  font-weight: 700;
  margin-bottom: 12px;
}

.ba-advertise-en .ba-section-title {
  font-size: clamp(29px, 3.7vw, 52px);
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: -.6px;
}

.ba-advertise-en .ba-section-description {
  color: var(--ba-muted);
  font-size: 16px;
  line-height: 1.85;
}

/* =========================================
   HERO
========================================= */

.ba-advertise-en .ba-hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  color: #ffffff;
  background: #091728;
}

.ba-advertise-en .ba-hero::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -2;

  background:
    radial-gradient(
      ellipse at 15% 45%,
      rgba(30,86,158,.30),
      transparent 48%
    ),
    radial-gradient(
      ellipse at 90% 0%,
      rgba(14,116,144,.13),
      transparent 45%
    );
}

.ba-advertise-en .ba-hero::after {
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

.ba-advertise-en .ba-hero-layout {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  min-height: 590px;
  padding-block: 80px;
  text-align: center;
}

.ba-advertise-en .ba-hero-layout > div {
  width: 100%;
  max-width: 1100px;
}

.ba-advertise-en .ba-hero-kicker {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  gap: 9px;
  margin-bottom: 25px;

  color: #90c5f6;
  font-size: 13px;
  font-weight: 700;
}

.ba-advertise-en .ba-hero-kicker::before {
  content: "";
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #38bdf8;
}

.ba-advertise-en .ba-hero-title {
  font-size: clamp(40px, 5vw, 78px);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -1.5px;
  text-align: center;
}

.ba-advertise-en .ba-hero-title > span {
  display: block;
}

.ba-advertise-en .ba-gradient-text {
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

  animation: baEnGradient 4.5s ease both;
}

@keyframes baEnGradient {
  from {
    background-position: 100% center;
  }

  to {
    background-position: 0% center;
  }
}

.ba-advertise-en .ba-hero-description {
  max-width: 780px;
  margin: 25px auto 0;

  font-size: 18px;
  line-height: 1.8;
  text-align: center;
  color: #bdcddd;
}

.ba-advertise-en .ba-hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;

  gap: 13px;
  margin-top: 35px;
}

.ba-advertise-en .ba-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  gap: 12px;
  min-height: 56px;
  padding: 12px 30px;

  border-radius: 50px;

  font-size: 14px;
  font-weight: 700;

  transition:
    transform .25s ease,
    background .25s ease,
    box-shadow .25s ease;
}

.ba-advertise-en .ba-button-primary {
  background: #ffffff;
  color: #102440;
}

.ba-advertise-en .ba-button-primary:hover {
  background: #e9f4ff;
  box-shadow: 0 10px 30px rgba(0,0,0,.18);
  transform: translateY(-2px);
}

.ba-advertise-en .ba-button-secondary {
  color: #d5e6f7;
  border: 1px solid rgba(255,255,255,.18);
  background: rgba(255,255,255,.035);
}

.ba-advertise-en .ba-button-secondary:hover {
  background: rgba(255,255,255,.09);
}

.ba-advertise-en .ba-button:focus-visible {
  outline: 2px solid #60a5fa;
  outline-offset: 4px;
}

.ba-advertise-en .ba-hero-note {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;

  gap: 8px 20px;
  margin-top: 30px;

  color: #9eb4ca;
  font-size: 12px;
  font-weight: 600;
}

.ba-advertise-en .ba-hero-note > span {
  display: flex;
  align-items: center;
  gap: 7px;
}

.ba-advertise-en .ba-hero-note > span::before {
  content: "✓";
  color: #60a5fa;
}

/* =========================================
   ENTRY ANIMATIONS
========================================= */

.ba-advertise-en .ba-entry {
  animation:
    baEnEntry .85s
    cubic-bezier(.2,.8,.2,1)
    both;
}

.ba-advertise-en .ba-entry-two {
  animation-delay: .15s;
}

.ba-advertise-en .ba-entry-three {
  animation-delay: .3s;
}

@keyframes baEnEntry {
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

.ba-advertise-en .ba-solutions-grid {
  display: grid;
  grid-template-columns:
    repeat(3, minmax(0,1fr));

  gap: 26px;
  margin-top: 36px;
}

.ba-advertise-en .ba-solution-card {
  position: relative;
  min-width: 0;

  display: flex;
  flex-direction: column;

  border: 1px solid #e0e7ef;
  border-radius: 18px;
  overflow: hidden;
  background: #ffffff;

  transition:
    border-color .3s,
    box-shadow .3s,
    transform .3s;
}

.ba-advertise-en .ba-solution-card:hover {
  border-color: #a9c7e8;

  box-shadow:
    0 18px 44px rgba(16,36,64,.08);

  transform: translateY(-5px);
}

.ba-advertise-en .ba-solution-body {
  display: flex;
  flex-direction: column;
  flex: 1;

  padding: 25px;
}

.ba-advertise-en .ba-solution-number {
  display: inline-block;

  font-size: 12px;
  font-weight: 800;
  color: #3289dc;

  margin-bottom: 12px;
}

.ba-advertise-en .ba-solution-body h3 {
  font-size: 25px;
  font-weight: 800;
  color: #102440;
  line-height: 1.4;
}

.ba-advertise-en .ba-solution-body p {
  flex: 1;

  margin-top: 12px;

  color: #64748b;
  font-size: 14px;
  line-height: 1.85;
}

.ba-advertise-en .ba-solution-tags {
  margin-top: 19px;
  padding-top: 15px;

  border-top: 1px solid #e9edf2;

  display: flex;
  flex-wrap: wrap;
  gap: 8px 12px;
}

.ba-advertise-en .ba-solution-tags span {
  font-size: 11px;
  font-weight: 600;
  color: #20528c;
}

/* =========================================
   ADVERTISING CARD VISUALS
========================================= */

.ba-advertise-en .ba-ad-preview {
  position: relative;
  height: 220px;
  flex-shrink: 0;

  overflow: hidden;

  display: flex;
  align-items: center;
  justify-content: center;

  border-bottom: 1px solid #e0e7ef;
}

.ba-advertise-en .ba-preview-display {
  background:
    radial-gradient(
      ellipse at 50% 100%,
      #d2e7ff,
      transparent 80%
    ),
    #edf4fc;
}

.ba-advertise-en .ba-browser-preview {
  width: 78%;
  padding: 11px;

  border: 1px solid #c2d4e8;
  border-radius: 12px;

  background: #ffffff;

  box-shadow:
    0 20px 35px rgba(16,36,64,.10);

  transition: transform .5s ease;
}

.ba-advertise-en
.ba-solution-card:hover
.ba-browser-preview {
  transform: scale(1.04);
}

.ba-advertise-en .ba-browser-toolbar {
  display: flex;
  align-items: center;

  gap: 4px;
  padding-bottom: 9px;
}

.ba-advertise-en .ba-browser-toolbar > span {
  width: 5px;
  height: 5px;
  border-radius: 50%;

  background: #b1c4d8;
}

.ba-advertise-en .ba-browser-toolbar small {
  margin-left: auto;

  color: #8294a9;
  font-size: 8px;
}

.ba-advertise-en .ba-browser-banner {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  gap: 7px;
  padding: 17px 8px;

  border-radius: 6px;

  background:
    linear-gradient(
      125deg,
      #102440,
      #245b97
    );

  color: #ffffff;
}

.ba-advertise-en .ba-browser-banner small {
  color: #b1d1ef;
  font-size: 7px;
  letter-spacing: 1.6px;
}

.ba-advertise-en .ba-browser-banner strong {
  font-size: 20px;
  font-weight: 800;
}

.ba-advertise-en .ba-browser-content {
  display: grid;
  grid-template-columns: repeat(3,1fr);

  gap: 5px;
  margin-top: 9px;
}

.ba-advertise-en .ba-browser-content div {
  height: 22px;
  border-radius: 4px;
  background: #edf2f8;
}

.ba-advertise-en .ba-preview-markets {
  background: #f3f7fc;
}

.ba-advertise-en .ba-preview-content {
  background: #eef3f8;
}

.ba-advertise-en .ba-article-preview {
  width: 72%;
  max-width: 290px;

  background: #ffffff;

  border: 1px solid #d6e2ef;
  border-radius: 11px;

  overflow: hidden;

  box-shadow:
    0 15px 30px rgba(16,36,64,.10);

  transition: transform .5s ease;
}

.ba-advertise-en
.ba-solution-card:hover
.ba-article-preview {
  transform: scale(1.04);
}

.ba-advertise-en .ba-article-cover {
  position: relative;
  height: 90px;

  background: #102440;
  overflow: hidden;
}

.ba-advertise-en .ba-article-cover > span {
  position: absolute;
  inset-inline-start: 10px;
  top: 10px;

  padding: 4px 8px;
  border-radius: 4px;

  background: #20528c;
  color: #ffffff;

  font-size: 9px;
  font-weight: 700;
}

.ba-advertise-en .ba-article-lines {
  padding: 12px;
}

.ba-advertise-en .ba-article-lines strong {
  display: block;

  color: #102440;

  font-size: 12px;
  font-weight: 800;

  margin-bottom: 10px;
}

.ba-advertise-en .ba-article-lines > span {
  display: block;

  height: 4px;
  margin-top: 6px;

  background: #dbe4ef;
  border-radius: 3px;
}

.ba-advertise-en
.ba-article-lines > span:last-child {
  width: 70%;
}

/* =========================================
   GEOGRAPHIC COVERAGE
========================================= */

.ba-advertise-en .ba-geography {
  background: #f5f8fc;
  border-block: 1px solid #e0e7ef;
}

.ba-advertise-en .ba-coverage-system {
  position: relative;
  margin-top: 32px;
}

/* =========================================
   COVERAGE FILTERS
========================================= */

.ba-advertise-en .ba-coverage-filter-input {
  position: absolute;

  width: 1px;
  height: 1px;

  overflow: hidden;
  clip-path: inset(50%);
}

.ba-advertise-en .ba-coverage-filters {
  display: flex;
  align-items: center;
  justify-content: center;

  width: fit-content;
  max-width: 100%;

  margin: 0 auto 28px;
  padding: 5px;
  gap: 5px;

  border: 1px solid #dce5f0;
  border-radius: 12px;

  background: #e7eef7;
}

.ba-advertise-en .ba-coverage-filters label {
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

.ba-advertise-en
.ba-coverage-filters label:hover {
  background: rgba(255,255,255,.55);
}

.ba-advertise-en
.ba-coverage-filters label strong {
  font-size: 11px;
  font-weight: 800;
  opacity: .85;
}

/* Selected filters */

#ba-en-region-all:checked
  ~ .ba-coverage-filters
  label[for="ba-en-region-all"],

#ba-en-region-arab:checked
  ~ .ba-coverage-filters
  label[for="ba-en-region-arab"],

#ba-en-region-international:checked
  ~ .ba-coverage-filters
  label[for="ba-en-region-international"] {

  background: #ffffff;
  color: #102440;

  box-shadow:
    0 3px 12px rgba(16,36,64,.08);
}

/* Keyboard accessibility */

#ba-en-region-all:focus-visible
  ~ .ba-coverage-filters
  label[for="ba-en-region-all"],

#ba-en-region-arab:focus-visible
  ~ .ba-coverage-filters
  label[for="ba-en-region-arab"],

#ba-en-region-international:focus-visible
  ~ .ba-coverage-filters
  label[for="ba-en-region-international"] {

  outline: 2px solid #3289dc;
  outline-offset: 2px;
}

/* =========================================
   SHARED MAP LAYOUT
========================================= */

.ba-advertise-en .ba-coverage-layout {
  display: grid;

  grid-template-columns:
    minmax(0,1.85fr)
    minmax(0,1fr);

  gap: 24px;
  align-items: stretch;
}

.ba-advertise-en .ba-coverage-stage {
  min-width: 0;
  padding: 14px;

  background: #ffffff;

  border: 1px solid #dce5ee;
  border-radius: 20px;

  box-shadow:
    0 10px 35px rgba(16,36,64,.035);
}

.ba-advertise-en .ba-coverage-view {
  display: none;
  width: 100%;
}

.ba-advertise-en .ba-coverage-scroll {
  width: 100%;

  overflow: hidden;
  border-radius: 13px;
}

.ba-advertise-en
.ba-coverage-scroll:focus-visible {
  outline: 2px solid #3289dc;
  outline-offset: 3px;
}

.ba-advertise-en .ba-coverage-svg {
  display: block;

  width: 100%;
  height: auto;

  aspect-ratio: 2 / 1;

  background: #edf4fa;
}

/* =========================================
   MAP LABELS AND COUNTRIES
========================================= */

.ba-advertise-en
.ba-coverage-country-active {
  transition: filter .2s ease;
}

.ba-advertise-en
.ba-coverage-country-active:hover {
  filter: brightness(1.15);
}

.ba-advertise-en .ba-coverage-marker {
  cursor: default;
}

.ba-advertise-en .ba-coverage-marker:hover {
  filter: brightness(1.2);
}

.ba-advertise-en .ba-coverage-label {
  font-family: inherit;

  font-size: 15px;
  font-weight: 800;

  fill: #102440;

  stroke: #ffffff;
  stroke-width: 3.8px;
  stroke-linejoin: round;

  paint-order: stroke fill;

  pointer-events: none;
}

.ba-advertise-en .ba-coverage-label-arab {
  font-size: 16px;
  stroke-width: 4px;
}

.ba-advertise-en
.ba-coverage-label-international {
  font-size: 16px;
}

/* =========================================
   MAP FILTERING
========================================= */

#ba-en-region-all:checked
  ~ .ba-coverage-layout
  .ba-coverage-view-all,

#ba-en-region-arab:checked
  ~ .ba-coverage-layout
  .ba-coverage-view-arab,

#ba-en-region-international:checked
  ~ .ba-coverage-layout
  .ba-coverage-view-international {

  display: block;

  animation:
    baEnCoverageEntry .4s ease-out both;
}

@keyframes baEnCoverageEntry {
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

.ba-advertise-en .ba-coverage-dot-arab {
  background: #286bc6;
}

.ba-advertise-en
.ba-coverage-dot-international {
  background: #0d9488;
}

.ba-advertise-en .ba-coverage-dot-other {
  background: #d9e2ed;
}

/* =========================================
   MAP LEGEND
========================================= */

.ba-advertise-en .ba-coverage-legend {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;

  gap: 10px 20px;
  padding: 18px 8px 5px;

  color: #52677d;

  font-size: 11px;
  font-weight: 600;
}

.ba-advertise-en .ba-coverage-legend > span {
  display: flex;
  align-items: center;
  gap: 7px;
}

.ba-advertise-en .ba-coverage-legend i {
  display: block;

  width: 10px;
  height: 10px;

  border-radius: 50%;
}

#ba-en-region-arab:checked
  ~ .ba-coverage-layout
  .ba-coverage-legend-international {

  display: none;
}

#ba-en-region-international:checked
  ~ .ba-coverage-layout
  .ba-coverage-legend-arab {

  display: none;
}

/* =========================================
   COUNTRY DIRECTORY
========================================= */

.ba-advertise-en .ba-coverage-directory {
  display: grid;

  gap: 14px;
  min-width: 0;
}

.ba-advertise-en
.ba-coverage-directory-group {
  min-width: 0;

  background: #ffffff;

  border: 1px solid #dce5ee;
  border-radius: 16px;

  padding: 17px;
}

.ba-advertise-en
.ba-coverage-directory-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;

  gap: 12px;

  padding-bottom: 13px;
  margin-bottom: 10px;

  border-bottom: 1px solid #e9eef4;
}

.ba-advertise-en
.ba-coverage-directory-title {
  display: flex;
  align-items: center;
  gap: 8px;
}

.ba-advertise-en .ba-coverage-region-dot {
  display: block;

  width: 9px;
  height: 9px;

  flex-shrink: 0;
  border-radius: 50%;
}

.ba-advertise-en
.ba-coverage-directory-title h3 {
  font-size: 15px;
  font-weight: 800;
  color: #102440;
}

.ba-advertise-en
.ba-coverage-directory-heading strong {
  font-size: 20px;
  font-weight: 800;
  color: #20528c;
}

.ba-advertise-en
.ba-coverage-group-international
.ba-coverage-directory-heading strong {
  color: #0d9488;
}

.ba-advertise-en .ba-coverage-country-list {
  display: grid;

  grid-template-columns:
    repeat(3,minmax(0,1fr));

  gap: 5px 8px;
}

.ba-advertise-en .ba-coverage-country-item {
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

.ba-advertise-en
.ba-coverage-country-item > span:last-child {
  min-width: 0;
  overflow-wrap: break-word;
}

.ba-advertise-en
.ba-coverage-country-item:hover {
  background: #edf4fc;
  color: #20528c;
}

.ba-advertise-en .ba-coverage-small-dot {
  display: block;

  width: 5px;
  height: 5px;

  flex-shrink: 0;
  border-radius: 50%;
}

/* =========================================
   DIRECTORY FILTERING
========================================= */

#ba-en-region-arab:checked
  ~ .ba-coverage-layout
  .ba-coverage-group-international {

  display: none;
}

#ba-en-region-international:checked
  ~ .ba-coverage-layout
  .ba-coverage-group-arab {

  display: none;
}

#ba-en-region-arab:checked
  ~ .ba-coverage-layout
  .ba-coverage-country-list,

#ba-en-region-international:checked
  ~ .ba-coverage-layout
  .ba-coverage-country-list {

  grid-template-columns:
    repeat(2,minmax(0,1fr));

  gap: 9px 12px;
}

#ba-en-region-arab:checked
  ~ .ba-coverage-layout
  .ba-coverage-country-item,

#ba-en-region-international:checked
  ~ .ba-coverage-layout
  .ba-coverage-country-item {

  font-size: 13px;
  padding-block: 10px;
}

/* =========================================
   MAP DISCLAIMER
========================================= */

.ba-advertise-en .ba-coverage-disclaimer {
  max-width: 850px;

  margin: 18px auto 0;

  color: #64748b;
  font-size: 11px;
  line-height: 2;

  text-align: center;
}

.ba-advertise-en .ba-coverage-mobile-hint {
  display: none;
}

/* =========================================
   MAP HEIGHT ALIGNMENT
========================================= */

@media (min-width: 851px) {

  .ba-advertise-en
  .ba-coverage-system
  .ba-coverage-layout {
    align-items: stretch;
    min-height: 0;
  }

  .ba-advertise-en .ba-coverage-stage {
    display: flex;
    flex-direction: column;
    justify-content: space-between;

    min-height: 0;
  }

  .ba-advertise-en .ba-coverage-view {
    margin-block: auto;
  }

  .ba-advertise-en .ba-coverage-legend {
    flex-shrink: 0;
    margin-top: auto;
  }

  .ba-advertise-en .ba-coverage-directory {
    grid-auto-rows: auto;

    align-content: stretch;
    align-items: stretch;
    align-self: stretch;

    gap: 14px;
  }

  .ba-advertise-en
  .ba-coverage-directory-group {
    display: flex;
    flex-direction: column;

    min-height: 0;
  }

  .ba-advertise-en
  .ba-coverage-directory-heading {
    flex-shrink: 0;
  }

  .ba-advertise-en
  .ba-coverage-country-list {
    flex: 1;

    align-content: stretch;

    grid-auto-rows:
      minmax(min-content,1fr);
  }

  #ba-en-region-all:checked
    ~ .ba-coverage-layout
    .ba-coverage-country-item {

    padding-block: 5px;
  }

  #ba-en-region-arab:checked
    ~ .ba-coverage-layout
    .ba-coverage-group-international {

    display: none;
  }

  #ba-en-region-international:checked
    ~ .ba-coverage-layout
    .ba-coverage-group-arab {

    display: none;
  }

}

/* =========================================
   ADVERTISING CONTACT
========================================= */

.ba-advertise-en .ba-contact-layout {
  display: grid;

  grid-template-columns:
    minmax(0,.9fr)
    minmax(0,1.1fr);

  gap: 24px;
  align-items: stretch;

  width: 100%;
  max-width: 1520px;

  margin-inline: auto;
}

/* =========================================
   PREMIUM CONTACT PANEL
========================================= */

.ba-advertise-en .ba-contact-premium {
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

.ba-advertise-en .ba-contact-premium::before {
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

  mask-image:
    linear-gradient(
      to top,
      #000,
      transparent 80%
    );
}

.ba-advertise-en
.ba-contact-premium-kicker {
  color: #90c5f6;
  font-size: 12px;
  font-weight: 700;

  margin-bottom: 18px;
}

.ba-advertise-en
.ba-contact-premium-title {
  color: #ffffff;

  font-size: clamp(30px,3.1vw,47px);
  font-weight: 800;

  line-height: 1.25;
  letter-spacing: -.7px;
}

.ba-advertise-en
.ba-contact-premium-title span {
  display: block;

  background:
    linear-gradient(
      100deg,
      #60a5fa,
      #38bdf8
    );

  background-clip: text;
  -webkit-background-clip: text;

  color: transparent;
}

.ba-advertise-en
.ba-contact-premium-description {
  margin-top: 18px;

  color: #bdcddd;
  font-size: 14px;

  line-height: 1.85;
}

/* =========================================
   ADVERTISING MEDIA KIT
========================================= */

.ba-advertise-en .ba-media-kit {
  margin-top: 25px;
  padding-top: 24px;

  border-top:
    1px solid rgba(255,255,255,.12);
}

.ba-advertise-en .ba-media-kit-heading {
  display: flex;
  align-items: center;
  gap: 13px;
}

.ba-advertise-en .ba-media-kit-icon {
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

.ba-advertise-en .ba-media-kit-label {
  display: block;

  margin-bottom: 4px;

  color: #82bdf5;

  font-size: 9px;
  font-weight: 700;

  letter-spacing: 1px;
}

.ba-advertise-en .ba-media-kit-heading h3 {
  color: #ffffff;

  font-size: 19px;
  font-weight: 800;
}

.ba-advertise-en .ba-media-kit-description {
  color: #b5c8db;

  font-size: 13px;
  line-height: 1.9;

  margin-top: 15px;
}

.ba-advertise-en .ba-media-kit-list {
  display: grid;

  gap: 10px;
  margin-top: 16px;
}

.ba-advertise-en .ba-media-kit-list li {
  display: flex;
  align-items: center;

  gap: 9px;

  color: #d5e3f2;

  font-size: 12px;
  font-weight: 600;
}

.ba-advertise-en .ba-media-kit-list li svg {
  color: #60a5fa;
}

/* =========================================
   DIRECT CONTACT
========================================= */

.ba-advertise-en
.ba-contact-premium-footer {
  margin-top: 28px;
  padding-top: 20px;

  border-top:
    1px solid rgba(255,255,255,.12);
}

.ba-advertise-en
.ba-contact-premium-footer p {
  margin-bottom: 10px;

  color: #94b0cd;
  font-size: 11px;
}

.ba-advertise-en
.ba-contact-premium-email {
  display: inline-flex;
  align-items: center;

  gap: 10px;

  max-width: 100%;

  padding: 10px 15px;

  border: 1px solid rgba(255,255,255,.13);
  border-radius: 9px;

  background: rgba(255,255,255,.045);

  color: #ffffff;

  font-size: 13px;
  font-weight: 700;

  overflow-wrap: anywhere;

  transition:
    background .25s ease,
    border-color .25s ease;
}

.ba-advertise-en
.ba-contact-premium-email svg {
  color: #82bdf5;
}

.ba-advertise-en
.ba-contact-premium-email:hover {
  background: rgba(50,137,220,.18);
  border-color: rgba(96,165,250,.45);
}

/* =========================================
   CONTACT FORM
========================================= */

.ba-advertise-en .ba-contact-form {
  min-width: 0;

  display: flex;
  flex-direction: column;
  justify-content: center;

  padding: 30px;

  background: #ffffff;

  border: 1px solid #dfe7ef;
  border-radius: 18px;

  box-shadow:
    0 12px 40px rgba(16,36,64,.045);
}

.ba-advertise-en .ba-contact-form h3 {
  color: #102440;

  font-size: 25px;
  font-weight: 800;

  line-height: 1.4;
}

.ba-advertise-en .ba-contact-disclosure {
  width: 100%;
  max-width: 1520px;

  margin: 35px auto 0;
  padding-top: 20px;

  border-top: 1px solid #e0e7ef;

  color: #64748b;

  font-size: 11px;
  line-height: 2;

  text-align: center;
}

/* =========================================
   SCROLL REVEAL
========================================= */

@supports (animation-timeline: view()) {

  .ba-advertise-en .ba-reveal {
    animation-name: baEnScrollReveal;
    animation-duration: 1s;

    animation-fill-mode: both;
    animation-timing-function: linear;

    animation-timeline: view();
    animation-range: entry 0% entry 85%;
  }

  @keyframes baEnScrollReveal {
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

  .ba-advertise-en .ba-container {
    padding-inline: 28px;
  }

  .ba-advertise-en .ba-hero-layout {
    min-height: 490px;
    padding-block: 65px;
  }

  .ba-advertise-en .ba-hero-title {
    font-size: clamp(36px,5.6vw,64px);
  }

  .ba-advertise-en .ba-solutions-grid {
    gap: 15px;
  }

  .ba-advertise-en .ba-solution-body {
    padding: 20px;
  }

  .ba-advertise-en .ba-solution-body h3 {
    font-size: 22px;
  }

  .ba-advertise-en .ba-coverage-layout {
    grid-template-columns:
      minmax(0,1.5fr)
      minmax(0,1fr);

    gap: 16px;
  }

  .ba-advertise-en
  .ba-coverage-country-list {
    grid-template-columns:
      repeat(2,minmax(0,1fr));
  }

  .ba-advertise-en
  .ba-coverage-directory-group {
    padding: 14px;
  }

  .ba-advertise-en
  .ba-coverage-country-item {
    font-size: 11px;
  }

  .ba-advertise-en .ba-contact-layout {
    gap: 18px;
  }

  .ba-advertise-en .ba-contact-premium {
    padding: 28px;
  }

}

/* =========================================
   SMALL TABLETS
========================================= */

@media (max-width: 850px) {

  .ba-advertise-en .ba-solutions-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .ba-advertise-en .ba-solution-card {
    display: grid;

    grid-template-columns:
      minmax(0,.8fr)
      minmax(0,1.2fr);

    align-items: stretch;
  }

  .ba-advertise-en .ba-ad-preview {
    height: 100%;
    min-height: 220px;

    border-bottom: 0;

    border-inline-end:
      1px solid #e0e7ef;
  }

  .ba-advertise-en .ba-coverage-layout {
    grid-template-columns: 1fr;
    gap: 15px;
  }

  .ba-advertise-en .ba-coverage-directory {
    grid-template-columns:
      repeat(2,minmax(0,1fr));
  }

  #ba-en-region-arab:checked
    ~ .ba-coverage-layout
    .ba-coverage-directory,

  #ba-en-region-international:checked
    ~ .ba-coverage-layout
    .ba-coverage-directory {

    grid-template-columns: 1fr;
  }

  .ba-advertise-en .ba-coverage-stage {
    padding: 10px;
  }

  .ba-advertise-en .ba-contact-layout {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .ba-advertise-en .ba-contact-premium {
    text-align: left;
  }

}

/* =========================================
   MOBILE
========================================= */

@media (max-width: 639px) {

  .ba-advertise-en .ba-container {
    padding-inline: 17px;
  }

  .ba-advertise-en .ba-section {
    padding-block: 36px;
  }

  .ba-advertise-en .ba-eyebrow {
    font-size: 12px;
    margin-bottom: 8px;
  }

  .ba-advertise-en .ba-section-title {
    font-size: 29px;
    line-height: 1.35;
    letter-spacing: -.4px;
  }

  .ba-advertise-en .ba-section-description {
    font-size: 13px;
    line-height: 1.85;
  }

  /* Hero */

  .ba-advertise-en .ba-hero-layout {
    min-height: 0;
    padding-block: 48px 42px;
  }

  .ba-advertise-en .ba-hero-title {
    font-size: clamp(28px,7.5vw,44px);
    line-height: 1.3;
    letter-spacing: -.6px;
  }

  .ba-advertise-en .ba-hero-kicker {
    font-size: 12px;
    margin-bottom: 18px;
  }

  .ba-advertise-en .ba-hero-description {
    font-size: 13px;
    line-height: 1.85;
    margin-top: 18px;
  }

  .ba-advertise-en .ba-hero-actions {
    margin-top: 25px;
    gap: 8px;
  }

  .ba-advertise-en .ba-hero .ba-button {
    min-height: 46px;

    padding: 10px 17px;

    font-size: 12px;
    gap: 7px;
  }

  .ba-advertise-en .ba-hero-note {
    margin-top: 24px;
    font-size: 10px;
    gap: 8px 13px;
  }

  /* Advertising cards */

  .ba-advertise-en .ba-solutions-grid {
    margin-top: 24px;
    gap: 13px;
  }

  .ba-advertise-en .ba-solution-card {
    grid-template-columns: 1fr;

    border-radius: 14px;
  }

  .ba-advertise-en .ba-ad-preview {
    height: 145px;
    min-height: 145px;

    border-inline-end: 0;
    border-bottom: 1px solid #e0e7ef;
  }

  .ba-advertise-en .ba-browser-preview {
    max-width: 240px;
    padding: 8px;
  }

  .ba-advertise-en .ba-browser-banner {
    padding-block: 10px;
  }

  .ba-advertise-en
  .ba-browser-banner strong {
    font-size: 16px;
  }

  .ba-advertise-en
  .ba-browser-content div {
    height: 13px;
  }

  .ba-advertise-en .ba-article-preview {
    max-width: 225px;
  }

  .ba-advertise-en .ba-article-cover {
    height: 65px;
  }

  .ba-advertise-en .ba-article-lines {
    padding: 8px;
  }

  .ba-advertise-en
  .ba-article-lines strong {
    font-size: 10px;
    margin-bottom: 5px;
  }

  .ba-advertise-en
  .ba-article-lines > span {
    height: 3px;
    margin-top: 4px;
  }

  .ba-advertise-en .ba-solution-body {
    padding: 17px;
  }

  .ba-advertise-en .ba-solution-number {
    font-size: 10px;
    margin-bottom: 5px;
  }

  .ba-advertise-en .ba-solution-body h3 {
    font-size: 21px;
  }

  .ba-advertise-en .ba-solution-body p {
    margin-top: 7px;

    font-size: 12px;
    line-height: 1.85;
  }

  .ba-advertise-en .ba-solution-tags {
    margin-top: 12px;
    padding-top: 10px;

    gap: 7px 10px;
  }

  .ba-advertise-en
  .ba-solution-tags span {
    font-size: 10px;
  }

  /* Map filters */

  .ba-advertise-en .ba-coverage-system {
    margin-top: 23px;
  }

  .ba-advertise-en .ba-coverage-filters {
    width: 100%;

    gap: 3px;
    padding: 4px;

    margin-bottom: 15px;
  }

  .ba-advertise-en
  .ba-coverage-filters label {
    flex: 1;
    flex-direction: column;

    min-width: 0;
    min-height: 47px;

    padding: 8px 3px;
    gap: 2px;

    font-size: 10px;
    text-align: center;
    line-height: 1.4;
  }

  .ba-advertise-en
  .ba-coverage-filters label strong {
    font-size: 13px;
  }

  /* Scrollable map */

  .ba-advertise-en .ba-coverage-stage {
    padding: 8px;
    border-radius: 14px;
  }

  .ba-advertise-en .ba-coverage-scroll {
    overflow-x: auto;

    overscroll-behavior-x: contain;
    scrollbar-width: thin;

    direction: ltr;

    border-radius: 9px;
  }

  .ba-advertise-en .ba-coverage-svg-all,
.ba-advertise-en
.ba-coverage-svg-international {
  width: 600px;
  min-width: 600px;
  max-width: none;
}

.ba-advertise-en .ba-coverage-svg-arab {
  width: 500px;
  min-width: 500px;
  max-width: none;
}

  .ba-advertise-en .ba-coverage-label {
    font-size: 17px;
  }

  .ba-advertise-en
  .ba-coverage-label-arab {
    font-size: 18px;
  }

  .ba-advertise-en .ba-coverage-legend {
    gap: 7px 12px;
    padding-top: 12px;
    font-size: 10px;
  }

  .ba-advertise-en
  .ba-coverage-legend i {
    width: 8px;
    height: 8px;
  }

  .ba-advertise-en
  .ba-coverage-mobile-hint {
    display: block;

    color: #64748b;

    font-size: 10px;
    line-height: 1.8;

    margin-top: 7px;
    text-align: center;
  }

  /* Country directories */

  .ba-advertise-en .ba-coverage-directory {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .ba-advertise-en
  .ba-coverage-directory-group {
    padding: 12px;
    border-radius: 12px;
  }

  .ba-advertise-en
  .ba-coverage-directory-heading {
    padding-bottom: 9px;
    margin-bottom: 5px;
  }

  .ba-advertise-en
  .ba-coverage-directory-title h3 {
    font-size: 14px;
  }

  .ba-advertise-en
  .ba-coverage-directory-heading strong {
    font-size: 18px;
  }

  .ba-advertise-en
  .ba-coverage-country-list {
    grid-template-columns:
      repeat(2,minmax(0,1fr));

    gap: 4px 8px;
  }

  .ba-advertise-en
  .ba-coverage-country-item {
    font-size: 11px;
    gap: 5px;

    padding: 7px 3px;
  }

  #ba-en-region-arab:checked
    ~ .ba-coverage-layout
    .ba-coverage-country-list,

  #ba-en-region-international:checked
    ~ .ba-coverage-layout
    .ba-coverage-country-list {

    grid-template-columns:
      repeat(2,minmax(0,1fr));

    gap: 4px 8px;
  }

  #ba-en-region-arab:checked
    ~ .ba-coverage-layout
    .ba-coverage-country-item,

  #ba-en-region-international:checked
    ~ .ba-coverage-layout
    .ba-coverage-country-item {

    font-size: 12px;
    padding-block: 8px;
  }

  .ba-advertise-en
  .ba-coverage-disclaimer {
    margin-top: 13px;
    font-size: 10px;
  }

  /* Premium contact */

  .ba-advertise-en .ba-contact-premium {
    padding: 23px;
    border-radius: 14px;
  }

  .ba-advertise-en
  .ba-contact-premium-kicker {
    font-size: 11px;
    margin-bottom: 12px;
  }

  .ba-advertise-en
  .ba-contact-premium-title {
    font-size: 30px;
    line-height: 1.3;
  }

  .ba-advertise-en
  .ba-contact-premium-description {
    font-size: 12px;
    margin-top: 13px;
  }

  .ba-advertise-en .ba-media-kit {
    margin-top: 19px;
    padding-top: 18px;
  }

  .ba-advertise-en .ba-media-kit-icon {
    width: 42px;
    height: 42px;
  }

  .ba-advertise-en
  .ba-media-kit-heading h3 {
    font-size: 17px;
  }

  .ba-advertise-en
  .ba-media-kit-description {
    font-size: 12px;
    margin-top: 11px;
  }

  .ba-advertise-en .ba-media-kit-list {
    gap: 9px;
    margin-top: 12px;
  }

  .ba-advertise-en
  .ba-media-kit-list li {
    font-size: 11px;
  }

  .ba-advertise-en
  .ba-contact-premium-footer {
    margin-top: 20px;
    padding-top: 15px;
  }

  .ba-advertise-en
  .ba-contact-premium-email {
    font-size: 12px;
  }

  /* Contact form */

  .ba-advertise-en .ba-contact-form {
    padding: 18px;
    border-radius: 14px;
  }

  .ba-advertise-en .ba-contact-form h3 {
    font-size: 22px;
  }

  .ba-advertise-en
  .ba-contact-disclosure {
    margin-top: 23px;
    font-size: 10px;
  }

}

/* =========================================
   VERY SMALL SCREENS
========================================= */

@media (max-width: 359px) {

  .ba-advertise-en .ba-hero-title {
    font-size: 28px;
  }

  .ba-advertise-en .ba-hero-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .ba-advertise-en .ba-contact-premium {
    padding: 18px;
  }

  .ba-advertise-en
  .ba-contact-premium-email {
    padding-inline: 10px;
    font-size: 11px;
  }

}

/* =========================================
   ACCESSIBILITY
========================================= */

@media (prefers-reduced-motion: reduce) {

  .ba-advertise-en *,
  .ba-advertise-en *::before,
  .ba-advertise-en *::after {
    animation: none !important;
    transition: none !important;
  }

}


@media (hover: none) {

  .ba-advertise-en
  .ba-solution-card:hover {
    transform: none;
  }

}

/* =========================================
   MOBILE - ADVERTISING CARD CONTENT ORDER
========================================= */

@media (max-width: 639px) {

  .ba-advertise-en .ba-solution-card {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 0;
    align-items: stretch;
  }

  .ba-advertise-en .ba-solution-body {
    display: contents;
  }

  /* Card number */

  .ba-advertise-en .ba-solution-number {
    grid-row: 1;
    margin: 16px 17px 4px;
    font-size: 11px;
  }

  /* Card title */

  .ba-advertise-en .ba-solution-body h3 {
    grid-row: 2;
    margin: 0 17px;
    font-size: 21px;
  }

  /* Card description */

  .ba-advertise-en .ba-solution-body p {
    grid-row: 3;
    margin: 8px 17px 16px;
    font-size: 12px;
    line-height: 1.9;
  }

  /* Advertising illustration */

  .ba-advertise-en .ba-ad-preview {
    grid-row: 4;
    width: 100%;
    height: 145px;
    min-height: 145px;

    border-top: 1px solid #e9edf2;
    border-bottom: 1px solid #e9edf2;
    border-inline-end: 0;
  }

  /* Advertising tags */

  .ba-advertise-en .ba-solution-tags {
    grid-row: 5;

    margin: 0;
    padding: 12px 17px;

    border-top: 0;
    gap: 7px 10px;
  }

  .ba-advertise-en .ba-solution-tags span {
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

    "@id": `${SITE_URL}/en/advertise#webpage`,

    url: `${SITE_URL}/en/advertise`,

    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,

    inLanguage: "en",

    publisher: {
      "@type": "Organization",
      name: "Broker Alarab",
      url: SITE_URL,
      email: "info@brokeralarab.com",
    },
  };

  return (
    <main
      lang="en"
      dir="ltr"
      className="ba-advertise-en overflow-hidden"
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

          <div>

            <p className="ba-hero-kicker ba-entry">

              Advertising on Broker Alarab

            </p>

            <h1 className="ba-hero-title ba-entry">

              <span>
                Your Brand.
              </span>

              <span className="ba-gradient-text">
                In Front of the Right Audience.
              </span>

            </h1>

            <p className="ba-hero-description ba-entry ba-entry-two">

              Specialized advertising opportunities
              for brands in the trading and financial
              markets industry. Be present when traders
              research, compare and choose their
              financial services.

            </p>

            <div className="ba-hero-actions ba-entry ba-entry-three">

              <a
                href="#advertising-contact"
                className="ba-button ba-button-primary"
              >

                Request Our Media Kit

                <Arrow />

              </a>

              <a
                href="#advertising-solutions"
                className="ba-button ba-button-secondary"
              >

                Explore Advertising Opportunities

              </a>

            </div>

            <div className="ba-hero-note ba-entry ba-entry-three">

              <span>
                Specialized Financial Content
              </span>

              <span>
                Bilingual Advertising
              </span>

              <span>
                Geographic Targeting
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

              Advertising Opportunities

            </p>

            <h2 className="ba-section-title">

              Advertising Beyond Visibility

            </h2>

            <p className="ba-section-description mx-auto mt-3 max-w-[720px]">

              Choose the right way to introduce
              your brand within Broker Alarab&apos;s
              specialized financial environment.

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

                  <span className="ba-solution-number">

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

          <div className="ba-reveal mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-7 text-center sm:mt-10 lg:flex-row lg:text-left">

            <div>

              <h3 className="text-xl font-extrabold text-[#102440] sm:text-2xl">

                A Focused Audience.
                A Relevant Advertising Environment.

              </h3>

              <p className="mt-2 max-w-[760px] text-sm leading-7 text-slate-500">

                Our platform brings together broker
                reviews, trading account comparisons,
                financial content and trading tools
                in one integrated experience.

              </p>

            </div>

            <a
              href="#advertising-contact"
              className="inline-flex shrink-0 items-center gap-3 text-sm font-bold text-[#20528c] transition hover:text-[#3289dc]"
            >

              Discuss Your Advertising Campaign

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

              Markets We Cover

            </p>

            <h2 className="ba-section-title">

              {MARKETS.length} Markets.

              <span className="text-[#20528c]">

                {" "}Multiple Opportunities.

              </span>

            </h2>

            <p className="ba-section-description mx-auto mt-3 max-w-[760px]">

              Specialized coverage across Arab and
              international markets, with advertising
              opportunities aligned with your
              brand&apos;s priority markets.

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

            {/* Premium contact information */}

            <div className="ba-contact-premium ba-reveal">

              <div className="ba-contact-premium-content">

                <p className="ba-contact-premium-kicker">

                  Contact Our Advertising Team

                </p>

                <h2 className="ba-contact-premium-title">

                  Your Advertising Campaign

                  <span>
                    Starts Here.
                  </span>

                </h2>

                <p className="ba-contact-premium-description">

                  Tell us about your marketing
                  objectives and the markets you
                  want to reach. Let us help you
                  identify the advertising
                  opportunities that best fit
                  your brand.

                </p>

                {/* Advertising Media Kit */}

                <div className="ba-media-kit">

                  <div className="ba-media-kit-heading">

                    <div className="ba-media-kit-icon">

                      <DocumentIcon />

                    </div>

                    <div>

                      <span className="ba-media-kit-label">

                        ADVERTISING MEDIA KIT

                      </span>

                      <h3>

                        Request Our Media Kit

                      </h3>

                    </div>

                  </div>

                  <p className="ba-media-kit-description">

                    Explore our available advertising
                    opportunities and receive
                    information tailored to your
                    requirements.

                  </p>

                  <ul className="ba-media-kit-list">

                    {[
                      "Advertising placements and options",
                      "Target markets and trading categories",
                      "Tailored advertising proposals",
                    ].map((item) => (

                      <li key={item}>

                        <CheckIcon />

                        <span>
                          {item}
                        </span>

                      </li>

                    ))}

                  </ul>

                </div>

              </div>

              {/* Direct advertising contact */}

              <div className="ba-contact-premium-footer">

                <p>
                  For Direct Inquiries
                </p>

                <a
                  href="mailto:info@brokeralarab.com?subject=Advertising%20Inquiry"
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

                  Submit Your Advertising Inquiry

                </h3>

                <p className="mt-2 text-sm leading-7 text-slate-500">

                  Complete your details and our
                  advertising team will get in
                  touch with you.

                </p>

              </div>

              <ContactForm
                lang="en"
                mode="advertising"
              />

            </div>

          </div>

          {/* Advertising disclosure */}

          <p className="ba-contact-disclosure">

            Advertising and sponsored content are
            subject to our advertising disclosure
            policies and applicable regulatory
            requirements. All advertising activities
            remain separate from Broker Alarab&apos;s
            independent broker evaluation methodology
            and editorial rankings.

          </p>

        </div>

      </section>

    </main>
  );
}
