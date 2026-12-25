import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowLeft,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  TrendingUp,
  TrendingDown,
  ChartCandlestick,
  Calculator,
  ShieldCheck,
  Target,
  Clock3,
  CalendarDays,
  Scale,
  Layers3,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  BookOpen,
  Star,
  Globe2,
  Newspaper,
  Building2,
  Coins,
  Zap,
  BarChart3,
  Gauge,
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

const SLUG = "price-gaps-trading";
const CATEGORY = "تعلم التداول";
const CATEGORY_HREF = "/learn-trading";
const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title:
    "الفجوات السعرية Gaps في التداول وأنواعها وأسباب حدوثها",

  seoTitle:
    "الفجوات السعرية في التداول وأنواعها وأسبابها",

  shortTitle:
    "الفجوات السعرية في التداول",

  description:
    "تعرف على الفجوات السعرية Gaps في الفوركس والأسهم والذهب، وأنواعها وأسباب حدوثها، وكيفية تحليلها وإغلاقها وتأثيرها على تنفيذ الصفقات وأوامر وقف الخسارة.",

  subcategory: CATEGORY,

  articleType:
    "مقالة تعليمية في التحليل الفني",

  author:
    "فريق تحرير بروكر العرب",

  published:
    "2026-12-25",

  modified:
    "2026-12-25",

  heroAlt:
    "شرح الفجوات السعرية في التداول على الرسم البياني بالشموع اليابانية وأنواع الفجوات الصاعدة والهابطة في الأسواق المالية",

  heroCaption:
    "تظهر الفجوات السعرية عندما ينتقل السعر بين مستويين دون تسجيل أسعار متداولة أو عروض وسيطة ضمن النطاق الفاصل.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  learnTrading:
    "/learn-trading",

  atr:
    "/articles/atr-indicator",

  macd:
    "/articles/macd-indicator",

  fibonacci:
    "/articles/fibonacci-trading-levels",

  slippage:
    "/articles/forex-slippage",

  spread:
    "/articles/fixed-vs-variable-spread",

  leverage:
    "/articles/high-leverage-trading-risks",

  londonSession:
    "/articles/london-forex-session",

  holidayHours:
    "/articles/gold-forex-holiday-trading-hours-2026",

  goldSpread:
    "/articles/gold-spread-trading-costs",

  pipCalculator:
    "/tools/pip-calculator",

  profitCalculator:
    "/tools/profit-calculator",

  riskCalculator:
    "/tools/risk-calculator",

  lotCalculator:
    "/tools/lot-size-calculator",

  calendar:
    "/tools/economic-calendar",

  technicalAnalysis:
    "/technical-analysis",

  compareAccounts:
    "/compare-accounts",
};

/* =========================================================
   OFFICIAL REFERENCES
========================================================= */

