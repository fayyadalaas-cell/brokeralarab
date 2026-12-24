import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  ArrowLeftRight,
  TrendingUp,
  TrendingDown,
  BarChart3,
  ChartNoAxesCombined,
  Landmark,
  Globe2,
  Calculator,
  Layers3,
  Factory,
  ShieldCheck,
  AlertTriangle,
  Star,
  ExternalLink,
  BookOpen,
  Activity,
  Scale,
  Wallet,
  CalendarDays,
  CheckCircle2,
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
   ARTICLE CONFIGURATION
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "gold-silver-ratio";

const CATEGORY = "Markets & Economy";

const CATEGORY_HREF =
  "/en/articles/category/financial-markets-economy";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "Gold-to-Silver Ratio: Meaning and Importance",

  seoTitle: "Gold-to-Silver Ratio Explained",

  shortTitle: "Gold-to-Silver Ratio",

  description:
    "Learn what the gold-to-silver ratio means, how to calculate and interpret it, its historical levels, key economic drivers and importance in precious metals trading.",

  subcategory: CATEGORY,

  articleType: "Precious Metals Market Analysis",

  author: "Broker Alarab Editorial Team",

  published: "2026-12-23",

  modified: "2026-12-23",

  heroAlt:
    "Gold-to-silver ratio showing the price relationship between gold and silver in global financial markets",

  heroCaption:
    "The gold-to-silver ratio measures the relative value of the two precious metals and indicates how many ounces of silver equal the value of one ounce of gold.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  goldForecast:
    "/en/articles/gold-price-forecast-2027",

  silverForecast:
    "/en/articles/silver-price-forecast-2027",

  goldTrading:
    "/en/articles/gold-trading-for-beginners",

  goldSpread:
    "/en/articles/gold-spread-trading-costs",

  goldProfit:
    "/en/articles/gold-trading-profit-loss-calculation",

  goldFed:
    "/en/articles/gold-reaction-fed-decisions",

  goldYields:
    "/en/articles/us-treasury-yields-impact-on-gold",

  centralBanks:
    "/en/articles/why-central-banks-buy-gold",

  slippage:
    "/en/articles/forex-slippage",

  leverage:
    "/en/articles/high-leverage-trading-risks",

  commissions:
    "/en/articles/trading-commissions",

  swap:
    "/en/articles/forex-swap-fees-calculation",

  goldBrokers:
    "/en/best-brokers/gold",

  commodityBrokers:
    "/en/best-brokers/commodities",

  compareAccounts:
    "/en/compare-accounts",

  licenses:
    "/en/licenses",

  calendar:
    "/en/tools/economic-calendar",

  fed:
    "/en/interest-rates/fed",
};

/* =========================================================
   RESEARCH SOURCES
========================================================= */

const SOURCES = [
  {
    title:
      "CME Group – How the Gold-Silver Ratio Has Changed Over Time",
    url:
      "https://www.cmegroup.com/openmarkets/economics/2022/How-the-Mint-Ratio-Has-Changed-Over-Time.html",
  },

  {
    title:
      "CME Group – Four Factors Driving Gold Prices Relative to Silver",
    url:
      "https://www.cmegroup.com/insights/economic-research/2024/four-factors-driving-gold-prices-relative-to-silver.html",
  },

  {
    title:
      "The Silver Institute – World Silver Survey 2026",
    url:
      "https://www.silverinstitute.org/wp-content/uploads/2026/04/World-Silver-Survey-2026.pdf",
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

  imageAlt: ARTICLE.heroAlt,

  imageWidth: 1774,

  imageHeight: 887,

  hasTranslation: true,

  indexable: true,

  tags: [
    "Gold Silver Ratio",
    "Gold",
    "Silver",
    "Precious Metals",
    "Gold Prices",
    "Silver Prices",
    "Commodity Markets",
    "Market Analysis",
    "XAUUSD",
    "XAGUSD",
  ],

  keywords: [
    "gold to silver ratio",
    "gold silver ratio explained",
    "what is the gold silver ratio",
    "how to calculate the gold silver ratio",
    "historical gold silver ratio",
    "gold silver ratio interpretation",
    "gold silver ratio trading",
    "gold versus silver performance",
    "high gold silver ratio",
    "low gold silver ratio",
    "gold silver price relationship",
    "gold and silver trading",
    "precious metals market analysis",
    "gold silver relative value",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Gold-Silver Ratio",
    },
    {
      "@type": "Thing",
      name: "Gold",
    },
    {
      "@type": "Thing",
      name: "Silver",
    },
    {
      "@type": "Thing",
      name: "Precious Metals",
    },
    {
      "@type": "Thing",
      name: "Commodity Markets",
    },
  ],

  sources: SOURCES,
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "what-is-gold-silver-ratio",
    label: "What Is the Gold-to-Silver Ratio?",
  },
  {
    id: "calculate-gold-silver-ratio",
    label: "How to Calculate the Gold-to-Silver Ratio",
  },
  {
    id: "ratio-interpretation",
    label: "How to Interpret the Ratio",
  },
  {
    id: "historical-ratio",
    label: "Historical Gold-to-Silver Ratio",
  },
  {
    id: "ratio-drivers",
    label: "Factors Driving the Ratio",
  },
  {
    id: "gold-silver-brokers",
    label: "Gold and Silver Trading Brokers",
  },
  {
    id: "trading-applications",
    label: "How Traders Use the Ratio",
  },
  {
    id: "ratio-scenarios",
    label: "Gold and Silver Price Scenarios",
  },
  {
    id: "ratio-risks",
    label: "Limitations and Trading Risks",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
];

/* =========================================================
   DYNAMIC COMMODITY BROKERS
========================================================= */

type BrokerRow = Record<string, unknown>;

type CommodityBroker = {
  id: string | number;
  name: string;
  slug: string;
  logo: string | null;
  rating: number | null;
  accountUrl: string | null;
  score: number;
  explicitMetals: boolean;
};

function firstValue(
  broker: BrokerRow,
  keys: string[]
): unknown {
  for (const key of keys) {
    const value = broker[key];

    if (
      value !== null &&
      value !== undefined &&
      value !== ""
    ) {
      return value;
    }
  }

  return null;
}

function getText(
  broker: BrokerRow,
  keys: string[]
): string | null {
  const value = firstValue(broker, keys);

  return typeof value === "string" &&
    value.trim()
    ? value.trim()
    : null;
}

function normalizeText(
  value: unknown
): string {
  if (value === null || value === undefined) {
    return "";
  }

  if (Array.isArray(value)) {
    return value
      .map((item) => normalizeText(item))
      .join(" ");
  }

  if (typeof value === "object") {
    return JSON.stringify(value).toLowerCase();
  }

  return String(value).toLowerCase();
}

function getBrokerRating(
  broker: BrokerRow
): number | null {
  const value = firstValue(broker, [
    "rating",
    "score",
    "overall_rating",
  ]);

  if (value === null) {
    return null;
  }

  const rating = Number(value);

  return Number.isFinite(rating) &&
    rating > 0 &&
    rating <= 5
    ? rating
    : null;
}

function getTradingAssets(broker: BrokerRow) {
  return firstValue(broker, [
    "trading_assets",
    "assets",
    "instruments",
  ]);
}

function hasExplicitGoldSilver(
  broker: BrokerRow
) {
  const assets = normalizeText(
    getTradingAssets(broker)
  );

  const hasGold =
    assets.includes("gold") ||
    assets.includes("xau") ||
    assets.includes("ذهب");

  const hasSilver =
    assets.includes("silver") ||
    assets.includes("xag") ||
    assets.includes("فضة");

  return hasGold && hasSilver;
}

function supportsRelevantCommodities(
  broker: BrokerRow
) {
  const assets = normalizeText(
    getTradingAssets(broker)
  );

  return (
    hasExplicitGoldSilver(broker) ||
    assets.includes("commodities") ||
    assets.includes("commodity") ||
    assets.includes("metals") ||
    assets.includes("precious metals") ||
    assets.includes("سلع") ||
    assets.includes("معادن")
  );
}

function hasIslamicAccount(value: unknown) {
  if (typeof value === "boolean") {
    return value;
  }

  const normalized = normalizeText(value);

  if (
    !normalized ||
    normalized.includes("not available") ||
    normalized.includes("غير متاح")
  ) {
    return false;
  }

  return (
    normalized.includes("yes") ||
    normalized.includes("available") ||
    normalized.includes("swap-free") ||
    normalized.includes("swap free") ||
    normalized.includes("islamic") ||
    normalized.includes("متاح") ||
    normalized.includes("نعم") ||
    normalized.includes("إسلامي") ||
    normalized.includes("اسلامي")
  );
}

