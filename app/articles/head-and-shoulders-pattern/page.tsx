import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowLeft,
  Activity,
  TrendingUp,
  TrendingDown,
  ChartCandlestick,
  Calculator,
  ShieldCheck,
  Target,
  Gauge,
  Scale,
  Layers3,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  BookOpen,
  Star,
  Globe2,
  Building2,
  Coins,
  BarChart3,
  Clock3,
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

const SLUG = "head-and-shoulders-pattern";
const CATEGORY = "تعلم التداول";
const CATEGORY_HREF = "/learn-trading";
const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title:
    "نموذج الرأس والكتفين في التحليل الفني وكيفية استخدامه في التداول",

  seoTitle:
    "نموذج الرأس والكتفين في التحليل الفني",

  shortTitle:
    "نموذج الرأس والكتفين",

  description:
    "تعرف على نموذج الرأس والكتفين ونموذج الرأس والكتفين المقلوب في التحليل الفني، وشروط اكتمالهما وكيفية تحديد خط العنق والهدف السعري ووقف الخسارة.",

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
    "شرح نموذج الرأس والكتفين في التحليل الفني باستخدام الشموع اليابانية وخط العنق على الرسم البياني",

  heroCaption:
    "يُستخدم نموذج الرأس والكتفين لدراسة احتمال انعكاس الاتجاه السعري، ويُعد كسر خط العنق من أهم مراحل اكتماله.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  learnTrading:
    "/learn-trading",

  macd:
    "/articles/macd-indicator",

  atr:
    "/articles/atr-indicator",

  fibonacci:
    "/articles/fibonacci-trading-levels",

  gaps:
    "/articles/price-gaps-trading",

  slippage:
    "/articles/forex-slippage",

  leverage:
    "/articles/high-leverage-trading-risks",

  riskCalculator:
    "/tools/risk-calculator",

  lotCalculator:
    "/tools/lot-size-calculator",

  pipCalculator:
    "/tools/pip-calculator",

  profitCalculator:
    "/tools/profit-calculator",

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
      "هيئة السوق المالية السعودية – المادة التعليمية للتحليل الفني والنماذج السعرية",

    url:
      "https://cma.gov.sa/AboutCMA/CME/Documents/CME3_2018_ar.pdf",
  },
  {
    title:
      "Federal Reserve Bank of New York – دراسة نموذج الرأس والكتفين في أسواق العملات",

    url:
      "https://www.newyorkfed.org/research/staff_reports/sr4.html",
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
    "نموذج الرأس والكتفين",
    "نموذج الرأس والكتفين المقلوب",
    "النماذج السعرية",
    "التحليل الفني",
    "النماذج الانعكاسية",
    "خط العنق",
    "تعلم التداول",
    "إدارة المخاطر",
    "Head and Shoulders Pattern",
    "Inverse Head and Shoulders",
    "Chart Patterns",
    "Neckline",
  ],

  keywords: [
    "نموذج الرأس والكتفين",
    "شرح نموذج الرأس والكتفين",
    "نموذج الرأس والكتفين المقلوب",
    "نموذج الرأس والكتفين في التحليل الفني",
    "نموذج الرأس والكتفين في الفوركس",
    "نموذج الرأس والكتفين في الذهب",
    "هدف نموذج الرأس والكتفين",
    "شروط نموذج الرأس والكتفين",
    "خط العنق في التحليل الفني",
    "فشل نموذج الرأس والكتفين",
    "نسبة نجاح نموذج الرأس والكتفين",
    "وقف الخسارة في نموذج الرأس والكتفين",
    "Head and Shoulders Pattern",
    "Inverse Head and Shoulders",
    "Head and Shoulders Neckline",
    "Head and Shoulders Price Target",
    "Failed Head and Shoulders",
    "Head and Shoulders Forex",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Head and Shoulders Pattern",
    },
    {
      "@type": "Thing",
      name: "Inverse Head and Shoulders",
    },
    {
      "@type": "Thing",
      name: "Technical Analysis",
    },
    {
      "@type": "Thing",
      name: "Chart Patterns",
    },
    {
      "@type": "Thing",
      name: "Trend Reversal",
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
    id: "what-is-head-and-shoulders",
    label: "ما هو نموذج الرأس والكتفين؟",
  },
  {
    id: "pattern-formation",
    label: "مراحل تكوين النموذج",
  },
  {
    id: "inverse-head-and-shoulders",
    label: "نموذج الرأس والكتفين المقلوب",
  },
  {
    id: "pattern-confirmation",
    label: "شروط صحة واكتمال النموذج",
  },
  {
    id: "neckline-types",
    label: "أنواع خط العنق وكيفية رسمه",
  },
  {
    id: "price-target",
    label: "كيفية حساب الهدف السعري",
  },
  {
    id: "trading-methods",
    label: "طرق تداول نموذج الرأس والكتفين",
  },
  {
    id: "trading-brokers",
    label: "شركات التداول والتحليل الفني",
  },
  {
    id: "stop-loss-risk-reward",
    label: "وقف الخسارة والعائد إلى المخاطرة",
  },
  {
    id: "market-examples",
    label: "أمثلة في الفوركس والذهب والأسهم",
  },
  {
    id: "pattern-failure",
    label: "فشل النموذج والاختراق الكاذب",
  },
  {
    id: "technical-indicators",
    label: "استخدام المؤشرات الفنية مع النموذج",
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
      "ما هو نموذج الرأس والكتفين في التحليل الفني؟",

    answer:
      "هو أحد النماذج السعرية الانعكاسية، يتكون في صورته التقليدية من ثلاث قمم تكون القمة الوسطى، أو الرأس، أعلى من القمتين الأخريين. ويكتمل النموذج تقليدياً عند كسر خط العنق بعد اتجاه صاعد سابق.",
  },
  {
    question:
      "ما الفرق بين نموذج الرأس والكتفين العادي والمقلوب؟",

    answer:
      "يظهر النموذج العادي عادة بعد اتجاه صاعد ويتكون من ثلاث قمم، بينما يظهر النموذج المقلوب بعد اتجاه هابط ويتكون من ثلاثة قيعان. ويشير النموذج العادي إلى احتمال انعكاس هابط، والمقلوب إلى احتمال انعكاس صاعد.",
  },
  {
    question:
      "متى يكتمل نموذج الرأس والكتفين؟",

    answer:
      "يكتمل النموذج وفق التعريف التقليدي عند كسر خط العنق هبوطاً في النموذج العادي، أو اختراقه صعوداً في النموذج المقلوب. وتستخدم بعض الأساليب إغلاق شمعة خارج الخط معياراً إضافياً لتأكيد الكسر.",
  },
  {
    question:
      "كيف يتم حساب هدف نموذج الرأس والكتفين؟",

    answer:
      "يتم قياس المسافة الرأسية بين الرأس وخط العنق عند موضع الرأس زمنياً، ثم إسقاط المسافة من مستوى كسر أو اختراق خط العنق. ويعتبر الناتج هدفاً فنياً تقديرياً وليس سعراً مضمون الوصول إليه.",
  },
  {
    question:
      "هل يجب أن يكون الكتفان متساويين؟",

    answer:
      "لا يشترط التطابق التام بين الكتفين في الارتفاع أو المدة الزمنية. ويكفي وجود تكوين سعري واضح ينسجم مع بنية النموذج، مع بقاء الرأس أعلى من الكتفين في النموذج العادي وأدنى منهما في النموذج المقلوب.",
  },
  {
    question:
      "هل يمكن أن يكون خط العنق مائلاً؟",

    answer:
      "نعم. قد يكون خط العنق أفقياً أو مائلاً إلى الأعلى أو الأسفل، بحسب مستويات القمم أو القيعان التي يتم توصيلها عند رسمه.",
  },
  {
    question:
      "ما نسبة نجاح نموذج الرأس والكتفين؟",

    answer:
      "لا توجد نسبة نجاح موحدة يمكن تطبيقها على جميع الأدوات المالية والأطر الزمنية. وتختلف النتائج وفق طريقة تحديد النموذج وشروط الدخول والخروج وتكاليف التداول والفترة التاريخية المستخدمة في الاختبار.",
  },
  {
    question:
      "متى يفشل نموذج الرأس والكتفين؟",

    answer:
      "قد يفشل النموذج عندما لا يكتمل كسر خط العنق، أو عندما يعود السعر إلى النطاق السابق بعد الكسر. كما قد يؤدي تجاوز مستويات الكتف أو الرأس، بحسب قواعد التحليل المستخدمة، إلى إبطال الفرضية الفنية.",
  },
  {
    question:
      "ما أفضل إطار زمني لنموذج الرأس والكتفين؟",

    answer:
      "يمكن دراسة النموذج على الأطر الزمنية المختلفة، مثل الساعة والأربع ساعات واليومي. ولا يوجد إطار زمني يضمن نجاحه، إذ تختلف جودة الإشارات وتكاليف التنفيذ والتقلبات باختلاف السوق وطريقة التحليل.",
  },
  {
    question:
      "هل يجب انتظار إعادة اختبار خط العنق؟",

    answer:
      "لا تحدث إعادة الاختبار في جميع الحالات. تستخدم بعض الاستراتيجيات الكسر المؤكد، بينما تنتظر أخرى عودة السعر إلى خط العنق. ولكل طريقة مزايا ومخاطر مختلفة.",
  },
  {
    question:
      "هل يمكن استخدام نموذج الرأس والكتفين في تداول الذهب؟",

    answer:
      "نعم. يمكن تحليل النموذج على الرسوم البيانية للذهب والفوركس والأسهم والمؤشرات، مع مراعاة خصائص كل أداة مالية والسيولة والتقلبات ومواصفات العقود.",
  },
  {
    question:
      "ما الفرق بين نموذج الرأس والكتفين والقمة الثلاثية؟",

    answer:
      "يتميز نموذج الرأس والكتفين بقمة وسطى أعلى من القمتين الجانبيتين، بينما تتكون القمة الثلاثية عادة من ثلاث قمم متقاربة في المستوى السعري. ويحتاج كلا النموذجين إلى دراسة مستويات الدعم وتأكيد الاكتمال.",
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
  "exness",
  "xs",
  "ultima-markets",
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
        "[Head and Shoulders AR]",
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
      "[Head and Shoulders AR]",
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

  if (normalized === "exness") {
    return "scale-100";
  }

  if (normalized === "xs") {
    return "scale-110";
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

function StatCard({
  label,
  value,
  description,
  color = "navy",
}: {
  label: string;
  value: string;
  description?: string;
  color?: "navy" | "blue" | "green" | "gold" | "red";
}) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-5">
      <div className="text-[10px] font-bold leading-5 text-slate-500 sm:text-xs">
        {label}
      </div>

      <div className="mt-2 break-words text-base font-black sm:text-2xl">
        <NumberValue color={color}>
          {value}
        </NumberValue>
      </div>

      {description && (
        <div className="mt-1 text-[10px] leading-5 text-slate-500 sm:text-xs">
          {description}
        </div>
      )}
    </div>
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

/* =========================================================
   ILLUSTRATIVE CANDLESTICK DATA

   All market prices and charts are synthetic.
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

type ChartLevel = {
  value: number;
  label?: string;
  color: string;
};

type ChartMarker = {
  index: number;
  value: number;
  label: string;
  position?: "above" | "below";
  color?: string;
};

type Neckline = {
  startIndex: number;
  startValue: number;
  endIndex: number;
  endValue: number;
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

const STANDARD_CANDLES = makeCandles([
  [81, 86, 80, 85],
  [85, 91, 84, 90],
  [90, 97, 89, 95],
  [95, 103, 94, 101],
  [101, 109, 100, 107],
  [107, 112, 105, 110],
  [110, 111, 104, 105],
  [105, 107, 101, 102],
  [102, 104, 100, 103],
  [103, 111, 102, 109],
  [109, 117, 108, 115],
  [115, 120, 114, 118],
  [118, 119, 110, 112],
  [112, 113, 104, 106],
  [106, 107, 100, 102],
  [102, 108, 101, 107],
  [107, 111, 106, 110],
  [110, 112, 108, 111],
  [111, 112, 104, 106],
  [106, 107, 100, 101],
  [101, 102, 98, 99],
  [99, 100, 91, 93],
  [93, 95, 85, 87],
  [87, 89, 80, 81],
]);

function mirrorCandles(
  candles: Candle[],
  center = 100
): Candle[] {
  return candles.map((item) => ({
    open: center * 2 - item.open,
    high: center * 2 - item.low,
    low: center * 2 - item.high,
    close: center * 2 - item.close,
  }));
}

function transformCandles(
  candles: Candle[],
  convert: (value: number) => number
): Candle[] {
  return candles.map((item) => ({
    open: convert(item.open),
    high: convert(item.high),
    low: convert(item.low),
    close: convert(item.close),
  }));
}

const INVERSE_CANDLES =
  mirrorCandles(STANDARD_CANDLES);

const FAILED_CANDLES = [
  ...STANDARD_CANDLES.slice(0, 21),

  ...makeCandles([
    [99, 104, 98, 103],
    [103, 110, 102, 109],
    [109, 116, 108, 115],
    [115, 121, 114, 120],
    [120, 125, 118, 124],
  ]),
];

const RETEST_CANDLES = [
  ...STANDARD_CANDLES.slice(0, 21),

  ...makeCandles([
    [99, 99.5, 94, 95],
    [95, 100, 94.5, 99],
    [99, 100, 93, 94],
    [94, 95, 86, 87],
    [87, 88, 80, 81],
  ]),
];

const STANDARD_MARKERS: ChartMarker[] = [
  {
    index: 5,
    value: 112,
    label: "LS",
  },
  {
    index: 11,
    value: 120,
    label: "H",
  },
  {
    index: 17,
    value: 112,
    label: "RS",
  },
];

const INVERSE_MARKERS: ChartMarker[] = [
  {
    index: 5,
    value: 88,
    label: "LS",
    position: "below",
  },
  {
    index: 11,
    value: 80,
    label: "H",
    position: "below",
  },
  {
    index: 17,
    value: 88,
    label: "RS",
    position: "below",
  },
];

const HORIZONTAL_NECKLINE: Neckline = {
  startIndex: 8,
  startValue: 100,
  endIndex: 14,
  endValue: 100,
};

/* =========================================================
   REUSABLE CANDLESTICK CHART
========================================================= */

function PatternChart({
  candles,
  neckline,
  markers = [],
  levels = [],
  decimals = 0,
  height = 260,
  ariaLabel,
}: {
  candles: Candle[];
  neckline?: Neckline;
  markers?: ChartMarker[];
  levels?: ChartLevel[];
  decimals?: number;
  height?: number;
  ariaLabel: string;
}) {
  const width = 560;

  const padding = {
    top: 30,
    right: 68,
    bottom: 35,
    left: 18,
  };

  const plotWidth =
    width - padding.left - padding.right;

  const plotHeight =
    height - padding.top - padding.bottom;

  const values = [
    ...candles.flatMap((item) => [
      item.high,
      item.low,
    ]),

    ...levels.map((item) => item.value),

    ...markers.map((item) => item.value),

    ...(neckline
      ? [
          neckline.startValue,
          neckline.endValue,
        ]
      : []),
  ];

  const rawMin = Math.min(...values);
  const rawMax = Math.max(...values);

  const range =
    rawMax - rawMin || 1;

  const min =
    rawMin - range * 0.1;

  const max =
    rawMax + range * 0.1;

  const step =
    plotWidth / Math.max(candles.length, 1);

  const candleWidth =
    Math.min(15, step * 0.62);

  function x(index: number) {
    return (
      padding.left +
      step * index +
      step / 2
    );
  }

  function y(value: number) {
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

  const necklineSlope = neckline
    ? (neckline.endValue -
        neckline.startValue) /
      Math.max(
        1,
        neckline.endIndex -
          neckline.startIndex
      )
    : 0;

  const necklineEndValue = neckline
    ? neckline.endValue +
      necklineSlope *
        (candles.length -
          1 -
          neckline.endIndex)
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
            />

            <text
              x={width - padding.right + 8}
              y={y(value) + 4}
              fontSize={11}
              fill="#64748b"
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
          />
        ))}

        {levels.map((level, index) => (
          <g key={`level-${index}`}>
            <line
              x1={padding.left}
              x2={width - padding.right}
              y1={y(level.value)}
              y2={y(level.value)}
              stroke={level.color}
              strokeWidth={1.3}
              strokeDasharray="5 4"
            />

            {level.label && (
              <text
                x={padding.left + 4}
                y={y(level.value) - 5}
                fontSize={10}
                fontWeight={700}
                fill={level.color}
              >
                {level.label}
              </text>
            )}
          </g>
        ))}

        {neckline && (
          <g>
            <line
              x1={x(neckline.startIndex)}
              x2={x(candles.length - 1)}
              y1={y(neckline.startValue)}
              y2={y(necklineEndValue)}
              stroke="#c29a40"
              strokeWidth={2}
              strokeDasharray="6 4"
            />

            <circle
              cx={x(neckline.startIndex)}
              cy={y(neckline.startValue)}
              r={3}
              fill="#c29a40"
            />

            <circle
              cx={x(neckline.endIndex)}
              cy={y(neckline.endValue)}
              r={3}
              fill="#c29a40"
            />

            <text
              x={x(neckline.startIndex) + 5}
              y={y(neckline.startValue) + 15}
              fontSize={11}
              fontWeight={700}
              fill="#98731c"
            >
              Neckline
            </text>
          </g>
        )}

        {candles.map((item, index) => {
          const bullish =
            item.close >= item.open;

          const color = bullish
            ? "#16a34a"
            : "#dc2626";

          const bodyHeight = Math.max(
            2,
            Math.abs(
              y(item.close) -
                y(item.open)
            )
          );

          return (
            <g key={`candle-${index}`}>
              <line
                x1={x(index)}
                x2={x(index)}
                y1={y(item.high)}
                y2={y(item.low)}
                stroke={color}
                strokeWidth={1.4}
              />

              <rect
                x={x(index) - candleWidth / 2}
                y={Math.min(
                  y(item.open),
                  y(item.close)
                )}
                width={candleWidth}
                height={bodyHeight}
                rx={1}
                fill={color}
              />
            </g>
          );
        })}

        {markers.map((marker, index) => {
          const below =
            marker.position === "below";

          const labelY =
            y(marker.value) +
            (below ? 19 : -12);

          return (
            <g key={`marker-${index}`}>
              <circle
                cx={x(marker.index)}
                cy={y(marker.value)}
                r={3.4}
                fill={
                  marker.color ||
                  "#c29a40"
                }
                stroke="#ffffff"
                strokeWidth={1}
              />

              <text
                x={x(marker.index)}
                y={labelY}
                textAnchor="middle"
                fontSize={12}
                fontWeight={800}
                fill={
                  marker.color ||
                  "#102747"
                }
              >
                {marker.label}
              </text>
            </g>
          );
        })}

        <line
          x1={padding.left}
          x2={width - padding.right}
          y1={height - padding.bottom}
          y2={height - padding.bottom}
          stroke="#cbd5e1"
        />

        <text
          x={padding.left + plotWidth / 2}
          y={height - 10}
          textAnchor="middle"
          fontSize={10}
          fill="#94a3b8"
        >
          Price Action / Time
        </text>
      </svg>
    </div>
  );
}

