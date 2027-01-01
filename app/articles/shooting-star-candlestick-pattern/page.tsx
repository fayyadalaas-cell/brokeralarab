import Link from "next/link";
import type { ReactNode } from "react";
import { createClient } from "@/lib/supabase/server";

import {
  Activity,
  ArrowLeft,
  BarChart3,
  ChartCandlestick,
  CheckCircle2,
  Clock3,
  ExternalLink,
  Globe2,
  Layers3,
  Scale,
  ShieldCheck,
  Target,
  TrendingDown,
  TrendingUp,
  AlertTriangle,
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

const SLUG = "shooting-star-candlestick-pattern";
const CATEGORY = "تعلم التداول";
const CATEGORY_HREF = "/learn-trading";
const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "شرح شمعة الشهاب في التداول",
  seoTitle: "شرح شمعة الشهاب في التداول",
  shortTitle: "شمعة الشهاب في التداول",
  description:
    "تعرف على شمعة الشهاب Shooting Star وشروط تكوّنها ودلالتها بعد الصعود، والفرق بينها وبين المطرقة المقلوبة وكيفية تأكيد النموذج مع أمثلة ورسوم بيانية.",
  author: "فريق بروكر العرب",
  published: "2027-01-01",
  modified: "2027-01-01",
  articleType: "الشموع اليابانية والتحليل الفني",
  heroAlt:
    "شمعة الشهاب ذات الجسم الصغير والظل العلوي الطويل عند قمة اتجاه سعري صاعد",
  heroCaption:
    "شمعة الشهاب نموذج انعكاسي هابط محتمل يعكس عدم قدرة السعر على المحافظة على المستويات المرتفعة بعد اتجاه صاعد.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  education: CATEGORY_HREF,
  technical: "/articles/what-is-technical-analysis",
  fundamental: "/articles/what-is-fundamental-analysis",
  hammer: "/articles/hammer-candlestick-pattern",
  invertedHammer: "/articles/inverted-hammer-candlestick-pattern",
  hangingMan: "/articles/hanging-man-candlestick-pattern",
  doji: "/articles/doji-candlestick-pattern",
  divergence: "/articles/divergence-in-trading",
  macd: "/articles/macd-indicator",
  atr: "/articles/atr-indicator",
  risk: "/articles/forex-risk-money-management",
  fibonacci: "/articles/fibonacci-trading-levels",
  headShoulders: "/articles/head-and-shoulders-pattern",
  eurusd: "/articles/how-to-trade-eurusd",
  gold: "/articles/gold-trading-for-beginners",
  spread: "/articles/fixed-vs-variable-spread",
  slippage: "/articles/forex-slippage",
  marketHours: "/articles/forex-market-hours",
  riskCalculator: "/tools/risk-calculator",
  fibonacciCalculator: "/tools/fibonacci-calculator",
  broker: "/brokers/icmarkets",
};

/* =========================================================
   SOURCES
========================================================= */

const SOURCES = [
  {
    title: "StockCharts ChartSchool – مرجع الشموع اليابانية",
    url: "https://chartschool.stockcharts.com/table-of-contents/chart-analysis/candlestick-charts/introduction-to-candlesticks",
  },
  {
    title: "TradingView – نموذج شمعة الشهاب",
    url: "https://www.tradingview.com/support/solutions/43000583789-shooting-star-bearish/",
  },
];

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  { id: "what-is-shooting-star", label: "ما هي شمعة الشهاب؟" },
  { id: "shooting-star-shape", label: "شكل الشمعة وشروط تكوّنها" },
  { id: "shooting-star-color", label: "شمعة الشهاب الحمراء والخضراء" },
  { id: "shooting-star-psychology", label: "سيكولوجية تكوّن الشمعة" },
  { id: "shooting-star-location", label: "دلالة الشهاب بعد الصعود والهبوط" },
  { id: "shooting-star-gap", label: "علاقة الفجوات السعرية بالنموذج" },
  { id: "shooting-star-confirmation", label: "كيفية تأكيد شمعة الشهاب" },
  { id: "shooting-star-resistance", label: "شمعة الشهاب عند المقاومة" },
  { id: "shooting-star-trading", label: "أمثلة عملية في التداول" },
  { id: "shooting-star-failure", label: "متى يفشل نموذج الشهاب؟" },
  { id: "shooting-star-indicators", label: "استخدام المؤشرات الفنية" },
  { id: "shooting-star-timeframes", label: "الأطر الزمنية" },
  { id: "shooting-star-success", label: "نسبة نجاح شمعة الشهاب" },
  { id: "similar-patterns", label: "الفرق بينها وبين الشموع الأخرى" },
  { id: "risk-management", label: "إدارة المخاطر ورأس المال" },
  { id: "common-mistakes", label: "الأخطاء الشائعة" },
  { id: "summary", label: "الخلاصة" },
  { id: "faq", label: "الأسئلة الشائعة" },
];

/* =========================================================
   SEO
========================================================= */

const ARTICLE_SEO: ArticleSEOConfig = {
  language: "ar",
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
    "شمعة الشهاب",
    "الشموع اليابانية",
    "التحليل الفني",
    "النماذج الانعكاسية الهابطة",
    "تعلم التداول",
  ],
  keywords: [
    "شمعة الشهاب",
    "شرح شمعة الشهاب",
    "شمعة الشهاب في التداول",
    "نموذج الشهاب",
    "شمعة النجم الساقط",
    "شمعة النجمة الطائرة",
    "شمعة الشهاب الحمراء",
    "شمعة الشهاب الخضراء",
    "شمعة الشهاب بعد الصعود",
    "شمعة الشهاب بعد الهبوط",
    "الفرق بين الشهاب والمطرقة المقلوبة",
    "الفرق بين الشهاب والرجل المشنوق",
    "تأكيد شمعة الشهاب",
    "نسبة نجاح شمعة الشهاب",
    "Shooting Star",
    "Shooting Star Candlestick",
  ],
  about: [
    { "@type": "Thing", name: "Shooting Star Candlestick" },
    { "@type": "Thing", name: "Japanese Candlestick Patterns" },
    { "@type": "Thing", name: "Bearish Reversal Patterns" },
    { "@type": "Thing", name: "Technical Analysis" },
    { "@type": "Thing", name: "Price Action Trading" },
  ],
  sources: SOURCES,
};

export const metadata = createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   BROKER DATA
========================================================= */

type FeaturedBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  real_account_url: string | null;
};

async function getFeaturedBroker(): Promise<FeaturedBroker | null> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select("slug,name,name_en,logo,real_account_url")
      .eq("slug", "icmarkets")
      .eq("publication_status", "published")
      .eq("is_full_review", true)
      .maybeSingle();

    if (error) return null;

    return data as FeaturedBroker | null;
  } catch {
    return null;
  }
}

function safeExternalUrl(value: string | null): string | null {
  if (!value) return null;

  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

/* =========================================================
   COLORS AND TYPES
========================================================= */

const COLORS = {
  navy: "#102640",
  blue: "#176ac8",
  gold: "#d4ad51",
  green: "#059669",
  red: "#dc2626",
  muted: "#64748b",
};

type Candle = {
  open: number;
  high: number;
  low: number;
  close: number;
};

type Variant =
  | "uptrend"
  | "confirmed"
  | "failed"
  | "downtrend"
  | "sideways";

type CandleVariant =
  | "red"
  | "green"
  | "hammer"
  | "hanging"
  | "gravestone";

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
      className="font-bold !text-[#176ac8] underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  );
}