/* =========================================================
   COMMODITY BROKER RANKING
========================================================= */

function calculateCommodityScore(
  broker: BrokerRow
) {
  let score = (getBrokerRating(broker) ?? 0) * 10;

  const platforms = firstValue(broker, [
    "platforms",
    "trading_platforms",
    "platform",
  ]);

  const regulations = firstValue(broker, [
    "regulation",
    "regulations",
    "licenses",
  ]);

  const minimumDeposit = firstValue(broker, [
    "min_deposit",
    "minimum_deposit",
    "deposit_min",
  ]);

  const islamic = firstValue(broker, [
    "islamic_ar",
    "islamic_account",
    "islamic",
    "islamic_en",
  ]);

  if (platforms) {
    score += 4;
  }

  if (regulations) {
    score += 4;
  }

  if (minimumDeposit !== null) {
    score += 2;
  }

  if (hasIslamicAccount(islamic)) {
    score += 2;
  }

  return score;
}

function getSafeExternalUrl(
  value: string | null
) {
  if (!value) {
    return null;
  }

  try {
    const url = new URL(value);

    return url.protocol === "https:"
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

async function getFeaturedCommodityBrokers(): Promise<
  CommodityBroker[]
> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select("*")
      .eq("publication_status", "published");

    if (error || !data) {
      if (error) {
        console.error(
          "[Gold Silver Ratio EN]",
          error.message
        );
      }

      return [];
    }

    const brokers = (data as BrokerRow[])
      .filter(supportsRelevantCommodities)
      .flatMap((broker): CommodityBroker[] => {
        const slug = getText(broker, [
          "slug",
          "broker_slug",
        ]);

        if (!slug) {
          return [];
        }

        const name =
          getText(broker, [
            "name_en",
            "name",
            "broker_name",
            "name_ar",
          ]) || slug;

        const id = broker.id;

        return [
          {
            id:
              typeof id === "number" ||
              typeof id === "string"
                ? id
                : slug,

            name,

            slug,

            logo: getText(broker, [
              "logo",
              "logo_url",
              "image",
            ]),

            rating: getBrokerRating(broker),

            accountUrl:
              getSafeExternalUrl(
                getText(broker, [
                  "real_account_url",
                ])
              ) ||
              getSafeExternalUrl(
                getText(broker, [
                  "account_url",
                  "website_url",
                ])
              ),

            score:
              calculateCommodityScore(broker),

            explicitMetals:
              hasExplicitGoldSilver(broker),
          },
        ];
      })
      .sort((a, b) => {
        if (b.score !== a.score) {
          return b.score - a.score;
        }

        return (
          (b.rating ?? 0) -
          (a.rating ?? 0)
        );
      });

    return brokers.slice(0, 3);
  } catch (error) {
    console.error(
      "[Gold Silver Ratio EN]",
      error
    );

    return [];
  }
}

/* =========================================================
   SHARED UI COMPONENTS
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
      className="font-bold text-[#176ac8] underline decoration-[#176ac8]/25 underline-offset-4 transition hover:text-[#102747]"
    >
      {children}
    </Link>
  );
}

function Panel({
  title,
  icon,
  children,
  footnote,
}: {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  footnote?: ReactNode;
}) {
  return (
    <div className="my-5 overflow-hidden rounded-xl border border-slate-200 bg-[#f4f7fa] sm:my-7 sm:rounded-2xl">
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        {icon && (
          <span className="flex shrink-0 items-center justify-center text-[#e1b95c]">
            {icon}
          </span>
        )}

        <h3 className="!m-0 text-[13px] font-black leading-6 !text-white sm:text-base lg:text-[17px]">
          {title}
        </h3>
      </div>

      <div className="p-2.5 sm:p-4">
        {children}
      </div>

      {footnote && (
        <div className="border-t border-slate-200 bg-white/80 px-3.5 py-3 text-[11px] leading-5 text-slate-500 sm:px-5 sm:text-xs sm:leading-6">
          {footnote}
        </div>
      )}
    </div>
  );
}

function NumberValue({
  children,
  color = "navy",
}: {
  children: ReactNode;
  color?: "navy" | "green" | "red" | "blue" | "gold";
}) {
  const colors = {
    navy: "text-[#102747]",
    green: "text-emerald-700",
    red: "text-red-600",
    blue: "text-[#176ac8]",
    gold: "text-[#98731c]",
  };

  return (
    <bdi
      className={`font-black tabular-nums ${colors[color]}`}
    >
      {children}
    </bdi>
  );
}

function DataTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: ReactNode[][];
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <table className="w-full table-fixed border-collapse text-left">
        <thead>
          <tr className="bg-[#eaf0f7]">
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="break-words px-2 py-3 text-[10px] font-black leading-5 text-[#102747] sm:px-4 sm:text-[13px]"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, index) => (
            <tr
              key={index}
              className="border-t border-slate-200 even:bg-slate-50/70"
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className="break-words px-2 py-3 align-middle text-[11px] leading-5 text-slate-700 sm:px-4 sm:py-4 sm:text-[13px] sm:leading-6"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FormulaBox({
  title,
  formula,
  result,
  description,
}: {
  title: string;
  formula: string;
  result?: string;
  description?: string;
}) {
  return (
    <div className="my-5 overflow-hidden rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center sm:p-6">
      <div className="text-xs font-bold text-[#176ac8] sm:text-sm">
        {title}
      </div>

      <div className="mt-3 text-sm font-black leading-7 text-[#102747] sm:text-lg">
        {formula}
      </div>

      {result && (
        <div
          dir="ltr"
          className="mt-4 text-2xl font-black tabular-nums text-[#176ac8] sm:text-3xl"
        >
          {result}
        </div>
      )}

      {description && (
        <div className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">
          {description}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   GOLD SILVER RATIO SUMMARY
========================================================= */

