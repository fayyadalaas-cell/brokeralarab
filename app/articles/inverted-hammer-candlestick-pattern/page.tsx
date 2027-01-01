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

const SLUG = "inverted-hammer-candlestick-pattern";
const CATEGORY = "تعلم التداول";
const CATEGORY_HREF = "/learn-trading";
const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "شرح شمعة المطرقة المقلوبة (Inverted Hammer)",
  seoTitle: "شرح شمعة المطرقة المقلوبة (Inverted Hammer)",
  shortTitle: "شمعة المطرقة المقلوبة",
  description:
    "تعرف على شمعة المطرقة المقلوبة Inverted Hammer وشروط تكوّنها ودلالتها بعد الهبوط، والفرق بينها وبين شمعة الشهاب والمطرقة العادية وكيفية تأكيدها مع أمثلة عملية.",
  author: "فريق بروكر العرب",
  published: "2027-01-01",
  modified: "2027-01-01",
  articleType: "الشموع اليابانية والتحليل الفني",
  heroAlt:
    "شمعة المطرقة المقلوبة ذات الجسم الصغير والظل العلوي الطويل بعد اتجاه سعري هابط",
  heroCaption:
    "المطرقة المقلوبة نموذج من الشموع اليابانية قد يشير إلى بداية ضعف الاتجاه الهابط واحتمال انعكاسه نحو الصعود.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  education: CATEGORY_HREF,
  technical: "/articles/what-is-technical-analysis",
  fundamental: "/articles/what-is-fundamental-analysis",
  hammer: "/articles/hammer-candlestick-pattern",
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
  broker: "/brokers/ultima-markets",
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
    title: "TradingView – نموذج المطرقة المقلوبة",
    url: "https://www.tradingview.com/support/solutions/43000583780-bullish-inverted-hammer-spotting-early-buying-signals-in-a-downtrend/",
  },
];

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  { id: "what-is-inverted-hammer", label: "ما هي شمعة المطرقة المقلوبة؟" },
  { id: "inverted-hammer-shape", label: "شكل الشمعة وشروط تكوّنها" },
  { id: "inverted-hammer-color", label: "المطرقة المقلوبة الخضراء والحمراء" },
  { id: "inverted-hammer-psychology", label: "سيكولوجية تكوّن الشمعة" },
  { id: "inverted-hammer-location", label: "دلالة الشمعة بعد الهبوط والصعود" },
  { id: "inverted-hammer-confirmation", label: "كيفية تأكيد النموذج" },
  { id: "inverted-hammer-support", label: "المطرقة المقلوبة عند الدعم" },
  { id: "inverted-hammer-trading", label: "أمثلة عملية على النموذج" },
  { id: "inverted-hammer-failure", label: "متى يفشل النموذج؟" },
  { id: "inverted-hammer-indicators", label: "استخدام المؤشرات الفنية" },
  { id: "inverted-hammer-timeframes", label: "أفضل الأطر الزمنية" },
  { id: "inverted-hammer-success", label: "نسبة نجاح المطرقة المقلوبة" },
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
    "شمعة المطرقة المقلوبة",
    "الشموع اليابانية",
    "التحليل الفني",
    "النماذج الانعكاسية",
    "تعلم التداول",
  ],
  keywords: [
    "شمعة المطرقة المقلوبة",
    "نموذج المطرقة المقلوبة",
    "شرح شمعة المطرقة المقلوبة",
    "المطرقة المقلوبة في التداول",
    "شمعة المطرقة المقلوبة الخضراء",
    "شمعة المطرقة المقلوبة الحمراء",
    "المطرقة المقلوبة بعد الهبوط",
    "المطرقة المقلوبة بعد الصعود",
    "الفرق بين المطرقة والمطرقة المقلوبة",
    "الفرق بين المطرقة المقلوبة والشهاب",
    "نسبة نجاح شمعة المطرقة المقلوبة",
    "تأكيد شمعة المطرقة المقلوبة",
    "Inverted Hammer",
    "Inverted Hammer Candlestick",
    "الشموع اليابانية الانعكاسية",
  ],
  about: [
    { "@type": "Thing", name: "Inverted Hammer Candlestick" },
    { "@type": "Thing", name: "Japanese Candlestick Patterns" },
    { "@type": "Thing", name: "Bullish Reversal Patterns" },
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
      .eq("slug", "ultima-markets")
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
  | "downtrend"
  | "confirmed"
  | "failed"
  | "uptrend"
  | "sideways";

type CandleVariant =
  | "green"
  | "red"
  | "hammer"
  | "hanging"
  | "shooting"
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
   SINGLE CANDLE ILLUSTRATION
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
      aria-label="رسم توضيحي لشكل الشمعة اليابانية"
      className="mx-auto !block h-[110px] w-full sm:h-[145px]"
    >
      <rect
        x="0" y="0"
        width="180" height="150"
        rx="9"
        fill="#f3f6f9"
      />

      <line
        x1="90"
        y1="20"
        x2="90"
        y2="130"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {gravestone ? (
        <line
          x1="66"
          y1="130"
          x2="114"
          y2="130"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
        />
      ) : (
        <rect
          x="70"
          y={lowerShadow ? 24 : 101}
          width="40"
          height="25"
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

function InvertedHammerAnatomy() {
  return (
    <Panel
      title="مكونات شمعة المطرقة المقلوبة"
      icon={<ChartCandlestick size={21} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-white p-3">
          <svg
            viewBox="0 0 340 260"
            direction="ltr"
            role="img"
            aria-label="المطرقة المقلوبة بجسم صغير في الأسفل وظل علوي طويل"
            className="!block h-auto w-full max-w-[430px]"
          >
            <line
              x1="167" y1="30"
              x2="167" y2="231"
              stroke={COLORS.green}
              strokeWidth="5"
              strokeLinecap="round"
            />

            <rect
              x="139" y="174"
              width="56" height="43"
              rx="2"
              fill={COLORS.green}
            />

            <line
              x1="104" y1="30"
              x2="104" y2="170"
              stroke={COLORS.gold}
              strokeWidth="2"
            />

            <line x1="97" y1="30" x2="111" y2="30" stroke={COLORS.gold} strokeWidth="2" />
            <line x1="97" y1="170" x2="111" y2="170" stroke={COLORS.gold} strokeWidth="2" />

            <text
              x="90"
              y="102"
              direction="rtl"
              textAnchor="start"
              fontSize="11"
              fontWeight="700"
              fill={COLORS.navy}
            >
              الظل العلوي
            </text>

            {[
              { y: 30, label: "أعلى سعر" },
              { y: 174, label: "الإغلاق" },
              { y: 217, label: "الافتتاح" },
              { y: 231, label: "أدنى سعر" },
            ].map((item, index) => (
              <g key={item.label}>
                <line
                  x1="199"
                  y1={item.y}
                  x2="250"
                  y2={item.y}
                  stroke="#94a3b8"
                  strokeDasharray="4 4"
                />

                <text
                  x="325"
                  y={item.y + (index === 3 ? 8 : 3)}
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
            ["جسم صغير", "يقع بالقرب من الحد السفلي للنطاق السعري للشمعة."],
            ["ظل علوي طويل", "يبلغ عادة ضعف طول الجسم الحقيقي على الأقل."],
            ["ظل سفلي قصير", "قد يكون صغيراً جداً أو غير موجود."],
            ["اتجاه هابط سابق", "السياق الذي يميز المطرقة المقلوبة عن شمعة الشهاب."],
          ].map(([title, text]) => (
            <div
              key={title}
              className="rounded-lg border border-slate-200 bg-white p-3"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2
                  size={15}
                  className="shrink-0 text-emerald-600"
                />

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

const DOWN: Candle[] = [
  { open: 140, high: 143, low: 132, close: 134 },
  { open: 134, high: 137, low: 124, close: 127 },
  { open: 127, high: 130, low: 119, close: 121 },
  { open: 121, high: 124, low: 112, close: 115 },
  { open: 115, high: 118, low: 106, close: 109 },
  { open: 109, high: 112, low: 100, close: 102 },
  { open: 102, high: 105, low: 93, close: 95 },
];

const INVERTED: Candle = {
  open: 95,
  high: 106,
  low: 94,
  close: 98,
};

const UP: Candle[] = [
  { open: 92, high: 99, low: 90, close: 97 },
  { open: 97, high: 105, low: 95, close: 103 },
  { open: 103, high: 111, low: 100, close: 108 },
  { open: 108, high: 116, low: 106, close: 114 },
  { open: 114, high: 122, low: 111, close: 120 },
  { open: 120, high: 129, low: 117, close: 126 },
  { open: 126, high: 135, low: 123, close: 132 },
];

const CHARTS: Record<
  Variant,
  {
    candles: Candle[];
    focus: number;
    title: string;
  }
> = {
  downtrend: {
    candles: [...DOWN, INVERTED],
    focus: 7,
    title: "المطرقة المقلوبة بعد اتجاه هابط",
  },

  confirmed: {
    candles: [
      ...DOWN,
      INVERTED,
      { open: 98, high: 110, low: 97, close: 108 },
      { open: 108, high: 118, low: 106, close: 115 },
      { open: 115, high: 126, low: 113, close: 124 },
    ],
    focus: 7,
    title: "تأكيد النموذج بحركة صاعدة",
  },

  failed: {
    candles: [
      ...DOWN,
      INVERTED,
      { open: 98, high: 99, low: 88, close: 90 },
      { open: 90, high: 93, low: 80, close: 83 },
      { open: 83, high: 86, low: 72, close: 75 },
    ],
    focus: 7,
    title: "فشل النموذج واستمرار الهبوط",
  },

  uptrend: {
    candles: [
      ...UP,
      { open: 132, high: 143, low: 129, close: 130 },
      { open: 130, high: 132, low: 120, close: 123 },
    ],
    focus: 7,
    title: "شمعة الشهاب بعد اتجاه صاعد",
  },

  sideways: {
    candles: [
      { open: 102, high: 110, low: 99, close: 108 },
      { open: 108, high: 111, low: 100, close: 102 },
      { open: 102, high: 109, low: 99, close: 107 },
      { open: 107, high: 110, low: 100, close: 101 },
      { open: 101, high: 111, low: 100, close: 103 },
      { open: 103, high: 110, low: 101, close: 108 },
      { open: 108, high: 110, low: 99, close: 102 },
    ],
    focus: 4,
    title: "شكل مشابه داخل نطاق عرضي",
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
  const top = 20;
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
   OVERVIEW
========================================================= */

function PatternOverview() {
  return (
    <Panel
      title="شمعة المطرقة المقلوبة باختصار"
      icon={<ChartCandlestick size={21} />}
      footnote="رسم تعليمي افتراضي يوضح موقع النموذج وشكله، ولا يمثل بيانات سوق فعلية."
    >
      <div className="grid items-stretch gap-3 md:grid-cols-2">
        <MarketChart variant="downtrend" />

        <div className="grid grid-cols-2 gap-2.5">
          {[
            ["نوع النموذج", "انعكاسي صاعد محتمل", "text-emerald-700"],
            ["مكان الظهور", "بعد اتجاه هابط", "text-[#102640]"],
            ["الصفة الأساسية", "ظل علوي طويل", "text-[#102640]"],
            ["التأكيد", "حركة صاعدة لاحقة", "text-[#176ac8]"],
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
      variant: "green" as const,
      title: "المطرقة المقلوبة الخضراء",
      subtitle: "الإغلاق أعلى من الافتتاح",
      text: "تمكن المشترون من المحافظة على جزء من المكاسب رغم تراجع السعر من أعلى مستوى سجله.",
      meaning: "احتمال ظهور اهتمام شرائي جديد بعد الاتجاه الهابط.",
      color: "text-emerald-700",
    },
    {
      variant: "red" as const,
      title: "المطرقة المقلوبة الحمراء",
      subtitle: "الإغلاق أدنى من الافتتاح",
      text: "ارتفع السعر خلال الفترة، لكن البائعين أعادوه إلى مستوى أدنى بقليل من سعر الافتتاح.",
      meaning: "محاولة صعود لم تستمر، وتحتاج إلى تأكيد من حركة السعر التالية.",
      color: "text-red-600",
    },
  ];

  return (
    <Panel
      title="الفرق بين المطرقة المقلوبة الخضراء والحمراء"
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
      variant: "downtrend",
      title: "بعد الهبوط",
      text: "مطرقة مقلوبة قد تشير إلى احتمال انعكاس صاعد.",
    },
    {
      variant: "uptrend",
      title: "بعد الصعود",
      text: "شمعة شهاب قد تشير إلى احتمال انعكاس هابط.",
    },
    {
      variant: "sideways",
      title: "داخل نطاق عرضي",
      text: "دلالة غير واضحة دون اتجاه سابق أو سياق فني مناسب.",
    },
  ];

  return (
    <Panel
      title="تأثير موقع الشمعة على تفسير النموذج"
      icon={<Layers3 size={21} />}
    >
      <div className="grid gap-3 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.variant}
            className="flex h-full flex-col gap-2"
          >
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
      title="تأكيد شمعة المطرقة المقلوبة مقابل فشلها"
      icon={<Activity size={21} />}
      footnote="أمثلة افتراضية لسيناريوهات مختلفة يمكن أن تحدث بعد تكوّن النموذج."
    >
      <div className="grid gap-3 md:grid-cols-2">
        {[
          {
            variant: "confirmed" as const,
            title: "تأكيد صاعد",
            bg: "bg-emerald-50",
            color: "text-emerald-700",
            text: "تظهر حركة صاعدة لاحقة ويتجاوز السعر أعلى مستوى سجلته شمعة المطرقة المقلوبة.",
          },
          {
            variant: "failed" as const,
            title: "فشل النموذج",
            bg: "bg-red-50",
            color: "text-red-600",
            text: "يستأنف السعر الهبوط ويكسر أدنى مستوى سجلته الشمعة رغم محاولة الصعود السابقة.",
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
   FEATURED BROKER CARD
========================================================= */

function FeaturedBrokerCard({
  broker,
}: {
  broker: FeaturedBroker | null;
}) {
  if (!broker) return null;

  const accountUrl = safeExternalUrl(broker.real_account_url);
  const name = broker.name_en || broker.name || "Ultima Markets";

  return (
    <aside
      dir="rtl"
      aria-label={`تعرف على شركة ${name}`}
      className="my-7 overflow-hidden rounded-xl border border-[#29415e] bg-gradient-to-l from-[#184575] via-[#102747] to-[#0c1e32] shadow-sm"
    >
      <div className="h-[2px] bg-gradient-to-l from-[#bc9237] via-[#f6d779] to-[#bc9237]" />

      <div className="grid grid-cols-[108px_minmax(0,1fr)] items-center gap-2.5 p-3 md:grid-cols-[150px_minmax(0,1fr)_280px] md:gap-4 md:p-4">
        <Link
          href={LINKS.broker}
          className="flex h-[70px] items-center justify-center overflow-hidden rounded-lg bg-white !no-underline md:h-[82px]"
        >
          {broker.logo ? (
            <img
              src={broker.logo}
              alt={`${name} logo`}
              loading="lazy"
              decoding="async"
              className="!m-0 !block !h-full !w-full !max-w-none !rounded-none scale-[0.90] object-contain md:scale-[0.95]"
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
            اكتشف حسابات التداول والمنصات والرسوم وشروط الخدمات المالية المتاحة.
          </div>
        </div>

        <div
          className={`col-span-2 grid gap-2 md:col-span-1 ${
            accountUrl ? "grid-cols-2" : "grid-cols-1"
          }`}
        >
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
      variant: "green",
      title: "المطرقة المقلوبة",
      english: "Inverted Hammer",
      location: "بعد اتجاه هابط",
      meaning: "انعكاس صاعد محتمل",
      color: "text-emerald-700",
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
      variant: "shooting",
      title: "الشهاب",
      english: "Shooting Star",
      location: "بعد اتجاه صاعد",
      meaning: "انعكاس هابط محتمل",
      color: "text-red-600",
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
      title="مقارنة المطرقة المقلوبة بالشموع اليابانية المشابهة"
      icon={<Layers3 size={21} />}
    >
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
        {patterns.map((item) => (
          <div
            key={item.variant}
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
      footnote="مثال تعليمي لا يتضمن تكاليف التداول، ولا يمثل توصية بشراء زوج العملات."
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <svg
            viewBox="0 0 340 270"
            direction="ltr"
            role="img"
            aria-label="رسم يوضح المسافة بين الدخول ووقف الخسارة والهدف"
            className="!block h-auto w-full"
          >
            <rect
              x="16" y="25"
              width="180" height="140"
              rx="4"
              fill="#d1fae5"
            />

            <rect
              x="16" y="165"
              width="180" height="70"
              rx="4"
              fill="#fee2e2"
            />

            {[
              { y: 25, label: "الهدف", value: "1.0915", color: COLORS.green },
              { y: 165, label: "الدخول", value: "1.0845", color: COLORS.blue },
              { y: 235, label: "وقف الخسارة", value: "1.0810", color: COLORS.red },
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
              x="106" y="100"
              textAnchor="middle"
              direction="rtl"
              fontSize="13"
              fontWeight="700"
              fill={COLORS.green}
            >
              العائد: 70 نقطة
            </text>

            <text
              x="106" y="204"
              textAnchor="middle"
              direction="rtl"
              fontSize="13"
              fontWeight="700"
              fill={COLORS.red}
            >
              المخاطرة: 35 نقطة
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {[
            ["سعر الدخول الافتراضي", "1.0845", "text-[#176ac8]"],
            ["وقف الخسارة", "1.0810", "text-red-600"],
            ["الهدف الافتراضي", "1.0915", "text-emerald-700"],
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
    question: "ما هي شمعة المطرقة المقلوبة؟",
    answer:
      "هي نموذج يتكون من شمعة يابانية واحدة تظهر بعد حركة هابطة، وتتميز بجسم صغير قرب أدنى نطاقها السعري وظل علوي طويل وظل سفلي قصير أو غير موجود. وقد تشير إلى احتمال انعكاس الاتجاه نحو الصعود.",
  },
  {
    question: "هل شمعة المطرقة المقلوبة إيجابية أم سلبية؟",
    answer:
      "تصنف المطرقة المقلوبة باعتبارها نموذجاً انعكاسياً صاعداً محتملاً عند ظهورها بعد الهبوط، لكن ذلك لا يعني بالضرورة أن الأسعار ستبدأ بالصعود.",
  },
  {
    question: "ماذا تعني المطرقة المقلوبة بعد الصعود؟",
    answer:
      "عندما تظهر الشمعة ذات الجسم الصغير والظل العلوي الطويل بعد حركة صاعدة، فإنها تصنف عادة باعتبارها شمعة الشهاب Shooting Star، وقد تشير إلى احتمال انعكاس هابط.",
  },
  {
    question: "هل يمكن أن تكون المطرقة المقلوبة حمراء؟",
    answer:
      "نعم، يمكن أن تكون المطرقة المقلوبة خضراء أو حمراء. يعتمد تصنيفها بالدرجة الأولى على شكلها وموقعها بعد الاتجاه الهابط، وليس على لون الجسم وحده.",
  },
  {
    question: "ما الفرق بين المطرقة والمطرقة المقلوبة؟",
    answer:
      "تتميز المطرقة بظل سفلي طويل وجسم قرب أعلى الشمعة، بينما تتميز المطرقة المقلوبة بظل علوي طويل وجسم قرب أسفل الشمعة. ويمكن أن يشير النموذجان إلى انعكاس صاعد محتمل بعد الهبوط.",
  },
  {
    question: "ما الفرق بين المطرقة المقلوبة وشمعة الشهاب؟",
    answer:
      "قد تتطابق الشمعتان في الشكل، لكن المطرقة المقلوبة تظهر بعد الهبوط وتشير لاحتمال الصعود، بينما تظهر شمعة الشهاب بعد الصعود وتشير لاحتمال الهبوط.",
  },
  {
    question: "كيف يتم تأكيد شمعة المطرقة المقلوبة؟",
    answer:
      "من طرق التأكيد الشائعة ظهور شمعة صاعدة لاحقة أو إغلاق السعر فوق جسم المطرقة المقلوبة أو تجاوز أعلى مستوى سجلته. ولا تضمن أي من هذه الحالات استمرار الصعود.",
  },
  {
    question: "متى يفشل نموذج المطرقة المقلوبة؟",
    answer:
      "قد يفشل النموذج عندما يستأنف السعر اتجاهه الهابط، خصوصاً إذا كسر أدنى مستوى سجلته الشمعة واستمر في تكوين قيعان جديدة.",
  },
  {
    question: "كم تبلغ نسبة نجاح شمعة المطرقة المقلوبة؟",
    answer:
      "لا توجد نسبة نجاح ثابتة تنطبق على جميع الأسواق والأطر الزمنية. تختلف النتائج باختلاف تعريف النموذج وطريقة التأكيد وقواعد الدخول والخروج وتكاليف التداول والفترة التاريخية المستخدمة في الاختبار.",
  },
  {
    question: "ما أفضل إطار زمني للمطرقة المقلوبة؟",
    answer:
      "لا يوجد إطار زمني مثالي لجميع المتداولين. يمكن دراسة النموذج على الأطر اليومية والأربع ساعات أو الأطر الأقصر، مع مراعاة ظروف السوق والتقلبات وتكاليف التنفيذ.",
  },
  {
    question: "هل تظهر المطرقة المقلوبة في تداول الذهب والفوركس؟",
    answer:
      "نعم، يمكن أن تظهر في الرسوم البيانية للفوركس والذهب والأسهم والمؤشرات والعملات الرقمية، ويختلف تفسيرها وفق خصائص كل سوق والسياق الذي تظهر فيه.",
  },
];

/* =========================================================
   ARABIC ARTICLE PAGE
========================================================= */

export default async function InvertedHammerArabicPage() {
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
            تعد <Strong>شمعة المطرقة المقلوبة (Inverted Hammer)</Strong>{" "}
            أحد نماذج الشموع اليابانية الانعكاسية التي تظهر بعد
            انخفاض الأسعار، وقد تشير إلى بداية ضعف الاتجاه الهابط
            واحتمال تحول حركة السعر نحو الصعود.
          </Paragraph>

          <Paragraph>
            تتميز الشمعة بجسم صغير بالقرب من أدنى نطاقها السعري،
            وظل علوي طويل يعكس محاولة المشترين دفع السعر إلى
            مستويات أعلى، رغم عدم تمكنهم من المحافظة على كامل
            المكاسب عند الإغلاق.
          </Paragraph>

          <Paragraph>
            سنتعرف في هذا الدليل على كيفية تحديد المطرقة المقلوبة،
            وتفسير ألوانها، والفرق بينها وبين الشهاب والمطرقة العادية،
            وطرق تقييم تأكيد النموذج وفشله، من خلال أمثلة ورسوم
            توضيحية تساعد على فهم دورها في{" "}
            <InternalLink href={LINKS.technical}>
              التحليل الفني للأسواق المالية
            </InternalLink>.
          </Paragraph>

          <PatternOverview />
        </>
      }
    >
      {/* =====================================================
          DEFINITION
      ===================================================== */}

      <ArticleSection
        id="what-is-inverted-hammer"
        eyebrow="نماذج الشموع اليابانية"
        title="ما هي شمعة المطرقة المقلوبة؟"
      >
        <Paragraph>
          المطرقة المقلوبة هي نموذج فني يتكون من شمعة واحدة تظهر
          بعد اتجاه هابط أو حركة انخفاض واضحة في السعر. وتستمد
          تسميتها من شكلها الذي يشبه المطرقة العادية بعد قلبها
          رأساً على عقب.
        </Paragraph>

        <Paragraph>
          خلال الفترة الزمنية التي تمثلها الشمعة، يسجل السعر
          مستويات أعلى بكثير من موقع جسمها، قبل أن يغلق بالقرب
          من سعر الافتتاح. ويشير ذلك إلى حدوث محاولة صعود داخل
          سوق كان يتحرك نحو الهبوط.
        </Paragraph>

        <Paragraph>
          تختلف عن{" "}
          <InternalLink href={LINKS.hammer}>
            شمعة المطرقة العادية
          </InternalLink>{" "}
          في اتجاه الظل الطويل، لكنها تشترك معها في كونها نموذجاً
          قد ينبه المتداول إلى احتمال تغير الاتجاه بعد الهبوط.
        </Paragraph>

        <Note title="المطرقة المقلوبة ليست إشارة شراء مؤكدة">
          ظهور النموذج يعني وجود محاولة صعود داخل اتجاه هابط،
          لكنه لا يثبت انتقال السيطرة من البائعين إلى المشترين.
          لذلك تكتسب حركة السعر التالية أهمية كبيرة في تفسيره.
        </Note>
      </ArticleSection>

      {/* =====================================================
          PATTERN SHAPE
      ===================================================== */}

      <ArticleSection
        id="inverted-hammer-shape"
        eyebrow="تحديد النموذج على الرسم البياني"
        title="شكل شمعة المطرقة المقلوبة وشروط تكوّنها"
      >
        <Paragraph>
          يمكن التعرف على المطرقة المقلوبة من خلال مقارنة طول
          الجسم الحقيقي للشمعة بطول ظلالها، إلى جانب دراسة حركة
          الأسعار التي سبقت ظهورها.
        </Paragraph>

        <InvertedHammerAnatomy />

        <SubHeading>
          كيفية حساب جسم الشمعة والظل العلوي
        </SubHeading>

        <Paragraph>
          من المعايير الشائعة أن يبلغ طول الظل العلوي ضعف طول
          الجسم الحقيقي على الأقل، بينما يكون الظل السفلي قصيراً
          أو غير موجود. وهذه النسبة معيار فني شائع وليست قاعدة
          رياضية موحدة في جميع برامج التحليل.
        </Paragraph>

        <Panel
          title="مثال رقمي على تكوّن المطرقة المقلوبة"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={["المكون", "طريقة الحساب", "القيمة"]}
            minWidth={430}
            rows={[
              ["سعر الافتتاح", "بداية الفترة", "100"],
              ["أعلى سعر", "أعلى مستوى خلال الفترة", "109"],
              ["أدنى سعر", "أدنى مستوى خلال الفترة", "99"],
              ["سعر الإغلاق", "نهاية الفترة", "102"],
              ["الجسم الحقيقي", "الفرق المطلق بين الافتتاح والإغلاق", "2"],
              ["الظل العلوي", "أعلى سعر ناقص أعلى سعري الجسم", "7"],
              ["الظل السفلي", "أدنى سعري الجسم ناقص أدنى سعر", "1"],
              ["نسبة الظل العلوي إلى الجسم", <span key="ratio" dir="ltr">7 ÷ 2</span>, <span key="ratio-2" dir="ltr">3.5:1</span>],
            ]}
          />
        </Panel>

        <Paragraph>
          في المثال السابق يبلغ طول الظل العلوي سبع وحدات سعرية،
          مقابل وحدتين فقط للجسم الحقيقي، وهو ما يجعل الظل
          العلوي أطول من الجسم بثلاثة أضعاف ونصف.
        </Paragraph>

        <Paragraph>
          إذا ظهر هذا الشكل بعد حركة هابطة واضحة، فإنه يتوافق
          مع الخصائص المعتادة للمطرقة المقلوبة. أما إذا ظهر بعد
          الصعود، فقد يحمل دلالة مختلفة تماماً.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          CANDLE COLOR
      ===================================================== */}

      <ArticleSection
        id="inverted-hammer-color"
        eyebrow="ألوان الشموع اليابانية"
        title="المطرقة المقلوبة الخضراء والحمراء"
      >
        <Paragraph>
          يعتقد بعض المتداولين أن المطرقة المقلوبة يجب أن تكون
          خضراء حتى تحمل دلالة إيجابية، لكن لون الجسم ليس الشرط
          الأساسي لتحديد النموذج.
        </Paragraph>

        <ColorComparison />

        <SubHeading>أيهما أقوى: الخضراء أم الحمراء؟</SubHeading>

        <Paragraph>
          قد تبدو الخضراء أكثر إيجابية لأنها أغلقت فوق سعر
          الافتتاح، بينما تكشف الحمراء عن استمرار الضغط البيعي
          حتى نهاية الفترة. لكن هذا الاختلاف لا يكفي للحكم بأن
          أحد اللونين يحقق دائماً نتائج أفضل.
        </Paragraph>

        <Paragraph>
          تعتمد أهمية الشمعة على موقعها، وقوة الاتجاه السابق،
          ومستويات الدعم القريبة منها، ومدى استمرار الحركة
          الصاعدة بعد تكوّنها.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          MARKET PSYCHOLOGY
      ===================================================== */}

      <ArticleSection
        id="inverted-hammer-psychology"
        eyebrow="سلوك المشترين والبائعين"
        title="ماذا يحدث أثناء تكوّن المطرقة المقلوبة؟"
      >
        <Paragraph>
          لفهم سبب اعتبار المطرقة المقلوبة نموذجاً صاعداً محتملاً،
          يجب النظر إليها ضمن حركة الأسعار التي سبقتها، لا إلى
          شكلها المنفرد فقط.
        </Paragraph>

        <Panel
          title="تفسير حركة السعر داخل المطرقة المقلوبة"
          icon={<Activity size={21} />}
        >
          <InfoCards
            items={[
              {
                title: "سيطرة بيعية سابقة",
                description:
                  "تتحرك الأسعار ضمن اتجاه هابط، مع استمرار قدرة البائعين على دفع السعر إلى مستويات أقل.",
                icon: <TrendingDown size={19} />,
              },
              {
                title: "محاولة صعود",
                description:
                  "يسجل السعر ارتفاعاً ملموساً خلال الفترة، وهو ما ينتج عنه الظل العلوي الطويل.",
                icon: <TrendingUp size={19} />,
              },
              {
                title: "تراجع من القمة",
                description:
                  "لا تستمر كامل المكاسب، ويعود السعر إلى منطقة قريبة من الافتتاح قبل الإغلاق.",
                icon: <Activity size={19} />,
              },
            ]}
          />
        </Panel>

        <SubHeading>
          لماذا تحمل دلالة صاعدة رغم الظل العلوي الطويل؟
        </SubHeading>

        <Paragraph>
          الظل العلوي الطويل يعكس بالفعل عدم قدرة السعر على
          المحافظة على المستويات المرتفعة. لكن ظهور هذه المحاولة
          بعد اتجاه هابط قد يكشف تغيراً أولياً في سلوك السوق،
          خصوصاً إذا كانت الشموع السابقة تفتقر إلى محاولات صعود
          مماثلة.
        </Paragraph>

        <Paragraph>
          لا يعني ذلك انتهاء سيطرة البائعين، بل إن المشترين
          تمكنوا خلال الفترة من دفع السعر إلى مستويات أعلى،
          وهو تطور قد يكتسب أهمية إذا استمر خلال الفترات التالية.
        </Paragraph>

        <Paragraph>
          لا تكشف بيانات الافتتاح والإغلاق وأعلى وأدنى سعر
          وحدها جميع تفاصيل حركة السعر أو دوافع المتداولين.
          لذلك يبقى هذا التفسير قراءة فنية محتملة وليس وصفاً
          مؤكداً لما حدث داخل السوق.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          PATTERN LOCATION
      ===================================================== */}

      <ArticleSection
        id="inverted-hammer-location"
        eyebrow="أهمية الاتجاه السابق"
        title="دلالة المطرقة المقلوبة بعد الهبوط والصعود"
      >
        <Paragraph>
          قد تظهر شمعتان متطابقتان في الشكل، لكن تحمل كل منهما
          دلالة مختلفة بسبب اختلاف موقعها داخل الرسم البياني.
          وتعد هذه من أهم قواعد قراءة الشموع اليابانية.
        </Paragraph>

        <ContextComparison />

        <SubHeading>المطرقة المقلوبة بعد اتجاه هابط</SubHeading>

        <Paragraph>
          عندما تتشكل بعد سلسلة من القمم والقيعان الهابطة،
          فإنها قد تنبه إلى احتمال ضعف الزخم البيعي وبداية
          محاولة ارتداد صاعد.
        </Paragraph>

        <SubHeading>المطرقة المقلوبة بعد اتجاه صاعد</SubHeading>

        <Paragraph>
          إذا ظهر الشكل نفسه بعد ارتفاع الأسعار، فإنه يعرف
          عادة باسم شمعة الشهاب (Shooting Star)، وقد يدل على
          رفض مستويات سعرية مرتفعة واحتمال انعكاس الاتجاه
          نحو الهبوط.
        </Paragraph>

        <SubHeading>ظهور الشمعة أثناء التصحيح</SubHeading>

        <Paragraph>
          قد تتكون المطرقة المقلوبة خلال تصحيح هابط داخل اتجاه
          صاعد أكبر. وفي هذه الحالة يمكن دراستها بوصفها احتمالاً
          لانتهاء التصحيح، وليس بالضرورة بداية اتجاه صاعد جديد.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          PATTERN CONFIRMATION
      ===================================================== */}

      <ArticleSection
        id="inverted-hammer-confirmation"
        eyebrow="التأكيد الفني"
        title="كيفية تأكيد شمعة المطرقة المقلوبة"
      >
        <Paragraph>
          تأكيد المطرقة المقلوبة يعني مراقبة السلوك السعري بعد
          ظهورها لمعرفة ما إذا كانت محاولة الصعود قد تطورت إلى
          حركة أكبر، أم أن الاتجاه الهابط لا يزال مستمراً.
        </Paragraph>

        <Panel
          title="طرق تأكيد نموذج المطرقة المقلوبة"
          icon={<CheckCircle2 size={21} />}
        >
          <DataTable
            headers={["طريقة التأكيد", "ما يتم مراقبته", "الدلالة المحتملة"]}
            minWidth={500}
            rows={[
              ["شمعة صاعدة لاحقة", "إغلاق أعلى من جسم النموذج", "تحسن أولي في الحركة الشرائية"],
              ["تجاوز أعلى سعر", "ارتفاع السعر فوق قمة الشمعة", "استمرار محاولة الصعود"],
              ["إغلاق فوق القمة", "إغلاق شمعة لاحقة فوق أعلى سعر", "تأكيد سعري إضافي"],
              ["كسر قمة فرعية", "تجاوز قمة سابقة ضمن الاتجاه الهابط", "احتمال تغير الهيكل السعري"],
              ["الارتداد من الدعم", "استجابة السعر لمنطقة دعم فنية", "احتمال انتهاء جزء من الهبوط"],
            ]}
          />
        </Panel>

        <ConfirmationComparison />

        <Paragraph>
          تختلف طرق التأكيد من حيث سرعة ظهور الإشارة. فقد
          تظهر شمعة صاعدة مباشرة بعد النموذج، بينما يتطلب
          تجاوز قمة سابقة وقتاً أطول وحركة سعرية أكبر.
        </Paragraph>

        <Paragraph>
          التأكيد المتأخر قد يترافق مع ارتفاع السعر عن مستوى
          ظهور النموذج، في حين قد تكون الإشارات المبكرة أكثر
          عرضة للتقلبات والإشارات الكاذبة.
        </Paragraph>

        <Note title="اختراق قمة الشمعة لا يضمن استمرار الصعود">
          قد ينجح السعر في اختراق أعلى مستوى سجلته المطرقة
          المقلوبة ثم يعود إلى الهبوط. لذلك يظل التأكيد جزءاً
          من التحليل وليس ضماناً لنتيجة الصفقة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          FEATURED BROKER
      ===================================================== */}

      <FeaturedBrokerCard broker={broker} />

      {/* =====================================================
          SUPPORT
      ===================================================== */}

      <ArticleSection
        id="inverted-hammer-support"
        eyebrow="الدعم والمقاومة"
        title="شمعة المطرقة المقلوبة عند مستويات الدعم"
      >
        <Paragraph>
          لا تحمل جميع مستويات ظهور المطرقة المقلوبة الأهمية
          نفسها. فقد يكون ظهورها بالقرب من منطقة شهدت ارتدادات
          سابقة أكثر ارتباطاً بالسياق الفني من ظهورها في منتصف
          حركة هابطة دون مستويات واضحة.
        </Paragraph>

        <Panel
          title="مناطق فنية يمكن دراستها مع النموذج"
          icon={<Target size={21} />}
        >
          <InfoCards
            items={[
              {
                title: "قاع سعري سابق",
                description:
                  "مستوى شهد توقفاً أو ارتداداً في حركة الأسعار خلال فترة سابقة.",
                icon: <TrendingDown size={18} />,
              },
              {
                title: "مستويات فيبوناتشي",
                description:
                  "مناطق تصحيح محتملة يتم تحديدها اعتماداً على حركة سعرية سابقة.",
                icon: <Target size={18} />,
              },
              {
                title: "خط اتجاه صاعد",
                description:
                  "منطقة قد يختبرها السعر خلال حركة تصحيحية داخل اتجاه أكبر.",
                icon: <TrendingUp size={18} />,
              },
              {
                title: "مستوى نفسي",
                description:
                  "سعر دائري قد يحظى باهتمام المشاركين في السوق.",
                icon: <Scale size={18} />,
              },
              {
                title: "دعم إطار زمني أكبر",
                description:
                  "مستوى دعم ظاهر على الرسم اليومي أو الأسبوعي.",
                icon: <Clock3 size={18} />,
              },
              {
                title: "منطقة اختراق سابقة",
                description:
                  "مقاومة سابقة تجاوزها السعر وعاد لاحقاً لاختبارها.",
                icon: <Activity size={18} />,
              },
            ]}
          />
        </Panel>

        <Paragraph>
          يمكن الاطلاع على دليل{" "}
          <InternalLink href={LINKS.fibonacci}>
            مستويات فيبوناتشي في التداول
          </InternalLink>{" "}
          لفهم كيفية تحديد مناطق التصحيح المحتملة، أو استخدام{" "}
          <InternalLink href={LINKS.fibonacciCalculator}>
            حاسبة فيبوناتشي
          </InternalLink>{" "}
          لدراسة المستويات المستخرجة من حركة سعرية افتراضية.
        </Paragraph>

        <Paragraph>
          تظل مناطق الدعم قابلة للكسر، ولذلك لا يعني اجتماع
          الدعم والمطرقة المقلوبة استحالة استمرار الاتجاه الهابط.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          PRACTICAL EXAMPLES
      ===================================================== */}

      <ArticleSection
        id="inverted-hammer-trading"
        eyebrow="أمثلة تطبيقية"
        title="كيفية تحليل المطرقة المقلوبة في التداول"
      >
        <Paragraph>
          تتضمن دراسة النموذج مجموعة من الخطوات تبدأ بتحديد
          الاتجاه السابق، ثم فحص شكل الشمعة وموقعها، ومراقبة
          التأكيد وتحديد الحالات التي قد تضعف التفسير الصاعد.
        </Paragraph>

        <Panel
          title="خطوات تحليل نموذج المطرقة المقلوبة"
          icon={<ChartCandlestick size={21} />}
        >
          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {[
              ["1", "تحديد الاتجاه", "البحث عن حركة هابطة واضحة قبل ظهور النموذج."],
              ["2", "فحص الشمعة", "التحقق من طول الظل العلوي وحجم الجسم."],
              ["3", "دراسة التأكيد", "متابعة إغلاقات الشموع التالية والهيكل السعري."],
              ["4", "تحديد الإلغاء", "معرفة الحركة التي قد تضعف دلالة النموذج."],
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
          مثال أول: المطرقة المقلوبة على اليورو مقابل الدولار
        </SubHeading>

        <Paragraph>
          لنفترض أن زوج اليورو مقابل الدولار يتحرك ضمن اتجاه
          هابط، ثم ظهرت شمعة بالقرب من منطقة دعم محتملة،
          وسجلت الأسعار الافتراضية التالية:
        </Paragraph>

        <Panel
          title="بيانات شمعة افتراضية على EUR/USD"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={["البيان", "القيمة"]}
            minWidth={260}
            rows={[
              ["سعر الافتتاح", "1.0815"],
              ["أعلى سعر", "1.0840"],
              ["أدنى سعر", "1.0813"],
              ["سعر الإغلاق", "1.0820"],
              ["طول الجسم الحقيقي", "5 نقاط"],
              ["طول الظل العلوي", "20 نقطة"],
              ["طول الظل السفلي", "نقطتان"],
              ["نسبة الظل العلوي إلى الجسم", <span key="eur-ratio" dir="ltr">4:1</span>],
            ]}
          />
        </Panel>

        <Paragraph>
          في هذه الحالة يبلغ الظل العلوي أربعة أضعاف الجسم.
          وإذا تجاوزت حركة السعر التالية مستوى 1.0840 فقد
          يتحقق أحد أشكال التأكيد الصاعد.
        </Paragraph>

        <RiskExample />

        <Paragraph>
          في المثال الافتراضي الموضح، تبلغ المسافة بين الدخول
          ووقف الخسارة 35 نقطة، بينما تبلغ المسافة بين الدخول
          والهدف 70 نقطة. أي إن العائد المحتمل يعادل ضعف
          المخاطرة المخططة قبل احتساب تكاليف التداول.
        </Paragraph>

        <Paragraph>
          يمكن التعرف على خصائص هذا الزوج بصورة أوسع من خلال
          دليل{" "}
          <InternalLink href={LINKS.eurusd}>
            كيفية تداول اليورو مقابل الدولار
          </InternalLink>.
        </Paragraph>

        <SubHeading>
          مثال ثانٍ: المطرقة المقلوبة في تداول الذهب
        </SubHeading>

        <Paragraph>
          لنفترض أن الذهب كان يتداول ضمن حركة هابطة، ثم افتتحت
          إحدى الشموع عند 2,650 دولاراً، وارتفع السعر إلى
          2,668 دولاراً، وسجل أدنى سعر عند 2,648 دولاراً،
          قبل أن يغلق عند 2,654 دولاراً.
        </Paragraph>

        <Paragraph>
          يبلغ الجسم الحقيقي في هذا المثال أربعة دولارات،
          والظل العلوي 14 دولاراً، بينما يبلغ الظل السفلي
          دولارين. ويعكس هذا الشكل محاولة ارتداد صاعد رغم
          عدم المحافظة على كامل المكاسب.
        </Paragraph>

        <Paragraph>
          إذا استمر الذهب في الصعود وتجاوز قمة الشمعة، فقد
          تظهر دلالة فنية إضافية، بينما يضعف التفسير الصاعد
          عند استئناف الهبوط وكسر أدنى مستويات النموذج.
        </Paragraph>

        <Paragraph>
          يتأثر الذهب أيضاً بأسعار الفائدة والدولار الأمريكي
          والبيانات الاقتصادية، وهي عوامل لا يمكن تحديدها
          من شكل شمعة واحدة. اقرأ المزيد في دليل{" "}
          <InternalLink href={LINKS.gold}>
            تداول الذهب للمبتدئين
          </InternalLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          FAILED PATTERNS
      ===================================================== */}

      <ArticleSection
        id="inverted-hammer-failure"
        eyebrow="الإشارات الكاذبة"
        title="متى يفشل نموذج المطرقة المقلوبة؟"
      >
        <Paragraph>
          قد تظهر المطرقة المقلوبة دون أن يتبعها أي انعكاس
          صاعد، خصوصاً عندما يكون الضغط البيعي قوياً أو
          عندما تفشل محاولات الارتفاع في تغيير الهيكل السعري.
        </Paragraph>

        <Panel
          title="مثال على فشل المطرقة المقلوبة"
          icon={<AlertTriangle size={21} />}
        >
          <MarketChart variant="failed" />

          <div className="mt-3 rounded-lg border border-red-100 bg-red-50 p-3 text-[12px] leading-7 text-red-800 sm:text-[13px]">
            كسر السعر أدنى مستوى سجلته المطرقة المقلوبة،
            واستمر في تكوين قيعان هابطة. لم تتمكن محاولة
            الصعود السابقة من تغيير الاتجاه.
          </div>
        </Panel>

        <Paragraph>
          وقد يفشل النموذج حتى بعد ظهور شمعة تأكيد صاعدة،
          إذ يمكن أن يكون الصعود مجرد تصحيح مؤقت داخل
          اتجاه هابط أكبر.
        </Paragraph>

        <SubHeading>أسباب محتملة لفشل النموذج</SubHeading>

        <ul className="my-3 list-disc space-y-2 pr-5 text-[14px] leading-7 text-slate-700">
          <li>قوة الاتجاه الهابط واستمرار الضغط البيعي.</li>
          <li>اختراق منطقة الدعم التي ظهرت بالقرب منها الشمعة.</li>
          <li>غياب الحركة الصاعدة اللاحقة أو تغير الهيكل السعري.</li>
          <li>ظهور النموذج خلال تقلبات مؤقتة مرتبطة بالأخبار.</li>
          <li>تعارض الإشارة مع اتجاه هابط قوي على إطار زمني أكبر.</li>
        </ul>

        <Paragraph>
          يمكن أن تؤدي المستجدات الاقتصادية إلى تغير اتجاه
          السوق بسرعة، وهو ما يوضح أهمية الجمع بين القراءة
          الفنية وفهم{" "}
          <InternalLink href={LINKS.fundamental}>
            التحليل الأساسي للأسواق المالية
          </InternalLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          INDICATORS
      ===================================================== */}

      <ArticleSection
        id="inverted-hammer-indicators"
        eyebrow="أدوات التحليل الفني"
        title="استخدام المطرقة المقلوبة مع المؤشرات الفنية"
      >
        <Paragraph>
          يمكن دراسة المطرقة المقلوبة بالتزامن مع المؤشرات
          الفنية لمعرفة ما إذا كانت محاولة الصعود تترافق مع
          تغير في الزخم أو التقلبات، أو تظهر ضمن منطقة فنية مهمة.
        </Paragraph>

        <Panel
          title="المؤشرات الفنية المستخدمة مع المطرقة المقلوبة"
          icon={<BarChart3 size={21} />}
        >
          <DataTable
            headers={["الأداة", "وظيفتها", "علاقتها بالنموذج"]}
            minWidth={490}
            rows={[
              ["RSI", "قياس الزخم", "دراسة احتمالات ضعف الزخم البيعي"],
              [
                <InternalLink key="macd" href={LINKS.macd}>MACD</InternalLink>,
                "الاتجاه والزخم",
                "مراقبة التغيرات في الزخم الهابط",
              ],
              [
                <InternalLink key="divergence" href={LINKS.divergence}>الدايفرجنس</InternalLink>,
                "مقارنة السعر والمؤشر",
                "رصد اختلاف حركة السعر والزخم",
              ],
              [
                <InternalLink key="atr" href={LINKS.atr}>ATR</InternalLink>,
                "قياس التقلبات",
                "مقارنة نطاق الشمعة بالتقلبات المعتادة",
              ],
              ["المتوسطات المتحركة", "تحديد الاتجاه", "تقييم الاتجاه السائد"],
              ["الدعم والمقاومة", "الهيكل السعري", "دراسة موقع ظهور الشمعة"],
            ]}
          />
        </Panel>

        <SubHeading>المطرقة المقلوبة والدايفرجنس الإيجابي</SubHeading>

        <Paragraph>
          يحدث الدايفرجنس الإيجابي العادي عندما يسجل السعر
          قاعاً أدنى من القاع السابق، بينما يسجل مؤشر الزخم
          قاعاً أعلى من قاعه السابق.
        </Paragraph>

        <Paragraph>
          إذا ظهرت المطرقة المقلوبة بالقرب من القاع السعري
          الثاني، فقد يكون من المفيد دراسة ما إذا كانت محاولة
          الصعود تترافق مع ضعف نسبي في الزخم البيعي.
        </Paragraph>

        <Paragraph>
          لكن ظهور الدايفرجنس لا يمنع تكوّن قيعان سعرية جديدة.
          لمعرفة الفرق بين أنواعه المختلفة، اقرأ دليل{" "}
          <InternalLink href={LINKS.divergence}>
            الدايفرجنس في التداول
          </InternalLink>.
        </Paragraph>

        <SubHeading>المطرقة المقلوبة ومؤشر ATR</SubHeading>

        <Paragraph>
          يساعد{" "}
          <InternalLink href={LINKS.atr}>مؤشر ATR</InternalLink>{" "}
          في تقييم نطاق الحركة السعرية مقارنة بالتقلبات المعتادة.
          فقد يكون الظل العلوي الطويل أمراً طبيعياً أثناء ارتفاع
          التقلبات، بينما تكون حركة مشابهة أقل اعتيادية خلال
          سوق هادئ.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          TIMEFRAMES
      ===================================================== */}

      <ArticleSection
        id="inverted-hammer-timeframes"
        eyebrow="الأطر الزمنية"
        title="ما أفضل إطار زمني لشمعة المطرقة المقلوبة؟"
      >
        <Paragraph>
          تظهر المطرقة المقلوبة على مختلف الأطر الزمنية، من
          الدقيقة الواحدة إلى الأسبوعي والشهري، لكن طريقة
          تفسيرها تتغير وفق الفترة التي تمثلها كل شمعة.
        </Paragraph>

        <Panel
          title="المطرقة المقلوبة على الأطر الزمنية المختلفة"
          icon={<Clock3 size={21} />}
        >
          <DataTable
            headers={["الإطار الزمني", "الاستخدام", "أهم الاعتبارات"]}
            minWidth={450}
            rows={[
              ["5 إلى 15 دقيقة", "التحليل قصير الأجل", "التقلبات والضوضاء السعرية"],
              ["ساعة واحدة", "التحليل خلال اليوم", "نشاط جلسات التداول"],
              ["4 ساعات", "تحليل الحركات المتوسطة", "الهيكل السعري الأوسع"],
              ["اليومي", "تحليل الاتجاهات الممتدة", "بطء ظهور التأكيد"],
              ["الأسبوعي", "التحليل طويل الأجل", "اتساع نطاق الشمعة وقلة الإشارات"],
            ]}
          />
        </Panel>

        <Paragraph>
          تجمع الأطر الأكبر حركة سعرية تمتد لفترات أطول،
          بينما تنتج الأطر الصغيرة عدداً أكبر من الشموع.
          ولا يعني ذلك أن إطاراً زمنياً معيناً يحقق بالضرورة
          نسبة نجاح أعلى.
        </Paragraph>

        <Paragraph>
          في الفوركس تتغير السيولة والنشاط خلال جلسات
          التداول المختلفة. ويمكن الاطلاع على{" "}
          <InternalLink href={LINKS.marketHours}>
            مواعيد عمل سوق الفوركس
          </InternalLink>{" "}
          لفهم اختلاف ظروف السوق خلال اليوم.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SUCCESS RATE
      ===================================================== */}

      <ArticleSection
        id="inverted-hammer-success"
        eyebrow="موثوقية النموذج"
        title="كم تبلغ نسبة نجاح شمعة المطرقة المقلوبة؟"
      >
        <Paragraph>
          لا توجد نسبة نجاح ثابتة ومعتمدة للمطرقة المقلوبة
          يمكن تطبيقها على جميع الأسواق. وتختلف نتائج
          الاختبارات التاريخية وفق طريقة تعريف النموذج
          وطريقة تحديد الانعكاس الناجح.
        </Paragraph>

        <Panel
          title="عوامل تؤثر في نتائج اختبار النموذج"
          icon={<BarChart3 size={21} />}
        >
          <InfoCards
            items={[
              {
                title: "الأصل المالي",
                description:
                  "قد تختلف خصائص النموذج بين الفوركس والأسهم والذهب.",
                icon: <Globe2 size={18} />,
              },
              {
                title: "تعريف النموذج",
                description:
                  "تحديد نسب الجسم والظلال وشروط الاتجاه السابق.",
                icon: <ChartCandlestick size={18} />,
              },
              {
                title: "طريقة التأكيد",
                description:
                  "قد يؤدي اختلاف شروط التأكيد إلى نتائج مختلفة.",
                icon: <CheckCircle2 size={18} />,
              },
              {
                title: "قواعد الخروج",
                description:
                  "الأهداف ووقف الخسارة وفترة الاحتفاظ بالصفقة.",
                icon: <Target size={18} />,
              },
              {
                title: "تكاليف التداول",
                description:
                  "الفروقات السعرية والعمولات والانزلاق السعري.",
                icon: <Scale size={18} />,
              },
              {
                title: "العينة التاريخية",
                description:
                  "حجم البيانات والفترات وظروف السوق المستخدمة في الاختبار.",
                icon: <Clock3 size={18} />,
              },
            ]}
          />
        </Panel>

        <Paragraph>
          ينبغي التمييز أيضاً بين نجاح النموذج في توقع
          حركة صاعدة مؤقتة وبين تحقيق صفقة رابحة. فقد
          يرتفع السعر بعد ظهور المطرقة المقلوبة دون الوصول
          إلى الهدف المفترض، أو قد يهبط أولاً قبل الصعود.
        </Paragraph>

        <Paragraph>
          ولذلك يتطلب تقييم النموذج اختبار قواعد واضحة
          على عدد مناسب من الفرص التاريخية، مع احتساب
          تكاليف التداول ومقارنة النتائج ببيانات خارج
          فترة الاختبار الأصلية.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SIMILAR PATTERNS
      ===================================================== */}

      <ArticleSection
        id="similar-patterns"
        eyebrow="مقارنة نماذج الشموع اليابانية"
        title="الفرق بين المطرقة المقلوبة والشموع الأخرى"
      >
        <Paragraph>
          تشترك المطرقة المقلوبة مع عدد من الشموع اليابانية
          في بعض الخصائص الشكلية، لكن الاختلاف في موقع
          الجسم والظل والاتجاه السابق قد يغير دلالتها الفنية.
        </Paragraph>

        <SimilarPatterns />

        <Panel
          title="جدول مقارنة نماذج الشموع اليابانية"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={["النموذج", "الاتجاه السابق", "الظل الطويل", "الدلالة المحتملة"]}
            minWidth={490}
            rows={[
              [
                "المطرقة المقلوبة",
                "هابط",
                "علوي",
                <span key="inv-bull" className="font-black text-emerald-700">انعكاس صاعد</span>,
              ],
              [
                <InternalLink key="hammer" href={LINKS.hammer}>المطرقة</InternalLink>,
                "هابط",
                "سفلي",
                <span key="ham-bull" className="font-black text-emerald-700">انعكاس صاعد</span>,
              ],
              [
                "الشهاب",
                "صاعد",
                "علوي",
                <span key="star-bear" className="font-black text-red-600">انعكاس هابط</span>,
              ],
              [
                <InternalLink key="hanging" href={LINKS.hangingMan}>الرجل المشنوق</InternalLink>,
                "صاعد",
                "سفلي",
                <span key="hang-bear" className="font-black text-red-600">انعكاس هابط</span>,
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
          الفرق بين المطرقة والمطرقة المقلوبة
        </SubHeading>

        <Paragraph>
          تعكس المطرقة العادية محاولة هبوط فشل البائعون في
          المحافظة عليها، حيث يعود السعر إلى الإغلاق قرب
          أعلى النطاق. أما المطرقة المقلوبة فتعكس محاولة
          صعود لم يتمكن المشترون من المحافظة على كامل مكاسبها.
        </Paragraph>

        <Paragraph>
          يشترك النموذجان في موقع ظهورهما بعد الهبوط، لكن
          سلوك السعر داخل نطاق كل منهما يختلف. وقد تناولنا
          هذه الخصائص بالتفصيل في مقال{" "}
          <InternalLink href={LINKS.hammer}>
            شرح شمعة المطرقة
          </InternalLink>.
        </Paragraph>

        <SubHeading>
          الفرق بين المطرقة المقلوبة وشمعة الشهاب
        </SubHeading>

        <Paragraph>
          هذا هو أهم اختلاف يجب أن ينتبه إليه المتداول المبتدئ.
          فالشمعتان قد تتطابقان تماماً من حيث الجسم والظلال،
          لكن موقع ظهورهما يحدد كيفية تفسيرهما.
        </Paragraph>

        <Paragraph>
          المطرقة المقلوبة تظهر بعد الهبوط، بينما يظهر
          الشهاب بعد الصعود. لذلك لا يمكن اعتبار كل شمعة
          ذات ظل علوي طويل إشارة صاعدة أو هابطة دون معرفة
          حركة الأسعار السابقة.
        </Paragraph>

        <SubHeading>
          الفرق بين المطرقة المقلوبة ودوجي شاهد القبر
        </SubHeading>

        <Paragraph>
          تتميز دوجي شاهد القبر بتقارب شديد بين الافتتاح
          والإغلاق قرب أدنى نطاق الشمعة، بينما يكون للمطرقة
          المقلوبة عادة جسم حقيقي صغير يمكن ملاحظته.
        </Paragraph>

        <Paragraph>
          يمكن الرجوع إلى{" "}
          <InternalLink href={LINKS.doji}>
            شرح شمعة الدوجي وأنواعها
          </InternalLink>{" "}
          للتعرف على الخصائص المختلفة لهذه المجموعة من الشموع.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          RISK MANAGEMENT
      ===================================================== */}

      <ArticleSection
        id="risk-management"
        eyebrow="إدارة رأس المال"
        title="إدارة المخاطر عند دراسة المطرقة المقلوبة"
      >
        <Paragraph>
          لا يعتمد تقييم الصفقة على صحة تحديد الشمعة فقط،
          بل يتطلب فهم الخسارة المحتملة وحجم المركز وتكاليف
          التنفيذ، ومدى توافق هذه العوامل مع خطة التداول.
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
                  "تحديد الحركة السعرية التي قد تضعف التفسير الصاعد للمطرقة المقلوبة.",
                icon: <AlertTriangle size={18} />,
              },
              {
                title: "حجم المركز",
                description:
                  "تقييم الخسارة النقدية المحتملة وفق حجم المركز والمسافة السعرية.",
                icon: <Scale size={18} />,
              },
              {
                title: "العائد إلى المخاطرة",
                description:
                  "مقارنة العائد المحتمل بالمسافة المخططة للخسارة.",
                icon: <Target size={18} />,
              },
              {
                title: "تقلبات السوق",
                description:
                  "مراعاة تغير نطاق الحركة السعرية خاصة خلال الفترات النشطة.",
                icon: <Activity size={18} />,
              },
              {
                title: "تكاليف التنفيذ",
                description:
                  "احتساب السبريد والعمولات وأي تكاليف تمويل مرتبطة بالمركز.",
                icon: <BarChart3 size={18} />,
              },
              {
                title: "الأخبار الاقتصادية",
                description:
                  "فهم إمكانية تغير اتجاه الأسعار عند صدور معلومات جديدة.",
                icon: <Globe2 size={18} />,
              },
            ]}
          />
        </Panel>

        <Paragraph>
          قد تؤثر الفجوات السعرية والتقلبات على تنفيذ أوامر
          وقف الخسارة، بحيث تختلف النتيجة الفعلية عن الخسارة
          المخططة في الحسابات النظرية.
        </Paragraph>

        <Paragraph>
          اقرأ المزيد حول{" "}
          <InternalLink href={LINKS.risk}>
            إدارة المخاطر ورأس المال في الفوركس
          </InternalLink>{" "}
          و{" "}
          <InternalLink href={LINKS.slippage}>
            الانزلاق السعري
          </InternalLink>{" "}
          و{" "}
          <InternalLink href={LINKS.spread}>
            الفرق بين السبريد الثابت والمتغير
          </InternalLink>.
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
        title="الأخطاء الشائعة عند تحليل المطرقة المقلوبة"
      >
        <Panel
          title="أبرز الأخطاء وكيفية فهمها"
          icon={<AlertTriangle size={21} />}
        >
          <DataTable
            headers={["الخطأ", "سبب المشكلة"]}
            minWidth={440}
            rows={[
              ["تجاهل الاتجاه السابق", "قد يتم الخلط بين المطرقة المقلوبة وشمعة الشهاب."],
              ["الاعتماد على لون الشمعة", "يمكن أن تكون المطرقة المقلوبة حمراء أو خضراء."],
              ["تحليل الشمعة قبل إغلاقها", "قد يتغير شكل الشمعة قبل انتهاء فترتها الزمنية."],
              ["اعتبار الظل الطويل تأكيداً", "يعكس الظل محاولة صعود وليس بالضرورة استمرارها."],
              ["تجاهل مستويات المقاومة", "قد تتوقف الحركة الصاعدة عند مستوى مقاومة قريب."],
              ["اعتبار التأكيد ضماناً للنجاح", "قد يستأنف السوق الهبوط حتى بعد حركة صاعدة أولية."],
              ["الاعتماد على نسبة نجاح ثابتة", "تختلف نتائج النموذج باختلاف ظروف الاختبار."],
              ["إهمال إدارة المخاطر", "لا توجد شمعة تمنع احتمال الخسارة."],
            ]}
          />
        </Panel>

        <Paragraph>
          من المهم أيضاً تجنب تفسير الشمعة بشكل منفصل عن
          باقي الرسم البياني. فالنماذج السعرية الأكبر مثل{" "}
          <InternalLink href={LINKS.headShoulders}>
            نموذج الرأس والكتفين
          </InternalLink>{" "}
          قد تكشف عن هيكل سعري لا يمكن فهمه من خلال
          شمعة واحدة فقط.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SUMMARY
      ===================================================== */}

      <ArticleSection
        id="summary"
        eyebrow="الخلاصة"
        title="أهم ما يجب معرفته عن شمعة المطرقة المقلوبة"
      >
        <Paragraph>
          المطرقة المقلوبة نموذج من الشموع اليابانية يظهر
          بعد الهبوط، ويتميز بجسم صغير وظل علوي طويل.
          وقد يحمل دلالة إيجابية محتملة نتيجة ظهور محاولة
          شرائية داخل سوق كان يتحرك نحو الانخفاض.
        </Paragraph>

        <div className="my-5 grid gap-2.5 sm:grid-cols-2">
          {[
            "تظهر المطرقة المقلوبة بعد حركة هابطة واضحة.",
            "يبلغ الظل العلوي عادة ضعف طول الجسم على الأقل.",
            "يمكن أن تكون الشمعة خضراء أو حمراء.",
            "ظهور الشكل نفسه بعد الصعود قد يمثل شمعة الشهاب.",
            "تحتاج دلالة الانعكاس إلى تقييم حركة السعر التالية.",
            "لا توجد نسبة نجاح ثابتة أو نتيجة مضمونة للنموذج.",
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
          تزداد القيمة التعليمية للنموذج عند استخدامه لفهم
          سلوك السعر ضمن الاتجاه العام، بدلاً من اعتباره
          إشارة مستقلة يمكنها تحديد الحركة التالية للسوق.
        </Paragraph>

        <Panel
          title="مقالات تساعدك على فهم الشموع اليابانية"
          icon={<Layers3 size={21} />}
        >
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["شرح شمعة المطرقة", LINKS.hammer],
              ["شرح شمعة الرجل المشنوق", LINKS.hangingMan],
              ["شمعة الدوجي وأنواعها", LINKS.doji],
              ["ما هو التحليل الفني؟", LINKS.technical],
              ["الدايفرجنس في التداول", LINKS.divergence],
              ["إدارة المخاطر ورأس المال", LINKS.risk],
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
        title="الأسئلة الشائعة حول شمعة المطرقة المقلوبة"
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
          وتثقيفية فقط، ولا تمثل توصيات استثمارية بشراء أو
          بيع أي أصل مالي. جميع الرسوم والأسعار والأمثلة
          الحسابية افتراضية. ينطوي تداول الفوركس وعقود
          الفروقات والأدوات المالية بالرافعة على مخاطر
          مرتفعة قد تؤدي إلى خسارة جزء من رأس المال أو
          كامله، وقد تتجاوز الخسائر مبلغ الإيداع بحسب
          شروط الحساب والحماية التنظيمية المتاحة.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}