import Link from "next/link";
import type { ReactNode } from "react";
import { createClient } from "@/lib/supabase/server";

import {
  Activity,
  BarChart3,
  BookOpen,
  ChartCandlestick,
  CheckCircle2,
  CircleAlert,
  ExternalLink,
  Globe2,
  Layers3,
  Scale,
  ShieldCheck,
  Target,
  TrendingDown,
  TrendingUp,
  XCircle,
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

const SLUG = "hanging-man-candlestick-pattern";
const CATEGORY = "تعلم التداول";
const CATEGORY_HREF = "/learn-trading";
const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "شرح شمعة الرجل المشنوق (Hanging Man)",
  seoTitle: "شرح شمعة الرجل المشنوق (Hanging Man)",
  shortTitle: "شمعة الرجل المشنوق",

  description:
    "تعرف على شمعة الرجل المشنوق Hanging Man وشروط تكوّنها ودلالتها بعد الصعود، والفرق بينها وبين المطرقة وكيفية تأكيد النموذج مع أمثلة ورسوم بيانية.",

  subcategory: CATEGORY,
  articleType: "مقالة تعليمية في التحليل الفني",
  author: "فريق تحرير بروكر العرب",
  published: "2027-01-01",
  modified: "2027-01-01",

  heroAlt:
    "شمعة الرجل المشنوق Hanging Man بعد اتجاه صاعد على الرسم البياني",

  heroCaption:
    "قد يشير ظهور شمعة الرجل المشنوق بعد ارتفاع الأسعار إلى بداية تعرض الاتجاه الصاعد لضغط بيعي.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  technical: "/articles/what-is-technical-analysis",
  fundamental: "/articles/what-is-fundamental-analysis",
  hammer: "/articles/hammer-candlestick-pattern",
  doji: "/articles/doji-candlestick-pattern",
  divergence: "/articles/divergence-in-trading",
  macd: "/articles/macd-indicator",
  atr: "/articles/atr-indicator",
  fibonacci: "/articles/fibonacci-trading-levels",
  headShoulders: "/articles/head-and-shoulders-pattern",
  risk: "/articles/forex-risk-money-management",
  riskCalculator: "/tools/risk-calculator",
  fibonacciCalculator: "/tools/fibonacci-calculator",
  technicalAnalysis: "/technical-analysis",
  slippage: "/articles/forex-slippage",
  spread: "/articles/fixed-vs-variable-spread",
  marketHours: "/articles/forex-market-hours",
  gold: "/articles/gold-trading-for-beginners",
  eurusd: "/articles/how-to-trade-eurusd",
  broker: "/brokers/icmarkets",
};

/* =========================================================
   REFERENCES
========================================================= */

const SOURCES = [
  {
    title: "StockCharts ChartSchool – مقدمة في الشموع اليابانية",
    url: "https://chartschool.stockcharts.com/table-of-contents/chart-analysis/candlestick-charts/introduction-to-candlesticks",
  },
  {
    title: "CME Group – قراءة الرسوم البيانية والشموع اليابانية",
    url: "https://www.cmegroup.com/education/courses/technical-analysis/chart-types-candlestick-line-bar?to=3",
  },
];

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  { id: "what-is-hanging-man", label: "ما هي شمعة الرجل المشنوق؟" },
  { id: "hanging-man-shape", label: "شكل الشمعة وشروطها" },
  { id: "hanging-man-color", label: "الرجل المشنوق الأحمر والأخضر" },
  { id: "hanging-man-psychology", label: "سيكولوجية النموذج" },
  { id: "hanging-man-location", label: "أهمية الاتجاه السابق" },
  { id: "hanging-man-confirmation", label: "كيفية تأكيد النموذج" },
  { id: "hanging-man-resistance", label: "الرجل المشنوق عند المقاومة" },
  { id: "hanging-man-trading", label: "أمثلة عملية في التداول" },
  { id: "hanging-man-failure", label: "متى يفشل النموذج؟" },
  { id: "hanging-man-indicators", label: "استخدام المؤشرات الفنية" },
  { id: "hanging-man-timeframes", label: "أفضل الأطر الزمنية" },
  { id: "hanging-man-success", label: "نسبة نجاح النموذج" },
  { id: "similar-patterns", label: "الفرق عن الشموع المشابهة" },
  { id: "risk-management", label: "إدارة المخاطر" },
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
    "شمعة الرجل المشنوق",
    "الشموع اليابانية",
    "التحليل الفني",
    "تعلم التداول",
    "نماذج الانعكاس الهابط",
  ],

  keywords: [
    "شمعة الرجل المشنوق",
    "نموذج الرجل المشنوق",
    "شرح شمعة الرجل المشنوق",
    "شمعة الرجل المشنوق في التداول",
    "شمعة الرجل المشنوق الحمراء",
    "شمعة الرجل المشنوق الخضراء",
    "تأكيد شمعة الرجل المشنوق",
    "الرجل المشنوق بعد الصعود",
    "الفرق بين المطرقة والرجل المشنوق",
    "نسبة نجاح شمعة الرجل المشنوق",
    "Hanging Man Candlestick",
    "Hanging Man Pattern",
    "Bearish Reversal Candlestick",
  ],

  about: [
    { "@type": "Thing", name: "Hanging Man Candlestick" },
    { "@type": "Thing", name: "Japanese Candlesticks" },
    { "@type": "Thing", name: "Bearish Reversal Patterns" },
    { "@type": "Thing", name: "Technical Analysis" },
  ],

  sources: SOURCES,
};

export const metadata = createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   FAQ
========================================================= */

const FAQS = [
  {
    question: "ما هي شمعة الرجل المشنوق؟",
    answer:
      "هي شمعة يابانية ذات جسم صغير قرب أعلى نطاقها وظل سفلي طويل، تظهر بعد اتجاه صاعد وقد تنبه إلى احتمال انعكاسه نحو الهبوط.",
  },
  {
    question: "هل شمعة الرجل المشنوق إشارة بيع؟",
    answer:
      "تعتبر إشارة تحذيرية من احتمال ضعف الاتجاه الصاعد، وليست إشارة بيع مؤكدة بمفردها. يعتمد تفسيرها على الموقع والتأكيد وحركة السوق اللاحقة.",
  },
  {
    question: "هل يمكن أن تكون شمعة الرجل المشنوق خضراء؟",
    answer:
      "نعم، يمكن أن يكون جسم الشمعة أخضر أو أحمر. العامل الأساسي في تصنيف النموذج هو شكله وظهوره بعد حركة صاعدة.",
  },
  {
    question: "ما الفرق بين المطرقة والرجل المشنوق؟",
    answer:
      "يتشابه النموذجان في الشكل، لكن المطرقة تظهر بعد الهبوط وقد تحمل دلالة صاعدة، بينما يظهر الرجل المشنوق بعد الصعود وقد يحمل دلالة هابطة.",
  },
  {
    question: "كيف يتم تأكيد شمعة الرجل المشنوق؟",
    answer:
      "من طرق التأكيد ظهور إغلاق هابط لاحق أو كسر أدنى مستوى للنموذج أو تغير بنية القمم والقيعان. ولا يضمن أي من هذه الشروط استمرار الهبوط.",
  },
  {
    question: "ماذا يعني ظهور الرجل المشنوق عند المقاومة؟",
    answer:
      "قد يشير ظهور ضغط بيعي بالقرب من مقاومة سابقة إلى صعوبة محتملة في استمرار الصعود، لكن اختراق المقاومة يظل ممكناً.",
  },
  {
    question: "ما الفرق بين الرجل المشنوق وشمعة الشهاب؟",
    answer:
      "يمتلك الرجل المشنوق ظلاً سفلياً طويلاً، بينما يمتلك الشهاب ظلاً علوياً طويلاً. ويظهر النموذجان عادة بعد اتجاه صاعد.",
  },
  {
    question: "هل توجد نسبة نجاح ثابتة للرجل المشنوق؟",
    answer:
      "لا توجد نسبة نجاح ثابتة لجميع الأسواق. تختلف النتائج وفق الإطار الزمني وقواعد التعرف على النموذج والتأكيد والخروج وتكاليف التداول.",
  },
  {
    question: "متى تفشل شمعة الرجل المشنوق؟",
    answer:
      "قد تفشل عندما يستعيد المشترون السيطرة ويستمر السعر في الارتفاع، خصوصاً إذا تجاوز أعلى مستوى للنموذج وفق قواعد إبطاله المحددة.",
  },
  {
    question: "هل تظهر شمعة الرجل المشنوق على الذهب؟",
    answer:
      "نعم، يمكن دراسة النموذج على الذهب والفوركس والأسهم والمؤشرات وغيرها من الأسواق التي تستخدم الشموع اليابانية.",
  },
];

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

    if (error || !data) return null;

    return data as FeaturedBroker;
  } catch {
    return null;
  }
}

