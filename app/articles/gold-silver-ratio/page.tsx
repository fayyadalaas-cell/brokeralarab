import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowLeft,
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
  Info,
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

const CATEGORY = "الأسواق والاقتصاد";

const CATEGORY_HREF =
  "/articles/category/financial-markets-economy";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "نسبة الذهب إلى الفضة وأهميتها للمتداولين",

  seoTitle: "نسبة الذهب إلى الفضة: كيفية حسابها وتفسيرها",

  shortTitle: "نسبة الذهب إلى الفضة",

  description:
    "تعرف على نسبة الذهب إلى الفضة Gold-Silver Ratio وكيفية حسابها وتفسير ارتفاعها وانخفاضها، وأبرز مستوياتها التاريخية والعوامل الاقتصادية المؤثرة فيها وأهميتها في تحليل أسواق المعادن الثمينة.",

  subcategory: CATEGORY,

  articleType: "تحليل الأسواق والمعادن الثمينة",

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-23",

  modified: "2026-12-23",

  heroAlt:
    "نسبة الذهب إلى الفضة وتحليل العلاقة بين أسعار المعدنين في الأسواق المالية العالمية",

  heroCaption:
    "تقيس نسبة الذهب إلى الفضة القيمة النسبية للمعدنين وتوضح عدد أونصات الفضة التي تعادل قيمة أونصة واحدة من الذهب.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  goldForecast:
    "/articles/gold-price-forecast-2027",

  silverForecast:
    "/articles/silver-price-forecast-2027",

  goldTrading:
    "/articles/gold-trading-for-beginners",

  goldSpread:
    "/articles/gold-spread-trading-costs",

  goldProfit:
    "/articles/gold-trading-profit-loss-calculation",

  goldFed:
    "/articles/gold-reaction-fed-decisions",

  goldYields:
    "/articles/us-treasury-yields-impact-on-gold",

  centralBanks:
    "/articles/why-central-banks-buy-gold",

  slippage:
    "/articles/forex-slippage",

  leverage:
    "/articles/high-leverage-trading-risks",

  commissions:
    "/articles/trading-commissions",

  swap:
    "/articles/forex-swap-fees-calculation",

  goldBrokers:
    "/best-brokers/gold",

  commodityBrokers:
    "/best-brokers/commodities",

  compareAccounts:
    "/compare-accounts",

  licenses:
    "/licenses",

  calendar:
    "/tools/economic-calendar",

  fed:
    "/interest-rates/fed",
};

/* =========================================================
   RESEARCH SOURCES
========================================================= */

const SOURCES = [
  {
    title:
      "CME Group – تطور نسبة الذهب إلى الفضة عبر التاريخ",
    url:
      "https://www.cmegroup.com/openmarkets/economics/2022/How-the-Mint-Ratio-Has-Changed-Over-Time.html",
  },

  {
    title:
      "CME Group – العوامل المؤثرة في أسعار الذهب مقارنة بالفضة",
    url:
      "https://www.cmegroup.com/insights/economic-research/2024/four-factors-driving-gold-prices-relative-to-silver.html",
  },

  {
    title:
      "The Silver Institute – تقرير سوق الفضة العالمي 2026",
    url:
      "https://silverinstitute.org/elevated-lease-rates-regional-liquidity-tightness-and-robust-investor-interest-resulted-in-record-silver-prices-in-2025/",
  },
];

/* =========================================================
   SEO CONFIGURATION
========================================================= */