/* =========================================================
   CHART LEGEND
========================================================= */

function PatternLegend() {
  const items = [
    {
      label: "الكتف الأيسر",
      abbreviation: "LS",
    },
    {
      label: "الرأس",
      abbreviation: "H",
    },
    {
      label: "الكتف الأيمن",
      abbreviation: "RS",
    },
  ];

  return (
    <div className="mt-3 grid grid-cols-3 gap-2">
      {items.map((item) => (
        <div
          key={item.abbreviation}
          className="rounded-lg border border-slate-200 bg-white p-2 text-center sm:p-3"
        >
          <div className="text-sm font-black text-[#176ac8]">
            {item.abbreviation}
          </div>

          <div className="mt-1 text-[10px] leading-5 text-slate-600 sm:text-xs">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   PATTERN OVERVIEW
========================================================= */

function PatternOverview() {
  return (
    <Panel
      title="نموذج الرأس والكتفين على الرسم البياني"
      icon={<ChartCandlestick size={22} />}
      footnote="رسم افتراضي لتوضيح البنية التقليدية للنموذج، وليس حركة سعرية تاريخية لأداة مالية محددة."
    >
      <div className="mb-3 grid grid-cols-3 gap-2">
        <StatCard
          label="الكتف الأيسر"
          value="LS"
          description="Left Shoulder"
        />

        <StatCard
          label="الرأس"
          value="H"
          description="Head"
          color="gold"
        />

        <StatCard
          label="الكتف الأيمن"
          value="RS"
          description="Right Shoulder"
        />
      </div>

      <PatternChart
        candles={STANDARD_CANDLES}
        neckline={HORIZONTAL_NECKLINE}
        markers={[
          ...STANDARD_MARKERS,
          {
            index: 20,
            value: 99,
            label: "Break",
            position: "below",
            color: "#dc2626",
          },
        ]}
        height={290}
        ariaLabel="نموذج الرأس والكتفين الهابط مع خط العنق وكسره"
      />

      <div className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-2 text-[10px] text-slate-500 sm:text-xs">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-emerald-600" />
          شمعة صاعدة
        </span>

        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-red-600" />
          شمعة هابطة
        </span>

        <span className="flex items-center gap-1.5">
          <span className="h-0.5 w-5 bg-[#c29a40]" />
          خط العنق
        </span>
      </div>
    </Panel>
  );
}

/* =========================================================
   FORMATION STAGES
========================================================= */

function PatternFormation() {
  const stages = [
    {
      title: "الاتجاه الصاعد السابق",
      english: "Prior Uptrend",
      description:
        "تكوين قمم وقيعان صاعدة قبل ظهور النموذج.",
      icon: TrendingUp,
    },
    {
      title: "الكتف الأيسر",
      english: "Left Shoulder",
      description:
        "تكوين قمة سعرية يتبعها تصحيح هابط.",
      icon: Activity,
    },
    {
      title: "الرأس",
      english: "Head",
      description:
        "تسجيل قمة أعلى من القمة السابقة.",
      icon: Target,
    },
    {
      title: "الكتف الأيمن",
      english: "Right Shoulder",
      description:
        "فشل السعر في تجاوز قمة الرأس.",
      icon: Gauge,
    },
    {
      title: "كسر خط العنق",
      english: "Neckline Breakdown",
      description:
        "الانتقال أسفل الدعم واكتمال النموذج تقليدياً.",
      icon: TrendingDown,
    },
  ];

  return (
    <Panel
      title="المراحل الخمس لتكوين نموذج الرأس والكتفين"
      icon={<Layers3 size={22} />}
    >
      <div className="space-y-2.5">
        {stages.map((stage, index) => {
          const Icon = stage.icon;

          return (
            <div
              key={stage.english}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:gap-4 sm:p-4"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#102747] text-sm font-black text-[#e1b95c] sm:h-11 sm:w-11">
                {index + 1}
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="!m-0 text-xs font-black text-[#102747] sm:text-sm">
                    {stage.title}
                  </h4>

                  <span className="text-[10px] font-semibold text-[#176ac8]">
                    {stage.english}
                  </span>
                </div>

                <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-xs">
                  {stage.description}
                </div>
              </div>

              <Icon
                size={22}
                className="hidden shrink-0 text-[#176ac8] sm:block"
              />
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   STANDARD VS INVERSE PATTERN
========================================================= */

function PatternComparison() {
  return (
    <Panel
      title="مقارنة نموذج الرأس والكتفين العادي والمقلوب"
      icon={<Scale size={22} />}
    >
      <div className="grid gap-3 lg:grid-cols-2">
        <div className="rounded-xl border border-red-100 bg-white p-3">
          <div className="mb-3 flex items-center gap-2">
            <TrendingDown
              size={22}
              className="shrink-0 text-red-600"
            />

            <div>
              <h4 className="!m-0 text-sm font-black text-red-700">
                الرأس والكتفين العادي
              </h4>

              <div className="mt-1 text-[11px] text-slate-500">
                Head and Shoulders Top
              </div>
            </div>
          </div>

          <PatternChart
            candles={STANDARD_CANDLES}
            neckline={HORIZONTAL_NECKLINE}
            markers={STANDARD_MARKERS}
            height={260}
            ariaLabel="نموذج الرأس والكتفين الانعكاسي الهابط"
          />

          <div className="mt-3 rounded-lg bg-red-50 p-3 text-[11px] leading-6 text-red-800">
            يتكون عادة بعد اتجاه صاعد،
            ويكتمل بكسر خط العنق هبوطاً.
          </div>
        </div>

        <div className="rounded-xl border border-emerald-100 bg-white p-3">
          <div className="mb-3 flex items-center gap-2">
            <TrendingUp
              size={22}
              className="shrink-0 text-emerald-600"
            />

            <div>
              <h4 className="!m-0 text-sm font-black text-emerald-700">
                الرأس والكتفين المقلوب
              </h4>

              <div className="mt-1 text-[11px] text-slate-500">
                Inverse Head and Shoulders
              </div>
            </div>
          </div>

          <PatternChart
            candles={INVERSE_CANDLES}
            neckline={HORIZONTAL_NECKLINE}
            markers={INVERSE_MARKERS}
            height={260}
            ariaLabel="نموذج الرأس والكتفين المقلوب الانعكاسي الصاعد"
          />

          <div className="mt-3 rounded-lg bg-emerald-50 p-3 text-[11px] leading-6 text-emerald-800">
            يتكون عادة بعد اتجاه هابط،
            ويكتمل باختراق خط العنق صعوداً.
          </div>
        </div>
      </div>

      <PatternLegend />

      <div className="mt-4">
        <DataTable
          headers={[
            "المعيار",
            "النموذج العادي",
            "النموذج المقلوب",
          ]}
          rows={[
            [
              "الاتجاه السابق",
              "صاعد",
              "هابط",
            ],
            [
              "شكل النموذج",
              "ثلاث قمم",
              "ثلاثة قيعان",
            ],
            [
              "الرأس",
              "أعلى قمة",
              "أدنى قاع",
            ],
            [
              "خط العنق",
              "دعم",
              "مقاومة",
            ],
            [
              "الاكتمال",
              "كسر هابط",
              "اختراق صاعد",
            ],
            [
              "الدلالة المحتملة",
              "انعكاس هابط",
              "انعكاس صاعد",
            ],
          ]}
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   PATTERN CONFIRMATION
========================================================= */

function ConfirmationComparison() {
  const examples = [
    {
      title: "نموذج قيد التكوين",
      label: "Potential Pattern",
      candles:
        STANDARD_CANDLES.slice(0, 20),
      confirmed: false,

      description:
        "تكونت القمم الثلاث، لكن السعر لم يغلق بعد أسفل خط العنق.",
    },
    {
      title: "نموذج مكتمل فنياً",
      label: "Confirmed Pattern",
      candles:
        STANDARD_CANDLES.slice(0, 22),
      confirmed: true,

      description:
        "أغلق السعر أسفل خط العنق وفق معيار التأكيد المستخدم في المثال.",
    },
  ];

  return (
    <Panel
      title="الفرق بين النموذج المحتمل والنموذج المكتمل"
      icon={<CheckCircle2 size={22} />}
      footnote="يُستخدم إغلاق الشمعة في المثال معياراً للتأكيد، لكنه لا يضمن استمرار الاتجاه بعد الكسر."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {examples.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-white p-3"
          >
            <div className="mb-3 flex items-center gap-2">
              {item.confirmed ? (
                <CheckCircle2
                  size={19}
                  className="shrink-0 text-emerald-600"
                />
              ) : (
                <Clock3
                  size={19}
                  className="shrink-0 text-amber-600"
                />
              )}

              <div>
                <h4 className="!m-0 text-xs font-black text-[#102747] sm:text-sm">
                  {item.title}
                </h4>

                <div className="text-[10px] text-slate-500">
                  {item.label}
                </div>
              </div>
            </div>

            <PatternChart
              candles={item.candles}
              neckline={HORIZONTAL_NECKLINE}
              markers={STANDARD_MARKERS}
              height={250}
              ariaLabel={item.title}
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
   NECKLINE TYPES
========================================================= */

function NecklineTypes() {
  const types = [
    {
      title: "خط العنق الأفقي",
      english: "Horizontal Neckline",

      points:
        "10,106 28,77 48,46 70,78 95,16 120,78 144,46 164,78 184,111",

      startY: 78,
      endY: 78,

      description:
        "يتكون عندما تتقارب مستويات القيعان بين القمم الثلاث.",
    },
    {
      title: "خط العنق الصاعد",
      english: "Ascending Neckline",

      points:
        "10,116 29,87 48,50 70,91 95,15 120,70 144,35 164,65 184,105",

      startY: 91,
      endY: 43.12,

      description:
        "يتكون عندما يكون القاع الثاني أعلى من القاع الأول.",
    },
    {
      title: "خط العنق الهابط",
      english: "Descending Neckline",

      points:
        "10,108 29,77 48,35 70,62 95,15 120,80 144,49 164,101 184,127",

      startY: 62,
      endY: 103.04,

      description:
        "يتكون عندما يكون القاع الثاني أدنى من القاع الأول.",
    },
  ];

  return (
    <Panel
      title="الأشكال الرئيسية لخط العنق Neckline"
      icon={<Activity size={22} />}
      footnote="يمكن أن تظهر خطوط العنق الأفقية والمائلة أيضاً في نموذج الرأس والكتفين المقلوب، مع استخدام القمم الفاصلة بين القيعان لرسم الخط."
    >
      <div className="grid gap-3 sm:grid-cols-3">
        {types.map((item) => (
          <div
            key={item.english}
            className="rounded-xl border border-slate-200 bg-white p-3"
          >
            <div
              dir="ltr"
              className="rounded-lg bg-[#f4f7fa]"
            >
              <svg
                viewBox="0 0 194 140"
                role="img"
                aria-label={item.title}
                className="block h-auto w-full"
              >
                {[30, 60, 90, 120].map((y) => (
                  <line
                    key={y}
                    x1={8}
                    x2={188}
                    y1={y}
                    y2={y}
                    stroke="#dce5ed"
                  />
                ))}

                <polyline
                  points={item.points}
                  fill="none"
                  stroke="#176ac8"
                  strokeWidth={2.4}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />

                <line
                  x1={70}
                  x2={184}
                  y1={item.startY}
                  y2={item.endY}
                  stroke="#c29a40"
                  strokeWidth={2}
                  strokeDasharray="5 3"
                />
              </svg>
            </div>

            <h4 className="!mb-0 !mt-3 text-center text-xs font-black text-[#102747] sm:text-sm">
              {item.title}
            </h4>

            <div className="mt-1 text-center text-[10px] font-semibold text-[#176ac8]">
              {item.english}
            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-600">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   PRICE TARGET EXAMPLE
========================================================= */

function PriceTargetExample({
  inverse = false,
}: {
  inverse?: boolean;
}) {
  const convert = (value: number) =>
    1.09 + (value - 100) * 0.0005;

  const candles = transformCandles(
    inverse
      ? INVERSE_CANDLES
      : STANDARD_CANDLES,
    convert
  );

  const head =
    inverse ? 1.08 : 1.1;

  const target =
    inverse ? 1.1 : 1.08;

  const markers = (
    inverse
      ? INVERSE_MARKERS
      : STANDARD_MARKERS
  ).map((item) => ({
    ...item,
    value: convert(item.value),
  }));

  return (
    <Panel
      title={
        inverse
          ? "حساب الهدف السعري للنموذج المقلوب"
          : "حساب الهدف السعري للنموذج العادي"
      }
      icon={<Target size={22} />}
      footnote="مثال افتراضي على EUR/USD باستخدام خط عنق أفقي. يمثل الهدف حركة سعرية مقاسة وليس توقعاً مضموناً."
    >
      <div className="mb-3 grid grid-cols-3 gap-2">
        <StatCard
          label="مستوى الرأس"
          value={head.toFixed(4)}
        />

        <StatCard
          label="خط العنق"
          value="1.0900"
          color="gold"
        />

        <StatCard
          label="الهدف النظري"
          value={target.toFixed(4)}
          color={
            inverse ? "green" : "red"
          }
        />
      </div>

      <PatternChart
        candles={candles}
        neckline={{
          ...HORIZONTAL_NECKLINE,
          startValue: 1.09,
          endValue: 1.09,
        }}
        markers={markers}
        levels={[
          {
            value: head,
            label: "Head Level",
            color: "#64748b",
          },
          {
            value: target,
            label: "Target",
            color:
              inverse
                ? "#16a34a"
                : "#dc2626",
          },
        ]}
        decimals={4}
        height={300}
        ariaLabel="مثال حساب الهدف السعري لنموذج الرأس والكتفين"
      />

      <div className="mt-3 grid grid-cols-2 gap-2">
        <StatCard
          label="ارتفاع النموذج"
          value="100 Pips"
          description="Pattern Height"
          color="blue"
        />

        <StatCard
          label="اتجاه الهدف"
          value={
            inverse ? "صاعد" : "هابط"
          }
          description="Measured Move"
          color={
            inverse ? "green" : "red"
          }
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   SLOPING NECKLINE TARGET
========================================================= */

function SlopingTargetExample() {
  return (
    <Panel
      title="حساب الهدف عندما يكون خط العنق مائلاً"
      icon={<Calculator size={22} />}
      footnote="مثال توضيحي لقياس الارتفاع رأسياً عند موضع الرأس، ثم إسقاطه من مستوى الكسر الفعلي."
    >
      <div
  dir="ltr"
  className="rounded-xl border border-slate-200 bg-white p-2 sm:p-4"
>
  <svg
    viewBox="0 0 460 280"
    role="img"
    aria-label="مثال على قياس هدف نموذج الرأس والكتفين بخط عنق صاعد"
    className="block h-auto w-full"
  >
          {[44, 109, 119, 184, 249].map(
            (y) => (
              <line
                key={y}
                x1={20}
                x2={400}
                y1={y}
                y2={y}
                stroke="#e7edf3"
              />
            )
          )}

          <polyline
            points="20,219 55,174 90,84 112,124 180,44 224,114 259,74 292,109 325,174 380,184"
            fill="none"
            stroke="#176ac8"
            strokeWidth={3}
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          <line
            x1={112}
            x2={292}
            y1={124}
            y2={109}
            stroke="#c29a40"
            strokeWidth={2}
            strokeDasharray="5 4"
          />

          <line
            x1={180}
            x2={180}
            y1={44}
            y2={118.33}
            stroke="#98731c"
            strokeWidth={2}
          />

          <text
            x={190}
            y={83}
            fontSize={12}
            fontWeight={700}
            fill="#98731c"
          >
            Height = 15
          </text>

          <line
            x1={292}
            x2={292}
            y1={109}
            y2={184}
            stroke="#dc2626"
            strokeWidth={2}
            strokeDasharray="4 3"
          />

          <line
            x1={292}
            x2={420}
            y1={184}
            y2={184}
            stroke="#dc2626"
            strokeDasharray="5 4"
          />

          <circle
            cx={292}
            cy={109}
            r={4}
            fill="#dc2626"
          />

          <text
            x={180}
            y={30}
            fontSize={12}
            textAnchor="middle"
            fontWeight={700}
            fill="#102747"
          >
            Head: 115
          </text>

          <text
            x={188}
            y={136}
            fontSize={10}
            fill="#98731c"
          >
            100
          </text>

          <text
            x={300}
            y={101}
            fontSize={11}
            fontWeight={700}
            fill="#102747"
          >
            Break: 102
          </text>

          <text
            x={300}
            y={201}
            fontSize={11}
            fontWeight={700}
            fill="#dc2626"
          >
            Target: 87
          </text>
        </svg>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <StatCard
          label="قمة الرأس"
          value="115"
        />

        <StatCard
          label="العنق تحت الرأس"
          value="100"
          color="gold"
        />

        <StatCard
          label="مستوى الكسر"
          value="102"
          color="blue"
        />

        <StatCard
          label="الهدف النظري"
          value="87"
          color="red"
        />
      </div>

      <FormulaBox
        title="حساب الهدف في المثال"
        formula="102 − (115 − 100)"
        example="87"
      />
    </Panel>
  );
}

/* =========================================================
   ENTRY METHODS
========================================================= */

function EntryMethods() {
  const methods = [
    {
      title: "الدخول قبل الكسر",
      english: "Anticipation Entry",

      candles: STANDARD_CANDLES,

      marker: {
        index: 18,
        value: 106,
        label: "Entry",
        position: "below" as const,
        color: "#176ac8",
      },

      advantage:
        "إمكانية الحصول على سعر دخول مبكر.",

      risk:
        "قد يستمر الاتجاه الصاعد ولا يكتمل النموذج.",
    },
    {
      title: "الدخول بعد تأكيد الكسر",
      english: "Breakout Entry",

      candles: STANDARD_CANDLES,

      marker: {
        index: 20,
        value: 99,
        label: "Entry",
        position: "below" as const,
        color: "#176ac8",
      },

      advantage:
        "وجود تأكيد سعري إضافي خارج خط العنق.",

      risk:
        "قد تحدث حركة عكسية أو كسر كاذب.",
    },
    {
      title: "الدخول بعد إعادة الاختبار",
      english: "Retest Entry",

      candles: RETEST_CANDLES,

      marker: {
        index: 22,
        value: 99,
        label: "Retest",
        position: "below" as const,
        color: "#176ac8",
      },

      advantage:
        "تقييم استجابة السعر لخط العنق بعد الكسر.",

      risk:
        "قد لا يعود السعر لإعادة اختبار الخط.",
    },
  ];

  return (
    <Panel
      title="مقارنة طرق الدخول المرتبطة بالنموذج"
      icon={<ChartCandlestick size={22} />}
      footnote="تمثل الرسومات أساليب تحليلية افتراضية وليست إشارات دخول أو نتائج أداء لاستراتيجيات تداول."
    >
      <div className="grid gap-3">
        {methods.map((item) => (
          <div
            key={item.english}
            className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h4 className="!m-0 text-sm font-black text-[#102747]">
                {item.title}
              </h4>

              <span className="rounded-md bg-[#edf4fc] px-2 py-1 text-[10px] font-bold text-[#176ac8]">
                {item.english}
              </span>
            </div>

            <PatternChart
              candles={item.candles}
              neckline={HORIZONTAL_NECKLINE}
              markers={[
                ...STANDARD_MARKERS,
                item.marker,
              ]}
              height={245}
              ariaLabel={item.title}
            />

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <div className="rounded-lg bg-emerald-50 p-3">
                <div className="mb-1 text-xs font-black text-emerald-700">
                  الميزة المحتملة
                </div>

                <div className="text-[11px] leading-6 text-emerald-800">
                  {item.advantage}
                </div>
              </div>

              <div className="rounded-lg bg-red-50 p-3">
                <div className="mb-1 text-xs font-black text-red-700">
                  المخاطرة
                </div>

                <div className="text-[11px] leading-6 text-red-800">
                  {item.risk}
                </div>
              </div>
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
          شركات تداول توفر منصات وأدوات التحليل الفني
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

                  منصات التداول والتحليل الفني
                </div>

                <div className="mt-1 hidden text-[11px] leading-5 text-slate-500 xl:block">
                  الرسوم البيانية والمؤشرات وحسابات التداول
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
        لا يمثل عرض الشركات ترتيباً بحسب نجاح
        نموذج الرأس والكتفين. تختلف المنصات
        والحسابات والخدمات بحسب الكيان القانوني
        ودولة الإقامة. قد يحصل الموقع على
        عمولة من روابط الإحالة.
      </div>
    </div>
  );
}

/* =========================================================
   RISK AND REWARD EXAMPLE
========================================================= */

function RiskRewardExample() {
  const convert = (value: number) =>
    1.09 + (value - 100) * 0.0005;

  const candles = transformCandles(
    STANDARD_CANDLES,
    convert
  );

  const markers = STANDARD_MARKERS.map(
    (item) => ({
      ...item,
      value: convert(item.value),
    })
  );

  return (
    <Panel
      title="مثال على وقف الخسارة والعائد إلى المخاطرة"
      icon={<ShieldCheck size={22} />}
      footnote="مثال افتراضي على صفقة بيع EUR/USD. الحسابات لا تشمل السبريد والعمولات والانزلاق السعري، وقد تختلف الخسارة الفعلية عن المخاطرة المخطط لها."
    >
      <div className="mb-3 grid grid-cols-3 gap-2">
        <StatCard
          label="سعر الدخول الافتراضي"
          value="1.0895"
          color="blue"
        />

        <StatCard
          label="وقف الخسارة المفترض"
          value="1.0965"
          color="red"
        />

        <StatCard
          label="الهدف النظري"
          value="1.0800"
          color="green"
        />
      </div>

      <PatternChart
        candles={candles}
        neckline={{
          ...HORIZONTAL_NECKLINE,
          startValue: 1.09,
          endValue: 1.09,
        }}
        markers={[
          ...markers,
          {
            index: 20,
            value: 1.0895,
            label: "Entry",
            color: "#176ac8",
            position: "below",
          },
        ]}
        levels={[
          {
            value: 1.0965,
            color: "#dc2626",
            label: "Stop Loss",
          },
          {
            value: 1.0895,
            color: "#176ac8",
            label: "Entry",
          },
          {
            value: 1.08,
            color: "#16a34a",
            label: "Target",
          },
        ]}
        decimals={4}
        height={300}
        ariaLabel="نموذج الرأس والكتفين مع مستويات الدخول والوقف والهدف الافتراضية"
      />

      <div className="mt-3 space-y-4 rounded-xl border border-slate-200 bg-white p-4">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600">
              المخاطرة السعرية
            </span>

            <NumberValue color="red">
              70 Pips
            </NumberValue>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-red-500"
              style={{
                width: `${(70 / 95) * 100}%`,
              }}
            />
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600">
              العائد السعري المحتمل
            </span>

            <NumberValue color="green">
              95 Pips
            </NumberValue>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full w-full rounded-full bg-emerald-500" />
          </div>
        </div>

        <div className="rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center">
          <div className="text-xs font-bold text-[#176ac8]">
            نسبة العائد المحتمل إلى المخاطرة
          </div>

          <div
            dir="ltr"
            className="mt-2 text-2xl font-black text-[#102747]"
          >
            {(95 / 70).toFixed(2)} : 1
          </div>

          <div className="mt-1 text-[10px] text-slate-500">
            Reward / Risk
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   MARKET EXAMPLES
========================================================= */

function MarketExamples() {
  const examples = [
    {
      title: "نموذج الرأس والكتفين في الفوركس",

      symbol: "EUR/USD",

      icon: Globe2,

      candles: transformCandles(
        STANDARD_CANDLES,
        (value) =>
          1.09 + (value - 100) * 0.0005
      ),

      neckline: 1.09,
      head: 1.1,
      target: 1.08,
      decimals: 4,
      inverse: false,

      description:
        "نموذج هابط بافتراض ارتفاع للنموذج مقداره 100 نقطة.",
    },
    {
      title: "نموذج الرأس والكتفين المقلوب في الذهب",

      symbol: "XAU/USD",

      icon: Coins,

      candles: transformCandles(
        INVERSE_CANDLES,
        (value) =>
          2650 + (value - 100) * 2.5
      ),

      neckline: 2650,
      head: 2600,
      target: 2700,
      decimals: 0,
      inverse: true,

      description:
        "نموذج مقلوب بارتفاع سعري افتراضي قدره 50 دولاراً للأونصة.",
    },
    {
      title: "نموذج الرأس والكتفين في الأسهم",

      symbol: "Stock",

      icon: Building2,

      candles: transformCandles(
        STANDARD_CANDLES,
        (value) =>
          150 + (value - 100) * 0.75
      ),

      neckline: 150,
      head: 165,
      target: 135,
      decimals: 0,
      inverse: false,

      description:
        "نموذج هابط افتراضي لسهم، بارتفاع نموذج يساوي 15 دولاراً.",
    },
  ];

  return (
    <Panel
      title="أمثلة تطبيقية في الأسواق المالية"
      icon={<BarChart3 size={22} />}
      footnote="جميع الرسومات والأسعار افتراضية لأغراض تعليمية. لا تمثل أسعاراً حالية أو صفقات حقيقية."
    >
      <div className="space-y-3">
        {examples.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.symbol}
              className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
            >
              <div className="mb-3 flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">
                  <Icon size={21} />
                </span>

                <div className="min-w-0">
                  <h4 className="!m-0 text-xs font-black text-[#102747] sm:text-sm">
                    {item.title}
                  </h4>

                  <div className="text-[11px] font-bold text-slate-500">
                    {item.symbol}
                  </div>
                </div>
              </div>

              <PatternChart
                candles={item.candles}
                neckline={{
                  ...HORIZONTAL_NECKLINE,
                  startValue: item.neckline,
                  endValue: item.neckline,
                }}
                levels={[
                  {
                    value: item.head,
                    color: "#64748b",
                    label: "Head",
                  },
                  {
                    value: item.target,
                    color: item.inverse
                      ? "#16a34a"
                      : "#dc2626",
                    label: "Target",
                  },
                ]}
                decimals={item.decimals}
                height={270}
                ariaLabel={item.title}
              />

              <div className="mt-3 grid grid-cols-3 gap-2">
                <StatCard
                  label="الرأس"
                  value={item.head.toFixed(
                    item.decimals
                  )}
                />

                <StatCard
                  label="خط العنق"
                  value={item.neckline.toFixed(
                    item.decimals
                  )}
                  color="gold"
                />

                <StatCard
                  label="الهدف"
                  value={item.target.toFixed(
                    item.decimals
                  )}
                  color={
                    item.inverse
                      ? "green"
                      : "red"
                  }
                />
              </div>

              <div className="mt-3 text-[11px] leading-6 text-slate-600 sm:text-xs">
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
   FAILED PATTERN
========================================================= */

function FailedPatternComparison() {
  return (
    <Panel
      title="النموذج المكتمل مقابل النموذج الفاشل"
      icon={<AlertTriangle size={22} />}
      footnote="يوضح المثال مسارين محتملين بعد كسر خط العنق. لا يمكن معرفة النتيجة النهائية للنموذج مسبقاً."
    >
      <div className="grid gap-3 lg:grid-cols-2">
        <div className="rounded-xl border border-emerald-100 bg-white p-3">
          <div className="mb-3 flex items-center gap-2">
            <CheckCircle2
              size={19}
              className="text-emerald-600"
            />

            <h4 className="!m-0 text-sm font-black text-[#102747]">
              استمرار الحركة بعد الكسر
            </h4>
          </div>

          <PatternChart
            candles={STANDARD_CANDLES}
            neckline={HORIZONTAL_NECKLINE}
            markers={STANDARD_MARKERS}
            levels={[
              {
                value: 80,
                label: "Target",
                color: "#dc2626",
              },
            ]}
            height={260}
            ariaLabel="استمرار الهبوط بعد كسر خط العنق"
          />

          <div className="mt-3 text-[11px] leading-6 text-slate-600">
            يحافظ السعر على الحركة الهابطة
            ويتجه في المثال نحو الهدف النظري.
          </div>
        </div>

        <div className="rounded-xl border border-red-100 bg-white p-3">
          <div className="mb-3 flex items-center gap-2">
            <AlertTriangle
              size={19}
              className="text-red-600"
            />

            <h4 className="!m-0 text-sm font-black text-[#102747]">
              الكسر الكاذب وفشل النموذج
            </h4>
          </div>

          <PatternChart
            candles={FAILED_CANDLES}
            neckline={HORIZONTAL_NECKLINE}
            markers={[
              ...STANDARD_MARKERS,
              {
                index: 20,
                value: 98,
                label: "False Break",
                position: "below",
                color: "#dc2626",
              },
            ]}
            height={260}
            ariaLabel="فشل نموذج الرأس والكتفين وعودة الاتجاه الصاعد"
          />

          <div className="mt-3 text-[11px] leading-6 text-slate-600">
            يعود السعر أعلى خط العنق ويواصل
            صعوده حتى يتجاوز قمة الرأس.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   TECHNICAL INDICATORS
========================================================= */

function IndicatorComparison() {
  const indicators = [
    {
      name: "مؤشر MACD",
      english: "Momentum",

      icon: Activity,

      description:
        "دراسة تغير الزخم وظهور تباعد محتمل بين المؤشر وحركة السعر.",

      href: LINKS.macd,
    },
    {
      name: "مؤشر RSI",
      english: "Relative Strength Index",

      icon: Gauge,

      description:
        "دراسة قوة الحركة السعرية والتباعد قرب الرأس والكتف الأيمن.",
    },
    {
      name: "مؤشر ATR",
      english: "Average True Range",

      icon: ChartCandlestick,

      description:
        "قياس التقلبات ودراسة المسافات السعرية حول مستويات النموذج.",

      href: LINKS.atr,
    },
    {
      name: "حجم التداول",
      english: "Trading Volume",

      icon: BarChart3,

      description:
        "دراسة تغير النشاط المصاحب للقمم والقيعان وكسر خط العنق.",
    },
    {
      name: "المتوسطات المتحركة",
      english: "Moving Averages",

      icon: TrendingUp,

      description:
        "فهم الاتجاه السابق والسياق العام لحركة السعر.",
    },
    {
      name: "مستويات فيبوناتشي",
      english: "Fibonacci Levels",

      icon: Layers3,

      description:
        "دراسة مستويات التصحيح المحتملة دون اعتبارها شرطاً لاكتمال النموذج.",

      href: LINKS.fibonacci,
    },
  ];

  return (
    <Panel
      title="أدوات التحليل الفني المكملة للنموذج"
      icon={<Layers3 size={22} />}
    >
      <div className="grid gap-2 sm:grid-cols-2 lg:gap-3">
        {indicators.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.english}
              className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                  <Icon size={19} />
                </span>

                <div className="min-w-0">
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="block text-xs font-black !text-[#102747] !no-underline hover:!text-[#176ac8] sm:text-sm"
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <div className="text-xs font-black text-[#102747] sm:text-sm">
                      {item.name}
                    </div>
                  )}

                  <div className="text-[10px] text-slate-500">
                    {item.english}
                  </div>
                </div>
              </div>

              <div className="mt-3 text-[11px] leading-6 text-slate-600 sm:text-xs">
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
   HEAD AND SHOULDERS VS TRIPLE TOP
========================================================= */

function TripleTopComparison() {
  const examples = [
    {
      title: "نموذج الرأس والكتفين",

      points:
        "8,125 30,96 52,82 70,40 95,90 125,15 155,90 182,40 205,90 230,125",

      description:
        "القمة الوسطى أعلى من القمتين الجانبيتين.",
    },
    {
      title: "نموذج القمة الثلاثية",

      points:
        "8,125 30,96 52,82 70,40 95,90 125,38 155,90 182,41 205,90 230,125",

      description:
        "ثلاث قمم تتقارب في مستواها السعري.",
    },
  ];

  return (
    <Panel
      title="الفرق بين الرأس والكتفين والقمة الثلاثية"
      icon={<Scale size={21} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {examples.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-3"
          >
            <svg
              viewBox="0 0 240 140"
              role="img"
              aria-label={item.title}
              className="block h-auto w-full rounded-lg bg-[#f4f7fa]"
            >
              <line
                x1={90}
                x2={235}
                y1={90}
                y2={90}
                stroke="#c29a40"
                strokeWidth={2}
                strokeDasharray="5 4"
              />

              <polyline
                points={item.points}
                stroke="#176ac8"
                strokeWidth={2.7}
                strokeLinejoin="round"
                strokeLinecap="round"
                fill="none"
              />
            </svg>

            <div className="mt-3 text-center text-[11px] font-black text-[#102747] sm:text-sm">
              {item.title}
            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-xs">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   TOOLS AND RELATED LINKS
========================================================= */

function CalculatorLinks() {
  const tools = [
    {
      title: "حاسبة إدارة المخاطر",

      description:
        "تقدير المخاطرة المالية وفق مسافة الوقف.",

      icon: ShieldCheck,

      href: LINKS.riskCalculator,
    },
    {
      title: "حاسبة حجم اللوت",

      description:
        "فهم العلاقة بين حجم الصفقة والمخاطرة.",

      icon: Scale,

      href: LINKS.lotCalculator,
    },
    {
      title: "حاسبة قيمة النقطة",

      description:
        "حساب القيمة المالية للتحركات السعرية.",

      icon: Calculator,

      href: LINKS.pipCalculator,
    },
    {
      title: "حاسبة الأرباح والخسائر",

      description:
        "دراسة النتائج الافتراضية للصفقات.",

      icon: Activity,

      href: LINKS.profitCalculator,
    },
  ];

  return (
    <Panel
      title="أدوات بروكر العرب لحساب المخاطر والصفقات"
      icon={<Calculator size={22} />}
    >
      <div className="grid gap-2 sm:grid-cols-2">
        {tools.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:p-4"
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

function RelatedLinks() {
  const articles = [
    {
      title: "شرح مؤشر MACD",
      description:
        "دراسة الزخم وتغير اتجاه السوق.",
      href: LINKS.macd,
      icon: Activity,
    },
    {
      title: "شرح مؤشر ATR",
      description:
        "قياس تقلبات السوق والمدى الحقيقي.",
      href: LINKS.atr,
      icon: Gauge,
    },
    {
      title: "مستويات فيبوناتشي",
      description:
        "فهم التصحيحات والمستويات السعرية.",
      href: LINKS.fibonacci,
      icon: Layers3,
    },
    {
      title: "الفجوات السعرية في التداول",
      description:
        "التعرف على الفجوات وتأثيرها على التنفيذ.",
      href: LINKS.gaps,
      icon: ChartCandlestick,
    },
  ];

  return (
    <Panel
      title="مقالات مرتبطة بالنماذج والتحليل الفني"
      icon={<BookOpen size={22} />}
    >
      <div className="grid gap-2 sm:grid-cols-2">
        {articles.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300 hover:bg-blue-50"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                <Icon size={19} />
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

export default async function HeadAndShouldersArabicPage() {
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
            يُعد{" "}
            <Strong>
              نموذج الرأس والكتفين
              Head and Shoulders
            </Strong>{" "}
            أحد أشهر النماذج السعرية
            الانعكاسية في التحليل الفني،
            ويستخدمه المتداولون لدراسة
            احتمال انتهاء الاتجاه الصاعد
            وبداية حركة سعرية هابطة.
          </Paragraph>

          <Paragraph>
            يتكون النموذج التقليدي من
            ثلاث قمم سعرية، تكون القمة
            الوسطى المعروفة بالرأس أعلى
            من القمتين الجانبيتين،
            اللتين تعرفان بالكتف الأيسر
            والكتف الأيمن.
          </Paragraph>

          <Paragraph>
            كما يوجد شكل معاكس يعرف
            باسم نموذج الرأس والكتفين
            المقلوب، ويظهر عادة بعد
            اتجاه هابط، وقد يشير إلى
            احتمال انعكاس الحركة
            السعرية نحو الصعود.
          </Paragraph>

          <Paragraph>
            في هذا الدليل من بروكر العرب،
            نشرح كيفية تكوين النموذج
            وشروط اكتماله ورسم خط العنق
            وحساب الهدف السعري، مع
            أمثلة عملية في الفوركس
            والذهب والأسهم، وتوضيح
            حالات فشل النموذج ومخاطر
            الاعتماد عليه في التداول.
          </Paragraph>

          <PatternOverview />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-is-head-and-shoulders"
        eyebrow="أساسيات النماذج السعرية"
        title="ما هو نموذج الرأس والكتفين في التحليل الفني؟"
      >
        <Paragraph>
          نموذج الرأس والكتفين هو
          نموذج سعري Chart Pattern
          ينتمي إلى مجموعة النماذج
          الانعكاسية Reversal Patterns،
          التي تستخدم في دراسة احتمال
          تغير الاتجاه الحالي للسوق.
        </Paragraph>

        <Paragraph>
          ويظهر النموذج التقليدي عادة
          بعد حركة صاعدة، عندما تتغير
          بنية القمم والقيعان تدريجياً
          ويبدأ السعر في إظهار علامات
          ضعف مقارنة بالاتجاه السابق.
        </Paragraph>

        <SubHeading>
          ما هي مكونات نموذج الرأس والكتفين؟
        </SubHeading>

        <Panel
          title="المكونات الأساسية للنموذج"
          icon={<Layers3 size={21} />}
        >
          <DataTable
            headers={[
              "المكون",
              "وظيفته في النموذج",
            ]}
            rows={[
              [
                <Strong key="ls">
                  الكتف الأيسر
                </Strong>,

                "القمة الأولى التي يتبعها هبوط تصحيحي.",
              ],
              [
                <Strong key="head">
                  الرأس
                </Strong>,

                "القمة الوسطى، وهي الأعلى بين القمم الثلاث.",
              ],
              [
                <Strong key="rs">
                  الكتف الأيمن
                </Strong>,

                "القمة الثالثة التي لا تتجاوز قمة الرأس.",
              ],
              [
                <Strong key="neckline">
                  خط العنق
                </Strong>,

                "الخط الواصل بين القاعين الفاصلين بين القمم.",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          ويطلق على خط العنق بالإنجليزية
          Neckline، كما تستخدم بعض
          المراجع العربية تسمية خط الرقبة.
          ويمثل هذا الخط مستوى دعم في
          النموذج العادي ومستوى مقاومة
          في النموذج المقلوب.
        </Paragraph>

        <Note
          title="الرأس والكتفان لا يكفيان وحدهما"
          tone="blue"
        >
          ظهور ثلاث قمم بالشكل المتوقع
          لا يعني أن الاتجاه قد انعكس
          بالفعل. ويعتبر كسر خط العنق
          من أهم شروط اكتمال النموذج
          وفق التحليل الفني التقليدي.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="pattern-formation"
        eyebrow="سيكولوجية حركة الأسعار"
        title="كيف يتكون نموذج الرأس والكتفين؟"
      >
        <Paragraph>
          يعكس تكوين النموذج تغيراً
          محتملاً في التوازن بين قوى
          الشراء والبيع. ويمكن فهم
          مراحله من خلال دراسة القمم
          والقيعان التي يسجلها السعر
          قبل اكتماله.
        </Paragraph>

        <PatternFormation />

        <SubHeading>
          المرحلة الأولى: الاتجاه الصاعد
        </SubHeading>

        <Paragraph>
          يبدأ النموذج التقليدي بعد
          اتجاه صاعد تكونت خلاله
          قمم وقيعان أعلى من مستوياتها
          السابقة، مما يوفر السياق
          اللازم لدراسة احتمال انعكاس
          ذلك الاتجاه.
        </Paragraph>

        <SubHeading>
          المرحلة الثانية: تكوين الكتف الأيسر
        </SubHeading>

        <Paragraph>
          يرتفع السعر إلى قمة جديدة
          قبل أن يتراجع نتيجة التصحيح
          أو زيادة ضغوط البيع، ويتكون
          بذلك الكتف الأيسر والنقطة
          الأولى المستخدمة لرسم خط العنق.
        </Paragraph>

        <SubHeading>
          المرحلة الثالثة: تكوين الرأس
        </SubHeading>

        <Paragraph>
          يستأنف السعر الصعود ويسجل
          قمة أعلى من الكتف الأيسر،
          ثم يتراجع مرة أخرى مكوناً
          القاع الثاني الذي يساعد
          على تحديد خط العنق.
        </Paragraph>

        <SubHeading>
          المرحلة الرابعة: تكوين الكتف الأيمن
        </SubHeading>

        <Paragraph>
          يحاول المشترون استئناف
          الصعود، إلا أن السعر يفشل
          في تجاوز قمة الرأس ويسجل
          قمة أدنى منها.
        </Paragraph>

        <Paragraph>
          وقد تعكس هذه الحركة ضعفاً
          في القدرة على استمرار
          الاتجاه السابق، لكنها لا
          تعني وحدها انتهاء الاتجاه
          الصاعد بصورة مؤكدة.
        </Paragraph>

        <SubHeading>
          المرحلة الخامسة: كسر خط العنق
        </SubHeading>

        <Paragraph>
          يعود السعر لاختبار خط العنق،
          وقد يؤدي كسره هبوطاً إلى
          اكتمال النموذج وفق التعريف
          التقليدي، وظهور فرضية انعكاس
          الاتجاه نحو الهبوط.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="inverse-head-and-shoulders"
        eyebrow="النماذج الانعكاسية الصاعدة"
        title="ما هو نموذج الرأس والكتفين المقلوب؟"
      >
        <Paragraph>
          نموذج الرأس والكتفين المقلوب
          Inverse Head and Shoulders
          هو الصورة المعاكسة للنموذج
          التقليدي، ويتكون عادة بعد
          اتجاه سعري هابط.
        </Paragraph>

        <Paragraph>
          وبدلاً من ثلاث قمم، يتكون
          النموذج المقلوب من ثلاثة
          قيعان، يكون القاع الأوسط
          أدنى من القاعين الآخرين.
        </Paragraph>

        <PatternComparison />

        <SubHeading>
          كيف يتكون نموذج الرأس والكتفين المقلوب؟
        </SubHeading>

        <Paragraph>
          يسجل السعر قاعاً أولاً يمثل
          الكتف الأيسر، ثم يرتد صعوداً
          قبل أن يستأنف الهبوط ويكون
          قاعاً أدنى يمثل الرأس.
        </Paragraph>

        <Paragraph>
          وبعد الارتداد الثاني، يتراجع
          السعر مرة أخرى دون تسجيل
          قاع أدنى من الرأس، مكوناً
          الكتف الأيمن.
        </Paragraph>

        <Paragraph>
          ويتم رسم خط العنق من خلال
          توصيل القمتين الفاصلتين بين
          القيعان الثلاثة. ويكتمل
          النموذج تقليدياً عند اختراق
          خط العنق صعوداً.
        </Paragraph>

        <Note
          title="الانعكاس الصاعد المحتمل"
          tone="blue"
        >
          لا يضمن اختراق خط العنق
          استمرار السعر في الصعود.
          فقد يعود السعر أسفل الخط
          أو يستأنف الاتجاه الهابط،
          ولذلك يبقى النموذج عرضة
          للفشل كما في النموذج العادي.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="pattern-confirmation"
        eyebrow="شروط التعرف على النموذج"
        title="ما شروط صحة واكتمال نموذج الرأس والكتفين؟"
      >
        <Paragraph>
          لا يكفي تشابه حركة السعر مع
          الشكل الهندسي للنموذج.
          إذ يتطلب التحليل دراسة الاتجاه
          السابق ومواقع القمم والقيعان
          ومدى وضوح خط العنق.
        </Paragraph>

        <Panel
          title="الشروط الفنية الأساسية للنموذج"
          icon={<CheckCircle2 size={22} />}
        >
          <div className="grid gap-2 sm:grid-cols-2">
            {[
              "وجود اتجاه سابق واضح.",
              "تكون ثلاثة ارتفاعات أو انخفاضات رئيسية.",
              "تميز الرأس عن الكتفين.",
              "وجود نقطتين واضحتين لرسم خط العنق.",
              "تكون الكتف الأيمن دون تجاوز الرأس.",
              "كسر أو اختراق خط العنق بحسب نوع النموذج.",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-2 rounded-lg border border-slate-200 bg-white p-3 text-[11px] font-bold leading-6 text-[#102747] sm:text-xs"
              >
                <CheckCircle2
                  size={16}
                  className="mt-1 shrink-0 text-emerald-600"
                />

                {item}
              </div>
            ))}
          </div>
        </Panel>

        <ConfirmationComparison />

        <SubHeading>
          هل يجب أن يكون الكتفان متساويين؟
        </SubHeading>

        <Paragraph>
          لا يشترط أن يكون الكتف الأيسر
          والكتف الأيمن متطابقين في
          الارتفاع أو المدة الزمنية.
          فقد يختلف عرض كل كتف أو
          مستواه السعري نتيجة طبيعة
          حركة السوق.
        </Paragraph>

        <Paragraph>
          كما لا توجد نسبة فيبوناتشي
          إلزامية يجب أن يحققها ارتفاع
          الرأس مقارنة بالكتفين حتى
          يصبح النموذج صالحاً وفق
          التعريف الكلاسيكي.
        </Paragraph>

        <SubHeading>
          الفرق بين الكسر والإغلاق خارج خط العنق
        </SubHeading>

        <Paragraph>
          قد يتجاوز السعر خط العنق
          أثناء تكوين الشمعة، ثم يعود
          قبل إغلاقها. ويستخدم بعض
          المحللين إغلاق شمعة خارج
          الخط لتقليل الاعتماد على
          التجاوزات اللحظية.
        </Paragraph>

        <Paragraph>
          ويظل معيار الإغلاق متعلقاً
          بقواعد التحليل والإطار الزمني،
          ولا يمنع بصورة كاملة حدوث
          الاختراقات الكاذبة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="neckline-types"
        eyebrow="رسم مستويات الدعم والمقاومة"
        title="كيفية رسم خط العنق في نموذج الرأس والكتفين"
      >
        <Paragraph>
          يعتبر خط العنق Neckline
          من أهم عناصر النموذج، لأنه
          يحدد المستوى المستخدم لدراسة
          اكتمال النموذج وقياس ارتفاعه
          وحساب الهدف السعري التقديري.
        </Paragraph>

        <Paragraph>
          في النموذج العادي، يتم رسم
          خط العنق من خلال توصيل
          القاعين الواقعين بين الكتف
          الأيسر والرأس وبين الرأس
          والكتف الأيمن.
        </Paragraph>

        <Paragraph>
          أما في النموذج المقلوب،
          فيتم توصيل القمتين الواقعتين
          بين القيعان الثلاثة.
        </Paragraph>

        <NecklineTypes />

        <SubHeading>
          خط العنق الأفقي
        </SubHeading>

        <Paragraph>
          يظهر عندما تكون نقاط الارتكاز
          متقاربة في المستوى السعري،
          ويكون تحديد مستوى الكسر
          أو الاختراق وقياس الهدف
          أكثر مباشرة من الخطوط المائلة.
        </Paragraph>

        <SubHeading>
          خط العنق الصاعد
        </SubHeading>

        <Paragraph>
          يكون خط العنق صاعداً عندما
          تكون نقطة الارتكاز الثانية
          أعلى من الأولى. ونتيجة ميل
          الخط، يختلف مستواه السعري
          عند موضع الرأس عن مستواه
          وقت الكسر.
        </Paragraph>

        <SubHeading>
          خط العنق الهابط
        </SubHeading>

        <Paragraph>
          يكون خط العنق هابطاً عندما
          تكون نقطة الارتكاز الثانية
          أدنى من الأولى. ويمكن أن
          يظهر هذا النوع في النموذج
          التقليدي أو المقلوب.
        </Paragraph>

        <Note
          title="لا يشترط أن يكون خط العنق أفقياً"
          tone="blue"
        >
          يعتمد اتجاه خط العنق على
          مستويات نقاط الارتكاز الفعلية
          في حركة السعر، ولا ينبغي
          تعديل الخط بصورة مصطنعة
          لجعل النموذج مطابقاً للرسم
          النظري.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="price-target"
        eyebrow="قياس الحركة السعرية"
        title="كيفية حساب هدف نموذج الرأس والكتفين"
      >
        <Paragraph>
          تستخدم الطريقة التقليدية
          لحساب الهدف السعري مفهوم
          الحركة السعرية المقاسة
          Measured Move، الذي يعتمد
          على ارتفاع النموذج بالنسبة
          إلى خط العنق.
        </Paragraph>

        <SubHeading>
          حساب هدف نموذج الرأس والكتفين العادي
        </SubHeading>

        <FormulaBox
          title="ارتفاع النموذج"
          formula="Pattern Height = Head High − Neckline at Head"
          example="1.1000 − 1.0900 = 0.0100"
        />

        <FormulaBox
          title="الهدف السعري الهابط"
          formula="Price Target = Break Level − Pattern Height"
          example="1.0900 − 0.0100 = 1.0800"
        />

        <PriceTargetExample />

        <Paragraph>
          يبلغ ارتفاع النموذج في
          المثال السابق 100 نقطة،
          وتطرح هذه المسافة من مستوى
          الكسر الافتراضي للحصول
          على الهدف الفني النظري.
        </Paragraph>

        <SubHeading>
          حساب هدف نموذج الرأس والكتفين المقلوب
        </SubHeading>

        <FormulaBox
          title="ارتفاع النموذج المقلوب"
          formula="Pattern Height = Neckline at Head − Head Low"
          example="1.0900 − 1.0800 = 0.0100"
        />

        <FormulaBox
          title="الهدف السعري الصاعد"
          formula="Price Target = Break Level + Pattern Height"
          example="1.0900 + 0.0100 = 1.1000"
        />

        <PriceTargetExample inverse />

        <SubHeading>
          كيفية حساب الهدف مع خط العنق المائل
        </SubHeading>

        <Paragraph>
          عندما يكون خط العنق مائلاً،
          يجب التمييز بين مستواه عند
          الموضع الزمني للرأس ومستواه
          عند لحظة الكسر أو الاختراق.
        </Paragraph>

        <Paragraph>
          تعتمد إحدى طرق القياس
          التقليدية على قياس المسافة
          الرأسية بين الرأس وخط العنق
          عند موضع الرأس، ثم إسقاط
          هذه المسافة من مستوى الكسر.
        </Paragraph>

        <SlopingTargetExample />

        <Note
          title="الهدف السعري تقديري وليس مضموناً"
          tone="amber"
        >
          قد يتوقف السعر قبل الوصول
          إلى الهدف، أو يتجاوزه، أو
          يتحرك في الاتجاه المعاكس.
          كما قد تتأثر الحركة بمستويات
          الدعم والمقاومة والأخبار
          والتغيرات في السيولة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="trading-methods"
        eyebrow="طرق دراسة الدخول والخروج"
        title="كيفية تداول نموذج الرأس والكتفين"
      >
        <Paragraph>
          تختلف طرق استخدام النموذج
          بحسب شروط تأكيد الإشارة
          واستراتيجية التداول المستخدمة.
          ومن الطرق الشائعة دراسة
          الدخول المبكر، أو الدخول
          بعد الكسر، أو انتظار إعادة
          اختبار خط العنق.
        </Paragraph>

        <EntryMethods />

        <SubHeading>
          الدخول قبل اكتمال النموذج
        </SubHeading>

        <Paragraph>
          تعتمد بعض الأساليب على توقع
          اكتمال النموذج أثناء تكوين
          الكتف الأيمن. إلا أن هذه
          الطريقة تقوم على فرضية
          لم تتأكد بعد، وقد يستأنف
          السعر الاتجاه السابق ويتجاوز
          قمة الرأس.
        </Paragraph>

        <SubHeading>
          الدخول بعد كسر خط العنق
        </SubHeading>

        <Paragraph>
          تعتمد هذه الطريقة على انتظار
          تجاوز خط العنق وفق معيار
          محدد، مثل إغلاق شمعة أسفله
          في النموذج العادي، أو أعلاه
          في النموذج المقلوب.
        </Paragraph>

        <Paragraph>
          وقد يتغير سعر التنفيذ عند
          حدوث حركة سريعة أو فجوة
          سعرية، وهو ما يمكن أن يؤثر
          على نقطة الدخول والمسافة
          إلى وقف الخسارة والهدف.
        </Paragraph>

        <SubHeading>
          إعادة اختبار خط العنق Retest
        </SubHeading>

        <Paragraph>
          قد يعود السعر بعد الكسر
          لاختبار خط العنق من الجهة
          المقابلة. وفي النموذج العادي،
          قد يتحول الدعم السابق
          إلى مقاومة محتملة.
        </Paragraph>

        <Paragraph>
          أما في النموذج المقلوب،
          فقد تتحول المقاومة السابقة
          إلى دعم محتمل. ومع ذلك،
          لا تحدث إعادة الاختبار
          في جميع الحالات، وقد يعبر
          السعر الخط مرة أخرى بدلاً
          من الارتداد عنه.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="trading-brokers"
        eyebrow="منصات التداول والتحليل الفني"
        title="شركات التداول التي توفر أدوات تحليل النماذج السعرية"
      >
        <Paragraph>
          يمكن دراسة نموذج الرأس
          والكتفين باستخدام منصات
          التداول التي توفر الرسوم
          البيانية بالشموع اليابانية،
          وأدوات رسم خطوط الاتجاه،
          ومستويات الدعم والمقاومة،
          والمؤشرات الفنية.
        </Paragraph>

        <BrokerCards brokers={brokers} />

        <SubHeading>
          ما الأدوات المطلوبة لتحليل النموذج؟
        </SubHeading>

        <div className="my-4 grid grid-cols-2 gap-2 lg:grid-cols-3">
          {[
            "الشموع اليابانية",
            "أدوات رسم خطوط الاتجاه",
            "الأطر الزمنية المختلفة",
            "مؤشرات الزخم والتقلبات",
            "أدوات قياس المسافات السعرية",
            "أوامر التداول وإدارة المخاطر",
          ].map((item) => (
            <div
              key={item}
              className="flex items-start gap-2 rounded-xl border border-slate-200 bg-[#f4f7fa] p-3 text-[11px] font-bold leading-6 text-[#102747] sm:text-xs"
            >
              <ChartCandlestick
                size={16}
                className="mt-1 shrink-0 text-[#176ac8]"
              />

              {item}
            </div>
          ))}
        </div>

        <Paragraph>
          وتختلف خصائص الحسابات
          والمنصات وآليات تنفيذ
          الأوامر بين شركات التداول،
          وهو ما يمكن التعرف عليه
          من خلال{" "}
          <InternalLink href={LINKS.compareAccounts}>
            مقارنة حسابات شركات التداول
          </InternalLink>
          .
        </Paragraph>

        <Paragraph>
          ولا تؤدي جودة أدوات الرسم
          البياني أو توفر المؤشرات
          الفنية إلى ضمان نجاح النموذج
          أو دقة توقع الاتجاه المستقبلي.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="stop-loss-risk-reward"
        eyebrow="وقف الخسارة وإدارة رأس المال"
        title="وقف الخسارة ونسبة العائد إلى المخاطرة في نموذج الرأس والكتفين"
      >
        <Paragraph>
          ينبغي التمييز بين تحديد
          الهدف الفني للنموذج وتقييم
          المخاطرة المالية للصفقة.
          فقد يبدو الهدف السعري بعيداً،
          لكن المسافة المطلوبة إلى
          مستوى إبطال فرضية التداول
          قد تكون كبيرة أيضاً.
        </Paragraph>

        <SubHeading>
          مستويات وقف الخسارة التقليدية
        </SubHeading>

        <Panel
          title="مقارنة مستويات الوقف المستخدمة في دراسة النموذج"
          icon={<ShieldCheck size={21} />}
        >
          <DataTable
            headers={[
              "طريقة تحديد الوقف",
              "خصائصها",
            ]}
            rows={[
              [
                "خلف الكتف الأيمن",
                "مسافة ترتبط بأقرب قمة أو قاع رئيسي داخل النموذج.",
              ],
              [
                "خلف الرأس",
                "مسافة أوسع ترتبط بتجاوز أقصى مستوى في النموذج.",
              ],
              [
                "بالاعتماد على ATR",
                "دراسة المسافة السعرية مع مراعاة التقلبات الحالية.",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          في النموذج العادي، تدرس
          بعض الاستراتيجيات وضع الوقف
          فوق الكتف الأيمن، بينما
          تدرس استراتيجيات أخرى مستوى
          أعلى من الرأس.
        </Paragraph>

        <Paragraph>
          وفي النموذج المقلوب، تكون
          المستويات المعاكسة أسفل
          الكتف الأيمن أو أسفل الرأس.
          وتختلف النتائج المالية بحسب
          سعر التنفيذ وحجم الصفقة.
        </Paragraph>

        <RiskRewardExample />

        <FormulaBox
          title="نسبة العائد إلى المخاطرة"
          formula="Reward / Risk = Potential Reward ÷ Planned Risk"
          example="95 ÷ 70 = 1.36"
        />

        <Paragraph>
          وتعني النتيجة في المثال أن
          العائد السعري المحتمل يساوي
          نحو 1.36 مرة من المخاطرة
          السعرية المخطط لها، قبل
          احتساب تكاليف التداول.
        </Paragraph>

        <Paragraph>
          ولا تعكس هذه النسبة احتمال
          نجاح الصفقة، ولا يمكن
          استخدامها وحدها للحكم
          على ربحية استراتيجية التداول.
        </Paragraph>

        <CalculatorLinks />

        <Note
          title="وقف الخسارة العادي لا يضمن سعر التنفيذ"
          tone="amber"
        >
          قد تؤدي{" "}
          <InternalLink href={LINKS.gaps}>
            الفجوات السعرية
          </InternalLink>
          {" "}أو{" "}
          <InternalLink href={LINKS.slippage}>
            الانزلاق السعري
          </InternalLink>
          {" "}إلى تنفيذ أمر الوقف عند
          سعر مختلف عن المستوى المحدد،
          مما قد يزيد الخسارة الفعلية
          مقارنة بالمخاطرة المحسوبة مسبقاً.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="market-examples"
        eyebrow="الأمثلة التطبيقية"
        title="نموذج الرأس والكتفين في الفوركس والذهب والأسهم"
      >
        <Paragraph>
          يمكن دراسة النموذج في أسواق
          مالية مختلفة، لأن بنيته
          تعتمد أساساً على حركة الأسعار
          وتسلسل القمم والقيعان.
          ومع ذلك، تختلف خصائص التنفيذ
          والسيولة والتقلبات بين الأسواق.
        </Paragraph>

        <MarketExamples />

        <SubHeading>
          نموذج الرأس والكتفين في الفوركس
        </SubHeading>

        <Paragraph>
          يظهر النموذج على الرسوم
          البيانية لأزواج العملات مثل
          EUR/USD وGBP/USD وUSD/JPY.
          ويقاس ارتفاعه عادة بالنقاط
          Pips عند حساب الأهداف
          والمسافات السعرية.
        </Paragraph>

        <Paragraph>
          ويجب مراعاة اختلاف أسعار
          العرض والطلب والسبريد
          ومصادر البيانات، نظراً إلى
          الطبيعة اللامركزية لسوق الفوركس.
        </Paragraph>

        <SubHeading>
          نموذج الرأس والكتفين في الذهب
        </SubHeading>

        <Paragraph>
          يمكن دراسة النموذج العادي
          والمقلوب في الذهب XAU/USD،
          مع مراعاة حجم التقلبات
          ومواعيد الأخبار الاقتصادية
          وخصائص عقد التداول المستخدم.
        </Paragraph>

        <Paragraph>
          ويمثل الفرق بين الرأس وخط
          العنق حركة في سعر الذهب
          للوحدة المسعرة، وليس قيمة
          الربح أو الخسارة الإجمالية
          للصفقة. إذ تعتمد القيمة
          المالية على حجم العقد
          وحجم المركز الفعلي.
        </Paragraph>

        <SubHeading>
          نموذج الرأس والكتفين في الأسهم والمؤشرات
        </SubHeading>

        <Paragraph>
          يستخدم النموذج أيضاً في
          تحليل الأسهم ومؤشرات الأسهم.
          ويمكن الاستفادة من بيانات
          حجم التداول الفعلي في
          الأسواق المركزية عند
          دراسة النشاط المصاحب للنموذج.
        </Paragraph>

        <Paragraph>
          وقد تؤثر إعلانات الأرباح
          والأخبار المتعلقة بالشركات
          على حركة السعر أثناء تكوين
          النموذج، خصوصاً عند ظهور
          فجوات في افتتاح الجلسة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="pattern-failure"
        eyebrow="مخاطر النماذج السعرية"
        title="متى يفشل نموذج الرأس والكتفين وما نسبة نجاحه؟"
      >
        <Paragraph>
          رغم شهرة نموذج الرأس والكتفين
          في التحليل الفني، فإنه لا
          يضمن انعكاس الاتجاه أو
          وصول السعر إلى الهدف المقاس.
          وقد يتعرض النموذج للفشل
          قبل اكتماله أو بعده.
        </Paragraph>

        <FailedPatternComparison />

        <SubHeading>
          فشل النموذج قبل كسر خط العنق
        </SubHeading>

        <Paragraph>
          قد يتكون الكتف الأيمن
          ظاهرياً، لكن السعر يستعيد
          قوته ويصعد متجاوزاً قمة
          الرأس دون تسجيل كسر لخط
          العنق.
        </Paragraph>

        <Paragraph>
          وفي هذه الحالة لا يكتمل
          النموذج التقليدي، وتفقد
          فرضية الانعكاس المبكر
          أساسها الفني وفق المعايير
          التي بنيت عليها.
        </Paragraph>

        <SubHeading>
          الكسر الكاذب لخط العنق
        </SubHeading>

        <Paragraph>
          يحدث الكسر الكاذب عندما
          يتجاوز السعر خط العنق ثم
          يعود إلى النطاق السابق
          بدلاً من الاستمرار في
          الاتجاه المتوقع.
        </Paragraph>

        <Paragraph>
          وقد يحدث ذلك بسبب تغيرات
          السيولة أو الأخبار أو عدم
          كفاية الزخم لاستمرار الحركة
          بعد الكسر.
        </Paragraph>

        <SubHeading>
          هل عدم وصول السعر إلى الهدف يعني فشل النموذج؟
        </SubHeading>

        <Paragraph>
          ليس بالضرورة. فقد يحقق
          النموذج انعكاساً جزئياً
          في الاتجاه دون أن يصل
          السعر إلى الهدف المقاس
          بالكامل.
        </Paragraph>

        <Paragraph>
          ويختلف الحكم على نجاح
          النموذج بحسب المعيار
          المستخدم، سواء كان تأكيد
          الانعكاس أو بلوغ الهدف
          أو تحقيق نتيجة مالية
          إيجابية ضمن قواعد تداول
          محددة.
        </Paragraph>

        <SubHeading>
          ما نسبة نجاح نموذج الرأس والكتفين؟
        </SubHeading>

        <Paragraph>
          لا توجد نسبة نجاح واحدة
          يمكن تطبيقها على جميع
          الأسواق والأطر الزمنية،
          لأن نتائج الاختبارات تختلف
          باختلاف تعريف النموذج
          وقواعد الدخول والخروج
          وإدارة المخاطر وتكاليف
          التداول.
        </Paragraph>

        <Paragraph>
          وقد تناولت دراسات بحثية،
          منها دراسة منشورة ضمن
          أوراق العمل البحثية للبنك
          الاحتياطي الفيدرالي في
          نيويورك، القدرة التنبؤية
          للنموذج في أسواق العملات
          باستخدام خوارزميات للتعرف
          عليه وبيانات تاريخية.
        </Paragraph>

        <Paragraph>
          ولا تكفي نتائج دراسة تاريخية
          محددة لإثبات أن النموذج
          يحقق الربحية نفسها مستقبلاً
          أو في جميع الأدوات المالية.
        </Paragraph>

        <Note
          title="نسبة النجاح ليست مقياس الربحية الوحيد"
          tone="amber"
        >
          تتأثر نتائج استراتيجيات
          التداول بمتوسط الأرباح
          والخسائر والتكاليف وتكرار
          الصفقات وحجم المخاطرة،
          وليس بعدد الصفقات الناجحة
          وحده.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="technical-indicators"
        eyebrow="دمج النماذج مع المؤشرات"
        title="كيفية استخدام المؤشرات الفنية مع نموذج الرأس والكتفين"
      >
        <Paragraph>
          يمثل نموذج الرأس والكتفين
          أحد أساليب قراءة حركة السعر،
          ويمكن دراسة تكوينه إلى
          جانب أدوات التحليل الفني
          الأخرى للحصول على معلومات
          إضافية حول الاتجاه والزخم
          والتقلبات.
        </Paragraph>

        <IndicatorComparison />

        <SubHeading>
          استخدام مؤشر MACD مع نموذج الرأس والكتفين
        </SubHeading>

        <Paragraph>
          يمكن استخدام{" "}
          <InternalLink href={LINKS.macd}>
            مؤشر MACD
          </InternalLink>
          {" "}لدراسة تغير الزخم أثناء
          تكوين الرأس والكتف الأيمن.
          وقد يظهر تباعد هابط عندما
          يسجل السعر قمة أعلى بينما
          يسجل المؤشر قمة أدنى.
        </Paragraph>

        <Paragraph>
          ويعبر التباعد عن اختلاف
          بين حركة السعر والمؤشر،
          لكنه لا يمثل شرطاً إلزامياً
          لصحة نموذج الرأس والكتفين
          ولا يضمن انعكاس الاتجاه.
        </Paragraph>

        <SubHeading>
          استخدام مؤشر ATR مع النموذج
        </SubHeading>

        <Paragraph>
          يساعد{" "}
          <InternalLink href={LINKS.atr}>
            مؤشر متوسط المدى الحقيقي ATR
          </InternalLink>
          {" "}على دراسة حجم الحركة
          السعرية والتقلبات المحيطة
          بخط العنق ومستويات الكتف
          والرأس.
        </Paragraph>

        <Paragraph>
          ويستخدم ATR في بعض طرق
          تقييم المسافات السعرية
          المرتبطة بوقف الخسارة،
          لكنه لا يؤكد وحده صحة
          النموذج أو اتجاه الحركة
          اللاحقة.
        </Paragraph>

        <SubHeading>
          أهمية حجم التداول Volume
        </SubHeading>

        <Paragraph>
          يستخدم المحللون حجم التداول
          لدراسة النشاط المصاحب
          لتكوين القمم والقيعان
          وكسر خط العنق، خصوصاً في
          أسواق الأسهم والعقود الآجلة.
        </Paragraph>

        <Paragraph>
          أما في سوق الفوركس الفوري،
          فإن بيانات Tick Volume
          المتاحة في العديد من منصات
          التداول تعكس عدد تحديثات
          الأسعار، ولا تمثل بالضرورة
          إجمالي حجم الصفقات في
          سوق العملات العالمي.
        </Paragraph>

        <SubHeading>
          ما الفرق بين الرأس والكتفين والقمة الثلاثية؟
        </SubHeading>

        <Paragraph>
          يشترك النموذجان في وجود
          ثلاث قمم رئيسية، إلا أن
          الرأس والكتفين يتميز بقمة
          وسطى أعلى من القمتين
          الجانبيتين، في حين تكون
          القمم الثلاث متقاربة في
          نموذج القمة الثلاثية
          Triple Top.
        </Paragraph>

        <TripleTopComparison />

        <SubHeading>
          أخطاء شائعة عند تحليل نموذج الرأس والكتفين
        </SubHeading>

        <Panel
          title="أهم الأخطاء والاعتبارات الفنية"
          icon={<AlertTriangle size={22} />}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-red-100 bg-white p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-black text-red-600">
                <AlertTriangle size={19} />
                أخطاء شائعة
              </div>

              <div className="space-y-2.5">
                {[
                  "اعتبار كل ثلاث قمم نموذج رأس وكتفين.",
                  "تجاهل الاتجاه السابق للنموذج.",
                  "رسم خط العنق بطريقة غير دقيقة.",
                  "افتراض حتمية الوصول إلى الهدف.",
                  "إهمال حالات الكسر الكاذب.",
                  "استخدام نسب نجاح غير موثقة.",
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
                  "دراسة بنية الاتجاه السابق.",
                  "تحديد الرأس والكتفين بوضوح.",
                  "ربط خط العنق بنقاط الارتكاز.",
                  "التمييز بين النموذج المحتمل والمكتمل.",
                  "دراسة التقلبات والسيولة.",
                  "فهم المخاطرة المالية للصفقة.",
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
          ويمكن أن تتضخم الخسائر
          الناتجة عن فشل النموذج
          عند استخدام أحجام صفقات
          كبيرة مقارنة برصيد الحساب،
          وهو ما يتناوله دليل{" "}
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
              والتقلبات في العملات والذهب.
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
        title="الأسئلة الشائعة حول نموذج الرأس والكتفين"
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
          توصيات بشراء أو بيع أي أصل
          مالي أو نتائج اختبارات
          تداول فعلية. لا تضمن النماذج
          السعرية انعكاس الاتجاه أو
          الوصول إلى الأهداف المحددة.
          ينطوي تداول الفوركس وعقود
          الفروقات باستخدام الرافعة
          المالية على مخاطر مرتفعة
          قد تؤدي إلى خسارة رأس المال.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}