/* =========================================================
   PANEL
========================================================= */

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
    <div className="my-5 overflow-hidden rounded-xl border border-slate-200 bg-[#f3f6f9] sm:my-7">
      <div className="flex items-center gap-2.5 bg-[#102640] px-3.5 py-3 sm:px-5 sm:py-4">
        {icon && (
          <span className="shrink-0 text-[#d9b65c]">
            {icon}
          </span>
        )}

        <div className="min-w-0 text-[14px] font-black leading-6 text-white sm:text-[17px]">
          {title}
        </div>
      </div>

      <div className="p-3 sm:p-5">
        {children}
      </div>

      {footnote && (
        <div className="border-t border-slate-200 px-3.5 py-3 text-[11px] leading-6 text-slate-500 sm:px-5 sm:text-[12px]">
          {footnote}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   TABLE
========================================================= */

function DataTable({
  headers,
  rows,
  minWidth = 440,
}: {
  headers: string[];
  rows: ReactNode[][];
  minWidth?: number;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table
          dir="rtl"
          className="w-full border-collapse text-[12px] leading-6 sm:text-[14px]"
          style={{ minWidth }}
        >
          <thead>
            <tr className="bg-[#e8eff7]">
              {headers.map((header, index) => (
                <th
                  key={header}
                  scope="col"
                  className={`border-b border-slate-200 px-3 py-3 font-black text-[#102640] sm:px-5 sm:py-4 ${
                    index === 0 ? "text-right" : "text-center"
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
                className={rowIndex % 2 === 0 ? "bg-white" : "bg-[#f8fafc]"}
              >
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={`border-b border-slate-100 px-3 py-3 align-middle text-slate-700 sm:px-5 sm:py-4 ${
                      cellIndex === 0
                        ? "text-right font-bold text-[#102640]"
                        : "text-center"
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
    </div>
  );
}

/* =========================================================
   INFORMATION CARDS
========================================================= */

function InfoCards({
  items,
}: {
  items: {
    title: string;
    description: string;
    icon: ReactNode;
  }[];
}) {
  return (
    <div className="grid auto-rows-fr gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.title}
          className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
        >
          <div className="flex items-center gap-2.5">
            <span className="shrink-0 text-[#176ac8]">
              {item.icon}
            </span>

            <div className="text-[13px] font-black leading-6 text-[#102640] sm:text-[15px]">
              {item.title}
            </div>
          </div>

          <div className="mt-2 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
            {item.description}
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   SINGLE CANDLE GRAPHIC
========================================================= */

function CandleIcon({
  variant,
}: {
  variant: CandleVariant;
}) {
  const lowerShadow =
    variant === "hammer" ||
    variant === "hanging";

  const gravestone = variant === "gravestone";

  const color =
    variant === "green" || variant === "hammer"
      ? COLORS.green
      : gravestone
        ? COLORS.gold
        : COLORS.red;

  return (
    <svg
      viewBox="0 0 180 150"
      direction="ltr"
      role="img"
      aria-label="رسم توضيحي لنموذج الشمعة اليابانية"
      className="mx-auto !block h-[110px] w-full sm:h-[145px]"
    >
      <rect
        x="0" y="0"
        width="180" height="150"
        rx="9"
        fill="#f3f6f9"
      />

      <line
        x1="90" y1="23"
        x2="90" y2="129"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {gravestone ? (
        <line
          x1="65" y1="129"
          x2="115" y2="129"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
        />
      ) : (
        <rect
          x="70"
          y={lowerShadow ? 27 : 99}
          width="40"
          height="26"
          rx="2"
          fill={color}
        />
      )}
    </svg>
  );
}

/* =========================================================
   CANDLE ANATOMY
========================================================= */

function ShootingStarAnatomy() {
  return (
    <Panel
      title="مكونات شمعة الشهاب"
      icon={<ChartCandlestick size={21} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-white p-3">
          <svg
            viewBox="0 0 340 260"
            direction="ltr"
            role="img"
            aria-label="شمعة الشهاب ذات الجسم السفلي الصغير والظل العلوي الطويل"
            className="!block h-auto w-full max-w-[430px]"
          >
            <line
              x1="155" y1="30"
              x2="155" y2="232"
              stroke={COLORS.red}
              strokeWidth="5"
              strokeLinecap="round"
            />

            <rect
              x="129" y="175"
              width="52" height="44"
              rx="2"
              fill={COLORS.red}
            />

            <line
              x1="87" y1="30"
              x2="87" y2="175"
              stroke={COLORS.gold}
              strokeWidth="2"
            />

            <line x1="80" y1="30" x2="94" y2="30" stroke={COLORS.gold} strokeWidth="2" />
            <line x1="80" y1="175" x2="94" y2="175" stroke={COLORS.gold} strokeWidth="2" />

            <text
              x="74"
              y="100"
              direction="rtl"
              textAnchor="start"
              fontSize="11"
              fontWeight="700"
              fill={COLORS.navy}
            >
              الظل العلوي
            </text>

            {[
              { y: 30, label: "أعلى سعر", offset: 4 },
              { y: 175, label: "الافتتاح", offset: 4 },
              { y: 219, label: "الإغلاق", offset: 0 },
              { y: 232, label: "أدنى سعر", offset: 8 },
            ].map((item) => (
              <g key={item.label}>
                <line
                  x1="186"
                  y1={item.y}
                  x2="246"
                  y2={item.y}
                  stroke="#94a3b8"
                  strokeDasharray="4 4"
                />

                <text
                  x="325"
                  y={item.y + item.offset}
                  direction="rtl"
                  textAnchor="start"
                  fontSize="11"
                  fontWeight="600"
                  fill={COLORS.navy}
                >
                  {item.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="grid gap-2.5">
          {[
            ["جسم حقيقي صغير", "يقع بالقرب من الجزء السفلي للنطاق السعري للشمعة."],
            ["ظل علوي طويل", "يبلغ عادة ضعف طول الجسم الحقيقي على الأقل."],
            ["ظل سفلي قصير", "قد يكون صغيراً جداً أو غير موجود."],
            ["اتجاه صاعد سابق", "السياق الفني الذي يميز الشهاب عن المطرقة المقلوبة."],
          ].map(([title, text]) => (
            <div key={title} className="rounded-lg border border-slate-200 bg-white p-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={15} className="shrink-0 text-emerald-600" />

                <div className="text-[13px] font-black text-[#102640]">
                  {title}
                </div>
              </div>

              <div className="mt-1.5 text-[12px] leading-6 text-slate-600 sm:text-[13px]">
                {text}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   PRICE CHART DATA
========================================================= */

const UP: Candle[] = [
  { open: 90, high: 98, low: 88, close: 95 },
  { open: 95, high: 104, low: 93, close: 101 },
  { open: 101, high: 110, low: 99, close: 107 },
  { open: 107, high: 117, low: 105, close: 114 },
  { open: 114, high: 123, low: 112, close: 120 },
  { open: 120, high: 130, low: 118, close: 127 },
  { open: 127, high: 136, low: 125, close: 133 },
];

const STAR: Candle = {
  open: 133,
  high: 145,
  low: 129,
  close: 130,
};

const DOWN: Candle[] = [
  { open: 145, high: 148, low: 136, close: 139 },
  { open: 139, high: 141, low: 129, close: 132 },
  { open: 132, high: 134, low: 120, close: 123 },
  { open: 123, high: 125, low: 113, close: 116 },
  { open: 116, high: 118, low: 105, close: 108 },
  { open: 108, high: 110, low: 95, close: 98 },
  { open: 98, high: 100, low: 88, close: 91 },
];

const CHARTS: Record<
  Variant,
  {
    candles: Candle[];
    focus: number;
    title: string;
  }
> = {
  uptrend: {
    candles: [...UP, STAR],
    focus: 7,
    title: "شمعة الشهاب بعد اتجاه صاعد",
  },

  confirmed: {
    candles: [
      ...UP,
      STAR,
      { open: 130, high: 132, low: 119, close: 122 },
      { open: 122, high: 125, low: 110, close: 114 },
      { open: 114, high: 116, low: 99, close: 102 },
    ],
    focus: 7,
    title: "تأكيد النموذج بحركة هابطة",
  },

  failed: {
    candles: [
      ...UP,
      STAR,
      { open: 130, high: 142, low: 128, close: 140 },
      { open: 140, high: 151, low: 138, close: 149 },
      { open: 149, high: 160, low: 147, close: 157 },
    ],
    focus: 7,
    title: "فشل الشهاب واستمرار الصعود",
  },

  downtrend: {
    candles: [
      ...DOWN,
      { open: 91, high: 103, low: 90, close: 94 },
      { open: 94, high: 108, low: 92, close: 106 },
    ],
    focus: 7,
    title: "المطرقة المقلوبة بعد الهبوط",
  },

  sideways: {
    candles: [
      { open: 102, high: 111, low: 99, close: 109 },
      { open: 109, high: 112, low: 100, close: 103 },
      { open: 103, high: 110, low: 99, close: 107 },
      { open: 107, high: 110, low: 100, close: 102 },
      { open: 102, high: 113, low: 101, close: 104 },
      { open: 104, high: 110, low: 100, close: 108 },
      { open: 108, high: 111, low: 99, close: 102 },
    ],
    focus: 4,
    title: "شمعة مشابهة داخل نطاق عرضي",
  },
};

/* =========================================================
   MARKET CHART
========================================================= */

function MarketChart({
  variant,
}: {
  variant: Variant;
}) {
  const data = CHARTS[variant];

  const width = 460;
  const height = 245;
  const left = 16;
  const right = 444;
  const top = 23;
  const bottom = 220;

  const min =
    Math.min(...data.candles.map((item) => item.low)) - 5;

  const max =
    Math.max(...data.candles.map((item) => item.high)) + 5;

  const step = (right - left) / data.candles.length;

  const y = (price: number) =>
    bottom - ((price - min) / (max - min)) * (bottom - top);

  const x = (index: number) =>
    left + index * step + step / 2;

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex min-h-[52px] items-center gap-2 border-b border-slate-100 px-3.5 py-3">
        <ChartCandlestick
          size={17}
          className="shrink-0 text-[#176ac8]"
        />

        <div className="text-[13px] font-black leading-6 text-[#102640] sm:text-[14px]">
          {data.title}
        </div>
      </div>

      <div className="p-2 sm:p-3">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          direction="ltr"
          role="img"
          aria-label={data.title}
          className="!block h-auto w-full"
        >
          <rect
            x="0" y="0"
            width={width} height={height}
            rx="10"
            fill="#f5f8fa"
          />

          {[0, 1, 2, 3, 4].map((index) => {
            const gy = top + ((bottom - top) / 4) * index;

            return (
              <line
                key={index}
                x1={left}
                y1={gy}
                x2={right}
                y2={gy}
                stroke="#dce4ed"
                strokeWidth="1"
              />
            );
          })}

          <rect
            x={x(data.focus) - step * 0.43}
            y="10"
            width={step * 0.86}
            height={height - 20}
            fill="#e4be62"
            fillOpacity="0.22"
            rx="5"
          />

          {data.candles.map((candle, index) => {
            const color =
              candle.close >= candle.open
                ? COLORS.green
                : COLORS.red;

            const bodyTop = Math.min(
              y(candle.open),
              y(candle.close)
            );

            const bodyHeight = Math.max(
              2,
              Math.abs(y(candle.open) - y(candle.close))
            );

            return (
              <g key={index}>
                <line
                  x1={x(index)}
                  y1={y(candle.high)}
                  x2={x(index)}
                  y2={y(candle.low)}
                  stroke={color}
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                <rect
                  x={x(index) - step * 0.27}
                  y={bodyTop}
                  width={step * 0.54}
                  height={bodyHeight}
                  rx="1.5"
                  fill={color}
                />
              </g>
            );
          })}

          <circle
            cx={x(data.focus)}
            cy={y(data.candles[data.focus].high) - 7}
            r="4"
            fill={COLORS.gold}
            stroke="white"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    </div>
  );
}

/* =========================================================
   PATTERN OVERVIEW
========================================================= */

function PatternOverview() {
  return (
    <Panel
      title="شمعة الشهاب باختصار"
      icon={<ChartCandlestick size={21} />}
      footnote="رسم بياني افتراضي يوضح شكل الشمعة وموقعها بعد اتجاه صاعد."
    >
      <div className="grid items-stretch gap-3 md:grid-cols-2">
        <MarketChart variant="uptrend" />

        <div className="grid grid-cols-2 gap-2.5">
          {[
            ["نوع النموذج", "انعكاسي هابط محتمل", "text-red-600"],
            ["مكان الظهور", "بعد اتجاه صاعد", "text-[#102640]"],
            ["الصفة الأساسية", "ظل علوي طويل", "text-[#102640]"],
            ["التأكيد", "حركة هابطة لاحقة", "text-[#176ac8]"],
          ].map(([label, value, color]) => (
            <div
              key={label}
              className="flex min-h-[82px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-3 text-center sm:min-h-[100px]"
            >
              <div className={`text-[13px] font-black leading-6 sm:text-[16px] ${color}`}>
                {value}
              </div>

              <div className="mt-1 text-[11px] leading-5 text-slate-500 sm:text-[12px]">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   COLOR COMPARISON
========================================================= */

function ColorComparison() {
  const items = [
    {
      variant: "red" as const,
      title: "شمعة الشهاب الحمراء",
      subtitle: "الإغلاق أدنى من الافتتاح",
      text: "فشل السعر في المحافظة على ارتفاعه، وأغلق دون المستوى الذي بدأت عنده الفترة.",
      meaning: "رفض الأسعار المرتفعة مع إغلاق سلبي.",
      color: "text-red-600",
    },
    {
      variant: "green" as const,
      title: "شمعة الشهاب الخضراء",
      subtitle: "الإغلاق أعلى من الافتتاح",
      text: "احتفظ السعر بجزء صغير من مكاسبه رغم تراجعه بصورة ملموسة من أعلى مستوى.",
      meaning: "ضعف القدرة على المحافظة على الصعود.",
      color: "text-emerald-700",
    },
  ];

  return (
    <Panel
      title="الفرق بين شمعة الشهاب الحمراء والخضراء"
      icon={<Scale size={21} />}
    >
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        {items.map((item) => (
          <div
            key={item.variant}
            className="row-span-4 grid grid-rows-subgrid gap-0 overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div className="border-b border-slate-100 p-2.5 text-center sm:p-3.5">
              <div className={`text-[12px] font-black leading-6 sm:text-[16px] ${item.color}`}>
                {item.title}
              </div>

              <div className="mt-1 text-[10px] leading-5 text-slate-500 sm:text-[12px]">
                {item.subtitle}
              </div>
            </div>

            <div className="p-2.5 sm:p-3">
              <CandleIcon variant={item.variant} />
            </div>

            <div className="px-2.5 pb-3 text-[11px] leading-6 text-slate-600 sm:px-4 sm:text-[14px] sm:leading-7">
              {item.text}
            </div>

            <div className="mx-2.5 mb-2.5 rounded-lg bg-[#edf4fb] p-2.5 text-[11px] leading-6 text-[#102640] sm:mx-4 sm:mb-4 sm:p-3 sm:text-[13px]">
              <div className="mb-1 font-bold text-[#176ac8]">
                الدلالة المحتملة
              </div>

              {item.meaning}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   CONTEXT COMPARISON
========================================================= */

function ContextComparison() {
  const items: {
    variant: Variant;
    title: string;
    text: string;
  }[] = [
    {
      variant: "uptrend",
      title: "بعد الصعود",
      text: "شمعة شهاب قد تشير إلى احتمال انعكاس هابط.",
    },
    {
      variant: "downtrend",
      title: "بعد الهبوط",
      text: "مطرقة مقلوبة قد تشير إلى احتمال انعكاس صاعد.",
    },
    {
      variant: "sideways",
      title: "داخل نطاق عرضي",
      text: "دلالة تعتمد على موقع الشمعة ومستويات الدعم والمقاومة.",
    },
  ];

  return (
    <Panel
      title="تأثير الاتجاه السابق على دلالة الشمعة"
      icon={<Layers3 size={21} />}
    >
      <div className="grid gap-3 lg:grid-cols-3">
        {items.map((item) => (
          <div key={item.variant} className="flex h-full flex-col gap-2">
            <MarketChart variant={item.variant} />

            <div className="flex-1 rounded-lg border border-slate-200 bg-white p-3">
              <div className="text-[13px] font-black text-[#102640]">
                {item.title}
              </div>

              <div className="mt-1 text-[12px] leading-6 text-slate-600">
                {item.text}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   CONFIRMATION COMPARISON
========================================================= */

function ConfirmationComparison() {
  return (
    <Panel
      title="تأكيد شمعة الشهاب مقابل فشل النموذج"
      icon={<Activity size={21} />}
      footnote="الرسوم أمثلة تعليمية افتراضية وليست نتائج تداول فعلية."
    >
      <div className="grid gap-3 md:grid-cols-2">
        {[
          {
            variant: "confirmed" as const,
            title: "تأكيد هابط",
            bg: "bg-red-50",
            color: "text-red-600",
            text: "يكسر السعر أدنى مستوى سجلته شمعة الشهاب وتظهر حركة هابطة لاحقة.",
          },
          {
            variant: "failed" as const,
            title: "فشل النموذج",
            bg: "bg-emerald-50",
            color: "text-emerald-700",
            text: "يتجاوز السعر قمة شمعة الشهاب ويستأنف الاتجاه الصاعد السابق.",
          },
        ].map((item) => (
          <div key={item.variant} className="flex h-full flex-col gap-2">
            <MarketChart variant={item.variant} />

            <div className={`flex-1 rounded-lg p-3 ${item.bg}`}>
              <div className={`text-[13px] font-black ${item.color}`}>
                {item.title}
              </div>

              <div className="mt-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {item.text}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   FEATURED BROKER
========================================================= */

function FeaturedBrokerCard({
  broker,
}: {
  broker: FeaturedBroker | null;
}) {
  if (!broker) return null;

  const accountUrl = safeExternalUrl(broker.real_account_url);
  const name = broker.name_en || broker.name || "IC Markets";

  return (
    <aside
      dir="rtl"
      aria-label={`تعرف على شركة ${name}`}
      className="my-7 overflow-hidden rounded-xl border border-[#29415e] bg-gradient-to-l from-[#184575] via-[#102747] to-[#0c1e32] shadow-sm"
    >
      <div className="h-[2px] bg-gradient-to-l from-[#bc9237] via-[#f6d779] to-[#bc9237]" />

      <div className="grid grid-cols-[108px_minmax(0,1fr)] items-center gap-2.5 p-3 lg:grid-cols-[150px_minmax(0,1fr)_280px] lg:gap-4 lg:p-4">
        <Link
          href={LINKS.broker}
          className="flex h-[70px] items-center justify-center overflow-hidden rounded-lg bg-white p-1.5 !no-underline lg:h-[82px]"
        >
          {broker.logo ? (
            <img
              src={broker.logo}
              alt={`${name} logo`}
              loading="lazy"
              decoding="async"
              className="!m-0 !block !h-full !w-full !max-w-full !rounded-none object-contain"
            />
          ) : (
            <span className="p-2 text-center text-[13px] font-black text-[#102640]">
              {name}
            </span>
          )}
        </Link>

        <div className="min-w-0">
          <div className="text-[12px] font-black leading-5 text-[#f0d17b] md:text-[15px]">
            تعرف على شركة التداول
          </div>

          <div className="mt-1 hidden text-[12px] leading-6 text-blue-100 md:block">
            اكتشف حسابات التداول والمنصات والرسوم وشروط التداول المتاحة.
          </div>
        </div>

        <div className={`col-span-2 grid gap-2 lg:col-span-1 ${
          accountUrl ? "grid-cols-2" : "grid-cols-1"
        }`}>
          <Link
            href={LINKS.broker}
            className="flex min-h-[36px] items-center justify-center rounded-lg border border-white/20 bg-white/5 px-2 py-2 text-center !text-[12px] font-black !text-white !no-underline hover:bg-white/10 md:min-h-[42px]"
          >
            اقرأ التقييم
          </Link>

          {accountUrl && (
            <a
              href={accountUrl}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="flex min-h-[36px] items-center justify-center rounded-lg bg-gradient-to-l from-[#e1b84f] to-[#f5d477] px-2 py-2 text-center !text-[12px] font-black !text-[#102640] !no-underline hover:brightness-105 md:min-h-[42px]"
            >
              فتح حساب
            </a>
          )}
        </div>
      </div>

      <div className="border-t border-white/10 px-3 py-2 text-center text-[10px] leading-5 text-blue-100 sm:text-[11px]">
        قد يحصل بروكر العرب على مقابل عبر روابط الإحالة.
        ينطوي التداول بالرافعة المالية على مخاطر خسارة رأس المال.
      </div>
    </aside>
  );
}

/* =========================================================
   GAP COMPARISON
========================================================= */

function GapComparison() {
  return (
    <Panel
      title="شمعة الشهاب مع فجوة سعرية وبدون فجوة"
      icon={<ChartCandlestick size={21} />}
    >
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        {[
          {
            title: "مع فجوة سعرية",
            gap: true,
            text: "افتتاح أعلى من إغلاق الشمعة السابقة، كما قد يحدث في الأسهم.",
          },
          {
            title: "بدون فجوة سعرية",
            gap: false,
            text: "افتتاح قريب من الإغلاق السابق، كما يحدث كثيراً في الفوركس.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-2.5 sm:p-4"
          >
            <div className="mb-2 text-center text-[12px] font-black text-[#102640] sm:text-[15px]">
              {item.title}
            </div>

            <svg
              viewBox="0 0 240 180"
              direction="ltr"
              role="img"
              aria-label={item.title}
              className="!block h-auto w-full rounded-lg"
            >
              <rect x="0" y="0" width="240" height="180" rx="8" fill="#f3f6f9" />

              {[40, 80, 120, 160].map((gy) => (
                <line
                  key={gy}
                  x1="8" y1={gy}
                  x2="232" y2={gy}
                  stroke="#dce4ed"
                />
              ))}

              {[
                { x: 40, top: 120, bottom: 146 },
                { x: 85, top: 101, bottom: 124 },
                { x: 130, top: 76, bottom: 101 },
              ].map((candle) => (
                <g key={candle.x}>
                  <line
                    x1={candle.x}
                    y1={candle.top - 6}
                    x2={candle.x}
                    y2={candle.bottom + 7}
                    stroke={COLORS.green}
                    strokeWidth="2"
                  />

                  <rect
                    x={candle.x - 10}
                    y={candle.top}
                    width="20"
                    height={candle.bottom - candle.top}
                    fill={COLORS.green}
                    rx="1"
                  />
                </g>
              ))}

              <line
                x1="188"
                y1={item.gap ? 11 : 22}
                x2="188"
                y2={item.gap ? 62 : 90}
                stroke={COLORS.red}
                strokeWidth="2.5"
              />

              <rect
                x="177"
                y={item.gap ? 46 : 76}
                width="22"
                height={item.gap ? 12 : 11}
                rx="1"
                fill={COLORS.red}
              />

              {item.gap && (
                <rect
                  x="159" y="62"
                  width="58" height="14"
                  rx="2"
                  fill="#d4ad51"
                  fillOpacity="0.25"
                  stroke="#d4ad51"
                  strokeDasharray="3 3"
                />
              )}
            </svg>

            <div className="mt-2 flex-1 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
              {item.text}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   SIMILAR PATTERNS
========================================================= */

function SimilarPatterns() {
  const patterns: {
    variant: CandleVariant;
    title: string;
    english: string;
    location: string;
    meaning: string;
    color: string;
  }[] = [
    {
      variant: "red",
      title: "الشهاب",
      english: "Shooting Star",
      location: "بعد اتجاه صاعد",
      meaning: "انعكاس هابط محتمل",
      color: "text-red-600",
    },
    {
      variant: "green",
      title: "المطرقة المقلوبة",
      english: "Inverted Hammer",
      location: "بعد اتجاه هابط",
      meaning: "انعكاس صاعد محتمل",
      color: "text-emerald-700",
    },
    {
      variant: "hanging",
      title: "الرجل المشنوق",
      english: "Hanging Man",
      location: "بعد اتجاه صاعد",
      meaning: "انعكاس هابط محتمل",
      color: "text-red-600",
    },
    {
      variant: "hammer",
      title: "المطرقة",
      english: "Hammer",
      location: "بعد اتجاه هابط",
      meaning: "انعكاس صاعد محتمل",
      color: "text-emerald-700",
    },
    {
      variant: "gravestone",
      title: "دوجي شاهد القبر",
      english: "Gravestone Doji",
      location: "بحسب سياق السوق",
      meaning: "دلالة تعتمد على السياق",
      color: "text-[#176ac8]",
    },
  ];

  return (
    <Panel
      title="مقارنة شمعة الشهاب بالشموع اليابانية المشابهة"
      icon={<Layers3 size={21} />}
    >
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
        {patterns.map((item) => (
          <div
            key={item.english}
            className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div className="flex min-h-[68px] flex-col items-center justify-center border-b border-slate-100 p-2.5 text-center">
              <div className="text-[12px] font-black leading-6 text-[#102640] sm:text-[14px]">
                {item.title}
              </div>

              <div dir="ltr" className="text-[10px] leading-5 text-slate-500">
                {item.english}
              </div>
            </div>

            <div className="p-2.5">
              <CandleIcon variant={item.variant} />
            </div>

            <div className="flex flex-1 flex-col justify-between gap-2 px-2.5 pb-3 text-center">
              <div className="text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                {item.location}
              </div>

              <div className={`flex min-h-[46px] items-center justify-center rounded-lg bg-slate-50 p-2 text-[11px] font-black leading-5 sm:text-[12px] ${item.color}`}>
                {item.meaning}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   HYPOTHETICAL RISK EXAMPLE
========================================================= */

function RiskExample() {
  return (
    <Panel
      title="مثال افتراضي على العائد والمخاطرة"
      icon={<Target size={21} />}
      footnote="مثال تعليمي دون احتساب تكاليف التداول، ولا يمثل توصية بفتح صفقة."
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <svg
            viewBox="0 0 340 270"
            direction="ltr"
            role="img"
            aria-label="مثال افتراضي يوضح الدخول ووقف الخسارة والهدف في صفقة بيع"
            className="!block h-auto w-full"
          >
            <rect
              x="16" y="25"
              width="180" height="70"
              rx="4"
              fill="#fee2e2"
            />

            <rect
              x="16" y="95"
              width="180" height="140"
              rx="4"
              fill="#d1fae5"
            />

            {[
              { y: 25, label: "وقف الخسارة", value: "1.1075", color: COLORS.red },
              { y: 95, label: "الدخول", value: "1.1040", color: COLORS.blue },
              { y: 235, label: "الهدف", value: "1.0970", color: COLORS.green },
            ].map((item) => (
              <g key={item.label}>
                <line
                  x1="16"
                  y1={item.y}
                  x2="207"
                  y2={item.y}
                  stroke={item.color}
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />

                <text
                  x="326"
                  y={item.y + 3}
                  textAnchor="start"
                  direction="rtl"
                  fontSize="12"
                  fontWeight="700"
                  fill={item.color}
                >
                  {item.label}
                </text>

                <text
                  x="326"
                  y={item.y + 20}
                  textAnchor="end"
                  fontSize="11"
                  fill={COLORS.navy}
                >
                  {item.value}
                </text>
              </g>
            ))}

            <text
              x="106" y="64"
              textAnchor="middle"
              direction="rtl"
              fontSize="13"
              fontWeight="700"
              fill={COLORS.red}
            >
              المخاطرة: 35 نقطة
            </text>

            <text
              x="106" y="173"
              textAnchor="middle"
              direction="rtl"
              fontSize="13"
              fontWeight="700"
              fill={COLORS.green}
            >
              العائد: 70 نقطة
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {[
            ["الدخول الافتراضي", "1.1040", "text-[#176ac8]"],
            ["وقف الخسارة", "1.1075", "text-red-600"],
            ["الهدف الافتراضي", "1.0970", "text-emerald-700"],
            ["المخاطرة إلى العائد", "1:2", "text-[#102640]"],
          ].map(([label, value, color]) => (
            <div
              key={label}
              className="flex min-h-[86px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-3 text-center"
            >
              <div
                dir="ltr"
                className={`text-[19px] font-black tabular-nums sm:text-[22px] ${color}`}
              >
                {value}
              </div>

              <div className="mt-1 text-[11px] leading-5 text-slate-500 sm:text-[12px]">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   FAQ DATA
========================================================= */

const FAQS = [
  {
    question: "ما هي شمعة الشهاب في التداول؟",
    answer:
      "شمعة الشهاب Shooting Star نموذج من الشموع اليابانية يظهر بعد ارتفاع الأسعار، ويتميز بجسم صغير قرب أسفل نطاق الشمعة وظل علوي طويل. وقد يشير إلى احتمال انعكاس الاتجاه نحو الهبوط.",
  },
  {
    question: "هل شمعة الشهاب إيجابية أم سلبية؟",
    answer:
      "تصنف شمعة الشهاب باعتبارها نموذجاً انعكاسياً هابطاً محتملاً عند ظهورها بعد اتجاه صاعد، لكن ظهورها وحده لا يؤكد انتهاء الصعود.",
  },
  {
    question: "هل يمكن أن تكون شمعة الشهاب خضراء؟",
    answer:
      "نعم، يمكن أن تكون شمعة الشهاب خضراء أو حمراء. يعتمد تصنيفها على شكلها وموقعها بعد الصعود وليس على لون الجسم وحده.",
  },
  {
    question: "ماذا تعني شمعة الشهاب بعد الهبوط؟",
    answer:
      "إذا ظهر الشكل نفسه بعد اتجاه هابط فإنه يعرف عادة باسم المطرقة المقلوبة Inverted Hammer، وقد يشير إلى احتمال انعكاس صاعد.",
  },
  {
    question: "ما الفرق بين الشهاب والمطرقة المقلوبة؟",
    answer:
      "قد يتطابق النموذجان في الشكل، لكن الشهاب يظهر بعد الصعود ويحمل دلالة هابطة محتملة، بينما تظهر المطرقة المقلوبة بعد الهبوط وتحمل دلالة صاعدة محتملة.",
  },
  {
    question: "كيف يتم تأكيد شمعة الشهاب؟",
    answer:
      "من طرق التأكيد الشائعة ظهور شمعة هابطة لاحقة أو الإغلاق دون جسم النموذج أو كسر أدنى مستوى سجلته شمعة الشهاب. ومع ذلك يظل فشل الانعكاس ممكناً.",
  },
  {
    question: "هل يشترط وجود فجوة سعرية في شمعة الشهاب؟",
    answer:
      "تتضمن بعض التعريفات الكلاسيكية وجود فجوة بين جسم الشهاب وجسم الشمعة السابقة، لكن العديد من التطبيقات الحديثة تقبل النموذج دون فجوة، خصوصاً في أسواق التداول شبه المستمر مثل الفوركس.",
  },
  {
    question: "ما الفرق بين الشهاب والرجل المشنوق؟",
    answer:
      "كلاهما قد يشير إلى انعكاس هابط بعد اتجاه صاعد، لكن الشهاب يتميز بظل علوي طويل، بينما يتميز الرجل المشنوق بظل سفلي طويل.",
  },
  {
    question: "متى يفشل نموذج شمعة الشهاب؟",
    answer:
      "قد يفشل النموذج عندما يتجاوز السعر أعلى مستوى سجلته الشمعة ويستمر في تكوين قمم صاعدة، أو عندما يكون الهبوط الذي يليها مجرد تصحيح مؤقت.",
  },
  {
    question: "كم تبلغ نسبة نجاح شمعة الشهاب؟",
    answer:
      "لا توجد نسبة نجاح موحدة تنطبق على جميع الأسواق. تختلف النتائج باختلاف الإطار الزمني وتعريف النموذج وشروط التأكيد وقواعد الخروج وتكاليف التداول.",
  },
  {
    question: "ما أفضل إطار زمني لشمعة الشهاب؟",
    answer:
      "يمكن دراسة الشهاب على جميع الأطر الزمنية. وتختلف أهميته باختلاف ظروف السوق والاتجاه العام وطريقة التحليل المستخدمة.",
  },
  {
    question: "هل شمعة النجم الساقط هي نفسها شمعة الشهاب؟",
    answer:
      "نعم، شمعة النجم الساقط والنجمة الطائرة من التسميات العربية المستخدمة للإشارة إلى نموذج Shooting Star المعروف باسم شمعة الشهاب.",
  },
];

/* =========================================================
   ARABIC ARTICLE PAGE
========================================================= */

export default async function ShootingStarArabicPage() {
  const broker = await getFeaturedBroker();

  return (
    <ArticleLayout
      language="ar"
      slug={SLUG}
      title={ARTICLE.title}
      description={ARTICLE.description}
      category={CATEGORY}
      categoryHref={CATEGORY_HREF}
      subcategory={CATEGORY}
      articleType={ARTICLE.articleType}
      breadcrumbTitle={ARTICLE.shortTitle}
      author={ARTICLE.author}
      published={ARTICLE.published}
      modified={ARTICLE.modified}
      heroImage={HERO_IMAGE}
      heroImageAlt={ARTICLE.heroAlt}
      heroImageCaption={ARTICLE.heroCaption}
      contents={contents}
      structuredData={<ArticleStructuredData config={ARTICLE_SEO} />}
      introduction={
        <>
          <Paragraph>
            تعد <Strong>شمعة الشهاب (Shooting Star)</Strong>، التي
            تعرف أيضاً باسم شمعة النجم الساقط، أحد نماذج الشموع
            اليابانية الانعكاسية التي تظهر بعد ارتفاع الأسعار،
            وقد تشير إلى بداية ضعف الاتجاه الصاعد واحتمال
            انعكاسه نحو الهبوط.
          </Paragraph>

          <Paragraph>
            تتميز الشمعة بظل علوي طويل وجسم صغير بالقرب من
            أدنى نطاقها السعري، وهو ما يعكس محاولة ارتفاع لم
            يتمكن السوق من المحافظة عليها حتى الإغلاق.
          </Paragraph>

          <Paragraph>
            سنتعرف في هذا الدليل على شكل شمعة الشهاب وشروط
            تكوّنها، ودلالة ألوانها، والفرق بينها وبين المطرقة
            المقلوبة والرجل المشنوق، وكيفية تقييم النموذج ضمن{" "}
            <InternalLink href={LINKS.technical}>
              التحليل الفني للأسواق المالية
            </InternalLink>{" "}
            باستخدام أمثلة ورسوم توضيحية سهلة الفهم.
          </Paragraph>

          <PatternOverview />
        </>
      }
    >
      {/* =====================================================
          DEFINITION
      ===================================================== */}

      <ArticleSection
        id="what-is-shooting-star"
        eyebrow="نماذج الشموع اليابانية"
        title="ما هي شمعة الشهاب في التداول؟"
      >
        <Paragraph>
          شمعة الشهاب هي نموذج فني يتكون من شمعة يابانية
          واحدة تظهر بعد اتجاه صاعد أو حركة ارتفاع واضحة.
          وتتميز بامتداد ظلها العلوي لمسافة كبيرة مقارنة
          بحجم جسمها الحقيقي.
        </Paragraph>

        <Paragraph>
          خلال الفترة التي تمثلها الشمعة، يتداول السعر عند
          مستويات مرتفعة، لكنه لا يتمكن من المحافظة عليها،
          ويغلق بالقرب من سعر الافتتاح أو أدنى منه بقليل
          أو أعلى منه بقليل.
        </Paragraph>

        <Paragraph>
          وتكمن أهمية النموذج في أنه يظهر داخل سوق كان
          يتحرك نحو الصعود، ليكشف عن إمكانية تغير التوازن
          بين المشترين والبائعين.
        </Paragraph>

        <Paragraph>
          يشبه الشهاب من حيث الشكل{" "}
          <InternalLink href={LINKS.invertedHammer}>
            شمعة المطرقة المقلوبة
          </InternalLink>
          ، لكنه يختلف عنها في موقع الظهور والدلالة الفنية.
        </Paragraph>

        <Note title="ظهور الشهاب لا يعني انتهاء الاتجاه الصاعد">
          قد تعكس الشمعة عمليات جني أرباح مؤقتة، أو رفضاً
          فعلياً للأسعار المرتفعة، أو مجرد تقلبات خلال الفترة.
          وتساعد حركة السعر التالية على تقييم الاحتمالات المختلفة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          PATTERN CHARACTERISTICS
      ===================================================== */}

      <ArticleSection
        id="shooting-star-shape"
        eyebrow="تحديد النموذج"
        title="شكل شمعة الشهاب وشروط تكوّنها"
      >
        <Paragraph>
          لا يكفي وجود ظل علوي طويل لتصنيف الشمعة على أنها
          شهاب، بل يجب مراعاة موقع الجسم الحقيقي وطول الظلال
          وطبيعة الحركة السعرية السابقة.
        </Paragraph>

        <ShootingStarAnatomy />

        <SubHeading>
          كيفية حساب طول الظل العلوي
        </SubHeading>

        <Paragraph>
          من المعايير المتداولة في التحليل الفني أن يبلغ
          الظل العلوي ضعف طول الجسم الحقيقي على الأقل،
          مع وجود ظل سفلي صغير أو معدوم.
        </Paragraph>

        <Panel
          title="مثال رقمي على تحديد شمعة الشهاب"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={["المكون", "طريقة الحساب", "القيمة"]}
            minWidth={430}
            rows={[
              ["سعر الافتتاح", "بداية الفترة", "120"],
              ["أعلى سعر", "أعلى مستوى سجله السعر", "129"],
              ["أدنى سعر", "أدنى مستوى سجله السعر", "117"],
              ["سعر الإغلاق", "نهاية الفترة", "118"],
              ["الجسم الحقيقي", "الفرق المطلق بين الافتتاح والإغلاق", "2"],
              ["الظل العلوي", "أعلى سعر ناقص أعلى سعري الجسم", "9"],
              ["الظل السفلي", "أدنى سعري الجسم ناقص أدنى سعر", "1"],
              [
                "نسبة الظل العلوي إلى الجسم",
                <span key="calc" dir="ltr">9 ÷ 2</span>,
                <span key="value" dir="ltr">4.5:1</span>,
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          يبلغ الظل العلوي في المثال السابق تسع وحدات
          سعرية، مقابل وحدتين للجسم الحقيقي. وبذلك يكون
          الظل العلوي أطول من الجسم بأربعة أضعاف ونصف.
        </Paragraph>

        <Paragraph>
          يتوافق الشكل مع الخصائص المعروفة لشمعة الشهاب،
          بشرط ظهوره بعد حركة صاعدة واضحة. وقد تستخدم
          برامج التعرف الآلي على الشموع معايير مختلفة
          لتحديد النسب والاتجاه السابق.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          CANDLE COLOR
      ===================================================== */}

      <ArticleSection
        id="shooting-star-color"
        eyebrow="ألوان الشموع اليابانية"
        title="شمعة الشهاب الحمراء والخضراء"
      >
        <Paragraph>
          لا يشترط أن تكون شمعة الشهاب حمراء. فمن الممكن
          أن تكون خضراء أيضاً، لأن أهم خصائصها هو الظل
          العلوي الطويل وموقعها بعد ارتفاع الأسعار.
        </Paragraph>

        <ColorComparison />

        <SubHeading>هل الشهاب الأحمر أقوى من الأخضر؟</SubHeading>

        <Paragraph>
          قد يبدو الشهاب الأحمر أكثر سلبية لأنه أغلق
          دون سعر الافتتاح، بينما تمكن الشهاب الأخضر من
          الاحتفاظ بجزء محدود من مكاسبه.
        </Paragraph>

        <Paragraph>
          لكن لون الشمعة لا يكفي وحده لترجيح نجاح الانعكاس.
          فقد تظهر شمعة شهاب خضراء عند مقاومة مهمة وتتبعها
          حركة هابطة واضحة، في حين تظهر شمعة حمراء داخل
          اتجاه صاعد قوي دون أن تغير مساره.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          MARKET PSYCHOLOGY
      ===================================================== */}

      <ArticleSection
        id="shooting-star-psychology"
        eyebrow="سلوك حركة السعر"
        title="ماذا يحدث أثناء تكوّن شمعة الشهاب؟"
      >
        <Paragraph>
          لفهم النموذج يجب النظر إلى المعركة السعرية التي
          يعكسها الظل العلوي، والسبب الذي يجعلها مهمة
          بعد اتجاه صاعد.
        </Paragraph>

        <Panel
          title="المراحل المحتملة لتكوّن شمعة الشهاب"
          icon={<Activity size={21} />}
        >
          <InfoCards
            items={[
              {
                title: "اتجاه صاعد سابق",
                description:
                  "تتحرك الأسعار نحو مستويات أعلى قبل تكوّن النموذج.",
                icon: <TrendingUp size={19} />,
              },
              {
                title: "محاولة استمرار الصعود",
                description:
                  "يسجل السعر مستوى مرتفعاً جديداً خلال الفترة الزمنية للشمعة.",
                icon: <Activity size={19} />,
              },
              {
                title: "رفض الأسعار المرتفعة",
                description:
                  "يتراجع السعر من أعلى مستوى ويسجل إغلاقاً بالقرب من الافتتاح.",
                icon: <TrendingDown size={19} />,
              },
            ]}
          />
        </Panel>

        <SubHeading>ماذا يخبرنا الظل العلوي الطويل؟</SubHeading>

        <Paragraph>
          يخبرنا الظل أن السوق تداول عند أسعار أعلى من
          موقع الإغلاق، لكنه لم يستطع المحافظة عليها.
          وقد يعكس ذلك زيادة الضغط البيعي أو تراجع الطلب
          أو عمليات جني الأرباح.
        </Paragraph>

        <Paragraph>
          مع ذلك، لا يمكن معرفة الدافع الحقيقي وراء الحركة
          من خلال قراءة الشمعة وحدها، كما لا توضح بيانات
          الافتتاح والإغلاق وأعلى وأدنى سعر الترتيب الكامل
          لجميع التحركات داخل الفترة.
        </Paragraph>

        <Paragraph>
          تصبح دلالة النموذج أكثر وضوحاً عندما تتم دراسته
          مع الاتجاه العام ومستويات المقاومة والعوامل
          الاقتصادية التي قد تؤثر على حركة السوق.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          PATTERN LOCATION
      ===================================================== */}

      <ArticleSection
        id="shooting-star-location"
        eyebrow="أهمية الاتجاه السابق"
        title="دلالة شمعة الشهاب بعد الصعود والهبوط"
      >
        <Paragraph>
          قد تتطابق شمعتان في الشكل واللون والطول، ومع ذلك
          تحمل كل منهما دلالة مختلفة تماماً نتيجة اختلاف
          الاتجاه الذي سبق ظهورها.
        </Paragraph>

        <ContextComparison />

        <SubHeading>شمعة الشهاب بعد اتجاه صاعد</SubHeading>

        <Paragraph>
          هذا هو السياق التقليدي للنموذج، حيث تظهر الشمعة
          بعد سلسلة من القمم والقيعان الصاعدة أو بعد حركة
          ارتفاع واضحة، وتلفت الانتباه إلى احتمال ضعف
          القدرة على استمرار الصعود.
        </Paragraph>

        <SubHeading>شمعة الشهاب بعد اتجاه هابط</SubHeading>

        <Paragraph>
          عندما يظهر الجسم الصغير والظل العلوي الطويل بعد
          انخفاض الأسعار، يسمى هذا النموذج عادة المطرقة
          المقلوبة، وقد يحمل دلالة انعكاسية صاعدة محتملة.
        </Paragraph>

        <SubHeading>ظهور الشهاب خلال التصحيح الصاعد</SubHeading>

        <Paragraph>
          قد يظهر الشهاب بعد ارتفاع مؤقت داخل اتجاه هابط
          أكبر. وفي هذه الحالة يمكن دراسته بوصفه احتمالاً
          لانتهاء التصحيح واستئناف الاتجاه الهابط، لا باعتباره
          بداية اتجاه جديد بالضرورة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          PRICE GAPS
      ===================================================== */}

      <ArticleSection
        id="shooting-star-gap"
        eyebrow="الفجوات السعرية"
        title="هل يشترط وجود فجوة سعرية في شمعة الشهاب؟"
      >
        <Paragraph>
          تتضمن بعض التعريفات الكلاسيكية لشمعة الشهاب
          وجود فجوة صاعدة بين جسم الشمعة وجسم الشمعة
          السابقة، وهو أمر يمكن ملاحظته في أسواق الأسهم
          عند اختلاف أسعار الافتتاح عن إغلاق الجلسة السابقة.
        </Paragraph>

        <GapComparison />

        <Paragraph>
          أما في سوق الفوركس، الذي يعمل بصورة شبه متواصلة
          خلال أيام التداول، فقد تظهر شمعة الشهاب دون
          وجود فجوة سعرية واضحة.
        </Paragraph>

        <Paragraph>
          ولهذا تقبل العديد من التطبيقات الحديثة النموذج
          دون اشتراط الفجوة، مع التركيز على اتجاه السعر
          السابق وشكل الشمعة وسلوك السعر بعد ظهورها.
        </Paragraph>

        <Note title="اختلاف تعريف النموذج بين الأسواق">
          عدم وجود فجوة لا يلغي تفسير الشهاب وفق التعريفات
          التي لا تشترطها، لكنه قد يمنع تصنيفه كنموذج مطابق
          لبعض التعريفات الكلاسيكية الأكثر تشدداً.
        </Note>
      </ArticleSection>

      {/* =====================================================
          CONFIRMATION
      ===================================================== */}

      <ArticleSection
        id="shooting-star-confirmation"
        eyebrow="التأكيد الفني"
        title="كيفية تأكيد شمعة الشهاب"
      >
        <Paragraph>
          يساعد التأكيد على التمييز بين رفض مؤقت للأسعار
          المرتفعة وبين حركة هابطة قد تستمر لفترة أطول.
          ويتم ذلك من خلال مراقبة ما يحدث بعد إغلاق الشهاب.
        </Paragraph>

        <Panel
          title="طرق تأكيد نموذج شمعة الشهاب"
          icon={<CheckCircle2 size={21} />}
        >
          <DataTable
            headers={["طريقة التأكيد", "ما يتم مراقبته", "الدلالة المحتملة"]}
            minWidth={500}
            rows={[
              ["شمعة هابطة لاحقة", "إغلاق أدنى من جسم الشهاب", "ظهور ضغط بيعي إضافي"],
              ["كسر أدنى سعر", "انخفاض السعر دون قاع الشمعة", "استمرار التحرك الهابط"],
              ["إغلاق دون القاع", "إغلاق شمعة لاحقة أسفل النموذج", "تأكيد سعري إضافي"],
              ["كسر قاع فرعي", "تجاوز قاع سابق ضمن الاتجاه الصاعد", "احتمال تغير الهيكل السعري"],
              ["رفض المقاومة", "عدم القدرة على المحافظة على الاختراق", "احتمال انتهاء موجة الصعود"],
            ]}
          />
        </Panel>

        <ConfirmationComparison />

        <Paragraph>
          قد تظهر أولى علامات التأكيد خلال الشمعة التالية،
          بينما يحتاج تغير الهيكل السعري إلى حركة أكبر وعدد
          إضافي من الشموع.
        </Paragraph>

        <Paragraph>
          لا تعني شروط التأكيد الأكثر تشدداً أن النموذج
          يصبح مضموناً، بل قد تغير عدد الإشارات ووقت ظهورها
          والمسافة السعرية التي يقطعها السوق قبل التأكيد.
        </Paragraph>

        <Note title="كسر أدنى الشهاب لا يضمن استمرار الهبوط">
          قد ينخفض السعر دون قاع الشمعة قبل أن يستعيد
          اتجاهه الصاعد. ويمكن أن تفشل الإشارة حتى بعد
          تحقق بعض شروط التأكيد.
        </Note>
      </ArticleSection>

      {/* =====================================================
          FEATURED BROKER
      ===================================================== */}

      <FeaturedBrokerCard broker={broker} />

      {/* =====================================================
          RESISTANCE
      ===================================================== */}

      <ArticleSection
        id="shooting-star-resistance"
        eyebrow="الدعم والمقاومة"
        title="شمعة الشهاب عند مستويات المقاومة"
      >
        <Paragraph>
          يشكل موقع ظهور الشهاب جزءاً مهماً من تفسيره.
          فعندما يظهر بالقرب من منطقة مقاومة سابقة، يمكن
          دراسة الظل العلوي بوصفه محاولة لاختراق تلك
          المنطقة لم يتمكن السعر من المحافظة عليها.
        </Paragraph>

        <Panel
          title="مناطق فنية يمكن دراستها مع شمعة الشهاب"
          icon={<Target size={21} />}
        >
          <InfoCards
            items={[
              {
                title: "قمة سعرية سابقة",
                description:
                  "مستوى واجه عنده السعر ضغطاً بيعياً خلال حركة سابقة.",
                icon: <TrendingUp size={18} />,
              },
              {
                title: "مستويات فيبوناتشي",
                description:
                  "مناطق تصحيح محتملة تستخرج من حركة سعرية سابقة.",
                icon: <Target size={18} />,
              },
              {
                title: "الحد العلوي للقناة",
                description:
                  "منطقة يمكن أن تشهد تغيراً مؤقتاً في حركة السعر.",
                icon: <Activity size={18} />,
              },
              {
                title: "مستوى نفسي",
                description:
                  "سعر دائري قد يحظى باهتمام المشاركين في السوق.",
                icon: <Scale size={18} />,
              },
              {
                title: "مقاومة إطار زمني أكبر",
                description:
                  "منطقة مقاومة تظهر على الرسم اليومي أو الأسبوعي.",
                icon: <Clock3 size={18} />,
              },
              {
                title: "دعم سابق مكسور",
                description:
                  "منطقة قد تتحول إلى مقاومة عند إعادة اختبارها.",
                icon: <TrendingDown size={18} />,
              },
            ]}
          />
        </Panel>

        <Paragraph>
          يمكن استخدام{" "}
          <InternalLink href={LINKS.fibonacci}>
            مستويات فيبوناتشي
          </InternalLink>{" "}
          لدراسة مناطق التصحيح، أو تجربة{" "}
          <InternalLink href={LINKS.fibonacciCalculator}>
            حاسبة فيبوناتشي
          </InternalLink>{" "}
          لتحديد مستويات مستخرجة من حركة سعرية افتراضية.
        </Paragraph>

        <Paragraph>
          ويظل اختراق المقاومة أمراً ممكناً حتى عند ظهور
          الشهاب. لذلك لا يمكن اعتبار المقاومة حاجزاً
          سعرياً لا يستطيع السوق تجاوزه.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          PRACTICAL EXAMPLES
      ===================================================== */}

      <ArticleSection
        id="shooting-star-trading"
        eyebrow="أمثلة تطبيقية"
        title="كيفية تحليل شمعة الشهاب في التداول"
      >
        <Paragraph>
          يمكن تنظيم دراسة النموذج من خلال تحديد الاتجاه،
          وفحص خصائص الشمعة، ثم تقييم حركة السعر اللاحقة
          ومعرفة الظروف التي قد تلغي التفسير الهابط.
        </Paragraph>

        <Panel
          title="خطوات تحليل شمعة الشهاب"
          icon={<ChartCandlestick size={21} />}
        >
          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {[
              ["1", "تحديد الاتجاه", "التأكد من وجود حركة صاعدة قبل الشمعة."],
              ["2", "فحص النموذج", "مقارنة حجم الجسم الحقيقي بطول الظلال."],
              ["3", "دراسة التأكيد", "مراقبة إغلاقات الشموع التالية والهيكل السعري."],
              ["4", "تحديد الإلغاء", "دراسة الحركة التي قد تضعف الدلالة الهابطة."],
            ].map(([number, title, description]) => (
              <div
                key={number}
                className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#102640] text-xs font-black text-white">
                    {number}
                  </span>

                  <div className="text-[12px] font-black leading-5 text-[#102640] sm:text-[14px]">
                    {title}
                  </div>
                </div>

                <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
                  {description}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <SubHeading>
          مثال أول: شمعة الشهاب على اليورو مقابل الدولار
        </SubHeading>

        <Paragraph>
          لنفترض أن زوج اليورو مقابل الدولار ارتفع باتجاه
          منطقة مقاومة محتملة، ثم ظهرت شمعة سجلت الأسعار
          الافتراضية التالية:
        </Paragraph>

        <Panel
          title="بيانات شمعة شهاب افتراضية على EUR/USD"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={["البيان", "القيمة"]}
            minWidth={260}
            rows={[
              ["سعر الافتتاح", "1.1050"],
              ["أعلى سعر", "1.1070"],
              ["أدنى سعر", "1.1043"],
              ["سعر الإغلاق", "1.1045"],
              ["طول الجسم الحقيقي", "5 نقاط"],
              ["طول الظل العلوي", "20 نقطة"],
              ["طول الظل السفلي", "نقطتان"],
              ["نسبة الظل العلوي إلى الجسم", <span key="ratio" dir="ltr">4:1</span>],
            ]}
          />
        </Panel>

        <Paragraph>
          يبلغ الظل العلوي أربعة أضعاف الجسم الحقيقي.
          وإذا كسر السعر لاحقاً مستوى 1.1043، فقد يتحقق
          أحد أشكال التأكيد الهابط المستخدمة في التحليل الفني.
        </Paragraph>

        <RiskExample />

        <Paragraph>
          في الحساب الافتراضي الموضح تبلغ المسافة بين
          الدخول ووقف الخسارة 35 نقطة، بينما تبلغ المسافة
          بين الدخول والهدف 70 نقطة. أي إن نسبة المخاطرة
          إلى العائد تساوي{" "}
          <span dir="ltr" className="font-bold">1:2</span>{" "}
          قبل احتساب تكاليف التداول.
        </Paragraph>

        <Paragraph>
          لا توضح هذه النسبة احتمال نجاح الصفقة، بل تصف
          المسافات السعرية المفترضة فقط. ويمكن الاطلاع على
          دليل{" "}
          <InternalLink href={LINKS.eurusd}>
            كيفية تداول اليورو مقابل الدولار
          </InternalLink>{" "}
          لفهم خصائص هذا الزوج بصورة أوسع.
        </Paragraph>

        <SubHeading>
          مثال ثانٍ: شمعة الشهاب في تداول الذهب
        </SubHeading>

        <Paragraph>
          لنفترض أن الذهب ارتفع إلى منطقة مقاومة، ثم
          تشكلت شمعة افتتحت عند 2,720 دولاراً وسجلت
          أعلى سعر عند 2,738 دولاراً وأدنى سعر عند
          2,714 دولاراً، وأغلقت عند 2,716 دولاراً.
        </Paragraph>

        <Paragraph>
          يبلغ الجسم الحقيقي أربعة دولارات، بينما يبلغ
          الظل العلوي 18 دولاراً والظل السفلي دولارين.
          ويعكس النموذج رفضاً للمستويات السعرية المرتفعة
          خلال الفترة.
        </Paragraph>

        <Paragraph>
          قد يوفر انخفاض السعر لاحقاً دون 2,714 دولاراً
          دلالة هابطة إضافية، بينما يضعف تفسير النموذج
          في حال استئناف الصعود وتجاوز مستوى 2,738 دولاراً.
        </Paragraph>

        <Paragraph>
          تتأثر أسعار الذهب أيضاً بعوامل اقتصادية تتجاوز
          التحليل الفني، كما أوضحنا في دليل{" "}
          <InternalLink href={LINKS.gold}>
            تداول الذهب للمبتدئين
          </InternalLink>.
        </Paragraph>

        <SubHeading>
          مثال ثالث: شمعة الشهاب على الأسهم
        </SubHeading>

        <Paragraph>
          لنفترض أن سهماً ارتفع من 45 دولاراً إلى 52
          دولاراً خلال عدة جلسات، ثم افتتح عند 53 دولاراً
          وارتفع إلى 55 دولاراً، لكنه أغلق عند 52.60
          دولاراً بعد تسجيل أدنى سعر عند 52.50 دولاراً.
        </Paragraph>

        <Paragraph>
          يظهر هنا جسم صغير وظل علوي طويل، مع فجوة
          بين إغلاق الجلسة السابقة وافتتاح الجلسة الجديدة.
          وقد يحمل النموذج تحذيراً من ضعف الصعود، إلا أن
          تفسيره يحتاج إلى مراعاة الأخبار الخاصة بالشركة
          وحجم التداول وحركة الجلسات التالية.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          FAILED PATTERNS
      ===================================================== */}

      <ArticleSection
        id="shooting-star-failure"
        eyebrow="الإشارات الكاذبة"
        title="متى يفشل نموذج شمعة الشهاب؟"
      >
        <Paragraph>
          قد يظهر الشهاب داخل اتجاه صاعد قوي دون أن يؤدي
          إلى انعكاس فعلي. وفي بعض الأحيان يكون التراجع
          من القمة مجرد توقف مؤقت أو حركة لجني الأرباح.
        </Paragraph>

        <Panel
          title="مثال على فشل شمعة الشهاب"
          icon={<AlertTriangle size={21} />}
        >
          <MarketChart variant="failed" />

          <div className="mt-3 rounded-lg border border-emerald-100 bg-emerald-50 p-3 text-[12px] leading-7 text-emerald-800 sm:text-[13px]">
            تمكن السعر من تجاوز أعلى مستوى سجلته شمعة
            الشهاب واستمر في تكوين قمم جديدة. لم يتحول
            الرفض السعري السابق إلى اتجاه هابط.
          </div>
        </Panel>

        <SubHeading>أسباب محتملة لفشل النموذج</SubHeading>

        <ul className="my-3 list-disc space-y-2 pr-5 text-[14px] leading-7 text-slate-700">
          <li>استمرار قوة الاتجاه الصاعد والزخم الشرائي.</li>
          <li>اختراق مستوى المقاومة الذي ظهر عنده الشهاب.</li>
          <li>غياب الحركة الهابطة اللاحقة.</li>
          <li>ظهور الشمعة نتيجة تقلبات مؤقتة خلال الأخبار.</li>
          <li>تعارض الإشارة مع اتجاه صاعد أقوى على إطار زمني أكبر.</li>
          <li>تغير توقعات السوق بعد تكوّن النموذج.</li>
        </ul>

        <Paragraph>
          قد يؤدي صدور بيانات اقتصادية جديدة أو إعلان
          نتائج أعمال شركة إلى تغير ظروف السوق. ولهذا
          يفيد فهم{" "}
          <InternalLink href={LINKS.fundamental}>
            التحليل الأساسي
          </InternalLink>{" "}
          إلى جانب دراسة الرسوم البيانية.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          TECHNICAL INDICATORS
      ===================================================== */}

      <ArticleSection
        id="shooting-star-indicators"
        eyebrow="أدوات التحليل الفني"
        title="استخدام شمعة الشهاب مع المؤشرات الفنية"
      >
        <Paragraph>
          يمكن دراسة الشهاب بالتزامن مع المؤشرات الفنية
          لتقييم تغير الزخم الشرائي أو حجم التقلبات أو
          مدى ارتباط النموذج بمنطقة مقاومة مهمة.
        </Paragraph>

        <Panel
          title="المؤشرات الفنية المستخدمة مع شمعة الشهاب"
          icon={<BarChart3 size={21} />}
        >
          <DataTable
            headers={["الأداة", "وظيفتها", "علاقتها بالنموذج"]}
            minWidth={490}
            rows={[
              ["RSI", "قياس الزخم", "دراسة احتمالات ضعف الزخم الشرائي"],
              [
                <InternalLink key="macd" href={LINKS.macd}>MACD</InternalLink>,
                "الاتجاه والزخم",
                "مراقبة التغيرات في الزخم الصاعد",
              ],
              [
                <InternalLink key="divergence" href={LINKS.divergence}>الدايفرجنس</InternalLink>,
                "مقارنة السعر والمؤشر",
                "رصد اختلاف حركة الأسعار والزخم",
              ],
              [
                <InternalLink key="atr" href={LINKS.atr}>ATR</InternalLink>,
                "قياس التقلبات",
                "تقييم مدى اتساع نطاق شمعة الشهاب",
              ],
              ["المتوسطات المتحركة", "تحديد الاتجاه", "تقييم الاتجاه العام للسوق"],
              ["حجم التداول", "قياس النشاط", "دراسة النشاط المصاحب للرفض السعري"],
            ]}
          />
        </Panel>

        <SubHeading>شمعة الشهاب والدايفرجنس السلبي</SubHeading>

        <Paragraph>
          يحدث الدايفرجنس السلبي العادي عندما يسجل السعر
          قمة أعلى من القمة السابقة، بينما يسجل مؤشر
          الزخم قمة أدنى من قمته السابقة.
        </Paragraph>

        <Paragraph>
          قد يكون ظهور الشهاب بالقرب من القمة الثانية
          فرصة لدراسة العلاقة بين رفض الأسعار المرتفعة
          وضعف الزخم الشرائي. لكن الدايفرجنس قد يستمر
          لفترة طويلة بالتزامن مع استمرار الصعود.
        </Paragraph>

        <Paragraph>
          يمكنك التعرف على الأنواع المختلفة من خلال مقال{" "}
          <InternalLink href={LINKS.divergence}>
            شرح الدايفرجنس في التداول
          </InternalLink>.
        </Paragraph>

        <SubHeading>شمعة الشهاب وحجم التداول</SubHeading>

        <Paragraph>
          في الأسواق التي تتوفر فيها بيانات حجم تداول
          فعلية، مثل الأسهم والعقود الآجلة، يمكن مقارنة
          حجم التداول المصاحب للشهاب بالفترات السابقة.
        </Paragraph>

        <Paragraph>
          أما حجم التداول الظاهر في العديد من منصات
          الفوركس فيعتمد على عدد تغيرات الأسعار أو
          بيانات المزود، ولا يمثل بالضرورة إجمالي حجم
          التداول في سوق الفوركس العالمي.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          TIMEFRAMES
      ===================================================== */}

      <ArticleSection
        id="shooting-star-timeframes"
        eyebrow="الأطر الزمنية"
        title="ما أفضل إطار زمني لشمعة الشهاب؟"
      >
        <Paragraph>
          تظهر شمعة الشهاب على الأطر الزمنية المختلفة،
          لكن حركة مدتها خمس دقائق لا تحمل بالضرورة
          الدلالة نفسها التي تحملها شمعة يومية أو أسبوعية.
        </Paragraph>

        <Panel
          title="شمعة الشهاب على الأطر الزمنية المختلفة"
          icon={<Clock3 size={21} />}
        >
          <DataTable
            headers={["الإطار الزمني", "الاستخدام", "أهم الاعتبارات"]}
            minWidth={450}
            rows={[
              ["5 إلى 15 دقيقة", "التحليل قصير الأجل", "الضوضاء السعرية وتكاليف التنفيذ"],
              ["ساعة واحدة", "التحليل خلال اليوم", "نشاط جلسات التداول"],
              ["4 ساعات", "تحليل الحركات المتوسطة", "الهيكل السعري الأوسع"],
              ["اليومي", "تحليل الاتجاهات الممتدة", "تأخر ظهور بعض التأكيدات"],
              ["الأسبوعي", "التحليل طويل الأجل", "اتساع نطاق الشمعة وقلة الإشارات"],
            ]}
          />
        </Panel>

        <Paragraph>
          قد تظهر إشارات أكثر على الأطر القصيرة، لكنها
          تكون حساسة للتقلبات اللحظية وتكاليف التداول.
          أما الأطر الأكبر فتعكس حركة سعرية ممتدة لفترة
          أطول، دون أن يثبت ذلك تفوقها دائماً في نسبة النجاح.
        </Paragraph>

        <Paragraph>
          في الفوركس تتغير ظروف السيولة بحسب{" "}
          <InternalLink href={LINKS.marketHours}>
            جلسات ومواعيد عمل سوق الفوركس
          </InternalLink>
          ، ولذلك قد تختلف أهمية الشمعة بحسب وقت تكوّنها.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SUCCESS RATE
      ===================================================== */}

      <ArticleSection
        id="shooting-star-success"
        eyebrow="موثوقية النموذج"
        title="كم تبلغ نسبة نجاح شمعة الشهاب؟"
      >
        <Paragraph>
          لا توجد نسبة نجاح ثابتة لشمعة الشهاب تنطبق
          على جميع الأسواق والأطر الزمنية. إذ تعتمد
          نتائج الاختبارات على كيفية تعريف النموذج
          وتحديد ما يعتبر انعكاساً ناجحاً.
        </Paragraph>

        <Panel
          title="العوامل المؤثرة في نتائج شمعة الشهاب"
          icon={<BarChart3 size={21} />}
        >
          <InfoCards
            items={[
              {
                title: "الأصل المالي",
                description:
                  "تختلف خصائص الحركة السعرية بين العملات والأسهم والذهب.",
                icon: <Globe2 size={18} />,
              },
              {
                title: "تعريف النموذج",
                description:
                  "تحديد نسب الجسم والظلال والاتجاه السابق وشروط الفجوة.",
                icon: <ChartCandlestick size={18} />,
              },
              {
                title: "طريقة التأكيد",
                description:
                  "تؤثر شروط التأكيد على عدد الفرص التي تدخل الاختبار.",
                icon: <CheckCircle2 size={18} />,
              },
              {
                title: "قواعد الخروج",
                description:
                  "الأهداف ووقف الخسارة والفترة الزمنية المحددة للصفقة.",
                icon: <Target size={18} />,
              },
              {
                title: "تكاليف التداول",
                description:
                  "الفروقات السعرية والعمولات والانزلاق السعري.",
                icon: <Scale size={18} />,
              },
              {
                title: "البيانات التاريخية",
                description:
                  "حجم العينة والفترة وظروف السوق خلال الاختبار.",
                icon: <Clock3 size={18} />,
              },
            ]}
          />
        </Panel>

        <Paragraph>
          هناك فرق بين هبوط السعر بعد ظهور الشهاب وبين
          تحقيق صفقة رابحة. فقد يتراجع السعر قليلاً دون
          بلوغ الهدف المفترض، أو يرتفع أولاً بدرجة تؤدي
          إلى تنفيذ وقف الخسارة قبل أن يبدأ بالهبوط.
        </Paragraph>

        <Paragraph>
          لذلك يتطلب تقييم النموذج اختباراً تاريخياً
          بقواعد واضحة وتكاليف واقعية، بدلاً من الاعتماد
          على نسب نجاح غير موثقة أو أمثلة منتقاة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SIMILAR PATTERNS
      ===================================================== */}

      <ArticleSection
        id="similar-patterns"
        eyebrow="مقارنة الشموع اليابانية"
        title="الفرق بين شمعة الشهاب والشموع الأخرى"
      >
        <Paragraph>
          تتشابه بعض الشموع اليابانية في شكل الجسم والظلال،
          لكن السياق السعري وموقع الظهور يؤديان دوراً
          أساسياً في تحديد اسم النموذج ودلالته.
        </Paragraph>

        <SimilarPatterns />

        <Panel
          title="جدول مقارنة شمعة الشهاب بالنماذج المشابهة"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={["النموذج", "الاتجاه السابق", "الظل الطويل", "الدلالة المحتملة"]}
            minWidth={490}
            rows={[
              [
                "الشهاب",
                "صاعد",
                "علوي",
                <span key="star" className="font-black text-red-600">انعكاس هابط</span>,
              ],
              [
                <InternalLink key="inverted" href={LINKS.invertedHammer}>المطرقة المقلوبة</InternalLink>,
                "هابط",
                "علوي",
                <span key="inv-bull" className="font-black text-emerald-700">انعكاس صاعد</span>,
              ],
              [
                <InternalLink key="hanging" href={LINKS.hangingMan}>الرجل المشنوق</InternalLink>,
                "صاعد",
                "سفلي",
                <span key="hang-bear" className="font-black text-red-600">انعكاس هابط</span>,
              ],
              [
                <InternalLink key="hammer" href={LINKS.hammer}>المطرقة</InternalLink>,
                "هابط",
                "سفلي",
                <span key="hammer-bull" className="font-black text-emerald-700">انعكاس صاعد</span>,
              ],
              [
                <InternalLink key="doji" href={LINKS.doji}>دوجي شاهد القبر</InternalLink>,
                "متنوع",
                "علوي",
                "بحسب السياق",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          الفرق بين شمعة الشهاب والمطرقة المقلوبة
        </SubHeading>

        <Paragraph>
          لا يكمن الاختلاف الأساسي في شكل الشمعة، بل
          في اتجاه السوق السابق. فالشهاب يظهر بعد الصعود،
          بينما تظهر المطرقة المقلوبة بعد الهبوط.
        </Paragraph>

        <Paragraph>
          ويمكن الرجوع إلى مقال{" "}
          <InternalLink href={LINKS.invertedHammer}>
            شرح شمعة المطرقة المقلوبة
          </InternalLink>{" "}
          لمعرفة سبب تغير دلالة الجسم الصغير والظل العلوي
          الطويل عند ظهورهما داخل اتجاه هابط.
        </Paragraph>

        <SubHeading>
          الفرق بين شمعة الشهاب والرجل المشنوق
        </SubHeading>

        <Paragraph>
          يشترك النموذجان في ظهورهما بعد اتجاه صاعد
          ودلالتهما الانعكاسية الهابطة المحتملة، لكن الشهاب
          يمتلك ظلاً علوياً طويلاً، بينما يمتلك{" "}
          <InternalLink href={LINKS.hangingMan}>
            الرجل المشنوق
          </InternalLink>{" "}
          ظلاً سفلياً طويلاً.
        </Paragraph>

        <SubHeading>
          الفرق بين شمعة الشهاب ودوجي شاهد القبر
        </SubHeading>

        <Paragraph>
          تتميز دوجي شاهد القبر بتقارب شديد بين سعر
          الافتتاح والإغلاق عند أدنى نطاق الشمعة، ولذلك
          يكون جسمها شبه معدوم. أما الشهاب فيمتلك
          عادة جسماً صغيراً يمكن ملاحظته. اقرأ المزيد
          في مقال{" "}
          <InternalLink href={LINKS.doji}>
            شمعة الدوجي وأنواعها
          </InternalLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          RISK MANAGEMENT
      ===================================================== */}

      <ArticleSection
        id="risk-management"
        eyebrow="إدارة رأس المال"
        title="إدارة المخاطر عند دراسة شمعة الشهاب"
      >
        <Paragraph>
          لا تحدد الشمعة وحدها مستوى الخسارة النقدية
          المحتملة، ولا حجم المركز أو تكاليف تنفيذ
          الصفقة. ولذلك تبقى إدارة المخاطر عنصراً
          مستقلاً عن عملية التعرف على النموذج.
        </Paragraph>

        <Panel
          title="عناصر إدارة المخاطر المرتبطة بالنموذج"
          icon={<ShieldCheck size={21} />}
        >
          <InfoCards
            items={[
              {
                title: "مستوى إلغاء النموذج",
                description:
                  "دراسة الحركة السعرية التي قد تلغي التفسير الهابط.",
                icon: <AlertTriangle size={18} />,
              },
              {
                title: "حجم المركز",
                description:
                  "تحديد الخسارة النقدية المحتملة وفق حجم المركز.",
                icon: <Scale size={18} />,
              },
              {
                title: "العائد والمخاطرة",
                description:
                  "مقارنة المسافة إلى الهدف المفترض بمسافة الخسارة المخططة.",
                icon: <Target size={18} />,
              },
              {
                title: "تقلبات السوق",
                description:
                  "مراعاة تغير نطاق الحركة السعرية خلال الفترات المختلفة.",
                icon: <Activity size={18} />,
              },
              {
                title: "تكاليف التنفيذ",
                description:
                  "احتساب السبريد والعمولات واحتمالات الانزلاق السعري.",
                icon: <BarChart3 size={18} />,
              },
              {
                title: "الأخبار الاقتصادية",
                description:
                  "مراعاة احتمال تغير اتجاه السوق بعد صدور معلومات جديدة.",
                icon: <Globe2 size={18} />,
              },
            ]}
          />
        </Panel>

        <Paragraph>
          قد تؤثر التقلبات والفجوات السعرية على تنفيذ
          أوامر وقف الخسارة، خصوصاً عند الحركة السريعة
          للأسعار أو انخفاض السيولة.
        </Paragraph>

        <Paragraph>
          يمكن الاطلاع على دليل{" "}
          <InternalLink href={LINKS.risk}>
            إدارة المخاطر ورأس المال في الفوركس
          </InternalLink>{" "}
          وشرح{" "}
          <InternalLink href={LINKS.slippage}>
            الانزلاق السعري
          </InternalLink>{" "}
          لمعرفة أسباب اختلاف نتائج التنفيذ الفعلية
          عن الحسابات النظرية.
        </Paragraph>

        <Link
          href={LINKS.riskCalculator}
          className="my-5 flex items-center justify-between gap-3 rounded-xl border border-blue-200 bg-[#eef5fc] p-3.5 !no-underline sm:p-5"
        >
          <div>
            <div className="text-[14px] font-black text-[#102640] sm:text-[16px]">
              حاسبة إدارة المخاطر
            </div>

            <div className="mt-1 text-[12px] leading-6 text-slate-600 sm:text-[13px]">
              احسب حجم المركز والمخاطرة النقدية وفق بيانات افتراضية.
            </div>
          </div>

          <ArrowLeft size={20} className="shrink-0 text-[#176ac8]" />
        </Link>
      </ArticleSection>

      {/* =====================================================
          COMMON MISTAKES
      ===================================================== */}

      <ArticleSection
        id="common-mistakes"
        eyebrow="أخطاء قراءة الشموع"
        title="الأخطاء الشائعة عند تحليل شمعة الشهاب"
      >
        <Panel
          title="أبرز الأخطاء المرتبطة بنموذج الشهاب"
          icon={<AlertTriangle size={21} />}
        >
          <DataTable
            headers={["الخطأ", "سبب المشكلة"]}
            minWidth={440}
            rows={[
              ["اعتبار كل ظل علوي طويل شهاباً", "يجب مراعاة الاتجاه السابق وموقع الجسم."],
              ["اشتراط اللون الأحمر", "قد تكون شمعة الشهاب خضراء أو حمراء."],
              ["تحليل الشمعة قبل الإغلاق", "يمكن أن يتغير شكلها قبل انتهاء الفترة."],
              ["تجاهل حركة السعر التالية", "الشمعة وحدها لا تؤكد حدوث انعكاس."],
              ["الخلط بينها وبين المطرقة المقلوبة", "يختلف النموذجان في الاتجاه السابق والدلالة."],
              ["تجاهل مستويات الدعم", "قد تتوقف الحركة الهابطة عند دعم قريب."],
              ["إهمال تكاليف التداول", "قد تختلف النتائج بسبب السبريد والانزلاق السعري."],
              ["الاعتماد على نسبة نجاح ثابتة", "تختلف النتائج بحسب شروط الاختبار والسوق."],
            ]}
          />
        </Panel>

        <Paragraph>
          قد تحتوي حركة السوق على نماذج فنية أوسع من
          الشمعة الواحدة، مثل{" "}
          <InternalLink href={LINKS.headShoulders}>
            نموذج الرأس والكتفين
          </InternalLink>
          ، ولذلك يساعد النظر إلى الهيكل السعري الكامل
          على فهم موقع شمعة الشهاب ضمن حركة السوق.
        </Paragraph>

        <Paragraph>
          ومن المهم كذلك فهم{" "}
          <InternalLink href={LINKS.spread}>
            الفرق بين السبريد الثابت والمتغير
          </InternalLink>{" "}
          عند تقييم إشارات الأطر الزمنية القصيرة، حيث
          يمكن أن تشكل تكاليف التداول جزءاً ملحوظاً
          من المسافة السعرية المدروسة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SUMMARY
      ===================================================== */}

      <ArticleSection
        id="summary"
        eyebrow="الخلاصة"
        title="أهم ما يجب معرفته عن شمعة الشهاب"
      >
        <Paragraph>
          شمعة الشهاب نموذج انعكاسي هابط محتمل يتكون
          بعد اتجاه صاعد، ويتميز بجسم صغير وظل علوي
          طويل يعكس عدم القدرة على المحافظة على
          المستويات السعرية المرتفعة.
        </Paragraph>

        <div className="my-5 grid gap-2.5 sm:grid-cols-2">
          {[
            "يظهر نموذج الشهاب بعد حركة صاعدة واضحة.",
            "يبلغ الظل العلوي عادة ضعف طول الجسم على الأقل.",
            "يمكن أن تكون شمعة الشهاب حمراء أو خضراء.",
            "ظهور الشكل نفسه بعد الهبوط قد يمثل مطرقة مقلوبة.",
            "تساعد المقاومة وحركة السعر اللاحقة في تقييم النموذج.",
            "لا يضمن تأكيد شمعة الشهاب حدوث انعكاس هابط.",
          ].map((item) => (
            <div
              key={item}
              className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-[#f5f8fb] p-3"
            >
              <CheckCircle2
                size={17}
                className="mt-0.5 shrink-0 text-emerald-600"
              />

              <div className="text-[12px] leading-7 text-[#102640] sm:text-[13px]">
                {item}
              </div>
            </div>
          ))}
        </div>

        <Paragraph>
          تكمن أهمية الشهاب في مساعدته على تفسير سلوك
          السعر عند المستويات المرتفعة، وليس في تقديم
          تنبؤ مؤكد بالحركة التالية. لذلك تظل دراسة
          الاتجاه والتأكيد وإدارة المخاطر جزءاً أساسياً
          من فهم النموذج.
        </Paragraph>

        <Panel
          title="استكمل تعلم نماذج الشموع اليابانية"
          icon={<Layers3 size={21} />}
        >
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["شرح شمعة المطرقة", LINKS.hammer],
              ["شرح شمعة المطرقة المقلوبة", LINKS.invertedHammer],
              ["شرح شمعة الرجل المشنوق", LINKS.hangingMan],
              ["شمعة الدوجي وأنواعها", LINKS.doji],
              ["ما هو التحليل الفني؟", LINKS.technical],
              ["الدايفرجنس في التداول", LINKS.divergence],
            ].map(([title, href]) => (
              <Link
                key={href}
                href={href}
                className="flex min-h-[60px] items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white p-3 !text-[13px] font-black !text-[#102640] !no-underline transition hover:border-blue-300 hover:bg-blue-50"
              >
                <span>{title}</span>

                <ArrowLeft size={15} className="shrink-0 text-[#176ac8]" />
              </Link>
            ))}
          </div>
        </Panel>

        <div className="my-4">
          <InternalLink href={LINKS.education}>
            تصفح المزيد من مقالات تعلم التداول
          </InternalLink>
        </div>
      </ArticleSection>

      {/* =====================================================
          FAQ
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة وأجوبة"
        title="الأسئلة الشائعة حول شمعة الشهاب"
      >
        {FAQS.map((item) => (
          <FAQItem
            key={item.question}
            question={item.question}
          >
            {item.answer}
          </FAQItem>
        ))}

        <Panel
          title="مصادر للاطلاع"
          icon={<Globe2 size={20} />}
        >
          <div className="space-y-2">
            {SOURCES.map((source) => (
              <a
                key={source.url}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3.5 py-3 !text-[12px] font-semibold leading-6 !text-[#176ac8] !no-underline transition hover:border-blue-300 sm:!text-[13px]"
              >
                <span>{source.title}</span>

                <ExternalLink size={15} className="shrink-0" />
              </a>
            ))}
          </div>
        </Panel>

        <Note title="تنويه المخاطر">
          المعلومات الواردة في هذه المقالة لأغراض تعليمية
          وتثقيفية فقط، ولا تمثل توصيات استثمارية بشراء
          أو بيع أي أصل مالي. جميع الرسوم والأسعار
          والأمثلة الحسابية افتراضية. ينطوي تداول الفوركس
          وعقود الفروقات والأدوات المالية بالرافعة على
          مخاطر مرتفعة قد تؤدي إلى خسارة جزء من رأس
          المال أو كامله، وقد تتجاوز الخسائر مبلغ الإيداع
          بحسب شروط الحساب والحماية التنظيمية المتاحة.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}