function RatioSummary() {
  return (
    <Panel
      title="The Gold-to-Silver Ratio at a Glance"
      icon={<Scale size={21} />}
      footnote="Hypothetical prices for educational purposes. These figures do not represent live gold or silver market prices."
    >
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="grid grid-cols-2">
          <div className="border-r border-[#e9dfc8] bg-gradient-to-b from-[#fcf5e4] to-white p-4 text-center sm:p-7">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#f4e4b9] text-[#997522] sm:h-14 sm:w-14">
              <Layers3 size={27} />
            </span>

            <div className="mt-3 text-xs font-black text-[#98731c] sm:text-base">
              Gold Price per Ounce
            </div>

            <div
              dir="ltr"
              className="mt-2 text-2xl font-black tabular-nums text-[#98731c] sm:text-4xl"
            >
              $4,200
            </div>

            <div className="mt-2 text-[11px] text-slate-500 sm:text-xs">
              XAUUSD
            </div>
          </div>

          <div className="bg-gradient-to-b from-[#e8edf3] to-white p-4 text-center sm:p-7">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#dce4ee] text-[#52657d] sm:h-14 sm:w-14">
              <Layers3 size={27} />
            </span>

            <div className="mt-3 text-xs font-black text-slate-600 sm:text-base">
              Silver Price per Ounce
            </div>

            <div
              dir="ltr"
              className="mt-2 text-2xl font-black tabular-nums text-slate-700 sm:text-4xl"
            >
              $60
            </div>

            <div className="mt-2 text-[11px] text-slate-500 sm:text-xs">
              XAGUSD
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 bg-[#102747] p-4 text-center sm:p-7">
          <div className="text-xs font-bold text-white/80 sm:text-sm">
            Gold-to-Silver Ratio
          </div>

          <div
            dir="ltr"
            className="mt-2 text-4xl font-black tabular-nums text-[#e8bd64] sm:text-5xl"
          >
            70 : 1
          </div>

          <div className="mt-3 text-xs leading-6 text-white/90 sm:text-sm">
            One ounce of gold equals the value of
            70 ounces of silver.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   RATIO MOVEMENT
========================================================= */

function RatioMovementPanel() {
  const items = [
    {
      icon: TrendingUp,
      title: "Rising Ratio",
      change: "70 → 80",
      description:
        "Gold outperforms silver on a relative basis, regardless of whether both metals rise or fall in absolute terms.",
      color: "text-[#98731c]",
      background: "bg-[#fbf3df]",
    },
    {
      icon: TrendingDown,
      title: "Falling Ratio",
      change: "70 → 60",
      description:
        "Silver outperforms gold on a relative basis, without necessarily increasing in absolute price.",
      color: "text-[#176ac8]",
      background: "bg-[#eaf2fc]",
    },
    {
      icon: ArrowLeftRight,
      title: "Stable Ratio",
      change: "70 → 70",
      description:
        "The two metals experience similar percentage movements, even if their absolute prices change significantly.",
      color: "text-slate-600",
      background: "bg-slate-100",
    },
  ];

  return (
    <Panel
      title="How to Interpret Changes in the Gold-Silver Ratio"
      icon={<Activity size={21} />}
    >
      <div className="space-y-2.5 sm:space-y-3">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:flex-nowrap sm:gap-4 sm:p-4"
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.background} ${item.color}`}
              >
                <Icon size={23} />
              </span>

              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-black text-[#102747] sm:text-sm">
                  {item.title}
                </div>

                <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-xs">
                  {item.description}
                </div>
              </div>

              <div
                dir="ltr"
                className={`shrink-0 rounded-lg px-3 py-2 text-sm font-black tabular-nums sm:px-5 sm:text-xl ${item.background} ${item.color}`}
              >
                {item.change}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   HISTORICAL RATIO LEVELS
========================================================= */

function HistoricalRatioPanel() {
  const data = [
    {
      year: "2011",
      value: 30,
      title: "Silver Outperformance",
      description:
        "The ratio approached 30 during a period of particularly strong silver price performance.",
      color: "#8493a7",
    },
    {
      year: "2020",
      value: 120,
      title: "Gold Outperformance",
      description:
        "The ratio approached 120 during financial market disruption associated with the COVID-19 pandemic.",
      color: "#c39a3e",
    },
  ];

  return (
    <Panel
      title="Historical Gold-to-Silver Ratio Milestones"
      icon={<ChartNoAxesCombined size={21} />}
      footnote="Source: CME Group. These approximate figures represent selected historical levels, not annual averages or a continuous historical price series."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <div className="space-y-6">
          {data.map((item) => (
            <div key={item.year}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <div className="text-xs font-black text-[#102747] sm:text-base">
                  {item.year} – {item.title}
                </div>

                <bdi
                  className="shrink-0 text-lg font-black tabular-nums sm:text-2xl"
                  style={{
                    color: item.color,
                  }}
                >
                  {item.value}:1
                </bdi>
              </div>

              <div className="h-8 overflow-hidden rounded-lg bg-slate-100 sm:h-10">
                <div
                  className="flex h-full items-center justify-center rounded-lg text-xs font-black text-white sm:text-sm"
                  style={{
                    width:
                      `${(item.value / 120) * 100}%`,
                    backgroundColor: item.color,
                  }}
                >
                  {item.value}
                </div>
              </div>

              <div className="mt-2 text-[11px] leading-6 text-slate-500 sm:text-xs">
                {item.description}
              </div>
            </div>
          ))}
        </div>

        <div
          dir="ltr"
          className="mt-5 flex justify-between border-t border-slate-200 pt-3 text-[10px] tabular-nums text-slate-500 sm:text-xs"
        >
          {[0, 30, 60, 90, 120].map((value) => (
            <span key={value}>
              {value}
            </span>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   GOLD VS SILVER CHARACTERISTICS
========================================================= */

function MetalsComparison() {
  return (
    <Panel
      title="Economic Differences Between Gold and Silver"
      icon={<Scale size={21} />}
    >
      <DataTable
        headers={[
          "Factor",
          "Gold",
          "Silver",
        ]}
        rows={[
          [
            "Demand Profile",
            "Investment, monetary and jewelry demand",
            "Industrial, investment and jewelry demand",
          ],
          [
            "Central Banks",
            "Official reserve asset",
            "Less significant monetary role today",
          ],
          [
            "Industrial Use",
            "Relatively less important",
            "Highly significant",
          ],
          [
            "Economic Crises",
            "May benefit from defensive demand",
            "Affected by defensive and industrial demand",
          ],
          [
            "Economic Recovery",
            "Affected by growth and monetary policy",
            "May benefit from stronger industrial demand",
          ],
          [
            "Price Volatility",
            "Varies with market conditions",
            "Often more pronounced",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   ECONOMIC DRIVERS
========================================================= */

function EconomicDrivers() {
  const drivers = [
    {
      icon: Landmark,
      title: "Interest Rates and Bond Yields",
      description:
        "Real yields and opportunity costs influence the attractiveness of precious metals that produce no recurring income.",
      link: LINKS.goldYields,
      linkText: "US Treasury Yields and Gold",
    },
    {
      icon: Globe2,
      title: "US Dollar Strength",
      description:
        "Both metals are influenced by changes in the US dollar, although their price responses may differ.",
    },
    {
      icon: ShieldCheck,
      title: "Market Uncertainty",
      description:
        "Growing defensive investment demand may support gold more strongly than silver, increasing the ratio.",
    },
    {
      icon: Factory,
      title: "Industrial Silver Demand",
      description:
        "Electronics, solar energy and electrical infrastructure influence industrial demand for silver.",
    },
    {
      icon: Landmark,
      title: "Central Bank Gold Purchases",
      description:
        "Stronger official-sector demand for gold may support its relative performance against silver.",
      link: LINKS.centralBanks,
      linkText: "Why Central Banks Buy Gold",
    },
    {
      icon: Layers3,
      title: "Production and Supply",
      description:
        "Mining, recycling, inventories and supply disruptions affect the availability of both precious metals.",
    },
  ];

  return (
    <Panel
      title="Key Drivers of the Gold-to-Silver Ratio"
      icon={<Globe2 size={21} />}
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 sm:gap-3">
        {drivers.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                  <Icon size={21} />
                </span>

                <div className="text-[13px] font-black leading-5 text-[#102747] sm:text-sm">
                  {item.title}
                </div>
              </div>

              <div className="mt-3 flex-1 text-xs leading-6 text-slate-600">
                {item.description}
              </div>

              {item.link && (
                <Link
                  href={item.link}
                  className="mt-3 flex items-center gap-2 text-[11px] font-bold text-[#176ac8] !no-underline hover:underline sm:text-xs"
                >
                  {item.linkText}

                  <ArrowRight
                    size={14}
                    className="shrink-0"
                  />
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   SILVER INDUSTRIAL DEMAND
========================================================= */

function SilverDemandPanel() {
  const industrial = 657.4;

  const total = 1130.6;

  const otherDemand = total - industrial;

  const industrialShare =
    (industrial / total) * 100;

  const otherShare =
    100 - industrialShare;

  return (
    <Panel
      title="Global Silver Demand in 2025"
      icon={<Factory size={21} />}
      footnote="Source: World Silver Survey 2026, published by The Silver Institute and researched by Metals Focus. Data relates to actual demand in 2025."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <div className="text-center">
          <div className="text-xs font-bold text-slate-500 sm:text-sm">
            Total Global Silver Demand
          </div>

          <div className="mt-2 text-3xl font-black tabular-nums text-[#102747] sm:text-4xl">
            1,130.6
          </div>

          <div className="mt-1 text-xs text-slate-500">
            Million Ounces
          </div>
        </div>

        <div
          className="mt-5 flex h-11 overflow-hidden rounded-lg sm:h-14"
          dir="ltr"
        >
          <div
            className="flex items-center justify-center bg-[#176ac8] text-sm font-black text-white sm:text-lg"
            style={{
              width: `${industrialShare}%`,
            }}
          >
            {industrialShare.toFixed(1)}%
          </div>

          <div
            className="flex items-center justify-center bg-[#9aa8b8] text-sm font-black text-white sm:text-lg"
            style={{
              width: `${otherShare}%`,
            }}
          >
            {otherShare.toFixed(1)}%
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3">
          <div className="rounded-xl bg-[#edf4fc] p-3 text-center sm:p-5">
            <div className="text-[11px] font-bold text-[#176ac8] sm:text-sm">
              Industrial Demand
            </div>

            <div className="mt-2 text-xl font-black tabular-nums text-[#176ac8] sm:text-2xl">
              {industrial.toFixed(1)}
            </div>

            <div className="mt-1 text-[10px] text-slate-500 sm:text-xs">
              Million Ounces
            </div>
          </div>

          <div className="rounded-xl bg-slate-100 p-3 text-center sm:p-5">
            <div className="text-[11px] font-bold text-slate-600 sm:text-sm">
              Other Demand Categories
            </div>

            <div className="mt-2 text-xl font-black tabular-nums text-slate-700 sm:text-2xl">
              {otherDemand.toFixed(1)}
            </div>

            <div className="mt-1 text-[10px] text-slate-500 sm:text-xs">
              Million Ounces
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   HORIZONTAL BROKER DESIGN

   Mobile:
   Logo + broker name + rating
   Two buttons on the second row

   Desktop:
   Logo + broker information + rating + buttons
========================================================= */

function CommodityBrokerCards({
  brokers,
}: {
  brokers: CommodityBroker[];
}) {
  if (!brokers.length) {
    return null;
  }

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#f4f7fa] sm:my-8 sm:rounded-2xl">
      <div className="flex items-center gap-2.5 bg-[#102747] px-4 py-4 sm:px-6">
        <ShieldCheck
          size={22}
          className="shrink-0 text-[#e1b95c]"
        />

        <h3 className="!m-0 text-[13px] font-black leading-6 !text-white sm:text-base lg:text-[17px]">
          Gold, Silver and Commodity Trading Brokers
        </h3>
      </div>

      <div className="space-y-2 p-2 sm:space-y-3 sm:p-4">
        {brokers.map((broker) => (
          <div
            key={broker.id}
            className="grid min-w-0 grid-cols-[80px_minmax(0,1fr)_auto] items-center gap-x-2 gap-y-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:grid-cols-[110px_minmax(0,1fr)_auto] sm:gap-x-4 sm:p-4 lg:grid-cols-[120px_minmax(0,1fr)_auto_245px] lg:gap-x-5"
          >
            {/* BROKER LOGO */}

            <Link
              href={`/en/brokers/${broker.slug}`}
              className="flex h-[52px] min-w-0 items-center justify-center overflow-hidden !no-underline sm:h-[60px] lg:h-[64px]"
            >
              {broker.logo ? (
                <img
                  src={broker.logo}
                  alt={`${broker.name} logo`}
                  loading="lazy"
                  className="!m-0 !block !h-[46px] !w-[78px] !max-w-full !rounded-none object-contain sm:!h-[52px] sm:!w-[100px] lg:!h-[58px] lg:!w-[112px]"
                />
              ) : (
                <span className="break-words text-center text-[11px] font-black text-[#102747] sm:text-sm">
                  {broker.name}
                </span>
              )}
            </Link>

            {/* BROKER INFORMATION */}

            <div className="min-w-0">
              <Link
                href={`/en/brokers/${broker.slug}`}
                className="block break-words text-[12px] font-black leading-5 !text-[#102747] !no-underline hover:!text-[#176ac8] sm:text-sm lg:text-base"
              >
                {broker.name}
              </Link>

              <div className="mt-1 flex items-center gap-1 text-[10px] leading-5 text-slate-500 sm:text-xs">
                <Layers3
                  size={13}
                  className="hidden shrink-0 text-[#98731c] sm:block"
                />

                {broker.explicitMetals
                  ? "Gold & Silver"
                  : "Commodities"}
              </div>

              <div className="mt-1 hidden text-[11px] leading-5 text-slate-500 xl:block">
                Trading accounts, regulation and
                contract specifications
              </div>
            </div>

            {/* BROKER RATING */}

            <div className="flex shrink-0 justify-center">
              {broker.rating !== null ? (
                <div
                  dir="ltr"
                  className="flex items-center justify-center gap-1 rounded-lg border border-emerald-100 bg-emerald-50 px-2 py-2 sm:gap-1.5 sm:px-3 sm:py-3"
                >
                  <Star
                    size={13}
                    className="shrink-0 fill-amber-400 text-amber-400 sm:h-4 sm:w-4"
                  />

                  <span className="text-[12px] font-black tabular-nums text-emerald-700 sm:text-base">
                    {broker.rating.toFixed(2)}
                  </span>

                  <span className="hidden text-[10px] text-slate-500 sm:inline">
                    / 5
                  </span>
                </div>
              ) : (
                <span className="text-xs text-slate-400">
                  —
                </span>
              )}
            </div>

            {/* MOBILE AND DESKTOP ACTIONS */}

            <div
              className={`col-span-3 grid gap-2 border-t border-slate-100 pt-3 lg:col-span-1 lg:border-t-0 lg:pt-0 ${
                broker.accountUrl
                  ? "grid-cols-2"
                  : "grid-cols-1"
              }`}
            >
              <Link
                href={`/en/brokers/${broker.slug}`}
                className="flex min-h-[40px] min-w-0 items-center justify-center gap-1.5 rounded-lg border border-[#176ac8]/30 bg-[#edf4fc] px-2 text-center text-[11px] font-black leading-5 !text-[#176ac8] !no-underline transition hover:bg-blue-100 sm:min-h-[43px] sm:text-xs"
              >
                Review

                <ArrowRight
                  size={14}
                  className="shrink-0"
                />
              </Link>

              {broker.accountUrl && (
                <a
                  href={broker.accountUrl}
                  target="_blank"
                  rel="sponsored nofollow noopener noreferrer"
                  className="flex min-h-[40px] min-w-0 items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 text-center text-[11px] font-black leading-5 !text-white !no-underline transition hover:bg-[#1058a9] sm:min-h-[43px] sm:text-xs"
                >
                  Open Account

                  <ExternalLink
                    size={13}
                    className="shrink-0"
                  />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 bg-white/80 px-4 py-3 text-[10px] leading-5 text-slate-500 sm:px-5 sm:text-xs sm:leading-6">
        Broker information and ratings are retrieved
        dynamically from Broker Alarab using commodity
        and metals ranking criteria. Gold and silver
        instrument availability and contract specifications
        should be verified for the relevant account and
        legal entity. Broker Alarab may receive compensation
        through referral links.
      </div>
    </div>
  );
}

/* =========================================================
   BROKER COMPARISON LINKS
========================================================= */

function BrokerComparisonLinks() {
  const links = [
    {
      icon: Layers3,
      title: "Best Gold Trading Brokers",
      href: LINKS.goldBrokers,
    },
    {
      icon: Globe2,
      title: "Best Commodity Brokers",
      href: LINKS.commodityBrokers,
    },
    {
      icon: Scale,
      title: "Compare Trading Accounts",
      href: LINKS.compareAccounts,
    },
  ];

  return (
    <div className="my-5 overflow-hidden rounded-xl border border-blue-100 bg-[#edf4fc] p-2.5 sm:p-3">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {links.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex min-w-0 items-center gap-2.5 rounded-lg border border-blue-100 bg-white p-3 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:p-4"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                <Icon size={19} />
              </span>

              <span className="min-w-0 flex-1 text-[11px] font-black leading-5 text-[#102747] sm:text-xs">
                {item.title}
              </span>

              <ArrowRight
                size={15}
                className="shrink-0 text-[#176ac8]"
              />
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================
   TRADING APPLICATIONS
========================================================= */

function TradingApplications() {
  const methods = [
    {
      icon: BarChart3,
      title: "Relative Strength Analysis",
      description:
        "Identifying whether gold or silver is outperforming the other over a specified period.",
    },
    {
      icon: Activity,
      title: "Economic Cycle Analysis",
      description:
        "Examining the relationship between defensive demand for gold and industrial or investment demand for silver.",
    },
    {
      icon: ChartNoAxesCombined,
      title: "Mean Reversion Analysis",
      description:
        "Comparing current levels with historical averages and ranges without assuming that a return is guaranteed.",
    },
    {
      icon: ArrowLeftRight,
      title: "Pairs Trading",
      description:
        "Studying strategies involving opposite positions in gold and silver to express a view on their relative performance.",
    },
  ];

  return (
    <Panel
      title="How Investors and Traders Use the Gold-Silver Ratio"
      icon={<BarChart3 size={21} />}
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
        {methods.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:p-5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-12 sm:w-12">
                <Icon size={22} />
              </span>

              <div>
                <div className="text-[13px] font-black text-[#102747] sm:text-sm">
                  {item.title}
                </div>

                <div className="mt-2 text-xs leading-6 text-slate-600">
                  {item.description}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   RELATIVE NOTIONAL EXPOSURE
========================================================= */

function ExposureExample() {
  return (
    <Panel
      title="Comparing Gold and Silver Notional Exposure"
      icon={<Wallet size={21} />}
      footnote="Hypothetical example illustrating equal initial notional exposure. This is not a trading recommendation or an indication that the positions carry equal risk."
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-4">
        <div className="rounded-xl border border-[#ebdfbe] bg-[#fffcf4] p-3 text-center sm:p-6">
          <div className="text-sm font-black text-[#98731c] sm:text-base">
            Gold
          </div>

          <div className="mt-4 text-xs text-slate-500">
            Quantity
          </div>

          <div className="mt-1 text-xl font-black text-[#102747] sm:text-2xl">
            1 Ounce
          </div>

          <div
            dir="ltr"
            className="mt-3 text-xs font-bold text-slate-600 sm:text-sm"
          >
            1 × $4,200
          </div>

          <div
            dir="ltr"
            className="mt-3 rounded-lg bg-[#f5e9cc] px-2 py-3 text-xl font-black text-[#98731c] sm:text-2xl"
          >
            $4,200
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-6">
          <div className="text-sm font-black text-slate-600 sm:text-base">
            Silver
          </div>

          <div className="mt-4 text-xs text-slate-500">
            Quantity
          </div>

          <div className="mt-1 text-xl font-black text-[#102747] sm:text-2xl">
            70 Ounces
          </div>

          <div
            dir="ltr"
            className="mt-3 text-xs font-bold text-slate-600 sm:text-sm"
          >
            70 × $60
          </div>

          <div
            dir="ltr"
            className="mt-3 rounded-lg bg-slate-100 px-2 py-3 text-xl font-black text-slate-700 sm:text-2xl"
          >
            $4,200
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   PRICE SCENARIOS
========================================================= */

function ScenarioTable() {
  const scenarios = [
    {
      title: "Base Case",
      gold: 4200,
      silver: 60,
    },
    {
      title: "Gold Outperforms",
      gold: 4500,
      silver: 60,
    },
    {
      title: "Silver Outperforms",
      gold: 4200,
      silver: 70,
    },
    {
      title: "Equal Percentage Gains",
      gold: 4620,
      silver: 66,
    },
    {
      title: "Both Metals Fall",
      gold: 3900,
      silver: 50,
    },
  ];

  return (
    <Panel
      title="Gold and Silver Price Movement Scenarios"
      icon={<Calculator size={21} />}
      footnote="Independent hypothetical scenarios compared with the base case. These figures are not market forecasts."
    >
      <DataTable
        headers={[
          "Scenario",
          "Gold",
          "Silver",
          "Ratio",
        ]}
        rows={scenarios.map((item) => {
          const ratio =
            item.gold / item.silver;

          return [
            item.title,

            <NumberValue key="gold">
              ${item.gold.toLocaleString("en-US")}
            </NumberValue>,

            <NumberValue key="silver">
              ${item.silver.toLocaleString("en-US")}
            </NumberValue>,

            <NumberValue
              key="ratio"
              color={
                ratio > 70
                  ? "gold"
                  : ratio < 70
                    ? "blue"
                    : "navy"
              }
            >
              {ratio.toFixed(0)}:1
            </NumberValue>,
          ];
        })}
      />
    </Panel>
  );
}

/* =========================================================
   RELATIVE PERFORMANCE EXAMPLE
========================================================= */

function RelativePerformanceExample() {
  const items = [
    {
      name: "Gold",
      before: "$4,200",
      after: "$4,284",
      change: "+2%",
      color: "#be9842",
      width: "40%",
    },
    {
      name: "Silver",
      before: "$60",
      after: "$63",
      change: "+5%",
      color: "#176ac8",
      width: "100%",
    },
  ];

  return (
    <Panel
      title="How the Ratio Can Fall While Both Metals Rise"
      icon={<TrendingUp size={21} />}
      footnote="Hypothetical example illustrating silver's relative outperformance, not a price forecast."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <div className="space-y-5">
          {items.map((item) => (
            <div key={item.name}>
              <div className="mb-2 flex items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-black text-[#102747]">
                    {item.name}
                  </div>

                  <div
                    dir="ltr"
                    className="mt-1 text-xs font-bold tabular-nums text-slate-500 sm:text-sm"
                  >
                    {item.before} → {item.after}
                  </div>
                </div>

                <bdi
                  className="text-base font-black tabular-nums sm:text-xl"
                  style={{
                    color: item.color,
                  }}
                >
                  {item.change}
                </bdi>
              </div>

              <div
                dir="ltr"
                className="h-7 overflow-hidden rounded-lg bg-slate-100 sm:h-9"
              >
                <div
                  className="h-full rounded-lg"
                  style={{
                    width: item.width,
                    backgroundColor: item.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2 sm:gap-3">
          <div className="rounded-xl bg-slate-100 p-3 text-center sm:p-5">
            <div className="text-xs font-bold text-slate-500">
              Previous Ratio
            </div>

            <div
              dir="ltr"
              className="mt-2 text-2xl font-black text-[#102747] sm:text-3xl"
            >
              70:1
            </div>
          </div>

          <div className="rounded-xl bg-[#edf4fc] p-3 text-center sm:p-5">
            <div className="text-xs font-bold text-[#176ac8]">
              New Ratio
            </div>

            <div
              dir="ltr"
              className="mt-2 text-2xl font-black text-[#176ac8] sm:text-3xl"
            >
              68:1
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   COMMON MISTAKES AND RISKS
========================================================= */

function RatioRisksPanel() {
  const items = [
    {
      title: "Treating a High Ratio as a Guaranteed Buy Signal",
      description:
        "The ratio may remain elevated for extended periods or continue rising beyond previous historical levels.",
    },
    {
      title: "Assuming Guaranteed Mean Reversion",
      description:
        "Structural changes in supply, demand and monetary policy may alter the long-term relationship between the metals.",
    },
    {
      title: "Using Equal Lot Sizes",
      description:
        "Gold and silver contract sizes and the monetary value of price movements can differ significantly.",
    },
    {
      title: "Ignoring Trading Costs",
      description:
        "Spreads, commissions, financing charges and slippage may materially affect trading results.",
    },
    {
      title: "Ignoring Absolute Price Movements",
      description:
        "The ratio may fall while both metals decline, or rise while both metals increase in price.",
    },
    {
      title: "Excessive Financial Leverage",
      description:
        "Leverage can increase financial exposure, losses, margin requirements and the risk of forced position closure.",
    },
  ];

  return (
    <Panel
      title="Common Mistakes When Analyzing the Gold-Silver Ratio"
      icon={<AlertTriangle size={21} />}
    >
      <div className="space-y-2">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
              <AlertTriangle size={19} />
            </span>

            <div className="min-w-0">
              <div className="text-[13px] font-black leading-6 text-[#102747] sm:text-sm">
                {item.title}
              </div>

              <div className="mt-1 text-xs leading-6 text-slate-600">
                {item.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

function RelatedArticles() {
  const items = [
    {
      title: "Gold Price Forecast 2027",
      href: LINKS.goldForecast,
      icon: TrendingUp,
    },
    {
      title: "Silver Price Forecast 2027",
      href: LINKS.silverForecast,
      icon: ChartNoAxesCombined,
    },
    {
      title: "US Treasury Yields and Gold Prices",
      href: LINKS.goldYields,
      icon: Landmark,
    },
    {
      title: "How Fed Decisions Affect Gold",
      href: LINKS.goldFed,
      icon: Globe2,
    },
    {
      title: "Why Central Banks Buy Gold",
      href: LINKS.centralBanks,
      icon: ShieldCheck,
    },
    {
      title: "Gold Spreads and Trading Costs",
      href: LINKS.goldSpread,
      icon: Calculator,
    },
  ];

  return (
    <Panel
      title="Explore More Gold and Precious Metals Analysis"
      icon={<BookOpen size={21} />}
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 sm:gap-3">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300 hover:bg-blue-50/50 sm:p-4"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-10 sm:w-10">
                <Icon size={19} />
              </span>

              <span className="min-w-0 flex-1 text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                {item.title}
              </span>

              <ArrowRight
                size={15}
                className="shrink-0 text-[#176ac8] transition group-hover:translate-x-1"
              />
            </Link>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   RESEARCH SOURCES
========================================================= */

function SourcesPanel() {
  return (
    <Panel
      title="Research Sources and References"
      icon={<BookOpen size={21} />}
    >
      <div className="space-y-2">
        {SOURCES.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:p-4"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
              <BookOpen size={17} />
            </span>

            <span className="min-w-0 flex-1 text-[11px] font-black leading-6 text-[#102747] sm:text-sm">
              {source.title}
            </span>

            <ExternalLink
              size={15}
              className="shrink-0 text-[#176ac8]"
            />
          </a>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   MAIN ARTICLE
========================================================= */

export default async function GoldSilverRatioEnglishPage() {
  const brokers =
    await getFeaturedCommodityBrokers();

  return (
    <ArticleLayout
      language="en"
      slug={SLUG}
      title={ARTICLE.title}
      description={ARTICLE.description}
      category={CATEGORY}
      categoryHref={CATEGORY_HREF}
      subcategory={ARTICLE.subcategory}
      articleType={ARTICLE.articleType}
      breadcrumbTitle={ARTICLE.shortTitle}
      author={ARTICLE.author}
      published={ARTICLE.published}
      modified={ARTICLE.modified}
      heroImage={HERO_IMAGE}
      heroImageAlt={ARTICLE.heroAlt}
      heroImageCaption={ARTICLE.heroCaption}
      contents={contents}
      structuredData={
        <ArticleStructuredData
          config={ARTICLE_SEO}
        />
      }
      introduction={
        <>
          <Paragraph>
            The{" "}
            <Strong>gold-to-silver ratio</Strong>{" "}
            is a widely followed precious metals
            indicator that helps investors and
            traders compare the relative performance
            of gold and silver in global financial
            markets.
          </Paragraph>

          <Paragraph>
            While many market participants focus
            on gold or silver prices individually,
            the ratio offers a different perspective
            by showing which metal is outperforming
            the other on a relative basis.
          </Paragraph>

          <Paragraph>
            The relationship between gold and silver
            is influenced by several economic
            factors, including interest rates,
            inflation, US dollar movements,
            investment demand and industrial activity.
          </Paragraph>

          <Paragraph>
            In this guide, Broker Alarab explains
            how the gold-to-silver ratio is
            calculated, what rising and falling
            readings mean, how the ratio has
            changed historically and why it
            matters to precious metals traders.
          </Paragraph>

          <RatioSummary />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-is-gold-silver-ratio"
        eyebrow="Precious Metals Market Indicators"
        title="What Is the Gold-to-Silver Ratio?"
      >
        <Paragraph>
          The gold-to-silver ratio measures how
          many ounces of silver have the same
          market value as one ounce of gold.
        </Paragraph>

        <Paragraph>
          Also known as the{" "}
          <Strong>Gold-Silver Ratio (GSR)</Strong>,
          it is calculated by dividing the price
          of gold per ounce by the price of silver
          per ounce, using the same currency and
          measurement unit.
        </Paragraph>

        <Paragraph>
          A ratio of 70:1, for example, means
          that the market value of one ounce of
          gold is theoretically equivalent to the
          value of 70 ounces of silver.
        </Paragraph>

        <Paragraph>
          Unlike monitoring the absolute price
          of either metal, the ratio focuses on
          their price relationship. This allows
          analysts to evaluate which metal is
          gaining or losing relative value.
        </Paragraph>

        <SubHeading>
          The ratio versus individual metal prices
        </SubHeading>

        <Paragraph>
          Gold and silver prices can rise at the
          same time. However, if gold rises more
          rapidly in percentage terms, the
          gold-to-silver ratio increases.
        </Paragraph>

        <Paragraph>
          Similarly, silver may rise more rapidly
          than gold, causing the ratio to fall
          even though both metals are becoming
          more expensive.
        </Paragraph>

        <Note
          title="The ratio measures relative value"
          tone="blue"
        >
          The gold-to-silver ratio is not an
          independent dollar price for either
          metal. It describes their relative
          market values and cannot establish
          the absolute price direction of gold
          or silver on its own.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="calculate-gold-silver-ratio"
        eyebrow="Calculation and Practical Examples"
        title="How to Calculate the Gold-to-Silver Ratio"
      >
        <Paragraph>
          Calculating the gold-to-silver ratio
          requires the price of gold and the
          price of silver at the same point in
          time. The gold price is then divided
          by the silver price.
        </Paragraph>

        <FormulaBox
          title="Gold-to-Silver Ratio Formula"
          formula="Gold Price per Ounce ÷ Silver Price per Ounce"
          result="4,200 ÷ 60 = 70"
          description="The resulting gold-to-silver ratio is 70:1."
        />

        <Paragraph>
          Suppose gold is priced at $4,200 per
          troy ounce and silver is priced at
          $60 per troy ounce. Dividing the two
          prices produces a ratio of 70.
        </Paragraph>

        <Panel
          title="Gold-to-Silver Ratio Calculation Examples"
          icon={<Calculator size={21} />}
          footnote="All prices are hypothetical and expressed in US dollars per troy ounce."
        >
          <DataTable
            headers={[
              "Gold Price",
              "Silver Price",
              "Ratio",
            ]}
            rows={[
              [
                <NumberValue key="g">$3,000</NumberValue>,
                <NumberValue key="s">$30</NumberValue>,
                <NumberValue key="r" color="gold">100:1</NumberValue>,
              ],
              [
                <NumberValue key="g">$4,000</NumberValue>,
                <NumberValue key="s">$50</NumberValue>,
                <NumberValue key="r">80:1</NumberValue>,
              ],
              [
                <NumberValue key="g">$4,200</NumberValue>,
                <NumberValue key="s">$60</NumberValue>,
                <NumberValue key="r">70:1</NumberValue>,
              ],
              [
                <NumberValue key="g">$4,500</NumberValue>,
                <NumberValue key="s">$75</NumberValue>,
                <NumberValue key="r" color="blue">60:1</NumberValue>,
              ],
              [
                <NumberValue key="g">$5,000</NumberValue>,
                <NumberValue key="s">$100</NumberValue>,
                <NumberValue key="r" color="blue">50:1</NumberValue>,
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          Calculating a theoretical silver price
        </SubHeading>

        <Paragraph>
          The formula can also be reversed to
          calculate a theoretical silver price
          when the gold price and an assumed
          gold-to-silver ratio are known.
        </Paragraph>

        <FormulaBox
          title="Theoretical Silver Price"
          formula="Gold Price per Ounce ÷ Assumed Ratio"
          result="4,800 ÷ 60 = $80"
          description="Assuming a gold price of $4,800 and a ratio of 60, the implied silver price would be $80 per ounce."
        />

        <Paragraph>
          This calculation is not an independent
          silver price forecast because it depends
          on two assumptions that can change:
          the price of gold and the relationship
          between the two metals.
        </Paragraph>

        <Note
          title="Use comparable market prices"
          tone="blue"
        >
          Gold and silver prices should be taken
          from the same point in time and
          expressed in the same currency and
          weight unit. Small differences may
          appear between data providers due
          to pricing methods and quote timing.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="ratio-interpretation"
        eyebrow="Understanding Relative Market Performance"
        title="What Does a Rising or Falling Gold-Silver Ratio Mean?"
      >
        <Paragraph>
          Changes in the gold-to-silver ratio
          reveal which metal is performing more
          strongly on a relative basis. They do
          not necessarily indicate the direction
          of absolute gold or silver prices.
        </Paragraph>

        <RatioMovementPanel />

        <SubHeading>
          What does a rising gold-to-silver ratio mean?
        </SubHeading>

        <Paragraph>
          When the ratio rises from 70 to 80,
          one ounce of gold becomes equivalent
          to a greater number of silver ounces
          in market value.
        </Paragraph>

        <Paragraph>
          This can happen because gold rises
          faster than silver, because silver
          falls more rapidly than gold, or
          because one metal rises while the
          other declines.
        </Paragraph>

        <SubHeading>
          What does a falling gold-to-silver ratio mean?
        </SubHeading>

        <Paragraph>
          A declining ratio indicates improving
          relative performance for silver
          compared with gold.
        </Paragraph>

        <Paragraph>
          This may coincide with stronger
          industrial or investment demand for
          silver, weaker relative demand for
          gold or other factors influencing
          the two metals differently.
        </Paragraph>

        <SubHeading>
          Does a high ratio mean silver is cheap?
        </SubHeading>

        <Paragraph>
          Some analysts interpret a ratio above
          its historical average as an indication
          that silver has become relatively
          inexpensive compared with gold.
        </Paragraph>

        <Paragraph>
          However, relative value is not the
          same as fair value. An elevated ratio
          may reflect genuine differences in
          supply, demand, economic conditions
          or the investment appeal of gold.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="historical-ratio"
        eyebrow="Historical Precious Metals Cycles"
        title="How Has the Gold-to-Silver Ratio Changed Historically?"
      >
        <Paragraph>
          The price relationship between gold
          and silver has changed substantially
          over time, particularly in modern
          financial markets where the prices
          of both metals respond to changing
          supply and demand.
        </Paragraph>

        <Paragraph>
          According to historical analysis
          published by CME Group, the ratio
          approached 30 in 2011 and reached
          approximately 120 in 2020,
          demonstrating how significantly the
          relative performance of the two
          metals can change.
        </Paragraph>

        <HistoricalRatioPanel />

        <SubHeading>
          The gold-to-silver ratio in 2011
        </SubHeading>

        <Paragraph>
          Silver experienced particularly
          strong price gains relative to gold
          during 2011, contributing to a
          substantial decline in the ratio.
        </Paragraph>

        <Paragraph>
          This period illustrates how stronger
          silver investment demand and market
          performance can narrow the relative
          price difference between the metals.
        </Paragraph>

        <SubHeading>
          The gold-to-silver ratio during the 2020 crisis
        </SubHeading>

        <Paragraph>
          During the market disruption associated
          with the COVID-19 pandemic, the ratio
          increased sharply amid stronger
          defensive demand for gold and concerns
          about global industrial activity.
        </Paragraph>

        <Paragraph>
          The experience highlights the
          importance of examining the economic
          conditions behind unusually high or
          low ratio readings rather than
          treating them as standalone trading
          signals.
        </Paragraph>

        <Note
          title="Is there a normal historical ratio?"
          tone="blue"
        >
          There is no universally applicable
          normal or fair gold-to-silver ratio.
          Historical averages depend on the
          period examined, while economic
          conditions, monetary arrangements
          and industrial applications evolve
          over time.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="ratio-drivers"
        eyebrow="Global Economy, Supply and Demand"
        title="What Factors Influence the Gold-to-Silver Ratio?"
      >
        <Paragraph>
          Although gold and silver are both
          classified as precious metals, their
          economic uses and demand profiles
          differ in important ways.
        </Paragraph>

        <MetalsComparison />

        <Paragraph>
          Gold plays a significant role as an
          investment asset and official reserve
          asset, while silver combines precious
          metal investment characteristics
          with extensive industrial applications.
        </Paragraph>

        <EconomicDrivers />

        <SubHeading>
          US interest rates and real bond yields
        </SubHeading>

        <Paragraph>
          Interest rates and real yields
          influence the opportunity cost of
          holding assets that do not produce
          recurring income, including gold
          and silver.
        </Paragraph>

        <Paragraph>
          However, the two metals may respond
          differently to monetary policy
          changes, particularly when interest
          rate decisions coincide with changing
          expectations for economic growth
          and industrial demand.
        </Paragraph>

        <Paragraph>
          Follow the latest{" "}
          <InternalLink href={LINKS.fed}>
            US interest rate decisions
          </InternalLink>{" "}
          and explore our analysis of{" "}
          <InternalLink href={LINKS.goldFed}>
            how Federal Reserve decisions affect
            gold prices
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          The importance of industrial silver demand
        </SubHeading>

        <Paragraph>
          Silver is used in numerous industrial
          applications, including electronics,
          photovoltaic systems and electrical
          infrastructure.
        </Paragraph>

        <Paragraph>
          According to the World Silver Survey
          2026, industrial silver demand
          reached approximately 657.4 million
          ounces in 2025, compared with total
          global silver demand of 1,130.6
          million ounces.
        </Paragraph>

        <SilverDemandPanel />

        <Paragraph>
          Industrial activity therefore plays
          a significant role in analyzing
          silver prices relative to gold,
          particularly during changes in the
          global economic cycle.
        </Paragraph>

        <SubHeading>
          Central bank gold purchases
        </SubHeading>

        <Paragraph>
          Official-sector gold demand is
          another distinguishing characteristic
          of the gold market in the modern
          global economy.
        </Paragraph>

        <Paragraph>
          Increased central bank demand may
          support gold more strongly than
          silver. However, the final impact
          on the ratio also depends on
          silver-specific supply and demand
          conditions.
        </Paragraph>

        <Paragraph>
          Read our guide explaining{" "}
          <InternalLink href={LINKS.centralBanks}>
            why central banks buy gold
          </InternalLink>{" "}
          for a closer look at the role of
          official reserve demand in the
          precious metals market.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="gold-silver-brokers"
        eyebrow="Precious Metals Trading"
        title="Gold and Silver Trading Brokers"
      >
        <Paragraph>
          Online trading brokers may provide
          access to financial instruments
          linked to gold and silver prices,
          including contracts for difference
          (CFDs), commonly identified by the
          symbols XAUUSD and XAGUSD.
        </Paragraph>

        <Paragraph>
          Since contract specifications may
          vary between brokers and account
          types, it is important to understand
          contract sizes, price increments,
          spreads, commissions and margin
          requirements for each metal.
        </Paragraph>

        <CommodityBrokerCards
          brokers={brokers}
        />

        <BrokerComparisonLinks />

        <SubHeading>
          Comparing gold and silver contract specifications
        </SubHeading>

        <Panel
          title="Trading Conditions to Review for Both Metals"
          icon={<Layers3 size={21} />}
        >
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
            {[
              "Contract size and ounces per lot",
              "Minimum trade volume",
              "Spreads and trading commissions",
              "Margin requirements and financial leverage",
              "Overnight financing charges",
              "Trading hours and order execution policies",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white p-3 sm:p-4"
              >
                <CheckCircle2
                  size={18}
                  className="shrink-0 text-emerald-700"
                />

                <span className="text-xs font-bold leading-6 text-[#102747] sm:text-sm">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          Access to both gold and silver
          does not mean that their trading
          specifications will be identical.
          Similarly, equal lot sizes may
          represent considerably different
          levels of notional exposure and
          financial risk.
        </Paragraph>

        <Paragraph>
          For a detailed explanation of
          position sizes, contract specifications
          and margin requirements, see our{" "}
          <InternalLink href={LINKS.goldTrading}>
            gold trading guide for beginners
          </InternalLink>
          .
        </Paragraph>

        <Note
          title="Comparing precious metals brokers"
          tone="blue"
        >
          Broker comparisons should consider
          regulation, client protections,
          account conditions and execution
          policies alongside advertised
          spreads and leverage. Available
          products and protections may differ
          according to the relevant legal
          entity and country of residence.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="trading-applications"
        eyebrow="Relative Value Analysis"
        title="How Do Traders Use the Gold-to-Silver Ratio?"
      >
        <Paragraph>
          The gold-to-silver ratio is used as
          a supplementary precious metals
          analysis tool. It can support both
          long-term market assessments and
          shorter-term comparisons of relative
          price performance.
        </Paragraph>

        <TradingApplications />

        <SubHeading>
          Gold and silver relative strength analysis
        </SubHeading>

        <Paragraph>
          Traders can examine changes in the
          ratio alongside the individual
          prices of gold and silver to
          understand whether a movement
          reflects stronger gold performance,
          weaker silver performance or changes
          in both markets.
        </Paragraph>

        <Paragraph>
          Comparing the ratio across different
          time horizons can also provide
          additional context about the
          relationship between precious
          metals and changing global economic
          conditions.
        </Paragraph>

        <SubHeading>
          Mean reversion and historical averages
        </SubHeading>

        <Paragraph>
          Mean reversion analysis examines the
          possibility that a ratio may move
          back toward an established historical
          average after deviating substantially
          from it.
        </Paragraph>

        <Paragraph>
          However, this outcome is not guaranteed.
          Structural changes in industrial
          demand, metal production, investment
          behavior and monetary policy may
          cause the historical relationship
          to change.
        </Paragraph>

        <SubHeading>
          Gold and silver pairs trading
        </SubHeading>

        <Paragraph>
          Pairs trading is an approach that
          examines the relationship between
          two financial assets rather than
          focusing entirely on the absolute
          price direction of a single asset.
        </Paragraph>

        <Paragraph>
          Applying this concept to gold
          and silver requires consideration
          of contract specifications,
          notional exposure, price volatility
          and the relationship between their
          respective market movements.
        </Paragraph>

        <ExposureExample />

        <Paragraph>
          In this hypothetical example, one
          ounce of gold and 70 ounces of
          silver have equal initial notional
          values of $4,200.
        </Paragraph>

        <Paragraph>
          Equal notional exposure does not
          necessarily mean equal volatility,
          margin requirements or potential
          financial losses. The relationship
          between the two positions may
          change as market conditions evolve.
        </Paragraph>

        <Note
          title="Pairs trading does not eliminate risk"
          tone="amber"
        >
          Unexpected changes in the relationship
          between gold and silver may result
          in losses. Trading costs, financing
          charges and margin requirements
          can also affect both positions.
          Equal initial exposure does not
          guarantee effective risk neutrality.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="ratio-scenarios"
        eyebrow="Practical Price Movement Examples"
        title="Gold-to-Silver Ratio Scenarios"
      >
        <Paragraph>
          Several hypothetical price scenarios
          help illustrate how the ratio responds
          when gold and silver prices change
          at different rates.
        </Paragraph>

        <ScenarioTable />

        <SubHeading>
          Scenario 1: Gold rises while silver remains stable
        </SubHeading>

        <Paragraph>
          If gold increases from $4,200 to
          $4,500 while silver remains at $60,
          the ratio rises from 70 to 75.
          This reflects stronger relative
          performance for gold.
        </Paragraph>

        <SubHeading>
          Scenario 2: Silver rises while gold remains stable
        </SubHeading>

        <Paragraph>
          If gold remains at $4,200 and
          silver increases from $60 to $70,
          the ratio falls to 60 as silver
          gains relative value.
        </Paragraph>

        <SubHeading>
          Scenario 3: Both metals increase in price
        </SubHeading>

        <Paragraph>
          Gold and silver may rise
          simultaneously. However, differences
          in their percentage gains can
          still change the gold-to-silver
          ratio.
        </Paragraph>

        <RelativePerformanceExample />

        <Paragraph>
          In this example, gold increases by
          2%, while silver increases by 5%.
          As a result, the ratio declines
          from 70 to 68.
        </Paragraph>

        <SubHeading>
          Scenario 4: Both metals decline in price
        </SubHeading>

        <Paragraph>
          Suppose gold falls from $4,200
          to $3,900 and silver falls from
          $60 to $50. The ratio increases
          to 78 even though the absolute
          price of gold has also declined.
        </Paragraph>

        <Paragraph>
          These examples demonstrate why a
          rising ratio does not necessarily
          mean gold prices are increasing,
          and why a falling ratio does not
          necessarily mean silver prices
          are rising.
        </Paragraph>

        <Panel
          title="Precious Metals Price Forecasts for 2027"
          icon={<CalendarDays size={21} />}
        >
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
            <Link
              href={LINKS.goldForecast}
              className="flex items-center gap-3 rounded-xl border border-[#e9dfc8] bg-[#fffcf4] p-4 !no-underline transition hover:bg-[#fbf3df]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#f4e4b9] text-[#98731c]">
                <TrendingUp size={24} />
              </span>

              <span className="min-w-0 flex-1 text-[13px] font-black text-[#102747] sm:text-sm">
                Gold Price Forecast 2027
              </span>

              <ArrowRight
                size={17}
                className="shrink-0 text-[#98731c]"
              />
            </Link>

            <Link
              href={LINKS.silverForecast}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 !no-underline transition hover:bg-slate-50"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                <TrendingUp size={24} />
              </span>

              <span className="min-w-0 flex-1 text-[13px] font-black text-[#102747] sm:text-sm">
                Silver Price Forecast 2027
              </span>

              <ArrowRight
                size={17}
                className="shrink-0 text-[#176ac8]"
              />
            </Link>
          </div>
        </Panel>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="ratio-risks"
        eyebrow="Indicator Limitations and Risk Management"
        title="Limitations and Risks of Using the Gold-to-Silver Ratio"
      >
        <Paragraph>
          Although the gold-to-silver ratio is
          a useful tool for examining the
          relationship between precious metals,
          relying on it in isolation can lead
          to misleading conclusions.
        </Paragraph>

        <RatioRisksPanel />

        <SubHeading>
          The impact of gold and silver trading costs
        </SubHeading>

        <Paragraph>
          Strategies involving both gold and
          silver may be affected by the
          trading costs associated with each
          position, including spreads,
          commissions, financing charges
          and execution differences.
        </Paragraph>

        <Paragraph>
          The combined cost of opening,
          maintaining and closing two
          positions can materially affect
          results, even if the gold-to-silver
          ratio moves in the expected direction.
        </Paragraph>

        <Paragraph>
          Explore our guide to{" "}
          <InternalLink href={LINKS.goldSpread}>
            gold spreads and XAUUSD trading costs
          </InternalLink>{" "}
          and learn more about{" "}
          <InternalLink href={LINKS.slippage}>
            slippage in forex and CFD trading
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          Can the gold-to-silver ratio predict future prices?
        </SubHeading>

        <Paragraph>
          The ratio provides information
          about the relative market performance
          of gold and silver, but it cannot
          independently determine their
          future prices.
        </Paragraph>

        <Paragraph>
          Monetary policy, industrial demand,
          economic growth, geopolitical
          conditions and metal supply remain
          important considerations when
          analyzing precious metals markets.
        </Paragraph>

        <SubHeading>
          Final thoughts
        </SubHeading>

        <Paragraph>
          The gold-to-silver ratio is a useful
          indicator for understanding the price
          relationship between gold and silver
          across different economic cycles.
        </Paragraph>

        <Paragraph>
          However, a rising or falling ratio
          does not constitute an independent
          buy or sell signal. Nor does an
          unusually high or low reading
          guarantee a return to historical
          averages.
        </Paragraph>

        <Paragraph>
          The indicator provides greater
          analytical context when considered
          alongside economic research,
          technical analysis, supply and
          demand conditions, contract
          specifications and trading costs.
        </Paragraph>

        <RelatedArticles />
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Gold-to-Silver Ratio: Frequently Asked Questions"
      >
        <FAQItem question="What is the gold-to-silver ratio?">
          The gold-to-silver ratio measures
          how many ounces of silver have the
          same market value as one ounce of
          gold. It is used to compare the
          relative value and performance of
          the two precious metals.
        </FAQItem>

        <FAQItem question="How do you calculate the gold-to-silver ratio?">
          Divide the price of one troy ounce
          of gold by the price of one troy
          ounce of silver, using the same
          currency and comparable market
          prices from the same point in time.
        </FAQItem>

        <FAQItem question="What is a normal gold-to-silver ratio?">
          There is no fixed normal ratio.
          The relationship between gold and
          silver changes according to economic
          conditions, supply, demand and
          monetary policy. Historical averages
          depend on the period examined.
        </FAQItem>

        <FAQItem question="What does a gold-to-silver ratio of 100 mean?">
          A ratio of 100:1 means the market
          value of one ounce of gold is
          equivalent to the value of 100
          ounces of silver. It does not
          independently represent a buy or
          sell signal.
        </FAQItem>

        <FAQItem question="Does a falling gold-to-silver ratio mean silver is rising?">
          Not necessarily. A falling ratio
          indicates that silver is outperforming
          gold on a relative basis. This
          can occur when both metals are
          rising or when both are declining.
        </FAQItem>

        <FAQItem question="Does a high gold-to-silver ratio mean silver is undervalued?">
          A high ratio may indicate that
          silver has become relatively
          inexpensive compared with gold,
          but it does not establish that
          silver trades below its fair
          value or guarantee future price
          increases.
        </FAQItem>

        <FAQItem question="Why do gold and silver prices behave differently?">
          Gold and silver have different
          demand profiles. Gold has a major
          investment and reserve asset role,
          while silver is also influenced
          heavily by industrial demand and
          technological applications.
        </FAQItem>

        <FAQItem question="Can you trade the gold-to-silver ratio directly?">
          The ratio is primarily an analytical
          indicator. Some markets or financial
          providers may offer instruments
          linked to the relative performance
          of the two metals. Other approaches
          involve separate gold and silver
          positions, each with its own risks
          and trading costs.
        </FAQItem>

        <FAQItem question="Are gold and silver contract sizes the same?">
          Not necessarily. Contract sizes,
          monetary price increments and
          margin requirements may differ
          according to the instrument,
          broker and account type. Each
          contract specification should
          be reviewed separately.
        </FAQItem>

        <FAQItem question="Can the gold-to-silver ratio be used to forecast prices?">
          The ratio can support precious
          metals research and relative value
          analysis, but it cannot independently
          predict future gold or silver
          prices or guarantee a particular
          market direction.
        </FAQItem>

        <SourcesPanel />

        <Note
          title="Risk Warning"
          tone="amber"
        >
          This article is provided for
          educational and analytical purposes
          and does not constitute an investment
          recommendation. Precious metals
          and CFD trading involve significant
          financial risk, particularly when
          leverage is used, and may result
          in the loss of invested capital.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}