const SOURCES = [
  {
    title:
      "هيئة السوق المالية السعودية – تعريف الفجوات السعرية",

    url:
      "https://thameen.cma.gov.sa/terms/الفجوات/",
  },
  {
    title:
      "Investor.gov – أنواع أوامر التداول ووقف الخسارة",

    url:
      "https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders",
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
    "الفجوات السعرية",
    "التحليل الفني",
    "تعلم التداول",
    "فجوات الفوركس",
    "فجوة الاختراق",
    "فجوة الاستمرار",
    "فجوة الإنهاك",
    "إدارة المخاطر",
    "Price Gaps",
    "Forex Gaps",
    "Gap Trading",
    "Gap Fill",
    "Breakaway Gap",
  ],

  keywords: [
    "الفجوات السعرية",
    "الفجوات السعرية في التداول",
    "الفجوات السعرية في الفوركس",
    "أنواع الفجوات السعرية",
    "أسباب الفجوات السعرية",
    "شرح الجاب في التداول",
    "الفجوة السعرية الصاعدة",
    "الفجوة السعرية الهابطة",
    "فجوة افتتاح السوق",
    "فجوات عطلة نهاية الأسبوع",
    "إغلاق الفجوات السعرية",
    "الفجوات السعرية في الذهب",
    "هل تغلق جميع الفجوات السعرية",
    "الفرق بين Gap و FVG",
    "Price Gaps",
    "Trading Gaps",
    "Forex Gaps",
    "Weekend Gap",
    "Gap Up",
    "Gap Down",
    "Gap Fill Trading",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Price Gaps",
    },
    {
      "@type": "Thing",
      name: "Technical Analysis",
    },
    {
      "@type": "Thing",
      name: "Foreign Exchange Market",
    },
    {
      "@type": "Thing",
      name: "Trade Execution",
    },
    {
      "@type": "Thing",
      name: "Risk Management",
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
    id: "what-are-price-gaps",
    label: "ما هي الفجوات السعرية؟",
  },
  {
    id: "price-gap-causes",
    label: "أسباب حدوث الفجوات السعرية",
  },
  {
    id: "gap-up-gap-down",
    label: "الفجوات الصاعدة والهابطة",
  },
  {
    id: "types-of-price-gaps",
    label: "أنواع الفجوات السعرية الأربعة",
  },
  {
    id: "full-partial-gaps",
    label: "الفجوات الكاملة والجزئية",
  },
  {
    id: "gaps-across-markets",
    label: "الفجوات في الفوركس والأسهم والذهب",
  },
  {
    id: "weekend-opening-gaps",
    label: "فجوات افتتاح السوق وعطلة الأسبوع",
  },
  {
    id: "gap-fill",
    label: "هل تغلق جميع الفجوات السعرية؟",
  },
  {
    id: "brokers-gap-execution",
    label: "شركات التداول وتنفيذ الصفقات",
  },
  {
    id: "gaps-stop-loss-orders",
    label: "تأثير الفجوات على أوامر التداول",
  },
  {
    id: "gap-calculation",
    label: "كيفية حساب حجم الفجوة السعرية",
  },
  {
    id: "gap-analysis",
    label: "تحليل الفجوات السعرية ومخاطرها",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
];

/* =========================================================
   FAQ DATA
========================================================= */

const FAQS = [
  {
    question:
      "ما هي الفجوة السعرية في الفوركس؟",

    answer:
      "الفجوة السعرية هي انتقال سعر زوج العملات بين مستويين دون تسجيل عروض أسعار وسيطة ضمن النطاق الفاصل على بيانات التداول المستخدمة. وتظهر بصورة شائعة عند إعادة افتتاح السوق بعد عطلة نهاية الأسبوع، كما قد تحدث أثناء التحركات السعرية الحادة.",
  },
  {
    question:
      "لماذا تحدث الفجوات السعرية عند افتتاح السوق؟",

    answer:
      "لأن الظروف الاقتصادية والسياسية وتوقعات المشاركين في السوق قد تتغير خلال فترة الإغلاق، مما يؤدي إلى افتتاح التداول عند مستويات سعرية مختلفة عن مستويات الإغلاق السابقة.",
  },
  {
    question:
      "هل تغلق جميع الفجوات السعرية؟",

    answer:
      "لا. قد تُغلق بعض الفجوات خلال الجلسة نفسها، بينما تبقى فجوات أخرى مفتوحة لأشهر أو سنوات أو لا يعود السعر إلى مستوياتها. ويعتمد ذلك على ظروف السوق والاتجاه والأسباب التي أدت إلى ظهور الفجوة.",
  },
  {
    question:
      "كم تستغرق الفجوة السعرية حتى تغلق؟",

    answer:
      "لا توجد مدة محددة لإغلاق الفجوات السعرية. فقد تُغلق خلال دقائق أو أيام أو فترات أطول، وقد لا تُغلق مطلقاً. ولا يضمن نوع الفجوة وحده موعد إغلاقها.",
  },
  {
    question:
      "هل تحدث الفجوات السعرية في الذهب؟",

    answer:
      "نعم. قد تحدث الفجوات في الذهب عند افتتاح التداول بعد عطلة نهاية الأسبوع أو فترات التوقف اليومية، وكذلك أثناء الأحداث الاقتصادية والسياسية التي تسبب تغيرات سريعة في الأسعار والسيولة.",
  },
  {
    question:
      "هل يمكن أن تتجاوز الفجوة السعرية أمر وقف الخسارة؟",

    answer:
      "نعم. إذا انتقل السعر إلى مستوى يتجاوز سعر وقف الخسارة دون توفر أسعار قابلة للتنفيذ عند المستوى المحدد، فقد يُنفذ الوقف العادي عند سعر مختلف وأكثر سوءاً، وفق آلية التنفيذ وشروط الوسيط.",
  },
  {
    question:
      "لماذا تختلف الفجوات السعرية بين شركات التداول؟",

    answer:
      "قد تختلف الفجوات بسبب اختلاف مزودي السيولة ومصادر الأسعار وساعات التداول ونوع الأداة المالية وتوقيت تشكيل الشموع والفرق بين أسعار العرض والطلب.",
  },
  {
    question:
      "ما الفرق بين Gap وFair Value Gap؟",

    answer:
      "الفجوة السعرية التقليدية تشير إلى انقطاع بين مستويات الأسعار أو نطاقي شمعتين متتاليتين، بينما تشير فجوة القيمة العادلة FVG في منهجية SMC إلى منطقة عدم تداخل بين الشمعتين الأولى والثالثة ضمن نموذج من ثلاث شمعات. ولا تعني FVG بالضرورة غياب التداول الفعلي في ذلك النطاق.",
  },
  {
    question:
      "هل يمكن أن تحدث فجوة سعرية أثناء ساعات التداول؟",

    answer:
      "نعم. قد تظهر فجوات أثناء ساعات التداول عندما تتغير الأسعار بصورة سريعة، خصوصاً خلال الأخبار المفاجئة أو انخفاض السيولة أو توقف التداول على أداة مالية.",
  },
  {
    question:
      "كيف يتم حساب حجم الفجوة السعرية؟",

    answer:
      "يُحسب حجم فجوة الافتتاح بطرح سعر الإغلاق السابق من سعر الافتتاح الجديد. ويمكن تحويل الفرق المطلق إلى نقاط Pips أو نسبة مئوية بحسب الأداة المالية وطريقة تسعيرها.",
  },
];

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",

  mainEntity: FAQS.map((item) => ({
    "@type": "Question",

    name: item.question,

    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

/* =========================================================
   BROKER DATABASE
========================================================= */

const BROKER_SLUGS = [
  "icmarkets",
  "pepperstone",
  "fxpro",
];

type BrokerRow = {
  id: number | string;
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

type PreparedBroker = BrokerRow & {
  displayName: string;
};

async function getBrokers(): Promise<PreparedBroker[]> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(
        "id,slug,name,name_en,logo,rating,real_account_url"
      )
      .in("slug", BROKER_SLUGS)
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {
      console.error(
        "[Price Gaps AR]",
        error.message
      );

      return [];
    }

    const brokers = (data ?? []) as BrokerRow[];

    return BROKER_SLUGS.flatMap((slug) => {
      const broker = brokers.find(
        (item) => item.slug === slug
      );

      if (!broker) {
        return [];
      }

      return [
        {
          ...broker,

          displayName:
            broker.name ||
            broker.name_en ||
            broker.slug,
        },
      ];
    });
  } catch (error) {
    console.error(
      "[Price Gaps AR]",
      error
    );

    return [];
  }
}

function getSafeExternalUrl(
  value: string | null | undefined
): string | null {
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

function getBrokerRating(
  value: string | number | null
): number | null {
  if (
    value === null ||
    String(value).trim() === ""
  ) {
    return null;
  }

  const rating = Number(value);

  return Number.isFinite(rating) &&
    rating > 0 &&
    rating <= 5
    ? rating
    : null;
}

function getLogoScaleClass(
  slug: string
): string {
  const normalized = slug
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

  if (normalized === "icmarkets") {
    return "scale-110";
  }

  if (normalized === "fxpro") {
    return "scale-105";
  }

  return "scale-110";
}

/* =========================================================
   SHARED COMPONENTS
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
                className="break-words px-2 py-3 text-[11px] font-black leading-5 text-[#102747] sm:px-4 sm:text-[13px]"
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

function NumberValue({
  children,
  color = "navy",
}: {
  children: ReactNode;

  color?:
    | "navy"
    | "blue"
    | "green"
    | "gold"
    | "red";
}) {
  const colors = {
    navy: "text-[#102747]",
    blue: "text-[#176ac8]",
    green: "text-emerald-700",
    gold: "text-[#98731c]",
    red: "text-red-600",
  };

  return (
    <bdi
      className={`font-black tabular-nums ${colors[color]}`}
    >
      {children}
    </bdi>
  );
}

function FormulaBox({
  title,
  formula,
  example,
}: {
  title: string;
  formula: string;
  example?: string;
}) {
  return (
    <div className="my-4 rounded-xl border border-blue-100 bg-[#edf4fc] p-3.5 text-center sm:p-6">
      <div className="text-xs font-bold text-[#176ac8] sm:text-sm">
        {title}
      </div>

      <div
        dir="ltr"
        className="mt-3 break-words text-[12px] font-black leading-7 text-[#102747] sm:text-lg"
      >
        {formula}
      </div>

      {example && (
        <div
          dir="ltr"
          className="mt-3 rounded-lg bg-white px-3 py-3 text-sm font-black tabular-nums text-[#176ac8] sm:text-lg"
        >
          {example}
        </div>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  description,
  color = "navy",
}: {
  label: string;
  value: string;
  description: string;
  color?: "navy" | "blue" | "green" | "gold" | "red";
}) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-5">
      <div className="text-[10px] font-bold leading-5 text-slate-500 sm:text-xs">
        {label}
      </div>

      <div className="mt-2 text-lg font-black sm:text-2xl">
        <NumberValue color={color}>
          {value}
        </NumberValue>
      </div>

      <div className="mt-1 text-[10px] leading-5 text-slate-500 sm:text-xs">
        {description}
      </div>
    </div>
  );
}

/* =========================================================
   ILLUSTRATIVE MARKET DATA

   All chart data is synthetic and educational.
========================================================= */

type Candle = {
  open: number;
  high: number;
  low: number;
  close: number;
};

type CandleTuple = [
  number,
  number,
  number,
  number
];

type GapZone = {
  lower: number;
  upper: number;
  startIndex: number;
  endIndex?: number;
  color?: string;
};

type ChartLevel = {
  value: number;
  color: string;
  dashed?: boolean;
};

function makeCandles(
  data: CandleTuple[]
): Candle[] {
  return data.map(
    ([open, high, low, close]) => ({
      open,
      high,
      low,
      close,
    })
  );
}

function mirrorCandles(
  candles: Candle[],
  center: number
): Candle[] {
  return candles.map((candle) => ({
    open: center * 2 - candle.open,
    high: center * 2 - candle.low,
    low: center * 2 - candle.high,
    close: center * 2 - candle.close,
  }));
}

const GAP_UP_CANDLES = makeCandles([
  [98, 99.8, 97.2, 99],
  [99, 100.2, 98.4, 99.8],
  [99.8, 100.6, 98.8, 99.2],
  [99.2, 101, 98.9, 100.5],
  [105, 107, 104.5, 106.5],
  [106.5, 108.5, 105.8, 108],
  [108, 109, 106.4, 107],
  [107, 110, 106.8, 109.4],
  [109.4, 111.2, 108.8, 110.6],
]);

const GAP_DOWN_CANDLES = mirrorCandles(
  GAP_UP_CANDLES,
  105
);

const COMMON_GAP_CANDLES = makeCandles([
  [101, 103, 100, 102],
  [102, 103.4, 100.8, 101],
  [101, 102.3, 99.5, 100.2],
  [100.2, 102, 99.8, 101.6],
  [104.4, 105.2, 103.1, 104],
  [104, 104.6, 101.3, 102],
  [102, 103, 100.5, 101.2],
  [101.2, 103, 100.8, 102.5],
  [102.5, 103.4, 100.9, 101.8],
]);

const BREAKAWAY_GAP_CANDLES = makeCandles([
  [98, 101, 97, 100],
  [100, 101, 98.5, 99],
  [99, 101.2, 98.2, 100.7],
  [100.7, 101.5, 99.4, 100.1],
  [105, 108, 104.5, 107],
  [107, 109, 106, 108.4],
  [108.4, 110.5, 107.8, 109.5],
  [109.5, 112, 109, 111.2],
  [111.2, 113, 110.4, 112.5],
]);

const RUNAWAY_GAP_CANDLES = makeCandles([
  [94, 96.6, 93.2, 96],
  [96, 99, 95.6, 98],
  [98, 101, 97.3, 100],
  [100, 103, 99.5, 102.2],
  [106.5, 109, 106, 108.4],
  [108.4, 110.6, 107.8, 110],
  [110, 112.2, 109.5, 111.4],
  [111.4, 114, 111, 113.5],
  [113.5, 116, 113, 115.4],
]);

const EXHAUSTION_GAP_CANDLES = makeCandles([
  [94, 97, 93, 96],
  [96, 99, 95, 98.4],
  [98.4, 102, 98, 101],
  [101, 104.5, 100.4, 104],
  [109, 112.5, 108, 111],
  [111, 112, 108.2, 109.2],
  [109.2, 110, 105, 106],
  [106, 107, 102.6, 103.1],
  [103.1, 104.5, 99.5, 100.4],
]);

/* =========================================================
   REUSABLE CANDLESTICK CHART
========================================================= */

function CandleChart({
  candles,
  gap,
  levels = [],
  decimals = 0,
  height = 240,
  ariaLabel,
}: {
  candles: Candle[];
  gap?: GapZone;
  levels?: ChartLevel[];
  decimals?: number;
  height?: number;
  ariaLabel: string;
}) {
  const width = 460;

  const padding = {
    top: 18,
    right: 57,
    bottom: 27,
    left: 15,
  };

  const plotWidth =
    width - padding.left - padding.right;

  const plotHeight =
    height - padding.top - padding.bottom;

  const values = [
    ...candles.flatMap((candle) => [
      candle.high,
      candle.low,
    ]),

    ...levels.map((level) => level.value),

    ...(gap
      ? [gap.lower, gap.upper]
      : []),
  ];

  const rawMin = Math.min(...values);

  const rawMax = Math.max(...values);

  const range =
    rawMax - rawMin || 1;

  const min =
    rawMin - range * 0.08;

  const max =
    rawMax + range * 0.08;

  const step =
    plotWidth / Math.max(candles.length, 1);

  const candleWidth =
    Math.min(20, step * 0.56);

  function x(index: number): number {
    return (
      padding.left +
      step * index +
      step / 2
    );
  }

  function y(value: number): number {
    return (
      padding.top +
      ((max - value) / (max - min)) *
        plotHeight
    );
  }

  const gridLevels = Array.from(
    { length: 5 },
    (_, index) =>
      min + ((max - min) * index) / 4
  );

  const gapStart = gap
    ? padding.left +
      step * gap.startIndex
    : 0;

  const gapEnd = gap
    ? Math.min(
        width - padding.right,
        gap.endIndex !== undefined
          ? padding.left +
              step * (gap.endIndex + 1)
          : width - padding.right
      )
    : 0;

  return (
    <div
      dir="ltr"
      className="overflow-hidden rounded-lg border border-slate-200 bg-white"
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={ariaLabel}
        className="block h-auto w-full"
      >
        <rect
          x={padding.left}
          y={padding.top}
          width={plotWidth}
          height={plotHeight}
          fill="#ffffff"
        />

        {gridLevels.map((value, index) => (
          <g key={`grid-${index}`}>
            <line
              x1={padding.left}
              x2={width - padding.right}
              y1={y(value)}
              y2={y(value)}
              stroke="#e7edf3"
              strokeWidth={1}
            />

            <text
              x={width - padding.right + 7}
              y={y(value) + 4}
              fill="#64748b"
              fontSize={10}
            >
              {value.toFixed(decimals)}
            </text>
          </g>
        ))}

        {candles.map((_, index) => (
          <line
            key={`vertical-${index}`}
            x1={x(index)}
            x2={x(index)}
            y1={padding.top}
            y2={height - padding.bottom}
            stroke="#f1f5f9"
            strokeWidth={1}
          />
        ))}

        {gap && (
          <g>
            <rect
              x={gapStart}
              y={y(gap.upper)}
              width={Math.max(
                0,
                gapEnd - gapStart
              )}
              height={Math.max(
                1,
                y(gap.lower) -
                  y(gap.upper)
              )}
              fill={gap.color || "#e1b95c"}
              fillOpacity={0.2}
            />

            {[gap.lower, gap.upper].map(
              (value, index) => (
                <line
                  key={`gap-line-${index}`}
                  x1={gapStart}
                  x2={gapEnd}
                  y1={y(value)}
                  y2={y(value)}
                  stroke={
                    gap.color || "#bd9135"
                  }
                  strokeWidth={1}
                  strokeDasharray="5 4"
                />
              )
            )}
          </g>
        )}

        {levels.map((level, index) => (
          <line
            key={`level-${index}`}
            x1={padding.left}
            x2={width - padding.right}
            y1={y(level.value)}
            y2={y(level.value)}
            stroke={level.color}
            strokeWidth={1.5}
            strokeDasharray={
              level.dashed ? "5 4" : undefined
            }
          />
        ))}

        {candles.map((candle, index) => {
          const bullish =
            candle.close >= candle.open;

          const color = bullish
            ? "#16a34a"
            : "#dc2626";

          const bodyTop = Math.min(
            y(candle.open),
            y(candle.close)
          );

          const bodyHeight = Math.max(
            2,
            Math.abs(
              y(candle.open) -
                y(candle.close)
            )
          );

          return (
            <g key={`candle-${index}`}>
              <line
                x1={x(index)}
                x2={x(index)}
                y1={y(candle.high)}
                y2={y(candle.low)}
                stroke={color}
                strokeWidth={1.6}
              />

              <rect
                x={x(index) - candleWidth / 2}
                y={bodyTop}
                width={candleWidth}
                height={bodyHeight}
                rx={1}
                fill={color}
              />
            </g>
          );
        })}

        {gap && (
          <g>
            <line
              x1={gapStart}
              x2={gapStart}
              y1={padding.top}
              y2={height - padding.bottom}
              stroke="#94a3b8"
              strokeDasharray="3 5"
            />

            <text
              x={gapStart + 6}
              y={height - 9}
              fontSize={10}
              fontWeight={700}
              fill="#98731c"
            >
              GAP
            </text>
          </g>
        )}

        <line
          x1={padding.left}
          x2={width - padding.right}
          y1={height - padding.bottom}
          y2={height - padding.bottom}
          stroke="#cbd5e1"
        />
      </svg>
    </div>
  );
}

/* =========================================================
   CHART LEGEND
========================================================= */

function ChartLegend() {
  const items = [
    {
      color: "#16a34a",
      label: "شمعة صاعدة",
    },
    {
      color: "#dc2626",
      label: "شمعة هابطة",
    },
    {
      color: "#e1b95c",
      label: "منطقة الفجوة",
    },
  ];

  return (
    <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[10px] text-slate-500 sm:text-xs">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex items-center gap-1.5"
        >
          <span
            className="h-2.5 w-2.5 rounded-sm"
            style={{
              backgroundColor: item.color,
            }}
          />

          {item.label}
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   GAP OVERVIEW
========================================================= */

function GapOverview() {
  const candles = makeCandles([
    [1.077, 1.0785, 1.0764, 1.078],
    [1.078, 1.079, 1.0773, 1.0786],
    [1.0786, 1.08, 1.0782, 1.08],
    [1.085, 1.087, 1.085, 1.0865],
    [1.0865, 1.0878, 1.0858, 1.0872],
    [1.0872, 1.089, 1.0868, 1.0884],
    [1.0884, 1.09, 1.0872, 1.089],
  ]);

  return (
    <Panel
      title="مثال مبسط على الفجوة السعرية"
      icon={<ChartCandlestick size={22} />}
      footnote="مثال افتراضي على زوج EUR/USD، بافتراض عدم تسجيل أسعار وسيطة بين سعر الإغلاق وسعر الافتتاح."
    >
      <div className="mb-3 grid grid-cols-3 gap-2 sm:gap-3">
        <StatCard
          label="الإغلاق السابق"
          value="1.0800"
          description="Previous Close"
        />

        <StatCard
          label="الافتتاح الجديد"
          value="1.0850"
          description="New Open"
          color="blue"
        />

        <StatCard
          label="حجم الفجوة"
          value="50 Pips"
          description="فجوة صاعدة"
          color="green"
        />
      </div>

      <CandleChart
        candles={candles}
        gap={{
          lower: 1.08,
          upper: 1.085,
          startIndex: 3,
        }}
        decimals={4}
        height={230}
        ariaLabel="رسم بياني يوضح فجوة صاعدة من 1.0800 إلى 1.0850"
      />

      <ChartLegend />
    </Panel>
  );
}

/* =========================================================
   GAP CAUSES
========================================================= */

function GapCauses() {
  const causes = [
    {
      icon: CalendarDays,
      title: "عطلة نهاية الأسبوع",
      description:
        "تغير ظروف السوق خلال الإغلاق الأسبوعي.",
    },
    {
      icon: Newspaper,
      title: "الأخبار الاقتصادية",
      description:
        "البيانات الاقتصادية والقرارات المفاجئة.",
    },
    {
      icon: Building2,
      title: "نتائج الشركات",
      description:
        "إعلانات الأرباح والتوقعات المالية.",
    },
    {
      icon: Globe2,
      title: "الأحداث العالمية",
      description:
        "الأحداث السياسية والجيوسياسية.",
    },
    {
      icon: Activity,
      title: "انخفاض السيولة",
      description:
        "غياب عروض كافية عند مستويات متتالية.",
    },
    {
      icon: Clock3,
      title: "توقف التداول",
      description:
        "الإغلاقات اليومية والعطلات وتوقف الجلسات.",
    },
  ];

  return (
    <Panel
      title="أبرز أسباب ظهور الفجوات السعرية"
      icon={<Zap size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-3 lg:gap-3">
        {causes.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
            >
              <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                  <Icon size={17} />
                </span>

                <h4 className="!m-0 text-[11px] font-black leading-5 text-[#102747] sm:text-sm">
                  {item.title}
                </h4>
              </div>

              <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-xs">
                {item.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   GAP UP AND GAP DOWN
========================================================= */

function GapDirectionComparison() {
  return (
    <Panel
      title="الفرق بين الفجوة الصاعدة والهابطة"
      icon={<Scale size={21} />}
      footnote="لا يحدد اتجاه الفجوة وحده اتجاه الحركة السعرية اللاحقة."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-100 bg-white p-3">
          <div className="mb-3 flex items-center gap-2">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <TrendingUp size={21} />
            </span>

            <div>
              <h4 className="!m-0 text-sm font-black text-emerald-700">
                الفجوة الصاعدة
              </h4>

              <div
                dir="ltr"
                className="text-right text-[11px] text-slate-500"
              >
                Gap Up
              </div>
            </div>
          </div>

          <CandleChart
            candles={GAP_UP_CANDLES}
            gap={{
              lower: 101,
              upper: 104.5,
              startIndex: 4,
              color: "#16a34a",
            }}
            height={220}
            ariaLabel="رسم شموع يوضح فجوة سعرية صاعدة"
          />

          <div className="mt-3 rounded-lg bg-emerald-50 p-3 text-[11px] leading-6 text-emerald-800 sm:text-xs">
            أدنى سعر للشمعة الحالية أعلى من أعلى سعر للشمعة السابقة في حالة الفجوة الصاعدة الكاملة.
          </div>
        </div>

        <div className="rounded-xl border border-red-100 bg-white p-3">
          <div className="mb-3 flex items-center gap-2">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
              <TrendingDown size={21} />
            </span>

            <div>
              <h4 className="!m-0 text-sm font-black text-red-700">
                الفجوة الهابطة
              </h4>

              <div
                dir="ltr"
                className="text-right text-[11px] text-slate-500"
              >
                Gap Down
              </div>
            </div>
          </div>

          <CandleChart
            candles={GAP_DOWN_CANDLES}
            gap={{
              lower: 105.5,
              upper: 109,
              startIndex: 4,
              color: "#dc2626",
            }}
            height={220}
            ariaLabel="رسم شموع يوضح فجوة سعرية هابطة"
          />

          <div className="mt-3 rounded-lg bg-red-50 p-3 text-[11px] leading-6 text-red-800 sm:text-xs">
            أعلى سعر للشمعة الحالية أدنى من أدنى سعر للشمعة السابقة في حالة الفجوة الهابطة الكاملة.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   FOUR TYPES OF PRICE GAPS
========================================================= */

function GapTypesChart() {
  const types = [
    {
      title: "الفجوة العادية",
      english: "Common Gap",
      context: "داخل نطاق سعري",
      candles: COMMON_GAP_CANDLES,
      gap: {
        lower: 102,
        upper: 103.1,
        startIndex: 4,
        endIndex: 5,
      },
      description:
        "تظهر خلال الحركات العرضية، وقد يعود السعر إلى نطاق الفجوة خلال فترة قصيرة.",
    },
    {
      title: "فجوة الاختراق",
      english: "Breakaway Gap",
      context: "بداية حركة جديدة",
      candles: BREAKAWAY_GAP_CANDLES,
      gap: {
        lower: 101.5,
        upper: 104.5,
        startIndex: 4,
      },
      description:
        "تتزامن مع اختراق نطاق تداول أو مستوى فني مهم، وقد تبقى مفتوحة لفترة طويلة.",
    },
    {
      title: "فجوة الاستمرار",
      english: "Runaway Gap",
      context: "خلال اتجاه قائم",
      candles: RUNAWAY_GAP_CANDLES,
      gap: {
        lower: 103,
        upper: 106,
        startIndex: 4,
      },
      description:
        "تظهر أثناء اتجاه قائم، وقد تعكس استمرار الزخم في اتجاه الحركة السابقة.",
    },
    {
      title: "فجوة الإنهاك",
      english: "Exhaustion Gap",
      context: "قرب نهاية الاتجاه",
      candles: EXHAUSTION_GAP_CANDLES,
      gap: {
        lower: 104.5,
        upper: 108,
        startIndex: 4,
        endIndex: 7,
      },
      description:
        "تظهر بعد حركة ممتدة، وقد تتبعها عودة السعر أو ضعف الزخم أو انعكاس الاتجاه.",
    },
  ];

  return (
    <Panel
      title="أنواع الفجوات السعرية الأربعة"
      icon={<Layers3 size={22} />}
      footnote="توضح الرسومات سيناريوهات افتراضية. وقد يتطلب تحديد نوع الفجوة مراقبة حركة الأسعار بعد ظهورها."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {types.map((item) => (
          <div
            key={item.english}
            className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="!m-0 text-sm font-black text-[#102747]">
                  {item.title}
                </h4>

                <div
                  dir="ltr"
                  className="mt-1 text-right text-[11px] font-semibold text-[#176ac8]"
                >
                  {item.english}
                </div>
              </div>

              <span className="rounded-md bg-[#edf4fc] px-2 py-1 text-[10px] font-bold text-[#176ac8]">
                {item.context}
              </span>
            </div>

            <CandleChart
              candles={item.candles}
              gap={item.gap}
              height={210}
              ariaLabel={`رسم بياني يوضح ${item.title}`}
            />

            <p className="!mb-0 mt-3 text-[11px] leading-6 text-slate-600 sm:text-xs">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      <ChartLegend />
    </Panel>
  );
}

/* =========================================================
   FULL AND PARTIAL GAPS
========================================================= */

function FullPartialGapComparison() {
  const full = makeCandles([
    [99, 101, 98, 100],
    [100, 102, 99, 101],
    [101, 102.5, 99.5, 100],
    [105, 108, 104.5, 107],
    [107, 109, 106, 108],
  ]);

  const partial = makeCandles([
    [99, 101, 98, 100],
    [100, 102, 99, 101],
    [101, 103, 99.5, 100],
    [102, 105, 100.4, 104],
    [104, 106, 103, 105.5],
  ]);

  return (
    <Panel
      title="الفجوة الكاملة مقابل فجوة الافتتاح الجزئية"
      icon={<ChartCandlestick size={21} />}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <div className="mb-1 text-sm font-black text-[#102747]">
            الفجوة الكاملة
          </div>

          <div className="mb-3 text-[11px] font-semibold text-[#176ac8]">
            Full Gap
          </div>

          <CandleChart
            candles={full}
            gap={{
              lower: 102.5,
              upper: 104.5,
              startIndex: 3,
            }}
            height={215}
            ariaLabel="مثال على عدم تداخل نطاق الشمعتين"
          />

          <DataTable
            headers={[
              "أعلى سعر سابق",
              "أدنى سعر جديد",
            ]}
            rows={[
              [
                <NumberValue key="high">
                  102.50
                </NumberValue>,

                <NumberValue
                  key="low"
                  color="green"
                >
                  104.50
                </NumberValue>,
              ],
            ]}
          />

          <div className="mt-3 text-[11px] leading-6 text-slate-600">
            لا يوجد تداخل بين نطاقي الشمعتين، وتبقى منطقة سعرية فاصلة بينهما.
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <div className="mb-1 text-sm font-black text-[#102747]">
            فجوة الافتتاح الجزئية
          </div>

          <div className="mb-3 text-[11px] font-semibold text-[#176ac8]">
            Partial Opening Gap
          </div>

          <CandleChart
            candles={partial}
            levels={[
              {
                value: 100,
                color: "#176ac8",
                dashed: true,
              },
              {
                value: 102,
                color: "#bd9135",
                dashed: true,
              },
            ]}
            height={215}
            ariaLabel="مثال على افتتاح أعلى من الإغلاق داخل النطاق السابق"
          />

          <DataTable
            headers={[
              "الإغلاق السابق",
              "الافتتاح الجديد",
            ]}
            rows={[
              [
                <NumberValue key="close">
                  100.00
                </NumberValue>,

                <NumberValue
                  key="open"
                  color="blue"
                >
                  102.00
                </NumberValue>,
              ],
            ]}
          />

          <div className="mt-3 text-[11px] leading-6 text-slate-600">
            يختلف الافتتاح عن الإغلاق السابق، لكنه يقع داخل نطاق التداول السابق.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   MARKETS COMPARISON
========================================================= */

function MarketGapComparison() {
  const markets = [
    {
      icon: Globe2,
      title: "الفوركس",
      english: "Forex",
      timing: "الافتتاح الأسبوعي والأخبار",
      description:
        "تظهر الفجوات عند إعادة افتتاح التداول أو خلال تغيرات السيولة والأسعار الحادة.",
    },
    {
      icon: Building2,
      title: "الأسهم",
      english: "Stocks",
      timing: "افتتاح الجلسة",
      description:
        "إعلانات الأرباح وتطورات الشركات خلال الساعات التي تكون فيها السوق الرئيسية مغلقة.",
    },
    {
      icon: Coins,
      title: "الذهب",
      english: "Gold",
      timing: "إعادة الافتتاح والتوقف اليومي",
      description:
        "تغير توقعات الفائدة والدولار والأحداث العالمية خلال فترات الإغلاق.",
    },
    {
      icon: BarChart3,
      title: "المؤشرات",
      english: "Indices",
      timing: "افتتاح الجلسات",
      description:
        "إعادة تسعير الأسهم المكونة للمؤشر، وحركة العقود الآجلة والأسواق المرتبطة.",
    },
  ];

  return (
    <Panel
      title="الفجوات السعرية بحسب نوع السوق"
      icon={<Globe2 size={22} />}
    >
      <div className="space-y-2 sm:space-y-3">
        {markets.map((market) => {
          const Icon = market.icon;

          return (
            <div
              key={market.english}
              className="rounded-xl border border-slate-200 bg-white p-3 sm:grid sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1.8fr)] sm:items-center sm:gap-4 sm:p-4"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">
                  <Icon size={21} />
                </span>

                <div>
                  <h4 className="!m-0 text-sm font-black text-[#102747]">
                    {market.title}
                  </h4>

                  <span className="text-[11px] text-slate-500">
                    {market.english}
                  </span>
                </div>
              </div>

              <div className="mt-2 text-[11px] font-bold leading-6 text-[#176ac8] sm:mt-0 sm:text-xs">
                {market.timing}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:mt-0 sm:text-xs">
                {market.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   WEEKEND GAP
========================================================= */

function WeekendGapTimeline() {
  const stages = [
    {
      title: "إغلاق الجمعة",
      value: "1.0850",
      description:
        "آخر سعر إغلاق افتراضي قبل عطلة الأسبوع.",
      icon: Clock3,
      color: "text-[#102747]",
    },
    {
      title: "عطلة نهاية الأسبوع",
      value: "Market Closed",
      description:
        "تغير التوقعات وظهور أخبار جديدة أثناء الإغلاق.",
      icon: Newspaper,
      color: "text-[#98731c]",
    },
    {
      title: "افتتاح الأسبوع",
      value: "1.0790",
      description:
        "افتتاح افتراضي عند مستوى أقل من الإغلاق.",
      icon: ChartCandlestick,
      color: "text-red-600",
    },
  ];

  const candles = makeCandles([
    [1.087, 1.088, 1.0862, 1.0875],
    [1.0875, 1.0884, 1.0858, 1.0866],
    [1.0866, 1.087, 1.0852, 1.0858],
    [1.0858, 1.086, 1.085, 1.085],
    [1.079, 1.0794, 1.0775, 1.0782],
    [1.0782, 1.0798, 1.0777, 1.0795],
    [1.0795, 1.0805, 1.0788, 1.08],
    [1.08, 1.0811, 1.0794, 1.0807],
  ]);

  return (
    <Panel
      title="كيف تتكون فجوة عطلة نهاية الأسبوع؟"
      icon={<CalendarDays size={21} />}
      footnote="الأسعار افتراضية. تختلف مواعيد إعادة افتتاح السوق بحسب الأداة والوسيط والمنطقة الزمنية."
    >
      <div className="mb-3 grid grid-cols-3 gap-2">
        {stages.map((stage) => {
          const Icon = stage.icon;

          return (
            <div
              key={stage.title}
              className="rounded-xl border border-slate-200 bg-white p-2 text-center sm:p-4"
            >
              <Icon
                size={21}
                className="mx-auto mb-2 text-[#176ac8]"
              />

              <div className="text-[10px] font-bold leading-5 text-slate-600 sm:text-xs">
                {stage.title}
              </div>

              <div
                dir="ltr"
                className={`mt-2 break-words text-xs font-black sm:text-lg ${stage.color}`}
              >
                {stage.value}
              </div>

              <div className="mt-2 hidden text-[11px] leading-6 text-slate-500 sm:block">
                {stage.description}
              </div>
            </div>
          );
        })}
      </div>

      <CandleChart
        candles={candles}
        gap={{
          lower: 1.0794,
          upper: 1.085,
          startIndex: 4,
          color: "#dc2626",
        }}
        decimals={4}
        height={240}
        ariaLabel="فجوة هابطة عند افتتاح سوق الفوركس بعد عطلة نهاية الأسبوع"
      />

      <div className="mt-3 rounded-xl border border-red-100 bg-red-50 p-4 text-center">
        <div className="text-xs font-bold text-red-700">
          الفرق بين الإغلاق والافتتاح
        </div>

        <div
          dir="ltr"
          className="mt-1 text-xl font-black text-red-700"
        >
          60 Pips
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   GAP FILL SCENARIOS
========================================================= */

function GapFillScenarios() {
  const base: CandleTuple[] = [
    [98, 99.5, 97.5, 99],
    [99, 100.5, 98.5, 100],
    [100, 100.5, 99.2, 100],
    [105, 108, 105, 107],
  ];

  const scenarios = [
    {
      title: "إغلاق كامل",
      english: "Full Gap Fill",

      description:
        "يعود السعر إلى الحد الآخر من منطقة الفجوة.",

      candles: makeCandles([
        ...base,
        [107, 107.5, 104, 105],
        [105, 105.5, 101.7, 102.4],
        [102.4, 103, 100, 100.8],
      ]),

      endIndex: 6,
    },
    {
      title: "إغلاق جزئي",
      english: "Partial Gap Fill",

      description:
        "يدخل السعر جزءاً من نطاق الفجوة ثم يرتد.",

      candles: makeCandles([
        ...base,
        [107, 107.5, 103, 104],
        [104, 106, 103.5, 105.5],
        [105.5, 108, 105, 107.2],
      ]),

      endIndex: undefined,
    },
    {
      title: "استمرار الاتجاه",
      english: "Unfilled Gap",

      description:
        "يستمر السعر بعيداً عن الفجوة دون إغلاقها.",

      candles: makeCandles([
        ...base,
        [107, 109, 106.4, 108.3],
        [108.3, 111, 107.8, 110],
        [110, 112, 109.4, 111.4],
      ]),

      endIndex: undefined,
    },
    {
      title: "إغلاق متأخر",
      english: "Delayed Gap Fill",

      description:
        "يعود السعر إلى الفجوة بعد حركة ممتدة.",

      candles: makeCandles([
        ...base,
        [107, 110, 106, 109],
        [109, 112, 108.5, 111],
        [111, 111.4, 106, 107],
        [107, 108, 100, 102],
      ]),

      endIndex: 7,
    },
  ];

  return (
    <Panel
      title="السيناريوهات المحتملة بعد ظهور الفجوة"
      icon={<Activity size={22} />}
      footnote="الرسومات للتوضيح وليست نتائج اختبارات تاريخية أو تقديرات لاحتمالات إغلاق الفجوات."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {scenarios.map((item) => (
          <div
            key={item.english}
            className="rounded-xl border border-slate-200 bg-white p-3"
          >
            <h4 className="!m-0 text-sm font-black text-[#102747]">
              {item.title}
            </h4>

            <div className="mb-3 mt-1 text-[11px] font-semibold text-[#176ac8]">
              {item.english}
            </div>

            <CandleChart
              candles={item.candles}
              gap={{
                lower: 100.5,
                upper: 105,
                startIndex: 3,
                endIndex: item.endIndex,
              }}
              height={205}
              ariaLabel={`رسم توضيحي لحالة ${item.title}`}
            />

            <div className="mt-3 text-[11px] leading-6 text-slate-600 sm:text-xs">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   BROKER CARDS
========================================================= */

function BrokerCards({
  brokers,
}: {
  brokers: PreparedBroker[];
}) {
  if (!brokers.length) {
    return null;
  }

  return (
    <div
      dir="rtl"
      className="my-6 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#f4f7fa] sm:my-8 sm:rounded-2xl"
    >
      <div className="flex items-center gap-2.5 bg-[#102747] px-4 py-3 sm:px-6 sm:py-4">
        <ShieldCheck
          size={22}
          className="shrink-0 text-[#e1b95c]"
        />

        <h3 className="!m-0 text-[13px] font-black leading-6 !text-white sm:text-base lg:text-[17px]">
          شركات تداول لمقارنة الحسابات وشروط التنفيذ
        </h3>
      </div>

      <div className="space-y-2 p-2 sm:space-y-3 sm:p-4">
        {brokers.map((broker) => {
          const rating = getBrokerRating(
            broker.rating
          );

          const accountUrl = getSafeExternalUrl(
            broker.real_account_url
          );

          return (
            <div
              key={broker.id}
              className="grid min-w-0 grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] items-center gap-x-3 gap-y-1 rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:grid-cols-[110px_minmax(0,1fr)_auto] sm:gap-x-4 sm:gap-y-3 sm:p-4 lg:grid-cols-[120px_minmax(0,1fr)_auto_245px] lg:gap-x-5"
            >
              <Link
                href={`/brokers/${broker.slug}`}
                className="col-start-1 row-start-1 flex h-[62px] min-w-0 items-center justify-center overflow-hidden !no-underline sm:col-start-auto sm:row-start-auto sm:h-[60px] lg:h-[64px]"
              >
                {broker.logo ? (
                  <img
                    src={broker.logo}
                    alt={`شعار ${broker.displayName}`}
                    loading="lazy"
                    className={`!m-0 !block !h-[62px] !w-[130px] !max-w-full !rounded-none object-contain sm:!h-[52px] sm:!w-[100px] lg:!h-[58px] lg:!w-[112px] ${getLogoScaleClass(
                      broker.slug
                    )}`}
                  />
                ) : (
                  <span className="break-words text-center text-xs font-black text-[#102747]">
                    {broker.displayName}
                  </span>
                )}
              </Link>

              <div className="hidden min-w-0 sm:block">
                <Link
                  href={`/brokers/${broker.slug}`}
                  className="block break-words text-xs font-black leading-5 !text-[#102747] !no-underline hover:!text-[#176ac8] sm:text-sm lg:text-base"
                >
                  {broker.displayName}
                </Link>

                <div className="mt-1 flex items-center gap-1 text-[10px] leading-5 text-slate-500 sm:text-xs">
                  <ChartCandlestick
                    size={14}
                    className="hidden shrink-0 text-[#98731c] sm:block"
                  />

                  الحسابات ومنصات التداول
                </div>

                <div className="mt-1 hidden text-[11px] leading-5 text-slate-500 xl:block">
                  تكاليف التداول وشروط تنفيذ الأوامر
                </div>
              </div>

              <div className="col-start-1 row-start-2 flex shrink-0 justify-center sm:col-start-auto sm:row-start-auto">
                {rating !== null ? (
                  <div
                    dir="ltr"
                    className="flex items-center justify-center gap-1 rounded-md border border-emerald-100 bg-emerald-50 px-2.5 py-1 sm:gap-1.5 sm:rounded-lg sm:px-3 sm:py-3"
                  >
                    <Star
                      size={13}
                      className="shrink-0 fill-amber-400 text-amber-400 sm:h-4 sm:w-4"
                    />

                    <span className="text-[12px] font-black tabular-nums text-emerald-700 sm:text-base">
                      {rating.toFixed(2)}
                    </span>

                    <span className="text-[9px] text-slate-500 sm:text-[10px]">
                      / 5
                    </span>
                  </div>
                ) : (
                  <span className="text-xs text-slate-400">
                    —
                  </span>
                )}
              </div>

              <div
                className={`col-start-2 row-span-2 row-start-1 grid grid-cols-1 gap-2 self-center border-s border-slate-100 ps-3 sm:col-span-3 sm:col-start-auto sm:row-span-1 sm:row-start-auto sm:border-s-0 sm:border-t sm:ps-0 sm:pt-3 lg:col-span-1 lg:border-t-0 lg:pt-0 ${
                  accountUrl
                    ? "sm:grid-cols-2"
                    : "sm:grid-cols-1"
                }`}
              >
                <Link
                  href={`/brokers/${broker.slug}`}
                  className="flex min-h-[37px] min-w-0 items-center justify-center gap-1.5 rounded-lg border border-[#176ac8]/30 bg-[#edf4fc] px-2 text-center text-[11px] font-black leading-5 !text-[#176ac8] !no-underline transition hover:bg-blue-100 sm:min-h-[43px] sm:text-xs"
                >
                  تقييم الشركة

                  <ArrowLeft
                    size={14}
                    className="shrink-0"
                  />
                </Link>

                {accountUrl && (
                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="sponsored nofollow noopener noreferrer"
                    className="flex min-h-[37px] min-w-0 items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 text-center text-[11px] font-black leading-5 !text-white !no-underline transition hover:bg-[#1058a9] sm:min-h-[43px] sm:text-xs"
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
          );
        })}
      </div>

      <div className="border-t border-slate-200 bg-white/80 px-3 py-3 text-[10px] leading-5 text-slate-500 sm:px-5 sm:text-xs sm:leading-6">
        تُسحب الشعارات والتقييمات وروابط الحسابات
        ديناميكياً من قاعدة بيانات بروكر العرب.
        لا يمثل عرض الشركات ترتيباً بحسب جودة
        التنفيذ أثناء الفجوات السعرية. تختلف
        الحسابات وشروط التنفيذ بحسب الكيان
        القانوني ودولة الإقامة. قد يحصل الموقع
        على عمولة من روابط الإحالة.
      </div>
    </div>
  );
}

/* =========================================================
   STOP-LOSS GAP EXAMPLE
========================================================= */

function StopLossGapExample() {
  const candles = makeCandles([
    [1.09, 1.0905, 1.0893, 1.0897],
    [1.0897, 1.0901, 1.0888, 1.089],
    [1.089, 1.0894, 1.088, 1.0882],
    [1.0882, 1.0885, 1.088, 1.088],
    [1.083, 1.084, 1.0823, 1.0836],
    [1.0836, 1.0847, 1.0832, 1.0843],
    [1.0843, 1.0849, 1.0833, 1.0838],
  ]);

  return (
    <Panel
      title="تأثير الفجوة السعرية على وقف الخسارة"
      icon={<AlertTriangle size={22} />}
      footnote="مثال افتراضي على صفقة شراء EUR/USD بحجم لوت قياسي في حساب بالدولار الأمريكي. يفترض تنفيذ الإغلاق عند 1.0830 وقيمة نقطة تساوي 10 دولارات، دون احتساب العمولة والتكاليف الأخرى."
    >
      <div className="mb-3 grid grid-cols-2 gap-2 lg:grid-cols-4">
        <StatCard
          label="سعر الدخول"
          value="1.0900"
          description="Buy Entry"
        />

        <StatCard
          label="وقف الخسارة"
          value="1.0870"
          description="Stop Loss"
          color="red"
        />

        <StatCard
          label="إغلاق الجمعة"
          value="1.0880"
          description="Market Close"
        />

        <StatCard
          label="سعر التنفيذ"
          value="1.0830"
          description="Execution Price"
          color="red"
        />
      </div>

      <CandleChart
        candles={candles}
        gap={{
          lower: 1.084,
          upper: 1.088,
          startIndex: 4,
          color: "#dc2626",
        }}
        levels={[
          {
            value: 1.09,
            color: "#176ac8",
            dashed: true,
          },
          {
            value: 1.087,
            color: "#dc2626",
            dashed: true,
          },
          {
            value: 1.083,
            color: "#991b1b",
            dashed: true,
          },
        ]}
        decimals={4}
        height={270}
        ariaLabel="رسم يوضح تجاوز الفجوة السعرية مستوى وقف الخسارة"
      />

      <div className="mt-4 space-y-4 rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-slate-600 sm:text-sm">
              الخسارة المخطط لها
            </span>

            <NumberValue>
              $300
            </NumberValue>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-slate-100 sm:h-4">
            <div
              className="h-full rounded-full bg-slate-400"
              style={{
                width: `${(300 / 700) * 100}%`,
              }}
            />
          </div>

          <div className="mt-1 text-left text-[10px] text-slate-500">
            30 Pips
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-slate-600 sm:text-sm">
              الخسارة الفعلية
            </span>

            <NumberValue color="red">
              $700
            </NumberValue>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-slate-100 sm:h-4">
            <div className="h-full w-full rounded-full bg-red-500" />
          </div>

          <div className="mt-1 text-left text-[10px] text-red-600">
            70 Pips
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-red-100 bg-red-50 p-3">
          <div className="text-xs font-black text-red-700 sm:text-sm">
            الخسارة الإضافية
          </div>

          <div className="text-xl">
            <NumberValue color="red">
              $400
            </NumberValue>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   ORDER TYPES TABLE
========================================================= */

function OrderImpactTable() {
  return (
    <Panel
      title="تأثير الفجوات على أنواع أوامر التداول"
      icon={<Scale size={21} />}
    >
      <DataTable
        headers={[
          "نوع الأمر",
          "الأثر المحتمل للفجوة",
        ]}
        rows={[
          [
            <Strong key="sl">
              وقف الخسارة
            </Strong>,

            "قد يُنفذ عند مستوى أسوأ من السعر المحدد.",
          ],
          [
            <Strong key="tp">
              جني الأرباح
            </Strong>,

            "يعتمد التنفيذ عند السعر المحدد أو سعر أفضل على نوع الأمر وشروط الوسيط.",
          ],
          [
            <bdi
              key="buy-stop"
              className="font-black text-[#102747]"
            >
              Buy Stop
            </bdi>,

            "قد يُفعّل عند تجاوز سعر الشراء ثم يُنفذ بسعر أعلى.",
          ],
          [
            <bdi
              key="sell-stop"
              className="font-black text-[#102747]"
            >
              Sell Stop
            </bdi>,

            "قد يُفعّل عند تجاوز سعر البيع ثم يُنفذ بسعر أقل.",
          ],
          [
            <bdi
              key="buy-limit"
              className="font-black text-[#102747]"
            >
              Buy Limit
            </bdi>,

            "يحدد الحد الأقصى لسعر الشراء في أمر الحد التقليدي، مع عدم ضمان التنفيذ.",
          ],
          [
            <bdi
              key="sell-limit"
              className="font-black text-[#102747]"
            >
              Sell Limit
            </bdi>,

            "يحدد الحد الأدنى لسعر البيع في أمر الحد التقليدي، مع عدم ضمان التنفيذ.",
          ],
        ]}
      />

      <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-100 bg-amber-50 p-3 text-[11px] leading-6 text-amber-800 sm:text-xs">
        <AlertTriangle
          size={17}
          className="mt-0.5 shrink-0"
        />

        تختلف آليات تنفيذ الأوامر المعلقة
        وأوامر جني الأرباح والوقف بحسب
        المنصة والوسيط والأداة المالية ونوع
        التنفيذ المعتمد.
      </div>
    </Panel>
  );
}

/* =========================================================
   GAP SIZE EXAMPLES
========================================================= */

function GapCalculationExamples() {
  const examples = [
    {
      title: "الفوركس",
      symbol: "EUR/USD",
      icon: Globe2,
      close: "1.0800",
      open: "1.0850",
      gap: "50 Pips",
      description:
        "تساوي 500 دولار لتحرك سعري بهذا المقدار على لوت قياسي في حساب بالدولار.",
    },
    {
      title: "الذهب",
      symbol: "XAU/USD",
      icon: Coins,
      close: "$2,650",
      open: "$2,675",
      gap: "$25",
      description:
        "تعادل 2,500 دولار عند افتراض عقد يعادل 100 أونصة.",
    },
    {
      title: "الأسهم",
      symbol: "Stock",
      icon: Building2,
      close: "$150",
      open: "$162",
      gap: "8%",
      description:
        "ارتفاع سعر السهم بمقدار 12 دولاراً مقارنة بالإغلاق السابق.",
    },
    {
      title: "المؤشرات",
      symbol: "Index",
      icon: BarChart3,
      close: "5,800",
      open: "5,750",
      gap: "−50 pts",
      description:
        "فجوة هابطة بمقدار 50 نقطة مؤشر.",
    },
  ];

  return (
    <Panel
      title="أمثلة حساب الفجوات في الأسواق المختلفة"
      icon={<Calculator size={22} />}
      footnote="جميع الأسعار والأمثلة افتراضية. تختلف القيمة المالية للتحركات السعرية باختلاف حجم العقد والأداة وحجم الصفقة وعملة الحساب."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {examples.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.symbol}
              className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
            >
              <div className="mb-3 flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                  <Icon size={19} />
                </span>

                <div>
                  <h4 className="!m-0 text-sm font-black text-[#102747]">
                    {item.title}
                  </h4>

                  <span className="text-[11px] font-semibold text-slate-500">
                    {item.symbol}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 rounded-lg bg-[#f4f7fa] p-3">
                <div className="text-center">
                  <div className="text-[10px] text-slate-500">
                    الإغلاق
                  </div>

                  <div className="mt-1 text-sm">
                    <NumberValue>
                      {item.close}
                    </NumberValue>
                  </div>
                </div>

                <div className="border-s border-slate-200 text-center">
                  <div className="text-[10px] text-slate-500">
                    الافتتاح
                  </div>

                  <div className="mt-1 text-sm">
                    <NumberValue>
                      {item.open}
                    </NumberValue>
                  </div>
                </div>
              </div>

              <div className="mt-3 text-center text-xl">
                <NumberValue color="blue">
                  {item.gap}
                </NumberValue>
              </div>

              <div className="mt-2 text-[11px] leading-6 text-slate-600">
                {item.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   ATR AND PRICE GAPS
========================================================= */

function ATRGapComparison() {
  return (
    <Panel
      title="كيف يؤثر ظهور الفجوة على المدى الحقيقي TR؟"
      icon={<Gauge size={21} />}
      footnote="يقيس ATR متوسط المدى الحقيقي عبر عدد محدد من الفترات. المثال يوضح حساب TR لشمعة واحدة فقط، وليس قيمة مؤشر ATR كاملة."
    >
      <div className="mb-3 grid grid-cols-3 gap-2">
        <StatCard
          label="الإغلاق السابق"
          value="100"
          description="Previous Close"
        />

        <StatCard
          label="أعلى سعر حالي"
          value="109"
          description="Current High"
        />

        <StatCard
          label="أدنى سعر حالي"
          value="105"
          description="Current Low"
        />
      </div>

      <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4">
        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-600">
              المدى السعري التقليدي
            </span>

            <NumberValue color="blue">
              4
            </NumberValue>
          </div>

          <div className="h-3 rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-[#176ac8]"
              style={{
                width: `${(4 / 9) * 100}%`,
              }}
            />
          </div>

          <div
            dir="ltr"
            className="mt-2 text-left text-[11px] text-slate-500"
          >
            109 − 105 = 4
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-600">
              المدى الحقيقي TR
            </span>

            <NumberValue color="gold">
              9
            </NumberValue>
          </div>

          <div className="h-3 rounded-full bg-slate-100">
            <div className="h-full w-full rounded-full bg-[#d3ab50]" />
          </div>

          <div
            dir="ltr"
            className="mt-2 text-left text-[11px] text-slate-500"
          >
            MAX(4, 9, 5) = 9
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   GAP VS FAIR VALUE GAP
========================================================= */

function FairValueGapComparison() {
  const classical = makeCandles([
    [98, 101, 97, 100],
    [100, 102, 99, 101],
    [106, 109, 105, 108],
    [108, 110, 107, 109],
  ]);

  const fvg = makeCandles([
    [98, 102, 97, 101],
    [101, 109, 100, 108],
    [108, 111, 106, 110],
  ]);

  return (
    <Panel
      title="الفرق بين الفجوة التقليدية وفجوة القيمة العادلة FVG"
      icon={<Layers3 size={22} />}
      footnote="تشير Fair Value Gap في هذا السياق إلى مفهوم فني ضمن منهجية Smart Money Concepts، ولا تعني بالضرورة أن السعر لم يتداول داخل المنطقة."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <div className="mb-1 text-sm font-black text-[#102747]">
            الفجوة التقليدية
          </div>

          <div className="mb-3 text-xs text-[#176ac8]">
            Traditional Price Gap
          </div>

          <CandleChart
            candles={classical}
            gap={{
              lower: 102,
              upper: 105,
              startIndex: 2,
            }}
            height={200}
            ariaLabel="فجوة تقليدية بين شمعتين متتاليتين"
          />

          <div className="mt-3 text-[11px] leading-6 text-slate-600">
            عدم تداخل نطاقي شمعتين متتاليتين، مع وجود مسافة سعرية فاصلة.
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <div className="mb-1 text-sm font-black text-[#102747]">
            فجوة القيمة العادلة
          </div>

          <div className="mb-3 text-xs text-[#176ac8]">
            Fair Value Gap – FVG
          </div>

          <CandleChart
            candles={fvg}
            levels={[
              {
                value: 102,
                color: "#bd9135",
                dashed: true,
              },
              {
                value: 106,
                color: "#bd9135",
                dashed: true,
              },
            ]}
            height={200}
            ariaLabel="نموذج فجوة القيمة العادلة بين الشمعة الأولى والثالثة"
          />

          <div
            dir="ltr"
            className="mt-2 rounded-md bg-amber-50 px-3 py-2 text-center text-xs font-bold text-[#98731c]"
          >
            FVG: 102 – 106
          </div>

          <div className="mt-3 text-[11px] leading-6 text-slate-600">
            منطقة بين أعلى الشمعة الأولى وأدنى الشمعة الثالثة في المثال الصاعد، رغم عبور الشمعة الوسطى لهذه الأسعار.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   TOOLS AND RELATED CONTENT
========================================================= */

function CalculatorLinks() {
  const tools = [
    {
      icon: Calculator,
      title: "حاسبة قيمة النقطة",
      description:
        "حساب القيمة المالية لتحرك السعر.",
      href: LINKS.pipCalculator,
    },
    {
      icon: Activity,
      title: "حاسبة الأرباح والخسائر",
      description:
        "دراسة أثر اختلاف سعر التنفيذ.",
      href: LINKS.profitCalculator,
    },
    {
      icon: ShieldCheck,
      title: "حاسبة إدارة المخاطر",
      description:
        "تقدير المخاطرة وفق الوقف الافتراضي.",
      href: LINKS.riskCalculator,
    },
    {
      icon: Scale,
      title: "حاسبة حجم اللوت",
      description:
        "فهم العلاقة بين حجم الصفقة والمخاطر.",
      href: LINKS.lotCalculator,
    },
  ];

  return (
    <Panel
      title="أدوات تساعدك على حساب الحركة السعرية"
      icon={<Calculator size={22} />}
    >
      <div className="grid gap-2 sm:grid-cols-2">
        {tools.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:p-4"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">
                <Icon size={20} />
              </span>

              <div className="min-w-0 flex-1">
                <div className="text-xs font-black leading-6 text-[#102747] sm:text-sm">
                  {item.title}
                </div>

                <div className="text-[10px] leading-5 text-slate-500 sm:text-xs">
                  {item.description}
                </div>
              </div>

              <ArrowLeft
                size={16}
                className="shrink-0 text-[#176ac8]"
              />
            </Link>
          );
        })}
      </div>
    </Panel>
  );
}

function EconomicCalendarCard() {
  return (
    <Link
      href={LINKS.calendar}
      className="my-5 flex items-center gap-3 rounded-xl border border-blue-100 bg-[#edf4fc] p-3.5 !no-underline transition hover:border-blue-300 sm:gap-4 sm:p-5"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#102747] text-[#e1b95c] sm:h-14 sm:w-14">
        <CalendarDays size={25} />
      </span>

      <div className="min-w-0 flex-1">
        <div className="text-sm font-black text-[#102747] sm:text-base">
          التقويم الاقتصادي لبروكر العرب
        </div>

        <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-xs">
          متابعة بيانات التضخم والوظائف وقرارات
          البنوك المركزية والأحداث المؤثرة على الأسواق.
        </div>
      </div>

      <ArrowLeft
        size={19}
        className="shrink-0 text-[#176ac8]"
      />
    </Link>
  );
}

function RelatedLinks() {
  const articles = [
    {
      title: "شرح مؤشر ATR",
      description:
        "قياس التقلبات وأثر الفجوات على المدى الحقيقي.",
      href: LINKS.atr,
      icon: Activity,
    },
    {
      title: "شرح مؤشر MACD",
      description:
        "دراسة الزخم والتغيرات المحتملة في الاتجاه.",
      href: LINKS.macd,
      icon: TrendingUp,
    },
    {
      title: "مستويات فيبوناتشي",
      description:
        "دراسة التصحيحات والمستويات السعرية.",
      href: LINKS.fibonacci,
      icon: Layers3,
    },
    {
      title: "الانزلاق السعري في الفوركس",
      description:
        "فهم اختلاف السعر المطلوب عن سعر التنفيذ.",
      href: LINKS.slippage,
      icon: ArrowDownRight,
    },
  ];

  return (
    <Panel
      title="مقالات مرتبطة بالتحليل الفني وتنفيذ الصفقات"
      icon={<BookOpen size={21} />}
    >
      <div className="grid gap-2 sm:grid-cols-2">
        {articles.map((article) => {
          const Icon = article.icon;

          return (
            <Link
              key={article.href}
              href={article.href}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300 hover:bg-blue-50"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                <Icon size={19} />
              </span>

              <div className="min-w-0 flex-1">
                <div className="text-xs font-black leading-6 text-[#102747] sm:text-sm">
                  {article.title}
                </div>

                <div className="text-[10px] leading-5 text-slate-500 sm:text-xs">
                  {article.description}
                </div>
              </div>

              <ArrowLeft
                size={15}
                className="shrink-0 text-[#176ac8]"
              />
            </Link>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   OFFICIAL SOURCES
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
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
              <BookOpen size={18} />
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

export default async function PriceGapsArabicPage() {
  const brokers = await getBrokers();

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
        <>
          <ArticleStructuredData
            config={ARTICLE_SEO}
          />

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(
                FAQ_SCHEMA
              ).replace(/</g, "\\u003c"),
            }}
          />
        </>
      }
      introduction={
        <>
          <Paragraph>
            تُعد{" "}
            <Strong>
              الفجوات السعرية Price Gaps
            </Strong>{" "}
            إحدى الظواهر المعروفة في الأسواق
            المالية، وتحدث عندما ينتقل السعر
            من مستوى إلى آخر دون تسجيل أسعار
            وسيطة ضمن النطاق الفاصل، مما يؤدي
            إلى ظهور فراغ على الرسم البياني.
          </Paragraph>

          <Paragraph>
            وتظهر الفجوات السعرية في أسواق
            الفوركس والأسهم والذهب والمؤشرات،
            خصوصاً عند إعادة افتتاح التداول
            بعد العطلات، أو صدور أخبار مهمة،
            أو حدوث تغيرات سريعة في السيولة
            والعرض والطلب.
          </Paragraph>

          <Paragraph>
            ولا تقتصر أهمية الفجوات على
            التحليل الفني، إذ يمكن أن تؤثر
            أيضاً على تنفيذ الصفقات والأوامر
            المعلقة ووقف الخسارة، خاصة عند
            الاحتفاظ بالمراكز المفتوحة خلال
            فترات إغلاق السوق.
          </Paragraph>

          <Paragraph>
            في هذا الدليل من بروكر العرب،
            نشرح أنواع الفجوات السعرية وأسباب
            حدوثها، والفرق بين الفجوات في
            الأسواق المختلفة، وكيفية حسابها
            وتحليلها، وما إذا كان السعر
            يعود بالضرورة لإغلاقها.
          </Paragraph>

          <GapOverview />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-are-price-gaps"
        eyebrow="أساسيات التحليل الفني"
        title="ما هي الفجوات السعرية في التداول؟"
      >
        <Paragraph>
          الفجوة السعرية، التي يطلق عليها
          بالإنجليزية Price Gap، هي منطقة
          سعرية فاصلة تظهر عندما يقفز السعر
          بين مستويين دون وجود تداولات
          مسجلة أو عروض أسعار وسيطة في
          بيانات السوق المستخدمة.
        </Paragraph>

        <Paragraph>
          ويشار إليها أحياناً بين المتداولين
          باسم الجاب السعري. وتظهر بوضوح
          على الرسوم البيانية باستخدام
          الشموع اليابانية، خصوصاً عندما
          لا يتداخل نطاق الشمعة الجديدة
          مع نطاق الشمعة السابقة.
        </Paragraph>

        <SubHeading>
          كيف تظهر الفجوة على الرسم البياني؟
        </SubHeading>

        <Paragraph>
          لنفترض أن زوج اليورو مقابل الدولار
          EUR/USD أغلق عند مستوى 1.0800،
          ثم افتتح التداول عند مستوى 1.0850
          دون تسجيل أسعار وسطية خلال
          فترة الانتقال.
        </Paragraph>

        <Paragraph>
          يمثل الفرق بين سعر الإغلاق
          والافتتاح فجوة صاعدة بمقدار
          50 نقطة Pips. وإذا كان أدنى سعر
          للشمعة الجديدة أعلى من أعلى
          سعر للشمعة السابقة، تظهر أيضاً
          فجوة كاملة بين نطاقي الشمعتين.
        </Paragraph>

        <SubHeading>
          هل كل حركة سعرية قوية تعتبر فجوة؟
        </SubHeading>

        <Paragraph>
          لا. قد يتحرك السعر بمئات النقاط
          خلال فترة قصيرة مع تسجيل أسعار
          متتابعة بين بداية الحركة ونهايتها.
          وتعتبر هذه الحالة حركة سعرية
          قوية أو تقلباً مرتفعاً، وليست
          بالضرورة فجوة سعرية.
        </Paragraph>

        <Note
          title="الفجوة لا تعني توقف السوق دائماً"
          tone="blue"
        >
          قد تحدث الفجوات بين جلسات التداول،
          كما يمكن أن تحدث أثناء الجلسة
          نفسها عندما تختفي عروض الأسعار
          عند مستويات معينة أو تتحرك الأسعار
          بصورة متقطعة وسريعة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="price-gap-causes"
        eyebrow="أسباب تغير الأسعار"
        title="لماذا تحدث الفجوات السعرية في الأسواق المالية؟"
      >
        <Paragraph>
          تنشأ الفجوات السعرية عندما تتغير
          مستويات العرض والطلب أو توقعات
          المشاركين في السوق بصورة تجعل
          الأسعار المتاحة تنتقل إلى مستويات
          جديدة دون المرور بجميع الأسعار
          الوسيطة.
        </Paragraph>

        <GapCauses />

        <SubHeading>
          الأخبار الاقتصادية وقرارات البنوك المركزية
        </SubHeading>

        <Paragraph>
          قد تؤدي قرارات أسعار الفائدة
          وبيانات التضخم وتقارير الوظائف
          إلى تغير سريع في توقعات المستثمرين.
          وعندما تتجاوز الأخبار توقعات
          السوق بصورة كبيرة، يمكن أن تختفي
          بعض الأسعار القابلة للتنفيذ مؤقتاً.
        </Paragraph>

        <EconomicCalendarCard />

        <SubHeading>
          الأحداث السياسية والجيوسياسية
        </SubHeading>

        <Paragraph>
          يمكن أن تؤثر المستجدات السياسية
          والانتخابات والأحداث العالمية
          في أسعار العملات والذهب والأسهم،
          خصوصاً عندما تقع خلال الفترات
          التي تكون فيها الأسواق الرئيسية
          مغلقة.
        </Paragraph>

        <SubHeading>
          انخفاض السيولة في السوق
        </SubHeading>

        <Paragraph>
          عندما تنخفض السيولة، قد لا
          تتوفر كميات كافية من عروض الشراء
          والبيع عند مستويات متقاربة.
          ويمكن أن تنتقل الأسعار نتيجة
          ذلك إلى أقرب مستويات تتوفر
          عندها عروض قابلة للتنفيذ.
        </Paragraph>

        <Paragraph>
          وقد تترافق هذه الظروف مع اتساع
          فروق الأسعار وحدوث{" "}
          <InternalLink href={LINKS.slippage}>
            الانزلاق السعري في الفوركس
          </InternalLink>
          ، لكنها تظل مفاهيم مختلفة عن
          الفجوة السعرية نفسها.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="gap-up-gap-down"
        eyebrow="اتجاه الفجوة السعرية"
        title="الفرق بين الفجوات السعرية الصاعدة والهابطة"
      >
        <Paragraph>
          يمكن تصنيف الفجوات أولاً بحسب
          اتجاه انتقال السعر، سواء إلى
          مستوى أعلى أو إلى مستوى أدنى
          من الأسعار السابقة.
        </Paragraph>

        <GapDirectionComparison />

        <SubHeading>
          الفجوة السعرية الصاعدة Gap Up
        </SubHeading>

        <Paragraph>
          تحدث فجوة الافتتاح الصاعدة عندما
          يكون سعر الافتتاح الجديد أعلى
          من سعر الإغلاق السابق. وتكون
          الفجوة كاملة بين الشموع إذا ظل
          أدنى سعر للشمعة الجديدة أعلى
          من أعلى سعر للشمعة السابقة.
        </Paragraph>

        <Paragraph>
          وقد تعكس الفجوة الصاعدة زيادة
          الطلب أو تحسن توقعات المشاركين
          في السوق، لكنها لا تضمن استمرار
          صعود السعر.
        </Paragraph>

        <SubHeading>
          الفجوة السعرية الهابطة Gap Down
        </SubHeading>

        <Paragraph>
          تحدث فجوة الافتتاح الهابطة عندما
          يكون السعر الجديد أقل من سعر
          الإغلاق السابق. وتكون الفجوة
          كاملة عندما يكون أعلى سعر للشمعة
          الجديدة أقل من أدنى سعر للشمعة
          السابقة.
        </Paragraph>

        <Paragraph>
          وقد تعكس الفجوة الهابطة تزايد
          ضغوط البيع أو تراجع توقعات
          السوق، إلا أن السعر قد يرتد
          بعد ظهورها بدلاً من استمرار
          الهبوط.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="types-of-price-gaps"
        eyebrow="تصنيف الفجوات في التحليل الفني"
        title="أنواع الفجوات السعرية الأربعة في التحليل الفني"
      >
        <Paragraph>
          يصنف التحليل الفني التقليدي
          الفجوات السعرية إلى أربعة أنواع
          رئيسية، بحسب موقع ظهور الفجوة
          ضمن الاتجاه السعري والسلوك
          الذي يسبقها أو يتبعها.
        </Paragraph>

        <GapTypesChart />

        <SubHeading>
          1. الفجوة العادية Common Gap
        </SubHeading>

        <Paragraph>
          تظهر الفجوة العادية غالباً داخل
          نطاق تداول أو حركة سعرية عرضية،
          دون اختراق مستوى دعم أو مقاومة
          رئيسي.
        </Paragraph>

        <Paragraph>
          وقد تنتج عن انخفاض السيولة أو
          تغيرات محدودة في العرض والطلب.
          ويعود السعر أحياناً إلى مستويات
          الفجوة خلال فترة قصيرة، إلا أن
          ذلك ليس قاعدة مضمونة.
        </Paragraph>

        <SubHeading>
          2. فجوة الاختراق Breakaway Gap
        </SubHeading>

        <Paragraph>
          تظهر فجوة الاختراق عند انتقال
          السعر خارج نطاق تداول أو نموذج
          فني أو مستوى دعم أو مقاومة مهم.
          وقد تتزامن مع بداية اتجاه جديد
          أو انتقال السوق إلى نطاق سعري
          مختلف.
        </Paragraph>

        <Paragraph>
          في الأسواق التي تتوفر فيها بيانات
          حجم تداول مركزي، مثل الأسهم،
          يمكن أن يساعد ارتفاع حجم التداول
          المصاحب للفجوة على دراسة قوة
          الاختراق.
        </Paragraph>

        <Paragraph>
          وقد تبقى فجوات الاختراق مفتوحة
          لفترات طويلة إذا استمر الاتجاه
          بعيداً عن النطاق السابق.
        </Paragraph>

        <SubHeading>
          3. فجوة الاستمرار Runaway Gap
        </SubHeading>

        <Paragraph>
          تسمى أيضاً Continuation Gap
          أو Measuring Gap، وتظهر أثناء
          اتجاه سعري قائم، سواء كان
          صاعداً أو هابطاً.
        </Paragraph>

        <Paragraph>
          وقد تعكس استمرار الزخم أو زيادة
          اهتمام المشاركين في السوق
          بالحركة الحالية. وتستخدم بعض
          أساليب التحليل الفني موقع هذه
          الفجوة لتقدير امتدادات سعرية
          محتملة، دون أن تمثل تلك
          التقديرات أهدافاً مضمونة.
        </Paragraph>

        <SubHeading>
          4. فجوة الإنهاك Exhaustion Gap
        </SubHeading>

        <Paragraph>
          تظهر فجوة الإنهاك قرب نهاية
          حركة سعرية ممتدة، وقد تتزامن
          مع آخر موجة قوية من الشراء
          أو البيع قبل تراجع الزخم.
        </Paragraph>

        <Paragraph>
          وقد يشير فشل السعر في الابتعاد
          عن الفجوة أو عودته السريعة
          إليها إلى احتمال ضعف الاتجاه
          أو انعكاسه.
        </Paragraph>

        <Panel
          title="مقارنة أنواع الفجوات السعرية"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={[
              "نوع الفجوة",
              "مكان ظهورها",
              "الدلالة المحتملة",
            ]}
            rows={[
              [
                "الفجوة العادية",
                "داخل النطاق",
                "حركة محدودة",
              ],
              [
                "فجوة الاختراق",
                "خارج نطاق سابق",
                "بداية حركة جديدة",
              ],
              [
                "فجوة الاستمرار",
                "أثناء الاتجاه",
                "استمرار الزخم",
              ],
              [
                "فجوة الإنهاك",
                "قرب نهاية الاتجاه",
                "ضعف أو انعكاس محتمل",
              ],
            ]}
          />
        </Panel>

        <Note
          title="قد يتضح نوع الفجوة بعد ظهورها"
          tone="blue"
        >
          لا يمكن دائماً التمييز بين فجوة
          الاستمرار وفجوة الإنهاك فور ظهورها.
          فقد تكشف حركة الأسعار اللاحقة
          ما إذا كانت الفجوة جزءاً من استمرار
          الاتجاه أم بداية ضعفه.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="full-partial-gaps"
        eyebrow="قراءة نطاقات الأسعار"
        title="ما الفرق بين الفجوة السعرية الكاملة والجزئية؟"
      >
        <Paragraph>
          يستخدم المتداولون أكثر من طريقة
          لتعريف الفجوات السعرية، خصوصاً
          عند تحليل افتتاح جلسات الأسهم
          أو دراسة الشموع اليابانية.
        </Paragraph>

        <FullPartialGapComparison />

        <SubHeading>
          الفجوة الكاملة Full Gap
        </SubHeading>

        <Paragraph>
          تشير الفجوة الكاملة على الرسم
          البياني إلى عدم تداخل نطاقين
          سعريين متتاليين.
        </Paragraph>

        <Paragraph>
          فعندما يكون أعلى سعر سابق
          102.50، وأدنى سعر جديد 104.50،
          تبقى فجوة سعرية بمقدار وحدتين
          بين نطاقي الشمعتين.
        </Paragraph>

        <SubHeading>
          الفجوة الجزئية Partial Gap
        </SubHeading>

        <Paragraph>
          تستخدم بعض تصنيفات فجوات الافتتاح
          مصطلح الفجوة الجزئية عندما يختلف
          سعر الافتتاح عن الإغلاق السابق،
          لكن الافتتاح يبقى داخل نطاق
          التداول السابق.
        </Paragraph>

        <Paragraph>
          فإذا أغلق سهم عند 100 دولار،
          وكان أعلى سعر خلال الجلسة
          السابقة 103 دولارات، ثم افتتح
          عند 102 دولار، يكون قد سجل
          افتتاحاً صاعداً داخل نطاق
          الجلسة السابقة.
        </Paragraph>

        <Note
          title="فجوة الافتتاح ليست دائماً فجوة كاملة"
          tone="blue"
        >
          قد يبدأ التداول خارج نطاق الجلسة
          السابقة، ثم يعود السعر خلال
          الجلسة نفسها إلى ذلك النطاق.
          وفي هذه الحالة تكون هناك فجوة
          عند الافتتاح، دون أن تبقى فجوة
          كاملة على الرسم البياني بعد
          اكتمال الشمعة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="gaps-across-markets"
        eyebrow="الفجوات في الأسواق العالمية"
        title="الفجوات السعرية في الفوركس والأسهم والذهب والمؤشرات"
      >
        <Paragraph>
          رغم أن المفهوم العام للفجوات
          السعرية واحد، فإن أسباب ظهورها
          وتكرارها قد تختلف باختلاف طبيعة
          الأداة المالية وساعات التداول
          ومصادر الأسعار والسيولة.
        </Paragraph>

        <MarketGapComparison />

        <SubHeading>
          الفجوات السعرية في الفوركس
        </SubHeading>

        <Paragraph>
          يعمل سوق الفوركس بصورة شبه
          مستمرة خلال أيام التداول
          الأسبوعية، ولذلك تكون الفجوات
          المرتبطة بإغلاق الجلسات اليومية
          أقل شيوعاً في أزواج العملات
          الرئيسية مقارنة بالأسهم التي
          تتبع جلسات بورصة محددة.
        </Paragraph>

        <Paragraph>
          ومع ذلك، قد تظهر فجوات الفوركس
          عند افتتاح الأسبوع بعد عطلة
          نهاية الأسبوع أو أثناء الأخبار
          المهمة وفترات انخفاض السيولة.
        </Paragraph>

        <SubHeading>
          الفجوات السعرية في الأسهم
        </SubHeading>

        <Paragraph>
          تظهر الفجوات بصورة واضحة في
          الأسهم عند افتتاح جلسات البورصة،
          لأن الأخبار المتعلقة بالشركات
          قد تصدر بعد انتهاء الجلسة
          الرئيسية أو قبل افتتاحها.
        </Paragraph>

        <Paragraph>
          وقد تؤدي نتائج مالية أعلى
          أو أقل من توقعات المستثمرين
          إلى افتتاح السهم بسعر مختلف
          بشكل كبير عن إغلاق الجلسة
          السابقة. وقد تكون بعض الأسعار
          قد تداولت فعلياً خلال جلسات
          التداول الممتدة غير المعروضة
          على الرسم المستخدم.
        </Paragraph>

        <SubHeading>
          الفجوات السعرية في الذهب XAU/USD
        </SubHeading>

        <Paragraph>
          يمكن أن يشهد الذهب فجوات سعرية
          بعد عطلة نهاية الأسبوع أو
          فترات التوقف اليومية، كما قد
          تظهر فجوات خلال التحركات الحادة
          المرتبطة بالدولار الأمريكي
          وأسعار الفائدة والأحداث العالمية.
        </Paragraph>

        <Paragraph>
          ويجب التمييز بين عقود الذهب
          الآجلة وأسعار الذهب الفورية
          وعقود الفروقات، لأن لكل منها
          خصائص تداول وتسعير قد تختلف
          عن الأدوات الأخرى.
        </Paragraph>

        <SubHeading>
          الفجوات السعرية في مؤشرات الأسهم
        </SubHeading>

        <Paragraph>
          قد تفتتح المؤشرات النقدية عند
          مستويات مختلفة عن إغلاقها
          السابق، بينما تكون العقود
          الآجلة المرتبطة بها قد سجلت
          تحركات خلال ساعات إضافية.
        </Paragraph>

        <Paragraph>
          لذلك قد تظهر فجوة على الرسم
          البياني لمؤشر نقدي مثل
          S&P 500، دون ظهور الفجوة
          نفسها بالحجم ذاته على العقود
          الآجلة أو عقود الفروقات.
        </Paragraph>

        <SubHeading>
          هل تحدث الفجوات في العملات الرقمية؟
        </SubHeading>

        <Paragraph>
          رغم أن معظم أسواق العملات
          الرقمية الفورية تعمل على مدار
          الساعة، قد تظهر فجوات أثناء
          التحركات السريعة أو على المنصات
          ذات السيولة المحدودة. كما قد
          تظهر فجوات على العقود التي
          تتبع ساعات تداول مختلفة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="weekend-opening-gaps"
        eyebrow="افتتاح الأسواق المالية"
        title="فجوات افتتاح السوق وعطلة نهاية الأسبوع Weekend Gaps"
      >
        <Paragraph>
          تعتبر فجوات عطلة نهاية الأسبوع
          من أبرز الحالات التي يلاحظها
          متداولو الفوركس والذهب، خصوصاً
          عند مقارنة سعر إغلاق الجمعة
          بأول الأسعار المتاحة عند
          إعادة افتتاح التداول.
        </Paragraph>

        <WeekendGapTimeline />

        <SubHeading>
          لماذا تتغير الأسعار أثناء إغلاق السوق؟
        </SubHeading>

        <Paragraph>
          لا يعني إغلاق منصة التداول
          توقف الأخبار أو تغير توقعات
          المستثمرين. فقد تقع أحداث
          اقتصادية وسياسية خلال عطلة
          نهاية الأسبوع، مما يؤدي إلى
          تغير رغبة المشاركين في شراء
          أو بيع الأصول عند عودة التداول.
        </Paragraph>

        <Paragraph>
          وقد تؤدي هذه التطورات إلى
          توفر أول عروض الأسعار عند
          مستويات بعيدة عن إغلاق الجمعة.
          وتختلف مواعيد الافتتاح بحسب
          المنطقة الزمنية والوسيط
          والأداة المالية.
        </Paragraph>

        <SubHeading>
          لماذا تختلف الفجوات بين منصات التداول؟
        </SubHeading>

        <Paragraph>
          في سوق الفوركس اللامركزي،
          قد تعتمد شركات التداول على
          مزودي سيولة ومصادر أسعار
          مختلفة. كما يمكن أن تختلف
          العروض المتاحة وأوقات استقبال
          الأسعار وتشكيل الشموع.
        </Paragraph>

        <Paragraph>
          وقد يؤدي الاختلاف بين سعر
          العرض Bid وسعر الطلب Ask
          أو توقيت الخادم إلى اختلاف
          مظهر الفجوة على الرسم البياني،
          دون أن يشير ذلك بالضرورة إلى
          وجود خلل في إحدى المنصات.
        </Paragraph>

        <Note
          title="افتتاح الأسبوع يختلف عن افتتاح الجلسات اليومية"
          tone="blue"
        >
          افتتاح جلسة لندن أو نيويورك
          لا يعني بالضرورة بدء تداول
          الفوركس من حالة إغلاق كامل.
          بينما ترتبط فجوات عطلة نهاية
          الأسبوع بفترة توقف التداول
          المعتادة على الأدوات المعنية.
        </Note>

        <Paragraph>
          يمكن التعرف على طبيعة انتقال
          السيولة بين الأسواق من خلال{" "}
          <InternalLink href={LINKS.londonSession}>
            دليل جلسة لندن للفوركس
          </InternalLink>
          .
          وتختلف مواعيد تداول الذهب
          والعملات أيضاً خلال العطلات
          الرسمية وفترات التوقف الخاصة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="gap-fill"
        eyebrow="تحليل إغلاق الفجوات"
        title="هل تغلق جميع الفجوات السعرية في التداول؟"
      >
        <Paragraph>
          يعد الاعتقاد بأن جميع الفجوات
          السعرية يجب أن تُغلق من المفاهيم
          الشائعة بين المتداولين، إلا أن
          الأسواق المالية لا تخضع لقاعدة
          تفرض عودة السعر إلى كل منطقة
          ظهرت فيها فجوة.
        </Paragraph>

        <SubHeading>
          ما المقصود بإغلاق الفجوة Gap Fill؟
        </SubHeading>

        <Paragraph>
          يشير إغلاق الفجوة إلى عودة السعر
          إلى المنطقة التي تجاوزها عند
          ظهور الفجوة. فإذا كانت الفجوة
          صاعدة، قد يحدث الإغلاق نتيجة
          تراجع السعر، بينما قد يحدث
          إغلاق الفجوة الهابطة نتيجة
          ارتفاعه.
        </Paragraph>

        <Paragraph>
          ويعتمد تحديد الإغلاق الكامل
          على تعريف الفجوة المستخدم.
          فقد يقاس إغلاق فجوة الافتتاح
          بالعودة إلى سعر الإغلاق السابق،
          بينما يُقاس إغلاق فجوة النطاق
          الكامل باجتياز المنطقة الفاصلة
          بين نطاقي الشمعتين.
        </Paragraph>

        <GapFillScenarios />

        <SubHeading>
          لماذا قد تبقى بعض الفجوات مفتوحة؟
        </SubHeading>

        <Paragraph>
          عندما تعكس الفجوة تغيراً جوهرياً
          في توقعات السوق أو انتقال السعر
          إلى نطاق جديد، قد تستمر
          الأسعار بعيداً عن المستويات
          السابقة لفترة طويلة.
        </Paragraph>

        <Paragraph>
          ويمكن أن تبقى بعض فجوات الاختراق
          والاستمرار مفتوحة لأشهر
          أو سنوات، في حين قد يعود
          السعر إلى فجوات أخرى خلال
          الجلسة نفسها.
        </Paragraph>

        <SubHeading>
          هل توجد نسبة ثابتة لإغلاق الفجوات؟
        </SubHeading>

        <Paragraph>
          لا توجد نسبة عامة تصلح لجميع
          الأسواق والأطر الزمنية وأنواع
          الفجوات. وتعتمد أي دراسة
          إحصائية على تعريف الفجوة
          والعينة التاريخية والأصل
          المالي والفترة المستخدمة
          لقياس الإغلاق.
        </Paragraph>

        <Note
          title="إغلاق الفجوة ليس نتيجة مضمونة"
          tone="amber"
        >
          وجود فجوة مفتوحة لا يعني أن
          السعر ملزم بالعودة إليها.
          وقد يتحرك السوق لمسافات كبيرة
          في الاتجاه المقابل قبل إغلاق
          الفجوة أو دون إغلاقها إطلاقاً.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="brokers-gap-execution"
        eyebrow="بيئة التداول وجودة التنفيذ"
        title="شركات التداول وتنفيذ الصفقات أثناء الفجوات السعرية"
      >
        <Paragraph>
          لا تستطيع شركات التداول منع
          الفجوات الناتجة عن تغير الأسعار
          والسيولة في الأسواق المالية.
          إلا أن طريقة تسعير الأداة
          وآلية تنفيذ الأوامر وشروط
          الحساب قد تؤثر على النتيجة
          الفعلية لتنفيذ الصفقة.
        </Paragraph>

        <BrokerCards brokers={brokers} />

        <SubHeading>
          ما الجوانب التي تؤثر على التنفيذ؟
        </SubHeading>

        <div className="my-4 grid grid-cols-2 gap-2 lg:grid-cols-3">
          {[
            "مصادر الأسعار والسيولة",
            "آلية تنفيذ أوامر التداول",
            "ساعات تداول الأداة المالية",
            "سياسة الانزلاق السعري",
            "فروق أسعار العرض والطلب",
            "شروط الأوامر المعلقة والوقف",
          ].map((item) => (
            <div
              key={item}
              className="flex items-start gap-2 rounded-xl border border-slate-200 bg-[#f4f7fa] p-3 text-[11px] font-bold leading-6 text-[#102747] sm:text-xs"
            >
              <CheckCircle2
                size={16}
                className="mt-1 shrink-0 text-[#176ac8]"
              />

              {item}
            </div>
          ))}
        </div>

        <Paragraph>
          كما أن انخفاض السبريد في الظروف
          العادية لا يعني بالضرورة أن
          فروق الأسعار ستظل منخفضة
          عند إعادة افتتاح السوق أو
          خلال الأحداث الاقتصادية.
        </Paragraph>

        <Paragraph>
          ويمكن التعرف على اختلاف
          تكاليف التداول وخصائص الحسابات
          من خلال{" "}
          <InternalLink href={LINKS.compareAccounts}>
            مقارنة حسابات شركات التداول
          </InternalLink>
          {" "}ودليل{" "}
          <InternalLink href={LINKS.spread}>
            الفرق بين السبريد الثابت والمتغير
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="gaps-stop-loss-orders"
        eyebrow="تنفيذ الأوامر وإدارة المخاطر"
        title="كيف تؤثر الفجوات السعرية على وقف الخسارة والأوامر المعلقة؟"
      >
        <Paragraph>
          تمثل الفجوات السعرية خطراً
          مهماً على الصفقات المفتوحة،
          لأن السعر قد ينتقل إلى مستوى
          يتجاوز سعر وقف الخسارة المحدد،
          دون توفر سعر قابل للتنفيذ
          عند المستوى المطلوب.
        </Paragraph>

        <StopLossGapExample />

        <SubHeading>
          هل يضمن وقف الخسارة السعر المحدد؟
        </SubHeading>

        <Paragraph>
          يمثل أمر وقف الخسارة العادي
          مستوى لتفعيل إغلاق الصفقة
          وفق آلية التنفيذ المعتمدة.
          لكنه لا يمثل ضماناً مطلقاً
          لسعر التنفيذ النهائي.
        </Paragraph>

        <Paragraph>
          ففي المثال السابق، كانت
          المخاطرة النظرية للصفقة
          300 دولار، لكن الفجوة السعرية
          أدت في السيناريو الافتراضي
          إلى تنفيذ الإغلاق عند مستوى
          أسوأ، لترتفع الخسارة إلى
          700 دولار.
        </Paragraph>

        <SubHeading>
          وقف الخسارة المضمون Guaranteed Stop Loss
        </SubHeading>

        <Paragraph>
          قد توفر بعض شركات التداول
          أوامر وقف خسارة مضمونة على
          أدوات أو حسابات محددة،
          وفق شروط تعاقدية خاصة
          وتكاليف محتملة.
        </Paragraph>

        <Paragraph>
          ويختلف هذا النوع عن وقف
          الخسارة العادي. ولا يمكن
          افتراض أن جميع الوسطاء يوفرونه
          أو أن جميع أوامر الوقف
          تتمتع بضمان التنفيذ عند
          السعر المحدد.
        </Paragraph>

        <OrderImpactTable />

        <SubHeading>
          الفرق بين الفجوة والانزلاق السعري والسبريد
        </SubHeading>

        <Panel
          title="مقارنة مفاهيم التسعير وتنفيذ الأوامر"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={[
              "المصطلح",
              "التعريف",
            ]}
            rows={[
              [
                <Strong key="gap">
                  الفجوة السعرية
                </Strong>,

                "انتقال سعر السوق بين مستويين دون تسجيل مستويات وسيطة على البيانات المستخدمة.",
              ],
              [
                <Strong key="slippage">
                  الانزلاق السعري
                </Strong>,

                "الفرق بين السعر المتوقع للأمر وسعر تنفيذه الفعلي.",
              ],
              [
                <Strong key="spread">
                  السبريد
                </Strong>,

                "الفرق بين سعر العرض Bid وسعر الطلب Ask في لحظة محددة.",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          قد تسبب الفجوة حدوث انزلاق
          سعري عند تنفيذ أمر التداول،
          وقد يتسع السبريد في الظروف
          نفسها، إلا أن هذه المفاهيم
          لا تعبر عن الظاهرة ذاتها.
        </Paragraph>

        <Note
          title="المخاطر المحسوبة ليست الحد الأقصى المضمون للخسارة"
          tone="amber"
        >
          تعتمد حاسبات حجم الصفقة وإدارة
          المخاطر على أسعار تنفيذ
          افتراضية. وقد تتجاوز الخسارة
          الفعلية القيم المحسوبة عند
          ظهور فجوات سعرية أو انزلاق
          غير ملائم، خصوصاً مع استخدام
          الرافعة المالية.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="gap-calculation"
        eyebrow="الأمثلة والحسابات العملية"
        title="كيفية حساب حجم الفجوة السعرية وتأثيرها المالي"
      >
        <Paragraph>
          تختلف طريقة التعبير عن حجم
          الفجوة بحسب الأداة المالية.
          فقد يقاس الفرق بالنقاط Pips
          في الفوركس، أو بوحدات
          السعر في الذهب والأسهم،
          أو بنقاط المؤشر.
        </Paragraph>

        <SubHeading>
          حساب فجوة الافتتاح السعرية
        </SubHeading>

        <FormulaBox
          title="معادلة فجوة الافتتاح"
          formula="Gap = New Open − Previous Close"
          example="1.0850 − 1.0800 = +0.0050"
        />

        <Paragraph>
          تشير النتيجة الموجبة إلى
          افتتاح صاعد مقارنة بالإغلاق
          السابق، بينما تشير النتيجة
          السالبة إلى افتتاح هابط.
          ويستخدم الفرق المطلق عند
          قياس حجم الفجوة دون اتجاهها.
        </Paragraph>

        <FormulaBox
          title="تحويل حجم الفجوة إلى نقاط Pips"
          formula="Gap in Pips = |Price Gap| ÷ Pip Size"
          example="0.0050 ÷ 0.0001 = 50 Pips"
        />

        <SubHeading>
          حساب الفجوة بالنسبة المئوية
        </SubHeading>

        <FormulaBox
          title="معادلة نسبة فجوة الافتتاح"
          formula="Gap % = ((Open − Previous Close) ÷ Previous Close) × 100"
          example="((162 − 150) ÷ 150) × 100 = 8%"
        />

        <Paragraph>
          تساعد النسبة المئوية على
          مقارنة حجم الفجوات بين أصول
          مختلفة في أسعارها الاسمية،
          بينما توضح النقاط أو الوحدات
          السعرية الحجم المباشر للحركة
          على الأداة المالية.
        </Paragraph>

        <GapCalculationExamples />

        <SubHeading>
          الفرق بين حجم الفجوة والخسارة الناتجة عنها
        </SubHeading>

        <Paragraph>
          لا يمثل حجم الفجوة وحده
          الخسارة المالية للمتداول.
          فالنتيجة تعتمد على اتجاه
          الصفقة وحجمها وسعر الدخول
          وسعر التنفيذ الفعلي وعملة
          الحساب وتكاليف التداول.
        </Paragraph>

        <FormulaBox
          title="الأثر المالي لحركة سعرية مقاسة بالنقاط"
          formula="Price Movement × Pip Value"
          example="50 Pips × $10 = $500"
        />

        <CalculatorLinks />
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="gap-analysis"
        eyebrow="التحليل الفني وإدارة المخاطر"
        title="كيفية تحليل الفجوات السعرية ومخاطر تداولها"
      >
        <Paragraph>
          لا يعتمد تحليل الفجوات السعرية
          على وجود فراغ في الرسم
          البياني فقط، وإنما على موقع
          الفجوة ضمن الاتجاه والأسباب
          التي أدت إلى ظهورها والسلوك
          السعري اللاحق.
        </Paragraph>

        <SubHeading>
          تحليل الفجوات مع الدعم والمقاومة
        </SubHeading>

        <Paragraph>
          قد تتحول حدود بعض الفجوات
          السعرية إلى مناطق دعم أو
          مقاومة محتملة في التحليل
          الفني، خصوصاً عندما يعود
          السعر لاختبار تلك المستويات.
        </Paragraph>

        <Paragraph>
          ومع ذلك، لا تمثل حدود
          الفجوة مستويات دعم أو مقاومة
          مؤكدة، إذ يمكن أن يتجاوزها
          السعر أو يخترقها بالكامل.
        </Paragraph>

        <SubHeading>
          الفجوات السعرية وحجم التداول
        </SubHeading>

        <Paragraph>
          يمكن أن يساعد حجم التداول
          على تفسير بعض الفجوات في
          الأسواق التي توفر بيانات
          تداول مركزية، مثل أسواق
          الأسهم والعقود الآجلة.
        </Paragraph>

        <Paragraph>
          أما في سوق الفوركس الفوري،
          فإن الحجم الظاهر في كثير
          من منصات التجزئة يمثل
          Tick Volume، أي عدد تغيرات
          الأسعار خلال فترة معينة،
          وليس الحجم الإجمالي لجميع
          الصفقات في سوق العملات العالمي.
        </Paragraph>

        <SubHeading>
          العلاقة بين الفجوات السعرية ومؤشر ATR
        </SubHeading>

        <Paragraph>
          يتميز{" "}
          <InternalLink href={LINKS.atr}>
            مؤشر ATR متوسط المدى الحقيقي
          </InternalLink>
          {" "}بأنه يأخذ في الاعتبار
          المسافة بين أعلى وأدنى
          سعر للشمعة الحالية وإغلاق
          الشمعة السابقة.
        </Paragraph>

        <ATRGapComparison />

        <Paragraph>
          ولذلك قد تسهم الفجوات الكبيرة
          في رفع قراءة المؤشر، حتى
          عندما يكون نطاق التداول داخل
          الشمعة الجديدة محدوداً نسبياً.
          ولا يحدد ATR اتجاه الفجوة أو
          احتمالية إغلاقها.
        </Paragraph>

        <SubHeading>
          استراتيجية إغلاق الفجوة Gap Fill Trading
        </SubHeading>

        <Paragraph>
          تعتمد هذه الفكرة على دراسة
          احتمال عودة السعر إلى منطقة
          الفجوة بعد ظهورها. ويستخدمها
          بعض المتداولين عند تحليل
          حالات الابتعاد السعري المؤقت
          عن النطاق السابق.
        </Paragraph>

        <Paragraph>
          إلا أن الاعتماد على إغلاق
          الفجوة دون مراعاة الاتجاه
          والسياق قد يعرض الصفقة لخسائر
          كبيرة عندما تستمر الحركة
          بعيداً عن منطقة الفجوة.
        </Paragraph>

        <SubHeading>
          استراتيجية الاستمرار بعد الفجوة Gap and Go
        </SubHeading>

        <Paragraph>
          تشير Gap and Go إلى أسلوب
          يدرس استمرار الحركة السعرية
          في اتجاه فجوة الافتتاح،
          ويظهر بصورة خاصة في سياق
          تداول افتتاح جلسات الأسهم.
        </Paragraph>

        <Paragraph>
          ويعتمد هذا الأسلوب على تقييم
          قدرة السعر على الحفاظ على
          الحركة الجديدة، لكن الفجوة
          قد تفشل أو تتحول إلى حركة
          معاكسة بعد الافتتاح.
        </Paragraph>

        <SubHeading>
          الفرق بين الفجوة السعرية وفجوة القيمة العادلة FVG
        </SubHeading>

        <Paragraph>
          شاع استخدام مصطلح Fair Value
          Gap في منهجية Smart Money
          Concepts المعروفة اختصاراً
          باسم SMC.
        </Paragraph>

        <Paragraph>
          ويشير في النموذج الصاعد
          الشائع إلى منطقة عدم التداخل
          بين أعلى سعر للشمعة الأولى
          وأدنى سعر للشمعة الثالثة
          ضمن مجموعة من ثلاث شمعات.
        </Paragraph>

        <FairValueGapComparison />

        <Paragraph>
          وعلى خلاف الفجوة السعرية
          التقليدية، قد تكون الأسعار
          داخل منطقة FVG قد تداولت
          بالفعل أثناء الشمعة الوسطى.
          ولذلك لا يصح التعامل مع
          المصطلحين باعتبارهما وصفاً
          متطابقاً للظاهرة نفسها.
        </Paragraph>

        <SubHeading>
          أهم الأخطاء الشائعة عند تحليل الفجوات
        </SubHeading>

        <Panel
          title="أخطاء شائعة ومفاهيم تحتاج إلى الانتباه"
          icon={<AlertTriangle size={21} />}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-red-100 bg-white p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-black text-red-600">
                <AlertTriangle size={19} />

                أخطاء شائعة
              </div>

              <div className="space-y-2.5">
                {[
                  "افتراض أن جميع الفجوات ستغلق.",
                  "اعتبار كل فجوة إشارة مستقلة.",
                  "الخلط بين الفجوة والانزلاق السعري.",
                  "تجاهل اختلاف ساعات تداول الأصول.",
                  "افتراض ضمان سعر وقف الخسارة.",
                  "إهمال أثر الرافعة المالية.",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 text-xs leading-6 text-slate-700"
                  >
                    <AlertTriangle
                      size={14}
                      className="mt-1 shrink-0 text-red-500"
                    />

                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-emerald-100 bg-white p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-black text-emerald-700">
                <CheckCircle2 size={19} />

                اعتبارات التحليل
              </div>

              <div className="space-y-2.5">
                {[
                  "دراسة موقع الفجوة ضمن الاتجاه.",
                  "التمييز بين فجوة الافتتاح والفجوة الكاملة.",
                  "مراعاة الأخبار والسيولة.",
                  "فهم شروط تنفيذ الأوامر.",
                  "التمييز بين أنواع الفجوات.",
                  "دراسة المخاطرة الفعلية للمركز.",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 text-xs leading-6 text-slate-700"
                  >
                    <CheckCircle2
                      size={14}
                      className="mt-1 shrink-0 text-emerald-600"
                    />

                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Panel>

        <Paragraph>
          ويزداد الأثر المالي المحتمل
          للفجوات عند استخدام أحجام
          صفقات كبيرة مقارنة برصيد
          الحساب، وهو ما يوضحه دليل{" "}
          <InternalLink href={LINKS.leverage}>
            مخاطر التداول بالرافعة المالية المرتفعة
          </InternalLink>
          .
        </Paragraph>

        <RelatedLinks />

        <Link
          href={LINKS.technicalAnalysis}
          className="my-5 flex items-center gap-3 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 !no-underline transition hover:border-blue-300"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#102747] text-[#e1b95c]">
            <BarChart3 size={23} />
          </span>

          <div className="min-w-0 flex-1">
            <div className="text-sm font-black text-[#102747]">
              التحليل الفني للأسواق المالية
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-600">
              متابعة مؤشرات الاتجاه والزخم
              والتقلبات للعملات والذهب.
            </div>
          </div>

          <ArrowLeft
            size={18}
            className="shrink-0 text-[#176ac8]"
          />
        </Link>
      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة المتداولين"
        title="الأسئلة الشائعة حول الفجوات السعرية"
      >
        {FAQS.map((item) => (
          <FAQItem
            key={item.question}
            question={item.question}
          >
            {item.answer}
          </FAQItem>
        ))}

        <SourcesPanel />

        <Note
          title="تنبيه المخاطر"
          tone="amber"
        >
          جميع الرسومات والبيانات والأمثلة
          الحسابية الواردة في هذه المقالة
          افتراضية وتعليمية، ولا تمثل
          توصيات بشراء أو بيع أي أصل مالي
          أو نتائج اختبارات تداول فعلية.
          قد تؤدي الفجوات السعرية والانزلاق
          السعري إلى خسائر تتجاوز المخاطرة
          المحسوبة باستخدام وقف الخسارة
          العادي. ينطوي تداول الفوركس
          وعقود الفروقات باستخدام الرافعة
          المالية على مخاطر مرتفعة قد
          تؤدي إلى خسارة رأس المال.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}