const ARTICLE_SEO: ArticleSEOConfig = {
  language: "ar",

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
    "نسبة الذهب إلى الفضة",
    "الذهب",
    "الفضة",
    "المعادن الثمينة",
    "أسعار الذهب",
    "أسعار الفضة",
    "الاقتصاد العالمي",
    "تحليل الأسواق",
    "Gold Silver Ratio",
    "XAUUSD",
    "XAGUSD",
  ],

  keywords: [
    "نسبة الذهب إلى الفضة",
    "كيفية حساب نسبة الذهب إلى الفضة",
    "مؤشر الذهب مقابل الفضة",
    "العلاقة بين الذهب والفضة",
    "ارتفاع نسبة الذهب إلى الفضة",
    "انخفاض نسبة الذهب إلى الفضة",
    "النسبة التاريخية بين الذهب والفضة",
    "تحليل أسعار الذهب والفضة",
    "تداول الذهب مقابل الفضة",
    "الذهب والفضة في الأسواق المالية",
    "Gold Silver Ratio",
    "Gold to Silver Ratio",
    "Historical Gold Silver Ratio",
    "Gold Silver Ratio Trading",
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
    label: "ما هي نسبة الذهب إلى الفضة؟",
  },
  {
    id: "calculate-gold-silver-ratio",
    label: "كيفية حساب نسبة الذهب إلى الفضة",
  },
  {
    id: "ratio-interpretation",
    label: "ماذا يعني ارتفاع أو انخفاض النسبة؟",
  },
  {
    id: "historical-ratio",
    label: "تاريخ نسبة الذهب إلى الفضة",
  },
  {
    id: "ratio-drivers",
    label: "العوامل المؤثرة في النسبة",
  },
  {
    id: "gold-silver-brokers",
    label: "شركات تداول الذهب والفضة",
  },
  {
    id: "trading-applications",
    label: "أهمية النسبة للمتداولين",
  },
  {
    id: "ratio-scenarios",
    label: "سيناريوهات تغير النسبة",
  },
  {
    id: "ratio-risks",
    label: "مخاطر الاعتماد على نسبة الذهب والفضة",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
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

function normalizeText(value: unknown): string {
  if (value === null || value === undefined) {
    return "";
  }

  if (Array.isArray(value)) {
    return value
      .map((item): string => normalizeText(item))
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
          "[Gold Silver Ratio AR]",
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
            "name",
            "name_ar",
            "name_en",
            "broker_name",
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
      "[Gold Silver Ratio AR]",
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
      <table className="w-full table-fixed border-collapse text-right">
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
      title="نسبة الذهب إلى الفضة في مثال عملي"
      icon={<Scale size={21} />}
      footnote="الأسعار افتراضية لأغراض الشرح، ولا تمثل الأسعار اللحظية للذهب والفضة."
    >
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="grid grid-cols-2">
          <div className="border-l border-[#e9dfc8] bg-gradient-to-b from-[#fcf5e4] to-white p-4 text-center sm:p-7">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#f4e4b9] text-[#997522] sm:h-14 sm:w-14">
              <Layers3 size={27} />
            </span>

            <div className="mt-3 text-xs font-black text-[#98731c] sm:text-base">
              أونصة الذهب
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
              أونصة الفضة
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
            نسبة الذهب إلى الفضة
          </div>

          <div
            dir="ltr"
            className="mt-2 text-4xl font-black tabular-nums text-[#e8bd64] sm:text-5xl"
          >
            70 : 1
          </div>

          <div className="mt-3 text-xs leading-6 text-white/90 sm:text-sm">
            أونصة ذهب واحدة تعادل قيمة 70 أونصة فضة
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
      title: "ارتفاع النسبة",
      change: "70 → 80",
      description:
        "تفوق أداء الذهب على الفضة من الناحية النسبية، سواء ارتفع المعدنان أو انخفضا.",
      color: "text-[#98731c]",
      background: "bg-[#fbf3df]",
    },
    {
      icon: TrendingDown,
      title: "انخفاض النسبة",
      change: "70 → 60",
      description:
        "تفوق أداء الفضة على الذهب من الناحية النسبية، دون أن يعني ذلك بالضرورة ارتفاع سعرها.",
      color: "text-[#176ac8]",
      background: "bg-[#eaf2fc]",
    },
    {
      icon: ArrowLeftRight,
      title: "استقرار النسبة",
      change: "70 → 70",
      description:
        "تقارب الأداء النسبي للمعدنين، حتى مع احتمال تغير أسعارهما المطلقة بصورة كبيرة.",
      color: "text-slate-600",
      background: "bg-slate-100",
    },
  ];

  return (
    <Panel
      title="كيفية قراءة حركة نسبة الذهب والفضة"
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
      title: "قوة الأداء النسبي للفضة",
      description:
        "وصلت النسبة إلى نحو 30 خلال فترة ارتفاع أسعار الفضة.",
      color: "#8493a7",
    },
    {
      year: "2020",
      value: 120,
      title: "اتساع الفارق لصالح الذهب",
      description:
        "اقتربت النسبة من 120 خلال اضطرابات الأسواق المرتبطة بجائحة كورونا.",
      color: "#c39a3e",
    },
  ];

  return (
    <Panel
      title="محطات تاريخية في نسبة الذهب إلى الفضة"
      icon={<ChartNoAxesCombined size={21} />}
      footnote="المصدر: CME Group. القيم تقريبية وتمثل مستويات تاريخية مختارة، وليست متوسطات سنوية أو سلسلة زمنية متصلة."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <div className="space-y-6">
          {data.map((item) => (
            <div key={item.year}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-black text-[#102747] sm:text-base">
                    {item.year} – {item.title}
                  </div>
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
      title="الاختلافات الاقتصادية بين الذهب والفضة"
      icon={<Scale size={21} />}
    >
      <DataTable
        headers={[
          "العامل",
          "الذهب",
          "الفضة",
        ]}
        rows={[
          [
            "طبيعة الطلب",
            "استثماري ونقدي ومجوهرات",
            "صناعي واستثماري ومجوهرات",
          ],
          [
            "البنوك المركزية",
            "أحد أصول الاحتياطيات",
            "دور نقدي أقل حالياً",
          ],
          [
            "الاستخدام الصناعي",
            "أقل أهمية نسبياً",
            "أهمية كبيرة",
          ],
          [
            "الأزمات الاقتصادية",
            "قد يستفيد من الطلب الدفاعي",
            "تتأثر بالطلب الدفاعي والصناعي",
          ],
          [
            "التعافي الاقتصادي",
            "يتأثر بالنمو والسياسة النقدية",
            "قد تستفيد من تحسن الطلب الصناعي",
          ],
          [
            "تقلبات الأسعار",
            "متغيرة بحسب السوق",
            "غالباً أكثر حدة",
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
      title: "أسعار الفائدة والعوائد",
      description:
        "تؤثر تكلفة الفرصة البديلة والعوائد الحقيقية في جاذبية الاستثمار في المعادن التي لا تدفع عائداً دورياً.",
      link: LINKS.goldYields,
      linkText: "تأثير عوائد السندات",
    },
    {
      icon: Globe2,
      title: "قوة الدولار الأمريكي",
      description:
        "تتأثر أسعار المعدنين بتغيرات الدولار، لكن درجة استجابتهما ليست بالضرورة متساوية.",
    },
    {
      icon: ShieldCheck,
      title: "الأزمات وعدم اليقين",
      description:
        "قد يزداد الطلب الدفاعي على الذهب بوتيرة أسرع، مما يدعم ارتفاع النسبة.",
    },
    {
      icon: Factory,
      title: "الطلب الصناعي على الفضة",
      description:
        "تؤثر قطاعات الإلكترونيات والطاقة الشمسية والبنية التحتية في حجم الطلب الصناعي.",
    },
    {
      icon: Landmark,
      title: "مشتريات البنوك المركزية",
      description:
        "قد يؤدي ارتفاع الطلب الرسمي على الذهب إلى دعم أدائه النسبي مقابل الفضة.",
      link: LINKS.centralBanks,
      linkText: "لماذا تشتري البنوك المركزية الذهب؟",
    },
    {
      icon: Layers3,
      title: "الإنتاج والمعروض",
      description:
        "تؤثر المناجم وإعادة التدوير والمخزونات والاختناقات في المعروض المتاح من المعدنين.",
    },
  ];

  return (
    <Panel
      title="أبرز العوامل المحركة لنسبة الذهب والفضة"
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

                  <ArrowLeft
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
      title="الطلب العالمي على الفضة في 2025"
      icon={<Factory size={21} />}
      footnote="المصدر: World Silver Survey 2026 – The Silver Institute وMetals Focus. البيانات الفعلية لعام 2025."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <div className="text-center">
          <div className="text-xs font-bold text-slate-500 sm:text-sm">
            إجمالي الطلب العالمي على الفضة
          </div>

          <div className="mt-2 text-3xl font-black tabular-nums text-[#102747] sm:text-4xl">
            1,130.6
          </div>

          <div className="mt-1 text-xs text-slate-500">
            مليون أونصة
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
              الطلب الصناعي
            </div>

            <div className="mt-2 text-xl font-black tabular-nums text-[#176ac8] sm:text-2xl">
              {industrial.toFixed(1)}
            </div>

            <div className="mt-1 text-[10px] text-slate-500 sm:text-xs">
              مليون أونصة
            </div>
          </div>

          <div className="rounded-xl bg-slate-100 p-3 text-center sm:p-5">
            <div className="text-[11px] font-bold text-slate-600 sm:text-sm">
              بقية فئات الطلب
            </div>

            <div className="mt-2 text-xl font-black tabular-nums text-slate-700 sm:text-2xl">
              {otherDemand.toFixed(1)}
            </div>

            <div className="mt-1 text-[10px] text-slate-500 sm:text-xs">
              مليون أونصة
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   NEW HORIZONTAL BROKER DESIGN

   Mobile:
   Logo + company name + rating
   Two buttons on the second row

   Desktop:
   Logo + company name + rating + buttons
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
          شركات تداول الذهب والفضة والسلع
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
              href={`/brokers/${broker.slug}`}
              className="flex h-[52px] min-w-0 items-center justify-center overflow-hidden !no-underline sm:h-[60px] lg:h-[64px]"
            >
              {broker.logo ? (
                <img
                  src={broker.logo}
                  alt={`شعار ${broker.name}`}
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
                href={`/brokers/${broker.slug}`}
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
                  ? "الذهب والفضة"
                  : "المعادن والسلع"}
              </div>

              <div className="mt-1 hidden text-[11px] leading-5 text-slate-500 xl:block">
                الحسابات والتراخيص ومواصفات عقود التداول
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
                href={`/brokers/${broker.slug}`}
                className="flex min-h-[40px] min-w-0 items-center justify-center gap-1.5 rounded-lg border border-[#176ac8]/30 bg-[#edf4fc] px-2 text-center text-[11px] font-black leading-5 !text-[#176ac8] !no-underline transition hover:bg-blue-100 sm:min-h-[43px] sm:text-xs"
              >
                تقييم الشركة

                <ArrowLeft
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
                  فتح حساب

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
        تُسحب بيانات الشركات وتقييماتها ديناميكياً
        من بروكر العرب وفق معايير ترتيب شركات السلع
        والمعادن. يجب التأكد من توفر أدوات الذهب
        والفضة ومواصفات عقودها لدى الحساب والكيان
        القانوني المعني. قد يحصل الموقع على عمولة
        من روابط الإحالة.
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
      title: "أفضل شركات تداول الذهب",
      href: LINKS.goldBrokers,
    },
    {
      icon: Globe2,
      title: "أفضل شركات تداول السلع",
      href: LINKS.commodityBrokers,
    },
    {
      icon: Scale,
      title: "مقارنة حسابات التداول",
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

              <ArrowLeft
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
      title: "مقارنة القوة النسبية",
      description:
        "تحديد ما إذا كان الذهب أو الفضة يتفوق على الآخر خلال فترة زمنية محددة.",
    },
    {
      icon: Activity,
      title: "تحليل الدورة الاقتصادية",
      description:
        "دراسة التغير في العلاقة بين الطلب الدفاعي على الذهب والطلب الصناعي والاستثماري على الفضة.",
    },
    {
      icon: ChartNoAxesCombined,
      title: "العودة إلى المتوسط",
      description:
        "مقارنة المستويات الحالية بالنطاقات والمتوسطات التاريخية، دون افتراض أن العودة إليها مضمونة.",
    },
    {
      icon: ArrowLeftRight,
      title: "التداول الزوجي",
      description:
        "دراسة استراتيجيات تجمع بين مركزين متعاكسين على الذهب والفضة للاستفادة من تغير الأداء النسبي.",
    },
  ];

  return (
    <Panel
      title="استخدامات نسبة الذهب إلى الفضة في التحليل"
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
      title="مقارنة القيمة الاسمية للذهب والفضة"
      icon={<Wallet size={21} />}
      footnote="مثال افتراضي لتوضيح تساوي القيمة الاسمية الابتدائية، ولا يمثل توصية بفتح صفقات أو ضماناً لتساوي المخاطر."
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-4">
        <div className="rounded-xl border border-[#ebdfbe] bg-[#fffcf4] p-3 text-center sm:p-6">
          <div className="text-sm font-black text-[#98731c] sm:text-base">
            الذهب
          </div>

          <div className="mt-4 text-xs text-slate-500">
            الكمية
          </div>

          <div className="mt-1 text-xl font-black text-[#102747] sm:text-2xl">
            1 أونصة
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
            الفضة
          </div>

          <div className="mt-4 text-xs text-slate-500">
            الكمية
          </div>

          <div className="mt-1 text-xl font-black text-[#102747] sm:text-2xl">
            70 أونصة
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
      title: "الأساس",
      gold: 4200,
      silver: 60,
    },
    {
      title: "تفوق الذهب",
      gold: 4500,
      silver: 60,
    },
    {
      title: "تفوق الفضة",
      gold: 4200,
      silver: 70,
    },
    {
      title: "ارتفاع متساوٍ نسبياً",
      gold: 4620,
      silver: 66,
    },
    {
      title: "انخفاض المعدنين",
      gold: 3900,
      silver: 50,
    },
  ];

  return (
    <Panel
      title="سيناريوهات حركة أسعار الذهب والفضة"
      icon={<Calculator size={21} />}
      footnote="سيناريوهات افتراضية مستقلة مقارنة بالحالة الأساسية، وليست توقعات لأسعار المعادن."
    >
      <DataTable
        headers={[
          "السيناريو",
          "الذهب",
          "الفضة",
          "النسبة",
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
      name: "الذهب",
      before: "$4,200",
      after: "$4,284",
      change: "+2%",
      color: "#be9842",
      width: "40%",
    },
    {
      name: "الفضة",
      before: "$60",
      after: "$63",
      change: "+5%",
      color: "#176ac8",
      width: "100%",
    },
  ];

  return (
    <Panel
      title="كيف تنخفض النسبة رغم ارتفاع المعدنين؟"
      icon={<TrendingUp size={21} />}
      footnote="مثال افتراضي يوضح تفوق الأداء النسبي للفضة، وليس توقعاً للأسعار."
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
              النسبة السابقة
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
              النسبة الجديدة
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
   COMMON MISTAKES
========================================================= */

function RatioRisksPanel() {
  const items = [
    {
      title: "اعتبار ارتفاع النسبة إشارة شراء مؤكدة",
      description:
        "قد تستمر النسبة عند مستويات مرتفعة لفترات طويلة، وقد ترتفع إلى مستويات أعلى.",
    },
    {
      title: "افتراض العودة الحتمية إلى المتوسط",
      description:
        "قد تتغير العلاقة طويلة الأجل نتيجة تغيرات هيكلية في الطلب والمعروض والسياسة النقدية.",
    },
    {
      title: "مساواة عدد اللوتات بين المعدنين",
      description:
        "قد تختلف أحجام عقود الذهب والفضة وقيمة الحركة السعرية لكل عقد بصورة كبيرة.",
    },
    {
      title: "تجاهل تكاليف الصفقات",
      description:
        "قد تؤثر فروق الأسعار والعمولات ورسوم التمويل والانزلاق السعري في النتائج.",
    },
    {
      title: "تجاهل اتجاه الأسعار المطلقة",
      description:
        "قد تنخفض النسبة بينما ينخفض سعر المعدنين معاً، أو ترتفع بينما ترتفع أسعارهما معاً.",
    },
    {
      title: "استخدام رافعة مالية مرتفعة",
      description:
        "قد تزيد الرافعة المالية من التعرض للخسائر ومتطلبات الهامش ومخاطر الإغلاق الإجباري.",
    },
  ];

  return (
    <Panel
      title="أخطاء شائعة عند تحليل نسبة الذهب والفضة"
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
      title: "توقعات أسعار الذهب 2027",
      href: LINKS.goldForecast,
      icon: TrendingUp,
    },
    {
      title: "توقعات أسعار الفضة 2027",
      href: LINKS.silverForecast,
      icon: ChartNoAxesCombined,
    },
    {
      title: "تأثير عوائد السندات على الذهب",
      href: LINKS.goldYields,
      icon: Landmark,
    },
    {
      title: "تأثير قرارات الفيدرالي على الذهب",
      href: LINKS.goldFed,
      icon: Globe2,
    },
    {
      title: "لماذا تشتري البنوك المركزية الذهب؟",
      href: LINKS.centralBanks,
      icon: ShieldCheck,
    },
    {
      title: "سبريد الذهب وتكاليف التداول",
      href: LINKS.goldSpread,
      icon: Calculator,
    },
  ];

  return (
    <Panel
      title="تابع تحليلات الذهب والمعادن الثمينة"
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

              <ArrowLeft
                size={15}
                className="shrink-0 text-[#176ac8] transition group-hover:-translate-x-1"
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
      title="المصادر والمراجع"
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

export default async function GoldSilverRatioArabicPage() {
  const brokers =
    await getFeaturedCommodityBrokers();

  return (
    <ArticleLayout
      language="ar"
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
            تُعد{" "}
            <Strong>
              نسبة الذهب إلى الفضة
              (Gold-Silver Ratio)
            </Strong>{" "}
            أحد المؤشرات التي يستخدمها المستثمرون
            والمتداولون لمقارنة أداء الذهب والفضة
            وفهم التغيرات في القيمة النسبية
            للمعدنين داخل الأسواق المالية العالمية.
          </Paragraph>

          <Paragraph>
            وبينما يركز كثير من المتداولين على
            سعر أونصة الذهب أو الفضة بصورة مستقلة،
            توفر هذه النسبة منظوراً مختلفاً يساعد
            على معرفة المعدن الذي يحقق أداءً أقوى
            مقارنة بالآخر.
          </Paragraph>

          <Paragraph>
            كما تتأثر العلاقة بين الذهب والفضة
            بعوامل اقتصادية متعددة، تشمل أسعار
            الفائدة الأمريكية والتضخم وقوة الدولار
            والطلب الاستثماري والصناعي على المعادن
            الثمينة.
          </Paragraph>

          <Paragraph>
            في هذا التقرير من بروكر العرب نستعرض
            كيفية حساب نسبة الذهب إلى الفضة،
            ودلالات ارتفاعها وانخفاضها، وأبرز
            مستوياتها التاريخية، وكيفية استخدامها
            ضمن تحليل أسواق المعادن.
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
        eyebrow="مؤشرات أسواق المعادن الثمينة"
        title="ما هي نسبة الذهب إلى الفضة؟"
      >
        <Paragraph>
          نسبة الذهب إلى الفضة هي مؤشر يقيس
          عدد أونصات الفضة التي تعادل القيمة
          السوقية لأونصة واحدة من الذهب.
        </Paragraph>

        <Paragraph>
          ويُعرف المؤشر في الأسواق المالية
          باسم{" "}
          <Strong>Gold-to-Silver Ratio</Strong>{" "}
          أو GSR، ويُحتسب بقسمة سعر أونصة الذهب
          على سعر أونصة الفضة، باستخدام وحدة
          القياس والعملة نفسها.
        </Paragraph>

        <Paragraph>
          فعندما تبلغ النسبة 70 إلى 1، يعني ذلك
          أن قيمة أونصة الذهب تعادل نظرياً
          قيمة 70 أونصة من الفضة وفق أسعار
          السوق المستخدمة في الحساب.
        </Paragraph>

        <Paragraph>
          وعلى عكس متابعة السعر المطلق للذهب
          أو الفضة، يركز هذا المؤشر على العلاقة
          السعرية بين المعدنين، مما يسمح بدراسة
          أيهما يحقق أداءً نسبياً أفضل مع مرور
          الوقت.
        </Paragraph>

        <SubHeading>
          الفرق بين نسبة الذهب والفضة وأسعارهما
        </SubHeading>

        <Paragraph>
          قد ترتفع أسعار الذهب والفضة بالتزامن،
          لكن إذا ارتفع الذهب بوتيرة أسرع،
          ترتفع النسبة بينهما.
        </Paragraph>

        <Paragraph>
          وقد ترتفع الفضة بوتيرة أسرع من الذهب،
          مما يؤدي إلى انخفاض النسبة، رغم
          ارتفاع سعر كلا المعدنين.
        </Paragraph>

        <Note
          title="النسبة ليست سعراً مستقلاً للمعدن"
          tone="blue"
        >
          لا تعبر نسبة الذهب إلى الفضة عن سعر
          الذهب أو الفضة بالدولار، بل تعبر عن
          العلاقة بين قيمتيهما. ولذلك لا يمكن
          تحديد اتجاه أسعار المعدنين المطلقة
          بالاعتماد على هذه النسبة وحدها.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="calculate-gold-silver-ratio"
        eyebrow="المعادلة والأمثلة الحسابية"
        title="كيفية حساب نسبة الذهب إلى الفضة"
      >
        <Paragraph>
          تعتبر طريقة حساب نسبة الذهب إلى الفضة
          بسيطة، إذ تعتمد على معرفة سعر أونصة
          الذهب وسعر أونصة الفضة في الوقت نفسه،
          ثم قسمة السعر الأول على الثاني.
        </Paragraph>

        <FormulaBox
          title="معادلة حساب نسبة الذهب إلى الفضة"
          formula="سعر أونصة الذهب ÷ سعر أونصة الفضة"
          result="4,200 ÷ 60 = 70"
          description="النسبة الناتجة هي 70 إلى 1."
        />

        <Paragraph>
          وإذا افترضنا أن سعر الذهب يبلغ 4,200
          دولار للأونصة، وسعر الفضة 60 دولاراً
          للأونصة، فإن نسبة الذهب إلى الفضة
          تبلغ 70.
        </Paragraph>

        <Panel
          title="أمثلة مختلفة على حساب النسبة"
          icon={<Calculator size={21} />}
          footnote="جميع الأسعار افتراضية، ومقومة بالدولار الأمريكي لكل أونصة تروي."
        >
          <DataTable
            headers={[
              "سعر الذهب",
              "سعر الفضة",
              "النسبة",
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
          حساب السعر النظري للفضة باستخدام النسبة
        </SubHeading>

        <Paragraph>
          يمكن أيضاً استخدام المعادلة بصورة
          عكسية لحساب السعر النظري للفضة إذا
          كان سعر الذهب ونسبة الذهب إلى الفضة
          معروفين.
        </Paragraph>

        <FormulaBox
          title="السعر النظري لأونصة الفضة"
          formula="سعر أونصة الذهب ÷ النسبة المفترضة"
          result="4,800 ÷ 60 = $80"
          description="عند افتراض سعر ذهب يبلغ 4,800 دولار ونسبة قدرها 60، يكون سعر الفضة النظري 80 دولاراً."
        />

        <Paragraph>
          لا يمثل هذا الحساب توقعاً مستقلاً
          لسعر الفضة، لأنه يعتمد على افتراضين
          قابلين للتغير، هما سعر الذهب والنسبة
          بين المعدنين.
        </Paragraph>

        <Note
          title="استخدام أسعار قابلة للمقارنة"
          tone="blue"
        >
          عند حساب النسبة يجب استخدام أسعار
          الذهب والفضة في التوقيت نفسه وبالعملة
          ووحدة الوزن نفسيهما. وقد تظهر فروق
          طفيفة بين مزودي الأسعار نتيجة اختلاف
          توقيت التسعير أو نوع السعر المستخدم.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="ratio-interpretation"
        eyebrow="قراءة مؤشر الذهب مقابل الفضة"
        title="ماذا يعني ارتفاع أو انخفاض نسبة الذهب إلى الفضة؟"
      >
        <Paragraph>
          يساعد تحليل اتجاه النسبة في فهم ما
          إذا كان الذهب أو الفضة يحقق أداءً
          نسبياً أقوى، لكنه لا يحدد بصورة
          مباشرة ما إذا كانت أسعار المعدنين
          ترتفع أو تنخفض.
        </Paragraph>

        <RatioMovementPanel />

        <SubHeading>
          ماذا يعني ارتفاع نسبة الذهب إلى الفضة؟
        </SubHeading>

        <Paragraph>
          عندما ترتفع النسبة من 70 إلى 80،
          تصبح أونصة الذهب معادلة لقيمة عدد
          أكبر من أونصات الفضة.
        </Paragraph>

        <Paragraph>
          وقد يحدث ذلك نتيجة ارتفاع الذهب
          بوتيرة أسرع من الفضة، أو انخفاض
          الفضة بوتيرة أكبر من الذهب، أو
          ارتفاع أحد المعدنين بالتزامن مع
          انخفاض الآخر.
        </Paragraph>

        <SubHeading>
          ماذا يعني انخفاض نسبة الذهب إلى الفضة؟
        </SubHeading>

        <Paragraph>
          يشير انخفاض النسبة إلى تحسن الأداء
          النسبي للفضة مقارنة بالذهب.
        </Paragraph>

        <Paragraph>
          وقد يتزامن ذلك مع زيادة الطلب الصناعي
          أو الاستثماري على الفضة، أو تراجع
          الطلب النسبي على الذهب، أو عوامل
          أخرى تؤثر في المعدنين بدرجات مختلفة.
        </Paragraph>

        <SubHeading>
          هل ارتفاع النسبة يعني أن الفضة رخيصة؟
        </SubHeading>

        <Paragraph>
          قد ينظر بعض المحللين إلى ارتفاع
          النسبة مقارنة بمتوسطاتها التاريخية
          بوصفه مؤشراً على انخفاض القيمة
          النسبية للفضة مقابل الذهب.
        </Paragraph>

        <Paragraph>
          لكن القيمة النسبية لا تعني بالضرورة
          أن الفضة مقومة بأقل من قيمتها العادلة،
          فقد يكون اتساع النسبة نتيجة تغير
          حقيقي في الطلب والمعروض أو ارتفاع
          جاذبية الذهب الاستثمارية.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="historical-ratio"
        eyebrow="الدورات التاريخية للمعادن الثمينة"
        title="كيف تغيرت نسبة الذهب إلى الفضة عبر التاريخ؟"
      >
        <Paragraph>
          شهدت العلاقة السعرية بين الذهب
          والفضة تغيرات كبيرة عبر العقود،
          خصوصاً بعد الانتقال إلى أسواق
          التسعير الحديثة التي تحدد فيها
          الأسعار وفق العرض والطلب.
        </Paragraph>

        <Paragraph>
          وبحسب تحليل منشور من مجموعة
          CME Group، تباينت النسبة بصورة
          ملحوظة خلال السنوات السابقة،
          إذ اقتربت من 30 في عام 2011،
          ووصلت إلى نحو 120 في عام 2020.
        </Paragraph>

        <HistoricalRatioPanel />

        <SubHeading>
          نسبة الذهب إلى الفضة خلال عام 2011
        </SubHeading>

        <Paragraph>
          شهدت الفضة خلال عام 2011 ارتفاعات
          سعرية قوية مقارنة بالذهب، مما أدى
          إلى انخفاض النسبة بصورة ملحوظة.
        </Paragraph>

        <Paragraph>
          ويوضح هذا المثال كيف يمكن لتحسن
          الطلب الاستثماري على الفضة وقوة
          أدائها أن يضيقا الفارق النسبي
          بين المعدنين.
        </Paragraph>

        <SubHeading>
          نسبة الذهب إلى الفضة خلال أزمة 2020
        </SubHeading>

        <Paragraph>
          خلال اضطرابات الأسواق المرتبطة
          بجائحة كورونا، اتسعت النسبة بشكل
          كبير مع تزايد الطلب الدفاعي على
          الذهب وتنامي المخاوف بشأن النشاط
          الصناعي والاقتصادي العالمي.
        </Paragraph>

        <Paragraph>
          وتبرز هذه الفترة أهمية فهم الظروف
          الاقتصادية التي تقف خلف المستويات
          المرتفعة أو المنخفضة، بدلاً من
          التعامل معها بوصفها إشارات سعرية
          مستقلة.
        </Paragraph>

        <Note
          title="هل توجد نسبة تاريخية طبيعية؟"
          tone="blue"
        >
          لا يوجد مستوى واحد يمكن اعتباره
          القيمة الطبيعية الثابتة لنسبة
          الذهب إلى الفضة. تختلف المتوسطات
          بحسب الفترة التاريخية المستخدمة،
          كما تتغير الظروف الاقتصادية
          والاستخدامات الصناعية للمعدنين
          مع مرور الوقت.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="ratio-drivers"
        eyebrow="الاقتصاد العالمي والعرض والطلب"
        title="ما العوامل التي تؤثر في نسبة الذهب إلى الفضة؟"
      >
        <Paragraph>
          على الرغم من تصنيف الذهب والفضة
          ضمن المعادن الثمينة، فإن استخداماتهما
          الاقتصادية ومصادر الطلب عليهما
          تختلف بدرجة مهمة.
        </Paragraph>

        <MetalsComparison />

        <Paragraph>
          يحتفظ الذهب بأهمية كبيرة كأصل
          استثماري واحتياطي، بينما تجمع الفضة
          بين خصائص المعادن الثمينة ودورها
          الواسع في الاستخدامات الصناعية.
        </Paragraph>

        <EconomicDrivers />

        <SubHeading>
          تأثير أسعار الفائدة الأمريكية
        </SubHeading>

        <Paragraph>
          تؤثر أسعار الفائدة والعوائد الحقيقية
          في جاذبية الأصول التي لا توفر
          تدفقات نقدية دورية، ومن بينها
          الذهب والفضة.
        </Paragraph>

        <Paragraph>
          لكن استجابة المعدنين للتغير في
          السياسة النقدية قد تختلف، خصوصاً
          إذا تزامنت قرارات الفائدة مع تغير
          توقعات النمو الاقتصادي والطلب
          الصناعي العالمي.
        </Paragraph>

        <Paragraph>
          يمكن متابعة{" "}
          <InternalLink href={LINKS.fed}>
            أسعار الفائدة الأمريكية
          </InternalLink>{" "}
          والرجوع إلى تحليلنا حول{" "}
          <InternalLink href={LINKS.goldFed}>
            تأثير قرارات الفيدرالي على الذهب
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          أهمية الطلب الصناعي على الفضة
        </SubHeading>

        <Paragraph>
          يُستخدم معدن الفضة في العديد من
          التطبيقات الصناعية، بما يشمل
          الإلكترونيات والطاقة الشمسية
          والبنية التحتية الكهربائية.
        </Paragraph>

        <Paragraph>
          وبحسب بيانات تقرير World Silver
          Survey 2026، بلغ الطلب الصناعي
          على الفضة خلال عام 2025 نحو
          657.4 مليون أونصة، من إجمالي
          طلب عالمي بلغ 1,130.6 مليون
          أونصة.
        </Paragraph>

        <SilverDemandPanel />

        <Paragraph>
          ويعني ذلك أن النشاط الصناعي يمثل
          عاملاً مهماً في تحليل أسعار الفضة
          مقارنة بالذهب، خصوصاً خلال مراحل
          التباطؤ أو التعافي الاقتصادي.
        </Paragraph>

        <SubHeading>
          تأثير مشتريات البنوك المركزية
        </SubHeading>

        <Paragraph>
          يمثل الطلب على الذهب من البنوك
          المركزية أحد العوامل التي تميز سوق
          الذهب عن سوق الفضة في الاقتصاد
          الحديث.
        </Paragraph>

        <Paragraph>
          وقد يدعم ارتفاع الطلب الرسمي
          أداء الذهب بصورة أكبر من الفضة،
          لكن الأثر النهائي على النسبة يظل
          مرتبطاً أيضاً بعوامل الطلب والمعروض
          الخاصة بسوق الفضة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="gold-silver-brokers"
        eyebrow="تداول المعادن الثمينة"
        title="شركات تداول الذهب والفضة عبر الإنترنت"
      >
        <Paragraph>
          تتيح بعض شركات التداول الوصول إلى
          أدوات مالية مرتبطة بأسعار الذهب
          والفضة، ومن أبرزها عقود الفروقات
          (CFDs)، التي تظهر عادة تحت الرمزين
          XAUUSD وXAGUSD.
        </Paragraph>

        <Paragraph>
          ولأن مواصفات العقود تختلف بين
          الشركات والحسابات، فمن المهم
          مراجعة حجم العقد وقيمة الحركة
          السعرية والسبريد والعمولات ومتطلبات
          الهامش لكل معدن بصورة مستقلة.
        </Paragraph>

        <CommodityBrokerCards
          brokers={brokers}
        />

        <BrokerComparisonLinks />

        <SubHeading>
          أهم الفروق عند مقارنة عقود الذهب والفضة
        </SubHeading>

        <Panel
          title="مواصفات يجب مراجعتها قبل تداول المعدنين"
          icon={<Layers3 size={21} />}
        >
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
            {[
              "حجم العقد وعدد الأونصات لكل لوت",
              "الحد الأدنى لحجم الصفقة",
              "السبريد وعمولات التنفيذ",
              "متطلبات الهامش والرافعة المالية",
              "رسوم تبييت الصفقات",
              "ساعات التداول وسياسة تنفيذ الأوامر",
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
          لا يعني توفر الذهب والفضة لدى
          الوسيط أن مواصفات التداول ستكون
          متساوية بين المعدنين، كما أن
          تساوي عدد اللوتات لا يعني بالضرورة
          تساوي القيمة الاسمية أو المخاطر.
        </Paragraph>

        <Paragraph>
          ويمكن الرجوع إلى دليل{" "}
          <InternalLink href={LINKS.goldTrading}>
            كيفية تداول الذهب للمبتدئين
          </InternalLink>{" "}
          لفهم آلية العقود والأحجام والهامش.
        </Paragraph>

        <Note
          title="مقارنة شركات التداول"
          tone="blue"
        >
          ينبغي عدم الاعتماد على السبريد
          المعلن أو الرافعة المالية وحدهما
          عند مقارنة الوسطاء، بل النظر أيضاً
          إلى التراخيص وشروط الحساب وسياسة
          تنفيذ الأوامر وحماية أموال العملاء.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="trading-applications"
        eyebrow="التحليل النسبي للمعادن"
        title="كيف يستخدم المتداولون نسبة الذهب إلى الفضة؟"
      >
        <Paragraph>
          تُستخدم نسبة الذهب إلى الفضة
          باعتبارها أداة مساندة لتحليل المعادن
          الثمينة، سواء عند دراسة اتجاهات
          الأسعار طويلة الأجل أو مقارنة
          أداء المعدنين خلال فترات زمنية
          أقصر.
        </Paragraph>

        <TradingApplications />

        <SubHeading>
          تحليل القوة النسبية للذهب والفضة
        </SubHeading>

        <Paragraph>
          يمكن للمتداول مقارنة حركة النسبة
          مع حركة أسعار الذهب والفضة لمعرفة
          ما إذا كان تغير العلاقة ناتجاً عن
          قوة الذهب أو ضعف الفضة أو تغير
          المعدنين معاً.
        </Paragraph>

        <Paragraph>
          كما تساعد مقارنة النسبة عبر
          فترات زمنية متعددة على فهم العلاقة
          بين أداء المعدنين والتغيرات في
          الأوضاع الاقتصادية العالمية.
        </Paragraph>

        <SubHeading>
          استراتيجية العودة إلى المتوسط
        </SubHeading>

        <Paragraph>
          يعتمد مفهوم العودة إلى المتوسط
          (Mean Reversion) على دراسة احتمال
          رجوع النسبة إلى مستويات أقرب من
          متوسطاتها السابقة بعد ابتعادها
          عنها بدرجة كبيرة.
        </Paragraph>

        <Paragraph>
          إلا أن هذه الفرضية قد لا تتحقق،
          خصوصاً عندما تنتج المستويات الجديدة
          عن تغيرات هيكلية في الطلب أو المعروض
          أو الظروف النقدية.
        </Paragraph>

        <SubHeading>
          التداول الزوجي بين الذهب والفضة
        </SubHeading>

        <Paragraph>
          يُعرف التداول الزوجي باسم Pairs
          Trading، وهو أحد الأساليب التي
          تدرس أداء أصلين ماليين مقابل
          بعضهما بدلاً من التركيز على الاتجاه
          المطلق لأصل واحد.
        </Paragraph>

        <Paragraph>
          ويتطلب تطبيق هذا المفهوم على
          الذهب والفضة دراسة القيمة الاسمية
          للمركزين، وأحجام العقود، والتقلبات
          والارتباط السعري بين المعدنين.
        </Paragraph>

        <ExposureExample />

        <Paragraph>
          في المثال أعلاه تتساوى القيمة
          الاسمية الابتدائية لأونصة واحدة
          من الذهب مع 70 أونصة من الفضة،
          إلا أن هذا التساوي لا يعني أن
          المركزين يمتلكان مستوى المخاطر
          نفسه.
        </Paragraph>

        <Note
          title="التداول الزوجي لا يلغي المخاطر"
          tone="amber"
        >
          قد تتغير العلاقة بين الذهب والفضة
          بصورة غير متوقعة، كما قد يتعرض
          المركزان للخسارة نتيجة تغير الأسعار
          وتكاليف التداول ومتطلبات الهامش.
          ولا يضمن تساوي القيمة الاسمية
          تحييد جميع المخاطر.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="ratio-scenarios"
        eyebrow="أمثلة عملية لتحليل حركة الأسعار"
        title="سيناريوهات ارتفاع وانخفاض نسبة الذهب إلى الفضة"
      >
        <Paragraph>
          لفهم حركة النسبة بصورة عملية،
          يمكن دراسة عدة سيناريوهات افتراضية
          تتغير خلالها أسعار الذهب والفضة
          بمعدلات مختلفة.
        </Paragraph>

        <ScenarioTable />

        <SubHeading>
          السيناريو الأول: ارتفاع الذهب واستقرار الفضة
        </SubHeading>

        <Paragraph>
          إذا ارتفع الذهب من 4,200 إلى
          4,500 دولار بينما بقيت الفضة
          عند 60 دولاراً، ترتفع النسبة
          من 70 إلى 75، نتيجة تفوق أداء
          الذهب.
        </Paragraph>

        <SubHeading>
          السيناريو الثاني: ارتفاع الفضة واستقرار الذهب
        </SubHeading>

        <Paragraph>
          إذا بقي الذهب عند 4,200 دولار
          وارتفعت الفضة من 60 إلى 70
          دولاراً، تنخفض النسبة إلى 60،
          نتيجة قوة الأداء النسبي للفضة.
        </Paragraph>

        <SubHeading>
          السيناريو الثالث: ارتفاع المعدنين معاً
        </SubHeading>

        <Paragraph>
          قد ترتفع أسعار الذهب والفضة
          في الوقت نفسه، لكن اختلاف
          نسبة الارتفاع بينهما يؤدي إلى
          تغير النسبة.
        </Paragraph>

        <RelativePerformanceExample />

        <Paragraph>
          في هذا المثال ارتفع الذهب بنسبة
          2%، بينما ارتفعت الفضة بنسبة
          5%، مما أدى إلى انخفاض نسبة
          الذهب إلى الفضة من 70 إلى 68.
        </Paragraph>

        <SubHeading>
          السيناريو الرابع: انخفاض المعدنين معاً
        </SubHeading>

        <Paragraph>
          إذا انخفض الذهب من 4,200 إلى
          3,900 دولار، وانخفضت الفضة
          من 60 إلى 50 دولاراً، ترتفع
          النسبة إلى 78، رغم انخفاض
          سعر الذهب نفسه.
        </Paragraph>

        <Paragraph>
          ويؤكد ذلك أن ارتفاع النسبة
          لا يشترط ارتفاع الذهب، وانخفاضها
          لا يشترط ارتفاع الفضة، وإنما
          يعتمد اتجاهها على الأداء النسبي
          بين المعدنين.
        </Paragraph>

        <Panel
          title="توقعات أسعار المعادن الثمينة 2027"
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
                توقعات أسعار الذهب 2027
              </span>

              <ArrowLeft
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
                توقعات أسعار الفضة 2027
              </span>

              <ArrowLeft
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
        eyebrow="حدود المؤشر وإدارة المخاطر"
        title="مخاطر الاعتماد على نسبة الذهب إلى الفضة"
      >
        <Paragraph>
          على الرغم من أهمية نسبة الذهب
          إلى الفضة في تحليل العلاقة بين
          المعدنين، فإن استخدامها بصورة
          منفردة قد يؤدي إلى استنتاجات
          غير دقيقة.
        </Paragraph>

        <RatioRisksPanel />

        <SubHeading>
          تأثير تكاليف التداول في استراتيجيات المعادن
        </SubHeading>

        <Paragraph>
          عند دراسة استراتيجيات تشمل الذهب
          والفضة، يجب مراعاة تكاليف كل
          مركز، بما في ذلك السبريد والعمولات
          ورسوم التمويل والانزلاق السعري.
        </Paragraph>

        <Paragraph>
          وقد تؤدي تكاليف تنفيذ مركزين
          ماليين إلى التأثير بصورة كبيرة
          في النتائج، حتى عندما تتحرك
          نسبة الذهب إلى الفضة في الاتجاه
          المتوقع.
        </Paragraph>

        <Paragraph>
          لمعرفة المزيد عن هذه التكاليف،
          يمكن مراجعة دليل{" "}
          <InternalLink href={LINKS.goldSpread}>
            سبريد الذهب وتكاليف التداول
          </InternalLink>{" "}
          ودليل{" "}
          <InternalLink href={LINKS.slippage}>
            الانزلاق السعري في الفوركس
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          هل يمكن الاعتماد على النسبة للتنبؤ بالأسعار؟
        </SubHeading>

        <Paragraph>
          توفر النسبة معلومات مفيدة حول
          الأداء النسبي للمعدنين، لكنها لا
          تكفي وحدها لتحديد السعر المستقبلي
          للذهب أو الفضة.
        </Paragraph>

        <Paragraph>
          ويظل تحليل السياسة النقدية
          والطلب الصناعي والاقتصاد العالمي
          والظروف الجيوسياسية والعرض والطلب
          ضرورياً للحصول على صورة أكثر
          شمولاً عن أسواق المعادن الثمينة.
        </Paragraph>

        <SubHeading>
          الخلاصة
        </SubHeading>

        <Paragraph>
          تعتبر نسبة الذهب إلى الفضة إحدى
          الأدوات المفيدة لفهم العلاقة السعرية
          بين المعدنين ومقارنة قوتهما النسبية
          خلال الدورات الاقتصادية المختلفة.
        </Paragraph>

        <Paragraph>
          لكن ارتفاع النسبة أو انخفاضها
          لا يمثل بحد ذاته توصية بالشراء
          أو البيع، كما لا يضمن عودتها
          إلى متوسط تاريخي محدد.
        </Paragraph>

        <Paragraph>
          وتزداد فائدة المؤشر عند استخدامه
          إلى جانب التحليل الاقتصادي
          والتحليل الفني وبيانات العرض
          والطلب، مع مراعاة اختلاف خصائص
          الذهب والفضة وتكاليف التداول
          ومخاطره.
        </Paragraph>

        <RelatedArticles />
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="الأسئلة الشائعة"
        title="الأسئلة الشائعة حول نسبة الذهب إلى الفضة"
      >
        <FAQItem question="ما هي نسبة الذهب إلى الفضة؟">
          هي مؤشر يقيس عدد أونصات الفضة
          التي تعادل قيمة أونصة واحدة من
          الذهب، ويُستخدم لمقارنة القيمة
          والأداء النسبي للمعدنين.
        </FAQItem>

        <FAQItem question="كيف يتم حساب نسبة الذهب إلى الفضة؟">
          تُحسب بقسمة سعر أونصة الذهب على
          سعر أونصة الفضة، باستخدام العملة
          ووحدة الوزن والتوقيت نفسيهما.
        </FAQItem>

        <FAQItem question="ما هي النسبة الطبيعية بين الذهب والفضة؟">
          لا توجد نسبة طبيعية ثابتة، لأن
          العلاقة تتغير وفق الظروف الاقتصادية
          والطلب والمعروض والسياسة النقدية.
          ويمكن دراسة المتوسطات التاريخية
          ضمن فترات زمنية محددة.
        </FAQItem>

        <FAQItem question="ماذا يعني وصول نسبة الذهب إلى الفضة إلى 100؟">
          يعني أن قيمة أونصة واحدة من
          الذهب تعادل قيمة 100 أونصة من
          الفضة وفق الأسعار المستخدمة
          في الحساب. ولا يمثل ذلك وحده
          إشارة شراء أو بيع.
        </FAQItem>

        <FAQItem question="هل انخفاض النسبة يعني ارتفاع سعر الفضة؟">
          ليس بالضرورة. يعني انخفاض النسبة
          أن الفضة تحقق أداءً نسبياً أفضل
          من الذهب. وقد يحدث ذلك أثناء
          ارتفاع المعدنين أو انخفاضهما.
        </FAQItem>

        <FAQItem question="هل ارتفاع النسبة يعني أن الفضة مقومة بأقل من قيمتها؟">
          قد يشير ارتفاع النسبة إلى انخفاض
          القيمة النسبية للفضة مقارنة بالذهب،
          لكنه لا يثبت أن سعر الفضة أقل
          من قيمتها العادلة أو أنها سترتفع
          مستقبلاً.
        </FAQItem>

        <FAQItem question="لماذا تختلف حركة أسعار الذهب والفضة؟">
          تختلف مصادر الطلب والاستخدامات
          الاقتصادية للمعدنين. ويتميز الذهب
          بدوره الاستثماري والاحتياطي، بينما
          تتأثر الفضة أيضاً بدرجة كبيرة
          بالطلب الصناعي.
        </FAQItem>

        <FAQItem question="هل يمكن تداول نسبة الذهب إلى الفضة مباشرة؟">
          تُستخدم النسبة أساساً لأغراض
          التحليل، وقد تتوفر لدى بعض
          الأسواق أو المزودين أدوات مرتبطة
          بالأداء النسبي للمعدنين. كما توجد
          استراتيجيات تجمع بين مراكز على
          الذهب والفضة، لكنها تتضمن مخاطر
          وتكاليف مستقلة.
        </FAQItem>

        <FAQItem question="هل حجم عقد الذهب يساوي حجم عقد الفضة؟">
          ليس بالضرورة. تختلف أحجام العقود
          وقيمة الحركة السعرية ومتطلبات
          الهامش بحسب الأداة والوسيط
          والحساب، ولذلك يجب مراجعة
          مواصفات كل عقد بصورة مستقلة.
        </FAQItem>

        <FAQItem question="هل يمكن استخدام نسبة الذهب إلى الفضة للتوقعات المستقبلية؟">
          يمكن استخدامها كأحد عناصر تحليل
          المعادن الثمينة ومقارنة أدائها
          النسبي، لكنها لا تكفي وحدها
          لتحديد الأسعار المستقبلية أو
          ضمان اتجاه معين للسوق.
        </FAQItem>

        <SourcesPanel />

        <Note
          title="تنبيه المخاطر"
          tone="amber"
        >
          تُقدم هذه المقالة لأغراض تعليمية
          وتحليلية فقط، ولا تمثل توصية
          استثمارية. ينطوي تداول المعادن
          الثمينة وعقود الفروقات باستخدام
          الرافعة المالية على مخاطر مرتفعة،
          وقد يؤدي إلى خسارة رأس المال.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}