function getSafeUrl(value: string | null): string | null {
  if (!value) return null;

  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

/* =========================================================
   SHARED UI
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

function Panel({
  title,
  icon,
  children,
  footnote,
}: {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  footnote?: ReactNode;
}) {
  return (
    <div className="my-6 overflow-hidden rounded-xl border border-slate-200 bg-[#f4f7fa] sm:my-8">
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <span className="shrink-0 text-[#e1b95c]">
          {icon}
        </span>

        <div className="text-[14px] font-black leading-7 text-white sm:text-[17px]">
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

function DataTable({
  headers,
  rows,
  minWidth = 420,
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
                  className={`border-b border-slate-200 px-3 py-3.5 font-black text-[#102747] sm:px-5 sm:py-4 ${
                    index === 0
                      ? "text-right"
                      : "text-center"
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
                className={
                  rowIndex % 2 === 0
                    ? "bg-white"
                    : "bg-slate-50"
                }
              >
                {row.map((cell, index) => (
                  <td
                    key={index}
                    className={`border-b border-slate-200 px-3 py-3.5 align-middle text-slate-700 sm:px-5 sm:py-4 ${
                      index === 0
                        ? "text-right font-bold"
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

function Positive({ children }: { children: ReactNode }) {
  return (
    <span className="font-bold text-emerald-700">
      {children}
    </span>
  );
}

function Negative({ children }: { children: ReactNode }) {
  return (
    <span className="font-bold text-red-600">
      {children}
    </span>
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

  const name = broker.name_en || broker.name || "IC Markets";
  const accountUrl = getSafeUrl(broker.real_account_url);

  return (
    <aside
      dir="rtl"
      aria-label="تعرف على شركة IC Markets"
      className="my-6 overflow-hidden rounded-xl border border-[#29415e] bg-gradient-to-l from-[#19466f] via-[#102747] to-[#0d2036] shadow-sm sm:my-8"
    >
      <div className="h-[2px] bg-gradient-to-r from-[#b78c37] via-[#f2d277] to-[#b78c37]" />

      <div className="grid grid-cols-[112px_minmax(0,1fr)] items-center gap-3 p-3.5 md:grid-cols-[155px_minmax(0,1fr)_235px] md:gap-4 md:px-5 md:py-4 lg:grid-cols-[170px_minmax(0,1fr)_270px]">

        <Link
          href={LINKS.broker}
          className="flex h-[72px] min-w-0 items-center justify-center overflow-hidden rounded-xl bg-white p-2 !no-underline md:h-[88px]"
        >
          {broker.logo ? (
            <img
              src={broker.logo}
              alt={`${name} logo`}
              loading="lazy"
              decoding="async"
              className="!m-0 !block !h-[60px] !w-[104px] !max-w-full !rounded-none object-contain scale-[1.25] md:!h-[76px] md:!w-[145px] lg:!w-[160px]"
            />
          ) : (
            <span className="text-sm font-black text-[#102747]">
              {name}
            </span>
          )}
        </Link>

        <div className="min-w-0">
          <div className="text-[13px] font-black leading-6 text-[#e1b95c] md:text-[15px]">
            تعرف على شركة التداول
          </div>

          <div className="mt-1.5 hidden text-[12px] leading-6 text-blue-100 md:block xl:text-[14px]">
            اكتشف حسابات التداول والمنصات المتاحة وشروط الخدمات بحسب الكيان القانوني.
          </div>
        </div>

        <div className="col-span-2 grid grid-cols-2 gap-2 md:col-span-1">
          <Link
            href={LINKS.broker}
            className={`flex min-h-[40px] items-center justify-center rounded-lg border border-white/25 bg-white/5 px-2 text-center !text-[12px] font-bold !text-white !no-underline transition hover:bg-white/15 sm:!text-[13px] ${
              !accountUrl ? "col-span-2" : ""
            }`}
          >
            اقرأ التقييم
          </Link>

          {accountUrl && (
            <a
              href={accountUrl}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="flex min-h-[40px] items-center justify-center rounded-lg bg-gradient-to-r from-[#e7b942] to-[#f5d878] px-2 text-center !text-[12px] font-black !text-[#102747] !no-underline transition hover:brightness-105 sm:!text-[13px]"
            >
              فتح حساب
            </a>
          )}
        </div>

      </div>

      <div className="border-t border-white/10 px-3.5 py-2 text-center text-[9px] leading-[18px] text-slate-300 sm:px-5 sm:text-[10px]">
        قد يحصل بروكر العرب على مقابل عبر روابط الإحالة.
        ينطوي التداول بالرافعة المالية على مخاطر خسارة رأس المال.
      </div>
    </aside>
  );
}

/* =========================================================
   CHART DATA
========================================================= */

type Candle = {
  open: number;
  high: number;
  low: number;
  close: number;
};

const UP: Candle[] = [
  { open: 92, high: 100, low: 90, close: 98 },
  { open: 98, high: 106, low: 96, close: 104 },
  { open: 104, high: 112, low: 102, close: 110 },
  { open: 110, high: 118, low: 108, close: 116 },
  { open: 116, high: 125, low: 114, close: 123 },
];

const HANGING_MAN: Candle = {
  open: 123,
  high: 124,
  low: 111,
  close: 121,
};

const BASE: Candle[] = [...UP, HANGING_MAN];

const CONFIRMED: Candle[] = [
  ...BASE,
  { open: 121, high: 122, low: 110, close: 112 },
  { open: 112, high: 114, low: 104, close: 106 },
  { open: 106, high: 108, low: 98, close: 100 },
];

const FAILED: Candle[] = [
  ...BASE,
  { open: 121, high: 130, low: 120, close: 128 },
  { open: 128, high: 136, low: 126, close: 134 },
  { open: 134, high: 141, low: 132, close: 139 },
];

const HAMMER_DATA: Candle[] = [
  { open: 130, high: 132, low: 121, close: 123 },
  { open: 123, high: 125, low: 114, close: 116 },
  { open: 116, high: 118, low: 108, close: 110 },
  { open: 110, high: 112, low: 102, close: 104 },
  { open: 104, high: 106, low: 96, close: 98 },
  { open: 99, high: 100, low: 87, close: 97 },
  { open: 97, high: 106, low: 96, close: 104 },
  { open: 104, high: 112, low: 102, close: 110 },
];

const SIDEWAYS: Candle[] = [
  { open: 110, high: 116, low: 106, close: 114 },
  { open: 114, high: 117, low: 106, close: 108 },
  { open: 108, high: 115, low: 104, close: 113 },
  { open: 113, high: 116, low: 105, close: 107 },
  { open: 107, high: 116, low: 105, close: 114 },
  { open: 114, high: 115, low: 102, close: 112 },
];

/* =========================================================
   CANDLESTICK CHART
========================================================= */

function MarketChart({
  candles,
  label,
  level,
  levelColor = "#dc2626",
}: {
  candles: Candle[];
  label: string;
  level?: number;
  levelColor?: string;
}) {
  const high = Math.max(
    ...candles.map((c) => c.high),
    ...(level === undefined ? [] : [level])
  );

  const low = Math.min(
    ...candles.map((c) => c.low),
    ...(level === undefined ? [] : [level])
  );

  const range = Math.max(high - low, 1);
  const top = high + range * 0.1;
  const bottom = low - range * 0.1;

  const y = (price: number) =>
    18 + ((top - price) / (top - bottom)) * 164;

  const step = 288 / candles.length;
  const x = (index: number) => 18 + step * (index + 0.5);
  const candleWidth = Math.min(15, step * 0.5);

  return (
    <svg
      direction="ltr"
      viewBox="0 0 324 200"
      className="block h-auto w-full"
      role="img"
      aria-label={label}
    >
      <rect
        x="2"
        y="2"
        width="320"
        height="196"
        rx="10"
        fill="#f4f7fa"
        stroke="#e2e8f0"
      />

      {[30, 65, 100, 135, 170].map((line) => (
        <line
          key={line}
          x1="12"
          x2="312"
          y1={line}
          y2={line}
          stroke="#dce5ed"
        />
      ))}

      <rect
        x={x(5) - step / 2}
        y="10"
        width={step}
        height="180"
        rx="4"
        fill="#e1b95c"
        fillOpacity=".15"
        stroke="#b48a35"
        strokeDasharray="4 4"
      />

      {level !== undefined && (
        <line
          x1="12"
          x2="312"
          y1={y(level)}
          y2={y(level)}
          stroke={levelColor}
          strokeWidth="1.5"
          strokeDasharray="6 4"
        />
      )}

      {candles.map((candle, index) => {
        const color =
          candle.close >= candle.open
            ? "#059669"
            : "#dc2626";

        const bodyY = y(
          Math.max(candle.open, candle.close)
        );

        const bodyHeight = Math.max(
          2,
          Math.abs(y(candle.open) - y(candle.close))
        );

        return (
          <g key={index}>
            <line
              x1={x(index)}
              x2={x(index)}
              y1={y(candle.high)}
              y2={y(candle.low)}
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
            />

            <rect
              x={x(index) - candleWidth / 2}
              y={bodyY}
              width={candleWidth}
              height={bodyHeight}
              fill={color}
              rx="1"
            />
          </g>
        );
      })}
    </svg>
  );
}

/* =========================================================
   CHART CARD
========================================================= */

function ChartCard({
  title,
  candles,
  description,
  level,
  levelColor,
  positive,
}: {
  title: string;
  candles: Candle[];
  description: string;
  level?: number;
  levelColor?: string;
  positive?: boolean;
}) {
  return (
    <div className="grid min-w-0 grid-rows-[auto_auto_1fr] gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
      <div className="flex items-center gap-2 text-[14px] font-black text-[#102747] sm:text-[15px]">

        {positive === undefined ? (
          <Activity size={19} className="shrink-0 text-blue-600" />
        ) : positive ? (
          <CheckCircle2 size={19} className="shrink-0 text-emerald-600" />
        ) : (
          <XCircle size={19} className="shrink-0 text-red-600" />
        )}

        {title}
      </div>

      <MarketChart
        candles={candles}
        label={title}
        level={level}
        levelColor={levelColor}
      />

      <div className="text-[12px] leading-7 text-slate-600 sm:text-[13px]">
        {description}
      </div>
    </div>
  );
}

/* =========================================================
   ARTICLE INTRODUCTION GRAPHIC
========================================================= */

function Overview() {
  return (
    <Panel
      title="شمعة الرجل المشنوق على الرسم البياني"
      icon={<ChartCandlestick size={22} />}
      footnote="رسم سعري افتراضي للتوضيح، ولا يمثل بيانات حقيقية أو نتيجة مضمونة."
    >
      <div className="grid items-center gap-3 lg:grid-cols-2">

        <div className="rounded-xl border border-slate-200 bg-white p-3.5 sm:p-5">
          <MarketChart
            candles={CONFIRMED}
            label="الرجل المشنوق بعد اتجاه صاعد ثم حركة هابطة"
            level={124}
          />

          <div className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-2 text-[11px] font-semibold text-slate-600">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-emerald-600" />
              شموع صاعدة
            </span>

            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#e1b95c]" />
              الرجل المشنوق
            </span>

            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-red-600" />
              حركة هابطة
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {[
            {
              label: "نوع النموذج",
              value: "انعكاسي محتمل",
              icon: <TrendingDown size={21} />,
              color: "text-red-600 bg-red-50",
            },
            {
              label: "الاتجاه السابق",
              value: "اتجاه صاعد",
              icon: <TrendingUp size={21} />,
              color: "text-emerald-700 bg-emerald-50",
            },
            {
              label: "عدد الشموع",
              value: "شمعة واحدة",
              icon: <ChartCandlestick size={21} />,
              color: "text-blue-700 bg-blue-50",
            },
            {
              label: "الظل السفلي",
              value: "ضعف الجسم أو أكثر",
              icon: <Scale size={21} />,
              color: "text-amber-700 bg-amber-50",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-slate-200 bg-white p-3.5 text-center sm:p-5"
            >
              <div className={`mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-lg ${item.color}`}>
                {item.icon}
              </div>

              <div className="text-[11px] text-slate-500 sm:text-[12px]">
                {item.label}
              </div>

              <div className="mt-1 text-[13px] font-black leading-6 text-[#102747] sm:text-[15px]">
                {item.value}
              </div>
            </div>
          ))}
        </div>

      </div>
    </Panel>
  );
}

/* =========================================================
   CANDLE ANATOMY
========================================================= */

function CandleAnatomy() {
  return (
    <Panel
      title="مكونات شمعة الرجل المشنوق"
      icon={<ChartCandlestick size={22} />}
    >
      <div className="grid items-center gap-4 md:grid-cols-2">

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <svg
            direction="ltr"
            viewBox="0 0 300 230"
            className="mx-auto block h-auto w-full max-w-[370px]"
            role="img"
            aria-label="جسم أحمر صغير وظل سفلي طويل في شمعة الرجل المشنوق"
          >
            <rect
              x="3"
              y="3"
              width="294"
              height="224"
              rx="10"
              fill="#f4f7fa"
            />

            <line
              x1="105"
              x2="105"
              y1="28"
              y2="205"
              stroke="#dc2626"
              strokeWidth="5"
            />

            <rect
              x="80"
              y="42"
              width="50"
              height="35"
              rx="2"
              fill="#dc2626"
            />

            {[
              { n: "1", y: 28, labelY: 23 },
              { n: "2", y: 42, labelY: 49 },
              { n: "3", y: 77, labelY: 77 },
              { n: "4", y: 205, labelY: 205 },
            ].map((item) => (
              <g key={item.n}>
                <line
                  x1="132"
                  x2="213"
                  y1={item.y}
                  y2={item.labelY}
                  stroke="#64748b"
                  strokeDasharray="4 3"
                />

                <circle
                  cx="225"
                  cy={item.labelY}
                  r="10"
                  fill="#102747"
                />

                <text
                  x="225"
                  y={item.labelY + 4}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="bold"
                  fill="white"
                >
                  {item.n}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="space-y-2.5">
          {[
            {
              n: 1,
              title: "أعلى سعر",
              english: "High",
              text: "أعلى مستوى وصل إليه السعر خلال الفترة.",
            },
            {
              n: 2,
              title: "سعر الافتتاح",
              english: "Open",
              text: "بداية الفترة الزمنية في مثال الشمعة الحمراء.",
            },
            {
              n: 3,
              title: "سعر الإغلاق",
              english: "Close",
              text: "السعر الذي انتهت عنده الفترة بعد التعافي.",
            },
            {
              n: 4,
              title: "أدنى سعر",
              english: "Low",
              text: "أخفض مستوى وصل إليه السعر أثناء الهبوط.",
            },
          ].map((item) => (
            <div
              key={item.n}
              className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-3.5"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#102747] text-xs font-black text-white">
                {item.n}
              </span>

              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[14px] font-black text-[#102747]">
                    {item.title}
                  </span>

                  <span dir="ltr" className="text-[11px] font-bold text-[#176ac8]">
                    {item.english}
                  </span>
                </div>

                <div className="mt-1 text-[12px] leading-6 text-slate-600 sm:text-[13px]">
                  {item.text}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </Panel>
  );
}

/* =========================================================
   CANDLE SHAPE COMPARISONS
========================================================= */

type Shape = "red" | "green" | "star" | "doji";

function CandleShape({ type }: { type: Shape }) {
  const color =
    type === "green"
      ? "#059669"
      : type === "doji"
        ? "#b48a35"
        : "#dc2626";

  return (
    <svg
      direction="ltr"
      viewBox="0 0 100 145"
      className="mx-auto block h-[105px] w-auto sm:h-[130px]"
      role="img"
      aria-label="رسم تعليمي لشكل شمعة يابانية"
    >
      <line
        x1="50"
        x2="50"
        y1="12"
        y2="135"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
      />

      {type === "doji" ? (
        <line
          x1="30"
          x2="70"
          y1="14"
          y2="14"
          stroke={color}
          strokeWidth="4"
        />
      ) : (
        <rect
          x="31"
          y={type === "star" ? 98 : 19}
          width="38"
          height="26"
          rx="2"
          fill={color}
        />
      )}
    </svg>
  );
}

function ColorComparison() {
  return (
    <Panel
      title="الرجل المشنوق الأحمر والأخضر"
      icon={<Scale size={22} />}
    >
      <div className="grid grid-cols-2 gap-3">
        {[
          {
            title: "الرجل المشنوق الأحمر",
            type: "red" as const,
            text: "الإغلاق أدنى من الافتتاح",
          },
          {
            title: "الرجل المشنوق الأخضر",
            type: "green" as const,
            text: "الإغلاق أعلى من الافتتاح",
          },
        ].map((item) => (
          <div
            key={item.type}
            className="grid grid-rows-[auto_1fr_auto] gap-2 rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
          >
            <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
              {item.title}
            </div>

            <CandleShape type={item.type} />

            <div className="flex items-center justify-center rounded-lg bg-slate-50 p-2.5 text-[12px] font-bold leading-6 text-slate-600">
              {item.text}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function SimilarPatterns() {
  const items: {
    title: string;
    english: string;
    type: Shape;
    context: string;
    meaning: string;
  }[] = [
    {
      title: "الرجل المشنوق",
      english: "Hanging Man",
      type: "red",
      context: "بعد صعود",
      meaning: "انعكاس هابط محتمل",
    },
    {
      title: "المطرقة",
      english: "Hammer",
      type: "green",
      context: "بعد هبوط",
      meaning: "انعكاس صاعد محتمل",
    },
    {
      title: "الشهاب",
      english: "Shooting Star",
      type: "star",
      context: "بعد صعود",
      meaning: "رفض أسعار مرتفعة",
    },
    {
      title: "دوجي اليعسوب",
      english: "Dragonfly Doji",
      type: "doji",
      context: "بحسب الاتجاه",
      meaning: "رفض أسعار منخفضة",
    },
  ];

  return (
    <Panel
      title="مقارنة الرجل المشنوق بالشموع المشابهة"
      icon={<Layers3 size={22} />}
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.english}
            className="grid row-span-3 [grid-template-rows:subgrid] overflow-hidden rounded-xl border border-slate-200 bg-white p-3 text-center"
          >
            <div>
              <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                {item.title}
              </div>

              <div className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                {item.english}
              </div>
            </div>

            <CandleShape type={item.type} />

            <div className="rounded-lg bg-slate-50 p-2.5">
              <div className="text-[12px] font-bold text-[#102747]">
                {item.context}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-600">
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
   TRADING EXAMPLE
========================================================= */

function TradingExample() {
  const levels = [
    {
      name: "وقف الخسارة",
      price: "1.1080",
      y: 25,
      color: "#dc2626",
    },
    {
      name: "الدخول الافتراضي",
      price: "1.1040",
      y: 78,
      color: "#176ac8",
    },
    {
      name: "الهدف الافتراضي",
      price: "1.0960",
      y: 184,
      color: "#059669",
    },
  ];

  return (
    <Panel
      title="مثال افتراضي على الرجل المشنوق في زوج EUR/USD"
      icon={<Target size={22} />}
      footnote="الأسعار افتراضية لأغراض تعليمية فقط، والحسابات لا تشمل تكاليف التداول."
    >
      <div className="grid items-center gap-3 lg:grid-cols-2">

        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <svg
            direction="ltr"
            viewBox="0 0 330 215"
            className="block h-auto w-full"
            role="img"
            aria-label="المسافات الافتراضية بين الدخول والهدف ووقف الخسارة"
          >
            <rect
              x="3"
              y="3"
              width="324"
              height="209"
              rx="10"
              fill="#f4f7fa"
            />

            <rect
              x="14"
              y="25"
              width="300"
              height="53"
              fill="#ef4444"
              fillOpacity=".10"
            />

            <rect
              x="14"
              y="78"
              width="300"
              height="106"
              fill="#10b981"
              fillOpacity=".12"
            />

            {levels.map((item) => (
              <g key={item.name}>
                <line
                  x1="14"
                  x2="314"
                  y1={item.y}
                  y2={item.y}
                  stroke={item.color}
                  strokeWidth="1.6"
                  strokeDasharray="5 4"
                />

                <rect
                  x="245"
                  y={item.y - 10}
                  width="69"
                  height="20"
                  rx="4"
                  fill={item.color}
                />

                <text
                  x="279.5"
                  y={item.y + 4}
                  fill="white"
                  fontSize="12"
                  textAnchor="middle"
                  fontWeight="bold"
                >
                  {item.price}
                </text>
              </g>
            ))}

            <line
              x1="120"
              x2="120"
              y1="25"
              y2="78"
              stroke="#dc2626"
              strokeWidth="2"
            />

            <circle cx="120" cy="25" r="4" fill="#dc2626" />

            <line
              x1="120"
              x2="120"
              y1="78"
              y2="184"
              stroke="#059669"
              strokeWidth="2"
            />

            <circle cx="120" cy="184" r="4" fill="#059669" />
            <circle cx="120" cy="78" r="5" fill="#176ac8" />
          </svg>
        </div>

        <div className="space-y-2.5">
          {levels.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3.5"
            >
              <div className="text-[13px] font-black text-[#102747]">
                {item.name}
              </div>

              <div
                dir="ltr"
                className="text-[17px] font-black"
                style={{ color: item.color }}
              >
                {item.price}
              </div>
            </div>
          ))}
        </div>

      </div>

      <div className="mt-3 grid grid-cols-3 gap-2.5">
        {[
          { title: "مسافة المخاطرة", value: "40", unit: "نقطة", color: "text-red-600" },
          { title: "مسافة الهدف", value: "80", unit: "نقطة", color: "text-emerald-700" },
          { title: "العائد إلى المخاطرة", value: "2:1", unit: "", color: "text-blue-700" },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-5"
          >
            <div dir="ltr" className={`text-xl font-black sm:text-2xl ${item.color}`}>
              {item.value}
            </div>

            <div className="mt-1 text-[11px] text-slate-500">
              {item.unit}
            </div>

            <div className="mt-1 text-[10px] leading-6 text-slate-600 sm:text-[13px]">
              {item.title}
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
      title: "شرح شمعة المطرقة",
      text: "تعرف على النموذج الذي يشبه الرجل المشنوق ويظهر بعد الهبوط.",
      href: LINKS.hammer,
    },
    {
      title: "شرح شمعة الدوجي",
      text: "تعرف على أنواع الدوجي وطرق تفسيرها.",
      href: LINKS.doji,
    },
    {
      title: "الدايفرجنس في التداول",
      text: "افهم العلاقة بين حركة السعر وتغير الزخم.",
      href: LINKS.divergence,
    },
    {
      title: "إدارة المخاطر ورأس المال",
      text: "تعرف على العلاقة بين حجم المركز والمخاطر.",
      href: LINKS.risk,
    },
  ];

  return (
    <Panel
      title="واصل تعلم نماذج التحليل الفني"
      icon={<BookOpen size={21} />}
    >
      <div className="grid gap-2.5 md:grid-cols-2">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block rounded-xl border border-slate-200 bg-white p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50/30 sm:p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[14px] font-black text-[#176ac8]">
                {item.title}
              </span>

              <span aria-hidden="true" className="text-[#176ac8]">
                ←
              </span>
            </div>

            <div className="mt-1.5 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {item.text}
            </div>
          </Link>
        ))}
      </div>
    </Panel>
  );
}

function SourcesPanel() {
  return (
    <Panel
      title="المصادر والمراجع"
      icon={<Globe2 size={20} />}
    >
      <div className="space-y-2">
        {SOURCES.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3 text-[12px] font-semibold leading-6 !text-[#176ac8] !no-underline hover:border-blue-300 sm:text-[13px]"
          >
            {source.title}

            <ExternalLink size={15} className="shrink-0" />
          </a>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   ARABIC ARTICLE PAGE
========================================================= */

export default async function HangingManArabicPage() {
  const broker = await getFeaturedBroker();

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
        <ArticleStructuredData config={ARTICLE_SEO} />
      }
      introduction={
        <>
          <Paragraph>
            تعد
            {" "}
            <Strong>
              شمعة الرجل المشنوق (Hanging Man)
            </Strong>
            {" "}
            أحد نماذج الشموع اليابانية التي تستخدم في التحليل الفني للتعرف على احتمالات ضعف الاتجاه الصاعد وانعكاسه نحو الهبوط.
          </Paragraph>

          <Paragraph>
            تتميز الشمعة بجسم صغير يقع قرب أعلى نطاقها وظل سفلي طويل، مما يعكس انخفاض السعر خلال فترة التداول قبل أن يتعافى ويغلق بالقرب من مستوى افتتاحه.
          </Paragraph>

          <Paragraph>
            وعلى الرغم من تشابهها الكبير مع
            {" "}
            <InternalLink href={LINKS.hammer}>
              شمعة المطرقة
            </InternalLink>
            ، فإن ظهور الرجل المشنوق بعد اتجاه صاعد يمنحها دلالة فنية مختلفة. وفي هذا المقال نتعرف على خصائص النموذج وكيفية تفسيره وتأكيده، مع أمثلة عملية ورسوم توضيحية.
          </Paragraph>

          <Overview />
        </>
      }
    >

      {/* SECTION 1 */}

      <ArticleSection
        id="what-is-hanging-man"
        eyebrow="نماذج الشموع اليابانية"
        title="ما هي شمعة الرجل المشنوق Hanging Man؟"
      >
        <Paragraph>
          شمعة الرجل المشنوق، وتسمى أحياناً شمعة الرجل المعلق، هي نموذج انعكاسي هابط محتمل يتكون من شمعة يابانية واحدة تظهر بعد ارتفاع الأسعار.
        </Paragraph>

        <Paragraph>
          يعكس شكلها تعرض السوق لضغط بيعي أدى إلى انخفاض السعر بصورة ملحوظة، قبل أن يستعيد جزءاً كبيراً من حركته ويغلق قرب أعلى نطاق الشمعة.
        </Paragraph>

        <Paragraph>
          ولا يعني ذلك أن البائعين سيطروا بالفعل على الاتجاه العام. فقد يستمر السوق في الارتفاع بعد ظهور النموذج، ولذلك تعتبر الشمعة تنبيهاً فنياً مبكراً وليست دليلاً مؤكداً على انتهاء الصعود.
        </Paragraph>

        <Note title="الدلالة الأساسية للنموذج" tone="blue">
          يشير الرجل المشنوق إلى احتمال ضعف الاتجاه الصاعد، لكن تحديد ما إذا كان هذا الضعف سيؤدي إلى انعكاس فعلي يحتاج إلى دراسة حركة السعر اللاحقة.
        </Note>
      </ArticleSection>

      {/* SECTION 2 */}

      <ArticleSection
        id="hanging-man-shape"
        eyebrow="قراءة شكل الشمعة"
        title="شكل شمعة الرجل المشنوق وشروط تكوّنها"
      >
        <Paragraph>
          يتميز النموذج بجسم صغير وظل سفلي طويل وظل علوي قصير أو معدوم تقريباً. ويكون الجسم قريباً من أعلى نطاق الشمعة، مع وجود حركة صاعدة تسبق ظهورها.
        </Paragraph>

        <CandleAnatomy />

        <Panel title="شروط النموذج التقليدية" icon={<Scale size={22} />}>
          <DataTable
            minWidth={340}
            headers={["الخاصية", "المواصفات"]}
            rows={[
              ["جسم الشمعة", "صغير قرب الأعلى"],
              ["الظل السفلي", "ضعف الجسم تقريباً أو أكثر"],
              ["الظل العلوي", "قصير أو شبه معدوم"],
              ["الاتجاه السابق", <Positive>اتجاه صاعد</Positive>],
              ["لون الجسم", "أحمر أو أخضر"],
              ["الدلالة المحتملة", <Negative>انعكاس هابط</Negative>],
            ]}
          />
        </Panel>

        <SubHeading>
          مثال حسابي للتعرف على الرجل المشنوق
        </SubHeading>

        <Paragraph>
          لنفترض أن شمعة ظهرت بعد صعود الأسعار وافتتحت عند 125، ثم وصلت إلى أعلى سعر عند 126 وأدنى سعر عند 117، قبل أن تغلق عند 123.
        </Paragraph>

        <Panel
          title="حساب جسم الشمعة والظلال"
          icon={<Scale size={21} />}
          footnote="مثال حسابي افتراضي."
        >
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {[
              { label: "الافتتاح", value: "125" },
              { label: "الإغلاق", value: "123" },
              { label: "أعلى سعر", value: "126" },
              { label: "أدنى سعر", value: "117" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-slate-200 bg-white p-4 text-center"
              >
                <div dir="ltr" className="text-xl font-black text-[#102747]">
                  {item.value}
                </div>

                <div className="mt-1 text-xs text-slate-500">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
            {[
              { label: "طول الجسم", formula: "125 - 123 = 2" },
              { label: "الظل السفلي", formula: "123 - 117 = 6" },
              { label: "الظل العلوي", formula: "126 - 125 = 1" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-slate-200 bg-white p-3.5 text-center"
              >
                <div className="text-xs font-bold text-slate-600">
                  {item.label}
                </div>

                <div dir="ltr" className="mt-2 text-[17px] font-black text-[#176ac8]">
                  {item.formula}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          يساوي الظل السفلي في هذا المثال ثلاثة أضعاف جسم الشمعة. وبما أن الحركة السابقة كانت صاعدة، فإنها تتوافق مع الخصائص التقليدية للرجل المشنوق. وقد تختلف النسب الدقيقة بين أدوات تحديد النماذج الآلية.
        </Paragraph>
      </ArticleSection>

      {/* SECTION 3 */}

      <ArticleSection
        id="hanging-man-color"
        eyebrow="ألوان الشموع اليابانية"
        title="الفرق بين الرجل المشنوق الأحمر والأخضر"
      >
        <Paragraph>
          ليس من الضروري أن يكون الرجل المشنوق أحمر اللون حتى يحمل دلالة هبوطية محتملة. فقد يكون جسم الشمعة أخضر إذا أغلق السعر فوق افتتاحه، أو أحمر إذا أغلق أدناه.
        </Paragraph>

        <ColorComparison />

        <Paragraph>
          في الحالتين، يمثل الظل السفلي حركة هابطة حدثت خلال الفترة قبل تعافي السعر. وقد يمنح بعض المحللين أهمية إضافية للإغلاق الأحمر، لكن موقع النموذج والاتجاه السابق والتأكيد اللاحق أكثر أهمية من اللون وحده.
        </Paragraph>
      </ArticleSection>

      {/* SECTION 4 */}

      <ArticleSection
        id="hanging-man-psychology"
        eyebrow="سيكولوجية حركة السعر"
        title="لماذا يعتبر الرجل المشنوق إشارة هبوطية رغم ارتفاع السعر؟"
      >
        <Paragraph>
          قد يبدو تفسير النموذج متناقضاً للمبتدئ، لأن السعر استطاع الارتداد بقوة من أدنى مستوى للشمعة. لكن الفكرة الأساسية تتعلق بموقع هذا السلوك داخل اتجاه صاعد.
        </Paragraph>

        <Paragraph>
          عندما يكون السوق في حالة ارتفاع مستمر، فإن ظهور هبوط واسع خلال فترة واحدة قد يشير إلى تغير نسبي في التوازن بين الطلب والعرض. وقد يكشف عن وجود ضغط بيعي لم يكن ظاهراً بالدرجة نفسها خلال الشموع السابقة.
        </Paragraph>

        <Panel
          title="تفسير المراحل المحتملة لتكوّن النموذج"
          icon={<Activity size={21} />}
        >
          <div className="grid gap-2.5 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "اتجاه صاعد",
                text: "تواصل الأسعار تسجيل مستويات مرتفعة.",
                icon: <TrendingUp size={20} />,
                color: "text-emerald-700 bg-emerald-50",
              },
              {
                title: "ضغط بيعي",
                text: "ينخفض السعر بصورة ملحوظة خلال الفترة.",
                icon: <TrendingDown size={20} />,
                color: "text-red-600 bg-red-50",
              },
              {
                title: "تعافي السعر",
                text: "يستعيد السعر جزءاً كبيراً من انخفاضه.",
                icon: <Activity size={20} />,
                color: "text-blue-700 bg-blue-50",
              },
              {
                title: "إغلاق النموذج",
                text: "يتشكل جسم صغير وظل سفلي طويل.",
                icon: <ChartCandlestick size={20} />,
                color: "text-amber-700 bg-amber-50",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <div className="flex items-center gap-2.5">
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${item.color}`}>
                    {item.icon}
                  </span>

                  <div className="text-[13px] font-black text-[#102747]">
                    {item.title}
                  </div>
                </div>

                <div className="mt-2 text-[12px] leading-7 text-slate-600">
                  {item.text}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          قد ينتج هذا السلوك عن جني الأرباح أو تغير السيولة أو ظهور اهتمام بيعي. لكن لا يمكن إثبات دوافع المشاركين في السوق من شكل شمعة واحدة، كما لا تكشف بيانات الافتتاح والإغلاق وحدها المسار الكامل لحركة السعر داخل الفترة.
        </Paragraph>
      </ArticleSection>

      {/* SECTION 5 */}

      <ArticleSection
        id="hanging-man-location"
        eyebrow="سياق الاتجاه"
        title="أهمية الاتجاه السابق لشمعة الرجل المشنوق"
      >
        <Paragraph>
          تعتمد هوية النموذج على الاتجاه الذي سبق ظهوره. فالشمعة ذات الظل السفلي الطويل قد تكون رجلاً مشنوقاً في سوق صاعدة، ومطرقة في سوق هابطة، أو مجرد شمعة ذات نطاق واسع داخل حركة عرضية.
        </Paragraph>

        <Panel
          title="الشكل نفسه في ثلاثة اتجاهات مختلفة"
          icon={<Layers3 size={22} />}
        >
          <div className="grid gap-3 lg:grid-cols-3">
            <ChartCard
              title="بعد اتجاه صاعد"
              candles={BASE}
              description="رجل مشنوق محتمل ينبه إلى ظهور ضغط بيعي."
            />

            <ChartCard
              title="بعد اتجاه هابط"
              candles={HAMMER_DATA}
              description="مطرقة محتملة تشير إلى رفض مستويات سعرية منخفضة."
            />

            <ChartCard
              title="داخل حركة عرضية"
              candles={SIDEWAYS}
              description="لا يوجد اتجاه واضح يمكن ربط النموذج بانعكاسه."
            />
          </div>
        </Panel>

        <Paragraph>
          لذلك ينبغي قراءة الشمعة ضمن سياق
          {" "}
          <InternalLink href={LINKS.technical}>
            التحليل الفني
          </InternalLink>
          {" "}
          وبنية القمم والقيعان، بدلاً من الاعتماد على شكلها منفصلاً عن حركة السوق.
        </Paragraph>
      </ArticleSection>

      {/* SECTION 6 */}

      <ArticleSection
        id="hanging-man-confirmation"
        eyebrow="تأكيد الإشارات"
        title="كيفية تأكيد شمعة الرجل المشنوق"
      >
        <Paragraph>
          يكتسب التأكيد أهمية خاصة في هذا النموذج لأن السعر يكون قد تعافى بالفعل من أدنى مستوى للشمعة، وبالتالي لا يزال من الممكن أن يواصل المشترون دفع السوق نحو مستويات أعلى.
        </Paragraph>

        <Panel title="طرق التأكيد الفني" icon={<CheckCircle2 size={22} />}>
          <DataTable
            minWidth={410}
            headers={["طريقة التأكيد", "الدلالة"]}
            rows={[
              ["إغلاق هابط لاحق", "ظهور ضعف إضافي في حركة السعر"],
              ["إغلاق أسفل جسم النموذج", "تراجع السعر عن منطقة الإغلاق السابقة"],
              ["كسر أدنى سعر للشمعة", "امتداد الهبوط أسفل نطاق النموذج"],
              ["تغير بنية الاتجاه", "كسر قاع سابق أو تشكيل قمة أدنى"],
            ]}
          />
        </Panel>

        <Panel
          title="تأكيد الرجل المشنوق مقابل استمرار الصعود"
          icon={<ShieldCheck size={22} />}
          footnote="رسوم افتراضية توضح احتمالين مختلفين لحركة السعر بعد النموذج."
        >
          <div className="grid gap-3 md:grid-cols-2">
            <ChartCard
              title="تأكيد الحركة الهابطة"
              candles={CONFIRMED}
              positive={true}
              level={HANGING_MAN.low}
              description="يتراجع السعر بعد الشمعة ويكسر أدنى مستوى لها، مما يدعم احتمال الانعكاس الهابط."
            />

            <ChartCard
              title="فشل الإشارة الهابطة"
              candles={FAILED}
              positive={false}
              level={HANGING_MAN.high}
              description="يتجاوز السعر أعلى مستوى للنموذج ويواصل الاتجاه الصاعد."
            />
          </div>
        </Panel>

        <Paragraph>
          تختلف قواعد التأكيد بين الاستراتيجيات؛ فقد يوفر الانتظار معلومات إضافية، لكنه قد يؤخر الدخول الافتراضي ويزيد المسافة اللازمة إلى مستوى إبطال الفكرة.
        </Paragraph>
      </ArticleSection>

      {/* FEATURED BROKER */}

      <FeaturedBrokerCard broker={broker} />

      {/* SECTION 7 */}

      <ArticleSection
        id="hanging-man-resistance"
        eyebrow="المستويات الفنية"
        title="شمعة الرجل المشنوق عند مستويات المقاومة"
      >
        <Paragraph>
          قد يكون ظهور الرجل المشنوق قرب مقاومة سابقة أكثر أهمية من ظهوره في موقع عشوائي؛ إذ يجتمع الضغط البيعي داخل الشمعة مع وجود منطقة واجه عندها السعر صعوبة في الارتفاع سابقاً.
        </Paragraph>

        <Panel
          title="مثال على الرجل المشنوق قرب المقاومة"
          icon={<Target size={21} />}
        >
          <div className="mx-auto max-w-[700px] rounded-xl border border-slate-200 bg-white p-3.5 sm:p-5">
            <MarketChart
              candles={CONFIRMED}
              level={124}
              label="الرجل المشنوق قرب مستوى مقاومة افتراضي"
            />

            <div className="mt-3 flex items-center justify-center gap-2 text-xs font-bold text-red-600">
              <span className="w-6 border-t-2 border-dashed border-red-500" />
              مستوى المقاومة الافتراضي
            </div>
          </div>
        </Panel>

        <Paragraph>
          ومع ذلك، يمكن اختراق المقاومة واستمرار الصعود حتى بعد تكوّن الشمعة. ولذلك تساعد القمم السابقة وخطوط الاتجاه و
          <InternalLink href={LINKS.fibonacci}>
            مستويات فيبوناتشي
          </InternalLink>
          {" "}
          في إضافة سياق تحليلي، دون ضمان احترام السوق لهذه المستويات.
        </Paragraph>

        <Paragraph>
          كما يمكن حساب مستويات التصحيح والامتداد باستخدام
          {" "}
          <InternalLink href={LINKS.fibonacciCalculator}>
            حاسبة فيبوناتشي
          </InternalLink>
          {" "}
          في بروكر العرب.
        </Paragraph>
      </ArticleSection>

      {/* SECTION 8 */}

      <ArticleSection
        id="hanging-man-trading"
        eyebrow="أمثلة تطبيقية"
        title="كيفية استخدام شمعة الرجل المشنوق في التداول"
      >
        <Paragraph>
          يمكن دراسة النموذج ضمن سيناريو يحدد الاتجاه السابق والموقع والتأكيد ومستوى إبطال الفكرة والهدف الافتراضي، بدلاً من اعتبار ظهور الشمعة وحده سبباً كافياً للدخول في صفقة.
        </Paragraph>

        <SubHeading>
          مثال على زوج اليورو مقابل الدولار
        </SubHeading>

        <Paragraph>
          نفترض أن زوج اليورو مقابل الدولار ارتفع إلى منطقة مقاومة، ثم ظهرت شمعة رجل مشنوق بلغ أعلى سعر لها 1.1075، وأدنى سعر 1.1050، وأغلقت عند 1.1070. وتلاها هبوط إلى مستوى 1.1040.
        </Paragraph>

        <Paragraph>
          لغرض توضيح العلاقة الحسابية بين العائد والمخاطرة، يستخدم المثال دخولاً افتراضياً عند 1.1040 ووقفاً عند 1.1080 وهدفاً عند 1.0960.
        </Paragraph>

        <TradingExample />

        <Paragraph>
          تبلغ المسافة السعرية إلى الوقف 40 نقطة قياسية، بينما تبلغ المسافة إلى الهدف 80 نقطة، بافتراض أن النقطة القياسية في الزوج تساوي 0.0001. وتساوي نسبة العائد إلى المخاطرة في المثال ضعفين قبل احتساب التكاليف.
        </Paragraph>

        <SubHeading>
          مثال على الرجل المشنوق في الذهب
        </SubHeading>

        <Paragraph>
          لنفترض أن الذهب ارتفع ثم ظهرت الشمعة قرب مستوى مقاومة افتراضي، وتبعتها حركة هابطة. يمكن توضيح المسافات السعرية باستخدام دخول عند 2,700 دولار، ووقف عند 2,706 دولارات وهدف عند 2,688 دولاراً للأونصة.
        </Paragraph>

        <Panel
          title="مثال حسابي على الذهب"
          icon={<BarChart3 size={21} />}
          footnote="لا تمثل هذه الأسعار قراءة حية للأسواق أو توصية بفتح صفقة."
        >
          <DataTable
            minWidth={330}
            headers={["العنصر", "القيمة الافتراضية"]}
            rows={[
              ["الدخول", <bdi dir="ltr">$2,700</bdi>],
              ["وقف الخسارة", <Negative>$2,706</Negative>],
              ["الهدف", <Positive>$2,688</Positive>],
              ["مسافة المخاطرة", "6 دولارات للأونصة"],
              ["مسافة الهدف", "12 دولاراً للأونصة"],
              ["العائد إلى المخاطرة", <bdi dir="ltr">2:1</bdi>],
            ]}
          />
        </Panel>

        <Paragraph>
          لا يمثل الفرق السعري قيمة الربح أو الخسارة الفعلية قبل معرفة حجم العقد ومواصفاته، كما لا يحدد نموذج الرجل المشنوق مقدار الهبوط الذي قد يحدث بعد ظهوره.
        </Paragraph>

        <Paragraph>
          لمعرفة خصائص الأدوات المستخدمة في الأمثلة، يمكن قراءة دليل
          {" "}
          <InternalLink href={LINKS.eurusd}>
            تداول اليورو مقابل الدولار
          </InternalLink>
          {" "}
          ودليل
          {" "}
          <InternalLink href={LINKS.gold}>
            تداول الذهب للمبتدئين
          </InternalLink>.
        </Paragraph>
      </ArticleSection>

      {/* SECTION 9 */}

      <ArticleSection
        id="hanging-man-failure"
        eyebrow="حدود النماذج الفنية"
        title="متى تفشل شمعة الرجل المشنوق؟"
      >
        <Paragraph>
          قد يفشل النموذج عندما يكون الهبوط داخل الشمعة مجرد تصحيح مؤقت، أو عندما يستعيد المشترون السيطرة ويستمر الاتجاه الصاعد.
        </Paragraph>

        <Panel
          title="استمرار الصعود بعد ظهور الرجل المشنوق"
          icon={<CircleAlert size={22} />}
        >
          <div className="mx-auto max-w-[650px] rounded-xl border border-slate-200 bg-white p-3.5 sm:p-5">
            <MarketChart
              candles={FAILED}
              level={HANGING_MAN.high}
              label="فشل النموذج واستمرار ارتفاع السعر"
            />

            <div className="mt-3 rounded-lg bg-red-50 p-3 text-center text-[13px] font-bold leading-6 text-red-700">
              تجاوز أعلى مستوى للنموذج واستمرار الصعود.
            </div>
          </div>
        </Panel>

        <Paragraph>
          من الظروف التي قد تقلل وضوح الإشارة استمرار الزخم الصاعد، أو غياب المقاومة، أو عدم ظهور تأكيد هابط، أو صدور أخبار تؤثر بصورة مفاجئة في توقعات السوق.
        </Paragraph>

        <Paragraph>
          وقد يساعد الجمع بين النموذج و
          <InternalLink href={LINKS.fundamental}>
            التحليل الأساسي
          </InternalLink>
          {" "}
          في فهم الظروف المحيطة بحركة السعر، دون أن يمنع احتمال فشل الإشارة الفنية.
        </Paragraph>
      </ArticleSection>

      {/* SECTION 10 */}

      <ArticleSection
        id="hanging-man-indicators"
        eyebrow="المؤشرات الفنية"
        title="استخدام الرجل المشنوق مع المؤشرات الفنية"
      >
        <Paragraph>
          تساعد المؤشرات على دراسة الاتجاه والزخم والتقلبات المحيطة بالنموذج. ويختلف دور كل مؤشر بحسب المعلومات التي يقيسها.
        </Paragraph>

        <Panel title="أدوات فنية مكملة للرجل المشنوق" icon={<Activity size={22} />}>
          <DataTable
            minWidth={450}
            headers={["الأداة", "وظيفتها", "علاقتها بالنموذج"]}
            rows={[
              ["RSI", "قياس الزخم", "دراسة ضعف الحركة الصاعدة"],
              [
                <InternalLink href={LINKS.macd}>MACD</InternalLink>,
                "الاتجاه والزخم",
                "متابعة تغير قوة الحركة",
              ],
              [
                <InternalLink href={LINKS.atr}>ATR</InternalLink>,
                "التقلبات",
                "تقييم نطاق الشمعة",
              ],
              [
                <InternalLink href={LINKS.divergence}>الدايفرجنس</InternalLink>,
                "مقارنة السعر والمؤشر",
                "دراسة ضعف الزخم الصاعد",
              ],
              ["المتوسطات المتحركة", "تحليل الاتجاه", "فهم موقع النموذج"],
            ]}
          />
        </Panel>

        <SubHeading>
          الرجل المشنوق والدايفرجنس السلبي
        </SubHeading>

        <Paragraph>
          يحدث الدايفرجنس السلبي العادي عندما يسجل السعر قمة أعلى، بينما يسجل مؤشر الزخم قمة أدنى. وقد يتزامن هذا الاختلاف مع ظهور الرجل المشنوق بعد ارتفاع ممتد.
        </Paragraph>

        <Paragraph>
          في هذه الحالة يمكن دراسة الإشارتين معاً لفهم التغير المحتمل في الزخم، دون افتراض أن توافقهما يضمن الهبوط. وقد تناولنا هذه الفكرة بالتفصيل في مقال
          {" "}
          <InternalLink href={LINKS.divergence}>
            الدايفرجنس في التداول
          </InternalLink>.
        </Paragraph>

        <SubHeading>
          استخدام مؤشر ATR
        </SubHeading>

        <Paragraph>
          يساعد ATR على مقارنة نطاق الشمعة بالتقلبات المعتادة للسوق. فقد ينتج الظل السفلي الطويل عن ارتفاع التقلبات، وليس بالضرورة عن بداية اتجاه هابط.
        </Paragraph>

        <Paragraph>
          ويمكن متابعة
          {" "}
          <InternalLink href={LINKS.technicalAnalysis}>
            التحليل الفني للأسواق والعملات
          </InternalLink>
          {" "}
          لاستعراض قراءات المؤشرات الفنية المتاحة.
        </Paragraph>
      </ArticleSection>

      {/* SECTION 11 */}

      <ArticleSection
        id="hanging-man-timeframes"
        eyebrow="الأطر الزمنية"
        title="ما أفضل إطار زمني لشمعة الرجل المشنوق؟"
      >
        <Paragraph>
          يمكن ظهور النموذج على الرسوم البيانية الدقيقة واليومية والأسبوعية، ولا يوجد إطار زمني يضمن نجاحه. ويتأثر الاختيار بطبيعة السوق وأسلوب التداول والسيولة والتكاليف.
        </Paragraph>

        <Panel title="الرجل المشنوق عبر الأطر الزمنية" icon={<BarChart3 size={22} />}>
          <DataTable
            minWidth={420}
            headers={["الإطار", "الاستخدام", "أهم الاعتبارات"]}
            rows={[
              ["1–5 دقائق", "تحليل قصير جداً", "التقلبات والتكاليف"],
              ["15–30 دقيقة", "تحليل يومي", "سيولة الجلسة"],
              ["ساعة إلى 4 ساعات", "تحليل متوسط", "الترند والمستويات"],
              ["يومي", "اتجاهات متوسطة", "الأخبار والفجوات"],
              ["أسبوعي", "اتجاهات واسعة", "نطاق سعري أكبر"],
            ]}
          />
        </Panel>

        <Paragraph>
          قد تكون الشموع الصغيرة أكثر تأثراً بالتقلبات اللحظية، بينما تكون الشموع الكبيرة أوسع نطاقاً عادة. كما يمكن أن تؤثر
          {" "}
          <InternalLink href={LINKS.marketHours}>
            جلسات تداول الفوركس
          </InternalLink>
          {" "}
          في مستوى النشاط والسيولة عند ظهور النموذج.
        </Paragraph>
      </ArticleSection>

      {/* SECTION 12 */}

      <ArticleSection
        id="hanging-man-success"
        eyebrow="تقييم فعالية النموذج"
        title="ما نسبة نجاح شمعة الرجل المشنوق؟"
      >
        <Paragraph>
          لا توجد نسبة نجاح ثابتة يمكن استخدامها لجميع الأسواق. فقد تتغير نتائج النموذج بحسب تعريف الاتجاه السابق ونسبة الظل إلى الجسم وطريقة التأكيد والخروج والتكاليف.
        </Paragraph>

        <Paragraph>
          وحتى إذا أظهرت دراسة تاريخية نسبة مرتفعة من الانعكاسات، فلا يعني ذلك بالضرورة أن التداول اعتماداً على النموذج سيحقق أرباحاً، لأن حجم الخسائر والمسافات السعرية وتكاليف التنفيذ تؤثر في النتيجة.
        </Paragraph>

        <Note title="كيف يتم تقييم النموذج بصورة موضوعية؟" tone="blue">
          يحتاج تقييم أي استراتيجية تعتمد على الرجل المشنوق إلى اختبار تاريخي بقواعد محددة، وعينة كافية من الصفقات، وتعريف واضح للنجاح والفشل، واحتساب تكاليف التداول.
        </Note>
      </ArticleSection>

      {/* SECTION 13 */}

      <ArticleSection
        id="similar-patterns"
        eyebrow="مقارنة الشموع اليابانية"
        title="الفرق بين الرجل المشنوق والمطرقة والشهاب"
      >
        <SimilarPatterns />

        <SubHeading>
          الفرق بين الرجل المشنوق والمطرقة
        </SubHeading>

        <Paragraph>
          يتشابه الشكل الفني للنموذجين، لكن الرجل المشنوق يظهر بعد الصعود، بينما تظهر
          {" "}
          <InternalLink href={LINKS.hammer}>
            شمعة المطرقة
          </InternalLink>
          {" "}
          بعد الهبوط. ولذلك يمثل الاتجاه السابق أهم معيار للتمييز بينهما.
        </Paragraph>

        <SubHeading>
          الفرق بين الرجل المشنوق والشهاب
        </SubHeading>

        <Paragraph>
          يظهر كلا النموذجين بعد اتجاه صاعد. يمتلك الرجل المشنوق ظلاً سفلياً طويلاً يعكس هبوطاً ثم تعافياً، بينما يمتلك الشهاب ظلاً علوياً طويلاً يعكس رفض مستويات سعرية مرتفعة.
        </Paragraph>

        <SubHeading>
          الفرق بين الرجل المشنوق ودوجي اليعسوب
        </SubHeading>

        <Paragraph>
          يمتلك الرجل المشنوق جسماً صغيراً ظاهراً، بينما يتميز دوجي اليعسوب بتقارب سعري الافتتاح والإغلاق بصورة تجعل الجسم شبه معدوم. ويمكن الاطلاع على
          {" "}
          <InternalLink href={LINKS.doji}>
            شرح شمعة الدوجي
          </InternalLink>
          {" "}
          لفهم خصائص هذا النموذج.
        </Paragraph>
      </ArticleSection>

      {/* SECTION 14 */}

      <ArticleSection
        id="risk-management"
        eyebrow="إدارة رأس المال"
        title="إدارة المخاطر عند استخدام الرجل المشنوق"
      >
        <Paragraph>
          لا يعتمد التعرض المالي على ظهور النموذج وحده، وإنما على حجم المركز ومسافة وقف الخسارة ومواصفات الأداة وتكاليف التنفيذ.
        </Paragraph>

        <Panel title="عناصر تقييم المخاطر" icon={<ShieldCheck size={22} />}>
          <div className="grid gap-2.5 md:grid-cols-2">
            {[
              {
                title: "مستوى إبطال الفكرة",
                text: "تحديد المستوى الذي يصبح عنده التفسير الهابط غير صالح وفق قواعد الاستراتيجية.",
              },
              {
                title: "حجم المركز",
                text: "احتساب الخسارة المحتملة بناءً على مسافة الوقف ومواصفات العقد.",
              },
              {
                title: "العائد إلى المخاطرة",
                text: "دراسة المسافة السعرية إلى الهدف مقارنة بمسافة المخاطرة.",
              },
              {
                title: "التكاليف والتنفيذ",
                text: "احتساب السبريد والعمولات واحتمال تغير سعر تنفيذ الأوامر.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <div className="flex items-center gap-2 text-[14px] font-black text-[#102747]">
                  <ShieldCheck size={19} className="shrink-0 text-[#176ac8]" />
                  {item.title}
                </div>

                <div className="mt-2 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                  {item.text}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          وقد يتعرض تنفيذ الأوامر إلى
          {" "}
          <InternalLink href={LINKS.slippage}>
            الانزلاق السعري
          </InternalLink>
          {" "}
          أو اتساع
          {" "}
          <InternalLink href={LINKS.spread}>
            السبريد
          </InternalLink>
          ، مما قد يؤدي إلى اختلاف الخسارة الفعلية عن الخسارة المخططة.
        </Paragraph>

        <Paragraph>
          وللتعرف على طرق حساب التعرض المالي، يمكن مراجعة مقال
          {" "}
          <InternalLink href={LINKS.risk}>
            إدارة المخاطر ورأس المال في الفوركس
          </InternalLink>
          {" "}
          والاستفادة من
          {" "}
          <InternalLink href={LINKS.riskCalculator}>
            حاسبة إدارة المخاطر
          </InternalLink>.
        </Paragraph>
      </ArticleSection>

      {/* SECTION 15 */}

      <ArticleSection
        id="common-mistakes"
        eyebrow="الأخطاء الشائعة"
        title="أخطاء شائعة عند قراءة شمعة الرجل المشنوق"
      >
        <div className="my-5 grid gap-2.5 md:grid-cols-2">
          {[
            {
              title: "اعتبار اللون الأحمر شرطاً",
              text: "يمكن أن يكون النموذج أحمر أو أخضر، ولا يحدد اللون وحده دلالته.",
            },
            {
              title: "تجاهل الاتجاه السابق",
              text: "ظهور الشكل بعد الهبوط قد يجعله مطرقة وليس رجلاً مشنوقاً.",
            },
            {
              title: "قراءة شمعة غير مكتملة",
              text: "قد يتغير شكل الشمعة قبل إغلاق الفترة الزمنية.",
            },
            {
              title: "افتراض انتهاء الاتجاه الصاعد",
              text: "قد يستمر السوق في الارتفاع رغم ظهور النموذج.",
            },
            {
              title: "تجاهل المقاومة والتأكيد",
              text: "تزداد أهمية دراسة النموذج عند ربطه بموقعه وحركة السعر اللاحقة.",
            },
            {
              title: "إهمال المخاطر",
              text: "تظل تكاليف التنفيذ وحجم المركز واحتمال فشل الفكرة عوامل مؤثرة.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <div className="flex items-center gap-2 text-[14px] font-black text-[#102747]">
                <XCircle size={19} className="shrink-0 text-red-500" />
                {item.title}
              </div>

              <div className="mt-2 text-[12px] leading-7 text-slate-600 sm:text-[14px]">
                {item.text}
              </div>
            </div>
          ))}
        </div>

        <Panel title="قائمة التحقق من النموذج" icon={<CheckCircle2 size={22} />}>
          <div className="grid gap-2 md:grid-cols-2">
            {[
              "وجود اتجاه صاعد سابق.",
              "جسم صغير قرب أعلى نطاق الشمعة.",
              "ظل سفلي طويل مقارنة بالجسم.",
              "ظل علوي قصير أو شبه معدوم.",
              "اكتمال الشمعة قبل تصنيفها.",
              "دراسة موقعها بالنسبة إلى المقاومة.",
              "مراقبة حركة السعر اللاحقة.",
              "تحديد مستوى إبطال الفكرة والمخاطر.",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white p-3.5"
              >
                <CheckCircle2 size={18} className="shrink-0 text-emerald-600" />

                <span className="text-[12px] font-semibold leading-6 text-slate-700 sm:text-[14px]">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </Panel>
      </ArticleSection>

      {/* SECTION 16 */}

      <ArticleSection
        id="summary"
        eyebrow="الخلاصة"
        title="ماذا نستفيد من شمعة الرجل المشنوق؟"
      >
        <Paragraph>
          يمثل الرجل المشنوق نموذجاً انعكاسياً هابطاً محتملاً يظهر بعد حركة صاعدة، ويتميز بجسم صغير قرب الأعلى وظل سفلي طويل يكشف عن انخفاض ملحوظ في السعر قبل تعافيه.
        </Paragraph>

        <Paragraph>
          تكمن أهميته في التنبيه إلى احتمال تعرض الاتجاه الصاعد لضغط بيعي، وليس في ضمان حدوث الهبوط. ولذلك يظل موقع النموذج والتأكيد السعري وبنية السوق والمخاطر المحتملة عناصر أساسية في تفسيره.
        </Paragraph>

        <Paragraph>
          ويساعد فهم الفروق بين الرجل المشنوق والمطرقة والدوجي والنماذج المركبة مثل
          {" "}
          <InternalLink href={LINKS.headShoulders}>
            نموذج الرأس والكتفين
          </InternalLink>
          {" "}
          على تحسين قراءة حركة السعر وفهم حدود كل نموذج.
        </Paragraph>

        <RelatedArticles />
        <SourcesPanel />
      </ArticleSection>

      {/* SECTION 17 */}

      <ArticleSection
        id="faq"
        eyebrow="الأسئلة الشائعة"
        title="أسئلة شائعة حول شمعة الرجل المشنوق"
      >
        {FAQS.map((item) => (
          <FAQItem
            key={item.question}
            question={item.question}
          >
            {item.answer}
          </FAQItem>
        ))}

        <Note title="إخلاء المسؤولية ومخاطر التداول" tone="amber">
          يقدم هذا المقال لأغراض تعليمية ومعلوماتية عامة، ولا يمثل توصية بشراء أو بيع أي أصل مالي. جميع الرسوم والأمثلة الحسابية افتراضية، ولا تضمن نماذج الشموع اليابانية أو المؤشرات الفنية تحقيق الأرباح. ينطوي تداول الفوركس وعقود الفروقات باستخدام الرافعة المالية على مخاطر مرتفعة قد تؤدي إلى خسارة جزء من رأس المال أو كامله، وقد تتجاوز الخسائر الإيداع الأولي بحسب الحماية التنظيمية وشروط الحساب.
        </Note>
      </ArticleSection>

    </ArticleLayout>
  );
}